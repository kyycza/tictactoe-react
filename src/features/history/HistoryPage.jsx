import { useState } from 'react';
import IconButton from '../../components/IconButton.jsx';
import { getGameInfo } from '../../utils/browserStorage.js';
import { getPlayerColors } from '../../utils/characters.js';
import { showToast } from '../../utils/toast.js';
import GameDetails from './components/GameDetails.jsx';
import HistoryLists from './components/HistoryLists.jsx';
import PlayerGames from './components/PlayerGames.jsx';
import Replay from './components/Replay.jsx';
import RoomGames from './components/RoomGames.jsx';
import { loadGame } from './helpers/loadHistory.js';

function getScreen(player, room, game, isReplaying) {
  if (isReplaying) return 'replay';
  if (game) return 'details';
  if (player) return 'playerGames';
  if (room) return 'roomGames';
  return 'lists';
}

function getTitle(player, room, game) {
  if (game) return `${game.summary.names.X || '?'} vs ${game.summary.names.O || '?'}`;
  if (player) return `PLAYER ${player.playerName}`;
  if (room) return `ROOM ${room.roomCode}`;
  return 'MATCH HISTORY';
}

export default function HistoryPage({ onExit }) {
  const [activeTab, setActiveTab] = useState('player');
  const [playersPage, setPlayersPage] = useState(0);
  const [gamesPage, setGamesPage] = useState(0);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [selectedGame, setSelectedGame] = useState(null);
  const [isReplaying, setIsReplaying] = useState(false);

  const screen = getScreen(selectedPlayer, selectedRoom, selectedGame, isReplaying);
  const gameInfo = selectedGame ? getGameInfo(selectedGame.gameid) : null;
  const colors = gameInfo ? getPlayerColors(gameInfo.players.X.character, gameInfo.players.O.character) : {};

  function handleBack() {
    if (isReplaying) setIsReplaying(false);
    else if (selectedGame) setSelectedGame(null);
    else if (selectedPlayer) setSelectedPlayer(null);
    else if (selectedRoom) setSelectedRoom(null);
    else onExit();
  }

  function handleSelectPlayer(nextPlayer) {
    setSelectedPlayer(nextPlayer);
    setGamesPage(0);
  }

  function handleSelectRoom(nextRoom) {
    setSelectedRoom(nextRoom);
    setGamesPage(0);
  }

  async function handleSelectGame(gameid) {
    try {
      setSelectedGame(await loadGame(gameid));
    } catch (error) {
      showToast(error.message, 'error');
    }
  }

  return (
    <main id="history-container" className="screen" style={colors}>
      <div className="top-bar">
        <IconButton icon="back" text="BACK" className="btn-glass" onClick={handleBack} />
        <h1 id="title-history" className="title-pill">
          {getTitle(selectedPlayer, selectedRoom, selectedGame)}
        </h1>
        <span></span>
      </div>
      <div id="content-history">
        {screen === 'lists' && (
          <HistoryLists
            activeTab={activeTab}
            page={playersPage}
            onTabChange={setActiveTab}
            onPageChange={setPlayersPage}
            onSelectPlayer={handleSelectPlayer}
            onSelectRoom={handleSelectRoom}
          />
        )}
        {screen === 'playerGames' && (
          <PlayerGames
            key={gamesPage}
            player={selectedPlayer}
            page={gamesPage}
            onPageChange={setGamesPage}
            onSelectGame={handleSelectGame}
          />
        )}
        {screen === 'roomGames' && (
          <RoomGames
            key={gamesPage}
            room={selectedRoom}
            page={gamesPage}
            onPageChange={setGamesPage}
            onSelectGame={handleSelectGame}
          />
        )}
        {screen === 'details' && (
          <GameDetails game={selectedGame} gameInfo={gameInfo} onReplay={() => setIsReplaying(true)} />
        )}
        {screen === 'replay' && <Replay game={selectedGame} gameInfo={gameInfo} />}
      </div>
    </main>
  );
}
