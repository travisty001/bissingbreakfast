import { useEffect, useState, useRef } from "react";
import { getOrderingWindow } from "../functions/ordering-window.mjs";
export const API = "https://api-peaufx4prq-uc.a.run.app/api";
export function useService() {
  const serverClock = useRef(null);
  const [ordering, setOrdering] = useState(null);
  const [orderingUnavailable, setOrderingUnavailable] = useState(false);
  const [reload, setReload] = useState(0);
  const [date, setDate] = useState(null);
  // Start closed until server time is known; keep open tabs in sync across the cutoff.
  useEffect(() => {
    let alive = true,
      pending = false;

    const tick = () => {
      const clock = serverClock.current;
      if (alive && clock)
        setOrdering(
          getOrderingWindow(
            new Date(clock.time + performance.now() - clock.at),
            clock.overrideUntil,
          ),
        );
    };
    const sync = async () => {
      if (pending) return;
      pending = true;
      try {
        const response = await fetch(API + "/ordering-window", {
          cache: "no-store",
          signal: AbortSignal.timeout(8000),
        });
        if (!response.ok) throw new Error("Ordering status unavailable");
        const status = await response.json();
        const time = Date.parse(status.serverNow);
        if (!Number.isFinite(time) || typeof status.open !== "boolean")
          throw new Error("Invalid ordering status");
        if (!alive) return;
        serverClock.current = {
          time,
          at: performance.now(),
          overrideUntil: status.overrideUntil,
        };
        setDate(getOrderingWindow(new Date(time)).serviceDate);
        setOrderingUnavailable(false);
        tick();
      } catch {
        if (alive) {
          serverClock.current = null;
          setOrdering(null);
          setOrderingUnavailable(true);
        }
      } finally {
        pending = false;
      }
    };
    sync();
    const ticker = setInterval(tick, 1000);
    const refresh = setInterval(sync, 10000);
    const onVisible = () => {
      if (!document.hidden) {
        tick();
        sync();
      }
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      alive = false;
      clearInterval(ticker);
      clearInterval(refresh);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [reload]);

  return {
    ordering,
    orderingUnavailable,
    date,
    refresh: () => setReload((n) => n + 1),
    close: (status) => {
      serverClock.current = {
        time: Date.parse(status.serverNow),
        at: performance.now(),
        overrideUntil: status.overrideUntil,
      };
      setOrdering(status);
    },
  };
}
