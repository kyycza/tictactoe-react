import { useState } from 'react';
import { getRoom } from '../../../api/roomApi.js';
import mascotJoin from '../../../assets/mascots/mascot-join.png';
import FormField from '../../../components/FormField.jsx';
import Modal from '../../../components/Modal.jsx';
import RoomCodeInput from '../../../components/RoomCodeInput.jsx';
import StatusText from '../../../components/StatusText.jsx';
import { showToast } from '../../../utils/toast.js';
import { checkRoomCode } from '../../../utils/validation.js';

const NO_ROOM_MESSAGE = 'No room found. Please try again.';

export default function SpectateModal({ onEnterRoom, onClose }) {
  const [codeLetters, setCodeLetters] = useState(['', '', '', '', '']);
  const [codeError, setCodeError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  function handleCodeChange(nextCodeLetters) {
    setCodeLetters(nextCodeLetters);
    setCodeError('');
  }

  async function handleWatch() {
    if (isLoading) return;
    const roomCode = codeLetters.join('');
    const error = checkRoomCode(roomCode);
    setCodeError(error);
    if (error) return;

    setIsLoading(true);
    try {
      const room = await getRoom(roomCode);
      if (room.status !== 'CLOSED') {
        showToast("You're watching this game.");
        onEnterRoom({ roomCode, role: 'spectator', playerid: '' });
        return;
      }
      setCodeError(NO_ROOM_MESSAGE);
    } catch (error) {
      if (error.status === 404) setCodeError(NO_ROOM_MESSAGE);
      else showToast(error.message, 'error');
    }
    setIsLoading(false);
  }

  return (
    <Modal
      id="spectate-modal"
      title="SPECTATE"
      mascot={mascotJoin}
      mascotClass="mascot-right mascot-behind"
      onClose={onClose}
      actions={
        <button type="button" className="btn btn-primary" disabled={isLoading} onClick={handleWatch}>
          WATCH GAME
        </button>
      }
    >
      <p className="form-message">Enter the room code to watch the game.</p>
      <FormField label="Room code" inputId="room-code-0" error={codeError}>
        <RoomCodeInput codeLetters={codeLetters} hasFocus onChange={handleCodeChange} onEnter={handleWatch} />
      </FormField>
      {isLoading && (
        <p className="form-message">
          <StatusText text="Finding the game…" />
        </p>
      )}
    </Modal>
  );
}