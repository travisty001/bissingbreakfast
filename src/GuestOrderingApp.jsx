import React, { useState, useEffect, useRef } from "react";
import {
  TIME_SLOTS,
  rooms,
  currentRoom,
  createEmptyPlate,
  eggStyles,
  griddleToppings,
  sideOptions,
  bevOptions,
  makeOrder,
  readOrder,
  formatGriddleMain,
} from "./breakfast.mjs";
import { useService, API } from "./useService";
import { ORDERING_CLOSED_MESSAGE } from "../functions/ordering-window.mjs";
import "./heritage.css";

const home = {
  label: "History of Our Home",
  url: "https://bissinghouse.com/the-bissing-house",
};
const register = {
  label: "National Register · Justus Bissing, Jr. Historic District",
  url: "https://npgallery.nps.gov/NRHP/GetAsset/NRHP/03001495_text#page=10",
};
const bissing = {
  label: "A Standard History of Kansas and Kansans, 1919",
  url: "https://usgenwebsites.org/KSGenWeb/archives/1919ks/b/bissinae.html",
};
const basgall = {
  label: "Joseph B. Basgall · Kansas and Kansans, 1919",
  url: "https://usgenwebsites.org/KSGenWeb/archives/1919ks/b/basgaljb.html",
};
const marian = {
  label: "The Marian · October 1949",
  url: "https://core-docs.s3.amazonaws.com/documents/asset/uploaded_file/1767918/The_Marian_-_October_1949.pdf#page=3",
};
const journal = {
  label: "The H.C.C. Journal · September 1926",
  url: "https://core-docs.s3.amazonaws.com/documents/asset/uploaded_file/1767664/The_H.C.C._Journal_-_September_20__1926.pdf#page=4",
};
const edition = [
  {
    chapter: "You ring, we bring",
    source: marian,
    story:
      "Long before you could order breakfast by phone with a tap, Hays had grocery delivery by phone. In 1949, Basgall’s Grocery offered four words of instruction in the school paper. “You ring — we bring.”",
  },
  {
    chapter: "Two Josephs",
    story:
      "The Basgall story in Hays has two Josephs. The elder farmed near Saratov in Russia. His little boy, Joseph B., was four when the family came to America in August 1876.",
  },
  {
    chapter: "Eighty acres in Ellis County",
    story:
      "The Basgalls’ first Kansas farm was near Topeka. Five years later, in 1881, the elder Joseph headed west to Hays and took up an eighty-acre homestead.",
  },
  {
    chapter: "A clerk buys the store",
    story:
      "Joseph B. Basgall went to work at fifteen. His first job was in a store, and he kept putting money aside. In 1899 he had enough to buy out his boss, A. A. Hoover.",
  },
  {
    chapter: "Meet me at Main and Chestnut",
    story:
      "Looking for groceries in Hays a century ago? A 1919 history would have sent you to the corner of Main and Chestnut. By then Joseph Basgall had owned his grocery for twenty years.",
  },
  {
    chapter: "Clara behind the counter",
    story:
      "After finishing school, Clara Basgall went to work alongside her father Joseph in the grocery. There was another Clara in the family, too. Joseph’s sister Clara married a Hays builder named Anton Jacobs.",
  },
  {
    chapter: "Room for eleven",
    story:
      "Try setting a breakfast table for Joseph and Anna Basgall and all their children. You’d need eleven places. The couple married in Hays in 1895 and raised nine children, from Albert to little Anna.",
  },
  {
    chapter: "Two brothers in uniform",
    story:
      "Albert and Joseph Basgall both went to college in Hays. When a Kansas historian caught up with the grocer’s family for a book published in 1919, both sons were serving in the U.S. Army.",
  },
  {
    chapter: "What’s a drayman?",
    story:
      "The 1919 family sketch lists George Basgall as a drayman, someone who hauled goods by wagon. His brother John handled a different sort of cargo as cashier at the Citizens State Bank of Hays.",
  },
  {
    chapter: "Both sides of the school desk",
    story:
      "Young Joseph B. Basgall attended both public and parochial schools in Hays. Years later, after a stretch on the city council, the grocer had a seat on the Hays school board.",
  },
  {
    chapter: "A three-line shopping list",
    source: journal,
    story:
      "In September 1926, J. B. Basgall took out an ad in The H.C.C. Journal. The whole pitch fit into three lines beneath his name. Groceries, meats and fruit. What would you have picked up for breakfast?",
  },
  {
    chapter: "Just two digits",
    source: marian,
    story:
      "Here’s a number you could remember all the way home from school. In October 1949, readers of The Marian could reach Basgall’s Grocery in Hays by asking for 25.",
  },
].map((item) => ({ source: basgall, ...item, edition: "Basgall edition" }));
const stories = [
  ...rooms.map((room) => ({ ...room, source: home })),
  {
    source: register,
    chapter: "Keeping time in Hays",
    story:
      "Hays lore tells of an “Apostle” clock carved and inlaid by Justus Bissing Jr. He had a hand in the town’s first electric light plant, too.",
  },
  {
    source: register,
    chapter: "Music in the workshop",
    story:
      "For a time, the carpenter who built this house made a musical instrument called the dulcette. The inventor was his younger brother, Petrovitch.",
  },
  {
    source: bissing,
    chapter: "From Catherine to Catherine",
    story:
      "The Bissings came to Ellis County from Catherine, Russia. Settlers from that region carried the name to Catherine, Kansas, just outside Hays.",
  },
  {
    source: bissing,
    chapter: "A shop on Main Street",
    story:
      "Justus’s brother Alex worked in a store from the age of fourteen. In 1900 he bought a small stock of goods and went on to run a store on North Main Street and serve as mayor of Hays.",
  },
  ...edition,
];
function Flourish() {
  return (
    <svg
      className="flourish"
      aria-hidden="true"
      viewBox="0 0 220 30"
      fill="none"
      stroke="currentColor"
    >
      {[1, -1].map((k) => (
        <g key={k} transform={"translate(110 15) scale(" + k + " 1)"}>
          <path d="M7 0C28 -26 51 14 64 -2C70 -11 54 -9 60 -3M11 0C36 23 53 -7 38 -4C31 -2 40 6 43 0M51 0Q68 6 102 0M9 0Q26 -9 27 1T18 2" />
          <path
            fill="currentColor"
            d="M0 -10Q2 -4 6 0Q2 4 0 10M69 0l9 -2 29 2 -29 2Z"
          />
        </g>
      ))}
    </svg>
  );
}
function Stories({ first }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(first);
  return (
    <>
      <button
        className="story-link"
        onClick={() => {
          setIndex(first);
          dialog.current.showModal();
        }}
      >
        <svg
          width="21"
          height="20"
          viewBox="0 0 24 22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M12 5Q8 2 2 3V18Q7 17 12 20Q17 17 22 18V3Q16 2 12 5V20" />
        </svg>
        House stories
      </button>
      <dialog ref={dialog} aria-labelledby="storyTitle">
        <button
          className="close"
          aria-label="Close stories"
          onClick={() => dialog.current.close()}
        >
          ×
        </button>
        <p className="caps">
          {stories[index].edition || "The house archive"} · {index + 1} of{" "}
          {stories.length}
        </p>
        <Flourish />
        <section aria-live="polite">
          <h2 id="storyTitle">{stories[index].chapter}</h2>
          <p>{stories[index].story}</p>
        </section>
        <div className="actions">
          <button
            className="link"
            onClick={() =>
              setIndex((index + stories.length - 1) % stories.length)
            }
          >
            ← Previous
          </button>
          <button
            className="link"
            onClick={() => setIndex((index + 1) % stories.length)}
          >
            Next story →
          </button>
        </div>
        <a
          className="source"
          href={stories[index].source.url}
          target="_blank"
          rel="noreferrer"
        >
          {stories[index].source.label} ↗
        </a>
      </dialog>
    </>
  );
}
function Cover({ room, compact }) {
  const story = room || {
    chapter: "A home on West 13th",
    story:
      "In 1909, carpenter Justus Bissing Jr. built the house where you’re staying. Tomorrow morning, we’ll set a place for you in the dining room.",
  };
  return (
    <header className={"cover" + (compact ? " compact" : "")}>
      <p className="caps">
        Hays, Kansas <span>✦</span> 1909
      </p>
      <h1>
        Breakfast <em>at Bissing House</em>
      </h1>
      <img
        width="1024"
        height="683"
        className="watercolor"
        src="/heritage/house.webp"
        alt="Watercolor of Bissing House and its wraparound porch"
      />
      <Flourish />
      <div className="anecdote">
        <h2>{story.chapter}</h2>
        <p>{story.story}</p>
      </div>
      <Stories first={room ? room.id - 1 : 3} />
    </header>
  );
}
const shortTime = (t) => t.replace(/^0/, "");
const dateLabel = (d) =>
  new Date(d + "T12:00:00Z").toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
function Options({ title, list, value, change, multiple = false }) {
  return (
    <fieldset>
      <legend>
        {title}
        {multiple && <small>Optional</small>}
      </legend>
      <div className="choices">
        {list.map((v) => (
          <button
            key={v}
            aria-pressed={multiple ? value.includes(v) : value === v}
            onClick={() => change(v)}
          >
            {v}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
const suggestions = {
  Bissing: {
    name: "The Carpenter’s Plate",
    description: "Scrambled eggs, bacon, whole wheat toast and coffee",
    plate: {
      plateType: "Egg",
      sides: ["Bacon", "Whole Wheat Toast"],
      beverages: ["Coffee"],
    },
  },
  Basgall: {
    name: "The Basgall Stack",
    description: "Banana pancakes, bacon and orange juice",
    plate: {
      plateType: "Griddle",
      griddleType: "Pancakes",
      griddleToppings: ["Banana"],
      sides: ["Bacon"],
      beverages: ["Orange Juice"],
    },
  },
  TeaRose: {
    name: "Tea Rose Crêpes",
    description: "Crêpes with strawberries and black tea",
    plate: {
      plateType: "Griddle",
      griddleToppings: ["Strawberries"],
      beverages: ["Black Tea"],
    },
  },
};
function Plate({ p, update, copy, room }) {
  const suggestion = suggestions[room.slug];
  function chooseSuggestion() {
    update({
      ...createEmptyPlate(p.plateNumber),
      ...suggestion.plate,
      notes: p.notes,
    });
  }
  const toggle = (key, v) => {
    const values = p[key].filter(
      (x) => !(x !== v && v.endsWith(" Toast") && x.endsWith(" Toast")),
    );
    update({
      [key]: values.includes(v)
        ? values.filter((x) => x !== v)
        : [...values, v],
    });
  };
  return (
    <>
      {copy && (
        <button className="link" onClick={copy}>
          Copy guest 1’s choices (except notes)
        </button>
      )}
      {!copy && (
        <details className="suggestion">
          <summary>House suggestion · {suggestion.name}</summary>
          <p>{suggestion.description}.</p>
          <button
            className="link"
            onClick={(e) => {
              chooseSuggestion();
              e.currentTarget.closest("details").open = false;
            }}
          >
            Use these choices for my plate
          </button>
          <p>Replaces food and drinks. You can change each choice below.</p>
        </details>
      )}
      <fieldset>
        <legend>Choose a main</legend>
        <div className="mains">
          {["Eggs", "Crepes", "Pancakes", "French Toast"].map((dish, i) => (
            <button
              key={dish}
              aria-pressed={
                i === 0
                  ? p.plateType === "Egg"
                  : p.plateType === "Griddle" && p.griddleType === dish
              }
              onClick={() =>
                update(
                  i === 0
                    ? { plateType: "Egg" }
                    : { plateType: "Griddle", griddleType: dish },
                )
              }
            >
              <span aria-hidden="true" className={"dish d" + i} />
              {dish === "Crepes" ? "Crêpes" : dish}
            </button>
          ))}
        </div>
      </fieldset>
      {p.plateType === "Egg" && (
        <Options
          title="How would you like your eggs?"
          list={eggStyles}
          value={p.eggStyle}
          change={(eggStyle) => update({ eggStyle })}
        />
      )}
      {p.plateType === "Griddle" && (
        <Options
          title="Toppings"
          list={[...griddleToppings, "Hazelnut Spread"]}
          multiple
          value={[...p.griddleToppings, p.griddleFlavor]}
          change={(v) =>
            v === "Hazelnut Spread"
              ? update({
                  griddleFlavor:
                    p.griddleFlavor === v ? "No Hazelnut Spread" : v,
                })
              : toggle("griddleToppings", v)
          }
        />
      )}
      <Options
        title="Sides"
        multiple
        list={sideOptions}
        value={p.sides}
        change={(v) => toggle("sides", v)}
      />
      <Options
        title="Drinks"
        multiple
        list={bevOptions}
        value={p.beverages}
        change={(v) => toggle("beverages", v)}
      />
      <label>
        Dietary notes or requests <small>Optional</small>
        <textarea
          rows="2"
          placeholder="Anything we should know?"
          value={p.notes}
          onChange={(e) => update({ notes: e.target.value })}
        />
      </label>
    </>
  );
}
function Forecast({ date }) {
  const [forecast, set] = useState("Checking the forecast…");
  useEffect(() => {
    if (import.meta.env.DEV) {
      set("Forecast disabled in preview");
      return;
    }
    let active = true;
    // NWS point 38.873,-99.329 (downtown Hays). Match the service day, even across DST.
    fetch("https://api.weather.gov/gridpoints/DDC/102,88/forecast", {
      signal: AbortSignal.timeout(9000),
    })
      .then((r) => r.json())
      .then((data) => {
        const day = data.properties.periods.find(
          (p) => p.isDaytime && p.startTime.startsWith(date),
        );
        if (!day) throw Error("No daytime forecast");
        if (active)
          set(
            day.shortForecast +
              " · High " +
              day.temperature +
              "°" +
              day.temperatureUnit,
          );
      })
      .catch(() => {
        if (active) set("Forecast unavailable");
      });
    return () => {
      active = false;
    };
  }, [date]);
  return (
    <aside className="forecast">
      <strong>Tomorrow in Hays</strong>
      <p>{forecast}</p>
      <a
        href="https://forecast.weather.gov/MapClick.php?lat=38.873&lon=-99.329"
        target="_blank"
        rel="noreferrer"
      >
        National Weather Service ↗
      </a>{" "}
      ·{" "}
      <a href="https://www.visithays.com/" target="_blank" rel="noreferrer">
        Explore Hays ↗
      </a>
    </aside>
  );
}
const continentalInfo =
  "Help yourself in the dining room before 8 AM. Chilled items are in the dining room fridge.";
export default function GuestOrderingApp() {
  const service = useService();
  const room = currentRoom(new URL(location.href));
  return (
    <div className="heritage">
      <div className="book">
        {!room ? (
          <>
            <Cover />
            <main className="room-help">
              <p className="caps">Welcome to our table</p>
              <h2>Scan your room’s QR code</h2>
              <p>
                Use the breakfast code in your suite so the kitchen receives
                your order under the right room. If the code won’t open, please
                ask your hosts for help.
              </p>
              <p className="hours">
                Order from 3 to 11 PM, Hays time, for the following morning.
              </p>
            </main>
          </>
        ) : (
          <Order
            key={room.id + "-" + service.date}
            room={room}
            service={service}
          />
        )}
      </div>
      <footer>
        117 West 13th Street <span>✦</span> Hays, Kansas
      </footer>
    </div>
  );
}
function Order({ room, service }) {
  const { ordering, date, orderingUnavailable, refresh, close } = service;
  const [stage, setStage] = useState("table");
  const [plates, setPlates] = useState(() => [
    createEmptyPlate(1),
    createEmptyPlate(2),
  ]);
  const [count, setCount] = useState(1);
  const [time, setTime] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [existing, setExisting] = useState(false);
  const [lookup, setLookup] = useState("loading");
  const [retry, setRetry] = useState(0);
  const heading = useRef(null);
  const firstOpen = useRef(false);
  const key =
    (import.meta.env.DEV ? "preview-" : "") +
    "bissing-order-" +
    room.id +
    "-" +
    date;
  const continental = time === "Continental";
  const confirmed = stage === "done";
  const open = ordering?.open;
  const ready = lookup === "ready";
  const index = stage === "second" ? 1 : 0;
  const step = stage === "table" ? 0 : stage === "review" ? 2 : 1;
  const active = plates.slice(0, count);
  function go(next) {
    setStage(next);
    setError("");
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    });
  }
  useEffect(() => {
    if (!date || !open || ready) return;
    let id;
    try {
      id = localStorage.getItem(key);
    } catch {
      /* Private browsing may block storage. */
    }
    if (!id) {
      setLookup("ready");
      return;
    }
    let live = true;
    fetch(
      API +
        "/orders/current?room_id=" +
        room.id +
        "&service_date=" +
        date +
        "&order_id=" +
        encodeURIComponent(id),
      { cache: "no-store", signal: AbortSignal.timeout(8000) },
    )
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then(({ order }) => {
        if (!live) return;
        if (order) {
          const restored = readOrder(order);
          setExisting(true);
          setCount(restored.count);
          setPlates(restored.plates);
          setTime(restored.time);
          setStage("done");
        }
        setLookup("ready");
      })
      .catch(() => {
        if (live) setLookup("failed");
      });
    return () => {
      live = false;
    };
  }, [date, key, room.id, open, ready, retry]);
  useEffect(() => {
    if (open) firstOpen.current = true;
    else if (firstOpen.current && !confirmed) window.scrollTo(0, 0);
  }, [open, confirmed]);
  function update(changes) {
    setError("");
    setPlates((prev) =>
      prev.map((p, i) => (i === index ? { ...p, ...changes } : p)),
    );
  }
  async function submit() {
    if (
      busy ||
      !open ||
      !ready ||
      stage !== "review" ||
      !time ||
      (!continental && active.some((p) => !p.plateType))
    )
      return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch(API + "/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(makeOrder(room, date, time, active)),
        signal: AbortSignal.timeout(25000),
      });
      const result = await res.json();
      if (result.code === "ORDERING_CLOSED") {
        close(result.ordering);
        window.scrollTo(0, 0);
        return;
      }
      if (!res.ok || !result.success) throw Error();
      try {
        if (result.order_id) localStorage.setItem(key, result.order_id);
      } catch {
        /* A confirmed order remains valid without storage. */
      }
      setExisting(true);
      go("done");
    } catch {
      setError(
        "We couldn’t confirm your order. Your choices are still here. Check your connection and try again, or speak with your hosts.",
      );
    } finally {
      setBusy(false);
    }
  }
  const title = confirmed
    ? "Breakfast confirmed"
    : !open
      ? ordering
        ? "Ordering is closed"
        : orderingUnavailable
          ? "Menu temporarily unavailable"
          : "Checking menu hours…"
      : !ready
        ? lookup === "failed"
          ? "Couldn’t load your order"
          : "Checking your order…"
        : step === 0
          ? "Your table"
          : step === 1
            ? count === 1
              ? "Your breakfast"
              : "Guest " + (index + 1) + "’s breakfast"
            : "Review your order";
  return (
    <>
      <Cover room={room} compact={stage !== "table"} />
      <main>
        <div className="roomline">
          <span className="caps">{room.name} Suite</span>
        </div>
        {open && ready && !confirmed && (
          <ol aria-label="Ordering progress">
            {["Table", "Menu", "Review"].map((s, i) => (
              <li
                key={s}
                aria-current={step === i ? "step" : undefined}
                className={step >= i ? "past" : ""}
              >
                <span>{step > i ? "✓" : i + 1}</span> {s}
              </li>
            ))}
          </ol>
        )}
        <h2 tabIndex="-1" ref={heading}>
          {title}
        </h2>
        {(open || confirmed) && date && (
          <p className="date">
            {dateLabel(date)}
            {step !== 0 && time && " · " + shortTime(time)}
          </p>
        )}
        {!open && !confirmed ? (
          <div role="status">
            <p>
              {ordering
                ? ORDERING_CLOSED_MESSAGE
                : orderingUnavailable
                  ? "We can’t check kitchen hours right now. We’ll keep trying automatically."
                  : ""}
            </p>
            {orderingUnavailable && (
              <button className="primary" onClick={refresh}>
                Try again
              </button>
            )}
          </div>
        ) : !ready ? (
          <>
            {lookup === "failed" && (
              <>
                <p>
                  We found a previous order on this device. Please retry before
                  making changes.
                </p>
                <button
                  className="primary"
                  onClick={() => {
                    setLookup("loading");
                    setRetry((n) => n + 1);
                  }}
                >
                  Retry lookup
                </button>
              </>
            )}
          </>
        ) : stage === "table" ? (
          <>
            <Options
              title="How many guests?"
              list={["1 guest", "2 guests"]}
              value={count === 1 ? "1 guest" : "2 guests"}
              change={(v) => setCount(parseInt(v, 10))}
            />
            <fieldset>
              <legend>
                Serving time <small>AM · Hays time</small>
              </legend>
              <div className="times">
                {TIME_SLOTS.slice(0, -1).map((t) => (
                  <button
                    key={t}
                    aria-pressed={time === t}
                    onClick={() => {
                      setTime(t);
                      setError("");
                    }}
                  >
                    {shortTime(t).replace(" AM", "")}
                  </button>
                ))}
              </div>
              <button
                className="early"
                aria-pressed={continental}
                onClick={() => {
                  setTime("Continental");
                  setError("");
                }}
              >
                Continental · Before 8 AM
              </button>
            </fieldset>
            {continental ? (
              <p>{continentalInfo} One request covers your suite.</p>
            ) : (
              <p className="hint">
                Cooked to order in the morning. Join us in the dining room or
                enjoy the porch, weather permitting.
              </p>
            )}
            {error && <p role="alert">{error}</p>}
            <button
              className="primary"
              onClick={() =>
                time
                  ? go(continental ? "review" : "first")
                  : setError("Choose a serving time or continental breakfast.")
              }
            >
              {continental ? "Review breakfast" : "Choose breakfast"} →
            </button>
            <p className="lore">
              Hays lore tells of an “Apostle” clock carved by Justus Bissing
              Jr., the carpenter who built this house.
            </p>
          </>
        ) : step === 1 && !confirmed ? (
          <>
            <Plate
              key={index}
              room={room}
              p={plates[index]}
              update={update}
              copy={
                index === 1
                  ? () =>
                      update({
                        ...plates[0],
                        plateNumber: 2,
                        notes: plates[1].notes,
                      })
                  : null
              }
            />
            {error && <p role="alert">{error}</p>}
            <div className="actions">
              <button
                className="link"
                onClick={() => go(index ? "first" : "table")}
              >
                ← Back
              </button>
              <button
                className="primary"
                onClick={() => {
                  if (!plates[index].plateType) {
                    setError(
                      "Please choose a main for guest " + (index + 1) + ".",
                    );
                    return;
                  }
                  go(index + 1 < count ? "second" : "review");
                }}
              >
                {index + 1 < count ? "Guest 2" : "Review breakfast"} →
              </button>
            </div>
          </>
        ) : (
          <>
            {confirmed && (
              <p role="status">
                Your order is with the kitchen.{" "}
                {continental ? "" : "We’ll see you in the dining room!"}
              </p>
            )}
            {continental ? (
              <p>{continentalInfo}</p>
            ) : (
              active.map((p, i) => (
                <section className="ticket" key={i}>
                  <div className="roomline">
                    <h3>Guest {i + 1}</h3>
                    {!confirmed && (
                      <button
                        className="link"
                        disabled={busy}
                        onClick={() => go(i ? "second" : "first")}
                      >
                        Edit guest {i + 1}
                      </button>
                    )}
                  </div>
                  <strong>
                    {p.plateType === "Egg"
                      ? "Eggs · " + p.eggStyle
                      : formatGriddleMain(p)}
                  </strong>
                  <p>{p.sides.join(", ") || "No sides"}</p>
                  <p>{p.beverages.join(", ") || "No drinks"}</p>
                  {p.notes.trim() && (
                    <p className="note">Request · {p.notes.trim()}</p>
                  )}
                </section>
              ))
            )}
            {confirmed ? (
              <>
                {open && (
                  <button className="primary" onClick={() => go("table")}>
                    Edit my breakfast
                  </button>
                )}
                <Forecast date={date} />
              </>
            ) : (
              <>
                <button
                  className="link"
                  disabled={busy}
                  onClick={() => go("table")}
                >
                  ← Change time or guests
                </button>
                <p className="hint">
                  Sending this order replaces any earlier breakfast order for
                  the {room.name} Suite on {dateLabel(date)}.
                </p>
                {error && <p role="alert">{error}</p>}
                <button className="primary" disabled={busy} onClick={submit}>
                  {busy
                    ? "Sending…"
                    : existing
                      ? "Update breakfast order"
                      : "Send to kitchen"}
                </button>
              </>
            )}
          </>
        )}
      </main>
    </>
  );
}
