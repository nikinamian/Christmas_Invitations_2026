"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CookieArt, GameArt, SquishyArt } from "@/components/party/cookie-art";
import { FestiveBackground } from "@/components/party/festive-background";
import {
  addLocalGuest,
  readLocalGuests,
  type Guest,
} from "@/lib/guest-store";
import { PARTY, SANTA_LETTER } from "@/lib/party";

type Stage = "flying" | "sealed" | "opening" | "letter" | "party";
type Panel = "none" | "list" | "kitchen" | "map";

const TOPPINGS = [
  { id: "sprinkles", label: "Sprinkles", color: "#e85d75" },
  { id: "chips", label: "Choco chips", color: "#5b3418" },
  { id: "holly", label: "Holly", color: "#2f7d4a" },
  { id: "sugar", label: "Sugar stars", color: "#f2c14e" },
];

function useCountdown() {
  const target = useMemo(() => new Date(PARTY.startsAt).getTime(), []);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1000);
  return { days, hours, minutes, seconds, started: diff === 0 };
}

export function PartyGame() {
  const [stage, setStage] = useState<Stage>("flying");
  const [panel, setPanel] = useState<Panel>("none");
  const [guests, setGuests] = useState<Guest[]>([]);
  const [name, setName] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [justAdded, setJustAdded] = useState<string | null>(null);
  const [toppings, setToppings] = useState<string[]>([]);
  const countdown = useCountdown();

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = window.setTimeout(() => setStage("sealed"), reduceMotion ? 0 : 3800);
    return () => window.clearTimeout(id);
  }, []);

  function openLetter() {
    if (stage !== "sealed") return;
    setStage("opening");
    window.setTimeout(() => setStage("letter"), 900);
  }

  function checkIn(event: FormEvent) {
    event.preventDefault();
    const result = addLocalGuest(name);
    setGuests(result.guests);
    if (result.error) {
      setFormError(result.error);
      return;
    }
    setFormError(null);
    setJustAdded(name.trim());
    setName("");
  }

  return (
    <main className="party-root">
      <FestiveBackground />

      {(stage === "flying" || stage === "sealed" || stage === "opening") && (
        <section className="letter-stage">
          <button
            type="button"
            className={`envelope ${stage}`}
            onClick={openLetter}
            aria-label="Open Santa's letter"
          >
            <span className="envelope-back" />
            <span className="envelope-letter-peek">You are invited</span>
            <span className="envelope-flap" />
            <span className="envelope-front" />
            <span className="wax-seal">SC</span>
          </button>
          <p className="letter-hint">
            {stage === "flying"
              ? "A letter is flying in from the North Pole..."
              : "Tap the wax seal to open Santa's letter"}
          </p>
        </section>
      )}

      {stage === "letter" && (
        <section className="paper-stage">
          <article className="santa-paper">
            <span className="letter-snow" aria-hidden="true">
              <i>❄</i>
              <i>❅</i>
              <i>❄</i>
              <i>❆</i>
              <i>❄</i>
              <i>❅</i>
              <i>❄</i>
              <i>❆</i>
              <i>❄</i>
              <i>❅</i>
            </span>
            <p className="paper-kicker">From the desk of Santa Claus</p>
            <pre className="santa-hand">{SANTA_LETTER}</pre>
            <Button
              className="party-btn"
              onClick={() => setStage("party")}
            >
              Open the invitation
            </Button>
          </article>
        </section>
      )}

      {stage === "party" && (
        <section className="invite-stage">
          <header className="invite-card">
            <p className="invite-kicker">By invitation of Santa Claus</p>
            <h1>{PARTY.title}</h1>
            <p className="invite-sub">
              Your company is requested this Christmas evening. Come warmly
              dressed, and come ready to stay awhile.
            </p>
            <div className="invite-meta">
              <div>
                <span>When</span>
                <strong>
                  {PARTY.dateLabel}
                  <br />
                  {PARTY.timeLabel}
                </strong>
              </div>
              <div>
                <span>Where</span>
                <strong>
                  {PARTY.addressLine1}
                  <br />
                  {PARTY.addressLine2}
                </strong>
              </div>
            </div>
            <p className="countdown">
              {countdown.started
                ? "The party has begun. Come in from the cold."
                : `Until the party: ${countdown.days}d ${countdown.hours}h ${countdown.minutes}m ${countdown.seconds}s`}
            </p>
            <div className="invite-actions">
              <Button
                className="party-btn"
                onClick={() => {
                  setGuests(readLocalGuests());
                  setPanel("list");
                }}
              >
                Sign the Nice List
              </Button>
              <Button
                variant="secondary"
                className="party-btn ghosty"
                onClick={() => setPanel("kitchen")}
              >
                Cookie kitchen
              </Button>
              <Button
                variant="secondary"
                className="party-btn ghosty"
                onClick={() => setPanel("map")}
              >
                Find the house
              </Button>
            </div>
          </header>

          <aside className="quest-board">
            <div className="quest">
              <SquishyArt className="quest-icon" />
              <div>
                <strong>White elephant</strong>
                <p>Bring one wrapped squishy to trade.</p>
              </div>
            </div>
            <div className="quest">
              <CookieArt className="quest-icon" icing="#ffe6a8" />
              <div>
                <strong>Decorating cookies</strong>
                <p>Icing, sprinkles, and a steady hand.</p>
              </div>
            </div>
            <div className="quest">
              <GameArt className="quest-icon" />
              <div>
                <strong>Game night</strong>
                <p>A few games on the side, after the cookies.</p>
              </div>
            </div>
            <button
              type="button"
              className="replay"
              onClick={() => {
                setPanel("none");
                setStage("flying");
                window.setTimeout(() => setStage("sealed"), 3800);
              }}
            >
              Replay Santa&apos;s letter
            </button>
          </aside>
        </section>
      )}

      {panel !== "none" && (
        <div className="panel-scrim" onClick={() => setPanel("none")}>
          <div
            className="game-panel"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            {panel === "list" && (
              <>
                <h2>Santa&apos;s Nice List</h2>
                <p>Write your name if you are coming. Your name goes on Santa&apos;s Nice List.</p>
                <form className="checkin-form" onSubmit={checkIn}>
                  <Input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your name"
                    aria-label="Your name"
                    className="name-input"
                  />
                  <Button type="submit" className="party-btn">
                    I am coming
                  </Button>
                </form>
                {formError && <p className="form-error">{formError}</p>}
                {justAdded && (
                  <p className="stamp-note">{justAdded} is on the Nice List.</p>
                )}
                {guests.length === 0 ? (
                  <p className="empty-list">The list is waiting for the first name.</p>
                ) : (
                  <ol className="nice-list">
                    {guests.map((guest) => (
                      <li key={guest.id}>
                        <span className="nice-stamp">NICE</span>
                        {guest.name}
                      </li>
                    ))}
                  </ol>
                )}
              </>
            )}

            {panel === "kitchen" && (
              <>
                <h2>Cookie kitchen</h2>
                <p>Tap toppings to decorate a cookie before the party.</p>
                <div className="kitchen-cookie">
                  <CookieArt icing="#f6d7a8" />
                  {toppings.includes("sprinkles") && <span className="topping sprinkles" />}
                  {toppings.includes("chips") && <span className="topping chips" />}
                  {toppings.includes("holly") && <span className="topping holly">❄</span>}
                  {toppings.includes("sugar") && <span className="topping sugar">★ ★ ★</span>}
                </div>
                <div className="topping-row">
                  {TOPPINGS.map((topping) => (
                    <button
                      key={topping.id}
                      type="button"
                      className={toppings.includes(topping.id) ? "topping-btn on" : "topping-btn"}
                      onClick={() =>
                        setToppings((current) =>
                          current.includes(topping.id)
                            ? current.filter((id) => id !== topping.id)
                            : [...current, topping.id],
                        )
                      }
                    >
                      <i style={{ background: topping.color }} />
                      {topping.label}
                    </button>
                  ))}
                </div>
              </>
            )}

            {panel === "map" && (
              <>
                <h2>The house on Summer Holly</h2>
                <p>
                  {PARTY.addressLine1}
                  <br />
                  {PARTY.addressLine2}
                </p>
                <p>
                  {PARTY.dateLabel} at {PARTY.timeLabel}.
                </p>
                <a className="party-link" href={PARTY.mapsUrl} target="_blank" rel="noreferrer">
                  Open in Maps
                </a>
              </>
            )}

            <Button
              variant="secondary"
              className="party-btn ghosty close-panel"
              onClick={() => setPanel("none")}
            >
              Back to the party
            </Button>
          </div>
        </div>
      )}
    </main>
  );
}
