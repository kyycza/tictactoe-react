import { useState } from 'react';
import { getRoom, joinRoom } from '../../../api/roomApi.js';
import mascotJoin from '../../../assets/mascots/mascot-join.png';
import FormField from '../../../components/FormField.jsx';
import Modal from '../../../components/Modal.jsx';
import PlayerNameInput from '../../../components/PlayerNameInput.jsx';
import RoomCodeInput from '../../../components/RoomCodeInput.jsx';
import StatusText from '../../../components/StatusText.jsx';
import { showToast } from '../../../utils/toast.js';
import { checkPlayerName, checkRoomCode } from '../../../utils/validation.js';

export default function JoinRoomModal({ onEnterRoom, onClose }) {
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState('');
  const [codeLetters, setCodeLetters] = useState(['', '', '', '', '']);
  const [codeError, setCodeError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  function handleNameChange(value) {
    setName(value);
    setNameError('');
  }

  function handleCodeChange(nextCodeLetters) {
    setCodeLetters(nextCodeLetters);
    setCodeError('');
  }

  async function handleJoin() {
    if (isLoading) return;
    const roomCode = codeLetters.join('');
    const newNameError = checkPlayerName(name);
    const newCodeError = checkRoomCode(roomCode);
    setNameError(newNameError);
    setCodeError(newCodeError);
    if (newNameError || newCodeError) return;

    setIsLoading(true);
    try {
      const newUser = await joinOrWatchRoom(roomCode);
      onEnterRoom(newUser);
    } catch (error) {
      if (error.status === 404) setCodeError('No room found. Please try again.');
      else if (error.status === 400) setNameError(error.details);
      else showToast(error.message, 'error');
      setIsLoading(false);
    }
  }

  async function joinOrWatchRoom(roomCode) {
    const room = await getRoom(roomCode);
    if (room.status !== 'CLOSED' && room.playerO) {
      showToast("This room is full, so you're watching the game.");
      return { roomCode, role: 'spectator', playerid: '' };
    }
    const joinedRoom = await joinRoom(roomCode, name.trim());
    return { roomCode, role: 'O', playerid: joinedRoom.playerO.playerid };
  }

  return (
    <Modal
      id="joinRoom-modal"
      title="JOIN A ROOM"
      mascot={mascotJoin}
      mascotClass="mascot-right mascot-behind"
      onClose={onClose}
      actions={
        <button type="button" className="btn btn-primary" disabled={isLoading} onClick={handleJoin}>
          JOIN ROOM
        </button>
      }
    >
      <PlayerNameInput value={name} error={nameError} onChange={handleNameChange} onEnter={handleJoin} />
      <FormField label="Room code" inputId="room-code-0" error={codeError}>
        <RoomCodeInput codeLetters={codeLetters} onChange={handleCodeChange} onEnter={handleJoin} />
      </FormField>
      {isLoading && (
        <p className="form-message">
          <StatusText text="Joining the room…" />
        </p>
      )}
    </Modal>
  );
}