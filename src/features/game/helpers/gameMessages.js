import { getOpponentRole } from '../../../utils/gameLogic.js';
import { getPlayer, getPlayerName, getWinner } from '../../../utils/roomHelpers.js';

export function getMoveError(room, myRole, index) {
  if (myRole === 'spectator') return "You're watching this game, so you can't place a mark.";
  if (getWinner(room)) return 'This round is over. Press Play again to start a new one.';
  if (room.turn !== myRole) return `It's ${getPlayerName(room, room.turn)}'s turn. Please wait.`;
  if (room.board[index] !== '') return 'That square is already taken. Pick an empty one.';
  return '';
}

export function getTurnText(room, myRole) {
  const winner = getWinner(room);
  if (winner === 'draw') return "It's a draw!";
  if (winner) return `${getPlayerName(room, winner)} wins this round!`;
  if (room.turn === myRole) return 'Your turn!';
  if (myRole === 'spectator') return `${getPlayerName(room, room.turn)}'s turn`;
  return `Waiting for ${getPlayerName(room, room.turn)}…`;
}

export function getCardStatus(room, playerRole, myRole) {
  const winner = getWinner(room);
  if (winner === playerRole) return 'Winner!';
  if (winner === 'draw') return 'Draw';
  if (winner || room.turn !== playerRole) return 'Waiting…';
  return playerRole === myRole ? 'Your turn!' : 'Choosing a move…';
}

export function getRematchText(room, myRole) {
  const opponent = getPlayer(room, getOpponentRole(myRole));
  if (getPlayer(room, myRole).rematch) return `Waiting for ${opponent.playerName} to press Play again…`;
  if (opponent.rematch) return `${opponent.playerName} wants a rematch!`;
  return '';
}