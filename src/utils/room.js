import { otherRole } from './gameLogic.js';

const WINNERS = { X_WON: 'X', O_WON: 'O', DRAW: 'draw', UNFINISHED: '' };
const DEFAULT_NAMES = { X: 'Player 1', O: 'Player 2' };

export function getPlayer(room, role) {
  return role === 'X' ? room.playerX : room.playerO;
}

export function getPlayerName(room, role) {
  const player = getPlayer(room, role);
  return player ? player.playerName : DEFAULT_NAMES[role];
}

export function getOpponentName(room, role) {
  return role === 'spectator' ? 'A player' : getPlayerName(room, otherRole(role));
}

export function getWinner(room) {
  return WINNERS[room.result];
}

export function hasLostSeat(room, seat) {
  if (seat.role === 'spectator') return false;
  const player = getPlayer(room, seat.role);
  return !player || player.playerid !== seat.playerid;
}