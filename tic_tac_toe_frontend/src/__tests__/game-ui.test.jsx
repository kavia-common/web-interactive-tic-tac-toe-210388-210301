import { render, screen, fireEvent, within, act } from '@testing-library/react';
import App from '../App';

function getSquares() {
  return screen.getAllByTestId('ttt-square');
}

describe('Game UI - Human vs Human', () => {
  test('allows players to take turns and detect winner', () => {
    render(<App />);

    const squares = getSquares();
    // X moves
    fireEvent.click(squares[0]);
    expect(squares[0]).toHaveTextContent('X');
    // O moves
    fireEvent.click(squares[3]);
    expect(squares[3]).toHaveTextContent('O');
    // X moves
    fireEvent.click(squares[1]);
    // O moves
    fireEvent.click(squares[4]);
    // X winning move
    fireEvent.click(squares[2]);

    const banner = screen.getByTestId('game-over-banner');
    expect(banner).toHaveTextContent(/wins/i);

    // further moves disabled
    fireEvent.click(squares[5]);
    expect(squares[5]).toHaveTextContent('');
  });

  test('shows error when clicking occupied square', () => {
    render(<App />);
    const squares = getSquares();
    fireEvent.click(squares[0]); // X
    fireEvent.click(squares[0]); // invalid (occupied)
    expect(screen.getByRole('alert')).toHaveTextContent(/occupied/i);
  });
});

describe('Game UI - Human vs CPU', () => {
  test('CPU responds and game flows', async () => {
    render(<App />);
    const toggle = screen.getByRole('button', { name: /opponent/i });
    fireEvent.click(toggle); // switch to CPU

    const squares = getSquares();
    fireEvent.click(squares[0]); // Human X move

    // wait a bit for CPU move
    await act(async () => {
      await new Promise(r => setTimeout(r, 500));
    });

    // CPU should have moved somewhere
    const anyCpuMove = squares.some((s, i) => i !== 0 && s.textContent === 'O');
    expect(anyCpuMove).toBe(true);
  });
});

describe('Audit Log', () => {
  test('logs actions and displays entries', () => {
    render(<App />);
    const auditBtn = screen.getByRole('button', { name: /audit/i });
    fireEvent.click(auditBtn);

    const panel = screen.getByTestId('audit-panel');
    // initial entry + later entries after action
    const beforeCount = within(panel).getAllByText(/CREATE|UPDATE|RESET/).length;

    const newGameBtn = screen.getByRole('button', { name: /new game/i });
    fireEvent.click(newGameBtn);

    const afterCount = within(panel).getAllByText(/CREATE|UPDATE|RESET/).length;
    expect(afterCount).toBeGreaterThanOrEqual(beforeCount + 1);
  });
});
