import React, { useState, useRef } from "react";
import { stories } from "./stories";
import { Cover } from "./Cover";
import "./guide.css";

function Archive({ room }) {
  const [index, setIndex] = useState(room ? room.id - 1 : 0);
  const reader = useRef(null);
  const item = stories[index];
  function read(i) {
    setIndex(i);
    reader.current.focus({ preventScroll: true });
    reader.current.scrollIntoView({ block: "nearest" });
  }
  return (
    <>
      <article
        ref={reader}
        tabIndex="-1"
        className="reader"
        aria-label="Story reader"
      >
        <div aria-live="polite" aria-atomic="true">
          <p className="caps">
            {item.edition || "The house & the Bissings"} · {index + 1} /{" "}
            {stories.length}
          </p>
          <h2 id="storyTitle">{item.chapter}</h2>
          <p className="prose">{item.story}</p>
          <a
            className="source"
            href={item.source.url}
            target="_blank"
            rel="noreferrer"
          >
            {item.source.label} ↗
          </a>
        </div>
        <div className="actions">
          <button
            className="link"
            onClick={() => read((index + stories.length - 1) % stories.length)}
          >
            ← Previous
          </button>
          <button
            className="link"
            onClick={() => read((index + 1) % stories.length)}
          >
            Next story →
          </button>
        </div>
      </article>
      {["The house & the Bissings", "Basgall edition"].map((name, group) => (
        <details className="contents" key={name}>
          <summary>{name}</summary>
          {!!group && (
            <p>
              These stories follow the Basgalls around Hays. The records don’t
              tell us which family members lived in this house.
            </p>
          )}
          {stories.map(
            (s, i) =>
              Number(!!s.edition) === group && (
                <button
                  key={s.chapter}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => read(i)}
                >
                  {s.chapter}
                </button>
              ),
          )}
        </details>
      ))}
    </>
  );
}

function Stay() {
  return (
    <>
      <h2>Make yourself at home</h2>
      <dl>
        <dt>Arrival & departure</dt>
        <dd>Check in from 4 PM. Check out by noon.</dd>
        <dt>Guest Wi-Fi</dt>
        <dd>Look for the network and password in your welcome message.</dd>
        <dt>Parking</dt>
        <dd>Park for free along 13th Street in front of the house.</dd>
        <dt>In your suite</dt>
        <dd>
          You’ll find a refrigerator, microwave and coffee maker. For a quiet
          spot outside your room, try the parlor or the porch swing.
        </dd>
        <dt>Breakfast</dt>
        <dd>
          Order between 3 and 11 PM for the next morning. Join us in the dining
          room from 8:30 to 10:30 AM, or request a self-serve continental
          breakfast before 8 AM.
        </dd>
      </dl>
    </>
  );
}
function Town() {
  return (
    <>
      <h2>A walk on The Bricks</h2>
      <p className="prose">
        Leave the car on 13th Street and start with a stroll through downtown
        Hays.
      </p>
      <dl>
        <dt>For an evening out</dt>
        <dd>
          Restaurants and the Fox Theatre are within walking distance.{" "}
          <a href="https://www.visithays.com/" target="_blank" rel="noreferrer">
            See what’s on in Hays ↗
          </a>
        </dd>
        <dt>For a longer walk</dt>
        <dd>
          Follow the historic downtown district toward Fort Hays State
          University. It’s about 15 minutes to campus on foot.
        </dd>
        <dt>Finding your way back</dt>
        <dd>
          117 West 13th Street, Hays, KS 67601
          <br />
          <a
            href="https://www.google.com/maps/search/?api=1&query=117+West+13th+Street+Hays+KS+67601"
            target="_blank"
            rel="noreferrer"
          >
            Find Bissing House on the map ↗
          </a>
        </dd>
      </dl>
    </>
  );
}
export default function WelcomeGuide({ room, onBreakfast }) {
  const [page, setPage] = useState(0);
  return (
    <div className="heritage guide">
      <div className="book">
        <Cover guide />
        <main>
          <nav aria-label="Guide chapters">
            {["Your stay", "House stories", "Around Hays"].map((s, i) => (
              <button
                key={s}
                aria-current={i === page ? "page" : undefined}
                onClick={() => setPage(i)}
              >
                {s}
              </button>
            ))}
          </nav>
          {page === 0 ? (
            <Stay />
          ) : page === 1 ? (
            <Archive room={room} />
          ) : (
            <Town />
          )}
          <aside className="help">
            {room ? (
              <button className="primary" onClick={onBreakfast}>
                Breakfast · {room.name} Suite →
              </button>
            ) : (
              <p>
                To order breakfast, scan the breakfast QR code in your suite.
              </p>
            )}
            <p>
              Need help? <a href="tel:+19133634297">Call 913-363-4297</a>
            </p>
          </aside>
        </main>
      </div>
      <footer>
        117 West 13th Street <span>✦</span> Hays, Kansas
      </footer>
    </div>
  );
}
