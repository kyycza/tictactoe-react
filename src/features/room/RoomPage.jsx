import { useEffect, useState } from 'react';
import { getRoom, leaveRoom, markBack } from '../../api/roomApi.js';
import IconButton from '../../components/IconButton.jsx';
import StatusText from '../../components/StatusText.jsx';
import { getPlayer, wasRemovedFromRoom } from '../../utils/roomHelpers.js';
import { showToast } from '../../utils/toast.js';
import GamePage from '../game/GamePage.jsx';
import LobbyPage from '../lobby/LobbyPage.jsx';
import LeaveRoomModal from './components/LeaveRoomModal.jsx';
import { getRoomChangeMessages } from './helpers/roomChangeMessages.js';

const RELOAD_TIME_MS = 1000;

export default function RoomPage({ currentUser, onExit, onRoomEnded }) {
  const [rooms, setRooms] = useState({ room: null, previousRoom: null });
  const [reloadCount, setReloadCount] = useState(0);
  const [isLeaving, setIsLeaving] = useState(false);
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
    if (!room) return;
    getRoomChangeMessages(previousRoom, room, currentUser.role).forEach((message) =>
      showToast(message.text, message.type),
    );
  }, [room, previousRoom, currentUser]);

  useEffect(() => {
    function handleHashChange() {
      if (window.location.hash === '#room') return;
      window.history.pushState(null, '', '#room');
      setIsLeaving(true);
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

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

  async function handleLeave() {
    if (currentUser.role === 'spectator') {
      onExit();
      return;
    }
    try {
      const nextRoom = await leaveRoom(currentUser.roomCode, currentUser.playerid);
      if (room.gameid) onRoomEnded(nextRoom);
      else onExit();
    } catch (error) {
      showToast(error.message, 'error');
      onExit();
    }
  }

  if (!room) {
    return (
      <main className="screen">
        <IconButton icon="back" text="BACK" className="btn-glass" onClick={onExit} />
        <p className="hint">
          <StatusText text="Loading the room…" />
        </p>
      </main>
    );
  }

  return (
    <>
      {room.gameid ? (
        <GamePage room={room} currentUser={currentUser} updateRoom={updateRoom} onQuit={() => setIsLeaving(true)} />
      ) : (
        <LobbyPage room={room} currentUser={currentUser} updateRoom={updateRoom} onBack={() => setIsLeaving(true)} />
      )}
      {isLeaving && (
        <LeaveRoomModal
          currentUser={currentUser}
          isInGame={room.gameid !== null}
          onConfirm={handleLeave}
          onCancel={() => setIsLeaving(false)}
        />
      )}
    </>
  );
}
