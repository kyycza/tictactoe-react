import { showToast } from './toast.js';

export async function copyRoomCode(code) {
  try {
    await navigator.clipboard.writeText(code);
    showToast('Room code copied successfully!');
  } catch {
    showToast("Couldn't copy. Select the code and copy it yourself.", 'error');
  }
}