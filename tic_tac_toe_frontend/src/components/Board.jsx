import React from 'react';
import Square from './Square';

/*
============================================================================
REQUIREMENT TRACEABILITY
============================================================================
Requirement ID: REQ-TTT-UI-002
User Story: As a player, I see a 3x3 board and can click available squares to make moves.
Acceptance Criteria: 9 squares, disabled when game over, prevent clicking filled cells.
GxP Impact: NO
Risk Level: LOW
Validation Protocol: VP-TTT-001
============================================================================
*/

// PUBLIC_INTERFACE
export default function Board({ board, onSquareClick, disabled = false }) {
  /** Render 3x3 grid of squares with basic validation guards.
   * Parameters:
   * - board: string[] length 9 with 'X' | 'O' | null
   * - onSquareClick: (index:number)=>void
   * - disabled: boolean to disable moves (e.g., after game end)
   */
  return (
    <div className="ttt-board" role="grid" aria-label="Tic Tac Toe Board">
      {board.map((value, idx) => (
        <Square
          key={idx}
          value={value}
          onClick={() => {
            if (disabled) return;
            if (value !== null) return; // block filled cells
            onSquareClick(idx);
          }}
          disabled={disabled || value !== null}
          ariaLabel={`Square ${idx}`}
        />
      ))}
    </div>
  );
}
