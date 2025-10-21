import React from 'react';

/*
============================================================================
REQUIREMENT TRACEABILITY
============================================================================
Requirement ID: REQ-TTT-UI-004
User Story: As a player, I can see the cumulative score (X wins, O wins, draws).
Acceptance Criteria: Shows three numbers; updates on win/draw; persists in session state.
GxP Impact: NO
Risk Level: LOW
Validation Protocol: VP-TTT-001
============================================================================
*/

// PUBLIC_INTERFACE
export default function Scoreboard({ scores }) {
  return (
    <div className="ttt-scoreboard" aria-label="Scoreboard">
      <div className="ttt-score ttt-score-x">
        <span className="ttt-score-label">X</span>
        <span className="ttt-score-value">{scores.X}</span>
      </div>
      <div className="ttt-score ttt-score-o">
        <span className="ttt-score-label">O</span>
        <span className="ttt-score-value">{scores.O}</span>
      </div>
      <div className="ttt-score ttt-score-draw">
        <span className="ttt-score-label">Draws</span>
        <span className="ttt-score-value">{scores.draws}</span>
      </div>
    </div>
  );
}
