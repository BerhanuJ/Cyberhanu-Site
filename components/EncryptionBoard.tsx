/** Hero whiteboard: encryption as a sealed envelope only the recipient can open. */
export function EncryptionBoard() {
  return (
    <figure className="board">
      <svg
        viewBox="0 0 520 430"
        role="img"
        aria-label="Whiteboard drawing titled Encryption, explained. You send a locked envelope to a friend. The friend holds the only key. A snoop in the middle sees only a sealed envelope."
      >
        <g className="board-ink">
          <text x="28" y="50" className="board-title">Encryption, explained</text>
          <path className="draw draw-1 board-copper" d="M28 64c58-7 142 5 238-3" />

          <g className="draw draw-1">
            <path d="M36 150h78c4 0 6 2 6 6v46H30v-46c0-4 2-6 6-6z" />
            <path d="M20 204h110l-6 12H26z" />
            <path d="M58 178l10 9 22-20" />
          </g>
          <text x="75" y="248" textAnchor="middle">You</text>

          <g className="draw draw-2">
            <path d="M144 180c12-5 24-5 38-1" />
            <path d="M173 171l11 8-12 8" />
          </g>

          <g className="draw draw-2">
            <path className="board-fill" d="M202 138h116v84H202z" />
            <path d="M202 138l58 45 58-45" />
          </g>
          <g className="draw draw-3 board-copper">
            <path className="board-fill" d="M244 184h32v27h-32z" />
            <path d="M250 184v-8c0-13 20-13 20 0v8" />
            <path d="M260 194v7" />
          </g>
          <text x="260" y="120" textAnchor="middle">sealed + locked</text>

          <g className="draw draw-3">
            <path d="M336 180c12-5 24-5 38-1" />
            <path d="M365 171l11 8-12 8" />
          </g>

          <g className="draw draw-3">
            <path d="M406 150h78c4 0 6 2 6 6v46h-90v-46c0-4 2-6 6-6z" />
            <path d="M390 204h110l-6 12h-98z" />
          </g>
          <g className="draw draw-4 board-copper">
            <circle cx="430" cy="177" r="9" />
            <path d="M439 177h26M457 177v8M465 177v7" />
          </g>
          <text x="445" y="248" textAnchor="middle">Your friend</text>
          <text x="445" y="272" textAnchor="middle" className="board-copper-text">holds the key</text>

          <g className="draw draw-4">
            <path d="M260 296v-54" />
            <path d="M252 252l8-12 8 12" />
            <path d="M222 328c22-27 54-27 76 0-22 25-54 25-76 0z" />
            <circle cx="260" cy="327" r="10" />
          </g>
          <text x="260" y="378" textAnchor="middle">Snoop in the middle</text>
          <text x="260" y="403" textAnchor="middle" className="board-muted-text">sees an envelope, not the letter</text>
        </g>
      </svg>
    </figure>
  );
}
