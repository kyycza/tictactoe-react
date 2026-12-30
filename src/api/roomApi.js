import { get, post, postWhileClosing } from './apiClient.js';

export function createRoom(playerName) {
  return post('/rooms', { playerName });
}

export function getRoom(roomCode) {
  return get(`/rooms/${roomCode}`);
}

export function joinRoom(roomCode, playerName) {
  return post(`/rooms/${roomCode}/join`, { playerName });
}

export function pickCharacter(roomCode, playerid, character) {
  return post(`/rooms/${roomCode}/players/${playerid}/character`, { character });
}

export function toggleReady(roomCode, playerid) {
  return post(`/rooms/${roomCode}/players/${playerid}/ready`);
}

export function startGame(roomCode, playerid) {
  return post(`/rooms/${roomCode}/players/${playerid}/start`);
}

export function restartRound(roomCode, playerid) {
  return post(`/rooms/${roomCode}/players/${playerid}/restart`);
}

export function requestRematch(roomCode, playerid) {
  return post(`/rooms/${roomCode}/players/${playerid}/rematch`);
}

export function leaveRoom(roomCode, playerid) {
  return post(`/rooms/${roomCode}/players/${playerid}/leave`);
}

export function markAway(roomCode, playerid) {
  postWhileClosing(`/rooms/${roomCode}/players/${playerid}/away`);
}

export function markBack(roomCode, playerid) {
  return post(`/rooms/${roomCode}/players/${playerid}/back`);
}