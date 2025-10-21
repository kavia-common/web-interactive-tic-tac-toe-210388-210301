import React from 'react';

/*
============================================================================
REQUIREMENT TRACEABILITY
============================================================================
Requirement ID: REQ-TTT-AUDIT-001
User Story: As a QA, I can view a client-side audit log of moves and resets with ISO timestamps and action types.
Acceptance Criteria: Collapsible panel, shows latest-first entries with action and detail text.
GxP Impact: NO (frontend-only; structure mimics audit trail for demo)
Risk Level: LOW
Validation Protocol: VP-TTT-001
============================================================================
*/

// PUBLIC_INTERFACE
export default function AuditLog({ open, onToggle, entries }) {
  return (
    <div className="ttt-audit">
      <button className="btn btn-audit" onClick={onToggle} aria-expanded={open} aria-controls="audit-panel">
        {open ? 'Hide Audit' : 'Show Audit'}
      </button>

      {open && (
        <div id="audit-panel" className="ttt-audit-panel" data-testid="audit-panel">
          {entries.slice().reverse().map((e) => (
            <div key={e.id} className="ttt-audit-entry">
              <div className={`ttt-chip ttt-chip-${(e.action || 'UPDATE').toLowerCase()}`}>{e.action}</div>
              <div className="ttt-audit-meta">
                <span className="ttt-audit-time">{e.timestampISO}</span>
              </div>
              <div className="ttt-audit-details">{e.details}</div>
            </div>
          ))}
          {entries.length === 0 && <div className="ttt-audit-empty">No audit entries.</div>}
        </div>
      )}
    </div>
  );
}
