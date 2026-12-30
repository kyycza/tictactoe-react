import { useState } from 'react';
import { createRoom, leaveRoom } from '../../../api/roomApi.js';
import mascotCreate from '../../../assets/mascots/mascot-create.png';
import Modal from '../../../components/Modal.jsx';
import NameField from '../../../components/NameField.jsx';
import StatusText from '../../../components/StatusText.jsx';
import { showToast } from '../../../utils/toast.js';
import { checkPlayerName } from '../../../utils/validation.js';
import RoomCreatedModal from './RoomCreatedModal.jsx';

export default function CreateRoomModal({ onTakeSeat, onCancelSeat, onEnterRoom, onClose }) {
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [seat, setSeat] = useState(null);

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
      const newSeat = { code: room.code, role: 'X', playerid: room.playerX.playerid };
      setSeat(newSeat);
      onTakeSeat(newSeat);
    } catch (error) {
      showToast(error.message, 'error');
    }
    setIsLoading(false);
  }

  function handleCancel() {
    leaveRoom(seat.code, seat.playerid).catch((error) => showToast(error.message, 'error'));
    showToast(`Room ${seat.code} was cancelled.`, 'error');
    setSeat(null);
    onCancelSeat();
  }

  if (seat) {
    return <RoomCreatedModal code={seat.code} onBack={handleCancel} onEnter={() => onEnterRoom(seat)} />;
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
      <NameField value={name} error={nameError} onChange={handleNameChange} onEnter={handleCreate} />
      {isLoading && (
        <p className="form-message">
          <StatusText text="Creating your room…" />
        </p>
      )}
    </Modal>
  );
}