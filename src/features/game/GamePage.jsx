import { useState } from 'react';
import Icon from '../../components/Icon.jsx';
import IconButton from '../../components/IconButton.jsx';
import RoomChip from '../../components/RoomChip.jsx';
import StatusText from '../../components/StatusText.jsx';
import { getPlayerColors } from '../../utils/characters.js';
import { getWinner } from '../../utils/room.js';
import { showToast } from '../../utils/toast.js';
import Board from './components/Board.jsx';
import GamePlayerCard from './components/GamePlayerCard.jsx';
import { getMoveError, getTurnText } from './helpers/gameMessages.js';
import { playMove } from './helpers/playMove.js';
import RestartButton from './components/RestartButton.jsx';
import RoundResult from './components/RoundResult.jsx';
import Scoreboard from './components/Scoreboard.jsx';

export default function GamePage({ room, seat, runAction, onQuit }) {
  const { code, role } = seat;
  const [isSaving, setIsSaving] = useState(false);
  const [shakingIndex, setShakingIndex] = useState(null);

  const isSpectator = role === 'spectator';
  const isFinished = getWinner(room) !== '';
  const colors = getPlayerColors(room.playerX.character, room.playerO.character);

  async function handleSquareClick(index) {
    if (isSaving) return;
    const error = getMoveError(room, role, index);
    if (error) {
      showToast(error, 'error');
      setShakingIndex(index);
      return;
    }

    setIsSaving(true);
    const isSaved = await runAction(() => playMove(room, seat, index));
    if (!isSaved) setShakingIndex(index);
    setIsSaving(false);
  }

  return (
    <main id="game-container" className="screen" style={colors}>
      <div className="top-bar">
        <IconButton icon="quit" text={isSpectator ? 'STOP WATCHING' : 'QUIT'} className="btn-glass" onClick={onQuit} />
        <h1 className="title-pill">ROUND {room.round}</h1>
        <RoomChip code={code} />
      </div>

      <p id="turn-game" className="turn-pill" data-role={isFinished ? '' : room.turn} aria-live="polite">
        <StatusText text={getTurnText(room, role)} />
      </p>

      <div className="game-middle">
        <GamePlayerCard room={room} cardRole="X" role={role} />
        <div className="grid-frame">
          <Board
            room={room}
            role={role}
            shakingIndex={shakingIndex}
            onSquareClick={handleSquareClick}
            onShakeEnd={() => setShakingIndex(null)}
          />
        </div>
        <GamePlayerCard room={room} cardRole="O" role={role} />
      </div>

      {isSpectator ? (
        <span id="watching-game" className="btn-outline watching-chip">
          <Icon name="eye" />
          You're watching
        </span>
      ) : (
        <RestartButton room={room} seat={seat} runAction={runAction} />
      )}

      <Scoreboard room={room} role={role} />
      <RoundResult room={room} seat={seat} runAction={runAction} onQuit={onQuit} />
    </main>
  );
}