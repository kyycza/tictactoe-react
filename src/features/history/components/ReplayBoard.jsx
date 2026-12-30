import ReplaySquare from './ReplaySquare.jsx';

export default function ReplayBoard({ board, winLine, gameInfo }) {
  return (
    <div
      className={`board replay-board ${winLine.length > 0 ? 'has-winner' : ''}`}
      role="img"
      aria-label="Replay board"
    >
      {board.map((mark, index) => (
        <ReplaySquare
          key={index}
          mark={mark}
          character={mark && gameInfo ? gameInfo.players[mark].character : ''}
          isWin={winLine.includes(index)}
        />
      ))}
    </div>
  );
}
