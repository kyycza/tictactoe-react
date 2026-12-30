export function getPickError(me, opponent, character) {
  if (!me) return "You're watching this room, so you can't pick a character.";
  if (me.ready) return "You're ready. Press Ready again to change your character.";
  if (opponent && opponent.character === character.id) {
    return `${opponent.playerName} already picked ${character.name}. Choose another character.`;
  }
  return '';
}

export function getReadyError(me) {
  return me.character ? '' : 'Pick your character first, then press Ready.';
}

export function getStartError(room, myRole) {
  if (myRole !== 'X') return 'Only the host can start the game.';
  if (!room.playerO) return `Waiting for Player 2 to join. Share room code ${room.code}.`;
  if (!room.playerX.ready) return 'Pick your character and press Ready first.';
  if (!room.playerO.ready) return `${room.playerO.playerName} isn't ready yet.`;
  return '';
}

export function getLobbyHint(room, myRole) {
  if (myRole === 'spectator') return "You're watching this room. The game starts when the host presses Start.";
  if (!room.playerO) return `Share the room code ${room.code}. Waiting for a player to join…`;

  const me = myRole === 'X' ? room.playerX : room.playerO;
  const opponent = myRole === 'X' ? room.playerO : room.playerX;
  if (!me.ready) return 'Pick your mark, then press Ready.';
  if (!opponent.ready) return `Waiting for ${opponent.playerName} to press Ready…`;
  if (myRole === 'X') return "Everyone's ready! Press Start game.";
  return `Waiting for ${opponent.playerName} to start the game…`;
}