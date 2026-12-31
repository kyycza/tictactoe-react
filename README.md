# Tic Tac Toe (React)

A two-player Tic Tac Toe game with an Inside Out theme. Players create or join a room, pick a character, and play from different browsers. Every move is saved by the backend, so finished games can be viewed and replayed.

This is the React version of my original HTML, CSS and JavaScript game. The design is the same.

- **React** 19 (function components and hooks)
- **Vite** 8
- **STOMP.js** 7 (live updates through WebSocket)
- **Backend** [Tic Tac Toe Web Service (Spring Boot)](https://github.com/kyycza/tictactoe-springboot-ws)

## How to run

You need Node.js 22.12 or newer, and the Spring Boot service running on port 8081.

**1. Get the project**

```bash
git clone https://github.com/kyycza/tictactoe-react.git
cd tictactoe-react
npm install
```

**2. Create a `.env` file** in the project folder, next to `package.json`, with these lines:

```
VITE_API_URL=http://localhost:8081/api/v1
VITE_WS_URL=ws://localhost:8081/ws
```

`.env` is not in the repository. `.env.example` shows which values are needed.

**3. Start the app**

```bash
npm run dev
```

Then open <http://localhost:5173>. The backend only accepts this address, so keep port 5173. To play both sides on one computer, open a second tab.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the app for development |
| `npm run lint` | Checks the code for mistakes |
| `npm run build` | Creates the final version in `dist` |

## Features

- Create a room, join with a 5-character code, or watch a game
- Pick a character and press Ready before the game starts
- Restart a round, ask for a rematch, and keep the score
- Stay in the game after a refresh
- See when the other player disconnects or comes back
- View match history by player or by room, and replay a game move by move

## Project structure

```
src/
  api/          Calls to the Spring Boot service
  assets/       Images and fonts
  components/   Components shared by many features
  features/
    home/       Home page and its pop-ups
    lobby/      Lobby page
    game/       Game page, board and results
    room/       Loads the room and shows the lobby or the game
    history/    Match history and replay
  styles/       CSS files
  utils/        Functions shared by many features
  App.jsx       Decides which page to show
  main.jsx      Starts React
```

Each feature has its page, plus the folders it needs:

| Folder | What is inside |
|---|---|
| `components` | `.jsx` files that show something on the page |
| `helpers` | `.js` functions with plain logic |
| `hooks` | `.js` custom hooks |

## Main components

```
App
├── ToastMessages
├── HomePage
│   ├── CharacterPicker
│   └── CreateRoomModal, JoinRoomModal, SpectateModal, HowToPlayModal
├── RoomPage
│   ├── LobbyPage
│   │   ├── LobbyPlayerCard
│   │   └── CharacterPicker
│   ├── GamePage
│   │   ├── GamePlayerCard
│   │   ├── Board → Square
│   │   ├── Scoreboard
│   │   └── RoundResult → ResultModal, SpectatorResultModal
│   └── LeaveRoomModal
├── HistoryPage
│   ├── HistoryLists → PlayerList, RoomList
│   ├── PlayerGames, RoomGames → GamesTable → GameRow
│   ├── GameDetails
│   └── Replay → ReplayBoard → ReplaySquare
└── RoomEndedModal
```

## React concepts used

| Concept | How it is used | Example |
|---|---|---|
| Function components | Every part of the screen is a function that returns JSX, one per file | `Square.jsx` |
| Props | Data goes down from parent to child, and clicks go back up through functions like `onSquareClick` | `GamePage` → `Board` → `Square` |
| State (`useState`) | Data that changes the screen, such as the open pop-up | `HomePage.jsx` |
| Updating without mutation | Arrays are copied first, then changed | `RoomCodeInput.jsx` |
| Lifting state up | The current user is kept in `App` because many pages need it | `App.jsx` |
| Event handlers | A move is saved when a square is clicked | `GamePage.jsx` |
| Side effects (`useEffect`) | Loading data and timers, with cleanup | `useRoom.js`, `Replay.jsx` |
| Custom hooks | Long room logic is kept outside the page | `useRoom.js` |
| Conditional rendering | Shows the lobby or the game, and opens pop-ups only when needed | `RoomPage.jsx` |
| Lists and keys | Players and games use their IDs as keys | `GamesTable.jsx` |
| Environment variables | The backend addresses come from `.env` | `apiClient.js`, `roomSocket.js` |

## Custom hooks

| Hook | What it does | Used in |
|---|---|---|
| `useRoom` | Loads the room when it changes and sends updates to the server | `RoomPage` |
| `useBackButton` | Asks before leaving when the browser's Back button is pressed | `RoomPage` |
| `useAwayStatus` | Tells the server when the page is closed or refreshed | `App` |

## Endpoints used

| Method | Path | Used for |
|---|---|---|
| POST | `/games/save` | Save a move |
| GET | `/games/{gameid}` | Show the moves of a selected game |
| GET | `/players` | List the players in History |
| GET | `/players/{playerid}/games` | List the games of a player |
| POST, GET | `/rooms/...` | Create, join, load and update a room |

All paths start with the value of `VITE_API_URL`. When a request fails with 400, 404 or 500, the app shows an error message.

## Live updates

The app uses WebSocket (STOMP) so both players see changes right away.

1. `useRoom` listens to `/topic/rooms/{code}` while the player is in a room.
2. The server sends a message when the room changes or a move is saved.
3. The app loads the room again and shows the new board.

The app also loads the room every 5 seconds. This keeps the game working if the connection is lost, and lets the server remove a player who has been away for too long.

## Why I built it this way

- **Folders by feature.** Everything about one screen is in one place, so it is easy to find and change.
- **The server keeps the room.** Both players load the same room from the backend, so they always see the same board and score.
- **WebSocket only tells the app that something changed.** The room is always loaded through the REST service, so there is only one way to update the screen.
- **The winner is not saved in state.** It comes from the room, so it can never be different from the board.
- **State stays close to where it is used.** Only the current user, the page and the ended room are in `App`, because more than one page needs them.
- **Custom hooks only for long logic.** Short effects stay inside their component.
- **Room code and role in `sessionStorage`.** Each tab can be a different player, and a refresh keeps the player in the game.
- **Room code and characters in `localStorage`.** The saved moves do not include them, so History uses this to show the characters. By Room lists only the rooms played on this browser.
- **Page name in the address (`#home`, `#room`, `#history`).** Refresh and the Back button work without a router.
