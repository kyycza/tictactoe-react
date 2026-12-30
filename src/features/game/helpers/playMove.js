import { saveMove } from '../../../api/gameApi.js';
import { getRoom } from '../../../api/roomApi.js';
import { formatDateSave } from '../../../utils/gameRecord.js';
import { getPlayer } from '../../../utils/room.js';
import { saveGameInfo } from '../../../utils/storage.js';

export async function playMove(room, seat, index) {
  await saveMove({
    gameid: room.gameid,
    playerid: seat.playerid,
    playerName: getPlayer(room, seat.role).playerName,
    symbol: seat.role,
    location: index,
    datesave: formatDateSave(new Date()),
  });

  saveGameInfo(room.gameid, {
    room: seat.code,
    players: {
      X: { name: room.playerX.playerName, character: room.playerX.character },
      O: { name: room.playerO.playerName, character: room.playerO.character },
    },
  });

  return getRoom(seat.code);
}