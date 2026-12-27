import { get, post, postWhileClosing } from './apiClient.js';

export function createRoom(playerName) {
  return post('/rooms', { playerName });
}

export function getRoom(code) {
  return get(`/rooms/${code}`);
}

export function joinRoom(code, playerName) {
  return post(`/rooms/${code}/join`, { playerName });
}

export function pickCharacter(code, playerid, character) {
  return post(`/rooms/${code}/players/${playerid}/character`, { character });
}

export function toggleReady(code, playerid) {
  return post(`/rooms/${code}/players/${playerid}/ready`);
}

export function startGame(code, playerid) {
  return post(`/rooms/${code}/players/${playerid}/start`);
}

export function restartRound(code, playerid) {
  return post(`/rooms/${code}/players/${playerid}/restart`);
}

export function requestRematch(code, playerid) {
  return post(`/rooms/${code}/players/${playerid}/rematch`);
}

export function leaveRoom(code, playerid) {
  return post(`/rooms/${code}/players/${playerid}/leave`);
}

export function markAway(code, playerid) {
  postWhileClosing(`/rooms/${code}/players/${playerid}/away`);
}

export function markBack(code, playerid) {
  return post(`/rooms/${code}/players/${playerid}/back`);
}