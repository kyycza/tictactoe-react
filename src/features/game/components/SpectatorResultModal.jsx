import CharacterImage from '../../../components/CharacterImage.jsx';
import Modal from '../../../components/Modal.jsx';
import { getPlayerName, getWinner } from '../../../utils/roomHelpers.js';

export default function SpectatorResultModal({ room, onLeave, onClose }) {
  const winner = getWinner(room);
  const nameX = getPlayerName(room, 'X');
  const nameO = getPlayerName(room, 'O');
  const title = winner === 'draw' ? "IT'S A DRAW." : `${getPlayerName(room, winner).toUpperCase()} WINS!`;

  const actions = (
    <>
      <button type="button" className="btn btn-secondary" onClick={onLeave}>
        LEAVE
      </button>
      <button type="button" className="btn btn-primary" onClick={onClose}>
        KEEP WATCHING
      </button>
    </>
  );

  return (
    <Modal
      id="spectatorResult-modal"
      title={title}
      cardClass="result-card"
      hasCloseButton={false}
      actions={actions}
      onClose={onClose}
    >
      <div className="result-pictures">
        <CharacterImage id={room.playerX.character} className={winner === 'O' ? 'is-loser' : ''} />
        <CharacterImage id={room.playerO.character} className={winner === 'X' ? 'is-loser' : ''} />
      </div>
      <p className="modal-message result-message">Round {room.round}</p>
      <p className="result-status">
        {nameX} {room.scoreX} – {room.scoreO} {nameO} · Draws: {room.draws}
      </p>
    </Modal>
  );
}