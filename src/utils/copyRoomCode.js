import { showToast } from './toast.js';

export async function copyRoomCode(roomCode) {
  try {
    await navigator.clipboard.writeText(roomCode);
    showToast('Room code copied successfully!');
  } catch {
    showToast("Couldn't copy. Select the code and copy it yourself.", 'error');
  }
}