import { calculateWinner, isBoardFull, safeIndex } from '../game/utils';
import { selectBestMove } from '../game/ai';

describe('Utils: calculateWinner', () => {
  test('detects row win', () => {
    const b = ['X','X','X', null, null, null, null, null, null];
    expect(calculateWinner(b)).toBe('X');
  });

  test('detects column win', () => {
    const b = ['O', null, null, 'O', null, null, 'O', null, null];
    expect(calculateWinner(b)).toBe('O');
  });

  test('detects diagonal win', () => {
    const b = ['X', null, null, null, 'X', null, null, null, 'X'];
    expect(calculateWinner(b)).toBe('X');
  });

  test('no winner returns null', () => {
    const b = Array(9).fill(null);
    expect(calculateWinner(b)).toBe(null);
  });
});

describe('Utils: isBoardFull', () => {
  test('empty board false', () => {
    expect(isBoardFull(Array(9).fill(null))).toBe(false);
  });
  test('full board true', () => {
    const b = Array(9).fill('X');
    expect(isBoardFull(b)).toBe(true);
  });
});

describe('Utils: safeIndex', () => {
  test('valid indices', () => {
    for (let i=0;i<9;i++) expect(safeIndex(i)).toBe(true);
  });
  test('invalid indices', () => {
    expect(safeIndex(-1)).toBe(false);
    expect(safeIndex(9)).toBe(false);
    expect(safeIndex(2.5)).toBe(false);
    expect(safeIndex('1')).toBe(false);
  });
});

describe('AI: selectBestMove', () => {
  test('wins when possible', () => {
    const board = ['O','O',null, null,null,null, null,null,null];
    const move = selectBestMove(board, 'O', 'X');
    expect(move).toBe(2);
  });
  test('blocks human win', () => {
    const board = ['X','X',null, null,null,null, null,null,null];
    const move = selectBestMove(board, 'O', 'X');
    expect(move).toBe(2);
  });
  test('takes center, then corners, then sides', () => {
    let board = Array(9).fill(null);
    expect(selectBestMove(board, 'O', 'X')).toBe(4);
    board[4] = 'X';
    const m2 = selectBestMove(board, 'O', 'X');
    expect([0,2,6,8]).toContain(m2);
  });
});
