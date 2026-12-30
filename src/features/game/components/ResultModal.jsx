import mascotDraw from '../../../assets/mascots/mascot-draw.png';
import mascotLose from '../../../assets/mascots/mascot-lose.png';
import mascotLoseStreak from '../../../assets/mascots/mascot-losestreak.png';
import mascotWin from '../../../assets/mascots/mascot-win.png';
import CharacterImage from '../../../components/CharacterImage.jsx';
import Modal from '../../../components/Modal.jsx';
import StatusText from '../../../components/StatusText.jsx';
import { getPlayer, getWinner } from '../../../utils/roomHelpers.js';
import { getRematchText } from '../helpers/gameMessages.js';

const LOSE_STREAK = 3;

const RESULTS = {
  win: {
    title: 'YOU WIN!',
    message: 'Nice one!',
    mascot: mascotWin,
    mascotClass: 'mascot-left',
  },
  lose: {
    title: 'YOU LOSE!',
    message: 'Better luck next round!',
    mascot: mascotLose,
    mascotClass: 'mascot-right mascot-behind',
  },
  loseStreak: {
    title: 'YOU LOSE AGAIN!',
    message: 'Anger has taken the controls!',
    mascot: mascotLoseStreak,
    mascotClass: 'mascot-left',
  },
  draw: {
    title: "IT'S A DRAW.",
    message: 'Meh.',
    mascot: mascotDraw,
    mascotClass: 'mascot-left',
  },
};

function getResultType(winner, myRole, loseStreak) {
  if (winner === 'draw') return 'draw';
  if (winner === myRole) return 'win';
  return loseStreak >= LOSE_STREAK ? 'loseStreak' : 'lose';
}

export default function ResultModal({ room, myRole, loseStreak, onPlayAgain, onQuit }) {
  const winner = getWinner(room);
  const result = RESULTS[getResultType(winner, myRole, loseStreak)];
  const isWaiting = getPlayer(room, myRole).rematch;

  const actions = (
    <>
      <button type="button" className="btn btn-secondary" onClick={onQuit}>
        QUIT
      </button>
      <button type="button" className="btn btn-primary" disabled={isWaiting} onClick={onPlayAgain}>
        <StatusText text={isWaiting ? 'WAITING…' : 'PLAY AGAIN'} />
      </button>
    </>
  );

  return (
    <Modal
      id="result-modal"
      title={result.title}
      mascot={result.mascot}
      mascotClass={result.mascotClass}
      cardClass="result-card"
      actions={actions}
    >
      <div className="result-pictures">
        {winner === 'draw' ? (
          <>
            <CharacterImage id={room.playerX.character} />
            <CharacterImage id={room.playerO.character} />
          </>
        ) : (
          <CharacterImage id={getPlayer(room, myRole).character} />
        )}
      </div>
      <p className="modal-message result-message">{result.message}</p>
      <p className="result-status" aria-live="polite">
        <StatusText text={getRematchText(room, myRole)} />
      </p>
    </Modal>
  );
}