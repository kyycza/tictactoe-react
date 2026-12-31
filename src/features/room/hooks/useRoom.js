import { useEffect, useState } from 'react';
import { getRoom, markBack } from '../../../api/roomApi.js';
import { listenToRoom } from '../../../api/roomSocket.js';
import { getPlayer, wasRemovedFromRoom } from '../../../utils/roomHelpers.js';
import { showToast } from '../../../utils/toast.js';
import { getRoomChangeMessages } from '../helpers/roomChangeMessages.js';

const RELOAD_TIME_MS = 5000;

export default function useRoom(currentUser, onRoomEnded) {
  const [rooms, setRooms] = useState({ room: null, previousRoom: null });
  const [reloadCount, setReloadCount] = useState(0);
  const { room, previousRoom } = rooms;

  useEffect(() => {
    let isActive = true;
    let hasError = false;
    let timer = null;

    async function loadRoom() {
      try {
        const nextRoom = await getRoom(currentUser.roomCode);
        if (!isActive) return;
        if (nextRoom.status === 'CLOSED' || wasRemovedFromRoom(nextRoom, currentUser)) {
          onRoomEnded(nextRoom);
          return;
        }

        setRooms((oldRooms) => ({ room: nextRoom, previousRoom: oldRooms.room }));
        if (hasError) showToast('Reconnected to the game server.');
        hasError = false;

        const me = getPlayer(nextRoom, currentUser.role);
        if (currentUser.role !== 'spectator' && me.away) await markBack(currentUser.roomCode, currentUser.playerid);
      } catch (error) {
        if (!isActive) return;
        if (error.status === 404) {
          onRoomEnded({ status: 'NOT_FOUND' });
          return;
        }
        if (!hasError) showToast(`${error.message} Retrying…`, 'error');
        hasError = true;
      }
      if (isActive) timer = setTimeout(loadRoom, RELOAD_TIME_MS);
    }

    loadRoom();
    return () => {
      isActive = false;
      clearTimeout(timer);
    };
  }, [currentUser, reloadCount, onRoomEnded]);

  useEffect(() => {
    function handleRoomChange() {
      setReloadCount((count) => count + 1);
    }

    return listenToRoom(currentUser.roomCode, handleRoomChange);
  }, [currentUser.roomCode]);

  useEffect(() => {
    if (!room) return;
    getRoomChangeMessages(previousRoom, room, currentUser.role).forEach((message) =>
      showToast(message.text, message.type),
    );
  }, [room, previousRoom, currentUser]);

  async function updateRoom(sendUpdate) {
    try {
      const nextRoom = await sendUpdate();
      const isNewRound = nextRoom.round > room.round;
      setRooms({ room: nextRoom, previousRoom: isNewRound ? room : nextRoom });
      setReloadCount((count) => count + 1);
      return true;
    } catch (error) {
      showToast(error.message, 'error');
      return false;
    }
  }

  return { room, updateRoom };
}
