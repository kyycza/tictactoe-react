import CharacterImage from '../../../components/CharacterImage.jsx';
import StatusText from '../../../components/StatusText.jsx';
import { getPlayer, getPlayerName, getWinner } from '../../../utils/roomHelpers.js';
import { getCardStatus } from '../helpers/gameMessages.js';

export default function GamePlayerCard({ room, playerRole, myRole }) {
  const winner = getWinner(room);
  const isActive = winner ? winner === playerRole : room.turn === playerRole;
  const status = getCardStatus(room, playerRole, myRole);

  return (
    <section
      className={`game-card ${isActive ? 'is-active' : ''}`}
      data-role={playerRole}
      aria-label={`${getPlayerName(room, playerRole)}: ${status}`}
    >
      <div className="game-card-picture">
        <CharacterImage id={getPlayer(room, playerRole).character} />
        <span className="status-badge">
          <StatusText text={status} />
        </span>
      </div>
    </section>
  );
}