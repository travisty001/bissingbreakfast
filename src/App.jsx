import React, { useState, useEffect } from "react";
import GuestOrderingApp from "./GuestOrderingApp";
import AdminDashboard from "./AdminDashboard";
import WelcomeGuide from "./WelcomeGuide";
import { currentRoom } from "./breakfast.mjs";

function route() {
  const url = new URL(location.href);
  const guide = /^\/guide\/?$/i.test(url.pathname);
  if (guide) url.pathname = "/";
  return { guide, room: currentRoom(url) };
}
function GuestPages() {
  const [view, setView] = useState(route);
  const [visitedMenu, setVisitedMenu] = useState(!view.guide);
  useEffect(() => {
    const restore = () => {
      const next = route();
      if (!next.guide) setVisitedMenu(true);
      setView(next);
    };
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);
  useEffect(() => {
    document.title =
      (view.guide ? "Welcome guide" : "Breakfast") + " · Bissing House";
    const heading = document.querySelector('[data-active="true"] h1');
    heading?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [view]);
  function visit(guide) {
    const path = guide ? "/guide/" : "/";
    history.pushState(
      null,
      "",
      path + (view.room ? "?room=" + view.room.slug : ""),
    );
    if (!guide) setVisitedMenu(true);
    setView(route());
  }
  return (
    <>
      {visitedMenu && (
        <div hidden={view.guide} data-active={!view.guide}>
          <GuestOrderingApp
            key={view.room?.slug || "unassigned"}
            room={view.room}
            onGuide={() => visit(true)}
          />
        </div>
      )}
      {view.guide && (
        <div data-active="true">
          <WelcomeGuide room={view.room} onBreakfast={() => visit(false)} />
        </div>
      )}
    </>
  );
}
export default function App() {
  const path = location.pathname.toLowerCase();
  return path.includes("admin") || path.includes("kitchen") ? (
    <AdminDashboard />
  ) : (
    <GuestPages />
  );
}
