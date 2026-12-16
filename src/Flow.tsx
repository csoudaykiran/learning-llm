import { cases, places, request, response } from "./stories";
export function Flow({
  i,
  x,
  inside,
  beat,
  rows,
}: {
  i: number;
  x: number;
  inside: boolean;
  beat: number;
  rows: string[];
}) {
  const names = inside ? places[i] : cases[i].slice(5, 8);
  const payload = inside ? rows : [request(i, x), names[1], response(i, x)];
  const coords = [
    [110, 67],
    [430, 67],
    [430, 286],
  ];
  const paths = [
    "M206 67 H334",
    "M430 112 V241",
    "M334 286 H140 Q110 286 110 256 V112",
  ];
  return (
    <svg
      viewBox="0 0 540 395"
      role="img"
      aria-label={names.join(" to ") + ". " + payload.join(", ")}
    >
      <defs>
        <linearGradient id="node" x2="0" y2="1">
          <stop stopColor="#315667" />
          <stop offset="1" stopColor="#173847" />
        </linearGradient>
        <filter id="halo" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      {paths.map((d, j) => (
        <g key={j}>
          <path d={d} stroke="#385966" strokeWidth="7" fill="none" />
          <path
            className="route"
            d={d}
            stroke={j === beat ? "#8ce8cd" : "#73939f"}
            strokeWidth="2"
            strokeDasharray="5 6"
            fill="none"
          />
        </g>
      ))}
      {coords.map(([a, b], j) => (
        <g key={j} transform={`translate(${a} ${b})`}>
          <rect
            x="-96"
            y="-44"
            width="192"
            height="88"
            rx="19"
            fill="url(#node)"
            stroke={j === beat ? "#88f1ce" : "#486877"}
            strokeWidth={j === beat ? 2.5 : 1}
          />
          <g
            transform="translate(-12 -31)"
            fill="none"
            stroke={j === beat ? "#88f1ce" : "#b3cdd5"}
            strokeWidth="2"
          >
            <path
              d={
                [
                  "M0 0H24V16H0Z M12 16V21M5 21H19",
                  "M3 3H21V21H3Z M8 8H16V16H8Z M8 0V3M16 0V3M8 21V24M16 21V24M0 8H3M0 16H3M21 8H24M21 16H24",
                  "M1 2H23V18H11L5 23V18H1Z M7 9L11 13L18 6",
                ][j]
              }
            />
          </g>
          <text
            y="24"
            style={{ fontSize: Math.min(18, 275 / names[j].length) }}
          >
            {names[j]}
          </text>
        </g>
      ))}
      <g fontSize="13" letterSpacing="1.4" fill="#a5cbd4">
        <text x="270" y="47">
          REQUEST
        </text>
        <text x="478" y="180">
          RESULT
        </text>
        <text x="224" y="315">
          RESPONSE
        </text>
      </g>
      <rect
        x="144"
        y="141"
        width="253"
        height="98"
        rx="16"
        fill="#09242f"
        stroke="#3a6172"
      />
      <text x="270" y="171" fill="#79e3c2" fontSize="14">
        {["SEND", "PROCESS", "RETURN"][beat]}　0{beat + 1} / 03
      </text>
      <text
        x="270"
        y="211"
        fill="#ffe0ae"
        style={{ fontSize: Math.min(23, 385 / payload[beat].length) }}
      >
        {payload[beat]}
      </text>
      {beat === 1 &&
        [1, 2].map((n) => (
          <g className="courier" key={n} transform="translate(430 112)">
            <rect
              x="-13"
              y="-10"
              width="26"
              height="20"
              rx="6"
              fill="#80ebcf"
            />
            <text y="5" fill="#14383a" fontSize="13">
              {n === 1 ? "•" : "••"}
            </text>
          </g>
        ))}
      <g
        className="courier"
        transform={
          ["translate(206 67)", "translate(430 112)", "translate(334 286)"][
            beat
          ]
        }
      >
        <circle r="13" fill="#ffb260" filter="url(#halo)" />
        <rect x="-11" y="-9" width="22" height="18" rx="5" fill="#ffcd91" />
        <path
          d="M-8 -5L0 1L8 -5"
          stroke="#744619"
          fill="none"
          strokeWidth="2"
        />
      </g>
      <text x="270" y="369" fill="#9abec9" fontSize="15">
        {inside ? "Illustrative calculation" : "Engineering scenario"} ·{" "}
        {cases[i][0]}
      </text>
    </svg>
  );
}
