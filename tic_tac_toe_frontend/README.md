# Tic Tac Toe Frontend (React)

Modern, responsive Tic Tac Toe game built with React functional components and hooks.

## Features
- Human vs Human or Human vs CPU (heuristic AI: win, block, center, corners, sides)
- Scoreboard with session persistence (in-memory during the session) and reset
- New Game control with board reset
- Client-side audit trail: ISO timestamps, action types (CREATE/UPDATE/RESET), basic before/after snapshots
- Validation & Error Handling: prevent invalid moves; inline error banner with auto-dismiss
- Ocean Professional styling: primary #2563EB, secondary/success #F59E0B, error #EF4444, bg #f9fafb, surface #ffffff, text #111827
- Responsive layout and accessible ARIA labels

## Components
- App (Game manager)
- Board, Square
- Scoreboard
- Controls
- AuditLog
- game/utils.js (winner detection, validation)
- game/ai.js (simple heuristic AI)

## GxP Notes
This is a client-only demo; no backend or persistence. An audit-like log is provided to illustrate ALCOA+ style traceability. RBAC and e-signature points are indicated in comments for future integration.

## Scripts
- npm start
- npm test
- npm run build
