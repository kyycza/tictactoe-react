import ConfirmModal from '../../../components/ConfirmModal.jsx';

function getTexts(role, code, isInGame) {
  if (isInGame && role === 'spectator') {
    return {
      title: 'STOP WATCHING?',
      message: "You'll leave this room. The players can keep playing.",
      confirmText: 'LEAVE',
    };
  }
  if (isInGame) {
    return {
      title: 'QUIT THE GAME?',
      message: "This ends the game for both players. You'll see the final score before you go home.",
      confirmText: 'QUIT GAME',
    };
  }

  const lobbyMessages = {
    X: `You're the host. Leaving closes room ${code} for everyone.`,
    O: `You can join again with code ${code} while the room is open.`,
    spectator: "You'll stop watching this room.",
  };
  return { title: 'LEAVE THE LOBBY?', message: lobbyMessages[role], confirmText: 'LEAVE' };
}

export default function LeaveRoomModal({ seat, isInGame, onConfirm, onCancel }) {
  const texts = getTexts(seat.role, seat.code, isInGame);

  return (
    <ConfirmModal
      id="leave-modal"
      title={texts.title}
      message={texts.message}
      confirmText={texts.confirmText}
      cancelText="STAY"
      isDanger
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  );
}