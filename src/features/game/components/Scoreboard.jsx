import { getPlayerName, getWinner } from '../../../utils/room.js';

export default function Scoreboard({ room, role }) {
  const youBadge = <span className="you-badge you-badge-dark">YOU</span>;

  function getSideClass(sideRole) {
    const isDim = getWinner(room) === '' && room.turn !== sideRole;
    return `score-side ${isDim ? 'is-dim' : ''}`;
  }

  return (
    <div className="scoreboard">
      <div className={getSideClass('X')} data-role="X">
        <span className="score-name-group">
          <span className="score-name">{getPlayerName(room, 'X')}</span>
          {role === 'X' && youBadge}
        </span>
        <strong>{room.scoreX}</strong>
      </div>
      <div className="score-draws">
        <span>DRAWS</span>
        <strong>{room.draws}</strong>
      </div>
      <div className={getSideClass('O')} data-role="O">
        <strong>{room.scoreO}</strong>
        <span className="score-name-group">
          {role === 'O' && youBadge}
          <span className="score-name">{getPlayerName(room, 'O')}</span>
        </span>
      </div>
    </div>
  );
}