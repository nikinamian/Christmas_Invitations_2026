"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  BtcArt,
  CookieArt,
  EggnogArt,
  GameArt,
  SquishyArt,
} from "@/components/party/cookie-art";
import { HollyCorner, SnowflakeMark } from "@/components/party/vintage-bits";
import { FestiveBackground } from "@/components/party/festive-background";
import {
  addSharedGuest,
  loadSharedGuests,
  refreshSharedGuests,
  type Guest,
} from "@/lib/guest-store";
import { PARTY, SANTA_LETTER } from "@/lib/party";

type Stage = "flying" | "sealed" | "opening" | "letter" | "party";
type Panel = "none" | "list" | "kitchen" | "map" | "gift" | "eggnog" | "games" | "btc";
type QuestId = "gift" | "cookie" | "eggnog" | "games" | "list" | "btc";
type BtcGuess = "up" | "down";

const TOPPINGS = [
  { id: "sprinkles", label: "Sprinkles", color: "#e85d75" },
  { id: "chips", label: "Choco chips", color: "#5b3418" },
  { id: "holly", label: "Holly", color: "#2f7d4a" },
  { id: "sugar", label: "Sugar stars", color: "#f2c14e" },
];

const GAME_CARDS = [
  "Trade seats with the person who laughs first.",
  "Decorate a cookie using only your non-dominant hand.",
  "Give your squishy a dramatic introduction.",
  "Start a toast with the worst Christmas pun you know.",
  "Everyone must speak in a whisper until the next card.",
];

const ORNAMENTS = [
  { id: "star", label: "gold star", top: "18%", left: "8%" },
  { id: "cane", label: "candy cane", top: "28%", left: "88%" },
  { id: "bell", label: "jingle bell", top: "72%", left: "10%" },
  { id: "holly", label: "holly sprig", top: "78%", left: "86%" },
  { id: "gift", label: "tiny gift", top: "46%", left: "6%" },
];

const QUEST_KEY = "christmas-evening-quests";

function readQuests(): QuestId[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(QUEST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as QuestId[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeQuests(quests: QuestId[]) {
  window.localStorage.setItem(QUEST_KEY, JSON.stringify(quests));
}

function btcMatched(guess: BtcGuess, flip: BtcGuess) {
  return guess === flip;
}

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
  const [listError, setListError] = useState<string | null>(null);
  const [listLoading, setListLoading] = useState(false);
  const [savingName, setSavingName] = useState(false);
  const [justAdded, setJustAdded] = useState<string | null>(null);
  const [toppings, setToppings] = useState<string[]>([]);
  const [quests, setQuests] = useState<QuestId[]>([]);
  const [unwraps, setUnwraps] = useState(0);
  const [eggnog, setEggnog] = useState(0);
  const [card, setCard] = useState<string | null>(null);
  const [btcGuess, setBtcGuess] = useState<BtcGuess | null>(null);
  const [btcFlip, setBtcFlip] = useState<BtcGuess | null>(null);
  const [found, setFound] = useState<string[]>([]);
  const countdown = useCountdown();

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = window.setTimeout(() => setStage("sealed"), reduceMotion ? 0 : 3800);
    return () => window.clearTimeout(id);
  }, []);

  function completeQuest(id: QuestId) {
    setQuests((current) => {
      if (current.includes(id)) return current;
      const next = [...current, id];
      writeQuests(next);
      return next;
    });
  }

  function openLetter() {
    if (stage !== "sealed") return;
    setStage("opening");
    window.setTimeout(() => setStage("letter"), 900);
  }

  async function checkIn(event: FormEvent) {
    event.preventDefault();
    if (savingName) return;
    setSavingName(true);
    const result = await addSharedGuest(name);
    setGuests(result.guests);
    setSavingName(false);
    if (result.error) {
      setFormError(result.error);
      setListError(null);
      return;
    }
    setFormError(null);
    setListError(null);
    setJustAdded(name.trim());
    setName("");
    completeQuest("list");
  }

  useEffect(() => {
    if (panel !== "list") return;
    let cancelled = false;

    async function pullList(uploadLocal: boolean) {
      if (uploadLocal) setListLoading(true);
      try {
        const next = uploadLocal ? await loadSharedGuests() : await refreshSharedGuests();
        if (cancelled) return;
        setGuests(next);
        setListError(null);
      } catch {
        if (cancelled) return;
        setListError("The Nice List could not be reached. Try again in a moment.");
      } finally {
        if (!cancelled) setListLoading(false);
      }
    }

    void pullList(true);
    const id = window.setInterval(() => {
      void pullList(false);
    }, 4000);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, [panel]);

  function playBtc(guess: BtcGuess) {
    const flip: BtcGuess = Math.random() < 0.5 ? "up" : "down";
    setBtcGuess(guess);
    setBtcFlip(flip);
    completeQuest("btc");
  }

  function addTopping(id: string) {
    setToppings((current) => {
      const next = current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id];
      if (next.length >= 2) completeQuest("cookie");
      return next;
    });
  }

  const questCount = quests.length;

  return (
    <main className="party-root">
      <FestiveBackground />

      {stage === "party" &&
        ORNAMENTS.map((ornament) => (
          <button
            key={ornament.id}
            type="button"
            className={found.includes(ornament.id) ? "hidden-ornament found" : "hidden-ornament"}
            style={{ top: ornament.top, left: ornament.left }}
            aria-label={`Collect the ${ornament.label}`}
            onClick={() =>
              setFound((current) =>
                current.includes(ornament.id) ? current : [...current, ornament.id],
              )
            }
          >
            {found.includes(ornament.id) ? "★" : "✦"}
          </button>
        ))}

      {(stage === "flying" || stage === "sealed" || stage === "opening") && (
        <section className="letter-stage">
          <button
            type="button"
            className={`envelope ${stage}`}
            onClick={openLetter}
            aria-label="Open Santa's letter"
          >
            <span className="envelope-back" />
            <span className="envelope-flap" />
            <span className="envelope-front">
              <span className="envelope-address">
                To a dear friend
                <br />
                The Nice List
              </span>
              <span className="postmark">
                North Pole
                <br />
                Dec 22
              </span>
            </span>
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
              <SnowflakeMark />
              <SnowflakeMark />
              <SnowflakeMark />
              <SnowflakeMark />
              <SnowflakeMark />
              <SnowflakeMark />
              <SnowflakeMark />
              <SnowflakeMark />
            </span>
            <p className="paper-kicker">From the desk of Santa Claus</p>
            <pre className="santa-hand">{SANTA_LETTER}</pre>
            <Button
              className="party-btn"
              onClick={() => {
                setQuests(readQuests());
                setStage("party");
              }}
            >
              Open the invitation
            </Button>
          </article>
        </section>
      )}

      {stage === "party" && (
        <section className="invite-stage">
          <header className="invite-card">
            <HollyCorner className="holly holly-tl" />
            <HollyCorner className="holly holly-tr" />
            <HollyCorner className="holly holly-bl" />
            <HollyCorner className="holly holly-br" />
            <p className="invite-kicker">By invitation of Santa Claus</p>
            <h1>{PARTY.title}</h1>
            <p className="invite-rule" aria-hidden="true" />
            <p className="invite-sub">
              Your company is requested this Christmas evening. Everyone must
              wear Christmas pajamas. Please bring one wrapped squishy if you
              want to participate in the white elephant!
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
            <p className="quest-progress">
              Evening quests {questCount} of 6
              {found.length > 0 ? ` · ornaments ${found.length} of ${ORNAMENTS.length}` : ""}
            </p>
            <div className="invite-actions">
              <Button
                className="party-btn"
                onClick={() => {
                  setPanel("list");
                }}
              >
                Sign the Nice List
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
            <p className="quest-board-title">Play the evening</p>
            <button type="button" className="quest" onClick={() => setPanel("gift")}>
              <SquishyArt className="quest-icon" />
              <div>
                <strong>White elephant</strong>
                <p>{quests.includes("gift") ? "Gift unwrapped." : "Unwrap a practice squishy."}</p>
              </div>
              {quests.includes("gift") && <span className="quest-stamp">DONE</span>}
            </button>
            <button type="button" className="quest" onClick={() => setPanel("kitchen")}>
              <CookieArt className="quest-icon" icing="#ffe6a8" />
              <div>
                <strong>Decorating cookies</strong>
                <p>{quests.includes("cookie") ? "Cookie decorated." : "Add two toppings."}</p>
              </div>
              {quests.includes("cookie") && <span className="quest-stamp">DONE</span>}
            </button>
            <button type="button" className="quest" onClick={() => setPanel("eggnog")}>
              <EggnogArt className="quest-icon" />
              <div>
                <strong>Eggnog</strong>
                <p>{quests.includes("eggnog") ? "Mug is full." : "Pour a cozy cup."}</p>
              </div>
              {quests.includes("eggnog") && <span className="quest-stamp">DONE</span>}
            </button>
            <button type="button" className="quest" onClick={() => setPanel("games")}>
              <GameArt className="quest-icon" />
              <div>
                <strong>Game night</strong>
                <p>{quests.includes("games") ? "Card drawn." : "Draw a party card."}</p>
              </div>
              {quests.includes("games") && <span className="quest-stamp">DONE</span>}
            </button>
            <button type="button" className="quest" onClick={() => setPanel("btc")}>
              <BtcArt className="quest-icon" />
              <div>
                <strong>BTC up and down</strong>
                <p>{quests.includes("btc") ? "Guess locked in." : "Guess up or down."}</p>
              </div>
              {quests.includes("btc") && <span className="quest-stamp">DONE</span>}
            </button>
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
                <p>Write your name if you are coming. Everyone sees this same list, and each name can be added only once.</p>
                <form className="checkin-form" onSubmit={checkIn}>
                  <Input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your name"
                    aria-label="Your name"
                    className="name-input"
                  />
                  <Button type="submit" className="party-btn" disabled={savingName}>
                    {savingName ? "Saving..." : "I am coming"}
                  </Button>
                </form>
                {formError && <p className="form-error">{formError}</p>}
                {listError && <p className="form-error">{listError}</p>}
                {justAdded && (
                  <p className="stamp-note">{justAdded} is on the Nice List.</p>
                )}
                {listLoading && guests.length === 0 ? (
                  <p className="empty-list">Santa is checking the Nice List...</p>
                ) : guests.length === 0 ? (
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
                <p>
                  Tap at least two toppings to finish your cookie.
                  {" "}
                  {Math.min(toppings.length, 2)} of 2 toppings.
                </p>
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
                      onClick={() => addTopping(topping.id)}
                    >
                      <i style={{ background: topping.color }} />
                      {topping.label}
                    </button>
                  ))}
                </div>
                {quests.includes("cookie") && (
                  <p className="stamp-note">That cookie is ready for the party.</p>
                )}
              </>
            )}

            {panel === "gift" && (
              <>
                <h2>White elephant</h2>
                <p>Tap the wrapping three times to open a practice squishy.</p>
                <button
                  type="button"
                  className={unwraps >= 3 ? "gift-box open" : "gift-box"}
                  onClick={() => {
                    setUnwraps((count) => {
                      const next = Math.min(3, count + 1);
                      if (next >= 3) completeQuest("gift");
                      return next;
                    });
                  }}
                >
                  {unwraps >= 3 ? <SquishyArt className="quest-icon big" /> : "Unwrap"}
                </button>
                <p className="stamp-note">
                  {unwraps >= 3
                    ? "A squishy! Bring one wrapped gift to trade."
                    : `${3 - unwraps} taps left.`}
                </p>
              </>
            )}

            {panel === "eggnog" && (
              <>
                <h2>Eggnog</h2>
                <p>Tap pour until the mug is full. Eggnog will be served at the party.</p>
                <div className="eggnog-mug" aria-hidden="true">
                  <span className="eggnog-fill" style={{ height: `${eggnog}%` }} />
                </div>
                <Button
                  className="party-btn"
                  onClick={() => {
                    setEggnog((level) => {
                      const next = Math.min(100, level + 20);
                      if (next >= 100) completeQuest("eggnog");
                      return next;
                    });
                  }}
                >
                  Pour
                </Button>
                {quests.includes("eggnog") && (
                  <p className="stamp-note">A full mug, with a little nutmeg.</p>
                )}
              </>
            )}

            {panel === "games" && (
              <>
                <h2>Game night</h2>
                <p>Draw a card for a little party mischief.</p>
                <Button
                  className="party-btn"
                  onClick={() => {
                    const next = GAME_CARDS[Math.floor(Math.random() * GAME_CARDS.length)];
                    setCard(next);
                    completeQuest("games");
                  }}
                >
                  Draw a card
                </Button>
                {card && <p className="game-card">{card}</p>}
              </>
            )}

            {panel === "btc" && (
              <>
                <h2>BTC up and down</h2>
                <p>Guess whether BTC goes up or down. A random up or down decides it, and the two have to match.</p>
                <div className="btc-guesses">
                  <Button
                    className="party-btn"
                    onClick={() => playBtc("up")}
                  >
                    Up
                  </Button>
                  <Button
                    className="party-btn ghosty"
                    onClick={() => playBtc("down")}
                  >
                    Down
                  </Button>
                </div>
                {btcGuess && btcFlip && (
                  <p className="game-card">
                    You guessed {btcGuess}. The flip was {btcFlip}.{" "}
                    {btcMatched(btcGuess, btcFlip) ? "Congrats, you get $5" : "Sorry, u lost $5"}
                  </p>
                )}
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
