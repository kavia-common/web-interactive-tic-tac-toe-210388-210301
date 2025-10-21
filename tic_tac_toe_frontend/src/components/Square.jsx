import React from 'react';

/*
============================================================================
REQUIREMENT TRACEABILITY
============================================================================
Requirement ID: REQ-TTT-UI-003
User Story: As a player, I can click an empty square to place my mark.
Acceptance Criteria: Square shows X/O, hover, disabled state for filled/over.
GxP Impact: NO
Risk Level: LOW
Validation Protocol: VP-TTT-001
============================================================================
*/

// PUBLIC_INTERFACE
export default function Square({ value, onClick, disabled, ariaLabel }) {
  /** A single Tic Tac Toe square with validation-aware disabling. */
  return (
    <button
      type="button"
      className={`ttt-square ${value ? 'ttt-square-filled' : ''}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      data-testid="ttt-square"
    >
      {value}
    </button>
  );
}
