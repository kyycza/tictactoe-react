import { otherRole } from '../../../utils/gameLogic.js';
import { getPlayer, getPlayerName, getWinner } from '../../../utils/room.js';

export function getMoveError(room, role, index) {
  if (role === 'spectator') return "You're watching this game, so you can't place a mark.";
  if (getWinner(room)) return 'This round is over. Press Play again to start a new one.';
  if (room.turn !== role) return `It's ${getPlayerName(room, room.turn)}'s turn. Please wait.`;
  if (room.board[index] !== '') return 'That square is already taken. Pick an empty one.';
  return '';
}

export function getTurnText(room, role) {
  const winner = getWinner(room);
  if (winner === 'draw') return "It's a draw!";
  if (winner) return `${getPlayerName(room, winner)} wins this round!`;
  if (room.turn === role) return 'Your turn!';
  if (role === 'spectator') return `${getPlayerName(room, room.turn)}'s turn`;
  return `Waiting for ${getPlayerName(room, room.turn)}…`;
}

export function getCardStatus(room, cardRole, role) {
  const winner = getWinner(room);
  if (winner === cardRole) return 'Winner!';
  if (winner === 'draw') return 'Draw';
  if (winner || room.turn !== cardRole) return 'Waiting…';
  return cardRole === role ? 'Your turn!' : 'Choosing a move…';
}

export function getRematchText(room, role) {
  const opponent = getPlayer(room, otherRole(role));
  if (getPlayer(room, role).rematch) return `Waiting for ${opponent.playerName} to press Play again…`;
  if (opponent.rematch) return `${opponent.playerName} wants a rematch!`;
  return '';
}