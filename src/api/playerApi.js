import { getPage } from './apiClient.js';

export function getPlayers(page, size) {
  return getPage('/players', page, size);
}

export function getPlayerGames(playerid, page, size) {
  return getPage(`/players/${playerid}/games`, page, size);
}