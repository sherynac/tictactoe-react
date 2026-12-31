

# Tic-Tac-Toe (React)

A two-player online tic-tac-toe game with a Filipino street food theme: isaw versus kwek-kwek. The frontend is built with React and Vite, and connects to a Spring Boot backend through REST and WebSocket (STOMP).

## Features

- Create a room and share its code, or join a room with a code
- Watch a game in progress as a spectator
- Real-time updates over WebSocket
- Room scoreboard and rematch requests
- Forfeit or leave a game, with protection against repeated leave requests
- Game history with player records and move-by-move replay

## Requirements

- Node.js 20.19+ or 22.12+
- The Spring Boot backend (Java 25), which is a separate project

## Getting started

1. Start the backend from its own folder:

   ```bash
   ./mvnw spring-boot:run       # macOS / Linux
   .\mvnw.cmd spring-boot:run   # Windows
   ```

2. Check that it is running at http://localhost:8081/actuator/health.

3. Start the frontend from this folder:

   ```bash
   npm install
   npm run dev
   ```

4. Open the URL that Vite prints.

To try a full game on one computer, open two tabs and use a different player name in each. A third tab can watch using the room code.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build in `dist/` |
| `npm run preview` | Serves the production build locally |

## Configuration

By default, Vite proxies `/api` and `/ws` to `http://localhost:8081`.

| Variable | Purpose |
|---|---|
| `VITE_BACKEND_URL` | Changes the proxy target. Set it in the terminal before starting Vite |
| `VITE_API_URL` | API base URL for deployment (default: `/api/v1`) |
| `VITE_WS_URL` | WebSocket URL for deployment (default: `/ws`) |

PowerShell example:

```powershell
$env:VITE_BACKEND_URL = "http://localhost:9090"
npm run dev
```

## Project structure

```text
src/
├── api/          REST request helper and WebSocket subscription
├── assets/       Images, GIFs and fonts
├── components/   Shared UI (board, modal, toast, navigation)
├── features/
│   ├── game/     Game screen and game logic
│   ├── history/  Game history and replay
│   ├── home/     Main menu and instructions
│   └── room/     Create, join, watch and waiting screens
├── session/      Session storage helpers
├── App.jsx       Screen switching
└── main.jsx      Entry point
```

## Backend API

All REST paths start with `/api/v1`.

| Method | Path | Purpose |
|---|---|---|
| POST | `/players` | Create a player |
| GET | `/players` | Retrieve player statistics |
| GET | `/players/{playerId}/games?page=` | Retrieve a player's game history |
| POST | `/rooms` | Create a room |
| GET | `/rooms?roomKey=` | Find a room by code |
| GET | `/rooms/{roomId}/watch` | Retrieve room information and the current game for watching |
| POST | `/rooms/{roomId}/join` | Join a room |
| POST | `/rooms/{roomId}/leave` | Leave a room |
| GET | `/rooms/{roomId}/score` | Retrieve the room scoreboard |
| POST | `/rooms/{roomId}/rematch` | Request or accept a rematch |
| POST | `/games/{gameId}/save` | Save a player's move |
| POST | `/games/{gameId}/end` | End or forfeit a game |
| GET | `/games/{gameId}` | Retrieve a game's move-by-move replay |

### WebSocket topics

Connect to `/ws` using STOMP.

| Topic | Updates |
|---|---|
| `/topic/rooms/{roomId}` | Game state and game lifecycle updates |
| `/topic/rooms/{roomId}/rematch` | Rematch requests |
| `/topic/rooms/{roomId}/presence` | Player presence and leave notifications |
| `/topic/rooms/{roomId}/errors` | Errors such as rejected moves |

