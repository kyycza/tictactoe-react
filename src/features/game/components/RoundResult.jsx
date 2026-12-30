import { useEffect, useState } from 'react';
import { requestRematch } from '../../../api/roomApi.js';
import { getWinner } from '../../../utils/roomHelpers.js';
import ResultModal from './ResultModal.jsx';
import SpectatorResultModal from './SpectatorResultModal.jsx';

const RESULT_DELAY_MS = 900;

export default function RoundResult({ room, currentUser, updateRoom, onQuit }) {
  const [shownGameid, setShownGameid] = useState('');
  const [loseStreak, setLoseStreak] = useState(0);
  const { gameid } = room;
  const { roomCode, role: myRole, playerid } = currentUser;
  const winner = getWinner(room);

  useEffect(() => {
    if (!winner) return;

    const didLose = winner !== myRole && winner !== 'draw';
    const timer = setTimeout(() => {
      setShownGameid(gameid);
      setLoseStreak((count) => (didLose ? count + 1 : 0));
    }, RESULT_DELAY_MS);
    return () => clearTimeout(timer);
  }, [winner, gameid, myRole]);

  if (!winner || shownGameid !== gameid) return null;

  if (myRole === 'spectator') {
    return <SpectatorResultModal room={room} onLeave={onQuit} onClose={() => setShownGameid('')} />;
  }

  return (
    <ResultModal
      room={room}
      myRole={myRole}
      loseStreak={loseStreak}
      onPlayAgain={() => updateRoom(() => requestRematch(roomCode, playerid))}
      onQuit={onQuit}
    />
  );
}