import GameRow from './GameRow.jsx';

export default function GamesTable({ games, getRowResult, onSelectGame }) {
  return (
    <div className="history-list">
      <table className="games-table">
        <thead>
          <tr>
            <th aria-label="Badge"></th>
            <th>Result</th>
            <th>Started</th>
            <th>Room</th>
            <th aria-label="View"></th>
          </tr>
        </thead>
        <tbody>
          {games.map((game) => (
            <GameRow
              key={game.gameid}
              game={game}
              getRowResult={getRowResult}
              onSelect={() => onSelectGame(game.gameid)}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
