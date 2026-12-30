import { useEffect, useState } from 'react';
import { getPlayerResult } from '../../../utils/gameRecord.js';
import { loadPlayerGames } from '../helpers/loadHistory.js';
import GamesTable from './GamesTable.jsx';
import HistoryMessage from './HistoryMessage.jsx';
import Pagination from './Pagination.jsx';

export default function PlayerGames({ player, page, onPageChange, onSelectGame }) {
  const [pageData, setPageData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let isActive = true;
    loadPlayerGames(player.playerid, page)
      .then((nextPageData) => {
        if (isActive) setPageData(nextPageData);
      })
      .catch((loadError) => {
        if (isActive) setError(loadError.message);
      });
    return () => {
      isActive = false;
    };
  }, [player, page]);

  if (error) return <HistoryMessage text={error} isError />;
  if (!pageData) return <HistoryMessage text="Loading games…" />;
  if (pageData.games.length === 0) return <HistoryMessage text={`${player.playerName} has no saved games yet.`} />;

  return (
    <>
      <GamesTable
        games={pageData.games}
        getRowResult={(game) => getPlayerResult(game.summary, game.moves, player.playerid)}
        onSelectGame={onSelectGame}
      />
      <Pagination page={page} totalPages={pageData.totalPages} onPageChange={onPageChange} />
    </>
  );
}
