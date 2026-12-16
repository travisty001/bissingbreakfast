import React from "react";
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
function HousePrint() {
  const viewer = React.useRef(null);
  const photo = (
    <span className="print-window">
      <img
        src="/heritage/west-13th.jpg"
        width="1536"
        height="1536"
        alt="Bissing House from across the street, with trees framing the porch and front steps"
      />
    </span>
  );
  return (
    <>
      <button
        className="house-print"
        aria-label="Enlarge historic photograph of Bissing House"
        aria-haspopup="dialog"
        onClick={() => viewer.current.showModal()}
      >
        {photo}
        <span className="enlarge" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="10" cy="10" r="7" />
            <path d="M15 15l7 7M6 10h8M10 6v8" />
          </svg>
        </span>
      </button>
      <dialog
        className="print-dialog"
        ref={viewer}
        aria-label="Bissing House photograph"
        onClick={(e) => {
          if (e.target === e.currentTarget) viewer.current.close();
        }}
      >
        {photo}
        <div>
          <span>117 West 13th · Hays, Kansas</span>
          <button className="link" onClick={() => viewer.current.close()}>
            Close ×
          </button>
        </div>
      </dialog>
    </>
  );
}
export function Cover({ guide = false, compact = false, onGuide }) {
  return (
    <header className={"cover mast" + (compact ? " compact" : "")}>
      <p className="caps">
        Hays, Kansas <span>✦</span> 117 West 13th
      </p>
      <h1 tabIndex="-1">
        {guide ? "Welcome" : "Breakfast"}
        <em>{guide ? "to" : "at"} Bissing House</em>
      </h1>
      <HousePrint />
      <Flourish />
      {guide ? (
        <p className="salutation">
          We’re glad you’re here. If you need anything during your stay, give us
          a call.
        </p>
      ) : (
        <button className="story-link" onClick={onGuide}>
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
          Welcome guide
        </button>
      )}
    </header>
  );
}
