import { useState, useRef, useEffect } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Montserrat:wght@300;400;500;600&display=swap');`;

const CSS = `
  ${FONTS}
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #080808;
    --surface: #111111;
    --surface2: #181818;
    --border: #2a2a2a;
    --gold: #c9a84c;
    --gold-dim: #8a6f2e;
    --gold-glow: rgba(201,168,76,0.15);
    --cream: #f0e6cc;
    --muted: #666;
    --text: #e8dcc8;
    --red: #8b2020;
    --font-display: 'Cormorant Garamond', Georgia, serif;
    --font-body: 'Montserrat', sans-serif;
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--font-body);
    min-height: 100vh;
    overflow-x: hidden;
  }

  /* Film grain overlay */
  body::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
    pointer-events: none;
    z-index: 9999;
    opacity: 0.6;
  }

  .app {
    max-width: 1100px;
    margin: 0 auto;
    padding: 0 24px 80px;
  }

  /* Header */
  .header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    padding: 48px 0 40px;
    border-bottom: 1px solid var(--border);
    margin-bottom: 48px;
    animation: fadeUp 0.8s ease both;
  }

  .logo {
    font-family: var(--font-display);
    font-size: 2.8rem;
    font-weight: 300;
    color: var(--cream);
    letter-spacing: 0.04em;
    line-height: 1;
  }

  .logo span {
    color: var(--gold);
    font-style: italic;
  }

  .logo-sub {
    font-family: var(--font-body);
    font-size: 0.65rem;
    font-weight: 500;
    letter-spacing: 0.25em;
    color: var(--muted);
    text-transform: uppercase;
    margin-top: 6px;
  }

  /* Tabs */
  .tabs {
    display: flex;
    gap: 0;
    border: 1px solid var(--border);
    border-radius: 2px;
    overflow: hidden;
    animation: fadeUp 0.8s 0.1s ease both;
  }

  .tab {
    padding: 10px 20px;
    font-family: var(--font-body);
    font-size: 0.68rem;
    font-weight: 500;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    background: transparent;
    color: var(--muted);
    border: none;
    cursor: pointer;
    transition: all 0.2s;
    border-right: 1px solid var(--border);
    white-space: nowrap;
  }

  .tab:last-child { border-right: none; }

  .tab:hover { color: var(--gold); background: var(--gold-glow); }

  .tab.active {
    background: var(--gold);
    color: #000;
    font-weight: 600;
  }

  /* Panels */
  .panel {
    animation: fadeUp 0.5s ease both;
  }

  .panel-title {
    font-family: var(--font-display);
    font-size: 1.8rem;
    font-weight: 300;
    color: var(--cream);
    margin-bottom: 6px;
    letter-spacing: 0.02em;
  }

  .panel-desc {
    font-size: 0.75rem;
    color: var(--muted);
    letter-spacing: 0.08em;
    margin-bottom: 32px;
    font-weight: 300;
  }

  /* Search input */
  .search-row {
    display: flex;
    gap: 12px;
    margin-bottom: 32px;
  }

  .input-wrap {
    flex: 1;
    position: relative;
  }

  .search-input {
    width: 100%;
    padding: 16px 20px;
    background: var(--surface);
    border: 1px solid var(--border);
    color: var(--text);
    font-family: var(--font-body);
    font-size: 0.85rem;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
    border-radius: 2px;
  }

  .search-input::placeholder { color: #444; }

  .search-input:focus {
    border-color: var(--gold-dim);
    box-shadow: 0 0 0 3px var(--gold-glow);
  }

  .btn {
    padding: 16px 28px;
    background: var(--gold);
    color: #000;
    font-family: var(--font-body);
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    border: none;
    cursor: pointer;
    border-radius: 2px;
    transition: all 0.2s;
    white-space: nowrap;
  }

  .btn:hover { background: var(--cream); }
  .btn:disabled { opacity: 0.4; cursor: not-allowed; }

  .btn-outline {
    background: transparent;
    color: var(--gold);
    border: 1px solid var(--gold-dim);
  }

  .btn-outline:hover { background: var(--gold-glow); color: var(--cream); }

  /* Mood grid */
  .mood-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
    margin-bottom: 32px;
  }

  .mood-card {
    padding: 18px 14px;
    background: var(--surface);
    border: 1px solid var(--border);
    cursor: pointer;
    text-align: center;
    transition: all 0.25s;
    border-radius: 2px;
  }

  .mood-card:hover, .mood-card.selected {
    border-color: var(--gold);
    background: var(--gold-glow);
  }

  .mood-card.selected { box-shadow: inset 0 0 0 1px var(--gold); }

  .mood-emoji { font-size: 1.6rem; display: block; margin-bottom: 6px; }

  .mood-label {
    font-size: 0.65rem;
    font-weight: 500;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--muted);
  }

  .mood-card.selected .mood-label { color: var(--gold); }

  /* Watchlist textarea */
  .watch-textarea {
    width: 100%;
    min-height: 120px;
    padding: 16px 20px;
    background: var(--surface);
    border: 1px solid var(--border);
    color: var(--text);
    font-family: var(--font-body);
    font-size: 0.83rem;
    line-height: 1.7;
    outline: none;
    resize: vertical;
    border-radius: 2px;
    margin-bottom: 16px;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .watch-textarea:focus {
    border-color: var(--gold-dim);
    box-shadow: 0 0 0 3px var(--gold-glow);
  }

  .watch-textarea::placeholder { color: #3a3a3a; }

  /* Loading */
  .loading-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 60px 0;
    gap: 20px;
  }

  .film-reel {
    width: 48px;
    height: 48px;
    border: 2px solid var(--border);
    border-top-color: var(--gold);
    border-radius: 50%;
    animation: spin 0.9s linear infinite;
  }

  .loading-text {
    font-family: var(--font-display);
    font-size: 1.1rem;
    font-style: italic;
    color: var(--muted);
    letter-spacing: 0.05em;
  }

  @keyframes spin { to { transform: rotate(360deg); } }

  /* Results */
  .results-header {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 28px;
  }

  .results-title {
    font-family: var(--font-display);
    font-size: 1.4rem;
    font-weight: 300;
    color: var(--cream);
  }

  .results-divider {
    flex: 1;
    height: 1px;
    background: var(--border);
  }

  .results-count {
    font-size: 0.65rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--muted);
  }

  /* Movie cards */
  .movie-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 20px;
  }

  .movie-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 2px;
    overflow: hidden;
    transition: all 0.3s;
    animation: fadeUp 0.5s ease both;
  }

  .movie-card:hover {
    border-color: var(--gold-dim);
    transform: translateY(-3px);
    box-shadow: 0 12px 40px rgba(0,0,0,0.6), 0 0 0 1px var(--gold-dim);
  }

  .movie-card-header {
    padding: 22px 22px 14px;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 12px;
  }

  .movie-title {
    font-family: var(--font-display);
    font-size: 1.2rem;
    font-weight: 400;
    color: var(--cream);
    line-height: 1.3;
    letter-spacing: 0.01em;
  }

  .movie-year {
    font-size: 0.65rem;
    color: var(--muted);
    font-weight: 300;
    margin-top: 3px;
    letter-spacing: 0.1em;
  }

  .movie-score {
    background: var(--gold);
    color: #000;
    font-size: 0.75rem;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 1px;
    white-space: nowrap;
    letter-spacing: 0.05em;
    flex-shrink: 0;
  }

  .movie-genres {
    padding: 0 22px 14px;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .genre-tag {
    font-size: 0.6rem;
    font-weight: 500;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--gold-dim);
    border: 1px solid var(--gold-dim);
    padding: 3px 8px;
    border-radius: 1px;
  }

  .movie-divider {
    height: 1px;
    background: var(--border);
    margin: 0 22px;
  }

  .movie-reason {
    padding: 16px 22px 22px;
  }

  .reason-label {
    font-size: 0.6rem;
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 8px;
  }

  .reason-text {
    font-size: 0.78rem;
    line-height: 1.7;
    color: #999;
    font-weight: 300;
  }

  /* Error */
  .error-box {
    padding: 20px 24px;
    background: rgba(139,32,32,0.12);
    border: 1px solid rgba(139,32,32,0.4);
    border-radius: 2px;
    font-size: 0.8rem;
    color: #e07070;
    line-height: 1.6;
  }

  /* Analysis result */
  .analysis-box {
    padding: 24px 28px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-left: 3px solid var(--gold);
    border-radius: 2px;
    margin-bottom: 32px;
    font-size: 0.82rem;
    line-height: 1.8;
    color: #aaa;
  }

  .analysis-box h4 {
    font-family: var(--font-display);
    font-size: 1.1rem;
    font-weight: 400;
    color: var(--cream);
    margin-bottom: 12px;
    letter-spacing: 0.02em;
  }

  /* Mood result banner */
  .mood-banner {
    padding: 16px 22px;
    background: linear-gradient(90deg, var(--gold-glow), transparent);
    border: 1px solid var(--gold-dim);
    border-radius: 2px;
    margin-bottom: 28px;
    font-size: 0.78rem;
    color: var(--gold);
    font-style: italic;
    font-family: var(--font-display);
    font-size: 1rem;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* Staggered cards */
  .movie-card:nth-child(1) { animation-delay: 0.05s; }
  .movie-card:nth-child(2) { animation-delay: 0.12s; }
  .movie-card:nth-child(3) { animation-delay: 0.19s; }
  .movie-card:nth-child(4) { animation-delay: 0.26s; }
  .movie-card:nth-child(5) { animation-delay: 0.33s; }
  .movie-card:nth-child(6) { animation-delay: 0.40s; }

  .hint {
    font-size: 0.72rem;
    color: #3d3d3d;
    font-style: italic;
    margin-bottom: 20px;
    line-height: 1.6;
  }

  .section-label {
    font-size: 0.62rem;
    font-weight: 600;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 12px;
  }

  @media (max-width: 680px) {
    .mood-grid { grid-template-columns: repeat(2, 1fr); }
    .tabs .tab { padding: 10px 12px; font-size: 0.6rem; }
    .logo { font-size: 2rem; }
    .header { flex-direction: column; align-items: flex-start; gap: 20px; }
  }
`;

const MOODS = [
  { emoji: "🌙", label: "Dark & Brooding", value: "dark, psychological, noir, gritty, intense" },
  { emoji: "😂", label: "Light & Funny", value: "comedy, lighthearted, feel-good, witty, humorous" },
  { emoji: "❤️", label: "Romantic", value: "romance, love story, emotional, heartwarming, passionate" },
  { emoji: "🚀", label: "Adventurous", value: "action, adventure, thrilling, epic, fast-paced" },
  { emoji: "😱", label: "Tense & Scary", value: "horror, thriller, suspense, creepy, disturbing" },
  { emoji: "🧠", label: "Mind-Bending", value: "mind-bending, complex, intellectual, philosophical, thought-provoking" },
  { emoji: "😭", label: "Emotional", value: "emotional, tearjerker, deeply moving, drama, bittersweet" },
  { emoji: "✨", label: "Inspiring", value: "inspiring, uplifting, motivational, hopeful, triumphant" },
];

async function callClaude(systemPrompt, userPrompt) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: systemPrompt,
      messages: [{ role: "user", content: userPrompt }],
    }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message);
  return data.content.map(b => b.text || "").join("");
}

function parseMovies(text) {
  try {
    const clean = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);
    return Array.isArray(parsed) ? parsed : parsed.movies || [];
  } catch {
    // fallback: try to extract JSON array
    const match = text.match(/\[[\s\S]*\]/);
    if (match) {
      try { return JSON.parse(match[0]); } catch {}
    }
    return [];
  }
}

const MOVIE_SYSTEM = `You are a world-class cinephile and movie recommendation AI. 
Return ONLY a valid JSON array of movie objects — no markdown, no preamble, no explanation outside the JSON.
Each object must have exactly these keys:
- "title": string (movie title)
- "year": number (release year)  
- "genres": string[] (2-4 genre tags)
- "score": string (match score like "97%" or "9.4/10")
- "reason": string (2-3 sentences explaining why this matches the request, personalized and insightful)

Return between 4 and 6 movies. Be specific and confident in your selections.`;

export default function App() {
  const [tab, setTab] = useState("search");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [movies, setMovies] = useState([]);
  const [moodBanner, setMoodBanner] = useState("");
  const [analysis, setAnalysis] = useState("");

  // Search tab
  const [query, setQuery] = useState("");

  // Mood tab
  const [selectedMood, setSelectedMood] = useState(null);
  const [moodNote, setMoodNote] = useState("");

  // Taste tab
  const [watchlist, setWatchlist] = useState("");
  const [tasteResult, setTasteResult] = useState("");

  const reset = () => { setMovies([]); setError(""); setMoodBanner(""); setAnalysis(""); };

  // ── Natural Language Search ──
  async function handleSearch() {
    if (!query.trim()) return;
    reset(); setLoading(true);
    try {
      const text = await callClaude(MOVIE_SYSTEM,
        `The user is searching for movies using this natural language query: "${query}"\n\nFind the best matching movies. Be precise and diverse in your picks.`
      );
      const ms = parseMovies(text);
      if (!ms.length) throw new Error("No movies found. Try rephrasing your query.");
      setMovies(ms);
    } catch (e) { setError(e.message); }
    setLoading(false);
  }

  // ── Mood-Based ──
  async function handleMood() {
    if (!selectedMood) return;
    reset(); setLoading(true);
    try {
      const extra = moodNote.trim() ? ` Additional context: "${moodNote}"` : "";
      const text = await callClaude(MOVIE_SYSTEM,
        `The user wants movies matching this mood/vibe: "${selectedMood.value}".${extra}\n\nCurate films that perfectly capture this emotional register.`
      );
      const ms = parseMovies(text);
      if (!ms.length) throw new Error("Couldn't generate mood picks. Try again.");
      setMovies(ms);
      setMoodBanner(`Curated for mood: ${selectedMood.label} ${selectedMood.emoji}`);
    } catch (e) { setError(e.message); }
    setLoading(false);
  }

  // ── Taste Analysis ──
  async function handleTaste() {
    if (!watchlist.trim()) return;
    reset(); setLoading(true);
    try {
      // Step 1: Analyze taste
      const analysisText = await callClaude(
        `You are a film critic and taste analyst. Analyze the user's movie list and describe their cinematic taste profile in 3-4 sentences. Be specific, insightful, and use film vocabulary. Do NOT return JSON here — return plain prose only.`,
        `Here are movies this user has watched and enjoyed:\n${watchlist}`
      );
      setAnalysis(analysisText);

      // Step 2: Recommend based on taste
      const recText = await callClaude(MOVIE_SYSTEM,
        `Based on this user's taste profile: "${analysisText}"\n\nTheir watch history includes: ${watchlist}\n\nRecommend movies they haven't seen that perfectly match their taste. Avoid recommending anything they've already listed.`
      );
      const ms = parseMovies(recText);
      if (!ms.length) throw new Error("Couldn't generate recommendations. Try adding more movies to your list.");
      setMovies(ms);
    } catch (e) { setError(e.message); }
    setLoading(false);
  }

  return (
    <>
      <style>{CSS}</style>
      <div className="app">
        {/* Header */}
        <header className="header">
          <div>
            <div className="logo">Ciné<span>match</span></div>
            <div className="logo-sub">AI-Powered Film Discovery</div>
          </div>
          <nav className="tabs">
            {[
              { id: "search", label: "Search" },
              { id: "mood", label: "By Mood" },
              { id: "taste", label: "Taste Analysis" },
            ].map(t => (
              <button
                key={t.id}
                className={`tab ${tab === t.id ? "active" : ""}`}
                onClick={() => { setTab(t.id); reset(); }}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </header>

        {/* Search Tab */}
        {tab === "search" && (
          <div className="panel">
            <h2 className="panel-title">Natural Language Search</h2>
            <p className="panel-desc">Describe what you want in plain English — theme, feeling, era, style</p>
            <p className="hint">Try: "A slow-burn psychological thriller set in a remote location" or "Something like Blade Runner but with more heart"</p>
            <div className="search-row">
              <div className="input-wrap">
                <input
                  className="search-input"
                  placeholder="e.g. mind-bending sci-fi with a philosophical twist..."
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && handleSearch()}
                />
              </div>
              <button className="btn" onClick={handleSearch} disabled={loading || !query.trim()}>
                Discover
              </button>
            </div>
          </div>
        )}

        {/* Mood Tab */}
        {tab === "mood" && (
          <div className="panel">
            <h2 className="panel-title">Mood-Based Filtering</h2>
            <p className="panel-desc">Tell us how you feel tonight — we'll find the perfect film</p>
            <div className="section-label">Select your mood</div>
            <div className="mood-grid">
              {MOODS.map(m => (
                <div
                  key={m.label}
                  className={`mood-card ${selectedMood?.label === m.label ? "selected" : ""}`}
                  onClick={() => setSelectedMood(m)}
                >
                  <span className="mood-emoji">{m.emoji}</span>
                  <span className="mood-label">{m.label}</span>
                </div>
              ))}
            </div>
            <div className="input-wrap" style={{ marginBottom: 16 }}>
              <input
                className="search-input"
                placeholder="Optional: add a detail (e.g. 'but nothing too violent')"
                value={moodNote}
                onChange={e => setMoodNote(e.target.value)}
              />
            </div>
            <button className="btn" onClick={handleMood} disabled={loading || !selectedMood}>
              Find My Films
            </button>
          </div>
        )}

        {/* Taste Tab */}
        {tab === "taste" && (
          <div className="panel">
            <h2 className="panel-title">Taste Analysis</h2>
            <p className="panel-desc">Share your watch history — we'll decode your cinematic DNA and find what you'll love next</p>
            <p className="hint">List 5–15 movies you've enjoyed, one per line or comma-separated</p>
            <textarea
              className="watch-textarea"
              placeholder={"Parasite\nDrive\nThe Lobster\nMidnight in Paris\nHer\nOldboy\nEternal Sunshine..."}
              value={watchlist}
              onChange={e => setWatchlist(e.target.value)}
            />
            <button className="btn" onClick={handleTaste} disabled={loading || !watchlist.trim()}>
              Analyse My Taste
            </button>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="loading-wrap">
            <div className="film-reel" />
            <div className="loading-text">
              {tab === "taste" ? "Decoding your cinematic identity…" :
               tab === "mood" ? "Setting the mood…" :
               "Searching the archives…"}
            </div>
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="error-box">⚠ {error}</div>
        )}

        {/* Results */}
        {!loading && movies.length > 0 && (
          <div style={{ marginTop: 40 }}>
            {analysis && (
              <div className="analysis-box">
                <h4>Your Cinematic DNA</h4>
                {analysis}
              </div>
            )}
            {moodBanner && <div className="mood-banner">{moodBanner}</div>}
            <div className="results-header">
              <span className="results-title">Recommended Films</span>
              <span className="results-divider" />
              <span className="results-count">{movies.length} selections</span>
            </div>
            <div className="movie-grid">
              {movies.map((m, i) => (
                <div className="movie-card" key={i}>
                  <div className="movie-card-header">
                    <div>
                      <div className="movie-title">{m.title}</div>
                      <div className="movie-year">{m.year}</div>
                    </div>
                    {m.score && <div className="movie-score">{m.score}</div>}
                  </div>
                  {m.genres?.length > 0 && (
                    <div className="movie-genres">
                      {m.genres.map((g, gi) => (
                        <span className="genre-tag" key={gi}>{g}</span>
                      ))}
                    </div>
                  )}
                  <div className="movie-divider" />
                  <div className="movie-reason">
                    <div className="reason-label">Why this film</div>
                    <div className="reason-text">{m.reason}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
