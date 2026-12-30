import Modal from '../../../components/Modal.jsx';
import { getPlayer, getPlayerName, wasRemovedFromRoom } from '../../../utils/roomHelpers.js';

function getMessage(room, currentUser) {
  if (room.status === 'NOT_FOUND') return 'This room no longer exists.';
  if (wasRemovedFromRoom(room, currentUser)) return 'You were away for too long, so you were removed from the lobby.';

  const isSpectator = currentUser.role === 'spectator';
  const didILeave = !isSpectator && getPlayer(room, currentUser.role).playerName === room.leftBy;
  if (room.gameid) return `${didILeave ? 'You' : room.leftBy} left the game, so the game has ended.`;
  if (isSpectator) {
    return `${room.leftBy} closed the room, so there's no game to watch. You can join another room.`;
  }
  return `${didILeave ? 'You' : room.leftBy} closed the room. You can create a new room or join another one.`;
}

function getTitle(room, currentUser) {
  if (room.status === 'NOT_FOUND') return 'ROOM CLOSED';
  if (wasRemovedFromRoom(room, currentUser)) return 'REMOVED FROM LOBBY';
  return room.gameid ? 'GAME ENDED' : 'ROOM CLOSED';
}

export default function RoomEndedModal({ currentUser, room, onClose }) {
  const hasScore = room.gameid && !wasRemovedFromRoom(room, currentUser);

  return (
    <Modal id="roomEnded-modal" title={getTitle(room, currentUser)} cardClass="ended-card" onClose={onClose}>
      <p className="modal-message">{getMessage(room, currentUser)}</p>
      {hasScore && (
        <div className="modal-details">
          <p>FINAL SCORE</p>
          <p>
            {getPlayerName(room, 'X')} {room.scoreX} – {room.scoreO} {getPlayerName(room, 'O')}
          </p>
          <p>Draws: {room.draws}</p>
        </div>
      )}
    </Modal>
  );
}