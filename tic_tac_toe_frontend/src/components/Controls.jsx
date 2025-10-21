import React from 'react';

/*
============================================================================
REQUIREMENT TRACEABILITY
============================================================================
Requirement ID: REQ-TTT-UI-005
User Story: As a user, I can start a new game, reset scores, and switch between Human and CPU modes.
Acceptance Criteria: Buttons for New Game, Reset Scores, Toggle Opponent; clear labels and ARIA.
GxP Impact: NO
Risk Level: LOW
Validation Protocol: VP-TTT-001
============================================================================
*/

// PUBLIC_INTERFACE
export default function Controls({ mode, onNewGame, onResetScores, onToggleMode }) {
  return (
    <div className="ttt-controls">
      <button className="btn btn-primary" onClick={onNewGame} aria-label="Start New Game">
        New Game
      </button>
      <button className="btn btn-secondary" onClick={onResetScores} aria-label="Reset Scores">
        Reset Scores
      </button>
      <button className="btn btn-outline" onClick={onToggleMode} aria-label="Toggle Opponent">
        Opponent: {mode === 'CPU' ? 'CPU' : 'Human'}
      </button>
    </div>
  );
}
