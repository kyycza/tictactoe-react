import mascotHowToPlay from '../../../assets/mascots/mascot-howtoplay.png';
import Modal from '../../../components/Modal.jsx';

const STEPS = [
  {
    title: '1. Enter your name',
    text: 'Type a name (2–12 characters) so the other player knows who you are.',
  },
  {
    title: '2. Create or join a room',
    text: 'Create a room to get a 5-character room code, then share it. Your friend types the code and presses Join room.',
  },
  {
    title: '3. Pick your mark in the lobby',
    text: "Each player picks one of the 9 characters as their mark, then presses Ready. Two players can't pick the same one. The host (Player 1) starts the game.",
  },
  {
    title: '4. Take turns',
    text: 'Player 1 goes first in round 1. Click an empty square to place your mark. The turn pill and the glowing card show whose turn it is.',
  },
  {
    title: '5. Get three in a row',
    text: 'Line up three marks across, down or diagonally to win. A full board with no line is a draw.',
  },
  {
    title: '6. Play again or quit',
    text: 'After a round, both players press Play again for a rematch. Scores are kept until someone quits. Quitting ends the game for both.',
  },
];

export default function HowToPlayModal({ onClose }) {
  return (
    <Modal
      id="howToPlay-modal"
      title="HOW TO PLAY"
      mascot={mascotHowToPlay}
      mascotClass="mascot-bottom-left"
      cardClass="modal-wide"
      hasCloseButton={false}
      onClose={onClose}
      actions={
        <button type="button" className="btn btn-primary btn-small" onClick={onClose}>
          GOT IT!
        </button>
      }
    >
      <div className="steps-box">
        {STEPS.map((step) => (
          <div key={step.title} className="step">
            <strong>{step.title}</strong>
            <p>{step.text}</p>
          </div>
        ))}
        <p className="steps-note">Note: To watch a game, press Spectate and enter the room code.</p>
      </div>
    </Modal>
  );
}