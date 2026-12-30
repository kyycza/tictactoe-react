import { pickCharacter, startGame, toggleReady } from '../../api/roomApi.js';
import CharacterPicker from '../../components/CharacterPicker.jsx';
import IconButton from '../../components/IconButton.jsx';
import RoomChip from '../../components/RoomChip.jsx';
import StatusText from '../../components/StatusText.jsx';
import { otherRole } from '../../utils/gameLogic.js';
import { getPlayer } from '../../utils/room.js';
import { showToast } from '../../utils/toast.js';
import LobbyPlayerCard from './components/LobbyPlayerCard.jsx';
import { getLobbyHint, getPickError, getReadyError, getStartError } from './helpers/lobbyMessages.js';

export default function LobbyPage({ room, seat, runAction, onBack }) {
  const { code, role, playerid } = seat;
  const isSpectator = role === 'spectator';
  const me = isSpectator ? null : getPlayer(room, role);
  const opponent = isSpectator ? null : getPlayer(room, otherRole(role));
  const startError = getStartError(room, role);

  function getPickedIds() {
    if (me) return [me.character];
    return [room.playerX, room.playerO].map((player) => (player ? player.character : ''));
  }

  function handlePick(character) {
    const error = getPickError(me, opponent, character);
    if (error) showToast(error, 'error');
    else if (me.character !== character.id) runAction(() => pickCharacter(code, playerid, character.id));
  }

  async function handleReady() {
    const error = getReadyError(me);
    if (error) {
      showToast(error, 'error');
      return;
    }
    const wasReady = me.ready;
    const isSaved = await runAction(() => toggleReady(code, playerid));
    if (isSaved && wasReady) showToast('You can pick a different character now.');
  }

  function handleStart() {
    if (startError) showToast(startError, 'error');
    else runAction(() => startGame(code, playerid));
  }

  return (
    <main id="lobby-container" className="screen">
      <div className="top-bar">
        <IconButton icon="back" text="BACK" className="btn-glass" onClick={onBack} />
        <h1 className="title-pill">GAME LOBBY</h1>
        <RoomChip code={code} />
      </div>
      <div className="lobby-middle">
        <LobbyPlayerCard player={room.playerX} label="HOST" isMine={role === 'X'} onReady={handleReady} />
        <div className="grid-frame">
          <CharacterPicker
            pickedIds={getPickedIds()}
            lockedId={opponent ? opponent.character : ''}
            isDisabled={isSpectator || me.ready}
            onPick={handlePick}
          />
        </div>
        <LobbyPlayerCard player={room.playerO} label="PLAYER 2" isMine={role === 'O'} onReady={handleReady} />
      </div>
      <p className="hint" aria-live="polite">
        <StatusText text={getLobbyHint(room, role)} />
      </p>
      <button
        id="start-lobby"
        type="button"
        className={`btn btn-primary btn-large ${startError ? 'is-grey' : ''}`}
        aria-disabled={startError !== ''}
        onClick={handleStart}
      >
        <StatusText text={role === 'X' ? 'START GAME' : 'WAITING FOR HOST…'} />
      </button>
    </main>
  );
}