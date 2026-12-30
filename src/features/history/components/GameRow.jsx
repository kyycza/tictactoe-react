import Icon from '../../../components/Icon.jsx';
import { getGameInfo } from '../../../utils/browserStorage.js';
import HistoryBadge from './HistoryBadge.jsx';

export default function GameRow({ game, getRowResult, onSelect }) {
  if (game.error) {
    return (
      <tr>
        <td>
          <HistoryBadge text="!" type="lose" />
        </td>
        <td colSpan={4}>This game couldn't be loaded. {game.error}</td>
      </tr>
    );
  }

  const result = getRowResult(game);
  const gameInfo = getGameInfo(game.gameid);

  return (
    <tr className="is-clickable" onClick={onSelect}>
      <td>
        <HistoryBadge text={result.badge.text} type={result.badge.type} />
      </td>
      <td className="games-table-result">{result.text}</td>
      <td>{game.started}</td>
      <td>{gameInfo ? gameInfo.room : '—'}</td>
      <td>
        <button type="button" className="modal-icon-button" aria-label={`View game: ${result.text}`}>
          <Icon name="chevronRight" />
        </button>
      </td>
    </tr>
  );
}
