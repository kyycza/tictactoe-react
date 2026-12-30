import { useState } from 'react';
import { restartRound } from '../../../api/roomApi.js';
import ConfirmModal from '../../../components/ConfirmModal.jsx';
import Icon from '../../../components/Icon.jsx';
import { isBoardEmpty } from '../../../utils/gameLogic.js';
import { getWinner } from '../../../utils/roomHelpers.js';
import { showToast } from '../../../utils/toast.js';

export default function RestartButton({ room, currentUser, updateRoom }) {
  const [isAsking, setIsAsking] = useState(false);
  const isFinished = getWinner(room) !== '';
  const canRestart = !isFinished && !isBoardEmpty(room.board);

  function handleClick() {
    if (canRestart) setIsAsking(true);
    else if (isFinished) showToast('You can only restart while a round is being played.', 'error');
    else showToast('The board is already empty.', 'error');
  }

  async function handleConfirm() {
    setIsAsking(false);
    const isSaved = await updateRoom(() => restartRound(currentUser.roomCode, currentUser.playerid));
    if (isSaved) showToast('Round restarted.');
  }

  return (
    <>
      <button
        id="restart-game"
        type="button"
        className={`btn btn-outline ${canRestart ? '' : 'is-grey'}`}
        onClick={handleClick}
      >
        <Icon name="restart" />
        <span>Restart round</span>
      </button>
      {isAsking && canRestart && (
        <ConfirmModal
          id="restart-modal"
          title="RESTART THIS ROUND?"
          message="The board will be cleared for both players and the round starts over. Scores stay the same."
          confirmText="RESTART"
          cancelText="CANCEL"
          onConfirm={handleConfirm}
          onCancel={() => setIsAsking(false)}
        />
      )}
    </>
  );
}