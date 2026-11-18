import { useEffect, useRef, useState } from "react";
import type { LanyardData, LanyardState } from "../types";
import { DISCORD_ID } from "../data/site";

const REST = `https://api.lanyard.rest/v1/users/${DISCORD_ID}`;
const SOCKET = "wss://api.lanyard.rest/socket";

type SocketMessage =
  | { op: 0; t: "INIT_STATE" | "PRESENCE_UPDATE"; d: LanyardData }
  | { op: 1; d: { heartbeat_interval: number } }
  | { op: 2; d?: unknown };

/**
 * Lanyard presence over WebSocket, with a REST seed so the card renders
 * immediately. Reconnects with capped exponential backoff and never polls
 * while the socket is healthy.
 */
export function useLanyard(): LanyardState {
  const [state, setState] = useState<LanyardState>({ status: "loading" });
  const socketRef = useRef<WebSocket | null>(null);
  const heartbeatRef = useRef<number | null>(null);
  const retryRef = useRef<number>(0);
  const timerRef = useRef<number | null>(null);
  const aliveRef = useRef(true);

  useEffect(() => {
    aliveRef.current = true;

    const clearTimers = () => {
      if (heartbeatRef.current !== null) window.clearInterval(heartbeatRef.current);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      heartbeatRef.current = null;
      timerRef.current = null;
    };

    const seed = async () => {
      try {
        const res = await fetch(REST, { headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(`Lanyard returned ${res.status}`);
        const json = (await res.json()) as { success: boolean; data: LanyardData };
        if (!json.success) throw new Error("Lanyard could not find that user");
        if (!aliveRef.current) return;
        setState({ status: "ready", data: json.data, live: false });
      } catch (err) {
        if (!aliveRef.current) return;
        setState((prev) =>
          prev.status === "ready"
            ? prev
            : { status: "error", message: err instanceof Error ? err.message : "Presence unavailable" },
        );
      }
    };

    const connect = () => {
      if (!aliveRef.current) return;
      if (socketRef.current && socketRef.current.readyState <= WebSocket.OPEN) return;

      let ws: WebSocket;
      try {
        ws = new WebSocket(SOCKET);
      } catch {
        scheduleReconnect();
        return;
      }
      socketRef.current = ws;

      ws.onmessage = (event) => {
        let msg: SocketMessage;
        try {
          msg = JSON.parse(event.data as string) as SocketMessage;
        } catch {
          return;
        }

        if (msg.op === 1) {
          const interval = msg.d?.heartbeat_interval ?? 30_000;
          if (heartbeatRef.current !== null) window.clearInterval(heartbeatRef.current);
          heartbeatRef.current = window.setInterval(() => {
            if (ws.readyState === WebSocket.OPEN) {
              ws.send(JSON.stringify({ op: 3 }));
            }
          }, interval);
          ws.send(JSON.stringify({ op: 2, d: { subscribe_to_id: DISCORD_ID } }));
          return;
        }

        if (msg.op === 0 && (msg.t === "INIT_STATE" || msg.t === "PRESENCE_UPDATE")) {
          retryRef.current = 0;
          setState({ status: "ready", data: msg.d, live: true });
        }
      };

      ws.onerror = () => {
        /* onclose handles recovery */
      };

      ws.onclose = () => {
        if (socketRef.current === ws) socketRef.current = null;
        if (heartbeatRef.current !== null) {
          window.clearInterval(heartbeatRef.current);
          heartbeatRef.current = null;
        }
        scheduleReconnect();
      };
    };

    const scheduleReconnect = () => {
      if (!aliveRef.current) return;
      const attempt = Math.min(retryRef.current++, 5);
      const delay = Math.min(30_000, 1500 * 2 ** attempt);
      timerRef.current = window.setTimeout(() => {
        if (document.visibilityState === "visible") connect();
        else scheduleReconnectRetry();
      }, delay);
    };

    const scheduleReconnectRetry = () => {
      timerRef.current = window.setTimeout(() => {
        if (document.visibilityState === "visible") connect();
        else scheduleReconnectRetry();
      }, 5000);
    };

    const onVisible = () => {
      if (document.visibilityState === "visible" && !socketRef.current) connect();
    };

    void seed();
    connect();
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      aliveRef.current = false;
      document.removeEventListener("visibilitychange", onVisible);
      clearTimers();
      if (socketRef.current) {
        socketRef.current.onclose = null;
        socketRef.current.close();
        socketRef.current = null;
      }
    };
  }, []);

  return state;
}
