import { getPlayerName, getWinner } from '../../../utils/roomHelpers.js';

export default function Scoreboard({ room, myRole }) {
  const youBadge = <span className="you-badge you-badge-dark">YOU</span>;

  function getSideClass(playerRole) {
    const isDim = getWinner(room) === '' && room.turn !== playerRole;
    return `score-side ${isDim ? 'is-dim' : ''}`;
  }

  return (
    <div className="scoreboard">
      <div className={getSideClass('X')} data-role="X">
        <span className="score-name-group">
          <span className="score-name">{getPlayerName(room, 'X')}</span>
          {myRole === 'X' && youBadge}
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
          {myRole === 'O' && youBadge}
          <span className="score-name">{getPlayerName(room, 'O')}</span>
        </span>
      </div>
    </div>
  );
}