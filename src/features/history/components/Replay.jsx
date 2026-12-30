import { useEffect, useState } from 'react';
import IconButton from '../../../components/IconButton.jsx';
import { buildBoard, getResultText } from '../../../utils/gameRecord.js';
import ReplayBoard from './ReplayBoard.jsx';

const MOVE_TIME_MS = 2000;

export default function Replay({ game, gameInfo }) {
  const [shownMoves, setShownMoves] = useState(0);
  const isDone = shownMoves === game.moves.length;
  const nextMove = game.moves[shownMoves];

  useEffect(() => {
    if (isDone) return;
    const timer = setTimeout(() => setShownMoves(shownMoves + 1), MOVE_TIME_MS);
    return () => clearTimeout(timer);
  }, [shownMoves, isDone]);

  return (
    <>
      <p className="turn-pill" data-mark={isDone ? game.summary.winner : nextMove.symbol} aria-live="polite">
        {isDone ? getResultText(game.summary) : `${nextMove.playerName}'s turn`}
      </p>
      <div className="grid-frame">
        <ReplayBoard
          board={buildBoard(game.moves.slice(0, shownMoves))}
          winLine={isDone ? game.summary.winLine : []}
          gameInfo={gameInfo}
        />
      </div>
      <IconButton
        icon="restart"
        text="REPLAY"
        className={`btn-outline replay-button ${isDone ? '' : 'is-grey'}`}
        disabled={!isDone}
        onClick={() => setShownMoves(0)}
      />
    </>
  );
}
