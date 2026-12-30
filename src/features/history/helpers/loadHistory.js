import { getGameMoves } from '../../../api/gameApi.js';
import { getPlayerGames, getPlayers } from '../../../api/playerApi.js';
import { getGameSummary } from '../../../utils/gameRecord.js';

export const PAGE_SIZE = 5;

export function getGameCountText(count) {
  return `${count} ${count === 1 ? 'game' : 'games'}`;
}

export async function loadGame(gameid) {
  const moves = await getGameMoves(gameid);
  return { gameid, moves, summary: getGameSummary(moves), started: moves[0].datesave };
}

export function loadGames(gameids) {
  return Promise.all(gameids.map((gameid) => loadGame(gameid).catch((error) => ({ gameid, error: error.message }))));
}

export async function loadPlayerGames(playerid, page) {
  const result = await getPlayerGames(playerid, page, PAGE_SIZE);
  const games = await loadGames(result.list.map((game) => game.gameid));
  return { games, totalPages: result.totalPages };
}

export async function loadPlayers(page) {
  const result = await getPlayers(page, PAGE_SIZE);
  const players = await Promise.all(
    result.list.map(async (player) => {
      const games = await getPlayerGames(player.playerid, 0, 1);
      return { ...player, gameCount: games.totalItems };
    }),
  );
  return { players, totalPages: result.totalPages };
}
