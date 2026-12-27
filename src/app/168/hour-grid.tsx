"use client";

import { useRef, useState } from "react";
import { countHours, DAYS, KINDS, moveHour, nextKind, sampleWeek, type Kind } from "@/lib/week";
import styles from "./hour-grid.module.css";

/** Matches the breakpoint in hour-grid.module.css. */
const NARROW = "(max-width: 759px)";

const position = (day: number, hour: number) =>
  ({ "--d": day, "--h": hour }) as React.CSSProperties;

export function HourGrid() {
  const [week, setWeek] = useState<Kind[]>(sampleWeek);
  const [highlight, setHighlight] = useState<Kind | null>(null);
  const [current, setCurrent] = useState(0);
  const cells = useRef<(HTMLButtonElement | null)[]>([]);
  const totals = countHours(week);

  function onKeyDown(event: React.KeyboardEvent, index: number) {
    const next = moveHour(index, event.key, window.matchMedia(NARROW).matches);
    if (next === null) return;
    event.preventDefault();
    cells.current[next]?.focus();
  }

  return (
    <>
      <div className={styles.field} role="group" aria-label="A sample week, 168 hours">
        {[0, 6, 12, 18].map((hour) => (
          <span key={hour} className={`meta ${styles.hour}`} style={position(0, hour)} aria-hidden>
            {String(hour).padStart(2, "0")}
          </span>
        ))}
        {DAYS.map((name, day) => (
          <span key={name} className={`meta ${styles.day}`} style={position(day, 0)} aria-hidden>
            {name}
          </span>
        ))}
        {week.map((kind, i) => {
          const day = Math.floor(i / 24);
          const hour = i % 24;
          return (
            <button
              key={i}
              ref={(el) => {
                cells.current[i] = el;
              }}
              type="button"
              tabIndex={i === current ? 0 : -1}
              className={`${styles.cell} ${styles[kind]}`}
              style={position(day, hour)}
              data-dim={highlight !== null && highlight !== kind ? "" : undefined}
              aria-label={`${DAYS[day]} ${String(hour).padStart(2, "0")}:00, ${kind}`}
              onFocus={() => setCurrent(i)}
              onKeyDown={(event) => onKeyDown(event, i)}
              onClick={() => setWeek((w) => w.map((k, j) => (j === i ? nextKind(k) : k)))}
            />
          );
        })}
      </div>
      <div className={styles.totals} role="group" aria-label="Hours by kind">
        {KINDS.map((kind) => (
          <button
            key={kind}
            type="button"
            className={styles.total}
            aria-pressed={highlight === kind}
            onClick={() => setHighlight((h) => (h === kind ? null : kind))}
          >
            <b>{totals[kind]}</b>
            <span>
              <i className={styles[kind]} aria-hidden />
              {kind}
            </span>
          </button>
        ))}
      </div>
    </>
  );
}
