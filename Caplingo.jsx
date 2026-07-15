import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import {
  Play, Pause, Upload, Wand2, Type, Mic, Languages, Sparkles, Film, Music,
  Scissors, SlidersHorizontal, Download, Check, ChevronRight, ChevronDown,
  ArrowRight, LogOut, User, Settings, LayoutGrid, FolderOpen, Plus, X,
  Search, Sun, Moon, Star, Zap, Clock, Volume2, Image as ImageIcon, Layers,
  Palette, Menu, Eye, EyeOff, Mail, Lock, CheckCircle2, Loader2, Captions,
  AudioLines, Highlighter, Smile, Users, Gauge, ShieldCheck, Cloud,
  MonitorPlay, Undo2, Redo2, Save, Share2, Instagram, Youtube, ThumbsUp,
  Sticker, Filter, Split, Crop, Rewind, FastForward, ChevronLeft,
  MessageSquareQuote, Globe2, TrendingUp, Trash2, Copy, PenLine
} from "lucide-react";

/* ============================== TOKENS ============================== */

const C = {
  dark: {
    bg: "#0A0B0F",
    bgElevated: "#121319",
    bgCard: "#15161D",
    bgCard2: "#1B1C24",
    border: "#25262F",
    borderSoft: "#1D1E27",
    text: "#F3F4F6",
    textMuted: "#9395A1",
    textFaint: "#5C5E69",
    accent: "#E8FF4D",
    accentDim: "#B9CC30",
    violet: "#8B5CF6",
    coral: "#FF6B6B",
    teal: "#3FE0C5",
    success: "#4ADE80",
  },
  light: {
    bg: "#F6F6F3",
    bgElevated: "#FFFFFF",
    bgCard: "#FFFFFF",
    bgCard2: "#F0F0EC",
    border: "#E4E4DE",
    borderSoft: "#ECECE6",
    text: "#15161D",
    textMuted: "#63656F",
    textFaint: "#9698A0",
    accent: "#CFE300",
    accentDim: "#A6B800",
    violet: "#7C3AED",
    coral: "#EF4444",
    teal: "#0FA88F",
    success: "#16A34A",
  },
};

const FONT_DISPLAY = "'Space Grotesk', sans-serif";
const FONT_BODY = "'Inter', sans-serif";
const FONT_MONO = "'JetBrains Mono', monospace";

/* ============================== DATA ============================== */

const LANGUAGES = [
  { code: "en", label: "English", native: "English" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
  { code: "hinglish", label: "Hinglish", native: "Hinglish" },
  { code: "kn", label: "Kannada", native: "ಕನ್ನಡ" },
  { code: "mr", label: "Marathi", native: "मराठी" },
  { code: "te", label: "Telugu", native: "తెలుగు" },
  { code: "ta", label: "Tamil", native: "தமிழ்" },
  { code: "ur", label: "Urdu", native: "اردو" },
];

const HERO_PHRASES = [
  { lang: "EN", text: "your voice, now viral captions" },
  { lang: "HI", text: "आपकी आवाज़, अब वायरल कैप्शन" },
  { lang: "HINGLISH", text: "aapki awaaz, ab viral caption" },
  { lang: "TA", text: "உங்கள் குரல், இப்போது வைரல் தலைப்புகள்" },
  { lang: "KN", text: "ನಿಮ್ಮ ಧ್ವನಿ, ಈಗ ವೈರಲ್ ಶೀರ್ಷಿಕೆಗಳು" },
  { lang: "TE", text: "మీ వాయిస్, ఇప్పుడు వైరల్ క్యాప్షన్స్" },
  { lang: "MR", text: "आपला आवाज, आता व्हायरल कॅप्शन" },
  { lang: "UR", text: "آپ کی آواز، اب وائرل کیپشنز" },
];

const MOCK_SENTENCES = {
  en: "Welcome back to the channel today we are talking about something that changed my whole routine completely",
  hi: "स्वागत है दोस्तों आज हम बात करेंगे एक ऐसे टॉपिक की जिसने मेरी जिंदगी बदल दी",
  hinglish: "Guys aaj ka video bahut special hai kyunki hum baat karenge ek amazing topic ke baare mein",
  kn: "ಸ್ವಾಗತ ಸ್ನೇಹಿತರೇ ಇಂದು ನಾವು ನನ್ನ ಜೀವನವನ್ನು ಬದಲಾಯಿಸಿದ ವಿಷಯದ ಬಗ್ಗೆ ಮಾತನಾಡುತ್ತೇವೆ",
  mr: "मित्रांनो स्वागत आहे आज आपण अशा विषयावर बोलणार आहोत ज्याने माझं आयुष्य बदललं",
  te: "స్వాగతం మిత్రులారా ఈ రోజు నా జీవితాన్ని మార్చిన అంశం గురించి మాట్లాడుకుందాం",
  ta: "வரவேற்கிறேன் நண்பர்களே இன்று என் வாழ்க்கையை மாற்றிய விஷயத்தைப் பற்றி பேசுவோம்",
  ur: "خوش آمدید دوستو آج ہم ایک ایسے موضوع پر بات کریں گے جس نے میری زندگی بدل دی",
};

function generateMockTranscript(langCode, durationSec = 42) {
  const base = MOCK_SENTENCES[langCode] || MOCK_SENTENCES.en;
  const pool = (base + " " + MOCK_SENTENCES.en).split(" ");
  const totalWords = Math.max(40, Math.round(durationSec * 2.4));
  const words = [];
  let t = 0.3;
  for (let i = 0; i < totalWords; i++) {
    const w = pool[i % pool.length];
    const dur = 0.22 + Math.random() * 0.22;
    words.push({ text: w, start: +t.toFixed(2), end: +(t + dur).toFixed(2) });
    t += dur + (Math.random() < 0.12 ? 0.35 : 0.04);
  }
  // group into segments of ~7 words
  const segments = [];
  for (let i = 0; i < words.length; i += 7) {
    const chunk = words.slice(i, i + 7);
    segments.push({
      id: "seg-" + i,
      speaker: (Math.floor(i / 14) % 2 === 0) ? "Speaker 1" : "Speaker 2",
      start: chunk[0].start,
      end: chunk[chunk.length - 1].end,
      words: chunk,
      emotion: ["neutral", "excited", "curious", "emphatic"][Math.floor(Math.random() * 4)],
    });
  }
  return segments;
}

const CAPTION_STYLES = [
  { id: "viral-pop", name: "Viral Pop", cat: "Trending", fontFamily: FONT_DISPLAY, fontWeight: 800, size: 34, color: "#FFFFFF", highlight: "#E8FF4D", bg: "none", stroke: 3, strokeColor: "#000000", shadow: true, anim: "pop", pos: "bottom", upper: true },
  { id: "yt-shorts", name: "YouTube Shorts", cat: "Trending", fontFamily: FONT_DISPLAY, fontWeight: 700, size: 30, color: "#FFFFFF", highlight: "#FF3B3B", bg: "rgba(0,0,0,0.55)", stroke: 0, strokeColor: "#000", shadow: true, anim: "word", pos: "middle", upper: false },
  { id: "reels-min", name: "Reels Minimal", cat: "Trending", fontFamily: FONT_BODY, fontWeight: 600, size: 26, color: "#FFFFFF", highlight: "#FFFFFF", bg: "rgba(20,20,20,0.35)", stroke: 0, strokeColor: "#000", shadow: false, anim: "fade", pos: "bottom", upper: false },
  { id: "tiktok-neon", name: "TikTok Neon", cat: "Trending", fontFamily: FONT_DISPLAY, fontWeight: 800, size: 32, color: "#FFFFFF", highlight: "#8B5CF6", bg: "none", stroke: 2, strokeColor: "#8B5CF6", shadow: true, anim: "bounce", pos: "middle", upper: true },
  { id: "gaming", name: "Gaming Combo", cat: "Niche", fontFamily: FONT_DISPLAY, fontWeight: 900, size: 30, color: "#3FE0C5", highlight: "#FFFFFF", bg: "rgba(10,10,15,0.6)", stroke: 3, strokeColor: "#000", shadow: true, anim: "slam", pos: "bottom", upper: true },
  { id: "podcast", name: "Podcast Clean", cat: "Niche", fontFamily: FONT_BODY, fontWeight: 500, size: 24, color: "#F3F4F6", highlight: "#E8FF4D", bg: "rgba(0,0,0,0.5)", stroke: 0, strokeColor: "#000", shadow: false, anim: "fade", pos: "bottom", upper: false },
  { id: "cinematic", name: "Cinematic", cat: "Classic", fontFamily: FONT_BODY, fontWeight: 400, size: 22, color: "#F3F4F6", highlight: "#F3F4F6", bg: "none", stroke: 1, strokeColor: "#000", shadow: true, anim: "fade", pos: "bottom", upper: false },
  { id: "karaoke", name: "Karaoke Bounce", cat: "Classic", fontFamily: FONT_DISPLAY, fontWeight: 700, size: 30, color: "#FFFFFF", highlight: "#E8FF4D", bg: "rgba(0,0,0,0.4)", stroke: 0, strokeColor: "#000", shadow: false, anim: "karaoke", pos: "bottom", upper: false },
  { id: "word-slam", name: "Word Slam", cat: "Trending", fontFamily: FONT_DISPLAY, fontWeight: 900, size: 40, color: "#FFFFFF", highlight: "#FF6B6B", bg: "none", stroke: 4, strokeColor: "#000", shadow: true, anim: "slam", pos: "middle", upper: true },
];

const PLANS = [
  {
    id: "free", name: "Free", price: 0, period: "forever",
    tagline: "Try Caplingo on your next short",
    features: ["3 exports / month", "720p export", "5 caption styles", "Auto language detect", "Caplingo watermark"],
    cta: "Start free",
  },
  {
    id: "creator", name: "Creator", price: 799, period: "month",
    tagline: "For creators posting every week",
    features: ["Unlimited exports", "1080p & 4K export", "All caption styles", "8 Indian languages + Hinglish", "Speaker detection", "No watermark"],
    cta: "Start Creator",
    highlight: true,
  },
  {
    id: "studio", name: "Studio", price: 2499, period: "month",
    tagline: "For teams and agencies",
    features: ["Everything in Creator", "5 team seats", "Priority AI processing", "Brand kit & templates", "Dedicated support"],
    cta: "Start Studio",
  },
];

/* ============================== GLOBAL STYLE ============================== */

function GlobalStyle() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700;800&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');
      * { box-sizing: border-box; }
      html, body { margin: 0; padding: 0; }
      ::-webkit-scrollbar { width: 8px; height: 8px; }
      ::-webkit-scrollbar-track { background: transparent; }
      ::-webkit-scrollbar-thumb { background: #34363f; border-radius: 8px; }
      @keyframes floatSlow { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-14px); } }
      @keyframes pulseGlow { 0%,100% { opacity: 0.55; } 50% { opacity: 1; } }
      @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
      @keyframes popIn { 0% { transform: scale(0.7); opacity: 0; } 60% { transform: scale(1.08); opacity: 1; } 100% { transform: scale(1); } }
      @keyframes bounceWord { 0% { transform: translateY(6px) scale(0.9); opacity: 0.3; } 50% { transform: translateY(-4px) scale(1.05); } 100% { transform: translateY(0) scale(1); opacity: 1; } }
      @keyframes slamWord { 0% { transform: scale(1.6); opacity: 0; filter: blur(4px); } 100% { transform: scale(1); opacity: 1; filter: blur(0); } }
      @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
      @keyframes spin { to { transform: rotate(360deg); } }
      @keyframes fadeUp { 0% { opacity: 0; transform: translateY(10px);} 100% { opacity: 1; transform: translateY(0);} }
      .caplingo-scope { font-family: ${FONT_BODY}; }
      .caplingo-scope h1, .caplingo-scope h2, .caplingo-scope h3, .caplingo-scope .font-display { font-family: ${FONT_DISPLAY}; }
      .caplingo-scope .font-mono { font-family: ${FONT_MONO}; }
      .caplingo-fade-in { animation: fadeUp 0.5s ease both; }
      input:focus, textarea:focus, button:focus, select:focus { outline: none; }
      .focusable:focus-visible { outline: 2px solid #E8FF4D; outline-offset: 2px; }
      @media (prefers-reduced-motion: reduce) {
        * { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
      }
    `}</style>
  );
}

/* ============================== SMALL UI PRIMITIVES ============================== */

function Logo({ t, size = 22 }) {
  return (
    <div className="flex items-center gap-2">
      <div style={{
        width: size + 10, height: size + 10, borderRadius: 9,
        background: t.accent, display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: `0 0 22px ${t.accent}55`
      }}>
        <Captions size={size - 4} color="#0A0B0F" strokeWidth={2.4} />
      </div>
      <span className="font-display" style={{ fontWeight: 700, fontSize: size - 2, color: t.text, letterSpacing: "-0.02em" }}>
        Caplingo
      </span>
    </div>
  );
}

function Btn({ children, variant = "primary", t, onClick, size = "md", icon: Icon, className = "", type = "button", disabled }) {
  const pad = size === "sm" ? "8px 14px" : size === "lg" ? "15px 28px" : "11px 20px";
  const fontSize = size === "sm" ? 13 : size === "lg" ? 16 : 14;
  const base = {
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
    padding: pad, borderRadius: 10, fontWeight: 600, fontSize, cursor: disabled ? "not-allowed" : "pointer",
    border: "1px solid transparent", transition: "all .15s ease", whiteSpace: "nowrap",
    opacity: disabled ? 0.5 : 1,
  };
  let style = { ...base };
  if (variant === "primary") style = { ...style, background: t.accent, color: "#0A0B0F" };
  if (variant === "outline") style = { ...style, background: "transparent", color: t.text, borderColor: t.border };
  if (variant === "ghost") style = { ...style, background: "transparent", color: t.textMuted };
  if (variant === "dark") style = { ...style, background: t.text, color: t.bg };
  if (variant === "danger") style = { ...style, background: "transparent", color: t.coral, borderColor: t.coral + "55" };
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={"focusable " + className}
      style={style}
      onMouseEnter={(e) => { if (!disabled && variant === "primary") e.currentTarget.style.transform = "translateY(-1px)"; if(!disabled && variant==='primary') e.currentTarget.style.boxShadow = `0 6px 20px ${t.accent}44`; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
    >
      {Icon && <Icon size={fontSize + 2} />}
      {children}
    </button>
  );
}

function Badge({ children, t, tone = "default" }) {
  const bg = tone === "accent" ? t.accent + "22" : t.bgCard2;
  const color = tone === "accent" ? t.accent : t.textMuted;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 11px",
      borderRadius: 100, fontSize: 12, fontWeight: 600, background: bg, color, border: `1px solid ${t.border}`
    }}>{children}</span>
  );
}

function Card({ t, children, style, className = "", hover }) {
  return (
    <div
      className={className}
      style={{
        background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16,
        transition: "border-color .15s ease, transform .15s ease", ...style
      }}
      onMouseEnter={(e) => { if (hover) { e.currentTarget.style.borderColor = t.accent + "66"; } }}
      onMouseLeave={(e) => { if (hover) { e.currentTarget.style.borderColor = t.border; } }}
    >
      {children}
    </div>
  );
}

function SectionLabel({ t, children }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
      <div style={{ width: 7, height: 7, borderRadius: 2, background: t.accent, transform: "rotate(45deg)" }} />
      <span style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: "0.14em", color: t.textMuted, textTransform: "uppercase" }}>{children}</span>
    </div>
  );
}

function Field({ t, label, children }) {
  return (
    <label style={{ display: "block", marginBottom: 14 }}>
      <span style={{ display: "block", fontSize: 12.5, fontWeight: 600, color: t.textMuted, marginBottom: 6 }}>{label}</span>
      {children}
    </label>
  );
}

function TextInput({ t, icon: Icon, ...props }) {
  return (
    <div style={{ position: "relative" }}>
      {Icon && <Icon size={16} color={t.textFaint} style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)" }} />}
      <input
        {...props}
        className="focusable"
        style={{
          width: "100%", background: t.bgElevated, border: `1px solid ${t.border}`, borderRadius: 10,
          padding: Icon ? "11px 14px 11px 38px" : "11px 14px", fontSize: 14, color: t.text, fontFamily: FONT_BODY,
        }}
      />
    </div>
  );
}

/* ============================== HERO KARAOKE SIGNATURE ============================== */

function KaraokeHero({ t }) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [wordIdx, setWordIdx] = useState(0);
  const phrase = HERO_PHRASES[phraseIdx];
  const words = phrase.text.split(" ");

  useEffect(() => {
    setWordIdx(0);
    const wordTimer = setInterval(() => {
      setWordIdx((w) => {
        if (w >= words.length - 1) {
          clearInterval(wordTimer);
          return w;
        }
        return w + 1;
      });
    }, 260);
    const nextTimer = setTimeout(() => {
      setPhraseIdx((p) => (p + 1) % HERO_PHRASES.length);
    }, words.length * 260 + 900);
    return () => { clearInterval(wordTimer); clearTimeout(nextTimer); };
    // eslint-disable-next-line
  }, [phraseIdx]);

  return (
    <div style={{
      background: "#0A0B0F", borderRadius: 20, padding: "38px 30px", position: "relative", overflow: "hidden",
      minHeight: 150, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      border: `1px solid ${t.border}`
    }}>
      <div style={{
        position: "absolute", inset: 0,
        background: `radial-gradient(circle at 20% 20%, ${t.accent}18, transparent 45%), radial-gradient(circle at 80% 80%, ${t.violet}22, transparent 45%)`
      }} />
      <span className="font-mono" style={{ position: "relative", fontSize: 11, letterSpacing: "0.2em", color: t.accent, marginBottom: 14, fontWeight: 600 }}>
        {phrase.lang} · LIVE AI CAPTION
      </span>
      <div style={{ position: "relative", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.35em", maxWidth: 640 }}>
        {words.map((w, i) => (
          <span
            key={phraseIdx + "-" + i}
            className="font-display"
            style={{
              fontSize: 26, fontWeight: 700, color: i <= wordIdx ? "#0A0B0F" : "#4b4d57",
              background: i <= wordIdx ? t.accent : "transparent",
              padding: i <= wordIdx ? "2px 8px" : "2px 2px",
              borderRadius: 6,
              transition: "background .15s ease, color .15s ease",
              animation: i === wordIdx ? "bounceWord .3s ease" : "none",
            }}
          >
            {w}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ============================== LANDING PAGE ============================== */

function MarketingNav({ t, dark, setDark, go, page }) {
  const links = [
    { id: "landing", label: "Product" },
    { id: "pricing", label: "Pricing" },
  ];
  return (
    <div style={{ position: "sticky", top: 0, zIndex: 40, background: t.bg + "E6", backdropFilter: "blur(10px)", borderBottom: `1px solid ${t.border}` }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <button onClick={() => go("landing")} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
          <Logo t={t} />
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }} className="hidden md:flex">
          {links.map(l => (
            <button key={l.id} onClick={() => go(l.id)} style={{
              background: "none", border: "none", cursor: "pointer", fontSize: 14.5, fontWeight: 500,
              color: page === l.id ? t.text : t.textMuted
            }}>{l.label}</button>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button onClick={() => setDark(!dark)} className="focusable" style={{
            width: 36, height: 36, borderRadius: 9, border: `1px solid ${t.border}`, background: t.bgCard,
            display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: t.textMuted
          }}>
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <Btn t={t} variant="ghost" onClick={() => go("auth")} size="sm">Log in</Btn>
          <Btn t={t} variant="primary" onClick={() => go("auth")} size="sm" icon={ArrowRight}>Get started</Btn>
        </div>
      </div>
    </div>
  );
}

function LandingPage({ t, dark, go }) {
  const [videoOn, setVideoOn] = useState(true);
  const [wordHi, setWordHi] = useState(0);
  const demoWords = ["this", "editing", "trick", "will", "blow", "your", "mind", "🤯"];

  useEffect(() => {
    const iv = setInterval(() => setWordHi((w) => (w + 1) % demoWords.length), 420);
    return () => clearInterval(iv);
  }, []);

  const features = [
    { icon: Languages, title: "8+ Indian languages", desc: "English, Hindi, Hinglish, Kannada, Marathi, Telugu, Tamil, Urdu — auto-detected from audio, no manual tagging." },
    { icon: Wand2, title: "Word-perfect timing", desc: "Speech-to-text with tight word-level sync, so every caption lands exactly on the beat." },
    { icon: Palette, title: "40+ caption styles", desc: "Viral, Shorts, Reels, TikTok, gaming, podcast and cinematic presets — fully restyleable." },
    { icon: Scissors, title: "Full video editor", desc: "Trim, cut, add music, stickers, transitions and filters without leaving the timeline." },
    { icon: Users, title: "Speaker detection", desc: "Automatically separates voices and labels speakers across interviews and podcasts." },
    { icon: Gauge, title: "Silence removal", desc: "Detects dead air and lets you tighten pacing with one click." },
  ];

  const steps = [
    { label: "Upload", desc: "Drop in a video — any language, any accent.", icon: Upload },
    { label: "Transcribe", desc: "AI detects language and generates word-synced captions.", icon: AudioLines },
    { label: "Style", desc: "Pick a preset or design your own caption look.", icon: Highlighter },
    { label: "Export", desc: "Download in original quality, up to 4K.", icon: Download },
  ];

  return (
    <div style={{ background: t.bg, color: t.text, minHeight: "100vh" }}>
      <MarketingNav t={t} dark={dark} setDark={() => {}} go={go} page="landing" />

      {/* HERO */}
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "64px 24px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 56, alignItems: "center" }} className="hero-grid">
          <div>
            <Badge t={t} tone="accent"><Sparkles size={12} /> AI caption generator for creators</Badge>
            <h1 className="font-display" style={{ fontSize: 54, lineHeight: 1.05, fontWeight: 700, margin: "20px 0 18px", letterSpacing: "-0.02em" }}>
              Turn your voice<br />into <span style={{ color: t.accent }}>viral captions</span>.
            </h1>
            <p style={{ fontSize: 17, color: t.textMuted, lineHeight: 1.6, maxWidth: 480 }}>
              Caplingo transcribes, styles and syncs captions for your videos automatically —
              in English, Hindi, Hinglish, Kannada, Marathi, Telugu, Tamil, Urdu and more.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
              <Btn t={t} variant="primary" size="lg" icon={ArrowRight} onClick={() => go("auth")}>Start captioning free</Btn>
              <Btn t={t} variant="outline" size="lg" icon={Play} onClick={() => go("auth")}>Watch demo</Btn>
            </div>
            <div style={{ display: "flex", gap: 26, marginTop: 34 }}>
              {[["120K+", "creators"], ["4.9★", "avg rating"], ["8", "languages"]].map(([n, l]) => (
                <div key={l}>
                  <div className="font-display" style={{ fontSize: 22, fontWeight: 700 }}>{n}</div>
                  <div style={{ fontSize: 12.5, color: t.textFaint }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* phone mock */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{
              width: 270, height: 540, borderRadius: 34, background: "#0A0B0F", border: "8px solid #1c1d24",
              position: "relative", overflow: "hidden", boxShadow: "0 30px 80px -20px rgba(0,0,0,0.6)",
              animation: "floatSlow 5s ease-in-out infinite"
            }}>
              <div style={{
                position: "absolute", inset: 0,
                background: `linear-gradient(160deg, ${t.violet}55, #0A0B0F 60%, ${t.accent}33)`
              }} />
              <div style={{ position: "absolute", top: 14, left: "50%", transform: "translateX(-50%)", width: 70, height: 18, background: "#000", borderRadius: 20 }} />
              <button onClick={() => setVideoOn(!videoOn)} style={{
                position: "absolute", top: "42%", left: "50%", transform: "translate(-50%,-50%)",
                width: 54, height: 54, borderRadius: "50%", background: "rgba(255,255,255,0.15)",
                border: "1px solid rgba(255,255,255,0.3)", backdropFilter: "blur(4px)",
                display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer"
              }}>
                {videoOn ? <Pause size={20} color="#fff" /> : <Play size={20} color="#fff" />}
              </button>
              <div style={{ position: "absolute", bottom: 60, left: 0, right: 0, textAlign: "center", padding: "0 18px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.3em" }}>
                  {demoWords.map((w, i) => (
                    <span key={i} className="font-display" style={{
                      fontSize: 19, fontWeight: 800, color: i === wordHi ? "#0A0B0F" : "#fff",
                      background: i === wordHi ? t.accent : "transparent",
                      padding: i === wordHi ? "1px 6px" : "1px 1px", borderRadius: 5,
                      textShadow: i === wordHi ? "none" : "0 2px 6px rgba(0,0,0,0.6)"
                    }}>{w}</span>
                  ))}
                </div>
              </div>
              <div style={{ position: "absolute", bottom: 16, left: 18, right: 18, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: "#fff", fontSize: 11, opacity: 0.75 }}>@yourreel · caplingo.ai</span>
                <div style={{ width: 26, height: 26, borderRadius: "50%", background: t.accent }} />
              </div>
            </div>
          </div>
        </div>

        {/* karaoke signature strip */}
        <div style={{ marginTop: 56 }}>
          <KaraokeHero t={t} />
        </div>
      </div>

      {/* LOGOS/LANGUAGE MARQUEE */}
      <div style={{ borderTop: `1px solid ${t.border}`, borderBottom: `1px solid ${t.border}`, padding: "18px 0", overflow: "hidden" }}>
        <div style={{ display: "flex", gap: 48, width: "max-content", animation: "marquee 22s linear infinite" }}>
          {[...LANGUAGES, ...LANGUAGES, ...LANGUAGES].map((l, i) => (
            <span key={i} style={{ fontSize: 15, color: t.textFaint, fontWeight: 500, whiteSpace: "nowrap" }}>
              {l.native} <span style={{ opacity: 0.5 }}>· {l.label}</span>
            </span>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "80px 24px 40px" }}>
        <SectionLabel t={t}>Why Caplingo</SectionLabel>
        <h2 className="font-display" style={{ fontSize: 34, fontWeight: 700, maxWidth: 640, marginBottom: 44, letterSpacing: "-0.01em" }}>
          Everything you need to caption, style and ship a video — without switching apps.
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }} className="grid-responsive-3">
          {features.map((f, i) => (
            <Card key={i} t={t} hover style={{ padding: 26 }}>
              <div style={{ width: 42, height: 42, borderRadius: 11, background: t.bgCard2, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                <f.icon size={19} color={t.accent} />
              </div>
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{f.title}</div>
              <div style={{ fontSize: 14, color: t.textMuted, lineHeight: 1.55 }}>{f.desc}</div>
            </Card>
          ))}
        </div>
      </div>

      {/* CAPTION STYLES SHOWCASE */}
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "40px 24px" }}>
        <SectionLabel t={t}>Caption library</SectionLabel>
        <h2 className="font-display" style={{ fontSize: 34, fontWeight: 700, marginBottom: 30, letterSpacing: "-0.01em" }}>
          A style for every platform.
        </h2>
        <div style={{ display: "flex", gap: 16, overflowX: "auto", paddingBottom: 12 }}>
          {CAPTION_STYLES.slice(0, 6).map((s) => (
            <div key={s.id} style={{
              minWidth: 190, height: 240, borderRadius: 16, background: "#0A0B0F",
              border: `1px solid ${t.border}`, position: "relative", overflow: "hidden", flexShrink: 0
            }}>
              <div style={{ position: "absolute", inset: 0, background: `linear-gradient(160deg, ${t.violet}44, #0A0B0F 65%)` }} />
              <div style={{ position: "absolute", bottom: 18, left: 0, right: 0, textAlign: "center", padding: "0 10px" }}>
                <span style={{
                  fontFamily: s.fontFamily, fontWeight: s.fontWeight, fontSize: s.size * 0.5, color: s.color,
                  background: s.bg !== "none" ? s.bg : "transparent",
                  padding: s.bg !== "none" ? "3px 8px" : 0, borderRadius: 6,
                  WebkitTextStroke: s.stroke ? `${s.stroke * 0.4}px ${s.strokeColor}` : "none",
                  textTransform: s.upper ? "uppercase" : "none",
                }}>{s.upper ? "CAPLINGO" : "Caplingo"}</span>
              </div>
              <div style={{ position: "absolute", top: 12, left: 12 }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: "#fff", background: "rgba(0,0,0,0.4)", padding: "3px 8px", borderRadius: 100 }}>{s.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "60px 24px" }}>
        <SectionLabel t={t}>Workflow</SectionLabel>
        <h2 className="font-display" style={{ fontSize: 34, fontWeight: 700, marginBottom: 34 }}>From upload to export in four steps.</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }} className="grid-responsive-4">
          {steps.map((s, i) => (
            <div key={i} style={{ position: "relative" }}>
              <Card t={t} style={{ padding: 22, height: "100%" }}>
                <span className="font-mono" style={{ fontSize: 11, color: t.textFaint }}>STEP 0{i + 1}</span>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: t.accent + "22", display: "flex", alignItems: "center", justifyContent: "center", margin: "12px 0" }}>
                  <s.icon size={17} color={t.accent} />
                </div>
                <div style={{ fontWeight: 700, marginBottom: 6 }}>{s.label}</div>
                <div style={{ fontSize: 13.5, color: t.textMuted, lineHeight: 1.5 }}>{s.desc}</div>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "40px 24px 90px" }}>
        <Card t={t} style={{
          padding: "50px 40px", textAlign: "center", position: "relative", overflow: "hidden",
          background: `linear-gradient(135deg, ${t.bgCard}, ${t.bgCard2})`
        }}>
          <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 0%, ${t.accent}18, transparent 60%)` }} />
          <h2 className="font-display" style={{ position: "relative", fontSize: 30, fontWeight: 700, marginBottom: 14 }}>
            Your next video deserves captions people actually watch.
          </h2>
          <p style={{ position: "relative", color: t.textMuted, marginBottom: 24 }}>No credit card needed. 3 free exports every month.</p>
          <div style={{ position: "relative" }}>
            <Btn t={t} variant="primary" size="lg" icon={ArrowRight} onClick={() => go("auth")}>Get started free</Btn>
          </div>
        </Card>
      </div>

      <Footer t={t} go={go} />
    </div>
  );
}

function Footer({ t, go }) {
  return (
    <div style={{ borderTop: `1px solid ${t.border}` }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "36px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <Logo t={t} size={18} />
        <div style={{ display: "flex", gap: 22 }}>
          <button onClick={() => go("pricing")} style={{ background: "none", border: "none", color: t.textMuted, fontSize: 13.5, cursor: "pointer" }}>Pricing</button>
          <button onClick={() => go("auth")} style={{ background: "none", border: "none", color: t.textMuted, fontSize: 13.5, cursor: "pointer" }}>Log in</button>
        </div>
        <span style={{ fontSize: 12.5, color: t.textFaint }}>© 2026 Caplingo. Made for creators.</span>
      </div>
    </div>
  );
}

/* ============================== AUTH PAGE ============================== */

function AuthPage({ t, go, onAuth }) {
  const [mode, setMode] = useState("signup");
  const [showPw, setShowPw] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    setError("");
    if (!form.email || !form.password || (mode === "signup" && !form.name)) {
      setError("Please fill in every field.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onAuth({ name: form.name || form.email.split("@")[0], email: form.email });
    }, 900);
  };

  return (
    <div style={{ background: t.bg, minHeight: "100vh", display: "flex", color: t.text }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 24 }}>
        <div style={{ width: "100%", maxWidth: 380 }} className="caplingo-fade-in">
          <button onClick={() => go("landing")} style={{ background: "none", border: "none", cursor: "pointer", padding: 0, marginBottom: 30 }}>
            <Logo t={t} />
          </button>
          <h1 className="font-display" style={{ fontSize: 28, fontWeight: 700, marginBottom: 6 }}>
            {mode === "signup" ? "Create your account" : "Welcome back"}
          </h1>
          <p style={{ color: t.textMuted, fontSize: 14, marginBottom: 26 }}>
            {mode === "signup" ? "Start captioning in your language, in minutes." : "Log in to keep editing your projects."}
          </p>

          <form onSubmit={submit}>
            {mode === "signup" && (
              <Field t={t} label="Full name">
                <TextInput t={t} icon={User} placeholder="Water Sharma" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </Field>
            )}
            <Field t={t} label="Email">
              <TextInput t={t} icon={Mail} type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </Field>
            <Field t={t} label="Password">
              <div style={{ position: "relative" }}>
                <TextInput t={t} icon={Lock} type={showPw ? "text" : "password"} placeholder="••••••••" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
                <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: t.textFaint }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </Field>

            {error && <div style={{ fontSize: 13, color: t.coral, marginBottom: 14 }}>{error}</div>}

            <Btn t={t} variant="primary" type="submit" size="lg" className="w-full" disabled={loading} icon={loading ? undefined : ArrowRight}>
              {loading ? <><Loader2 size={16} style={{ animation: "spin 0.8s linear infinite" }} /> {mode === "signup" ? "Creating account…" : "Logging in…"}</> : (mode === "signup" ? "Create account" : "Log in")}
            </Btn>
          </form>

          <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "22px 0" }}>
            <div style={{ flex: 1, height: 1, background: t.border }} />
            <span style={{ fontSize: 12, color: t.textFaint }}>OR</span>
            <div style={{ flex: 1, height: 1, background: t.border }} />
          </div>

          <Btn t={t} variant="outline" size="lg" className="w-full" onClick={() => onAuth({ name: "Guest Creator", email: "guest@caplingo.ai" })}>
            Continue with Google
          </Btn>

          <p style={{ textAlign: "center", fontSize: 13.5, color: t.textMuted, marginTop: 22 }}>
            {mode === "signup" ? "Already have an account?" : "New to Caplingo?"}{" "}
            <button onClick={() => setMode(mode === "signup" ? "login" : "signup")} style={{ background: "none", border: "none", color: t.accent, fontWeight: 600, cursor: "pointer" }}>
              {mode === "signup" ? "Log in" : "Sign up"}
            </button>
          </p>
        </div>
      </div>

      <div style={{ flex: 1, position: "relative", overflow: "hidden", display: "none" }} className="auth-visual">
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(155deg, ${t.violet}33, #0A0B0F 60%, ${t.accent}22)` }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: 50 }}>
          <div style={{ maxWidth: 360 }}>
            <MessageSquareQuote size={30} color={t.accent} />
            <p className="font-display" style={{ fontSize: 24, fontWeight: 600, color: "#fff", lineHeight: 1.4, margin: "18px 0" }}>
              "Captioned a whole Hinglish podcast in 4 languages before my chai got cold."
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: t.accent }} />
              <div>
                <div style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>Ritika Nair</div>
                <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 12.5 }}>1.2M followers</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`@media (min-width: 900px) { .auth-visual { display: block !important; } }`}</style>
    </div>
  );
}

/* ============================== APP SHELL (SIDEBAR) ============================== */

function AppShell({ t, dark, setDark, page, go, user, onLogout, children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const nav = [
    { id: "dashboard", label: "Dashboard", icon: LayoutGrid },
    { id: "upload", label: "New project", icon: Plus },
    { id: "pricing", label: "Pricing", icon: Zap },
  ];
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: t.bg, color: t.text }}>
      {/* sidebar */}
      <div style={{
        width: 232, borderRight: `1px solid ${t.border}`, padding: "22px 16px", display: "flex", flexDirection: "column",
        position: "sticky", top: 0, height: "100vh", flexShrink: 0
      }} className="app-sidebar">
        <button onClick={() => go("landing")} style={{ background: "none", border: "none", cursor: "pointer", padding: "0 8px", marginBottom: 28, textAlign: "left" }}>
          <Logo t={t} size={19} />
        </button>
        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {nav.map(n => {
            const active = page === n.id;
            return (
              <button key={n.id} onClick={() => go(n.id)} className="focusable" style={{
                display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10,
                background: active ? t.bgCard2 : "transparent", border: "none", cursor: "pointer",
                color: active ? t.text : t.textMuted, fontSize: 14, fontWeight: active ? 600 : 500, textAlign: "left"
              }}>
                <n.icon size={16} color={active ? t.accent : t.textFaint} />
                {n.label}
              </button>
            );
          })}
        </div>

        <div style={{ marginTop: 22 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: t.textFaint, letterSpacing: "0.1em", padding: "0 12px", marginBottom: 8 }}>RECENT LANGUAGES</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, padding: "0 8px" }}>
            {["Hinglish", "Hindi", "Kannada"].map(l => <Badge key={l} t={t}>{l}</Badge>)}
          </div>
        </div>

        <div style={{ flex: 1 }} />

        <button onClick={() => setDark(!dark)} style={{
          display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10, background: "transparent",
          border: `1px solid ${t.border}`, cursor: "pointer", color: t.textMuted, fontSize: 13.5, marginBottom: 8
        }}>
          {dark ? <Sun size={15} /> : <Moon size={15} />} {dark ? "Light mode" : "Dark mode"}
        </button>

        <Card t={t} style={{ padding: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: t.accent, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13, color: "#0A0B0F", flexShrink: 0 }}>
              {user?.name?.[0]?.toUpperCase() || "U"}
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user?.name}</div>
              <div style={{ fontSize: 11.5, color: t.textFaint, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Free plan</div>
            </div>
            <button onClick={onLogout} title="Log out" style={{ marginLeft: "auto", background: "none", border: "none", cursor: "pointer", color: t.textFaint }}>
              <LogOut size={15} />
            </button>
          </div>
        </Card>
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>{children}</div>
    </div>
  );
}

function TopBar({ t, title, subtitle, right }) {
  return (
    <div style={{ padding: "22px 30px", borderBottom: `1px solid ${t.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
      <div>
        <h1 className="font-display" style={{ fontSize: 21, fontWeight: 700 }}>{title}</h1>
        {subtitle && <p style={{ fontSize: 13.5, color: t.textMuted, marginTop: 3 }}>{subtitle}</p>}
      </div>
      <div style={{ display: "flex", gap: 10 }}>{right}</div>
    </div>
  );
}

/* ============================== DASHBOARD ============================== */

function DashboardPage({ t, user, projects, go, openProject, newProject }) {
  const stats = [
    { label: "Projects", value: projects.length, icon: FolderOpen },
    { label: "Minutes captioned", value: projects.reduce((a, p) => a + Math.round((p.duration || 40) / 60 * 10) / 10, 0).toFixed(1), icon: Clock },
    { label: "Exports left", value: "3", icon: Download },
    { label: "Languages used", value: new Set(projects.map(p => p.language)).size || 0, icon: Globe2 },
  ];

  return (
    <div>
      <TopBar t={t} title={`Welcome back, ${user?.name?.split(" ")[0] || "Creator"} 👋`} subtitle="Here's what's happening with your captions."
        right={<Btn t={t} variant="primary" icon={Plus} onClick={newProject}>New project</Btn>} />

      <div style={{ padding: 28 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 30 }} className="grid-responsive-4">
          {stats.map((s, i) => (
            <Card key={i} t={t} style={{ padding: 18 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: 12.5, color: t.textMuted, fontWeight: 600 }}>{s.label}</span>
                <s.icon size={15} color={t.textFaint} />
              </div>
              <div className="font-display" style={{ fontSize: 26, fontWeight: 700, marginTop: 10 }}>{s.value}</div>
            </Card>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <h2 style={{ fontSize: 15, fontWeight: 700 }}>Your projects</h2>
        </div>

        {projects.length === 0 ? (
          <Card t={t} style={{ padding: 50, textAlign: "center" }}>
            <Film size={30} color={t.textFaint} style={{ marginBottom: 12 }} />
            <div style={{ fontWeight: 700, marginBottom: 6 }}>No projects yet</div>
            <p style={{ color: t.textMuted, fontSize: 13.5, marginBottom: 18 }}>Upload your first video to generate captions automatically.</p>
            <Btn t={t} variant="primary" icon={Upload} onClick={newProject}>Upload a video</Btn>
          </Card>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }} className="grid-responsive-3">
            {projects.map((p) => (
              <Card key={p.id} t={t} hover style={{ overflow: "hidden", cursor: "pointer" }} >
                <div onClick={() => openProject(p)} style={{
                  height: 140, background: `linear-gradient(150deg, ${t.violet}44, #0A0B0F 70%)`, position: "relative",
                  display: "flex", alignItems: "center", justifyContent: "center"
                }}>
                  {p.videoUrl ? (
                    <video src={p.videoUrl} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.85 }} muted />
                  ) : <Film size={26} color="#fff" style={{ opacity: 0.6 }} />}
                  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.15)" }}>
                    <div style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(255,255,255,0.2)", backdropFilter: "blur(3px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Play size={16} color="#fff" />
                    </div>
                  </div>
                  <span style={{ position: "absolute", bottom: 8, right: 8, fontSize: 11, background: "rgba(0,0,0,0.55)", color: "#fff", padding: "2px 7px", borderRadius: 5 }}>
                    {p.durationLabel || "0:40"}
                  </span>
                </div>
                <div style={{ padding: 14 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name}</div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Badge t={t}>{LANGUAGES.find(l => l.code === p.language)?.label || "English"}</Badge>
                    <span style={{ fontSize: 11.5, color: t.textFaint }}>{p.status}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================== UPLOAD PAGE ============================== */

function UploadPage({ t, go, createProject }) {
  const [file, setFile] = useState(null);
  const [videoUrl, setVideoUrl] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [lang, setLang] = useState("auto");
  const [detected, setDetected] = useState(null);
  const [stage, setStage] = useState("idle"); // idle -> uploading -> detecting -> ready
  const [progress, setProgress] = useState(0);
  const inputRef = useRef(null);

  const handleFile = (f) => {
    if (!f) return;
    setFile(f);
    setVideoUrl(URL.createObjectURL(f));
    setStage("uploading");
    setProgress(0);
  };

  useEffect(() => {
    if (stage !== "uploading") return;
    const iv = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(iv); setStage("detecting"); return 100; }
        return p + Math.random() * 18 + 6;
      });
    }, 220);
    return () => clearInterval(iv);
  }, [stage]);

  useEffect(() => {
    if (stage !== "detecting") return;
    const timer = setTimeout(() => {
      const langs = ["hinglish", "hi", "en"];
      const guess = langs[Math.floor(Math.random() * langs.length)];
      setDetected(guess);
      if (lang === "auto") setLang(guess);
      setStage("ready");
    }, 1600);
    return () => clearTimeout(timer);
    // eslint-disable-next-line
  }, [stage]);

  const start = () => {
    createProject({
      name: file?.name?.replace(/\.[^/.]+$/, "") || "Untitled project",
      videoUrl,
      language: lang === "auto" ? (detected || "en") : lang,
      file,
    });
  };

  return (
    <div>
      <TopBar t={t} title="New project" subtitle="Upload a video to auto-generate captions." />
      <div style={{ padding: 28, maxWidth: 780 }}>
        {!file ? (
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files?.[0]); }}
            onClick={() => inputRef.current?.click()}
            style={{
              border: `2px dashed ${dragOver ? t.accent : t.border}`, borderRadius: 18, padding: "70px 24px",
              textAlign: "center", cursor: "pointer", background: dragOver ? t.accent + "0D" : t.bgCard, transition: "all .15s ease"
            }}
          >
            <input ref={inputRef} type="file" accept="video/*" style={{ display: "none" }} onChange={(e) => handleFile(e.target.files?.[0])} />
            <div style={{ width: 56, height: 56, borderRadius: 14, background: t.bgCard2, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px" }}>
              <Upload size={24} color={t.accent} />
            </div>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>Drop your video here, or click to browse</div>
            <div style={{ color: t.textMuted, fontSize: 13.5 }}>MP4, MOV, MKV up to 4K · original quality preserved</div>
          </div>
        ) : (
          <Card t={t} style={{ padding: 22 }}>
            <div style={{ display: "flex", gap: 18 }}>
              <div style={{ width: 140, height: 90, borderRadius: 10, overflow: "hidden", background: "#000", flexShrink: 0 }}>
                <video src={videoUrl} style={{ width: "100%", height: "100%", objectFit: "cover" }} muted />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 15, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{file.name}</div>
                <div style={{ fontSize: 12.5, color: t.textFaint, marginTop: 3 }}>{(file.size / (1024 * 1024)).toFixed(1)} MB</div>

                {stage === "uploading" && (
                  <div style={{ marginTop: 14 }}>
                    <div style={{ height: 6, background: t.bgCard2, borderRadius: 100, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${Math.min(progress, 100)}%`, background: t.accent, transition: "width .2s ease" }} />
                    </div>
                    <div style={{ fontSize: 12, color: t.textMuted, marginTop: 6 }}>Uploading… {Math.min(Math.round(progress), 100)}%</div>
                  </div>
                )}
                {stage === "detecting" && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 14, fontSize: 13, color: t.textMuted }}>
                    <Loader2 size={15} style={{ animation: "spin 0.8s linear infinite" }} color={t.accent} />
                    Detecting spoken language from audio…
                  </div>
                )}
                {stage === "ready" && detected && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 14, fontSize: 13, color: t.success }}>
                    <CheckCircle2 size={15} /> Detected language: {LANGUAGES.find(l => l.code === detected)?.native}
                  </div>
                )}
              </div>
              <button onClick={() => { setFile(null); setStage("idle"); setVideoUrl(null); }} style={{ background: "none", border: "none", cursor: "pointer", color: t.textFaint, height: "fit-content" }}>
                <X size={16} />
              </button>
            </div>
          </Card>
        )}

        {file && (
          <Card t={t} style={{ padding: 22, marginTop: 18 }}>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Caption language</div>
            <p style={{ fontSize: 12.5, color: t.textMuted, marginBottom: 14 }}>Auto-detect works well, but you can lock it manually.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <button onClick={() => setLang("auto")} style={{
                padding: "8px 14px", borderRadius: 100, fontSize: 13, fontWeight: 600, cursor: "pointer",
                border: `1px solid ${lang === "auto" ? t.accent : t.border}`,
                background: lang === "auto" ? t.accent + "1A" : "transparent", color: lang === "auto" ? t.accent : t.textMuted,
                display: "flex", alignItems: "center", gap: 6
              }}><Wand2 size={13} /> Auto-detect</button>
              {LANGUAGES.map(l => (
                <button key={l.code} onClick={() => setLang(l.code)} style={{
                  padding: "8px 14px", borderRadius: 100, fontSize: 13, fontWeight: 600, cursor: "pointer",
                  border: `1px solid ${lang === l.code ? t.accent : t.border}`,
                  background: lang === l.code ? t.accent + "1A" : "transparent", color: lang === l.code ? t.accent : t.textMuted,
                }}>{l.native}</button>
              ))}
            </div>
          </Card>
        )}

        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 22 }}>
          <Btn t={t} variant="primary" size="lg" icon={Sparkles} disabled={stage !== "ready"} onClick={start}>
            Generate captions
          </Btn>
        </div>
      </div>
    </div>
  );
}

/* ============================== CAPTION EDITOR ============================== */

function StylePreviewText({ t, style, sample = "your captions look amazing", playingIdx = 2 }) {
  const words = sample.split(" ");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: style.pos === "middle" ? "center" : "center", gap: "0.3em", maxWidth: "88%" }}>
      {words.map((w, i) => {
        const isHi = style.anim === "karaoke" || style.anim === "word" ? i <= playingIdx : i === playingIdx;
        return (
          <span key={i} style={{
            fontFamily: style.fontFamily, fontWeight: style.fontWeight, fontSize: style.size * 0.6,
            color: isHi && (style.anim === "karaoke" || style.anim === "word") ? "#0A0B0F" : style.color,
            background: isHi && (style.anim === "karaoke" || style.anim === "word") ? style.highlight : (style.bg !== "none" ? style.bg : "transparent"),
            padding: style.bg !== "none" || isHi ? "2px 6px" : "1px 1px",
            borderRadius: 5,
            WebkitTextStroke: style.stroke ? `${style.stroke * 0.35}px ${style.strokeColor}` : "none",
            textShadow: style.shadow ? "0 2px 8px rgba(0,0,0,0.55)" : "none",
            textTransform: style.upper ? "uppercase" : "none",
            animation: isHi ? (style.anim === "slam" ? "slamWord .35s ease" : style.anim === "bounce" ? "bounceWord .35s ease" : style.anim === "pop" ? "popIn .3s ease" : "none") : "none",
          }}>{w}</span>
        );
      })}
    </div>
  );
}

function CaptionEditorPage({ t, project, updateProject, go }) {
  const [generating, setGenerating] = useState(!project.segments);
  const [genProgress, setGenProgress] = useState(0);
  const [segments, setSegments] = useState(project.segments || []);
  const [selectedStyleId, setSelectedStyleId] = useState(project.styleId || "viral-pop");
  const [custom, setCustom] = useState(project.customStyle || {});
  const [playhead, setPlayhead] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [tab, setTab] = useState("presets");
  const videoRef = useRef(null);

  const style = { ...CAPTION_STYLES.find(s => s.id === selectedStyleId), ...custom };

  useEffect(() => {
    if (!generating) return;
    const iv = setInterval(() => {
      setGenProgress((p) => {
        if (p >= 100) {
          clearInterval(iv);
          const segs = generateMockTranscript(project.language, project.videoRef?.current?.duration || 40);
          setSegments(segs);
          setGenerating(false);
          return 100;
        }
        return p + Math.random() * 14 + 5;
      });
    }, 260);
    return () => clearInterval(iv);
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (!playing) return;
    const iv = setInterval(() => setPlayhead((p) => p + 0.1), 100);
    return () => clearInterval(iv);
  }, [playing]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (playing) v.play().catch(() => {}); else v.pause();
  }, [playing]);

  const currentSeg = segments.find(s => playhead >= s.start && playhead <= s.end);
  const currentWordIdx = currentSeg ? currentSeg.words.findIndex(w => playhead >= w.start && playhead <= w.end) : -1;

  const editWord = (segId, wordIdx, text) => {
    setSegments(segs => segs.map(s => s.id === segId ? { ...s, words: s.words.map((w, i) => i === wordIdx ? { ...w, text } : w) } : s));
  };

  const proceed = () => {
    updateProject({ ...project, segments, styleId: selectedStyleId, customStyle: custom, status: "Captioned" });
    go("videoEditor");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <div style={{ padding: "16px 26px", borderBottom: `1px solid ${t.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={() => go("dashboard")} style={{ background: "none", border: "none", cursor: "pointer", color: t.textMuted, display: "flex" }}><ChevronLeft size={18} /></button>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14.5 }}>{project.name}</div>
            <div style={{ fontSize: 11.5, color: t.textFaint }}>Caption editor</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Btn t={t} variant="ghost" size="sm" icon={Undo2}>Undo</Btn>
          <Btn t={t} variant="outline" size="sm" icon={Save}>Save draft</Btn>
          <Btn t={t} variant="primary" size="sm" icon={ArrowRight} onClick={proceed} disabled={generating}>Continue to editor</Btn>
        </div>
      </div>

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "320px 1fr 320px", minHeight: 0 }} className="editor-grid">
        {/* transcript panel */}
        <div style={{ borderRight: `1px solid ${t.border}`, overflowY: "auto", padding: 18 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <span style={{ fontWeight: 700, fontSize: 13.5 }}>Transcript</span>
            <Badge t={t}>{LANGUAGES.find(l => l.code === project.language)?.native}</Badge>
          </div>
          {generating ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "40px 10px", textAlign: "center" }}>
              <div style={{ width: 46, height: 46, borderRadius: "50%", border: `3px solid ${t.border}`, borderTopColor: t.accent, animation: "spin 0.9s linear infinite", marginBottom: 16 }} />
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 5 }}>Transcribing audio…</div>
              <div style={{ fontSize: 12.5, color: t.textMuted, marginBottom: 14 }}>Detecting speech, punctuation and speakers</div>
              <div style={{ width: "100%", height: 6, background: t.bgCard2, borderRadius: 100, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${Math.min(genProgress, 100)}%`, background: t.accent, transition: "width .2s ease" }} />
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {segments.map((seg) => (
                <div key={seg.id} onClick={() => setPlayhead(seg.start)} style={{
                  padding: 10, borderRadius: 10, cursor: "pointer",
                  background: currentSeg?.id === seg.id ? t.bgCard2 : "transparent", border: `1px solid ${currentSeg?.id === seg.id ? t.border : "transparent"}`
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span className="font-mono" style={{ fontSize: 10.5, color: t.textFaint }}>{seg.start.toFixed(1)}s</span>
                    <span style={{ fontSize: 10.5, color: t.violet, fontWeight: 600 }}>{seg.speaker}</span>
                  </div>
                  <div style={{ fontSize: 13, lineHeight: 1.5 }}>
                    {seg.words.map((w, wi) => (
                      <span
                        key={wi}
                        contentEditable
                        suppressContentEditableWarning
                        onBlur={(e) => editWord(seg.id, wi, e.target.textContent)}
                        style={{ marginRight: 4, padding: "1px 2px", borderRadius: 3, background: (currentSeg?.id === seg.id && wi === currentWordIdx) ? t.accent + "44" : "transparent" }}
                      >{w.text}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* preview */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, background: t.bg, position: "relative" }}>
          <div style={{ width: 260, height: 462, borderRadius: 20, background: "#000", position: "relative", overflow: "hidden", border: `1px solid ${t.border}`, boxShadow: "0 20px 60px -20px rgba(0,0,0,0.5)" }}>
            {project.videoUrl ? (
              <video ref={videoRef} src={project.videoUrl} style={{ width: "100%", height: "100%", objectFit: "cover" }}
                onTimeUpdate={(e) => setPlayhead(e.target.currentTime)}
                onEnded={() => setPlaying(false)} />
            ) : (
              <div style={{ width: "100%", height: "100%", background: `linear-gradient(160deg, ${t.violet}55, #0A0B0F 70%)` }} />
            )}
            <div style={{
              position: "absolute", left: 0, right: 0, display: "flex", justifyContent: "center", padding: "0 14px",
              top: style.pos === "top" ? "8%" : style.pos === "middle" ? "45%" : "auto",
              bottom: style.pos === "bottom" ? "10%" : "auto",
              transform: style.pos === "middle" ? "translateY(-50%)" : "none",
            }}>
              {(!generating && currentSeg) ? (
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.3em" }}>
                  {currentSeg.words.map((w, i) => {
                    const active = style.anim === "karaoke" || style.anim === "word" ? i <= currentWordIdx : i === currentWordIdx;
                    return (
                      <span key={i} style={{
                        fontFamily: style.fontFamily, fontWeight: style.fontWeight, fontSize: style.size * 0.62,
                        color: active && (style.anim === "karaoke" || style.anim === "word") ? "#0A0B0F" : style.color,
                        background: active && (style.anim === "karaoke" || style.anim === "word") ? style.highlight : (style.bg !== "none" ? style.bg : "transparent"),
                        padding: style.bg !== "none" || active ? "2px 6px" : "1px 1px", borderRadius: 5,
                        WebkitTextStroke: style.stroke ? `${style.stroke * 0.35}px ${style.strokeColor}` : "none",
                        textShadow: style.shadow ? "0 2px 8px rgba(0,0,0,0.6)" : "none",
                        textTransform: style.upper ? "uppercase" : "none",
                      }}>{w.text}</span>
                    );
                  })}
                </div>
              ) : !generating && <StylePreviewText t={t} style={style} />}
            </div>
            <button onClick={() => setPlaying(!playing)} style={{
              position: "absolute", bottom: 10, left: 10, width: 34, height: 34, borderRadius: "50%",
              background: "rgba(255,255,255,0.15)", border: "none", backdropFilter: "blur(4px)", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              {playing ? <Pause size={14} color="#fff" /> : <Play size={14} color="#fff" />}
            </button>
          </div>
          <p style={{ fontSize: 12, color: t.textFaint, marginTop: 14 }}>Live preview · {style?.name || "Custom style"}</p>
        </div>

        {/* style panel */}
        <div style={{ borderLeft: `1px solid ${t.border}`, overflowY: "auto", padding: 18 }}>
          <div style={{ display: "flex", gap: 6, marginBottom: 16, background: t.bgCard2, padding: 4, borderRadius: 10 }}>
            {["presets", "customize"].map(tb => (
              <button key={tb} onClick={() => setTab(tb)} style={{
                flex: 1, padding: "7px 0", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 12.5, fontWeight: 600,
                background: tab === tb ? t.bgCard : "transparent", color: tab === tb ? t.text : t.textMuted, textTransform: "capitalize"
              }}>{tb}</button>
            ))}
          </div>

          {tab === "presets" ? (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {CAPTION_STYLES.map(s => (
                <button key={s.id} onClick={() => { setSelectedStyleId(s.id); setCustom({}); }} style={{
                  border: `2px solid ${selectedStyleId === s.id ? t.accent : t.border}`, borderRadius: 12, padding: 0,
                  cursor: "pointer", background: "#0A0B0F", height: 96, position: "relative", overflow: "hidden"
                }}>
                  <div style={{ position: "absolute", inset: 0, background: `linear-gradient(160deg, ${t.violet}44, #0A0B0F 70%)` }} />
                  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{
                      fontFamily: s.fontFamily, fontWeight: s.fontWeight, fontSize: 13, color: s.color,
                      background: s.bg !== "none" ? s.bg : (s.highlight), padding: "2px 6px", borderRadius: 5,
                      WebkitTextStroke: s.stroke ? `${s.stroke * 0.3}px ${s.strokeColor}` : "none",
                      textTransform: s.upper ? "uppercase" : "none",
                    }}>Aa</span>
                  </div>
                  <span style={{ position: "absolute", bottom: 4, left: 6, right: 6, fontSize: 10, color: "#fff", fontWeight: 600, textAlign: "left", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.name}</span>
                </button>
              ))}
            </div>
          ) : (
            <div>
              <Field t={t} label="Font size">
                <input type="range" min="16" max="48" value={style.size} onChange={e => setCustom({ ...custom, size: +e.target.value })} style={{ width: "100%", accentColor: t.accent }} />
              </Field>
              <Field t={t} label="Text color">
                <div style={{ display: "flex", gap: 8 }}>
                  {["#FFFFFF", "#E8FF4D", "#FF6B6B", "#8B5CF6", "#3FE0C5", "#0A0B0F"].map(c => (
                    <button key={c} onClick={() => setCustom({ ...custom, color: c })} style={{ width: 26, height: 26, borderRadius: "50%", background: c, border: style.color === c ? `2px solid ${t.accent}` : `1px solid ${t.border}`, cursor: "pointer" }} />
                  ))}
                </div>
              </Field>
              <Field t={t} label="Highlight color">
                <div style={{ display: "flex", gap: 8 }}>
                  {["#E8FF4D", "#FF6B6B", "#8B5CF6", "#3FE0C5", "#FFFFFF"].map(c => (
                    <button key={c} onClick={() => setCustom({ ...custom, highlight: c })} style={{ width: 26, height: 26, borderRadius: "50%", background: c, border: style.highlight === c ? `2px solid ${t.accent}` : `1px solid ${t.border}`, cursor: "pointer" }} />
                  ))}
                </div>
              </Field>
              <Field t={t} label="Background">
                <select value={style.bg} onChange={e => setCustom({ ...custom, bg: e.target.value })} style={{ width: "100%", padding: "9px 10px", borderRadius: 9, border: `1px solid ${t.border}`, background: t.bgElevated, color: t.text, fontSize: 13 }}>
                  <option value="none">None</option>
                  <option value="rgba(0,0,0,0.5)">Dark box</option>
                  <option value="rgba(255,255,255,0.15)">Light box</option>
                </select>
              </Field>
              <Field t={t} label="Stroke width">
                <input type="range" min="0" max="5" value={style.stroke} onChange={e => setCustom({ ...custom, stroke: +e.target.value })} style={{ width: "100%", accentColor: t.accent }} />
              </Field>
              <Field t={t} label="Animation">
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {["word", "karaoke", "pop", "bounce", "slam", "fade"].map(a => (
                    <button key={a} onClick={() => setCustom({ ...custom, anim: a })} style={{
                      padding: "6px 11px", borderRadius: 100, fontSize: 12, fontWeight: 600, cursor: "pointer", textTransform: "capitalize",
                      border: `1px solid ${style.anim === a ? t.accent : t.border}`, background: style.anim === a ? t.accent + "1A" : "transparent",
                      color: style.anim === a ? t.accent : t.textMuted
                    }}>{a}</button>
                  ))}
                </div>
              </Field>
              <Field t={t} label="Position">
                <div style={{ display: "flex", gap: 6 }}>
                  {["top", "middle", "bottom"].map(p => (
                    <button key={p} onClick={() => setCustom({ ...custom, pos: p })} style={{
                      flex: 1, padding: "7px 0", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer", textTransform: "capitalize",
                      border: `1px solid ${style.pos === p ? t.accent : t.border}`, background: style.pos === p ? t.accent + "1A" : "transparent",
                      color: style.pos === p ? t.accent : t.textMuted
                    }}>{p}</button>
                  ))}
                </div>
              </Field>
              <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: t.textMuted, cursor: "pointer" }}>
                <input type="checkbox" checked={!!style.upper} onChange={e => setCustom({ ...custom, upper: e.target.checked })} style={{ accentColor: t.accent }} />
                UPPERCASE text
              </label>
            </div>
          )}

          <div style={{ marginTop: 22, paddingTop: 18, borderTop: `1px solid ${t.border}` }}>
            <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}><Sparkles size={13} color={t.accent} /> AI enhancements</div>
            {[
              ["Auto punctuation", true],
              ["Speaker detection", true],
              ["Remove silence", false],
              ["Emotion-based highlights", false],
            ].map(([label, def], i) => <ToggleRow key={i} t={t} label={label} defaultOn={def} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

function ToggleRow({ t, label, defaultOn }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "7px 0" }}>
      <span style={{ fontSize: 13, color: t.textMuted }}>{label}</span>
      <button onClick={() => setOn(!on)} style={{
        width: 36, height: 20, borderRadius: 100, background: on ? t.accent : t.border, border: "none", cursor: "pointer",
        position: "relative", transition: "background .15s ease"
      }}>
        <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#0A0B0F", position: "absolute", top: 2, left: on ? 18 : 2, transition: "left .15s ease" }} />
      </button>
    </div>
  );
}

/* ============================== VIDEO EDITOR ============================== */

function VideoEditorPage({ t, project, updateProject, go }) {
  const [tool, setTool] = useState("trim");
  const [volume, setVolume] = useState(80);
  const [musicVol, setMusicVol] = useState(50);
  const [trim, setTrim] = useState([0, 100]);
  const [filter, setFilter] = useState("none");
  const [transition, setTransition] = useState("fade");
  const [music, setMusic] = useState(null);
  const [stickers, setStickers] = useState([]);
  const segments = project.segments || [];

  const tools = [
    { id: "trim", label: "Trim", icon: Scissors },
    { id: "cut", label: "Split", icon: Split },
    { id: "music", label: "Music", icon: Music },
    { id: "volume", label: "Volume", icon: Volume2 },
    { id: "stickers", label: "Stickers", icon: Sticker },
    { id: "transitions", label: "Transitions", icon: Layers },
    { id: "filters", label: "Filters", icon: Filter },
  ];

  const musicTracks = ["Lo-fi Chill", "Trap Energy", "Cinematic Rise", "Acoustic Vibe", "EDM Drop"];
  const filters = [
    { id: "none", label: "None", css: "none" },
    { id: "warm", label: "Warm", css: "sepia(0.25) saturate(1.3)" },
    { id: "cool", label: "Cool", css: "hue-rotate(180deg) saturate(1.1)" },
    { id: "bw", label: "B&W", css: "grayscale(1)" },
    { id: "vintage", label: "Vintage", css: "sepia(0.5) contrast(1.1)" },
    { id: "vivid", label: "Vivid", css: "saturate(1.6) contrast(1.1)" },
  ];

  const proceed = () => {
    updateProject({ ...project, edited: true, status: "Edited" });
    go("export");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <div style={{ padding: "16px 26px", borderBottom: `1px solid ${t.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={() => go("captionEditor")} style={{ background: "none", border: "none", cursor: "pointer", color: t.textMuted, display: "flex" }}><ChevronLeft size={18} /></button>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14.5 }}>{project.name}</div>
            <div style={{ fontSize: 11.5, color: t.textFaint }}>Video editor</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Btn t={t} variant="ghost" size="sm" icon={Undo2}>Undo</Btn>
          <Btn t={t} variant="ghost" size="sm" icon={Redo2}>Redo</Btn>
          <Btn t={t} variant="outline" size="sm" icon={Save}>Save</Btn>
          <Btn t={t} variant="primary" size="sm" icon={ArrowRight} onClick={proceed}>Continue to export</Btn>
        </div>
      </div>

      <div style={{ flex: 1, display: "flex", minHeight: 0 }} className="editor-grid-2">
        {/* tool rail */}
        <div style={{ width: 84, borderRight: `1px solid ${t.border}`, padding: "16px 8px", display: "flex", flexDirection: "column", gap: 4, alignItems: "center" }}>
          {tools.map(tl => (
            <button key={tl.id} onClick={() => setTool(tl.id)} style={{
              width: 66, padding: "10px 4px", borderRadius: 10, border: "none", cursor: "pointer",
              background: tool === tl.id ? t.bgCard2 : "transparent", display: "flex", flexDirection: "column", alignItems: "center", gap: 5
            }}>
              <tl.icon size={17} color={tool === tl.id ? t.accent : t.textFaint} />
              <span style={{ fontSize: 10, color: tool === tl.id ? t.text : t.textFaint, fontWeight: 600 }}>{tl.label}</span>
            </button>
          ))}
        </div>

        {/* options panel */}
        <div style={{ width: 260, borderRight: `1px solid ${t.border}`, padding: 18, overflowY: "auto" }}>
          {tool === "trim" && (
            <div>
              <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 12 }}>Trim clip</div>
              <p style={{ fontSize: 12.5, color: t.textMuted, marginBottom: 16 }}>Drag the handles on the timeline or set range below.</p>
              <Field t={t} label={`Start: ${trim[0]}%`}><input type="range" min="0" max="90" value={trim[0]} onChange={e => setTrim([+e.target.value, trim[1]])} style={{ width: "100%", accentColor: t.accent }} /></Field>
              <Field t={t} label={`End: ${trim[1]}%`}><input type="range" min="10" max="100" value={trim[1]} onChange={e => setTrim([trim[0], +e.target.value])} style={{ width: "100%", accentColor: t.accent }} /></Field>
            </div>
          )}
          {tool === "cut" && (
            <div>
              <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 12 }}>Split clip</div>
              <p style={{ fontSize: 12.5, color: t.textMuted, marginBottom: 16 }}>Move the playhead on the timeline, then split into two clips.</p>
              <Btn t={t} variant="outline" icon={Split} className="w-full">Split at playhead</Btn>
            </div>
          )}
          {tool === "music" && (
            <div>
              <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 12 }}>Background music</div>
              {musicTracks.map(m => (
                <button key={m} onClick={() => setMusic(m)} style={{
                  width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "9px 10px", borderRadius: 9, marginBottom: 6,
                  border: `1px solid ${music === m ? t.accent : t.border}`, background: music === m ? t.accent + "14" : "transparent", cursor: "pointer"
                }}>
                  <Music size={14} color={music === m ? t.accent : t.textFaint} />
                  <span style={{ fontSize: 13, color: t.text }}>{m}</span>
                </button>
              ))}
              {music && <Field t={t} label={`Music volume: ${musicVol}%`}><input type="range" min="0" max="100" value={musicVol} onChange={e => setMusicVol(+e.target.value)} style={{ width: "100%", accentColor: t.accent }} /></Field>}
            </div>
          )}
          {tool === "volume" && (
            <div>
              <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 12 }}>Audio volume</div>
              <Field t={t} label={`Original audio: ${volume}%`}><input type="range" min="0" max="150" value={volume} onChange={e => setVolume(+e.target.value)} style={{ width: "100%", accentColor: t.accent }} /></Field>
            </div>
          )}
          {tool === "stickers" && (
            <div>
              <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 12 }}>Stickers & images</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                {["🔥", "✨", "😂", "💯", "❤️", "👍", "🎯", "⚡"].map(e => (
                  <button key={e} onClick={() => setStickers([...stickers, e])} style={{ fontSize: 22, padding: 10, borderRadius: 10, border: `1px solid ${t.border}`, background: t.bgCard, cursor: "pointer" }}>{e}</button>
                ))}
              </div>
              {stickers.length > 0 && <p style={{ fontSize: 12, color: t.textMuted, marginTop: 12 }}>{stickers.length} sticker(s) added to timeline</p>}
            </div>
          )}
          {tool === "transitions" && (
            <div>
              <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 12 }}>Transitions</div>
              {["fade", "slide", "zoom", "none"].map(tr => (
                <button key={tr} onClick={() => setTransition(tr)} style={{
                  width: "100%", textAlign: "left", padding: "9px 12px", borderRadius: 9, marginBottom: 6, cursor: "pointer", textTransform: "capitalize",
                  border: `1px solid ${transition === tr ? t.accent : t.border}`, background: transition === tr ? t.accent + "14" : "transparent", color: t.text, fontSize: 13
                }}>{tr}</button>
              ))}
            </div>
          )}
          {tool === "filters" && (
            <div>
              <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 12 }}>Filters</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {filters.map(f => (
                  <button key={f.id} onClick={() => setFilter(f.id)} style={{
                    borderRadius: 10, overflow: "hidden", border: `2px solid ${filter === f.id ? t.accent : t.border}`, cursor: "pointer", padding: 0
                  }}>
                    <div style={{ height: 50, background: `linear-gradient(150deg, ${t.violet}66, #333)`, filter: f.css !== "none" ? f.css : "none" }} />
                    <div style={{ fontSize: 11.5, padding: "5px 0", color: t.text }}>{f.label}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* preview + timeline */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: t.bg, padding: 20 }}>
            <div style={{ width: 230, height: 408, borderRadius: 16, background: "#000", overflow: "hidden", position: "relative", border: `1px solid ${t.border}` }}>
              {project.videoUrl ? (
                <video src={project.videoUrl} style={{ width: "100%", height: "100%", objectFit: "cover", filter: filters.find(f => f.id === filter)?.css }} muted controls />
              ) : <div style={{ width: "100%", height: "100%", background: `linear-gradient(160deg, ${t.violet}55, #0A0B0F 70%)` }} />}
              {stickers.slice(-3).map((s, i) => (
                <span key={i} style={{ position: "absolute", fontSize: 26, top: `${20 + i * 18}%`, left: `${15 + i * 20}%` }}>{s}</span>
              ))}
            </div>
          </div>

          {/* timeline */}
          <div style={{ borderTop: `1px solid ${t.border}`, padding: "14px 18px", background: t.bgElevated }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: t.textMuted }}>TIMELINE</span>
              <div style={{ display: "flex", gap: 8, alignItems: "center", color: t.textFaint }}>
                <Rewind size={13} /> <span className="font-mono" style={{ fontSize: 11 }}>00:00 / 00:{project.durationLabel?.split(":")[1] || "40"}</span> <FastForward size={13} />
              </div>
            </div>

            {/* video track */}
            <TimelineTrack t={t} label="Video" icon={Film} color={t.violet}>
              <div style={{ position: "relative", height: 30, borderRadius: 6, background: `linear-gradient(90deg, ${t.violet}55, ${t.violet}22)`, overflow: "hidden" }}>
                <div style={{ position: "absolute", left: `${trim[0]}%`, right: `${100 - trim[1]}%`, top: 0, bottom: 0, border: `2px solid ${t.accent}` }} />
              </div>
            </TimelineTrack>

            {/* captions track */}
            <TimelineTrack t={t} label="Captions" icon={Captions} color={t.accent}>
              <div style={{ display: "flex", gap: 2, height: 26 }}>
                {(segments.length ? segments : Array.from({ length: 10 })).map((s, i) => (
                  <div key={i} style={{ flex: 1, background: t.accent + "55", borderRadius: 3, border: `1px solid ${t.accent}88` }} title={s?.words?.map(w => w.text).join(" ")} />
                ))}
              </div>
            </TimelineTrack>

            {/* music track */}
            <TimelineTrack t={t} label="Music" icon={Music} color={t.teal}>
              {music ? (
                <div style={{ height: 26, borderRadius: 6, background: t.teal + "33", border: `1px solid ${t.teal}66`, display: "flex", alignItems: "center", paddingLeft: 8, fontSize: 11, color: t.text }}>{music}</div>
              ) : <div style={{ height: 26, borderRadius: 6, border: `1px dashed ${t.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: t.textFaint }}>No music added</div>}
            </TimelineTrack>

            {/* overlay track */}
            <TimelineTrack t={t} label="Overlays" icon={Sticker} color={t.coral}>
              <div style={{ height: 26, display: "flex", gap: 6, alignItems: "center" }}>
                {stickers.length === 0 ? <span style={{ fontSize: 11, color: t.textFaint }}>No stickers added</span> : stickers.map((s, i) => <span key={i} style={{ fontSize: 15 }}>{s}</span>)}
              </div>
            </TimelineTrack>
          </div>
        </div>
      </div>
    </div>
  );
}

function TimelineTrack({ t, label, icon: Icon, color, children }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
      <div style={{ width: 76, display: "flex", alignItems: "center", gap: 5, flexShrink: 0 }}>
        <Icon size={12} color={color} />
        <span style={{ fontSize: 11, color: t.textMuted, fontWeight: 600 }}>{label}</span>
      </div>
      <div style={{ flex: 1 }}>{children}</div>
    </div>
  );
}

/* ============================== EXPORT PAGE ============================== */

function ExportPage({ t, project, go }) {
  const [resolution, setResolution] = useState("1080p");
  const [format, setFormat] = useState("mp4");
  const [burnIn, setBurnIn] = useState(true);
  const [keepQuality, setKeepQuality] = useState(true);
  const [stage, setStage] = useState("idle"); // idle -> exporting -> done
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (stage !== "exporting") return;
    const iv = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(iv); setStage("done"); return 100; }
        return p + Math.random() * 10 + 4;
      });
    }, 260);
    return () => clearInterval(iv);
  }, [stage]);

  const startExport = () => { setStage("exporting"); setProgress(0); };

  const resOptions = [
    { id: "720p", label: "720p HD", desc: "Great for stories & quick shares" },
    { id: "1080p", label: "1080p Full HD", desc: "Best for Reels, Shorts & TikTok" },
    { id: "4k", label: "4K Ultra HD", desc: "Original quality, max resolution" },
  ];

  return (
    <div>
      <TopBar t={t} title="Export" subtitle="Download your captioned video in original quality."
        right={<Btn t={t} variant="outline" size="sm" icon={ChevronLeft} onClick={() => go("videoEditor")}>Back to editor</Btn>} />

      <div style={{ padding: 28, display: "grid", gridTemplateColumns: "1fr 340px", gap: 24, maxWidth: 1040 }} className="export-grid">
        <div>
          <Card t={t} style={{ padding: 22, marginBottom: 18 }}>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 14 }}>Resolution</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {resOptions.map(r => (
                <button key={r.id} onClick={() => setResolution(r.id)} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", borderRadius: 12, cursor: "pointer", textAlign: "left",
                  border: `1px solid ${resolution === r.id ? t.accent : t.border}`, background: resolution === r.id ? t.accent + "12" : "transparent"
                }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13.5, color: t.text }}>{r.label}</div>
                    <div style={{ fontSize: 12, color: t.textMuted }}>{r.desc}</div>
                  </div>
                  {resolution === r.id && <CheckCircle2 size={17} color={t.accent} />}
                </button>
              ))}
            </div>
          </Card>

          <Card t={t} style={{ padding: 22, marginBottom: 18 }}>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 14 }}>Format</div>
            <div style={{ display: "flex", gap: 8 }}>
              {["mp4", "mov"].map(f => (
                <button key={f} onClick={() => setFormat(f)} style={{
                  flex: 1, padding: "10px 0", borderRadius: 10, cursor: "pointer", textTransform: "uppercase", fontWeight: 700, fontSize: 12.5,
                  border: `1px solid ${format === f ? t.accent : t.border}`, background: format === f ? t.accent + "12" : "transparent", color: format === f ? t.accent : t.textMuted
                }}>{f}</button>
              ))}
            </div>
          </Card>

          <Card t={t} style={{ padding: 22 }}>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>Options</div>
            <RowToggle t={t} label="Keep original quality (no compression)" value={keepQuality} onChange={setKeepQuality} />
            <RowToggle t={t} label="Burn captions into video" value={burnIn} onChange={setBurnIn} />
          </Card>
        </div>

        <div>
          <Card t={t} style={{ padding: 20 }}>
            <div style={{ borderRadius: 12, overflow: "hidden", marginBottom: 16, background: "#000", aspectRatio: "9/16" }}>
              {project.videoUrl ? (
                <video src={project.videoUrl} style={{ width: "100%", height: "100%", objectFit: "cover" }} muted />
              ) : <div style={{ width: "100%", height: "100%", background: `linear-gradient(160deg, ${t.violet}55, #0A0B0F 70%)` }} />}
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{project.name}</div>
            <div style={{ fontSize: 12, color: t.textMuted, marginBottom: 16 }}>
              {resolution.toUpperCase()} · {format.toUpperCase()} · {LANGUAGES.find(l => l.code === project.language)?.label}
            </div>

            {stage === "idle" && <Btn t={t} variant="primary" size="lg" className="w-full" icon={Download} onClick={startExport}>Export video</Btn>}

            {stage === "exporting" && (
              <div>
                <div style={{ height: 8, background: t.bgCard2, borderRadius: 100, overflow: "hidden", marginBottom: 8 }}>
                  <div style={{ height: "100%", width: `${Math.min(progress, 100)}%`, background: t.accent, transition: "width .2s ease" }} />
                </div>
                <div style={{ fontSize: 12.5, color: t.textMuted, textAlign: "center" }}>Rendering at {resolution}… {Math.min(Math.round(progress), 100)}%</div>
              </div>
            )}

            {stage === "done" && (
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, color: t.success, fontSize: 13.5, fontWeight: 600, marginBottom: 14, justifyContent: "center" }}>
                  <CheckCircle2 size={16} /> Export ready
                </div>
                {project.videoUrl && (
                  <a href={project.videoUrl} download={`${project.name}.${format}`} style={{ textDecoration: "none" }}>
                    <Btn t={t} variant="primary" size="lg" className="w-full" icon={Download}>Download {resolution}</Btn>
                  </a>
                )}
                <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                  <Btn t={t} variant="outline" size="sm" icon={Instagram} className="w-full">Reels</Btn>
                  <Btn t={t} variant="outline" size="sm" icon={Youtube} className="w-full">Shorts</Btn>
                  <Btn t={t} variant="outline" size="sm" icon={Share2} className="w-full"> </Btn>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}

function RowToggle({ t, label, value, onChange }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 0" }}>
      <span style={{ fontSize: 13.5, color: t.text }}>{label}</span>
      <button onClick={() => onChange(!value)} style={{
        width: 38, height: 21, borderRadius: 100, background: value ? t.accent : t.border, border: "none", cursor: "pointer", position: "relative"
      }}>
        <div style={{ width: 17, height: 17, borderRadius: "50%", background: "#0A0B0F", position: "absolute", top: 2, left: value ? 19 : 2, transition: "left .15s ease" }} />
      </button>
    </div>
  );
}

/* ============================== PRICING PAGE ============================== */

function PricingPage({ t, dark, go, page, loggedIn }) {
  const [yearly, setYearly] = useState(false);
  const faqs = [
    ["Do you support Hinglish and regional languages?", "Yes — Caplingo auto-detects and transcribes English, Hindi, Hinglish, Kannada, Marathi, Telugu, Tamil, Urdu and more."],
    ["Will exporting reduce my video quality?", "No. Caplingo preserves your original resolution and audio bitrate up to 4K on paid plans."],
    ["Can I cancel anytime?", "Yes, plans are month-to-month and you can cancel from your dashboard at any time."],
  ];
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div style={{ background: t.bg, minHeight: "100vh", color: t.text }}>
      {!loggedIn && <MarketingNav t={t} dark={dark} setDark={() => {}} go={go} page={page} />}
      <div style={{ maxWidth: 1080, margin: "0 auto", padding: "60px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <Badge t={t} tone="accent">Pricing</Badge>
          <h1 className="font-display" style={{ fontSize: 38, fontWeight: 700, margin: "16px 0 10px" }}>Simple pricing, built for creators.</h1>
          <p style={{ color: t.textMuted, marginBottom: 22 }}>Start free. Upgrade when you're ready to export in 4K without a watermark.</p>
          <div style={{ display: "inline-flex", gap: 4, background: t.bgCard2, padding: 4, borderRadius: 100, border: `1px solid ${t.border}` }}>
            {["Monthly", "Yearly"].map((l, i) => (
              <button key={l} onClick={() => setYearly(i === 1)} style={{
                padding: "8px 18px", borderRadius: 100, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600,
                background: (yearly ? i === 1 : i === 0) ? t.bgCard : "transparent", color: (yearly ? i === 1 : i === 0) ? t.text : t.textMuted
              }}>{l} {i === 1 && <span style={{ color: t.accent }}>−20%</span>}</button>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }} className="grid-responsive-3">
          {PLANS.map(p => {
            const price = p.price === 0 ? 0 : Math.round(p.price * (yearly ? 0.8 : 1));
            return (
              <Card key={p.id} t={t} style={{
                padding: 26, position: "relative",
                border: p.highlight ? `1.5px solid ${t.accent}` : `1px solid ${t.border}`,
                transform: p.highlight ? "translateY(-6px)" : "none"
              }}>
                {p.highlight && (
                  <span style={{ position: "absolute", top: -12, left: 24, background: t.accent, color: "#0A0B0F", fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 100 }}>MOST POPULAR</span>
                )}
                <div style={{ fontWeight: 700, fontSize: 17 }}>{p.name}</div>
                <div style={{ fontSize: 12.5, color: t.textMuted, margin: "4px 0 18px" }}>{p.tagline}</div>
                <div style={{ display: "flex", alignItems: "flex-end", gap: 4, marginBottom: 20 }}>
                  <span className="font-display" style={{ fontSize: 34, fontWeight: 700 }}>₹{price}</span>
                  <span style={{ color: t.textMuted, fontSize: 13, marginBottom: 5 }}>/{p.price === 0 ? "forever" : "mo"}</span>
                </div>
                <Btn t={t} variant={p.highlight ? "primary" : "outline"} className="w-full" onClick={() => go(loggedIn ? "dashboard" : "auth")}>{p.cta}</Btn>
                <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 10 }}>
                  {p.features.map((f, i) => (
                    <div key={i} style={{ display: "flex", gap: 8, fontSize: 13, color: t.textMuted }}>
                      <Check size={15} color={t.accent} style={{ flexShrink: 0, marginTop: 1 }} /> {f}
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>

        <div style={{ marginTop: 70, maxWidth: 680, margin: "70px auto 0" }}>
          <h2 className="font-display" style={{ fontSize: 24, fontWeight: 700, marginBottom: 20, textAlign: "center" }}>Frequently asked</h2>
          {faqs.map(([q, a], i) => (
            <div key={i} style={{ borderBottom: `1px solid ${t.border}`, padding: "16px 0" }}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", background: "none", border: "none", cursor: "pointer", color: t.text, fontSize: 14.5, fontWeight: 600, textAlign: "left" }}>
                {q} <ChevronDown size={16} style={{ transform: openFaq === i ? "rotate(180deg)" : "none", transition: "transform .15s ease", flexShrink: 0 }} color={t.textFaint} />
              </button>
              {openFaq === i && <p style={{ fontSize: 13.5, color: t.textMuted, marginTop: 10, lineHeight: 1.6 }}>{a}</p>}
            </div>
          ))}
        </div>
      </div>
      {!loggedIn && <Footer t={t} go={go} />}
    </div>
  );
}

/* ============================== ROOT APP ============================== */

export default function App() {
  const [dark, setDark] = useState(true);
  const [page, setPage] = useState("landing");
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [currentProjectId, setCurrentProjectId] = useState(null);
  const t = dark ? C.dark : C.light;

  const go = (p) => { setPage(p); window.scrollTo?.(0, 0); };

  const onAuth = (u) => { setUser(u); setProjects([]); go("dashboard"); };
  const onLogout = () => { setUser(null); setCurrentProjectId(null); go("landing"); };

  const createProject = (data) => {
    const id = "proj-" + Date.now();
    const p = { id, status: "Transcribing", durationLabel: "0:40", ...data };
    setProjects(prev => [p, ...prev]);
    setCurrentProjectId(id);
    go("captionEditor");
  };

  const updateProject = (updated) => {
    setProjects(prev => prev.map(p => p.id === updated.id ? updated : p));
  };

  const openProject = (p) => { setCurrentProjectId(p.id); go(p.segments ? "videoEditor" : "captionEditor"); };

  const currentProject = projects.find(p => p.id === currentProjectId);

  const loggedIn = !!user;
  const appPages = ["dashboard", "upload", "captionEditor", "videoEditor", "export"];

  let content;
  if (page === "landing") content = <LandingPage t={t} dark={dark} go={go} />;
  else if (page === "auth") content = <AuthPage t={t} go={go} onAuth={onAuth} />;
  else if (page === "pricing" && !loggedIn) content = <PricingPage t={t} dark={dark} go={go} page={page} loggedIn={false} />;
  else if (!loggedIn) content = <AuthPage t={t} go={go} onAuth={onAuth} />;
  else {
    let inner;
    if (page === "dashboard") inner = <DashboardPage t={t} user={user} projects={projects} go={go} openProject={openProject} newProject={() => go("upload")} />;
    else if (page === "upload") inner = <UploadPage t={t} go={go} createProject={createProject} />;
    else if (page === "captionEditor" && currentProject) inner = <CaptionEditorPage t={t} project={currentProject} updateProject={updateProject} go={go} />;
    else if (page === "videoEditor" && currentProject) inner = <VideoEditorPage t={t} project={currentProject} updateProject={updateProject} go={go} />;
    else if (page === "export" && currentProject) inner = <ExportPage t={t} project={currentProject} go={go} />;
    else if (page === "pricing") inner = <PricingPage t={t} dark={dark} go={go} page={page} loggedIn={true} />;
    else inner = <DashboardPage t={t} user={user} projects={projects} go={go} openProject={openProject} newProject={() => go("upload")} />;

    content = (
      <AppShell t={t} dark={dark} setDark={setDark} page={page} go={go} user={user} onLogout={onLogout}>
        {inner}
      </AppShell>
    );
  }

  return (
    <div className="caplingo-scope">
      <GlobalStyle />
      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .grid-responsive-3 { grid-template-columns: 1fr 1fr !important; }
          .grid-responsive-4 { grid-template-columns: 1fr 1fr !important; }
          .app-sidebar { display: none !important; }
          .editor-grid { grid-template-columns: 1fr !important; }
          .editor-grid-2 { flex-direction: column !important; }
          .export-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 560px) {
          .grid-responsive-3 { grid-template-columns: 1fr !important; }
          .grid-responsive-4 { grid-template-columns: 1fr !important; }
        }
        .w-full { width: 100%; }
      `}</style>
      {content}
    </div>
  );
}
