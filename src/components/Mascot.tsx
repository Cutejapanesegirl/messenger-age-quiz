export default function Mascot() {
  return (
    <div className="mascot-bob" aria-hidden="true">
      <svg className="mascot" viewBox="0 0 360 340">
        <ellipse cx="180" cy="312" rx="90" ry="14" fill="#241c15" opacity="0.08" />
        <g className="float-a">
          <rect x="28" y="46" width="72" height="72" rx="22" fill="#FFC53D" />
          <path fill="#241c15" d="M46 70h28a8 8 0 0 1 8 8v10a8 8 0 0 1-8 8H58l-8 8v-8h-4a8 8 0 0 1-8-8V78a8 8 0 0 1 8-8z" />
        </g>
        <g className="float-b">
          <rect x="262" y="28" width="68" height="68" rx="22" fill="#7A5CFF" />
          <path fill="#fffaf4" d="M296 46l3 10 10 3-10 3-3 10-3-10-10-3 10-3 3-10z" />
        </g>
        <g className="float-c">
          <rect x="270" y="196" width="64" height="64" rx="20" fill="#2FCB9A" />
          <circle cx="302" cy="228" r="12" fill="none" stroke="#fffaf4" strokeWidth="4" />
        </g>
        <path fill="#FF5D3A" d="M78 78h204a52 52 0 0 1 52 52v70a52 52 0 0 1-52 52H168l-46 42v-42H78a52 52 0 0 1-52-52v-70a52 52 0 0 1 52-52z" />
        <rect x="108" y="112" width="150" height="92" rx="40" fill="#FFF6EA" />
        <circle cx="156" cy="154" r="9" fill="#241C15" />
        <circle cx="210" cy="154" r="9" fill="#241C15" />
        <path d="M156 176c12 16 42 16 54 0" fill="none" stroke="#241C15" strokeWidth="6" strokeLinecap="round" />
        <circle cx="132" cy="176" r="8" fill="#FFB3A1" opacity="0.9" />
        <circle cx="234" cy="176" r="8" fill="#FFB3A1" opacity="0.9" />
      </svg>
    </div>
  )
}
