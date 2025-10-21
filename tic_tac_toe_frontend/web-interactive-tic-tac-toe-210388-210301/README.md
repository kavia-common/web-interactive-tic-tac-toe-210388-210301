# web-interactive-tic-tac-toe-210388-210301

Tic Tac Toe web app with Human vs Human and Human vs CPU play modes, Ocean Professional UI, client-side audit log, validation and initial Jest/RTL tests.

Workspace structure:
- tic_tac_toe_frontend/ → React app (Create React App)

Run locally:
- cd tic_tac_toe_frontend
- npm install
- npm start (open http://localhost:3000)
- npm test

Features:
- 3x3 board with turn indicator and game-over banner
- Human vs Human or Human vs CPU (heuristic AI)
- Scoreboard (X, O, Draws) with Reset
- New Game control
- Client-side audit panel with ISO timestamps and action type chips (CREATE/UPDATE/RESET)
- Responsive, modern UI with gradient accents and subtle shadows

Notes:
- No backend. All data is kept in session memory.
- GxP placeholders: inline comments for future RBAC/e-signature integration and audit-like logging in the frontend only.
