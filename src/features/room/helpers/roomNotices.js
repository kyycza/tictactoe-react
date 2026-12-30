import { getOpponentName, getPlayer, getPlayerName } from '../../../utils/room.js';

function success(text) {
  return { text, type: 'success' };
}

function error(text) {
  return { text, type: 'error' };
}

export function getRoomNotices(oldRoom, newRoom, role) {
  if (!oldRoom || newRoom.status === 'CLOSED') return [];
  if (newRoom.status === 'WAITING' && role !== 'O') {
    if (!oldRoom.playerO && newRoom.playerO) {
      return [success(`${newRoom.playerO.playerName} joined the game.`)];
    }
    if (oldRoom.playerO && !newRoom.playerO) {
      return [error(`${oldRoom.playerO.playerName} left the lobby. Waiting for another player…`)];
    }
  }
  return [...getRoundNotices(oldRoom, newRoom, role), ...getPlayerNotices(oldRoom, newRoom, role)];
}

function getRoundNotices(oldRoom, newRoom, role) {
  if (newRoom.round > oldRoom.round) {
    return [success(`Round ${newRoom.round}! ${getPlayerName(newRoom, newRoom.turn)} goes first.`)];
  }
  if (oldRoom.gameid && newRoom.gameid !== oldRoom.gameid) {
    return [error(`${getOpponentName(newRoom, role)} restarted the round.`)];
  }
  return [];
}

function getPlayerNotices(oldRoom, newRoom, role) {
  const notices = [];
  ['X', 'O'].forEach((otherPlayer) => {
    const before = getPlayer(oldRoom, otherPlayer);
    const now = getPlayer(newRoom, otherPlayer);
    if (otherPlayer === role || !before || !now) return;

    const name = now.playerName;
    if (!before.away && now.away) notices.push(error(`${name} disconnected. Waiting for them to come back…`));
    if (before.away && !now.away) notices.push(success(`${name} is back!`));
    if (!before.rematch && now.rematch) notices.push(success(`${name} wants a rematch!`));
  });
  return notices;
}