import { get, post } from './apiClient.js';

export function saveMove(move) {
  return post('/games/save', move);
}

export async function getGameMoves(gameid) {
  const result = await get(`/games/${gameid}`);
  return result.list;
}