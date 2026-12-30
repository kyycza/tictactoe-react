import { useEffect, useState } from 'react';
import { getRoom, leaveRoom, markBack } from '../../api/roomApi.js';
import IconButton from '../../components/IconButton.jsx';
import StatusText from '../../components/StatusText.jsx';
import { getPlayer, hasLostSeat } from '../../utils/room.js';
import { showToast } from '../../utils/toast.js';
import GamePage from '../game/GamePage.jsx';
import LobbyPage from '../lobby/LobbyPage.jsx';
import LeaveRoomModal from './components/LeaveRoomModal.jsx';
import { getRoomNotices } from './helpers/roomNotices.js';

const RELOAD_TIME_MS = 1000;

export default function RoomPage({ seat, onExit, onEnded }) {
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
        const nextRoom = await getRoom(seat.code);
        if (!isActive) return;
        if (nextRoom.status === 'CLOSED' || hasLostSeat(nextRoom, seat)) {
          onEnded({ room: nextRoom });
          return;
        }

        setRooms((oldRooms) => ({ room: nextRoom, previousRoom: oldRooms.room }));
        if (hasError) showToast('Reconnected to the game server.');
        hasError = false;

        const me = getPlayer(nextRoom, seat.role);
        if (seat.role !== 'spectator' && me.away) await markBack(seat.code, seat.playerid);
      } catch (error) {
        if (!isActive) return;
        if (error.status === 404) {
          onEnded({ room: null });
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
  }, [seat, reloadCount, onEnded]);

  useEffect(() => {
    if (!room) return;
    getRoomNotices(previousRoom, room, seat.role).forEach((notice) => showToast(notice.text, notice.type));
  }, [room, previousRoom, seat]);

  useEffect(() => {
    function handleHashChange() {
      if (window.location.hash === '#room') return;
      window.history.pushState(null, '', '#room');
      setIsLeaving(true);
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  async function runAction(action) {
    try {
      const nextRoom = await action();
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
    if (seat.role === 'spectator') {
      onExit();
      return;
    }
    try {
      const nextRoom = await leaveRoom(seat.code, seat.playerid);
      if (room.gameid) onEnded({ room: nextRoom });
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
        <GamePage room={room} seat={seat} runAction={runAction} onQuit={() => setIsLeaving(true)} />
      ) : (
        <LobbyPage room={room} seat={seat} runAction={runAction} onBack={() => setIsLeaving(true)} />
      )}
      {isLeaving && (
        <LeaveRoomModal
          seat={seat}
          isInGame={room.gameid !== null}
          onConfirm={handleLeave}
          onCancel={() => setIsLeaving(false)}
        />
      )}
    </>
  );
}