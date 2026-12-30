import { useEffect, useState } from 'react';
import { markAway } from './api/roomApi.js';
import ToastStack from './components/ToastStack.jsx';
import HomePage from './features/home/HomePage.jsx';
import RoomEndedModal from './features/room/components/RoomEndedModal.jsx';
import RoomPage from './features/room/RoomPage.jsx';
import { clearSeat, getSavedSeat, saveSeat } from './utils/storage.js';

export default function App() {
  const [seat, setSeat] = useState(getSavedSeat);
  const [page, setPage] = useState(seat ? 'room' : 'home');
  const [ending, setEnding] = useState(null);

  useEffect(() => {
    if (!seat || seat.role === 'spectator') return;

    function handlePageHide() {
      markAway(seat.code, seat.playerid);
    }

    window.addEventListener('pagehide', handlePageHide);
    return () => window.removeEventListener('pagehide', handlePageHide);
  }, [seat]);

  function goTo(nextPage) {
    window.history.pushState(null, '', `#${nextPage}`);
    setPage(nextPage);
  }

  function handleTakeSeat(newSeat) {
    saveSeat(newSeat);
    setSeat(newSeat);
  }

  function handleCancelSeat() {
    clearSeat();
    setSeat(null);
  }

  function handleEnterRoom(newSeat) {
    handleTakeSeat(newSeat);
    goTo('room');
  }

  function handleExitRoom() {
    handleCancelSeat();
    setEnding(null);
    goTo('home');
  }

  return (
    <>
      <ToastStack />
      {(page === 'home' || ending) && (
        <HomePage onTakeSeat={handleTakeSeat} onCancelSeat={handleCancelSeat} onEnterRoom={handleEnterRoom} />
      )}
      {page === 'room' && !ending && <RoomPage seat={seat} onExit={handleExitRoom} onEnded={setEnding} />}
      {ending && <RoomEndedModal seat={seat} room={ending.room} onClose={handleExitRoom} />}
    </>
  );
}