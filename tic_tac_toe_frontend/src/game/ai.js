/*
============================================================================
REQUIREMENT TRACEABILITY
============================================================================
Requirement ID: REQ-TTT-AI-001
User Story: As a solo player, I can play against a basic CPU that makes reasonable moves.
Acceptance Criteria: Heuristic: win if possible, block opponent, take center, then corners, then sides.
GxP Impact: NO
Risk Level: LOW
Validation Protocol: VP-TTT-001
============================================================================
*/

import { calculateWinner } from './utils';

// PUBLIC_INTERFACE
export function selectBestMove(board, ai='O', human='X') {
  /** Return best move index or null if none.
   * Strategy:
   * 1. If AI can win in one move, do it.
   * 2. If human can win next, block it.
   * 3. Take center if open.
   * 4. Take a corner if open.
   * 5. Take any side.
   */
  const empty = board
    .map((v, i) => (v === null ? i : null))
    .filter((v) => v !== null);

  if (empty.length === 0) return null;

  // 1. Win if possible
  for (const idx of empty) {
    const temp = board.slice();
    temp[idx] = ai;
    if (calculateWinner(temp) === ai) return idx;
  }

  // 2. Block human win
  for (const idx of empty) {
    const temp = board.slice();
    temp[idx] = human;
    if (calculateWinner(temp) === human) return idx;
  }

  // 3. Center
  if (empty.includes(4)) return 4;

  // 4. Corners
  const corners = [0, 2, 6, 8];
  for (const c of corners) if (empty.includes(c)) return c;

  // 5. Sides
  const sides = [1, 3, 5, 7];
  for (const s of sides) if (empty.includes(s)) return s;

  return empty[0] ?? null;
}
