import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = path => readFileSync(resolve(root,path), 'utf8');
const state = JSON.parse(read('meta/status.json'));
assert.equal(state.branch, 'llm-for-math');
assert.equal(state.repository, 'csoudaykiran/learning-llm');
assert.equal(state.restrictions.deploy, false);
assert.equal(JSON.parse(read('vercel.json')).git.deploymentEnabled, false);
assert.ok(state.nextAction.trim() && state.stopAfter.trim());
assert.ok(read('ROADMAP.md').includes(state.nextMilestone));
const required = ['AGENTS','PROJECT_CONTEXT','MASTER_PROMPT','DECISIONS','ROADMAP','CHANGELOG',
  'DESIGN_SYSTEM','LEARNING_METHODOLOGY','CURRICULUM','ARCHITECTURE','ANIMATION_SPEC','TESTING'];
for (const name of required) assert.ok(state.readFirst.includes(name+'.md'),name);
const queue = new Set(['README.md', ...state.readFirst]);
for (const path of queue) {
  const body = read(path);
  assert.ok(body.trim(), path);
  for (const [,href] of body.matchAll(/\]\(([^)]+)\)/g)) {
    if (/^(https?:|#)/.test(href)) continue;
    const target = resolve(root, dirname(path), href.split('#')[0]);
    assert.ok(existsSync(target), path+' links to missing '+href);
    if (target.endsWith('.md')) queue.add(target.slice(root.length));
  }
}
console.log('Project memory, navigation and deployment guard passed.');
