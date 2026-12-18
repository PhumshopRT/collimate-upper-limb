import { useEffect, useMemo, useRef, useState } from "react";
import { HashRouter, Link, NavLink, Route, Routes, useNavigate, useSearchParams } from "react-router-dom";
import { positions } from "./data/positions";
import { regions } from "./data/regions";
import { landmarkLabels, lowerLandmarkIds } from "./data/landmarks";
import type { Chapter, Landmark, Position, ValueOrRange } from "./data/types";
import { makeDeck, distractors, type StudyMode } from "./lib/deck";
import { boxAverage, clearProgress, dueCount, exportProgress, importProgress, writeGrade, type Grade } from "./lib/progress";
import { gradeExposure, gradeLandmark } from "./lib/grade-cr";
import "./App.css";
import "./styles/pro-max.css";

const landmarkIds = Object.keys(landmarkLabels) as Landmark[];
const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
const STORE_SETTINGS = "collimate-settings-v1";
const chapterOptions = [
  { id: "1.1" as const, title: "Upperlim 1.1", subtitle: "Finger → Elbow", detail: "บทที่สอบไปแล้ว", limb: "upper" as const, totalPages: 57 },
  { id: "1.2" as const, title: "Upperlim 1.2", subtitle: "Humerus → AC Joint", detail: "ท่าที่เหลือในเอกสาร", limb: "upper" as const, totalPages: 57 },
  { id: "lower-1.1" as const, title: "Lowerlim 1.1", subtitle: "Toe → Ankle", detail: "นิ้วเท้า เท้า ส้นเท้า ข้อเท้า (อ.สมพัน)", limb: "lower" as const, totalPages: 69 },
  { id: "lower-1.2" as const, title: "Lowerlim 1.2", subtitle: "Lower Leg → Femur", detail: "ปลายขา เข่า สะบ้า ต้นขา (อ.สมพัน)", limb: "lower" as const, totalPages: 69 },
  { id: "jartee-lower-1.1" as const, title: "Lowerlim 1.1 (ของจารตี๋)", subtitle: "Toe → Ankle", detail: "นิ้วเท้า · Sesamoid · เท้า · ส้นเท้า · ข้อเท้า", limb: "lower" as const, totalPages: 79 },
  { id: "jartee-lower-1.2" as const, title: "Lowerlim 1.2 (ของจารตี๋)", subtitle: "Lower Leg → Femur", detail: "ปลายขา · เข่า · สะบ้า · ต้นขา · Cross-table", limb: "lower" as const, totalPages: 79 },
];
function chapterMeta(id: string | null | undefined) {
  return chapterOptions.find((c) => c.id === id) ?? chapterOptions[0];
}
type Settings = { sessionSize: number; hardMode: boolean; sound: boolean; shuffleCards: boolean; chapter: Chapter };
const defaultSettings: Settings = { sessionSize: 20, hardMode: false, sound: false, shuffleCards: true, chapter: "1.1" };
function readSettings(): Settings {
  try {
    const parsed = { ...defaultSettings, ...JSON.parse(localStorage.getItem(STORE_SETTINGS) || "{}") } as Settings;
    return { ...parsed, chapter: chapterMeta(parsed.chapter).id };
  } catch {
    return defaultSettings;
  }
}
function Glyph({ name }: { name: string }) {
  return <span className="glyph" aria-hidden="true">{name}</span>;
}
function angleLabel(toward: string) {
  return (
    ({
      elbow: "ไปทางข้อศอก",
      head: "ไปทางศีรษะ",
      feet: "ไปทางเท้า",
      shoulder: "เข้าทางหัวไหล่",
      ankle: "ไปทางข้อเท้า",
      heel: "ไปทางส้นเท้า",
      "perpendicular-lower-leg": "ตั้งฉากกับแนวกระดูกปลายขา",
      perpendicular: "ตั้งฉากกับแผ่นรับภาพ",
      none: "ตั้งฉากกับแผ่นรับภาพ",
    } as Record<string, string>)[toward] ?? toward
  );
}
function angleText(a: { deg: string; toward: string }) {
  if (a.deg === "0") {
    return a.toward === "none" || a.toward === "perpendicular" ? "ตั้งฉาก" : angleLabel(a.toward);
  }
  return `${a.deg}° ${angleLabel(a.toward)}`;
}
function valueLabel(value: ValueOrRange) {
  return Array.isArray(value) ? `${value[0]}–${value[1]}` : String(value);
}
function gridLabel(grid: boolean | null, note?: string) {
  return note ? note : grid === null ? "เลือกใช้ได้ทั้งสองแบบ" : grid ? "ใช้ Grid" : "ไม่ใช้ Grid";
}
function sidLabel(sid: number | number[] | null) {
  return sid === null ? "ไม่ระบุในสไลด์" : `${Array.isArray(sid) ? sid.join(" / ") : sid} นิ้ว`;
}
function sourcePageLabel(position: Position) {
  const pages = position.referencePages ?? [position.page];
  return pages.length === 1 ? `PDF p.${pages[0]}` : `PDF pp.${pages.join(" & ")}`;
}
function positionImageLabel(position: Position) {
  if (position.images.kind === "xray") return "XRAY IN SLIDE · NO POSE PHOTO";
  if (position.images.kind === "diagram") return "POSITIONING DIAGRAM";
  if (position.images.kind === "composite") return "POSITIONING EXAMPLES";
  if (position.chapter === "1.1" && (position.page === 28 || position.page === 32)) return "POSITIONING DIAGRAM";
  if (position.chapter === "1.1" && position.page === 30) return "TWO AP VIEWS";
  return "POSITIONING PHOTO";
}
function XrayReveal({ position }: { position: Position }) {
  if (!position.images.xray) return null;
  return (
    <figure className="xray-reveal">
      <figcaption>
        <span>ANSWER REFERENCE · X-RAY</span>
        <span>{position.section} · {sourcePageLabel(position)}</span>
      </figcaption>
      <div>
        <img src={asset(position.images.xray)} alt="ภาพเอกซเรย์อ้างอิงจากสไลด์ แสดงตำแหน่ง CR" loading="lazy" />
      </div>
      {position.cr && <p><Glyph name="⊕" /> {position.cr.textTh}</p>}
    </figure>
  );
}
function PositioningAnswer({ position }: { position: Position }) {
  const exposure = position.exposure;
  const angles = position.cr?.angle ? [position.cr.angle, ...(position.cr.angleOptions ?? [])] : [];
  return (
    <>
      <section className="position-answer-grid" aria-label="ค่า CR และ Exposure ตามสไลด์">
        <article className="position-answer-card">
          <div className="eyebrow">CR · CENTRAL RAY</div>
          <h2>จุดเซนเตอร์</h2>
          <p>{position.cr?.textTh || "สไลด์หน้านี้ไม่ได้ระบุจุด Central ray"}</p>
          {position.cr && position.cr.landmarks.length > 0 && (
            <div className="cr-targets">
              <span>จุดเล็งตามสไลด์</span>
              <div>{position.cr.landmarks.map((id) => <b key={id}><Glyph name="⊕" />{landmarkLabels[id]}</b>)}</div>
            </div>
          )}
          {angles.length > 0 && (
            <div className="position-cr-angle">
              <span>มุมหลอดตามสไลด์</span>
              <strong>{angles.map((a) => (a.deg === "0" ? angleLabel(a.toward) : `${a.deg}° ${angleLabel(a.toward)}`)).join(" · หรือ ")}</strong>
            </div>
          )}
        </article>
        <article className="position-answer-card">
          <div className="eyebrow">EXPOSURE · ตามสไลด์</div>
          <h2>ค่าที่ใช้ถ่าย</h2>
          {exposure ? (
            <div className="position-exposure-values">
              <div><span>kVp</span><strong>{valueLabel(exposure.kVp)}</strong></div>
              <div><span>mAs</span><strong>{valueLabel(exposure.mAs)}</strong></div>
              <div><span>SID</span><strong>{sidLabel(exposure.sidInch)}</strong></div>
              <div><span>Grid</span><strong>{gridLabel(exposure.grid, exposure.gridNoteTh)}</strong></div>
            </div>
          ) : (
            <p className="position-no-exposure">สไลด์หน้านี้ไม่ได้ระบุค่า Exposure</p>
          )}
        </article>
      </section>
      {(position.images.crDiagram || position.images.referenceDiagram) && (
        <figure className="cr-diagram">
          <figcaption>
            <span>{position.images.crDiagram ? "CR / POSITION DIAGRAM" : "REFERENCE DIAGRAM"} · {sourcePageLabel(position)}</span>
            <span>ภาพประกอบจากสไลด์</span>
          </figcaption>
          <img src={asset((position.images.crDiagram || position.images.referenceDiagram)!)} alt={`แผนภาพแนวลำรังสีอ้างอิง ${position.name}`} loading="lazy" />
        </figure>
      )}
    </>
  );
}
function playTone(enabled: boolean, good: boolean) {
  if (!enabled) return;
  try {
    const ctx = new AudioContext();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = good ? 740 : 220;
    g.gain.setValueAtTime(0.04, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
    o.connect(g);
    g.connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + 0.17);
    o.onended = () => ctx.close();
  } catch {}
}
function Header() {
  return (
    <header className="topbar">
      <Link to="/" className="brand">
        <span className="brandmark"><Glyph name="⊕" /></span>
        <span>
          <small>RADIOGRAPHIC POSITIONING</small>
          <b>COLLIMATE</b>
        </span>
      </Link>
      <nav>
        <NavLink to="/atlas">ATLAS</NavLink>
        <NavLink to="/settings">ตั้งค่า</NavLink>
        <span className="top-status"><i /> บันทึกในเครื่อง</span>
      </nav>
    </header>
  );
}
function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="shell">{children}</main>
      <footer className="site-foot">
        <span>COLLIMATE · UPPER &amp; LOWER LIMB</span>
        <span>ทบทวนจากเอกสารประกอบการเรียน · ไม่แทนแนวทางของแผนกรังสี</span>
      </footer>
    </>
  );
}
function OrderPicker({ value, onChange }: { value: boolean; onChange: (randomize: boolean) => void }) {
  return (
    <div className="order-choice">
      <div>
        <span className="eyebrow">DECK ORDER</span>
        <strong>ลำดับท่า</strong>
      </div>
      <div className="order-toggle" role="group" aria-label="เลือกลำดับท่า">
        <button type="button" className={!value ? "selected" : ""} aria-pressed={!value} onClick={() => onChange(false)}>ตามลำดับสไลด์</button>
        <button type="button" className={value ? "selected" : ""} aria-pressed={value} onClick={() => onChange(true)}>สุ่มท่า</button>
      </div>
    </div>
  );
}
function LimbMap({ limb }: { limb: "upper" | "lower" }) {
  if (limb === "lower") {
    const labels = ["TOE", "FOOT", "CALC", "ANKL", "LEG", "KNEE", "PATL", "FEMR"];
    const xs = labels.map((_, i) => 28 + i * 53);
    const ys = [106, 102, 109, 95, 79, 64, 57, 46];
    return (
      <svg className="arm-map" viewBox="0 0 430 170" role="img" aria-label="แผนที่ส่วนต่าง ๆ ของ lower limb ตั้งแต่นิ้วเท้าถึงกระดูกต้นขา">
        <path d={xs.map((x, i) => `${i ? "L" : "M"}${x} ${ys[i]}`).join(" ")} />
        {labels.map((label, i) => (
          <g key={label} className="arm-zone">
            <circle cx={xs[i]} cy={ys[i]} r="5" />
            <text x={xs[i]} y="143">{label}</text>
          </g>
        ))}
      </svg>
    );
  }
  const labels = ["FING", "THMB", "HAND", "WRST", "FORE", "ELBW", "HUM", "SHLD", "SCAP", "CLAV", "AC"];
  const xs = labels.map((_, i) => 18 + i * 39);
  const ys = [101, 98, 95, 90, 84, 78, 72, 65, 59, 54, 49];
  return (
    <svg className="arm-map" viewBox="0 0 430 170" role="img" aria-label="แผนที่ส่วนต่าง ๆ ของ upper limb ตั้งแต่นิ้วถึงข้อไหล่">
      <path d={xs.map((x, i) => `${i ? "L" : "M"}${x} ${ys[i]}`).join(" ")} />
      {labels.map((label, i) => (
        <g key={label} className="arm-zone">
          <circle cx={xs[i]} cy={ys[i]} r="5" />
          <text x={xs[i]} y="143">{label}</text>
        </g>
      ))}
    </svg>
  );
}
function ChapterPicker({ value, onChange, counts }: { value: Chapter; onChange: (chapter: Chapter) => void; counts: Record<Chapter, number> }) {
  return (
    <div className="chapter-picker" role="group" aria-label="เลือกบทที่ฝึก">
      {chapterOptions.map((chapter) => (
        <button key={chapter.id} type="button" className={`chapter-option ${value === chapter.id ? "selected" : ""}`} aria-pressed={value === chapter.id} onClick={() => onChange(chapter.id)}>
          <span className="chapter-option-top">
            <span className="eyebrow">{chapter.title.toUpperCase()}</span>
            <b>{counts[chapter.id]} ท่า</b>
          </span>
          <strong>{chapter.subtitle}</strong>
          <small>{chapter.detail}</small>
        </button>
      ))}
    </div>
  );
}
function Home() {
  const [settings, setSettings] = useState(readSettings);
  const due = dueCount();
  const chooseOrder = (shuffleCards: boolean) => setSettings((s) => {
    const next = { ...s, shuffleCards };
    localStorage.setItem(STORE_SETTINGS, JSON.stringify(next));
    return next;
  });
  const chooseChapter = (chapter: Chapter) => setSettings((s) => {
    const next = { ...s, chapter };
    localStorage.setItem(STORE_SETTINGS, JSON.stringify(next));
    return next;
  });
  const counts = Object.fromEntries(chapterOptions.map((c) => [c.id, positions.filter((p) => p.chapter === c.id).length])) as Record<Chapter, number>;
  const meta = chapterMeta(settings.chapter);
  const chapterPositions = positions.filter((p) => p.chapter === meta.id);
  const chapterRegions = regions.filter((r) => chapterPositions.some((p) => p.region === r.id));
  const n = chapterPositions.length;
  const chapterParam = `chapter=${meta.id}`;
  const kvps = [...new Set(chapterPositions.flatMap((p) => (p.exposure ? [valueLabel(p.exposure.kVp)] : [])))].sort(
    (a, b) => Number.parseInt(a, 10) - Number.parseInt(b, 10),
  );
  const zoneCount = meta.limb === "lower" ? 8 : 11;
  return (
    <Shell>
      <section className="section-block chapter-section">
        <div className="section-head">
          <div>
            <div className="eyebrow">CHOOSE A CHAPTER</div>
            <h2>เลือกบทที่ฝึก</h2>
          </div>
          <span className="muted mono">{positions.length} COURSE VIEWS</span>
        </div>
        <ChapterPicker value={meta.id} onChange={chooseChapter} counts={counts} />
      </section>
      <section className="home-hero">
        <div>
          <div className="eyebrow">FILM ROOM / REVIEW DECK</div>
          <h1 className="display">ห้องอ่านฟิล์ม<br /><em>ตอนดึก</em></h1>
          <p className="lead">จำท่าให้แม่น เล็ง CR ให้ตรง แล้วค่อยกด expose</p>
          <OrderPicker value={settings.shuffleCards} onChange={chooseOrder} />
          <div className="hero-actions">
            <Link className="button primary" to={`/study?mode=MIX&${chapterParam}&count=${settings.sessionSize}`}>เริ่ม MIX <Glyph name="↗" /></Link>
            <Link className="button position-quickstart" to={`/study?mode=P&${chapterParam}&count=${n}`}>ฝึกจัดท่า {n} ท่า <Glyph name="→" /></Link>
            <Link className="button ghost" to={`/atlas?chapter=${meta.id}`}>เปิดดูทั้ง {n} ท่า <Glyph name="→" /></Link>
          </div>
          <div className="today-count">
            <span className="pulse-dot" /> วันนี้มี <strong>{due}</strong> ใบที่ถึงรอบทวน <span>· {n} ท่า / {chapterRegions.length} โซนในบทนี้</span>
          </div>
        </div>
        <div className="map-panel">
          <div className="map-label">
            <span>{meta.limb === "lower" ? "LOWER LIMB" : "UPPER LIMB"} / POSITION MAP</span>
            <span>01—{String(zoneCount).padStart(2, "0")}</span>
          </div>
          <LimbMap limb={meta.limb} />
          <div className="map-caption">เลือกบทและโซนจากรายการด้านล่าง</div>
        </div>
      </section>
      <section className="section-block">
        <div className="section-head">
          <div>
            <div className="eyebrow">CHOOSE YOUR DRILL</div>
            <h2>เลือกแบบฝึก · {meta.title}</h2>
          </div>
          <span className="muted mono">4 DRILLS + MIX · {n} VIEWS</span>
        </div>
        <div className="mode-grid">
          {modeCards.map((m) => (
            <Link key={m.id} to={`/study?mode=${m.id}&${chapterParam}&count=${m.id === "P" ? n : settings.sessionSize}`} className={`mode-card ${m.id === "MIX" ? "mix-card" : ""} ${m.id === "P" ? "position-card" : ""}`}>
              <span className="mode-index">{m.num}</span>
              <span className="mode-symbol"><Glyph name={m.icon} /></span>
              <div>
                <strong>{m.title}</strong>
                <p>{m.id === "P" ? `${settings.shuffleCards ? "สุ่มชื่อท่า" : "เรียงตามสไลด์"}ครบ ${n} ท่า · คิดก่อนเปิดเฉลย` : m.copy}</p>
              </div>
              <span className="mode-arrow">↗</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="section-block zone-section">
        <div className="section-head">
          <div>
            <div className="eyebrow">ANATOMY MAP / {meta.title.toUpperCase()}</div>
            <h2>เลือกโซนที่อยากทวน</h2>
          </div>
          <Link to={`/atlas?chapter=${meta.id}`} className="text-link">เปิด Atlas บทนี้ →</Link>
        </div>
        <div className="zone-grid">
          {chapterRegions.map((r, i) => {
            const list = chapterPositions.filter((p) => p.region === r.id);
            const mastery = Math.round((boxAverage(r.id, chapterPositions) - 1) / 4 * 100);
            return (
              <Link key={r.id} to={`/study?mode=A&${chapterParam}&region=${r.id}&count=${settings.sessionSize}`} className="zone-card">
                <div className="zone-line">
                  <span>{String(i + 1).padStart(2, "0")} / {r.id.toUpperCase()}</span>
                  <b>{String(list.length).padStart(2, "0")}</b>
                </div>
                <strong>{r.label}</strong>
                <div className="zone-meter"><i style={{ width: `${mastery}%` }} /></div>
                <small>{list.length} ท่า · ความคุ้นเคย {mastery}%</small>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="quick-notes">
        <div>
          <div className="eyebrow">COURSE REFERENCE · {meta.title.toUpperCase()}</div>
          <h2>ยึดค่าตามสไลด์</h2>
          <p>เฉลยแต่ละท่าแสดงจุด CR, kVp, mAs, SID และเงื่อนไข Grid ที่ระบุในเอกสาร</p>
        </div>
        <div className="kvp-rungs">
          {kvps.map((value, i) => (
            <span key={value} className={i === 0 || i === kvps.length - 1 ? "active" : ""}>
              <small>{String(i + 1).padStart(2, "0")}</small>
              {value}
            </span>
          ))}
        </div>
      </section>
    </Shell>
  );
}
const modeCards = [
  { id: "A", num: "01", icon: "▧", title: "ท่านี้คือท่าอะไร?", copy: "ดูภาพ แล้วเลือกชื่อท่าจากตัวเลือก" },
  { id: "B", num: "02", icon: "⊕", title: "Central ray อยู่ตรงไหน?", copy: "จำ landmark และองศาของลำรังสี" },
  { id: "C", num: "03", icon: "⌁", title: "ตั้งค่าเครื่อง", copy: "ฝึก kVp · mAs · SID · Grid · มุมหลอด" },
  { id: "P", num: "04", icon: "↗", title: "จัดท่าจากชื่อ", copy: "คิดท่าจากชื่อก่อนเปิดเฉลย" },
  { id: "MIX", num: "05", icon: "⏱", title: "MIX · สอบจำลอง", copy: "สลับโจทย์หลายแบบในรอบเดียว" },
] as const;

function HomeMap() {
  return <Home />;
}
function Study() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const settings = readSettings();
  const meta = chapterMeta(params.get("chapter") || settings.chapter);
  const chapter = meta.id;
  const mode = (params.get("mode") || "A") as StudyMode;
  const region = params.get("region") || "all";
  const wrongOnly = params.get("wrong") === "1";
  const count = Number(params.get("count") || settings.sessionSize);
  const deck = useMemo(() => makeDeck(mode, region, count, wrongOnly, settings.shuffleCards, chapter), [mode, region, count, wrongOnly, settings.shuffleCards, chapter]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string>("");
  const [shown, setShown] = useState(false);
  const [hint, setHint] = useState(false);
  const [grade, setGrade] = useState<Grade | null>(null);
  const [answerText, setAnswerText] = useState("");
  const [start] = useState(Date.now());
  const current = deck[index];
  const [tech, setTech] = useState({ kVp: 44, mAs: 3, sidInch: 40, grid: false, angle: "0", direction: "none" });
  const [crAngle, setCrAngle] = useState("");
  const [crDirection, setCrDirection] = useState("");
  const [prep, setPrep] = useState(false);
  const [near, setNear] = useState(false);
  const optionsA = useMemo(() => (current ? [current.position, ...distractors(current.position, chapter)].sort(() => Math.random() - 0.5) : []), [current, chapter]);
  const landmarkOptions = useMemo(() => {
    if (!current?.position.cr) return [];
    const good = current.position.cr.landmarks;
    const isLower = meta.limb === "lower";
    const pool = landmarkIds.filter((l) => !good.includes(l) && lowerLandmarkIds.has(l) === isLower);
    return [...good, ...pool.sort(() => Math.random() - 0.5).slice(0, 4 - good.length)].sort(() => Math.random() - 0.5);
  }, [current, meta.limb]);
  const resetCard = () => {
    setSelected("");
    setShown(false);
    setHint(false);
    setGrade(null);
    setAnswerText("");
    setTech({ kVp: 44, mAs: 3, sidInch: 40, grid: false, angle: "0", direction: "none" });
    setCrAngle("");
    setCrDirection("");
    setPrep(false);
    setNear(false);
  };
  const finish = () => {
    const raw = sessionStorage.getItem("collimate-session") || "[]";
    const answers = JSON.parse(raw) as { id: string; mode: string; ok: boolean; name?: string }[];
    sessionStorage.setItem("collimate-report", JSON.stringify({ total: answers.length, correct: answers.filter((a) => a.ok).length, answers, seconds: Math.round((Date.now() - start) / 1000), wrongOnly, chapter }));
    navigate("/report");
  };
  const next = () => {
    if (index + 1 >= deck.length) {
      finish();
      return;
    }
    setIndex((i) => i + 1);
    resetCard();
  };
  const record = (g: Grade, ok: boolean) => {
    if (!current || grade) return;
    const id = current.scenario?.id ?? current.position.id;
    writeGrade(`${id}:${current.mode}`, g);
    playTone(settings.sound, ok);
    const raw = JSON.parse(sessionStorage.getItem("collimate-session") || "[]");
    raw.push({ id: current.scenario?.id ?? current.position.id, mode: current.mode, ok, name: current.scenario?.prompt ?? current.position.name });
    sessionStorage.setItem("collimate-session", JSON.stringify(raw));
    setGrade(g);
    setShown(true);
  };
  const submitLandmark = () => {
    if (!current?.position.cr || !selected) return;
    const angleChoices = current.position.cr.angle ? [current.position.cr.angle, ...(current.position.cr.angleOptions ?? [])] : [];
    const angleOK = !current.position.cr.angle || angleChoices.some((a) => crAngle === a.deg && crDirection === a.toward);
    const ok = gradeLandmark(selected as Landmark, current.position.cr.landmarks) && angleOK;
    setAnswerText(ok ? "ชี้จุดได้ตรงตามสไลด์" : "ลองเทียบ landmark กับแนวจัดท่าอีกครั้ง");
    record(ok ? "good" : "again", ok);
  };
  const submitExposure = () => {
    if (!current?.position.exposure) return;
    const result = gradeExposure(tech, current.position.exposure, current.position.cr?.angle, current.position.cr?.angleOptions);
    const ok = result.exact;
    setNear(result.near);
    setAnswerText(ok ? "ค่าทุกช่องตรงตามเอกสาร" : result.near ? "เกือบแล้ว · kVp คลาด 2 หน่วย" : "ตรวจเทียบค่าทีละช่องกับเฉลยด้านล่าง");
    record(ok ? "good" : result.near ? "hard" : "again", ok);
  };
  const chooseName = (id: string) => {
    if (!current) return;
    const ok = id === current.position.id;
    setSelected(id);
    const wrongMsg = meta.limb === "lower" ? "คำตอบยังไม่ตรง ลองสังเกตแนวการจัดวางและการหมุนอีกครั้ง" : "คำตอบยังไม่ตรง ลองสังเกตแนวมือและการหมุนอีกครั้ง";
    setAnswerText(ok ? (hint ? "ตอบถูกหลังใช้คำใบ้ · นับเป็นเกือบ" : "จำท่าได้แม่น") : wrongMsg);
    record(ok ? (hint ? "hard" : "good") : "again", ok && !hint);
  };
  const chooseScenario = (answer: string) => {
    if (!current?.scenario) return;
    const ok = answer === current.scenario.answer;
    setSelected(answer);
    setAnswerText(current.scenario.explain);
    record(ok ? "good" : "again", ok);
  };
  useEffect(() => {
    setIndex(0);
    resetCard();
    sessionStorage.setItem("collimate-session", "[]");
  }, [mode, region, wrongOnly, count, settings.shuffleCards, chapter]);
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.key === "Escape") navigate(-1);
      if (e.key.toLowerCase() === "h") setHint(true);
      if (e.code === "Space" && ((current?.mode === "A" && settings.hardMode) || current?.mode === "P") && !shown) {
        e.preventDefault();
        setShown(true);
      }
      if (e.key === "1" && shown && !grade) record("again", false);
      if (e.key === "2" && shown && !grade) record("hard", false);
      if (e.key === "3" && shown && !grade) record("good", true);
      if (e.key === "Enter") {
        if (grade) next();
        else if (current?.mode === "C") {
          if (prep) submitExposure();
          else setPrep(true);
        }
      }
    };
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  });
  if (!deck.length) {
    return (
      <Shell>
        <div className="empty-state">
          <div className="eyebrow">NOTHING DUE</div>
          <h1 className="display">ยังไม่มีการ์ดในชุดนี้</h1>
          <p>ลองเปลี่ยนโซน หรือเริ่มทบทวนทุกข้อจาก Atlas</p>
          <Link className="button primary" to="/">กลับหน้าแรก</Link>
        </div>
      </Shell>
    );
  }
  if (!current) return null;
  const p = current.position;
  const isHard = settings.hardMode && current.mode === "A";
  const answerAngles = p.cr?.angle ? [p.cr.angle, ...(p.cr.angleOptions ?? [])] : [];
  const expectedAngles = p.cr?.angle ? answerAngles : [{ deg: "0", toward: "none" }];
  const modeName = current.mode === "A" ? "IDENTIFY THE VIEW" : current.mode === "B" ? "CENTRAL RAY" : current.mode === "C" ? "EXPOSURE CONSOLE" : current.mode === "P" ? `POSITION RECALL · ${deck.length} POSES` : "SCENARIO CARD";
  return (
    <Shell>
      <div className="study-top">
        <Link to="/" className="back-link">← กลับ</Link>
        <div className="study-progress">
          <span>{String(index + 1).padStart(2, "0")} <i>/</i> {String(deck.length).padStart(2, "0")}</span>
          <div><i style={{ width: `${((index + 1) / deck.length) * 100}%` }} /></div>
        </div>
        <span className="eyebrow">{meta.title.toUpperCase()} · {modeName}{mode === "MIX" ? " · MIX ROUND" : ""}</span>
      </div>
      <div className={`study-layout ${current.mode === "P" ? "position-drill-layout" : ""}`}>
        <section className="question-col">
          {current.mode !== "P" && (
            <div className="question-meta">
              <span>{p.section} · {sourcePageLabel(p)}</span>
              <span className="region-chip">{regions.find((r) => r.id === p.region)?.label.toUpperCase()}</span>
            </div>
          )}
          {current.mode === "P" && (
            <>
              <div className="position-prompt">
                <div className="eyebrow">NAME FIRST · {meta.title.toUpperCase()}</div>
                <div className="position-prompt-body">
                  <span className="position-prompt-icon" aria-hidden="true">↗</span>
                  <div className="eyebrow">คิดท่าจากชื่อ</div>
                  <h1 className="display">{p.name}</h1>
                  <p>{meta.limb === "lower" ? "นึกภาพการจัดวางขาและเท้าให้ได้ก่อน แล้วค่อยเปิดดูเฉลย" : "นึกภาพการวางแขนและมือให้ได้ก่อน แล้วค่อยเปิดดูเฉลย"}</p>
                </div>
              </div>
              {!shown ? (
                <button className="button primary position-reveal" onClick={() => setShown(true)}>ดูเฉลยการจัดท่า <Glyph name="→" /></button>
              ) : (
                <>
                  <div className="photo-frame position-photo">
                    <div className="frame-label">
                      <span>{positionImageLabel(p)}</span>
                      <span>{p.section} · {sourcePageLabel(p)}</span>
                    </div>
                    <img src={asset(p.images.photo)} alt={`ภาพตัวอย่างการจัดท่า ${p.name}`} />
                  </div>
                  <article className="position-instruction">
                    <div className="eyebrow">POSITIONING · อ้างอิงตามสไลด์</div>
                    <h2>การจัดท่า</h2>
                    <p>{p.positioningTh}</p>
                    {p.tipTh && <p className="position-note">{p.tipTh}</p>}
                  </article>
                  <PositioningAnswer position={p} />
                  <XrayReveal position={p} />
                  {!grade ? (
                    <div className="position-rating">
                      <div>
                        <div className="eyebrow">SELF CHECK</div>
                        <strong>นึกท่าได้แค่ไหน?</strong>
                      </div>
                      <div className="position-rating-buttons">
                        <button className="rate-again" onClick={() => { setAnswerText("บันทึกไว้ให้กลับมาทวนท่านี้อีกครั้ง"); record("again", false); }}>ต้องทวน</button>
                        <button className="rate-hard" onClick={() => { setAnswerText("บันทึกว่าพอจำได้ · กลับมาฝึกซ้ำได้"); record("hard", false); }}>พอจำได้</button>
                        <button className="rate-good" onClick={() => { setAnswerText("บันทึกว่าจำท่านี้ได้แล้ว"); record("good", true); }}>จำได้แม่น</button>
                      </div>
                    </div>
                  ) : (
                    <div className={`feedback ${grade === "good" ? "good" : grade === "hard" ? "near" : "bad"}`}>
                      <span className="feedback-mark">{grade === "good" ? "✓" : grade === "hard" ? "~" : "↻"}</span>
                      <div>
                        <strong>{answerText}</strong>
                        <div className="answer-name">คำตอบอ้างอิงจากสไลด์ · {p.section} · หน้า {p.page}</div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </>
          )}
          {current.mode === "A" && (
            <>
              <div className="question-title">
                <div className="eyebrow">LOOK AT THE IMAGE</div>
                <h1 className="display">ท่านี้จัดท่าแบบไหน?</h1>
              </div>
              <div className="photo-frame">
                <div className="frame-label">
                  <span>{positionImageLabel(p)}</span>
                  <span>NO ANSWER LABELS</span>
                </div>
                <img src={asset(p.images.photo)} alt="ภาพประกอบการจัดท่าจากเอกสารเรียน" />
                <div className="frame-bottom">
                  <span>{p.section} · p.{String(p.page).padStart(2, "0")}</span>
                  <span>COLLIMATE / IMAGE 01</span>
                </div>
              </div>
              {hint && <p className="hint-box">ใบ้: โซน {regions.find((r) => r.id === p.region)?.label} · ตอบแล้วนับเป็นฝึกแบบเกือบ</p>}
              {!isHard && (
                <div className="answer-grid">
                  {optionsA.map((o, i) => (
                    <button key={o.id} className={`choice ${selected === o.id ? (o.id === p.id ? "correct" : "incorrect") : ""}`} disabled={Boolean(grade)} onClick={() => chooseName(o.id)}>
                      <span className="choice-key">0{i + 1}</span>
                      {o.name}
                      {selected === o.id && <b>{o.id === p.id ? "✓" : "×"}</b>}
                    </button>
                  ))}
                </div>
              )}
              {isHard && (
                <div className="hard-answer">
                  {!shown ? (
                    <button className="button primary" onClick={() => setShown(true)}>พลิกดูคำตอบ <span>Space</span></button>
                  ) : (
                    <div className="reveal">
                      <span>เฉลย</span>
                      <strong>{p.name}</strong>
                      <div className="rating-row">
                        <button onClick={() => record("again", false)}>ไม่รู้ · 1</button>
                        <button onClick={() => record("hard", false)}>เกือบ · 2</button>
                        <button onClick={() => record("good", true)}>รู้แล้ว · 3</button>
                      </div>
                    </div>
                  )}
                </div>
              )}
              {grade && (
                <div className={`feedback ${grade === "good" ? "good" : grade === "hard" ? "near" : "bad"}`}>
                  <span className="feedback-mark">{grade === "good" ? "✓" : grade === "hard" ? "≈" : "×"}</span>
                  <div>
                    <strong>{answerText}</strong>
                    <div className="answer-name">{p.name}</div>
                  </div>
                </div>
              )}
              {grade && <><PositioningAnswer position={p} /><XrayReveal position={p} /></>}
            </>
          )}
          {current.mode === "B" && (
            <>
              <div className="question-title">
                <div className="eyebrow">LANDMARK CHECK · {meta.title.toUpperCase()}</div>
                <h1 className="display">Central ray ลงจุดไหน?</h1>
                <p>{p.name}</p>
              </div>
              <div className="photo-frame cr-photo">
                <div className="frame-label">
                  <span>{positionImageLabel(p)}</span>
                  <span>อ้างอิง PDF · p.{p.page}</span>
                </div>
                <img src={asset(p.images.crDiagram || p.images.photoClean || p.images.photo)} alt="ภาพท่าทางสำหรับทบทวนจุด central ray" />
                <div className="cr-question">
                  <Glyph name="⊕" />
                  <span>เล็ง CR ที่ landmark ใด?</span>
                  <small>เลือกคำตอบที่ตรงกับท่านี้</small>
                </div>
              </div>
              <div className="answer-grid">
                {landmarkOptions.map((l, i) => (
                  <button key={l} className={`choice ${selected === l ? (p.cr?.landmarks.includes(l) ? "correct" : "incorrect") : ""}`} disabled={Boolean(grade)} onClick={() => setSelected(l)}>
                    <span className="choice-key">0{i + 1}</span>
                    {landmarkLabels[l]}
                  </button>
                ))}
              </div>
              {answerAngles.length > 0 && (
                <div className="angle-check">
                  <strong>มุมหลอด / แนวลำรังสี</strong>
                  <div className="chip-row">
                    {answerAngles.map((a) => (
                      <button key={`${a.deg}-${a.toward}`} className={`chip ${crAngle === a.deg && crDirection === a.toward ? "selected" : ""}`} disabled={Boolean(grade)} onClick={() => { setCrAngle(a.deg); setCrDirection(a.toward); }}>
                        {angleText(a)}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {!grade && (
                <button className="button primary submit-wide" disabled={!selected || (answerAngles.length > 0 && (!crAngle || !crDirection))} onClick={submitLandmark}>
                  ตรวจคำตอบ <Glyph name="→" />
                </button>
              )}
              {grade && (
                <div className={`feedback ${grade === "good" ? "good" : "bad"}`}>
                  <span className="feedback-mark">{grade === "good" ? "✓" : "×"}</span>
                  <div>
                    <strong>{answerText}</strong>
                    <div className="answer-name">{p.cr?.textTh}</div>
                  </div>
                </div>
              )}
              {grade && <><PositioningAnswer position={p} /><XrayReveal position={p} /></>}
            </>
          )}
          {current.mode === "C" && p.exposure && (
            <>
              <div className="question-title">
                <div className="eyebrow">EXPOSURE CONSOLE · {meta.title.toUpperCase()}</div>
                <h1 className="display">ตั้งค่าเครื่องสำหรับท่านี้</h1>
                <p>{p.name}</p>
              </div>
              <div className="photo-frame compact-position-photo">
                <div className="frame-label">
                  <span>{positionImageLabel(p)}</span>
                  <span>{p.section} · {sourcePageLabel(p)}</span>
                </div>
                <img src={asset(p.images.photo)} alt={`ภาพประกอบท่า ${p.name}`} loading="lazy" />
              </div>
              <div className="console-card">
                <div className="console-top">
                  <span>XR / CONTROL PANEL</span>
                  <span className={prep ? "ready" : "standby"}><i /> {prep ? "READY TO EXPOSE" : "STANDBY"}</span>
                </div>
                <div className="kvp-control">
                  <label>kVp</label>
                  <div className="stepper">
                    <button disabled={Boolean(grade)} onClick={() => setTech((t) => ({ ...t, kVp: Math.max(36, t.kVp - 1) }))}>−</button>
                    <input aria-label="kVp" type="number" min="36" max="90" step="1" value={tech.kVp} disabled={Boolean(grade)} onChange={(e) => setTech((t) => ({ ...t, kVp: Number(e.target.value) }))} />
                    <button disabled={Boolean(grade)} onClick={() => setTech((t) => ({ ...t, kVp: Math.min(90, t.kVp + 1) }))}>+</button>
                  </div>
                  <div className="quick-values">
                    {[40, 42, 44, 46, 48, 50, 52, 54, 55, 56, 58, 60, 62, 64, 66, 68, 70, 72, 75, 80].map((v) => (
                      <button key={v} className={tech.kVp === v ? "selected" : ""} disabled={Boolean(grade)} onClick={() => setTech((t) => ({ ...t, kVp: v }))}>{v}</button>
                    ))}
                  </div>
                </div>
                <div className="control-row">
                  <div>
                    <label>mAs</label>
                    <div className="chip-row">
                      {[2, 3, 4, 5, 6, 8, 10, 16, 18, 20].map((v) => (
                        <button key={v} className={`chip ${tech.mAs === v ? "selected" : ""}`} disabled={Boolean(grade)} onClick={() => setTech((t) => ({ ...t, mAs: v }))}>{v}</button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label>SID</label>
                    {p.exposure.sidInch === null ? (
                      <span className="static-value">ไม่ระบุในสไลด์</span>
                    ) : (
                      <div className="chip-row">
                        {[40, 72].map((v) => (
                          <button key={v} className={`chip ${tech.sidInch === v ? "selected" : ""}`} disabled={Boolean(grade)} onClick={() => setTech((t) => ({ ...t, sidInch: v }))}>{v}″</button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="control-row">
                  <div>
                    <label>Grid</label>
                    <div className="chip-row">
                      <button className={`chip ${!tech.grid ? "selected" : ""}`} disabled={Boolean(grade)} onClick={() => setTech((t) => ({ ...t, grid: false }))}>OFF</button>
                      <button className={`chip ${tech.grid ? "selected" : ""}`} disabled={Boolean(grade)} onClick={() => setTech((t) => ({ ...t, grid: true }))}>ON</button>
                    </div>
                    {p.exposure.grid === null && (
                      <small className="setting-hint">{p.exposure.gridNoteTh || "สไลด์อนุญาตให้เลือกใช้หรือไม่ใช้ก็ได้"}</small>
                    )}
                  </div>
                  <div>
                    <label>หลอดเอียง / ทิศทาง</label>
                    <div className="chip-row angle-options">
                      {expectedAngles.map((a) => (
                        <button key={`${a.deg}-${a.toward}`} className={`chip ${tech.angle === a.deg && tech.direction === a.toward ? "selected" : ""}`} disabled={Boolean(grade)} onClick={() => setTech((t) => ({ ...t, angle: a.deg, direction: a.toward }))}>
                          {angleText(a)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                {!grade && (
                  <button className={`button expose-button ${prep ? "prep" : ""}`} onClick={() => { if (!prep) setPrep(true); else submitExposure(); }}>
                    <span>{prep ? "READY · EXPOSE" : "PREP · เตรียมถ่าย"}</span>
                    <b>{prep ? "กดอีกครั้งเพื่อ expose" : "→"}</b>
                  </button>
                )}
                {grade && (
                  <div className={`feedback ${grade === "good" ? "good" : near ? "near" : "bad"}`}>
                    <span className="feedback-mark">{grade === "good" ? "✓" : near ? "≈" : "×"}</span>
                    <div>
                      <strong>{answerText}</strong>
                      <div className="answer-name">
                        kVp {valueLabel(p.exposure.kVp)} · {valueLabel(p.exposure.mAs)} mAs · SID {sidLabel(p.exposure.sidInch)} · {gridLabel(p.exposure.grid, p.exposure.gridNoteTh)}
                        {p.cr?.angle ? ` · ${angleText(p.cr.angle)}` : " · ตั้งฉาก"}
                      </div>
                      <div className="check-list">
                        {Object.entries(gradeExposure(tech, p.exposure, p.cr?.angle, p.cr?.angleOptions).checks)
                          .filter(([k]) => k !== "SID" || p.exposure?.sidInch !== null)
                          .map(([k, v]) => (
                            <span key={k} className={v ? "ok" : "no"}>{v ? "✓" : "×"} {k}</span>
                          ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
              {grade && <><PositioningAnswer position={p} /><XrayReveal position={p} /></>}
              <div className="kvp-note">
                <span>COURSE VALUE</span>
                <p>เฉลยจาก {sourcePageLabel(p)} · {p.section}</p>
              </div>
            </>
          )}
          {current.mode === "S" && current.scenario && (
            <>
              <div className="question-title">
                <div className="eyebrow">SCENARIO / COURSE SLIDE</div>
                <h1 className="display">สถานการณ์จัดท่า</h1>
              </div>
              <div className="scenario-panel">
                <img src={asset(p.images.photo)} alt="ภาพประกอบท่าที่เกี่ยวข้องกับสถานการณ์" />
                <div className="scenario-copy">
                  <span>{regions.find((r) => r.id === p.region)?.label.toUpperCase()} · SCENARIO</span>
                  <h2>{current.scenario.prompt}</h2>
                </div>
              </div>
              <div className="answer-grid">
                {current.scenario.options.map((o, i) => (
                  <button key={o} className={`choice ${selected === o ? (o === current.scenario?.answer ? "correct" : "incorrect") : ""}`} disabled={Boolean(grade)} onClick={() => chooseScenario(o)}>
                    <span className="choice-key">0{i + 1}</span>
                    {o}
                  </button>
                ))}
              </div>
              {grade && (
                <div className={`feedback ${grade === "good" ? "good" : "bad"}`}>
                  <span className="feedback-mark">{grade === "good" ? "✓" : "×"}</span>
                  <div>
                    <strong>{answerText}</strong>
                    <div className="answer-name">คำตอบ: {current.scenario.answer}</div>
                  </div>
                </div>
              )}
            </>
          )}
          <div className="study-footer">
            <span>{current.mode === "P" ? <>คีย์ลัด <kbd>Space</kbd> เปิดเฉลย · <kbd>1</kbd>/<kbd>2</kbd>/<kbd>3</kbd> ประเมิน · <kbd>Esc</kbd> ออก</> : <>คีย์ลัด <kbd>H</kbd> ใบ้ · <kbd>Esc</kbd> ออก</>}</span>
            {grade && <button className="button primary" onClick={next}>ข้อต่อไป <Glyph name="→" /></button>}
          </div>
        </section>
        <aside className="study-aside">
          <div className="aside-card">
            <div className="eyebrow">POSITION INDEX</div>
            <strong>{p.section}</strong>
            <span>{meta.title.toUpperCase()} · PDF p.{p.page} / {meta.totalPages}</span>
            <div className="aside-line" />
            <span className="aside-count">{positions.filter((x) => x.chapter === chapter && x.region === p.region).length}<small> views ในโซน {p.region}</small></span>
            <p>อ้างอิงสไลด์ PDF หน้า {p.page} · เฉลยค่าหลังตอบ</p>
          </div>
          <div className="aside-card keyboard-card">
            <div className="eyebrow">SESSION</div>
            <div className="keyrow"><kbd>Space</kbd><span>พลิกดูเฉลย (โหมดจำ)</span></div>
            <div className="keyrow"><kbd>1</kbd><kbd>2</kbd><kbd>3</kbd><span>ให้คะแนน</span></div>
            <div className="keyrow"><kbd>Enter</kbd><span>ไปข้อถัดไป</span></div>
          </div>
          <Link to={`/atlas?chapter=${chapter}`} className="aside-link">ดูรายละเอียดท่านี้ใน Atlas ↗</Link>
        </aside>
      </div>
    </Shell>
  );
}

function Report() {
  let report: { total: number; correct: number; answers: { id: string; mode: string; ok: boolean; name?: string }[]; seconds: number; wrongOnly: boolean; chapter?: Chapter } = {
    total: 0,
    correct: 0,
    answers: [],
    seconds: 0,
    wrongOnly: false,
  };
  try {
    report = JSON.parse(sessionStorage.getItem("collimate-report") || "null") || report;
  } catch {}
  const misses = report.answers.filter((a) => !a.ok);
  const score = report.total ? Math.round((report.correct / report.total) * 100) : 0;
  const retryChapter = chapterMeta(report.chapter || readSettings().chapter).id;
  return (
    <Shell>
      <div className="report-sheet">
        <div className="report-head">
          <div>
            <div className="eyebrow">RADIOLOGY REVIEW / SESSION REPORT</div>
            <h1 className="display">ใบบันทึกผล</h1>
          </div>
          <span className="report-stamp">{new Date().toLocaleDateString("th-TH")}</span>
        </div>
        <div className="report-findings">
          <span>FINDINGS</span>
          <strong>{report.correct}<small> / {report.total}</small></strong>
          <span>ตอบตรงตามเฉลย · {Math.floor(report.seconds / 60)}:{String(report.seconds % 60).padStart(2, "0")} นาที</span>
          <div className="score-bar"><i style={{ width: `${score}%` }} /></div>
          <b>{score}%</b>
        </div>
        <div className="report-grid">
          <div>
            <div className="eyebrow">IMPRESSION</div>
            <h2>{score >= 85 ? "แน่นดีแล้ว" : score >= 60 ? "ใกล้แม่นแล้ว" : "ถึงเวลาทวนอีกรอบ"}</h2>
            <p>ข้อที่พลาด {misses.length} ข้อ · ความคืบหน้าถูกบันทึกในเบราว์เซอร์นี้</p>
          </div>
          <div className="report-misses">
            <div className="eyebrow">RECOMMENDATION</div>
            {misses.length ? misses.slice(0, 8).map((a, i) => (
              <div className="miss-row" key={`${a.id}-${i}`}>
                <span>{a.mode}</span>
                <strong>{a.name || positions.find((p) => p.id === a.id)?.name}</strong>
              </div>
            )) : <p>ไม่มีข้อที่ตอบผิดในรอบนี้</p>}
          </div>
        </div>
        <div className="report-actions">
          <Link className="button primary" to={`/study?mode=MIX&wrong=1&chapter=${retryChapter}`}>ทวนข้อที่พลาด ({misses.length}) ↗</Link>
          <Link className="button ghost" to="/">กลับหน้าหลัก</Link>
        </div>
      </div>
    </Shell>
  );
}

function Atlas() {
  const [params, setParams] = useSearchParams();
  const meta = chapterMeta(params.get("chapter") || readSettings().chapter);
  const chapter = meta.id;
  const [region, setRegion] = useState("all");
  const [selected, setSelected] = useState<Position | null>(null);
  const chapterRows = positions.filter((p) => p.chapter === chapter);
  const chapterRegions = regions.filter((r) => chapterRows.some((p) => p.region === r.id));
  const rows = chapterRows.filter((p) => region === "all" || p.region === region);
  const chooseChapter = (next: Chapter) => {
    const query = new URLSearchParams(params);
    query.set("chapter", next);
    setParams(query);
    setRegion("all");
    setSelected(null);
  };
  return (
    <Shell>
      <section className="page-heading">
        <div>
          <div className="eyebrow">POSITION ATLAS / {meta.title.toUpperCase()}</div>
          <h1 className="display">แผนที่ท่าถ่ายภาพ</h1>
          <p>รวม {chapterRows.length} ท่าจากสไลด์ในบท {meta.title} · แตะการ์ดเพื่อดูการจัดท่า CR และ Exposure</p>
        </div>
        <span className="large-index">{chapterRows.length}<small>views</small></span>
      </section>
      <div className="atlas-chapters" role="group" aria-label="เลือกบทใน Atlas">
        {chapterOptions.map((c) => (
          <button key={c.id} type="button" className={chapter === c.id ? "selected" : ""} aria-pressed={chapter === c.id} onClick={() => chooseChapter(c.id)}>
            {c.title}
            <small>{positions.filter((p) => p.chapter === c.id).length} ท่า</small>
          </button>
        ))}
      </div>
      <div className="filter-row">
        <button className={region === "all" ? "selected" : ""} onClick={() => setRegion("all")}>ทั้งหมด <small>{chapterRows.length}</small></button>
        {chapterRegions.map((r) => (
          <button key={r.id} className={region === r.id ? "selected" : ""} onClick={() => setRegion(r.id)}>
            {r.label}<small>{chapterRows.filter((p) => p.region === r.id).length}</small>
          </button>
        ))}
      </div>
      <div className="atlas-grid">
        {rows.map((p, i) => (
          <button className="atlas-card" key={p.id} onClick={() => setSelected(p)}>
            <div className="atlas-image">
              <img src={asset(p.images.photo)} alt="" loading="lazy" />
              <span>{positionImageLabel(p)}</span>
              <b>{String(i + 1).padStart(2, "0")}</b>
            </div>
            <div className="atlas-text">
              <small>{p.section} · {sourcePageLabel(p)}</small>
              <strong>{p.name}</strong>
              <span>{p.cr?.textTh || "หน้าเอกสารไม่มีค่า CR ระบุ"}</span>
            </div>
          </button>
        ))}
      </div>
      {selected && (
        <div className="modal-backdrop" role="presentation" onClick={() => setSelected(null)}>
          <section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)} aria-label="ปิด">×</button>
            <div className="detail-image">
              <img src={asset(selected.images.photo)} alt={`ภาพประกอบ ${selected.name}`} />
            </div>
            <div className="detail-content">
              <div className="eyebrow">{chapterMeta(selected.chapter).title.toUpperCase()} · {selected.section} · {sourcePageLabel(selected)}</div>
              <h2 id="detail-title" className="display">{selected.name}</h2>
              <h3>การจัดท่า</h3>
              <p>{selected.positioningTh}</p>
              {selected.tipTh && <><h3>ชื่อเรียก / หมายเหตุจากสไลด์</h3><p>{selected.tipTh}</p></>}
              <PositioningAnswer position={selected} />
              <XrayReveal position={selected} />
              <Link className="button primary" to={`/study?mode=A&chapter=${selected.chapter}&region=${selected.region}`}>ฝึกท่านี้ในโหมด A →</Link>
            </div>
          </section>
        </div>
      )}
    </Shell>
  );
}

function Settings() {
  const [settings, setSettings] = useState(readSettings);
  const [msg, setMsg] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const update = (p: Partial<Settings>) => setSettings((s) => {
    const next = { ...s, ...p };
    localStorage.setItem(STORE_SETTINGS, JSON.stringify(next));
    return next;
  });
  const save = () => {
    const blob = new Blob([exportProgress()], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `collimate-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    setMsg("ดาวน์โหลดไฟล์สำรองแล้ว");
  };
  const load = async (f: File) => {
    try {
      importProgress(await f.text());
      setMsg("นำเข้าความคืบหน้าแล้ว");
    } catch {
      setMsg("อ่านไฟล์ไม่ได้ · กรุณาเลือกไฟล์สำรอง Collimate");
    }
  };
  return (
    <Shell>
      <section className="page-heading">
        <div>
          <div className="eyebrow">PREFERENCES / LOCAL DATA</div>
          <h1 className="display">ตั้งค่า</h1>
          <p>ปรับรูปแบบการฝึก และสำรองข้อมูลที่เก็บไว้ในเครื่องนี้</p>
        </div>
        <span className="large-index">⚙</span>
      </section>
      <div className="settings-layout">
        <section className="settings-card">
          <div className="eyebrow">STUDY SESSION</div>
          <label className="setting-row">
            <span><strong>บทที่ฝึก</strong><small>ตั้งบทเริ่มต้นบนหน้าหลัก</small></span>
            <select value={settings.chapter} onChange={(e) => update({ chapter: e.target.value as Chapter })}>
              {chapterOptions.map((c) => (
                <option key={c.id} value={c.id}>{c.title} · {positions.filter((p) => p.chapter === c.id).length} ท่า</option>
              ))}
            </select>
          </label>
          <label className="setting-row">
            <span><strong>จำนวนการ์ดต่อรอบ</strong><small>ใช้กับหน้าเริ่มต้นและ MIX</small></span>
            <select value={settings.sessionSize} onChange={(e) => update({ sessionSize: Number(e.target.value) })}>
              {[10, 20, 30].map((n) => <option key={n} value={n}>{n} ใบ</option>)}
            </select>
          </label>
          <label className="setting-row">
            <span><strong>โหมดจำชื่อท่า</strong><small>ซ่อนตัวเลือก แล้วพลิกดูเฉลยเอง</small></span>
            <input type="checkbox" checked={settings.hardMode} onChange={(e) => update({ hardMode: e.target.checked })} />
          </label>
          <label className="setting-row">
            <span><strong>สุ่มลำดับท่า</strong><small>สุ่มลำดับการ์ดในแต่ละรอบฝึก</small></span>
            <input type="checkbox" checked={settings.shuffleCards} onChange={(e) => update({ shuffleCards: e.target.checked })} />
          </label>
          <label className="setting-row">
            <span><strong>เสียงประกอบ</strong><small>ค่าเริ่มต้นปิดเสียง</small></span>
            <input type="checkbox" checked={settings.sound} onChange={(e) => update({ sound: e.target.checked })} />
          </label>
          <div className="setting-row">
            <span><strong>ภาพประกอบ</strong><small>ภาพถ่ายการจัดท่าเป็นชุดหลัก</small></span>
            <span className="static-value">POSITIONING PHOTO</span>
          </div>
        </section>
        <section className="settings-card">
          <div className="eyebrow">PROGRESS BACKUP</div>
          <h2>ข้อมูลอยู่ในเบราว์เซอร์นี้</h2>
          <p>ความคืบหน้าจะไม่ส่งขึ้นเซิร์ฟเวอร์ · ดาวน์โหลดไฟล์ JSON เพื่อย้ายเครื่องหรือเก็บสำรอง</p>
          <div className="button-row">
            <button className="button primary" onClick={save}>ดาวน์โหลดสำรอง</button>
            <button className="button ghost" onClick={() => fileRef.current?.click()}>นำเข้าไฟล์ JSON</button>
            <input ref={fileRef} hidden type="file" accept="application/json,.json" onChange={(e) => e.target.files?.[0] && load(e.target.files[0])} />
          </div>
          <button className="danger-link" onClick={() => { if (confirm("ลบความคืบหน้าการทบทวนทั้งหมดจากเบราว์เซอร์นี้?")) { clearProgress(); setMsg("ลบความคืบหน้าแล้ว"); } }}>ล้างความคืบหน้าทั้งหมด</button>
          {msg && <p className="inline-msg" role="status">{msg}</p>}
        </section>
      </div>
      <div className="privacy-note">
        <Glyph name="⌑" />
        <p><strong>โหมดส่วนตัว</strong><br />แอปบันทึกผลไว้ในอุปกรณ์ของคุณเท่านั้น ไม่ต้องสมัครสมาชิกหรือส่งข้อมูลออกไป</p>
      </div>
    </Shell>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomeMap />} />
        <Route path="/study" element={<Study />} />
        <Route path="/report" element={<Report />} />
        <Route path="/atlas" element={<Atlas />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<HomeMap />} />
      </Routes>
    </HashRouter>
  );
}
