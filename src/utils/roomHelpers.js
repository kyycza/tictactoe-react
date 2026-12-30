import { getOpponentRole } from './gameLogic.js';

const WINNERS = { X_WON: 'X', O_WON: 'O', DRAW: 'draw', UNFINISHED: '' };
const DEFAULT_NAMES = { X: 'Player 1', O: 'Player 2' };

export function getPlayer(room, role) {
  return role === 'X' ? room.playerX : room.playerO;
}

export function getPlayerName(room, role) {
  const player = getPlayer(room, role);
  return player ? player.playerName : DEFAULT_NAMES[role];
}

export function getOpponentName(room, myRole) {
  return myRole === 'spectator' ? 'A player' : getPlayerName(room, getOpponentRole(myRole));
}

export function getWinner(room) {
  return WINNERS[room.result];
}

export function wasRemovedFromRoom(room, currentUser) {
  if (currentUser.role === 'spectator') return false;
  const player = getPlayer(room, currentUser.role);
  return !player || player.playerid !== currentUser.playerid;
}