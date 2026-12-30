import { getOpponentName, getPlayer, getPlayerName } from '../../../utils/roomHelpers.js';

function success(text) {
  return { text, type: 'success' };
}

function error(text) {
  return { text, type: 'error' };
}

export function getRoomChangeMessages(oldRoom, newRoom, myRole) {
  if (!oldRoom || newRoom.status === 'CLOSED') return [];
  if (newRoom.status === 'WAITING' && myRole !== 'O') {
    if (!oldRoom.playerO && newRoom.playerO) {
      return [success(`${newRoom.playerO.playerName} joined the game.`)];
    }
    if (oldRoom.playerO && !newRoom.playerO) {
      return [error(`${oldRoom.playerO.playerName} left the lobby. Waiting for another player…`)];
    }
  }
  return [...getRoundMessages(oldRoom, newRoom, myRole), ...getPlayerMessages(oldRoom, newRoom, myRole)];
}

function getRoundMessages(oldRoom, newRoom, myRole) {
  if (newRoom.round > oldRoom.round) {
    return [success(`Round ${newRoom.round}! ${getPlayerName(newRoom, newRoom.turn)} goes first.`)];
  }
  if (oldRoom.gameid && newRoom.gameid !== oldRoom.gameid) {
    return [error(`${getOpponentName(newRoom, myRole)} restarted the round.`)];
  }
  return [];
}

function getPlayerMessages(oldRoom, newRoom, myRole) {
  const messages = [];
  ['X', 'O'].forEach((playerRole) => {
    const before = getPlayer(oldRoom, playerRole);
    const now = getPlayer(newRoom, playerRole);
    if (playerRole === myRole || !before || !now) return;

    const name = now.playerName;
    if (!before.away && now.away) messages.push(error(`${name} disconnected. Waiting for them to come back…`));
    if (before.away && !now.away) messages.push(success(`${name} is back!`));
    if (!before.rematch && now.rematch) messages.push(success(`${name} wants a rematch!`));
  });
  return messages;
}