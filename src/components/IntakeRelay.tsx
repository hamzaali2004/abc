/** Illustrative intake prism for the contact page, matching the Engine Blade material language. */
export function IntakeRelay() {
  const layers = [88, 44, 0];
  const nodes = [
    { x: 300, y: 107.5 }, // top
    { x: 144, y: 175 }, // left
    { x: 456, y: 175 }, // right
    { x: 300, y: 242.5 }, // bottom
  ];

  return (
    <div className="intake-relay" aria-hidden="true">
      <div className="engine-aura" />
      <svg viewBox="0 0 600 470" className="intake-svg">
        <defs>
          <filter id="prism-dot-glow" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="prism-node-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" className="prism-halo-core" />
            <stop offset="100%" className="prism-halo-edge" />
          </radialGradient>
        </defs>

        {/* Three stacked isometric prism slabs (bottom to top) */}
        {layers.map((dy) => (
          <g key={dy} transform={`translate(0 ${dy})`}>
            {/* 3D front-left and front-right side bevel faces */}
            <polygon points="50,175 300,284 300,297 50,188" className="prism-side-left" />
            <polygon points="300,284 550,175 550,188 300,297" className="prism-side-right" />
            {/* Top face */}
            <polygon points="300,66 550,175 300,284 50,175" className="prism-layer" />
            {/* Inner recessed diamond border on top face */}
            <polygon points="300,76 527,175 300,274 73,175" className="prism-inner-border" />
            {/* Warm copper front rim accent lines */}
            <polyline points="82,182 300,277 518,182" className="prism-rim-accent" />
          </g>
        ))}

        {/* Top slab circuit diamond */}
        <polygon points="300,107.5 456,175 300,242.5 144,175" className="prism-circuit" />

        {/* Subtle orange dashed telemetry pulses along upper circuit edges */}
        <path d="M144 175 L300 107.5 L456 175" pathLength={100} className="prism-edge-pulse" />

        {/* Central recessed isometric diamond */}
        <polygon points="300,147 360,173.5 300,200 240,173.5" className="prism-center-diamond" />

        {/* Four isometric corner pad outlines and muted orange nodes */}
        {nodes.map((node, i) => (
          <g key={i}>
            <polygon
              points={`${node.x},${node.y - 13} ${node.x + 30},${node.y} ${node.x},${node.y + 13} ${node.x - 30},${node.y}`}
              className="prism-pad"
            />
            <circle cx={node.x} cy={node.y} r="7" fill="url(#prism-node-halo)" />
            <circle cx={node.x} cy={node.y} r="2.8" className="prism-pad-dot" />
          </g>
        ))}

        {/* Vertical center spine from peak down to bottom node */}
        <line x1="300" y1="140" x2="300" y2="242.5" className="prism-spine" />

        {/* Crisp white horizontal-to-peak bridge polyline */}
        <polyline points="144,175 219,175 300,140 381,175 456,175" className="prism-bridge" />

        {/* Central Imperio I. monolith & orange dot */}
        <rect x="296.5" y="147" width="4.4" height="36.5" className="prism-core-bar" />
        <circle
          cx="307.5"
          cy="180.5"
          r="3.1"
          className="prism-core-dot"
          filter="url(#prism-dot-glow)"
        />

        {/* Lower-right target ring indicator */}
        <circle cx="418" cy="278.5" r="15" className="prism-target-ring" />
        <circle
          cx="418"
          cy="278.5"
          r="3.4"
          className="prism-target-dot"
          filter="url(#prism-dot-glow)"
        />

        {/* Bottom registration stem and T-bar */}
        <line x1="300" y1="333" x2="300" y2="378" className="prism-stem" />
        <line x1="274" y1="378" x2="326" y2="378" className="prism-stem" />

        {/* Model caption */}
        <text x="300" y="416" textAnchor="middle" className="relay-detail prism-title">
          PROJECT INTAKE / PRISM 02
        </text>
        <text x="300" y="438" textAnchor="middle" className="relay-detail prism-sub">
          ILLUSTRATIVE MODEL
        </text>
      </svg>
    </div>
  );
}
