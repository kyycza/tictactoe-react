import { copyRoomCode } from '../utils/copyRoomCode.js';
import Icon from './Icon.jsx';

export default function RoomChip({ code }) {
  return (
    <button type="button" className="room-chip" aria-label={`Copy room code ${code}`} onClick={() => copyRoomCode(code)}>
      <span>ROOM:</span>
      <strong>{code}</strong>
      <Icon name="copy" />
    </button>
  );
}