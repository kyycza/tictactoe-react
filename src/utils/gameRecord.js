import { checkWin, createEmptyBoard, getOpponentRole, isBoardFull } from './gameLogic.js';

function twoDigits(number) {
  return String(number).padStart(2, '0');
}

export function formatDateSave(date) {
  const day = [date.getFullYear(), twoDigits(date.getMonth() + 1), twoDigits(date.getDate())].join('-');
  const time = [twoDigits(date.getHours()), twoDigits(date.getMinutes()), twoDigits(date.getSeconds())].join(':');
  return `${day} ${time}`;
}

export function buildBoard(moves) {
  const board = createEmptyBoard();
  moves.forEach((move) => {
    board[move.location] = move.symbol;
  });
  return board;
}

export function getGameSummary(moves) {
  const names = { X: '', O: '' };
  moves.forEach((move) => {
    names[move.symbol] = move.playerName;
  });

  const board = buildBoard(moves);
  const win = checkWin(board);
  if (win) return { names, result: 'won', winner: win.winner, winLine: win.line };
  if (isBoardFull(board)) return { names, result: 'draw', winner: '', winLine: [] };
  return { names, result: 'incomplete', winner: '', winLine: [] };
}

export function getResultText(summary) {
  if (summary.result === 'won') return `${summary.names[summary.winner]} won`;
  if (summary.result === 'draw') return 'Draw';
  return 'Incomplete';
}

export function getResultBadge(summary) {
  if (summary.result === 'won') return { text: summary.winner, type: summary.winner };
  if (summary.result === 'draw') return { text: 'D', type: 'draw' };
  return { text: '…', type: 'incomplete' };
}

export function getPlayerResult(summary, moves, playerid) {
  const myMove = moves.find((move) => move.playerid === playerid);
  if (!myMove || summary.result === 'incomplete') {
    return { text: 'Incomplete', badge: { text: '…', type: 'incomplete' } };
  }

  const opponent = summary.names[getOpponentRole(myMove.symbol)];
  if (summary.result === 'draw') {
    return { text: `Draw with ${opponent}`, badge: { text: 'D', type: 'draw' } };
  }
  if (summary.winner === myMove.symbol) {
    return { text: `Beat ${opponent}`, badge: { text: 'W', type: 'win' } };
  }
  return { text: `Lost to ${opponent}`, badge: { text: 'L', type: 'lose' } };
}
