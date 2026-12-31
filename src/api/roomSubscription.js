function frame(command, headers = {}, body = "") {
  const lines = [
    command,
    ...Object.entries(headers).map(([key, value]) => key + ":" + value),
  ];
  return lines.join("\n") + "\n\n" + body + "\0";
}

export function subscribeToRoom(
  roomId,
  { onGame, onError, onConnected, onConnectionChange, onRematch, onPresence },
) {
  const url = new URL(
    import.meta.env.VITE_WS_URL || "/ws",
    window.location.href,
  );
  if (url.protocol === "http:") url.protocol = "ws:";
  if (url.protocol === "https:") url.protocol = "wss:";
  let socket;
  let retry;
  let stopped = false;
  let stompConnected = false;
  let buffer = "";

  function connect() {
    if (stopped) return;
    socket = new WebSocket(url, ["v12.stomp"]);
    socket.onopen = () => {
      if (stopped) {
        socket.close(1000);
        return;
      }
      socket.send(
        frame("CONNECT", {
          "accept-version": "1.2",
          host: url.host,
          "heart-beat": "0,0",
        }),
      );
    };
    socket.onmessage = (event) => {
      buffer += event.data;
      let end;
      while ((end = buffer.indexOf("\0")) !== -1) {
        const raw = buffer
          .slice(0, end)
          .replace(/\r\n/g, "\n")
          .replace(/^[\r\n]+/, "");
        buffer = buffer.slice(end + 1);
        const separator = raw.indexOf("\n\n");
        if (separator < 0) continue;
        const header = raw.slice(0, separator).split("\n");
        const command = header.shift();
        const headers = Object.fromEntries(
          header.map((line) => {
            const colon = line.indexOf(":");
            return [line.slice(0, colon), line.slice(colon + 1)];
          }),
        );
        const body = raw.slice(separator + 2);
        if (command === "CONNECTED") {
          stompConnected = true;
          socket.send(
            frame("SUBSCRIBE", {
              id: "room",
              destination: "/topic/rooms/" + roomId,
              ack: "auto",
            }),
          );
          socket.send(
            frame("SUBSCRIBE", {
              id: "rematch",
              destination: "/topic/rooms/" + roomId + "/rematch",
              ack: "auto",
            }),
          );
          socket.send(
            frame("SUBSCRIBE", {
              id: "errors",
              destination: "/topic/rooms/" + roomId + "/errors",
              ack: "auto",
            }),
          );
          socket.send(
            frame("SUBSCRIBE", {
              id: "presence",
              destination: "/topic/rooms/" + roomId + "/presence",
              ack: "auto",
            }),
          );
          onConnectionChange?.(true);
          onConnected?.();
        } else if (command === "MESSAGE") {
          try {
            const data = JSON.parse(body);
            if (headers.subscription === "errors") onError?.(data);
            else if (headers.subscription === "rematch") onRematch?.(data);
            else if (headers.subscription === "presence") onPresence?.(data);
            else onGame?.(data);
          } catch {
            onError?.({ message: "An invalid room update was received." });
          }
        } else if (command === "ERROR") {
          onError?.({ message: body || "Room connection failed." });
        }
      }
    };
    socket.onerror = () => socket.close();
    socket.onclose = () => {
      stompConnected = false;
      buffer = "";
      onConnectionChange?.(false);
      if (!stopped) retry = setTimeout(connect, 2000);
    };
  }
  // StrictMode may run setup and cleanup immediately in development.
  const initialConnection = setTimeout(connect, 0);
  return () => {
    stopped = true;
    clearTimeout(initialConnection);
    clearTimeout(retry);
    if (socket) {
      socket.onclose = null;
      socket.onmessage = null;
      socket.onerror = null;
      if (socket.readyState === WebSocket.CONNECTING) {
        socket.onopen = () => socket.close(1000);
      } else if (socket.readyState === WebSocket.OPEN) {
        if (stompConnected) socket.send(frame("DISCONNECT"));
        socket.close(1000);
      }
    }
  };
}
