// Specification fixture only. No imports from the application or vendor.
import { readFileSync } from 'node:fs';
export const lesson = JSON.parse(readFileSync(new URL('./lesson.json', import.meta.url), 'utf8'));

// The target is an integer percentage so code selection and tolerance checks
// can use integer arithmetic. Resolve positive halfway ties toward the right.
export function represent(percent, bits) {
  if (!Number.isInteger(percent) || percent < 0 || percent > 100 ||
      !Number.isInteger(bits) || bits < 1 || bits > 32) throw new RangeError('Invalid input');
  const patterns = 2 ** bits;
  const gaps = patterns - 1;
  const index = Math.floor((percent * gaps + 50) / 100);
  const difference = Math.abs(index * 100 - percent * gaps);
  return {
    patterns, gaps, index, code: index.toString(2).padStart(bits, '0'),
    stored: index / gaps, error: difference / (100 * gaps),
    belowOneHundredth: difference < gaps,
    rawMBPerBillion: bits * 125
  };
}

// Pure seek oracle. An actual player owns the clock and the prediction gate.
// Never send the answer to a visible label before its reveal cue.
export function frame(id, ms) {
  const scene = lesson.scenes.find(s => s.id === id);
  if (!scene || !Number.isFinite(ms)) throw new RangeError('Invalid scene or time');
  const time = Math.max(0, Math.min(ms, scene.durationMs));
  const i = scene.cues.findLastIndex(c => c.startMs <= time);
  const cue = scene.cues[i];
  const end = scene.cues[i + 1]?.startMs ?? scene.durationMs;
  const progress = (time - cue.startMs) / (end - cue.startMs);
  const target = lesson.targetPercent / 100;
  const result = represent(lesson.targetPercent, scene.bits);
  const state = {id, time, op: cue.op, caption: cue.text, progress, target, bits: scene.bits};
  switch (cue.op) {
    case 'single': return {...state, codes: ['0', '1']};
    case 'enumerate':
    case 'count': {
      const n = cue.op === 'count' ? 4 : Math.min(4, 1 + Math.floor(4 * progress));
      return {...state, codes: ['00', '01', '10', '11'].slice(0, n)};
    }
    case 'grid':
    case 'showTarget':
      return {...state, marks: result.patterns, showMarker: cue.op === 'showTarget'};
    case 'distances': {
      const left = Math.floor(lesson.targetPercent * result.gaps / 100);
      return {...state, marks: result.patterns, distances: [
        target - left / result.gaps, (left + 1) / result.gaps - target
      ]};
    }
    case 'snap':
      return {...state, marks: result.patterns, moving: target + progress * (result.stored - target)};
    case 'read': return {...state, marks: result.patterns, moving: result.stored, result};
    case 'compare':
    case 'memory':
      return {...state, before: represent(lesson.targetPercent, 2), after: result};
    case 'target':
    case 'switches': return state;
    default: throw new Error('Unknown operation ' + cue.op);
  }
}
