import { useState } from 'react';
import logo from '../../assets/logo.png';
import CharacterPicker from '../../components/CharacterPicker.jsx';
import Icon from '../../components/Icon.jsx';
import IconButton from '../../components/IconButton.jsx';
import CreateRoomModal from './components/CreateRoomModal.jsx';
import HowToPlayModal from './components/HowToPlayModal.jsx';
import JoinRoomModal from './components/JoinRoomModal.jsx';
import SpectateModal from './components/SpectateModal.jsx';

export default function HomePage({ onRoomCreated, onRoomCancelled, onEnterRoom }) {
  const [openModal, setOpenModal] = useState('');

  function handleCloseModal() {
    setOpenModal('');
  }

  return (
    <>
      <main id="home-container" className="screen">
        <div id="logo-home">
          <img className="logo" src={logo} alt="Tic Tac Toe" />
        </div>
        <div id="grid-home">
          <div id="pills-home">
            <IconButton icon="eye" text="SPECTATE" className="btn-chip" onClick={() => setOpenModal('spectate')} />
            <a className="btn btn-chip history-link" href="#history">
              <Icon name="history" />
              History
            </a>
            <IconButton icon="info" text="HOW TO PLAY" className="btn-chip" onClick={() => setOpenModal('howToPlay')} />
          </div>
          <CharacterPicker />
        </div>
        <div id="buttons-home">
          <button type="button" className="btn btn-primary btn-large" onClick={() => setOpenModal('create')}>
            CREATE ROOM
          </button>
          <button type="button" className="btn btn-secondary btn-large" onClick={() => setOpenModal('join')}>
            JOIN A ROOM
          </button>
        </div>
      </main>

      {openModal === 'create' && (
        <CreateRoomModal
          onRoomCreated={onRoomCreated}
          onRoomCancelled={onRoomCancelled}
          onEnterRoom={onEnterRoom}
          onClose={handleCloseModal}
        />
      )}
      {openModal === 'join' && <JoinRoomModal onEnterRoom={onEnterRoom} onClose={handleCloseModal} />}
      {openModal === 'spectate' && <SpectateModal onEnterRoom={onEnterRoom} onClose={handleCloseModal} />}
      {openModal === 'howToPlay' && <HowToPlayModal onClose={handleCloseModal} />}
    </>
  );
}