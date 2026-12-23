import { useEffect, useState } from "react";

type Channel<Out> = {
  send: (dataToSend: Out) => void;
  error: boolean;
};

/**
 * Simple custom hook that will connect to given WebSocket url.
 *
 * It automatically converts data to JSON format whenever data is being received
 * or sent.
 *
 * @param url that this hook will connect to
 * @param callbackOnMessage invoked with the parsed data on every received message
 * @return send is a function that is able to send data through WebSocket,
 *         error is a state that will indicate any error during the connection
 */
const useWebSocket = <In = unknown, Out = unknown>(
  url: string,
  callbackOnMessage: (data: In) => void,
): Channel<Out> => {
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    const socket = new WebSocket(url);
    socket.onopen = () => {
      setSocket(socket);
      setError(false);
    };
    socket.onmessage = (event: MessageEvent) => {
      if (typeof event.data !== "string") {
        console.error(
          "Received non-text WebSocket message, ignoring it",
          event.data,
        );
        return;
      }
      try {
        const data: In = JSON.parse(event.data);
        callbackOnMessage(data);
      } catch (e) {
        console.error(
          "Received WebSocket message that is not valid JSON",
          event.data,
          e,
        );
        return;
      }
    };
    socket.onerror = (_event: Event) => {
      setSocket(null);
      setError(true);
    };
    socket.onclose = (event: CloseEvent) => {
      setSocket(null);
      if (!event.wasClean) {
        setError(true);
      }
    };

    return () => {
      if (socket != null) {
        socket.onclose = null;
        socket.close();
        setSocket(null);
        setError(false);
      }
    };
  }, [url, callbackOnMessage]);

  const send = (dataToSend: Out) => {
    if (socket != null) {
      socket.send(JSON.stringify(dataToSend));
    } else {
      setError(true);
    }
  };

  return { send, error };
};

export default useWebSocket;
