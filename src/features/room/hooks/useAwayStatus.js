import { useEffect } from 'react';
import { markAway } from '../../../api/roomApi.js';

export default function useAwayStatus(currentUser) {
  useEffect(() => {
    if (!currentUser || currentUser.role === 'spectator') return;

    function handlePageHide() {
      markAway(currentUser.roomCode, currentUser.playerid);
    }

    window.addEventListener('pagehide', handlePageHide);
    return () => window.removeEventListener('pagehide', handlePageHide);
  }, [currentUser]);
}
