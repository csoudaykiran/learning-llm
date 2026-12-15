import { scaleLinear } from "d3-scale";
const mint = "#74e7c2",
  peach = "#ffbd80";
function Picture({ i, x }: { i: number; x: number }) {
  if (i === 0)
    return (
      <>
        {Array.from({ length: x }, (_, j) => (
          <g
            key={j}
            transform={`translate(${270 + (j - (x - 1) / 2) * Math.min(106, 465 / x)} 74)`}
          >
            <g className="piece">
              <ellipse cy="43" rx="35" ry="7" fill="#061d25" />
              <path d="M-28 -22H28L21 40Q0 48 -21 40Z" fill="#ffefda" />
              <path d="M-26 -9H26L23 25H-23Z" fill={peach} />
              <path d="M-28 -25L-24 -35H24L28 -25" fill="#ccffed" />
              <rect x="-33" y="-28" width="66" height="10" rx="4" fill={mint} />
              <path
                className="steam"
                d="M-9 -42q-6 -7 0 -15t0 -10M7 -42q-6 -7 0 -15t0 -10"
                stroke="#fff"
                strokeWidth="2"
                fill="none"
              />
              <text y="15" fill="#162e36">
                $3
              </text>
            </g>
          </g>
        ))}
      </>
    );
  if (i === 9 || i === 11) {
    const X = scaleLinear([0, 5], [95, 430]),
      Y = scaleLinear([0, 25], [125, 22]);
    return (
      <>
        <path d="M95 10V125H447" stroke="#a7cecc" fill="none" />
        <path
          className="curve"
          d="M95 125Q262.5 125 430 22"
          stroke={mint}
          strokeWidth="4"
          fill="none"
        />
        <g className="piece">
          <path
            d={`M${X(x - 0.53)} ${Y(x * x - 1.06 * x)}L${X(x + 0.53)} ${Y(x * x + 1.06 * x)}`}
            stroke={peach}
            strokeWidth="4"
          />
          <circle cx={X(x)} cy={Y(x * x)} r="7" fill={peach} />
        </g>
        <text x="45" y="56">
          {i === 9 ? "meters" : "area"}
        </text>
        <text x="485" y="130">
          time
        </text>
        <text x="210" y="36" fill={peach}>
          slope = {(i === 9 ? 2 : 8) * x}
        </text>
      </>
    );
  }
  if (i === 10)
    return (
      <>
        <rect x={270 - x * 27} y="10" width={x * 54} height="78" fill={mint} />
        <text x="270" y="55" fill="#102c37">
          {x} m
        </text>
        <g className="piece">
          <rect
            x={270 - x * 27}
            y="91"
            width={x * 54}
            height="39"
            fill={peach}
          />
          <text x="270" y="117" fill="#102c37">
            +{x} m²
          </text>
        </g>
      </>
    );
  if (i === 1 || i === 2)
    return (
      <>
        {[
          i === 1 ? "$" + x : x + " °C",
          i === 1 ? "− 2" : "× 9 ÷ 5",
          i === 1 ? "÷ 3" : "+ 32",
        ].map((v, j) => (
          <g key={j} className="piece">
            <rect
              x={37 + 170 * j}
              y="39"
              width="126"
              height="64"
              rx="32"
              fill={j ? mint : peach}
            />
            <text x={100 + 170 * j} y="78" fill="#0c333a">
              {v}
            </text>
            {j < 2 && (
              <text x={185 + 170 * j} y="78">
                →
              </text>
            )}
          </g>
        ))}
      </>
    );
  const vals =
    i === 6
      ? [2, 4, x]
      : i === 7 || i === 8
        ? Array(i === 7 ? 6 : 5).fill(1)
        : i === 5
          ? Array.from({ length: x }, (_, j) => j + 1)
          : Array.from(
              { length: (i === 4 ? Math.log2(x) : x) + 1 },
              (_, j) => 2 ** j,
            );
  const height = scaleLinear([0, Math.max(...vals)], [0, 88]);
  return (
    <>
      {vals.map((v, j) => {
        const a = 270 + (j - (vals.length - 1) / 2) * 76;
        const chance = i === 7 || i === 8;
        return (
          <g key={j} className="piece">
            <rect
              x={a - 29}
              y={130 - height(v)}
              width="58"
              height={height(v)}
              rx="8"
              fill={chance ? (j < x ? "#78befc" : "#456673") : mint}
            />
            <text x={a} y={119 - height(v)}>
              {chance ? (j < x ? (i === 7 ? "blue" : "rain") : "–") : v}
            </text>
          </g>
        );
      })}
    </>
  );
}
export function Scene({
  i,
  x,
  s,
  rows,
}: {
  i: number;
  x: number;
  s: number;
  rows: string[];
}) {
  return (
    <svg viewBox="0 0 540 395" role="img" aria-label={rows.join(" then ")}>
      {s === 4 ? (
        <>
          {["Input", "Operation", "Output"].map((t, j) => (
            <g key={t} className="piece">
              <rect
                x={26 + j * 172}
                y="38"
                width="144"
                height="66"
                rx="15"
                fill="#28505d"
              />
              <text x={98 + j * 172} y="78" fill={mint}>
                {t}
              </text>
              {j < 2 && (
                <text x={184 + j * 172} y="78">
                  →
                </text>
              )}
            </g>
          ))}
        </>
      ) : (
        <Picture i={i} x={x} />
      )}
      {rows.map((t, j) => (
        <g key={j}>
          <g className="card">
            <rect
              x="42"
              y={155 + 88 * j}
              width="456"
              height="58"
              rx="16"
              fill={j === 2 ? mint : "#254554"}
              stroke={j === 2 ? mint : "#3c606d"}
            />
            <text
              x="270"
              y={192 + 88 * j}
              fill={j === 2 ? "#0e3335" : "white"}
              style={{ fontSize: Math.min(23, 690 / t.length) }}
            >
              {t}
            </text>
          </g>
          {j < 2 && (
            <>
              <path
                d={`M270 ${213 + j * 88}v30`}
                stroke="#94b9b6"
                strokeDasharray="4 3"
              />
              <circle
                className="packet"
                cx="270"
                cy={213 + j * 88}
                r="6"
                fill={peach}
              />
            </>
          )}
        </g>
      ))}
      {i === 0 &&
        s !== 4 &&
        Array.from({ length: x }, (_, j) => (
          <g key={j} transform="translate(270 82)">
            <g
              className="priceChip"
              style={{
                opacity: 0,
                transform:
                  "translateX(" +
                  (j - (x - 1) / 2) * Math.min(106, 465 / x) +
                  "px)",
              }}
            >
              <circle r="18" fill={peach} />
              <text y="6" fill="#153743" style={{ fontSize: 15 }}>
                $3
              </text>
            </g>
          </g>
        ))}
    </svg>
  );
}
