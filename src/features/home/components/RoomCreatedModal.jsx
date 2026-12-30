import mascotCreate from '../../../assets/mascots/mascot-create.png';
import Icon from '../../../components/Icon.jsx';
import IconButton from '../../../components/IconButton.jsx';
import Modal from '../../../components/Modal.jsx';
import RoomCodeInput from '../../../components/RoomCodeInput.jsx';
import { copyRoomCode } from '../../../utils/copyRoomCode.js';

export default function RoomCreatedModal({ roomCode, onBack, onEnter }) {
  return (
    <Modal
      id="createRoom-modal"
      title="CREATE ROOM"
      mascot={mascotCreate}
      mascotClass="mascot-top-right mascot-behind"
      onBack={onBack}
      actions={
        <button type="button" className="btn btn-primary btn-block" autoFocus onClick={onEnter}>
          ENTER LOBBY
          <Icon name="arrowRight" />
        </button>
      }
    >
      <p className="field-label">Room code</p>
      <RoomCodeInput codeLetters={roomCode.split('')} isReadOnly />
      <div className="copy-row">
        <IconButton icon="copy" text="Copy room code" className="btn-chip" onClick={() => copyRoomCode(roomCode)} />
      </div>
    </Modal>
  );
}