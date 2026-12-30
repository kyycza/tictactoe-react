import { useEffect, useState } from 'react';
import { getResultBadge, getResultText } from '../../../utils/gameRecord.js';
import { loadGames, PAGE_SIZE } from '../helpers/loadHistory.js';
import GamesTable from './GamesTable.jsx';
import HistoryMessage from './HistoryMessage.jsx';
import Pagination from './Pagination.jsx';

export default function RoomGames({ room, page, onPageChange, onSelectGame }) {
  const [games, setGames] = useState(null);

  useEffect(() => {
    let isActive = true;
    const start = page * PAGE_SIZE;
    loadGames(room.gameids.slice(start, start + PAGE_SIZE)).then((nextGames) => {
      if (isActive) setGames(nextGames);
    });
    return () => {
      isActive = false;
    };
  }, [room, page]);

  if (!games) return <HistoryMessage text="Loading games…" />;

  return (
    <>
      <GamesTable
        games={games}
        getRowResult={(game) => ({ text: getResultText(game.summary), badge: getResultBadge(game.summary) })}
        onSelectGame={onSelectGame}
      />
      <Pagination page={page} totalPages={Math.ceil(room.gameids.length / PAGE_SIZE)} onPageChange={onPageChange} />
    </>
  );
}
