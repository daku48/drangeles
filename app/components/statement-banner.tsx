"use client";

import { useState } from "react";

const copies = Array.from({ length: 5 }, (_, index) => index);

export default function StatementBanner() {
  const [paused, setPaused] = useState(false);

  return (
    <div className={`statement-band${paused ? " is-paused" : ""}`}>
      <p className="sr-only">
        Design, build, refine. A process I use to learn.
      </p>
      <div className="statement-band-inner page-wrap">
        <div className="statement-band-track" aria-hidden="true">
          {copies.map((copy) => (
            <div className="statement-band-group" key={copy}>
              <span>Design</span>
              <span>/</span>
              <span>Build</span>
              <span>/</span>
              <span>Refine</span>
            </div>
          ))}
        </div>
        <div className="statement-band-controls">
          <span className="statement-band-note" aria-hidden="true">
            A process I use to learn
          </span>
          <button
            className="statement-band-toggle"
            type="button"
            aria-label={
              paused ? "Resume banner movement" : "Pause banner movement"
            }
            aria-pressed={paused}
            onClick={() => setPaused((current) => !current)}
          >
            {paused ? "Play" : "Pause"}
          </button>
        </div>
      </div>
    </div>
  );
}
