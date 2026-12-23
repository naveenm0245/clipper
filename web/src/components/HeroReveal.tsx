"use client";

// Hero: headline + sentence whose skill slots fill with mascots as you scroll, then the
// mascots fly down into the dark "5 layers" card.
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState, type MutableRefObject } from "react";
import { m } from "@/lib/media";

export type Skill = { id: string; name: string; role: string; img: string };

const SKILLS: Skill[] = [
  { id: "cut", name: "Cut", role: "Cuts the dead air", img: "/k/cut.webp" },
  { id: "type", name: "Type", role: "Premium typography", img: "/k/hue.webp" },
  { id: "motion", name: "Motion", role: "Motion graphics", img: "/k/nova.webp" },
  { id: "sound", name: "Sound", role: "Sound effects and music", img: "/k/echo.webp" },
  { id: "camera", name: "Camera", role: "Zooms and shakes", img: "/k/flow.webp" },
];

type Token = { word: string } | { slot: number };
const SENTENCE: Token[] =
  "Give Claude your raw clip. ReelGen [0] cuts the dead air, [1] sets premium type, [2] builds motion graphics, [3] adds sound effects [4] and moves the camera on every beat."
    .split(" ")
    .map((w) => {
      const s = w.match(/^\[(\d)\]$/);
      return s ? { slot: Number(s[1]) } : { word: w };
    });
const WORDS = SENTENCE.filter((t) => "word" in t).length;

const INTRO_OUT = 0.12; // intro fades by this much progress
const WORDS_START = 0.12;
const WORDS_SPAN = 0.6;
const FLY_SPAN = 0.2;
const DROP_VH = 0.75; // second phase length, in viewport heights
const DROP_STAGGER = 0.07;
const DROP_SPAN = 0.6;

const wordAt = (w: number) => WORDS_START + (w / WORDS) * WORDS_SPAN;
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// Progress at which each slot's mascot starts flying in: just before the word after it.
const SLOT_AT: number[] = [];
{
  let w = 0;
  for (const t of SENTENCE) {
    if ("slot" in t) SLOT_AT[t.slot] = Math.max(INTRO_OUT * 0.6, wordAt(w) - 0.05);
    else w++;
  }
}

type Box = { x: number; y: number; w: number; h: number };
type Geo = { top: number; pin: number; vh: number; stageEnd: number; start: Box[]; slot: Box[]; card: Box[] };

function Word({ p, w, text }: { p: MotionValue<number>; w: number; text: string }) {
  const at = wordAt(w);
  const opacity = useTransform(p, [at, at + 0.08], [0, 1]);
  const y = useTransform(p, [at, at + 0.08], [10, 0]);
  return (
    <motion.span className="hr-word" style={{ opacity, y }}>
      {text}
    </motion.span>
  );
}

function Mascot({ i, skill, geo, p, q, cardOpacity }: { i: number; skill: Skill; geo: Geo | null; p: MotionValue<number>; q: MotionValue<number>; cardOpacity: MotionValue<number> }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(1);
  const tilt = (i - 2) * 5;
  const rotate = useMotionValue(tilt);
  const opacity = useMotionValue(1);

  useEffect(() => {
    if (!geo) return;
    const start = geo.start[i]!;
    const slot = geo.slot[i]!;
    const card = geo.card[i]!;
    const cardY = card.y - geo.stageEnd + card.h / 2;
    const update = () => {
      const a = ease(clamp01((p.get() - SLOT_AT[i]!) / FLY_SPAN));
      const b = ease(clamp01((q.get() - i * DROP_STAGGER) / DROP_SPAN));
      let cx = lerp(start.x + start.w / 2, slot.x + slot.w / 2, a);
      let cy = lerp(start.y + start.h / 2, slot.y + slot.h / 2, a) - Math.sin(a * Math.PI) * start.h * 0.25;
      let w = lerp(start.w, slot.w, a);
      cx = lerp(cx, card.x + card.w / 2, b);
      cy = lerp(cy, cardY, b) - Math.sin(b * Math.PI) * card.h * 0.2;
      w = lerp(w, card.w, b);
      x.set(cx - start.w / 2);
      y.set(cy - start.h / 2);
      scale.set(w / start.w);
      rotate.set(tilt * (1 - a) + Math.sin(b * Math.PI) * (i % 2 ? 8 : -8));
      const landed = b >= 0.999 ? 1 : 0;
      opacity.set(1 - landed);
      cardOpacity.set(landed);
    };
    update();
    const offs = [p.on("change", update), q.on("change", update)];
    return () => offs.forEach((off) => off());
  }, [geo, i, tilt, p, q, x, y, scale, rotate, opacity, cardOpacity]);

  const box = geo?.start[i];
  return (
    <motion.img
      className="hr-mascot"
      src={m(skill.img)}
      alt=""
      style={{ width: box?.w ?? 0, height: box?.h ?? 0, visibility: box ? "visible" : "hidden", zIndex: i === 2 ? 3 : 2, x, y, scale, rotate, opacity }}
    />
  );
}

const AGENTS = [{ name: "Claude", logo: "/claude.svg", tone: "claude" }];
const AGENT_EVERY_MS = 2200;
const swap = { duration: 0.5, ease: [0.2, 0.8, 0.2, 1] as const };

function AgentWord() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced || AGENTS.length < 2) return;
    const t = setInterval(() => {
      if (!document.hidden) setI((n) => (n + 1) % AGENTS.length);
    }, AGENT_EVERY_MS);
    return () => clearInterval(t);
  }, [reduced]);
  const agent = AGENTS[i]!;
  return (
    <>
      <span className="sr-only">Claude, ChatGPT or Gemini</span>
      <motion.span layout transition={swap} className="hl-agent-word" aria-hidden="true">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={agent.name}
            className="hl-agent-name"
            initial={{ y: "0.55em", rotateX: -80, opacity: 0, filter: "blur(8px)" }}
            animate={{ y: 0, rotateX: 0, opacity: 1, filter: "blur(0px)" }}
            exit={{ y: "-0.55em", rotateX: 80, opacity: 0, filter: "blur(8px)" }}
            transition={swap}
          >
            {agent.name}
          </motion.span>
        </AnimatePresence>
      </motion.span>
      <motion.span layout transition={swap} className={`hl-tile agent ${agent.tone}`} aria-hidden="true">
        <i />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.img
            key={agent.logo}
            src={m(agent.logo)}
            alt=""
            initial={{ scale: 0.3, rotate: -40, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0.3, rotate: 40, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 20 }}
          />
        </AnimatePresence>
      </motion.span>
    </>
  );
}

function Intro({ style }: { style?: Parameters<typeof motion.div>[0]["style"] }) {
  return (
    <motion.div className="k-hero hr-intro" style={style}>
      <div className="k-pills">
        <a className="k-mcp-pill" href="#mcp">
          <b>New</b>The ReelGen MCP for Claude is here<span aria-hidden="true">→</span>
        </a>
        <p className="k-best">
          <b>Best</b>AI editor for short-form video: Reels, Shorts and TikTok
        </p>
      </div>
      <h1 className="hl">
        <AgentWord />
        <motion.span layout transition={swap} className="hl-rest">
          sucks at editing video.
        </motion.span>
        <br />
        <span className="dim">So we gave it</span>
        <span className="hl-tile brand" aria-hidden="true">
          <img src={m("/logo.webp")} alt="" />
        </span>
        <span className="hl-accent">superpowers.</span>
      </h1>
      <p className="k-sub">
        Add ReelGen to Claude or ChatGPT once. Give it your raw, unedited short clip and get back a finished short: motion graphics, sound effects and
        premium typography, made on your computer.
      </p>
      <ul className="k-wins" aria-label="Why ReelGen">
        <li>
          <img src={m("/claude.svg")} alt="" aria-hidden="true" width="28" height="28" />
          Inside Claude or ChatGPT, via MCP
        </li>
        <li>
          <img src={m("/k/echo.webp")} alt="" aria-hidden="true" width="28" height="28" />
          Motion graphics, SFX, typography
        </li>
        <li>
          <img src={m("/k/nova.webp")} alt="" aria-hidden="true" width="28" height="28" />9 ready reel skills
        </li>
      </ul>
      <div className="k-hero-cta">
        <a className="k-btn dark" href="#pricing">
          Get Lifetime deal →
        </a>
        <a className="k-btn light" href="#mcp">
          Add it to Claude or ChatGPT
        </a>
        <a className="k-btn light" href="/docs/tutorial/mcp/">
          How to use
        </a>
      </div>
    </motion.div>
  );
}

function LayersCard({ skills, cardRefs, cardOpacity }: { skills: Skill[]; cardRefs?: MutableRefObject<(HTMLImageElement | null)[]>; cardOpacity?: MotionValue<number>[] }) {
  return (
    <section className="k-wrap hr-card">
      <div className="k-dark">
        <div className="k-dark-top">
          <span className="k-ico light">
            <img src={m("/k/nova.webp")} alt="" loading="lazy" />
          </span>
          <span>What goes into every short.</span>
          <span className="k-dark-pill">
            <i />5 layers
          </span>
        </div>
        <div className="k-dark-row">
          {skills.map((s, i) => (
            <figure className="k-dark-mascot" tabIndex={0} key={s.id}>
              <motion.img
                src={m(s.img)}
                alt={s.name}
                ref={(el) => {
                  if (cardRefs) cardRefs.current[i] = el;
                }}
                style={cardOpacity ? { opacity: cardOpacity[i] } : undefined}
              />
              <figcaption>
                <b>{s.name}</b>
                <span>{s.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="k-dark-bar">✦ Every ReelGen skill builds all five, from one raw clip.</div>
      </div>
    </section>
  );
}

export default function HeroReveal({ skills = SKILLS }: { skills?: Skill[] }) {
  const reduced = useReducedMotion();
  const blockRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const startRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const slotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cardRefs = useRef<(HTMLImageElement | null)[]>([]);
  const [geo, setGeo] = useState<Geo | null>(null);
  const geoRef = useRef<Geo | null>(null);

  const { scrollY } = useScroll();
  const pRaw = useTransform(scrollY, (v) => {
    const g = geoRef.current;
    return g ? clamp01((v - g.top) / g.pin) : 0;
  });
  const qRaw = useTransform(scrollY, (v) => {
    const g = geoRef.current;
    return g ? clamp01((v - g.top - g.pin) / (g.vh * DROP_VH)) : 0;
  });
  const spring = { stiffness: 140, damping: 30, mass: 0.35 };
  const p = useSpring(pRaw, spring);
  const q = useSpring(qRaw, spring);
  const introOpacity = useTransform(p, [0, INTRO_OUT], [1, 0]);
  const introY = useTransform(p, [0, INTRO_OUT], [0, -70]);
  const sentenceOpacity = useTransform(q, [0, 0.5], [1, 0.3]);
  const cardOpacity = [useMotionValue(0), useMotionValue(0), useMotionValue(0), useMotionValue(0), useMotionValue(0)];

  useLayoutEffect(() => {
    const block = blockRef.current;
    const stage = stageRef.current;
    const section = sectionRef.current;
    if (!block || !stage || !section) return;
    const measure = () => {
      const b = block.getBoundingClientRect();
      const s = stage.getBoundingClientRect();
      const rel = (el: Element | null, to: DOMRect): Box => {
        const r = el?.getBoundingClientRect() ?? to;
        return { x: r.left - to.left, y: r.top - to.top, w: r.width, h: r.height };
      };
      const pin = Math.max(1, section.offsetHeight - stage.offsetHeight);
      const g: Geo = {
        top: b.top + window.scrollY,
        pin,
        vh: window.innerHeight,
        stageEnd: section.getBoundingClientRect().top - b.top + pin,
        start: startRefs.current.map((el) => rel(el, s)),
        slot: slotRefs.current.map((el) => rel(el, s)),
        card: cardRefs.current.map((el) => rel(el, b)),
      };
      geoRef.current = g;
      setGeo(g);
      pRaw.set(clamp01((window.scrollY - g.top) / g.pin));
      qRaw.set(clamp01((window.scrollY - g.top - g.pin) / (g.vh * DROP_VH)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(block);
    ro.observe(stage);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pRaw, qRaw]);

  if (reduced) {
    return (
      <>
        <section className="hr hr-static">
          <Intro />
          <p className="hr-sentence">
            {SENTENCE.map((t, i) =>
              "slot" in t ? (
                <img key={i} className="hr-slot" src={m(skills[t.slot]!.img)} alt={skills[t.slot]!.name} />
              ) : (
                <span key={i}>{t.word} </span>
              ),
            )}
          </p>
        </section>
        <LayersCard skills={skills} />
      </>
    );
  }

  let w = 0;
  return (
    <div className="hr-block" ref={blockRef}>
      <section className="hr" ref={sectionRef}>
        <div className="hr-stage" ref={stageRef}>
          <Intro style={{ opacity: introOpacity, y: introY }} />
          <motion.p className="hr-sentence" style={{ opacity: sentenceOpacity }}>
            {SENTENCE.map((t, i) => {
              if ("slot" in t) {
                const n = t.slot;
                return (
                  <span key={i}>
                    <span
                      className="hr-slot"
                      ref={(el) => {
                        slotRefs.current[n] = el;
                      }}
                    />{" "}
                  </span>
                );
              }
              const idx = w++;
              return (
                <span key={i}>
                  <Word p={p} w={idx} text={t.word} />{" "}
                </span>
              );
            })}
          </motion.p>
          <div className="hr-row" aria-hidden="true">
            {skills.map((s, i) => (
              <span
                key={s.id}
                ref={(el) => {
                  startRefs.current[i] = el;
                }}
              />
            ))}
          </div>
          <div className="hr-fly" aria-hidden="true">
            {skills.map((s, i) => (
              <Mascot key={s.id} i={i} skill={s} geo={geo} p={p} q={q} cardOpacity={cardOpacity[i]!} />
            ))}
          </div>
        </div>
      </section>
      <LayersCard skills={skills} cardRefs={cardRefs} cardOpacity={cardOpacity} />
    </div>
  );
}

