import { useState } from 'react';
import ToastMessages from './components/ToastMessages.jsx';
import HomePage from './features/home/HomePage.jsx';
import RoomEndedModal from './features/room/components/RoomEndedModal.jsx';
import useAwayStatus from './features/room/hooks/useAwayStatus.js';
import RoomPage from './features/room/RoomPage.jsx';
import { clearCurrentUser, getSavedUser, saveCurrentUser } from './utils/browserStorage.js';

export default function App() {
  const [currentUser, setCurrentUser] = useState(getSavedUser);
  const [page, setPage] = useState(currentUser ? 'room' : 'home');
  const [endedRoom, setEndedRoom] = useState(null);
  useAwayStatus(currentUser);

  function goTo(nextPage) {
    window.history.pushState(null, '', `#${nextPage}`);
    setPage(nextPage);
  }

  function rememberUser(newUser) {
    saveCurrentUser(newUser);
    setCurrentUser(newUser);
  }

  function forgetUser() {
    clearCurrentUser();
    setCurrentUser(null);
  }

  function handleEnterRoom(newUser) {
    rememberUser(newUser);
    goTo('room');
  }

  function handleExitRoom() {
    forgetUser();
    setEndedRoom(null);
    goTo('home');
  }

  return (
    <>
      <ToastMessages />
      {(page === 'home' || endedRoom) && (
        <HomePage onRoomCreated={rememberUser} onRoomCancelled={forgetUser} onEnterRoom={handleEnterRoom} />
      )}
      {page === 'room' && !endedRoom && (
        <RoomPage currentUser={currentUser} onExit={handleExitRoom} onRoomEnded={setEndedRoom} />
      )}
      {endedRoom && <RoomEndedModal currentUser={currentUser} room={endedRoom} onClose={handleExitRoom} />}
    </>
  );
}
