import { useEffect, useRef, useState } from "react";
import { subscribeToRoom } from "./roomSubscription";

export default function useRoomSubscription(roomId, handlers) {
  const latest = useRef(handlers);
  const [connected, setConnected] = useState(false);
  useEffect(() => {
    latest.current = handlers;
  }, [handlers]);
  useEffect(() => {
    if (!roomId) return;
    return subscribeToRoom(roomId, {
      onGame: (game) => latest.current.onGame?.(game),
      onError: (error) => latest.current.onError?.(error),
      onRematch: (event) => latest.current.onRematch?.(event),
      onPresence: (event) => latest.current.onPresence?.(event),
      onConnected: () => latest.current.onConnected?.(),
      onConnectionChange: setConnected,
    });
  }, [roomId]);
  return connected;
}
