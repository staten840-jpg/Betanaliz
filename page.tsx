"use client";
import { useState, useEffect, useCallback } from "react";
import type { Match, PastResult, Ad, Session, Lang } from "@/types";
import { TR } from "@/lib/translations";

// ─── helpers ────────────────────────────────────────────────────────────────
const SESSION_KEY = "ba_session";

function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  try { return JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); } catch { return null; }
}
function setSession(s: Session) { localStorage.setItem(SESSION_KEY, JSON.stringify(s)); }
function clearSession() { localStorage.removeItem(SESSION_KEY); }

function formColor(f: string) {
  if (f === "W") return "text-green-400 font-bold";
  if (f === "L") return "text-red-400 font-bold";
  return "text-yellow-400 font-bold";
}

function confColor(c: number) {
  if (c >= 80) return "text-green";
  if (c >= 65) return "text-amber";
  return "text-danger";
}

// ─── Login Screen ────────────────────────────────────────────────────────────
function LoginScreen({ lang, onLogin }: { lang: Lang; onLogin: (s: Session) => void }) {
  const t = TR[lang];
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!code.trim()) return;
    setLoading(true); setErr("");
    try {
      const r = await fetch("/api/auth", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code }) });
      const d = await r.json();
      if (!r.ok) { setErr(d.error || t.keyError); return; }
      const session: Session = { code: d.code, role: d.role, expiresAt: d.expiresAt };
      setSession(session);
      onLogin(session);
    } catch { setErr(t.keyError); }
    finally { setLoading(false); }
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="text-4xl mb-3">⚽</div>
          <h1 className="text-2xl font-black bg-grad-purple bg-clip-text text-transparent">{t.appName}</h1>
          <p className="text-muted text-sm mt-2">Premium futbol tahlili platformasi</p>
        </div>
        <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
          <input
            className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-purple transition font-mono tracking-wider"
            placeholder={t.enterKey}
            value={code}
            onChange={e => setCode(e.target.value.toUpperCase())}
            onKeyDown={e => e.key === "Enter" && handleLogin()}
          />
          {err && <p className="text-danger text-xs text-center">{err}</p>}
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-grad-purple text-white font-bold py-3 rounded-xl text-sm disabled:opacity-50"
          >
            {loading ? "..." : t.login}
          </button>
          <div className="border-t border-border pt-3">
            <p className="text-muted text-xs text-center mb-2">{t.demoKeys}</p>
            <div className="flex flex-wrap gap-1 justify-center">
              {["VIP-ALPHA-001", "STD-GAMMA-003", "TRIAL-ZZZ-001"].map(k => (
                <button key={k} onClick={() => setCode(k)} className="text-xs font-mono bg-hi px-2 py-1 rounded text-purple hover:text-white transition">{k}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Ad Banner ───────────────────────────────────────────────────────────────
function AdBanner({ ad }: { ad: Ad }) {
  async function handleClick() {
    await fetch("/api/ads/click", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: ad.id }) });
    window.open(ad.url, "_blank");
  }
  return (
    <button onClick={handleClick} className="w-full bg-gradient-to-r from-amber/20 to-orange-500/10 border border-amber/30 rounded-xl px-4 py-2 text-left flex items-center gap-3 hover:border-amber/60 transition">
      <span className="text-amber text-xs font-bold">AD</span>
      <span className="text-white text-sm font-medium flex-1 truncate">{ad.title}</span>
      <span className="text-amber text-xs">→</span>
    </button>
  );
}

// ─── Match Card ──────────────────────────────────────────────────────────────
function MatchCard({ match, lang, role, isFav, onFav }: {
  match: Match; lang: Lang; role: string;
  isFav: boolean; onFav: (id: string) => void;
}) {
  const t = TR[lang];
  const [tab, setTab] = useState<"pred" | "lineup" | "h2h" | "form">("pred");
  const [analysis, setAnalysis] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);
  const [showAI, setShowAI] = useState(false);

  const isVip = role === "vip" || role === "admin";

  async function fetchAnalysis() {
    if (analysis) { setShowAI(v => !v); return; }
    setLoadingAI(true); setShowAI(true);
    try {
      const r = await fetch("/api/analysis", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ match, lang }) });
      const d = await r.json();
      setAnalysis(d.text || "");
    } catch { setAnalysis("Xato yuz berdi"); }
    finally { setLoadingAI(false); }
  }

  const p = match.predictions;

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden">
      {/* League header */}
      <div className="px-4 py-2 flex items-center gap-2" style={{ backgroundColor: match.league_color + "22", borderBottom: `1px solid ${match.league_color}44` }}>
        <span className="text-sm">{match.league_flag}</span>
        <span className="text-xs font-semibold" style={{ color: match.league_color }}>{match.league}</span>
        <span className="ml-auto text-xs text-muted">{match.match_date} {match.match_time}</span>
        <button onClick={() => onFav(match.id)} className={`text-sm ${isFav ? "text-amber" : "text-muted"}`}>★</button>
      </div>

      {/* Teams */}
      <div className="px-4 py-4 flex items-center justify-between gap-2">
        <div className="flex-1 text-center">
          <div className="font-black text-lg">{match.home_short}</div>
          <div className="text-muted text-xs">{match.home_team}</div>
          <div className="text-xs mt-1 flex justify-center gap-0.5">
            {match.home_form.slice(-5).map((f, i) => <span key={i} className={formColor(f)}>{f}</span>)}
          </div>
        </div>
        <div className="text-center px-3">
          <div className="text-2xl font-black text-muted">VS</div>
          <div className="text-xs text-muted mt-1">{match.stadium || ""}</div>
        </div>
        <div className="flex-1 text-center">
          <div className="font-black text-lg">{match.away_short}</div>
          <div className="text-muted text-xs">{match.away_team}</div>
          <div className="text-xs mt-1 flex justify-center gap-0.5">
            {match.away_form.slice(-5).map((f, i) => <span key={i} className={formColor(f)}>{f}</span>)}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border">
        {(["pred", "lineup", "h2h", "form"] as const).map(tb => (
          <button key={tb} onClick={() => setTab(tb)}
            className={`flex-1 text-xs py-2 font-semibold transition ${tab === tb ? "text-purple border-b-2 border-purple" : "text-muted"}`}>
            {tb === "pred" ? t.prediction : tb === "lineup" ? t.lineup : tb === "h2h" ? t.h2h : t.forma}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="p-4">
        {tab === "pred" && (
          <div className="space-y-3">
            {/* Main prediction */}
            <div className="bg-surface rounded-xl p-3 flex items-center justify-between">
              <div>
                <div className="text-xs text-muted">{t.prediction}</div>
                <div className="text-2xl font-black text-white">{p.res}</div>
              </div>
              <div className="text-right">
                <div className={`text-2xl font-black ${confColor(p.conf)}`}>{p.conf}%</div>
                <div className="text-xs text-muted">{t.confidence}</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-muted">{t.coefficient}</div>
                <div className="text-lg font-bold text-amber">
                  {p.res === "1" ? match.odds.h : p.res === "2" ? match.odds.a : match.odds.d}
                </div>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: t.btts, val: p.btts + "%" },
                { label: t.goals25, val: p.o25 + "%" },
                { label: t.firstHalf, val: p.ht + "%" },
                { label: t.corners9, val: p.co9 + "%" },
                { label: t.yellow4, val: p.y3 + "%" },
                { label: "O/1.5", val: (100 - p.o25) + "%" },
              ].map((s, i) => (
                <div key={i} className="bg-surface rounded-lg p-2 text-center">
                  <div className="text-xs text-muted">{s.label}</div>
                  <div className="text-sm font-bold text-white">{s.val}</div>
                </div>
              ))}
            </div>

            {/* AI Button */}
            <button onClick={fetchAnalysis} disabled={loadingAI}
              className={`w-full py-2.5 rounded-xl text-sm font-bold transition ${isVip ? "bg-grad-purple text-white" : "bg-hi text-muted cursor-not-allowed"}`}>
              {!isVip ? "🔒 VIP — " + t.aiDeep : loadingAI ? "⏳ AI tahlil qilmoqda..." : showAI ? t.hide : t.aiDeep}
            </button>

            {/* AI Analysis */}
            {showAI && analysis && (
              <div className="bg-surface rounded-xl p-3 text-xs text-white/80 leading-relaxed whitespace-pre-wrap max-h-96 overflow-y-auto">
                {analysis}
              </div>
            )}
          </div>
        )}

        {tab === "h2h" && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <div className="text-center">
                <div className="text-2xl font-black text-green">{match.h2h.hW}</div>
                <div className="text-xs text-muted">{match.home_short}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-black text-amber">{match.h2h.d}</div>
                <div className="text-xs text-muted">Durrang</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-black text-danger">{match.h2h.aW}</div>
                <div className="text-xs text-muted">{match.away_short}</div>
              </div>
            </div>
            {match.h2h.goals?.length > 0 && (
              <div className="bg-surface rounded-xl p-3">
                <div className="text-xs text-muted mb-2">So'ngi o'yinlar</div>
                <div className="flex gap-2 flex-wrap">
                  {match.h2h.goals.map((g, i) => (
                    <span key={i} className="bg-hi px-2 py-1 rounded text-xs font-mono text-white">{g}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "form" && (
          <div className="space-y-3">
            <div>
              <div className="text-xs text-muted mb-1">{match.home_team}</div>
              <div className="flex gap-1">
                {match.home_form.map((f, i) => (
                  <span key={i} className={`w-7 h-7 rounded flex items-center justify-center text-xs font-black ${f === "W" ? "bg-green/20 text-green" : f === "L" ? "bg-danger/20 text-danger" : "bg-amber/20 text-amber"}`}>{f}</span>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted mb-1">{match.away_team}</div>
              <div className="flex gap-1">
                {match.away_form.map((f, i) => (
                  <span key={i} className={`w-7 h-7 rounded flex items-center justify-center text-xs font-black ${f === "W" ? "bg-green/20 text-green" : f === "L" ? "bg-danger/20 text-danger" : "bg-amber/20 text-amber"}`}>{f}</span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <div className="bg-surface rounded-lg p-2">
                <div className="text-xs text-muted">PPG</div>
                <div className="font-bold text-white">{match.home_ppg} / {match.away_ppg}</div>
              </div>
              <div className="bg-surface rounded-lg p-2">
                <div className="text-xs text-muted">Gol avg</div>
                <div className="font-bold text-white">{match.home_gf} / {match.away_gf}</div>
              </div>
            </div>
          </div>
        )}

        {tab === "lineup" && (
          <div className="text-center py-4">
            {match.lineup_key ? (
              <div className="text-xs text-muted">Tarkib mavjud</div>
            ) : (
              <div className="text-xs text-muted">Tarkib hali e'lon qilinmagan</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Results Screen ───────────────────────────────────────────────────────────
function ResultsScreen({ lang }: { lang: Lang }) {
  const [results, setResults] = useState<PastResult[]>([]);
  useEffect(() => {
    fetch("/api/results").then(r => r.json()).then(d => setResults(d.results || []));
  }, []);
  const correct = results.filter(r => r.correct).length;
  const pct = results.length ? Math.round(correct / results.length * 100) : 0;
  return (
    <div className="space-y-4">
      <div className="bg-card border border-border rounded-2xl p-4 flex justify-between">
        <div className="text-center">
          <div className="text-2xl font-black text-green">{correct}</div>
          <div className="text-xs text-muted">To'g'ri</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-black text-danger">{results.length - correct}</div>
          <div className="text-xs text-muted">Noto'g'ri</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-black text-purple">{pct}%</div>
          <div className="text-xs text-muted">{TR[lang].winRate}</div>
        </div>
      </div>
      {results.map(r => (
        <div key={r.id} className={`bg-card border rounded-xl p-3 flex items-center justify-between ${r.correct ? "border-green/30" : "border-danger/30"}`}>
          <div>
            <div className="text-sm font-semibold">{r.home_team} vs {r.away_team}</div>
            <div className="text-xs text-muted">{r.match_date}</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-muted">Bashorat: <span className="text-white font-bold">{r.prediction}</span></div>
            <div className="text-xs text-muted">Natija: <span className={r.correct ? "text-green font-bold" : "text-danger font-bold"}>{r.actual}</span></div>
          </div>
          <div className={`text-xl ${r.correct ? "text-green" : "text-danger"}`}>{r.correct ? "✓" : "✗"}</div>
        </div>
      ))}
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [session, setSession] = useState<Session | null>(null);
  const [lang, setLang] = useState<Lang>("uz");
  const [matches, setMatches] = useState<Match[]>([]);
  const [ads, setAds] = useState<Ad[]>([]);
  const [tab, setTab] = useState<"matches" | "results" | "favorites">("matches");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [league, setLeague] = useState("all");
  const [loading, setLoading] = useState(false);

  const t = TR[lang];

  useEffect(() => {
    const s = getSession();
    if (s) {
      const exp = new Date(s.expiresAt);
      if (exp > new Date()) setSession(s);
      else clearSession();
    }
    const favs = JSON.parse(localStorage.getItem("ba_favs") || "[]");
    setFavorites(favs);
    const savedLang = localStorage.getItem("ba_lang") as Lang || "uz";
    setLang(savedLang);
  }, []);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [mRes, aRes] = await Promise.all([
        fetch("/api/matches"),
        fetch("/api/ads"),
      ]);
      const mData = await mRes.json();
      const aData = await aRes.json();
      setMatches(mData.matches || []);
      setAds(aData.ads || []);
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { if (session) loadData(); }, [session, loadData]);

  function toggleFav(id: string) {
    const next = favorites.includes(id) ? favorites.filter(f => f !== id) : [...favorites, id];
    setFavorites(next);
    localStorage.setItem("ba_favs", JSON.stringify(next));
  }

  function changeLang(l: Lang) {
    setLang(l);
    localStorage.setItem("ba_lang", l);
  }

  function logout() { clearSession(); setSession(null); }

  if (!session) return <LoginScreen lang={lang} onLogin={setSession} />;

  const leagues = ["all", ...Array.from(new Set(matches.map(m => m.league)))];
  const filtered = tab === "favorites"
    ? matches.filter(m => favorites.includes(m.id))
    : matches.filter(m => league === "all" || m.league === league);

  const topAd = ads.find(a => a.position === "top");
  const midAd = ads.find(a => a.position === "mid");

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-border sticky top-0 z-50">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-black bg-grad-purple bg-clip-text text-transparent">{t.appName}</h1>
          <div className="flex items-center gap-2">
            <select value={lang} onChange={e => changeLang(e.target.value as Lang)}
              className="bg-hi text-white text-xs rounded-lg px-2 py-1 border-0 outline-none">
              <option value="uz">UZ</option>
              <option value="ru">RU</option>
              <option value="en">EN</option>
            </select>
            <span className={`text-xs px-2 py-1 rounded-full font-bold ${session.role === "vip" || session.role === "admin" ? "bg-purple/20 text-purple" : session.role === "std" ? "bg-blue/20 text-blue" : "bg-amber/20 text-amber"}`}>
              {session.role.toUpperCase()}
            </span>
            <button onClick={logout} className="text-xs text-muted hover:text-danger transition">{t.logout}</button>
          </div>
        </div>
      </header>

      {/* Top Ad */}
      {topAd && <div className="max-w-lg mx-auto px-4 pt-3"><AdBanner ad={topAd} /></div>}

      {/* Nav tabs */}
      <div className="max-w-lg mx-auto px-4 pt-3">
        <div className="flex bg-surface rounded-xl p-1 gap-1">
          {([["matches", t.matches], ["results", t.results], ["favorites", t.favorites]] as [typeof tab, string][]).map(([v, label]) => (
            <button key={v} onClick={() => setTab(v)}
              className={`flex-1 text-xs py-2 rounded-lg font-semibold transition ${tab === v ? "bg-purple text-white" : "text-muted"}`}>
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="max-w-lg mx-auto px-4 py-4 space-y-4">
        {tab === "results" ? (
          <ResultsScreen lang={lang} />
        ) : (
          <>
            {/* League filter */}
            {tab === "matches" && (
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                {leagues.map(l => (
                  <button key={l} onClick={() => setLeague(l)}
                    className={`flex-shrink-0 text-xs px-3 py-1.5 rounded-full font-semibold transition ${league === l ? "bg-purple text-white" : "bg-surface text-muted"}`}>
                    {l === "all" ? t.allLeagues : l}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="text-center py-12 text-muted text-sm">⏳ Yuklanmoqda...</div>
            )}

            {!loading && filtered.length === 0 && (
              <div className="text-center py-12 text-muted text-sm">
                {tab === "favorites" ? t.noFav : "O'yinlar topilmadi"}
              </div>
            )}

            {filtered.map((m, i) => (
              <div key={m.id}>
                {i === 2 && midAd && <AdBanner ad={midAd} />}
                <MatchCard match={m} lang={lang} role={session.role} isFav={favorites.includes(m.id)} onFav={toggleFav} />
              </div>
            ))}
          </>
        )}
      </main>
    </div>
  );
}
