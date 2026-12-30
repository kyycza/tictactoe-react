import { useState } from 'react';
import { createRoom, leaveRoom } from '../../../api/roomApi.js';
import mascotCreate from '../../../assets/mascots/mascot-create.png';
import Modal from '../../../components/Modal.jsx';
import PlayerNameInput from '../../../components/PlayerNameInput.jsx';
import StatusText from '../../../components/StatusText.jsx';
import { showToast } from '../../../utils/toast.js';
import { checkPlayerName } from '../../../utils/validation.js';
import RoomCreatedModal from './RoomCreatedModal.jsx';

export default function CreateRoomModal({ onRoomCreated, onRoomCancelled, onEnterRoom, onClose }) {
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  function handleNameChange(value) {
    setName(value);
    setNameError('');
  }

  async function handleCreate() {
    if (isLoading) return;
    const error = checkPlayerName(name);
    setNameError(error);
    if (error) return;

    setIsLoading(true);
    try {
      const room = await createRoom(name.trim());
      const newUser = { roomCode: room.code, role: 'X', playerid: room.playerX.playerid };
      setCurrentUser(newUser);
      onRoomCreated(newUser);
    } catch (error) {
      showToast(error.message, 'error');
    }
    setIsLoading(false);
  }

  function handleCancel() {
    leaveRoom(currentUser.roomCode, currentUser.playerid).catch((error) => showToast(error.message, 'error'));
    showToast(`Room ${currentUser.roomCode} was cancelled.`, 'error');
    setCurrentUser(null);
    onRoomCancelled();
  }

  if (currentUser) {
    return (
      <RoomCreatedModal
        roomCode={currentUser.roomCode}
        onBack={handleCancel}
        onEnter={() => onEnterRoom(currentUser)}
      />
    );
  }

  return (
    <Modal
      id="createRoom-modal"
      title="CREATE ROOM"
      mascot={mascotCreate}
      mascotClass="mascot-top-right mascot-behind"
      onClose={onClose}
      actions={
        <button type="button" className="btn btn-primary btn-block" disabled={isLoading} onClick={handleCreate}>
          CREATE ROOM
        </button>
      }
    >
      <PlayerNameInput value={name} error={nameError} onChange={handleNameChange} onEnter={handleCreate} />
      {isLoading && (
        <p className="form-message">
          <StatusText text="Creating your room…" />
        </p>
      )}
    </Modal>
  );
}
