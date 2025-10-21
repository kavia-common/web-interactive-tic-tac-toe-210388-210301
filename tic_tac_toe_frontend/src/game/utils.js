/*
============================================================================
REQUIREMENT TRACEABILITY
============================================================================
Requirement ID: REQ-TTT-LOGIC-001
User Story: As a developer, I need pure functions to detect winners and validate board state.
Acceptance Criteria: calculateWinner, isBoardFull, safeIndex exported and tested.
GxP Impact: NO
Risk Level: LOW
Validation Protocol: VP-TTT-001
============================================================================
*/

// PUBLIC_INTERFACE
export function calculateWinner(squares) {
  /** Determine winner for a 3x3 board.
   * @param {Array<string|null>} squares - length 9 array
   * @returns {'X'|'O'|null} Winner symbol or null
   */
  const lines = [
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // cols
    [0,4,8],[2,4,6]          // diagonals
  ];
  for (const [a,b,c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

// PUBLIC_INTERFACE
export function isBoardFull(squares) {
  /** @returns {boolean} true if no null spaces */
  return squares.every(cell => cell !== null);
}

// PUBLIC_INTERFACE
export function safeIndex(index) {
  /** Validate board index within [0..8] */
  return Number.isInteger(index) && index >= 0 && index <= 8;
}
