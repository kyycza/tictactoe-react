export function saveSeat(seat) {
  sessionStorage.setItem('seat', JSON.stringify(seat));
}

export function getSavedSeat() {
  return JSON.parse(sessionStorage.getItem('seat'));
}

export function clearSeat() {
  sessionStorage.removeItem('seat');
}

function getSavedGames() {
  return JSON.parse(localStorage.getItem('historyGames')) || {};
}

export function saveGameInfo(gameid, info) {
  const games = { ...getSavedGames(), [gameid]: info };
  localStorage.setItem('historyGames', JSON.stringify(games));
}

export function getGameInfo(gameid) {
  return getSavedGames()[gameid] || null;
}

export function getSavedRooms() {
  const rooms = {};
  Object.entries(getSavedGames()).forEach(([gameid, info]) => {
    if (!rooms[info.room]) {
      const names = `${info.players.X.name} vs ${info.players.O.name}`;
      rooms[info.room] = { code: info.room, names, gameids: [] };
    }
    rooms[info.room].gameids.unshift(gameid);
  });
  return Object.values(rooms).reverse();
}