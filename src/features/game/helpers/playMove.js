import { saveMove } from '../../../api/gameApi.js';
import { getRoom } from '../../../api/roomApi.js';
import { saveGameInfo } from '../../../utils/browserStorage.js';
import { formatDateSave } from '../../../utils/gameRecord.js';
import { getPlayer } from '../../../utils/roomHelpers.js';

export async function playMove(room, currentUser, index) {
  await saveMove({
    gameid: room.gameid,
    playerid: currentUser.playerid,
    playerName: getPlayer(room, currentUser.role).playerName,
    symbol: currentUser.role,
    location: index,
    datesave: formatDateSave(new Date()),
  });

  saveGameInfo(room.gameid, {
    room: currentUser.roomCode,
    players: {
      X: { name: room.playerX.playerName, character: room.playerX.character },
      O: { name: room.playerO.playerName, character: room.playerO.character },
    },
  });

  return getRoom(currentUser.roomCode);
}