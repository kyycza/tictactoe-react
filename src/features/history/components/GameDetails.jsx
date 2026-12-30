import IconButton from '../../../components/IconButton.jsx';
import { getResultBadge, getResultText } from '../../../utils/gameRecord.js';
import HistoryBadge from './HistoryBadge.jsx';

export default function GameDetails({ game, gameInfo, onReplay }) {
  const badge = getResultBadge(game.summary);

  return (
    <>
      <div className="history-item history-result">
        <HistoryBadge text={badge.text} type={badge.type} />
        <div className="history-text">
          <p className="history-title">{getResultText(game.summary)}</p>
          <p className="history-subtitle">{gameInfo ? `Room ${gameInfo.room} · ${game.started}` : game.started}</p>
        </div>
      </div>
      <p className="history-label">MOVE RECORDS</p>
      <div className="history-list">
        {game.moves.map((move, index) => (
          <div key={move.location} className="history-item">
            <HistoryBadge text={move.symbol} type={move.symbol} />
            <div className="history-text">
              <p className="history-title">
                {index + 1}. {move.playerName}
              </p>
              <p className="history-subtitle">
                Cell {move.location} · {move.datesave}
              </p>
            </div>
          </div>
        ))}
      </div>
      <IconButton icon="play" text="WATCH REPLAY" className="btn-primary btn-large watch-replay" onClick={onReplay} />
    </>
  );
}
