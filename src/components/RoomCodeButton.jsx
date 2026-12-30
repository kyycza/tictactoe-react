import { copyRoomCode } from '../utils/copyRoomCode.js';
import Icon from './Icon.jsx';

export default function RoomCodeButton({ roomCode }) {
  return (
    <button
      type="button"
      className="room-chip"
      aria-label={`Copy room code ${roomCode}`}
      onClick={() => copyRoomCode(roomCode)}
    >
      <span>ROOM:</span>
      <strong>{roomCode}</strong>
      <Icon name="copy" />
    </button>
  );
}
