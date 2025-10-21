/*
============================================================================
REQUIREMENT TRACEABILITY
============================================================================
Requirement ID: REQ-TTT-UI-001
User Story: As a user, I want to play Tic Tac Toe against another human or a CPU with a modern UI and see scores and audit logs.
Acceptance Criteria: Board gameplay, winner/draw detection, AI mode, scoreboard, reset, audit logs, validation, error handling scaffold, responsive UI.
GxP Impact: NO - Local client-only demo; placeholders for RBAC/audit structure included.
Risk Level: LOW
Validation Protocol: VP-TTT-001
============================================================================
IMPORTS AND DEPENDENCIES
============================================================================
*/
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import './styles.css';
import Board from './components/Board';
import Scoreboard from './components/Scoreboard';
import Controls from './components/Controls';
import AuditLog from './components/AuditLog';
import { calculateWinner, isBoardFull, safeIndex } from './game/utils';
import { selectBestMove } from './game/ai';

// PUBLIC_INTERFACE
export default function App() {
  /**
   * This is the main Game component managing state and coordinating UI.
   * - Tracks board (9 squares), current player, mode (HUMAN/CPU), scores.
   * - Provides validation (no moves on filled cell or after game over).
   * - Generates a client-side audit log with ISO timestamps and action types.
   * - Shows error banner for unexpected states.
   */

  // Game state
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [mode, setMode] = useState('HUMAN'); // 'HUMAN' | 'CPU'
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });
  const [error, setError] = useState(null);
  const [auditOpen, setAuditOpen] = useState(false);

  // Audit log entries: {id, timestampISO, action, details}
  const [auditLog, setAuditLog] = useState(() => ([
    {
      id: `init-${Date.now()}`,
      timestampISO: new Date().toISOString(),
      action: 'CREATE',
      details: 'Application initialized',
    },
  ]));

  const currentPlayer = xIsNext ? 'X' : 'O';
  const winner = useMemo(() => calculateWinner(board), [board]);
  const isDraw = useMemo(() => !winner && isBoardFull(board), [board, winner]);
  const gameOver = Boolean(winner) || isDraw;

  // Helper: append audit entry
  const logEvent = useCallback((action, details, before = null, after = null) => {
    setAuditLog(prev => [
      ...prev,
      {
        id: `${action}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestampISO: new Date().toISOString(),
        action,
        details,
        before,
        after,
      },
    ]);
  }, []);

  // Error banner auto clear
  useEffect(() => {
    if (!error) return;
    const t = setTimeout(() => setError(null), 3000);
    return () => clearTimeout(t);
  }, [error]);

  // PUBLIC_INTERFACE
  const handleSquareClick = useCallback((index) => {
    /**
     * Handle a user click on a board square.
     * Validation:
     * - Index in range
     * - No move allowed if game over
     * - No move allowed if square occupied
     */
    try {
      if (!safeIndex(index)) {
        setError('Invalid move: index out of range.');
        return;
      }
      if (gameOver) {
        setError('Game over. Please start a new game.');
        return;
      }
      if (board[index]) {
        setError('Invalid move: square already occupied.');
        return;
      }

      const nextBoard = board.slice();
      nextBoard[index] = currentPlayer;

      logEvent('UPDATE', `Player ${currentPlayer} moved to ${index}`, { board }, { board: nextBoard });

      setBoard(nextBoard);
      const nextWinner = calculateWinner(nextBoard);
      const nextDraw = !nextWinner && isBoardFull(nextBoard);

      if (nextWinner) {
        setScores(s => {
          const updated = { ...s, [nextWinner]: s[nextWinner] + 1 };
          logEvent('UPDATE', `Score updated. Winner: ${nextWinner}`, { scores: s }, { scores: updated });
          return updated;
        });
      } else if (nextDraw) {
        setScores(s => {
          const updated = { ...s, draws: s.draws + 1 };
          logEvent('UPDATE', 'Score updated. Draw recorded', { scores: s }, { scores: updated });
          return updated;
        });
      } else {
        setXIsNext(!xIsNext);
      }
    } catch (e) {
      setError('An unexpected error occurred handling your move.');
      logEvent('UPDATE', `Error handling move: ${e?.message || 'unknown error'}`);
    }
  }, [board, currentPlayer, gameOver, isBoardFull, logEvent, xIsNext]);

  // CPU move effect
  useEffect(() => {
    if (mode !== 'CPU') return;
    if (gameOver) return;
    // CPU is always 'O' in this simple setup (human starts as X)
    if (currentPlayer !== 'O') return;

    const timer = setTimeout(() => {
      const idx = selectBestMove(board, 'O', 'X');
      if (idx !== null && safeIndex(idx) && !board[idx]) {
        // Programmatic move uses same handler to keep validation/audit consistent
        handleSquareClick(idx);
      }
    }, 350); // slight delay for better UX

    return () => clearTimeout(timer);
  }, [mode, gameOver, currentPlayer, board, handleSquareClick]);

  // PUBLIC_INTERFACE
  const newGame = useCallback(() => {
    const before = { board, xIsNext };
    setBoard(Array(9).fill(null));
    setXIsNext(true);
    logEvent('CREATE', 'New game started', before, { board: Array(9).fill(null), xIsNext: true });
  }, [board, xIsNext, logEvent]);

  // PUBLIC_INTERFACE
  const resetScores = useCallback(() => {
    const before = { scores };
    setScores({ X: 0, O: 0, draws: 0 });
    logEvent('RESET', 'Scores reset to zero', before, { scores: { X: 0, O: 0, draws: 0 } });
  }, [scores, logEvent]);

  // PUBLIC_INTERFACE
  const toggleMode = useCallback(() => {
    const next = mode === 'HUMAN' ? 'CPU' : 'HUMAN';
    logEvent('UPDATE', `Mode changed: ${mode} -> ${next}`, { mode }, { mode: next });
    setMode(next);
    // Start fresh game when switching modes for clarity
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  }, [mode, logEvent]);

  // RBAC placeholder
  // In a future release, inject authenticated user and roles here to control actions (move, reset, etc.)

  const statusText = winner
    ? `Winner: ${winner}`
    : isDraw
      ? 'Draw!'
      : `Current: ${currentPlayer}`;

  return (
    <div className="ttt-app">
      <div className="ttt-container">
        <header className="ttt-header">
          <h1 className="ttt-title">Tic Tac Toe</h1>
          <p className="ttt-subtitle">Ocean Professional</p>
        </header>

        {error && (
          <div role="alert" className="ttt-banner ttt-banner-error">
            {error}
          </div>
        )}

        {(winner || isDraw) && (
          <div role="status" className="ttt-banner ttt-banner-info" data-testid="game-over-banner">
            {winner ? `Game Over — ${winner} wins!` : 'Game Over — Draw!'}
          </div>
        )}

        <div className="ttt-status" aria-live="polite">
          {statusText}
        </div>

        <Board
          board={board}
          onSquareClick={handleSquareClick}
          disabled={gameOver}
        />

        <div className="ttt-bottom">
          <Scoreboard scores={scores} />
          <Controls
            mode={mode}
            onNewGame={newGame}
            onResetScores={resetScores}
            onToggleMode={toggleMode}
          />
        </div>

        <AuditLog
          open={auditOpen}
          onToggle={() => setAuditOpen(o => !o)}
          entries={auditLog}
        />

        <footer className="ttt-footer">
          <small>Demo only — No data leaves your browser.</small>
        </footer>
      </div>
    </div>
  );
}
