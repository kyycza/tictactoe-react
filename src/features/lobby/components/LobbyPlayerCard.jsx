import questionMark from '../../../assets/question-mark.png';
import CharacterImage from '../../../components/CharacterImage.jsx';
import Icon from '../../../components/Icon.jsx';
import StatusText from '../../../components/StatusText.jsx';
import { getCharacter } from '../../../utils/characters.js';
import { showToast } from '../../../utils/toast.js';

export default function LobbyPlayerCard({ player, label, isMine, onReady }) {
  const character = player ? getCharacter(player.character) : null;
  const isReady = player !== null && player.ready;

  let className = 'lobby-card';
  if (!player) className += ' is-empty';
  if (isMine) className += ' is-mine';
  if (isReady) className += ' is-ready';

  function handleReadyClick() {
    if (isMine) onReady();
    else if (player) showToast(`Only ${player.playerName} can press their Ready button.`, 'error');
    else showToast('Waiting for a player to join.', 'error');
  }

  return (
    <section className={className}>
      {character ? (
        <div className="picture-box has-character" style={{ '--tile-color': character.color }}>
          <CharacterImage id={character.id} />
        </div>
      ) : (
        <div className="picture-box">
          <img className="question-mark" src={questionMark} alt="Not picked yet" />
        </div>
      )}
      <div className="name-row">
        <strong className="player-name">{player ? player.playerName : 'Player name'}</strong>
        {isMine && <span className="you-badge">YOU</span>}
      </div>
      <span className="player-label">{label}</span>
      <button type="button" className="ready-pill" aria-disabled={!isMine} onClick={handleReadyClick}>
        {isReady && <Icon name="check" />}
        <StatusText text={player ? 'READY' : 'WAITING FOR PLAYER…'} />
      </button>
    </section>
  );
}