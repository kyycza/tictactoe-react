import { getPlayer, getPlayerName, getWinner } from '../../../utils/room.js';
import Square from './Square.jsx';

export default function Board({ room, role, shakingIndex, onSquareClick, onShakeEnd }) {
  const canPlay = getWinner(room) === '' && room.turn === role;

  let className = 'board';
  if (canPlay) className += ' can-play';
  if (room.winLine.length > 0) className += ' has-winner';

  return (
    <div className={className} data-preview={canPlay ? role : ''} aria-label="Game board">
      {room.board.map((mark, index) => (
        <Square
          key={index}
          mark={mark}
          character={mark ? getPlayer(room, mark).character : ''}
          label={`Square ${index + 1}, ${mark ? getPlayerName(room, mark) : 'empty'}`}
          isWin={room.winLine.includes(index)}
          isShaking={index === shakingIndex}
          onSquareClick={() => onSquareClick(index)}
          onShakeEnd={onShakeEnd}
        />
      ))}
    </div>
  );
}