import { Client } from '@stomp/stompjs';

const WS_URL = import.meta.env.VITE_WS_URL;

export function listenToRoom(roomCode, onRoomChange) {
  const client = new Client({
    brokerURL: WS_URL,
    onConnect: () => {
      client.subscribe(`/topic/rooms/${roomCode}`, onRoomChange);
      onRoomChange();
    },
  });

  client.activate();
  return () => client.deactivate();
}
