export function Mandap() {
  return (
    <svg
      viewBox="0 0 360 480"
      className="w-full max-w-[22rem] text-petrol"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <g id="bloom" fill="#fff8e8" stroke="#af7947">
          {Array.from({ length: 8 }, (_, i) => (
            <ellipse
              key={i}
              cy="-5"
              rx="2.7"
              ry="5"
              transform={`rotate(${45 * i})`}
            />
          ))}
          <circle r="3" fill="#cc9051" />
        </g>
        <g id="side">
          <path
            d="M30 407V190A150 150 0 0 1 180 40M39 407V190A141 141 0 0 1 180 49"
            stroke="#bb955d"
          />
          <path
            d="M66 399V210Q110 210 109 179Q142 185 144 155Q170 159 180 131"
            strokeWidth="2"
          />
          <path d="M55 399V195Q98 196 98 165Q131 170 134 141Q170 146 180 110" />
          <path
            d="M77 220Q100 276 180 207M77 220Q103 297 180 207M77 220Q108 311 180 207"
            stroke="#b57b43"
            strokeDasharray="2 4"
            strokeWidth="3"
          />
          <path d="M66 231H80V386H66ZM73 244V374" fill="#f5e6ca" />
          {[220, 230, 383, 393].map((y) => (
            <rect
              key={y}
              x="60"
              y={y}
              width="26"
              height="7"
              rx="3"
              fill="#dcb980"
            />
          ))}
          <path
            d="M115 248V303M115 282l4 5-4 5-4-5Z M104 315H126Q119 312 119 305Q115 299 111 305Q111 312 104 315Z"
            fill="#e9bd78"
            stroke="#94602f"
          />
          <circle cx="115" cy="318" r="2" fill="#94602f" stroke="none" />
          <path
            d="M38 408Q19 366 51 329Q60 351 38 408M42 407Q45 363 94 343Q88 377 42 407M44 407Q16 402 10 364Q36 374 44 407M44 407Q69 374 111 383Q89 409 44 407"
            fill="#96b7a5"
          />
          <path d="M21 382L44 407L81 358M44 407L49 347M44 407L92 390" />
          {[
            [35, 401],
            [56, 390],
            [75, 404],
            [58, 410],
            [68, 215],
            [85, 206],
            [99, 193],
            [109, 176],
            [128, 173],
            [141, 160],
          ].map(([x, y]) => (
            <use key={x} href="#bloom" x={x} y={y} />
          ))}
        </g>
      </defs>
      <circle cx="180" cy="318" r="73" fill="#fce4bd" stroke="none" />
      <use href="#side" />
      <use href="#side" transform="translate(360) scale(-1 1)" />
      <path
        d="M180 17L185 29L180 41L175 29Z M180 67L185 83L180 99L175 83Z"
        fill="#bb955d"
        stroke="#bb955d"
      />
      <use href="#bloom" x="180" y="207" />
      <path d="M22 421H338M47 429H313M80 437H280" />
      <g stroke="#a46a32" fill="#f6c478">
        <path d="M149 393H211L202 406H158ZM155 406H205L213 420H147Z" />
        <path d="M180 393Q145 385 164 348Q166 364 175 362Q170 342 187 324Q183 346 196 359L202 347Q217 384 180 393Z" />
        <path d="M180 393Q165 381 184 359Q197 381 180 393Z" fill="#fff6dc" />
      </g>
    </svg>
  );
}
