import CharacterImage from '../../../components/CharacterImage.jsx';
import StatusText from '../../../components/StatusText.jsx';
import { getPlayer, getPlayerName, getWinner } from '../../../utils/room.js';
import { getCardStatus } from '../helpers/gameMessages.js';

export default function GamePlayerCard({ room, cardRole, role }) {
  const winner = getWinner(room);
  const isActive = winner ? winner === cardRole : room.turn === cardRole;
  const status = getCardStatus(room, cardRole, role);

  return (
    <section
      className={`game-card ${isActive ? 'is-active' : ''}`}
      data-role={cardRole}
      aria-label={`${getPlayerName(room, cardRole)}: ${status}`}
    >
      <div className="game-card-picture">
        <CharacterImage id={getPlayer(room, cardRole).character} />
        <span className="status-badge">
          <StatusText text={status} />
        </span>
      </div>
    </section>
  );
}