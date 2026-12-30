export const ROOM_CODE_LENGTH = 5;

const PLAYER_NAME_PATTERN = /^[A-Za-z0-9 _'-]+$/;

export function checkPlayerName(value) {
  const name = value.trim();
  if (name === '') return 'This field cannot be blank.';
  if (name.length < 2) return 'Your name must be at least 2 characters.';
  if (name.length > 12) return `Your name must be at most 12 characters (now ${name.length}).`;
  if (!PLAYER_NAME_PATTERN.test(name)) return "Use only letters, numbers, spaces, - _ or '.";
  return '';
}

export function checkRoomCode(roomCode) {
  if (roomCode === '') return `Please enter the ${ROOM_CODE_LENGTH}-character room code.`;
  if (roomCode.length !== ROOM_CODE_LENGTH) {
    return `The room code has ${ROOM_CODE_LENGTH} characters (now ${roomCode.length}).`;
  }
  return '';
}