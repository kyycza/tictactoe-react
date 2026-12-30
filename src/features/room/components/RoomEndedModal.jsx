import Modal from '../../../components/Modal.jsx';
import { getPlayer, getPlayerName, hasLostSeat } from '../../../utils/room.js';

function getMessage(room, seat) {
  if (!room) return 'This room no longer exists.';
  if (hasLostSeat(room, seat)) return 'You were away for too long, so you were removed from the lobby.';

  const isSpectator = seat.role === 'spectator';
  const didILeave = !isSpectator && getPlayer(room, seat.role).playerName === room.leftBy;
  if (room.gameid) return `${didILeave ? 'You' : room.leftBy} left the game, so the game has ended.`;
  if (isSpectator) {
    return `${room.leftBy} closed the room, so there's no game to watch. You can join another room.`;
  }
  return `${didILeave ? 'You' : room.leftBy} closed the room. You can create a new room or join another one.`;
}

function getTitle(room, seat) {
  if (room && hasLostSeat(room, seat)) return 'REMOVED FROM LOBBY';
  return room && room.gameid ? 'GAME ENDED' : 'ROOM CLOSED';
}

export default function RoomEndedModal({ seat, room, onClose }) {
  const hasScore = room && room.gameid && !hasLostSeat(room, seat);

  return (
    <Modal id="roomEnded-modal" title={getTitle(room, seat)} cardClass="ended-card" onClose={onClose}>
      <p className="modal-message">{getMessage(room, seat)}</p>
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