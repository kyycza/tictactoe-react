import { useState } from 'react';
import Icon from '../../components/Icon.jsx';
import IconButton from '../../components/IconButton.jsx';
import RoomCodeButton from '../../components/RoomCodeButton.jsx';
import StatusText from '../../components/StatusText.jsx';
import { getPlayerColors } from '../../utils/characters.js';
import { getWinner } from '../../utils/roomHelpers.js';
import { showToast } from '../../utils/toast.js';
import Board from './components/Board.jsx';
import GamePlayerCard from './components/GamePlayerCard.jsx';
import RestartButton from './components/RestartButton.jsx';
import RoundResult from './components/RoundResult.jsx';
import Scoreboard from './components/Scoreboard.jsx';
import { getMoveError, getTurnText } from './helpers/gameMessages.js';
import { playMove } from './helpers/playMove.js';

export default function GamePage({ room, currentUser, updateRoom, onQuit }) {
  const { roomCode, role: myRole } = currentUser;
  const [isSaving, setIsSaving] = useState(false);
  const [shakingSquare, setShakingSquare] = useState(null);

  const isSpectator = myRole === 'spectator';
  const isFinished = getWinner(room) !== '';
  const colors = getPlayerColors(room.playerX.character, room.playerO.character);

  async function handleSquareClick(index) {
    if (isSaving) return;
    const error = getMoveError(room, myRole, index);
    if (error) {
      showToast(error, 'error');
      setShakingSquare(index);
      return;
    }

    setIsSaving(true);
    const isSaved = await updateRoom(() => playMove(room, currentUser, index));
    if (!isSaved) setShakingSquare(index);
    setIsSaving(false);
  }

  return (
    <main id="game-container" className="screen" style={colors}>
      <div className="top-bar">
        <IconButton icon="quit" text={isSpectator ? 'STOP WATCHING' : 'QUIT'} className="btn-glass" onClick={onQuit} />
        <h1 className="title-pill">ROUND {room.round}</h1>
        <RoomCodeButton roomCode={roomCode} />
      </div>

      <p id="turn-game" className="turn-pill" data-role={isFinished ? '' : room.turn} aria-live="polite">
        <StatusText text={getTurnText(room, myRole)} />
      </p>

      <div className="game-middle">
        <GamePlayerCard room={room} playerRole="X" myRole={myRole} />
        <div className="grid-frame">
          <Board
            room={room}
            myRole={myRole}
            shakingSquare={shakingSquare}
            onSquareClick={handleSquareClick}
            onShakeEnd={() => setShakingSquare(null)}
          />
        </div>
        <GamePlayerCard room={room} playerRole="O" myRole={myRole} />
      </div>

      {isSpectator ? (
        <span id="watching-game" className="btn-outline watching-chip">
          <Icon name="eye" />
          You're watching
        </span>
      ) : (
        <RestartButton room={room} currentUser={currentUser} updateRoom={updateRoom} />
      )}

      <Scoreboard room={room} myRole={myRole} />
      <RoundResult room={room} currentUser={currentUser} updateRoom={updateRoom} onQuit={onQuit} />
    </main>
  );
}