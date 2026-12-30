import { getSavedRooms } from '../../../utils/browserStorage.js';
import { getGameCountText } from '../helpers/loadHistory.js';
import HistoryItem from './HistoryItem.jsx';
import HistoryMessage from './HistoryMessage.jsx';

export default function RoomList({ onSelectRoom }) {
  const rooms = getSavedRooms();
  if (rooms.length === 0) return <HistoryMessage text="No rooms on this browser yet. Play a game first!" />;

  return (
    <div className="history-list">
      {rooms.map((room) => (
        <HistoryItem
          key={room.roomCode}
          badge={{ text: room.roomCode, type: 'room' }}
          title={`Room ${room.roomCode}`}
          subtitle={room.names}
          tag={getGameCountText(room.gameids.length)}
          onClick={() => onSelectRoom(room)}
        />
      ))}
    </div>
  );
}
