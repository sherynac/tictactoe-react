import { useEffect, useState } from "react";
import { subscribeToRoom } from "./roomSubscription";

export default function useRoomSubscription(roomId, handlers) {
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    if (!roomId) return;
    return subscribeToRoom(roomId, {
      ...handlers,
      onConnectionChange: setConnected,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- subscribe once per room
  }, [roomId]);
  return connected;
}
