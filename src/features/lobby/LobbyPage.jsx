import { pickCharacter, startGame, toggleReady } from '../../api/roomApi.js';
import CharacterPicker from '../../components/CharacterPicker.jsx';
import IconButton from '../../components/IconButton.jsx';
import RoomCodeButton from '../../components/RoomCodeButton.jsx';
import StatusText from '../../components/StatusText.jsx';
import { getOpponentRole } from '../../utils/gameLogic.js';
import { getPlayer } from '../../utils/roomHelpers.js';
import { showToast } from '../../utils/toast.js';
import LobbyPlayerCard from './components/LobbyPlayerCard.jsx';
import { getLobbyHint, getPickError, getReadyError, getStartError } from './helpers/lobbyMessages.js';

export default function LobbyPage({ room, currentUser, updateRoom, onBack }) {
  const { roomCode, role: myRole, playerid } = currentUser;
  const isSpectator = myRole === 'spectator';
  const me = isSpectator ? null : getPlayer(room, myRole);
  const opponent = isSpectator ? null : getPlayer(room, getOpponentRole(myRole));
  const startError = getStartError(room, myRole);

  function getPickedIds() {
    if (me) return [me.character];
    return [room.playerX, room.playerO].map((player) => (player ? player.character : ''));
  }

  function handlePick(character) {
    const error = getPickError(me, opponent, character);
    if (error) showToast(error, 'error');
    else if (me.character !== character.id) updateRoom(() => pickCharacter(roomCode, playerid, character.id));
  }

  async function handleReady() {
    const error = getReadyError(me);
    if (error) {
      showToast(error, 'error');
      return;
    }
    const wasReady = me.ready;
    const isSaved = await updateRoom(() => toggleReady(roomCode, playerid));
    if (isSaved && wasReady) showToast('You can pick a different character now.');
  }

  function handleStart() {
    if (startError) showToast(startError, 'error');
    else updateRoom(() => startGame(roomCode, playerid));
  }

  return (
    <main id="lobby-container" className="screen">
      <div className="top-bar">
        <IconButton icon="back" text="BACK" className="btn-glass" onClick={onBack} />
        <h1 className="title-pill">GAME LOBBY</h1>
        <RoomCodeButton roomCode={roomCode} />
      </div>
      <div className="lobby-middle">
        <LobbyPlayerCard player={room.playerX} label="HOST" isMine={myRole === 'X'} onReady={handleReady} />
        <div className="grid-frame">
          <CharacterPicker
            pickedIds={getPickedIds()}
            lockedId={opponent ? opponent.character : ''}
            isDisabled={isSpectator || me.ready}
            onPick={handlePick}
          />
        </div>
        <LobbyPlayerCard player={room.playerO} label="PLAYER 2" isMine={myRole === 'O'} onReady={handleReady} />
      </div>
      <p className="hint" aria-live="polite">
        <StatusText text={getLobbyHint(room, myRole)} />
      </p>
      <button
        id="start-lobby"
        type="button"
        className={`btn btn-primary btn-large ${startError ? 'is-grey' : ''}`}
        aria-disabled={startError !== ''}
        onClick={handleStart}
      >
        <StatusText text={myRole === 'X' ? 'START GAME' : 'WAITING FOR HOST…'} />
      </button>
    </main>
  );
}