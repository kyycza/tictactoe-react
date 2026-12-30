import { useEffect, useState } from 'react';
import { requestRematch } from '../../../api/roomApi.js';
import { getWinner } from '../../../utils/room.js';
import ResultModal from './ResultModal.jsx';
import SpectatorResultModal from './SpectatorResultModal.jsx';

const RESULT_DELAY_MS = 900;

export default function RoundResult({ room, seat, runAction, onQuit }) {
  const [shownGameid, setShownGameid] = useState('');
  const [loseStreak, setLoseStreak] = useState(0);
  const { gameid } = room;
  const { code, role, playerid } = seat;
  const winner = getWinner(room);

  useEffect(() => {
    if (!winner) return;

    const didLose = winner !== role && winner !== 'draw';
    const timer = setTimeout(() => {
      setShownGameid(gameid);
      setLoseStreak((count) => (didLose ? count + 1 : 0));
    }, RESULT_DELAY_MS);
    return () => clearTimeout(timer);
  }, [winner, gameid, role]);

  if (!winner || shownGameid !== gameid) return null;

  if (role === 'spectator') {
    return <SpectatorResultModal room={room} onLeave={onQuit} onClose={() => setShownGameid('')} />;
  }

  return (
    <ResultModal
      room={room}
      role={role}
      loseStreak={loseStreak}
      onPlayAgain={() => runAction(() => requestRematch(code, playerid))}
      onQuit={onQuit}
    />
  );
}