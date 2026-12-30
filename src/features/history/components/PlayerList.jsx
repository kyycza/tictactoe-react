import { useEffect, useState } from 'react';
import { getGameCountText, loadPlayers } from '../helpers/loadHistory.js';
import HistoryItem from './HistoryItem.jsx';
import HistoryMessage from './HistoryMessage.jsx';
import Pagination from './Pagination.jsx';

export default function PlayerList({ page, onPageChange, onSelectPlayer }) {
  const [pageData, setPageData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let isActive = true;
    loadPlayers(page)
      .then((nextPageData) => {
        if (isActive) setPageData(nextPageData);
      })
      .catch((loadError) => {
        if (isActive) setError(loadError.message);
      });
    return () => {
      isActive = false;
    };
  }, [page]);

  if (error) return <HistoryMessage text={error} isError />;
  if (!pageData) return <HistoryMessage text="Loading players…" />;
  if (pageData.players.length === 0) return <HistoryMessage text="No players yet. Play a game first!" />;

  return (
    <>
      <div className="history-list">
        {pageData.players.map((player) => (
          <HistoryItem
            key={player.playerid}
            badge={{ text: player.playerName.charAt(0).toUpperCase(), type: 'player' }}
            title={player.playerName}
            subtitle={`${getGameCountText(player.gameCount)} played`}
            onClick={() => onSelectPlayer(player)}
          />
        ))}
      </div>
      <Pagination page={page} totalPages={pageData.totalPages} onPageChange={onPageChange} />
    </>
  );
}
