import { useState } from 'react';
import { leaveRoom } from '../../api/roomApi.js';
import IconButton from '../../components/IconButton.jsx';
import StatusText from '../../components/StatusText.jsx';
import { showToast } from '../../utils/toast.js';
import GamePage from '../game/GamePage.jsx';
import LobbyPage from '../lobby/LobbyPage.jsx';
import LeaveRoomModal from './components/LeaveRoomModal.jsx';
import useBackButton from './hooks/useBackButton.js';
import useRoom from './hooks/useRoom.js';

export default function RoomPage({ currentUser, onExit, onRoomEnded }) {
  const { room, updateRoom } = useRoom(currentUser, onRoomEnded);
  const [isLeaving, setIsLeaving] = useState(false);
  useBackButton(handleLeaveRequest);

  function handleLeaveRequest() {
    setIsLeaving(true);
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
        <GamePage room={room} currentUser={currentUser} updateRoom={updateRoom} onQuit={handleLeaveRequest} />
      ) : (
        <LobbyPage room={room} currentUser={currentUser} updateRoom={updateRoom} onBack={handleLeaveRequest} />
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
