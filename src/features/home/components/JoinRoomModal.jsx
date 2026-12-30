import { useState } from 'react';
import { getRoom, joinRoom } from '../../../api/roomApi.js';
import mascotJoin from '../../../assets/mascots/mascot-join.png';
import CodeBoxes from '../../../components/CodeBoxes.jsx';
import FormField from '../../../components/FormField.jsx';
import Modal from '../../../components/Modal.jsx';
import NameField from '../../../components/NameField.jsx';
import StatusText from '../../../components/StatusText.jsx';
import { showToast } from '../../../utils/toast.js';
import { checkPlayerName, checkRoomCode } from '../../../utils/validation.js';

export default function JoinRoomModal({ onEnterRoom, onClose }) {
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState('');
  const [characters, setCharacters] = useState(['', '', '', '', '']);
  const [codeError, setCodeError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  function handleNameChange(value) {
    setName(value);
    setNameError('');
  }

  function handleCodeChange(nextCharacters) {
    setCharacters(nextCharacters);
    setCodeError('');
  }

  async function handleJoin() {
    if (isLoading) return;
    const code = characters.join('');
    const newNameError = checkPlayerName(name);
    const newCodeError = checkRoomCode(code);
    setNameError(newNameError);
    setCodeError(newCodeError);
    if (newNameError || newCodeError) return;

    setIsLoading(true);
    try {
      const seat = await takeSeat(code);
      onEnterRoom(seat);
    } catch (error) {
      if (error.status === 404) setCodeError('No room found. Please try again.');
      else if (error.status === 400) setNameError(error.details);
      else showToast(error.message, 'error');
      setIsLoading(false);
    }
  }

  async function takeSeat(code) {
    const room = await getRoom(code);
    if (room.status !== 'CLOSED' && room.playerO) {
      showToast("This room is full, so you're watching the game.");
      return { code, role: 'spectator', playerid: '' };
    }
    const joinedRoom = await joinRoom(code, name.trim());
    return { code, role: 'O', playerid: joinedRoom.playerO.playerid };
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
      <NameField value={name} error={nameError} onChange={handleNameChange} onEnter={handleJoin} />
      <FormField label="Room code" inputId="room-code-0" error={codeError}>
        <CodeBoxes characters={characters} onChange={handleCodeChange} onEnter={handleJoin} />
      </FormField>
      {isLoading && (
        <p className="form-message">
          <StatusText text="Joining the room…" />
        </p>
      )}
    </Modal>
  );
}