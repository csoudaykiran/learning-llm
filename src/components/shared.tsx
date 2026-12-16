export const words = ["The", "cat", "sat"],
  levels = ["Kid version", "Normal", "Equations"],
  views = ["Math", "Code", "Picture"];
export const pad = (n: number) => String(n).padStart(2, "0");
export function Tabs({
  names,
  v,
  set,
}: {
  names: string[];
  v: number;
  set: (x: number) => void;
}) {
  return (
    <div className="tabs">
      {names.map((n, j) => (
        <button key={n} aria-pressed={v === j} onClick={() => set(j)}>
          {n}
        </button>
      ))}
    </div>
  );
}
export function Chart({
  i,
  x,
  a,
  b,
}: {
  i: number;
  x: number;
  a: number;
  b: number;
}) {
  if (i === 1)
    return (
      <div className="bits">
        {[8, 4, 2, 1].map((v) => (
          <div key={v} className={v & x ? "on" : ""}>
            {v}
            <small>{v & x ? "1" : "0"}</small>
          </div>
        ))}
      </div>
    );
  if (i === 0)
    return (
      <svg viewBox="0 0 400 160">
        <path stroke="#8fa0b8" d="M20 120H380M200 8V150" />
        {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((n) => (
          <text key={n} x={200 + n * 40} y="141">
            {n}
          </text>
        ))}
        <line
          x1="200"
          y1="120"
          x2={200 + x * 40}
          y2="80"
          stroke="#7df1c2"
          strokeWidth="4"
        />
        <circle cx={200 + x * 40} cy="80" r="7" fill="#ffc976" />
        <text x={200 + x * 40} y="57">
          cat
        </text>
      </svg>
    );
  const pair = i === 3 ? [a - 1, b - 1] : [a, b],
    max = Math.max(...pair.map(Math.abs), 1e-12);
  return (
    <div>
      {pair.map((n, j) => (
        <div key={j} className="bar">
          <span>
            {
              [
                ["", ""],
                ["", ""],
                ["Exponent", "Position"],
                ["Requested move", "Stored move"],
                ["Requested", "Clipped"],
                ["Original", "Decoded"],
                ["Exact", "Repeated rounding"],
                ["dog", "cat"],
                ["Original", "Recovered"],
                ["FP16 MB", "Selected MB"],
              ][i][j]
            }
            　{Number(n.toPrecision(6))}
          </span>
          <div>
            <b
              style={{
                width: Math.abs(n / max) * 50 + "%",
                left: (n < 0 ? 50 + (n / max) * 50 : 50) + "%",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
