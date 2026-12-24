// Tee drawing that shows where to measure chest, length and sleeve
export default function MeasureDiagram() {
  return (
    <svg className="measure-svg" viewBox="0 0 400 340" role="img" aria-label="Tee showing where to measure chest, length and sleeve">
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 Z" fill="#C8201A" />
        </marker>
      </defs>
      <path
        d="M142 44 Q180 70 218 44 L264 62 L322 138 L282 166 L254 134 L254 300 L106 300 L106 134 L78 166 L38 138 L96 62 Z"
        fill="#1A1A1A" stroke="#F2F2F2" strokeWidth="2" strokeLinejoin="round"
      />
      <path d="M96 62 L106 134 M264 62 L254 134" fill="none" stroke="#F2F2F2" strokeOpacity=".35" strokeDasharray="4 4" />
      <g stroke="#C8201A" strokeWidth="2" markerStart="url(#arrow)" markerEnd="url(#arrow)">
        <path d="M110 150 L250 150" />
        <path d="M134 48 L134 296" />
        <path d="M276 58 L332 130" />
      </g>
      <g className="measure-svg__text">
        <text x="196" y="140" textAnchor="middle">CHEST</text>
        <text x="144" y="236">LENGTH</text>
        <text x="312" y="80">SLEEVE</text>
      </g>
    </svg>
  )
}
