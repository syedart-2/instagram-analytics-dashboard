import { useState } from "react";

const data = {
  accounts: [
    { name: "Persian", handle: "@towardseternitypersian", posts: 470, views: 39647443, avgViews: 84356, likes: 2691350, shares: 1178784, follows: 158910, saves: 263311, engRate: 10.56, shareRate: 2.97, tier: "star" },
    { name: "Uzbek", handle: "@towardsuzbek", posts: 476, views: 37695419, avgViews: 79192, likes: 2937453, shares: 1237226, follows: 166821, saves: 157762, engRate: 11.63, shareRate: 3.28, tier: "star" },
    { name: "Urdu/Hindi", handle: "@towardseternityurdu_", posts: 497, views: 26139687, avgViews: 52595, likes: 1670874, shares: 735246, follows: 82691, saves: 139776, engRate: 9.82, shareRate: 2.81, tier: "strong" },
    { name: "Russian", handle: "@towardseternityrussian", posts: 508, views: 13528242, avgViews: 26630, likes: 896778, shares: 245573, follows: 33752, saves: 75377, engRate: 9.12, shareRate: 1.82, tier: "strong" },
    { name: "Bangla", handle: "@towardseternitybangla", posts: 445, views: 9241661, avgViews: 20768, likes: 656577, shares: 118585, follows: 29051, saves: 39137, engRate: 8.88, shareRate: 1.28, tier: "mid" },
    { name: "Arabic", handle: "@towardseternityarabic", posts: 499, views: 5903834, avgViews: 11831, likes: 342932, shares: 68501, follows: 16893, saves: 23262, engRate: 7.51, shareRate: 1.16, tier: "mid" },
    { name: "Hindi", handle: "@towardseternityhindi", posts: 459, views: 4603829, avgViews: 10030, likes: 458016, shares: 257604, follows: 16427, saves: 18308, engRate: 16.07, shareRate: 5.60, tier: "hidden_gem" },
    { name: "Deutsch", handle: "@towardseternitydeutsch", posts: 480, views: 1366741, avgViews: 2847, likes: 48104, shares: 6561, follows: 4564, saves: 7536, engRate: 4.63, shareRate: 0.48, tier: "needs_work" },
    { name: "Français", handle: "@towardseternityfrancais", posts: 454, views: 235065, avgViews: 518, likes: 8701, shares: 662, follows: 391, saves: 884, engRate: 4.42, shareRate: 0.28, tier: "needs_work" },
    { name: "Español", handle: "@towardseternityespanol", posts: 301, views: 70873, avgViews: 235, likes: 2435, shares: 173, follows: 17, saves: 383, engRate: 4.36, shareRate: 0.24, tier: "needs_work" },
  ],
  monthlyTrend: {
    "Persian": [{ m: "Nov", v: 1841007 }, { m: "Dec", v: 1268363 }, { m: "Jan", v: 1182663 }, { m: "Feb", v: 699163 }, { m: "Mar", v: 315345 }, { m: "Apr", v: 83771 }],
    "Uzbek": [{ m: "Nov", v: 2482397 }, { m: "Dec", v: 4868566 }, { m: "Jan", v: 4045838 }, { m: "Feb", v: 1284990 }, { m: "Mar", v: 398085 }, { m: "Apr", v: 286367 }],
    "Urdu/Hindi": [{ m: "Nov", v: 1047886 }, { m: "Dec", v: 1857894 }, { m: "Jan", v: 1353906 }, { m: "Feb", v: 607172 }, { m: "Mar", v: 376527 }, { m: "Apr", v: 152328 }],
    "Russian": [{ m: "Nov", v: 93421 }, { m: "Dec", v: 116003 }, { m: "Jan", v: 1060357 }, { m: "Feb", v: 86071 }, { m: "Mar", v: 68564 }, { m: "Apr", v: 90087 }],
    "Bangla": [{ m: "Nov", v: 435137 }, { m: "Dec", v: 519619 }, { m: "Jan", v: 369808 }, { m: "Feb", v: 264638 }, { m: "Mar", v: 212584 }, { m: "Apr", v: 65575 }],
    "Hindi": [{ m: "Nov", v: 473108 }, { m: "Dec", v: 131247 }, { m: "Jan", v: 162742 }, { m: "Feb", v: 80533 }, { m: "Mar", v: 41647 }, { m: "Apr", v: 12473 }],
  },
  duration: [
    { range: "0–15s", avg: 19506, count: 685 },
    { range: "16–30s", avg: 20134, count: 724 },
    { range: "31–45s", avg: 27766, count: 856 },
    { range: "46–60s", avg: 36306, count: 1140 },
    { range: "61–90s", avg: 43574, count: 547 },
    { range: "91–120s", avg: 11898, count: 53 },
  ],
  themes: [
    { name: "Quran/Hadith", avgViews: 41717, avgShares: 464, avgSaves: 164, icon: "📖" },
    { name: "Prophet Stories", avgViews: 29890, avgShares: 731, avgSaves: 158, icon: "🕌" },
    { name: "Prayer/Salah", avgViews: 19472, avgShares: 518, avgSaves: 130, icon: "🤲" },
    { name: "POV/Humor", avgViews: 17979, avgShares: 173, avgSaves: 31, icon: "😂" },
    { name: "Revert Stories", avgViews: 3723, avgShares: 34, avgSaves: 22, icon: "💚" },
    { name: "Death/Afterlife", avgViews: 1480, avgShares: 11, avgSaves: 6, icon: "🌙" },
  ],
};

const fmt = (n) => {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n.toString();
};

const tierColors = {
  star: { bg: "#1a3a2a", border: "#22c55e", text: "#4ade80", label: "Star Performer" },
  strong: { bg: "#1a2a3a", border: "#3b82f6", text: "#60a5fa", label: "Strong" },
  mid: { bg: "#2a2a1a", border: "#eab308", text: "#facc15", label: "Mid-Tier" },
  hidden_gem: { bg: "#2a1a2a", border: "#a855f7", text: "#c084fc", label: "Hidden Gem" },
  needs_work: { bg: "#2a1a1a", border: "#ef4444", text: "#f87171", label: "Needs Work" },
};

const Bar = ({ value, max, color = "#22c55e" }) => (
  <div style={{ width: "100%", height: 8, background: "#1a1a2e", borderRadius: 4, overflow: "hidden" }}>
    <div style={{ width: `${(value / max) * 100}%`, height: "100%", background: color, borderRadius: 4, transition: "width 0.6s ease" }} />
  </div>
);

const MiniBarChart = ({ items, valueKey, max, color }) => (
  <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 60 }}>
    {items.map((item, i) => (
      <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
        <div style={{ width: "100%", background: color, borderRadius: "3px 3px 0 0", height: `${(item[valueKey] / max) * 100}%`, minHeight: 2, opacity: 0.7 + (i / items.length) * 0.3, transition: "height 0.4s ease" }} />
        <span style={{ fontSize: 9, color: "#666", marginTop: 2 }}>{item.m || item.range}</span>
      </div>
    ))}
  </div>
);

export default function Dashboard() {
  const [tab, setTab] = useState("overview");
  const [selectedAccount, setSelectedAccount] = useState(null);
  const totalViews = data.accounts.reduce((s, a) => s + a.views, 0);
  const totalFollows = data.accounts.reduce((s, a) => s + a.follows, 0);
  const totalShares = data.accounts.reduce((s, a) => s + a.shares, 0);

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "accounts", label: "Account Deep Dive" },
    { id: "content", label: "Content Strategy" },
    { id: "action", label: "Action Plan" },
  ];

  return (
    <div style={{ fontFamily: "'Segoe UI', Tahoma, sans-serif", background: "#0a0a14", color: "#e0e0e0", minHeight: "100vh", padding: "20px 16px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 11, letterSpacing: 4, color: "#22c55e", textTransform: "uppercase", marginBottom: 6 }}>Towards Eternity Network</div>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: "#fff", margin: 0 }}>Instagram Analytics Report</h1>
          <p style={{ color: "#666", fontSize: 13, margin: "6px 0 0" }}>10 Language Pages · Jan 2025 – Apr 2026</p>
        </div>

        {/* Top Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 20 }}>
          {[
            { label: "Total Views", value: fmt(totalViews), sub: "138.4M", color: "#22c55e" },
            { label: "Total Follows", value: fmt(totalFollows), sub: "509.5K gained", color: "#3b82f6" },
            { label: "Total Shares", value: fmt(totalShares), sub: "3.85M", color: "#a855f7" },
            { label: "Avg Eng. Rate", value: "8.7%", sub: "across all pages", color: "#eab308" },
          ].map((s, i) => (
            <div key={i} style={{ background: "#12121e", borderRadius: 10, padding: "14px 12px", borderLeft: `3px solid ${s.color}` }}>
              <div style={{ fontSize: 10, color: "#888", textTransform: "uppercase", letterSpacing: 1 }}>{s.label}</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: s.color, margin: "4px 0 2px" }}>{s.value}</div>
              <div style={{ fontSize: 10, color: "#555" }}>{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, marginBottom: 20, background: "#12121e", borderRadius: 8, padding: 3 }}>
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{ flex: 1, padding: "8px 6px", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600, background: tab === t.id ? "#22c55e" : "transparent", color: tab === t.id ? "#000" : "#888", transition: "all 0.2s" }}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {tab === "overview" && (
          <div>
            <h3 style={{ fontSize: 15, color: "#fff", margin: "0 0 12px", borderBottom: "1px solid #1a1a2e", paddingBottom: 8 }}>Account Rankings by Total Views</h3>
            {data.accounts.map((acc, i) => {
              const tc = tierColors[acc.tier];
              return (
                <div key={i} style={{ background: tc.bg, border: `1px solid ${tc.border}30`, borderRadius: 10, padding: "12px 14px", marginBottom: 8, cursor: "pointer" }} onClick={() => { setSelectedAccount(acc.name); setTab("accounts"); }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                    <div>
                      <span style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>{i + 1}. {acc.name}</span>
                      <span style={{ fontSize: 10, color: "#666", marginLeft: 8 }}>{acc.handle}</span>
                    </div>
                    <span style={{ fontSize: 9, padding: "2px 8px", borderRadius: 10, background: `${tc.border}20`, color: tc.text, fontWeight: 600 }}>{tc.label}</span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8, fontSize: 11, marginBottom: 6 }}>
                    <div><span style={{ color: "#888" }}>Views:</span> <strong style={{ color: tc.text }}>{fmt(acc.views)}</strong></div>
                    <div><span style={{ color: "#888" }}>Avg:</span> <strong>{fmt(acc.avgViews)}</strong></div>
                    <div><span style={{ color: "#888" }}>Eng:</span> <strong>{acc.engRate}%</strong></div>
                    <div><span style={{ color: "#888" }}>Share:</span> <strong>{acc.shareRate}%</strong></div>
                  </div>
                  <Bar value={acc.views} max={data.accounts[0].views} color={tc.border} />
                </div>
              );
            })}

            {/* Critical Alert */}
            <div style={{ background: "#2a1a1a", border: "1px solid #ef444440", borderRadius: 10, padding: 16, marginTop: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#f87171", marginBottom: 8 }}>⚠️ Critical: Views Declining Across All Accounts</div>
              <p style={{ fontSize: 12, color: "#ccc", lineHeight: 1.6, margin: 0 }}>
                Almost every account shows a sharp drop from Dec/Jan peaks. Uzbek dropped from 4.8M/month → 286K. Persian from 1.8M → 83K. This is likely algorithmic — Instagram deprioritized your content style. The action plan tab has specific fixes.
              </p>
            </div>
          </div>
        )}

        {/* Accounts Deep Dive Tab */}
        {tab === "accounts" && (
          <div>
            <h3 style={{ fontSize: 15, color: "#fff", margin: "0 0 12px" }}>Monthly View Trends (Last 6 Months)</h3>
            {Object.entries(data.monthlyTrend).map(([name, months]) => {
              const max = Math.max(...months.map((m) => m.v));
              const acc = data.accounts.find((a) => a.name === name);
              const tc = tierColors[acc?.tier || "mid"];
              const change = ((months[months.length - 2]?.v - months[0]?.v) / months[0]?.v * 100).toFixed(0);
              return (
                <div key={name} style={{ background: "#12121e", borderRadius: 10, padding: 14, marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <span style={{ fontWeight: 600, fontSize: 13, color: "#fff" }}>{name}</span>
                    <span style={{ fontSize: 11, color: parseInt(change) > 0 ? "#4ade80" : "#f87171" }}>{change}% trend</span>
                  </div>
                  <MiniBarChart items={months} valueKey="v" max={max} color={tc.border} />
                </div>
              );
            })}

            <div style={{ background: "#1a1a2e", borderRadius: 10, padding: 14, marginTop: 12 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#fff", marginBottom: 8 }}>Key Insight: Hindi = Hidden Gem 💎</div>
              <p style={{ fontSize: 12, color: "#aaa", lineHeight: 1.6, margin: 0 }}>
                Hindi has the HIGHEST engagement rate (16.07%) and share rate (5.60%) of ALL accounts despite lower total views. This means the audience is extremely responsive — the content just needs more reach. Hindi should be a top priority for growth investment.
              </p>
            </div>
          </div>
        )}

        {/* Content Strategy Tab */}
        {tab === "content" && (
          <div>
            {/* Duration Analysis */}
            <h3 style={{ fontSize: 15, color: "#fff", margin: "0 0 12px" }}>Optimal Reel Duration</h3>
            <div style={{ background: "#12121e", borderRadius: 10, padding: 14, marginBottom: 16 }}>
              {data.duration.map((d, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <span style={{ fontSize: 11, color: "#888", width: 60, textAlign: "right" }}>{d.range}</span>
                  <div style={{ flex: 1 }}>
                    <Bar value={d.avg} max={43574} color={d.avg > 30000 ? "#22c55e" : d.avg > 20000 ? "#eab308" : "#ef4444"} />
                  </div>
                  <span style={{ fontSize: 11, color: "#fff", width: 45, textAlign: "right" }}>{fmt(d.avg)}</span>
                </div>
              ))}
              <div style={{ fontSize: 11, color: "#4ade80", marginTop: 8, padding: "8px 10px", background: "#0a2a1a", borderRadius: 6 }}>
                ✅ Sweet spot: <strong>45–90 seconds</strong> gets 2–3x more views than short clips. Stop making 10-15s content!
              </div>
            </div>

            {/* Content Themes */}
            <h3 style={{ fontSize: 15, color: "#fff", margin: "0 0 12px" }}>Content Theme Performance</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {data.themes.map((t, i) => (
                <div key={i} style={{ background: "#12121e", borderRadius: 10, padding: 12, borderLeft: `3px solid ${i < 2 ? "#22c55e" : i < 4 ? "#eab308" : "#ef4444"}` }}>
                  <div style={{ fontSize: 18, marginBottom: 4 }}>{t.icon}</div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#fff" }}>{t.name}</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: i < 2 ? "#4ade80" : i < 4 ? "#facc15" : "#f87171", margin: "4px 0" }}>{fmt(t.avgViews)}</div>
                  <div style={{ fontSize: 10, color: "#888" }}>avg views/post</div>
                  <div style={{ fontSize: 10, color: "#aaa", marginTop: 4 }}>Shares: {t.avgShares} · Saves: {t.avgSaves}</div>
                </div>
              ))}
            </div>

            <div style={{ background: "#0a2a1a", border: "1px solid #22c55e30", borderRadius: 10, padding: 14, marginTop: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#4ade80", marginBottom: 6 }}>📊 Content Mix Formula</div>
              <p style={{ fontSize: 11, color: "#ccc", lineHeight: 1.7, margin: 0 }}>
                <strong>40%</strong> Quran/Hadith explainers (highest views) · <strong>25%</strong> Prophet stories (highest shares) · <strong>20%</strong> POV/Humor (reach builder) · <strong>15%</strong> Prayer/Salah tips (saves & follows)
              </p>
            </div>

            {/* Best Times */}
            <h3 style={{ fontSize: 15, color: "#fff", margin: "16px 0 12px" }}>Best Posting Times (UTC)</h3>
            <div style={{ background: "#12121e", borderRadius: 10, padding: 14 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, fontSize: 12 }}>
                <div><span style={{ color: "#888" }}>Best Hours:</span> <strong style={{ color: "#4ade80" }}>5–8 AM UTC</strong></div>
                <div><span style={{ color: "#888" }}>Best Days:</span> <strong style={{ color: "#4ade80" }}>Sat, Thu, Tue</strong></div>
                <div><span style={{ color: "#888" }}>Worst Day:</span> <strong style={{ color: "#f87171" }}>Sunday</strong></div>
                <div><span style={{ color: "#888" }}>Peak Hour:</span> <strong style={{ color: "#4ade80" }}>6 AM UTC</strong></div>
              </div>
            </div>
          </div>
        )}

        {/* Action Plan Tab */}
        {tab === "action" && (
          <div>
            {[
              {
                title: "🚨 FIX #1: Stop the View Decline (ALL accounts)",
                priority: "CRITICAL",
                color: "#ef4444",
                items: [
                  "Your views crashed 70-90% since Dec/Jan across ALL accounts. This is an algorithm issue, not content quality.",
                  "Instagram is pushing Reels with strong hook + retention. Your first 3 seconds need a visual hook — text overlay, dramatic zoom, or provocative question.",
                  "Add captions/subtitles to EVERY reel. Instagram's algorithm now reads on-screen text to categorize content.",
                  "Reduce posting to 5/week per account and increase quality. Daily posting with low engagement HURTS your account score.",
                ],
              },
              {
                title: "📐 FIX #2: Optimize Video Duration",
                priority: "HIGH",
                color: "#eab308",
                items: [
                  "Your 45-90 second reels get 2-3x more views than short clips. STOP making 8-15 second reels.",
                  "The sweet spot is 50-70 seconds for Islamic educational content. This gives enough time for emotional storytelling.",
                  "Exception: POV humor can be 15-25s but MUST have strong punchline.",
                ],
              },
              {
                title: "💎 FIX #3: Prioritize Hindi (Hidden Gem)",
                priority: "HIGH",
                color: "#a855f7",
                items: [
                  "Hindi has 16% engagement and 5.6% share rate — the HIGHEST of all 10 pages. But only 4.6M views.",
                  "India has 350M+ Instagram users. Your Hindi content resonates deeply, it just needs reach.",
                  "Cross-promote viral Urdu content to Hindi (the audiences overlap). Collaborate with Indian Islamic influencers.",
                  "Use trending Hindi audio and hashtags specific to Indian Muslim community.",
                ],
              },
              {
                title: "🌍 FIX #4: Rescue European Pages (DE/FR/ES)",
                priority: "MEDIUM",
                color: "#3b82f6",
                items: [
                  "Deutsch (2.8K avg), Français (518 avg), Español (235 avg) are severely underperforming.",
                  "These markets need LOCALIZED content, not just translations. European Muslim audiences respond to integration topics, identity, Islamophobia rebuttals.",
                  "Collaborate with local European Muslim creators. Even 1 collab reel can 10x your reach.",
                  "Consider focusing on DE only (largest audience) and pausing FR/ES until DE reaches 50K+ followers.",
                ],
              },
              {
                title: "🔄 FIX #5: Boost Share Rate (Growth Engine)",
                priority: "HIGH",
                color: "#22c55e",
                items: [
                  "Shares are the #1 growth driver on Instagram in 2026. Your best content gets 10-20% share rates.",
                  "Content that gets shared: emotional Quran reminders, relatable Muslim humor, Palestine solidarity, 'tag a friend who...' posts.",
                  "Add explicit share CTAs: 'Share this with someone who needs it today' at the end of every reel.",
                  "Create 'saveable' carousel posts with Quran verses + translation — these get saved AND shared.",
                ],
              },
              {
                title: "📱 FIX #6: Content Format Mix",
                priority: "MEDIUM",
                color: "#eab308",
                items: [
                  "Your carousels (33K avg views) and images (36K avg) OUTPERFORM many of your reels. Use more carousels!",
                  "Persian gets massive views on IG images (3.8M on a single image post!). Test image posts with powerful quotes.",
                  "Use carousels for: Quran verse series, Islamic history timelines, prayer guides, myth-busting threads.",
                  "Ideal weekly mix: 3 Reels + 1 Carousel + 1 Image post per account.",
                ],
              },
            ].map((fix, i) => (
              <div key={i} style={{ background: "#12121e", borderRadius: 10, padding: 16, marginBottom: 10, borderLeft: `3px solid ${fix.color}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>{fix.title}</div>
                  <span style={{ fontSize: 9, padding: "2px 8px", borderRadius: 10, background: `${fix.color}20`, color: fix.color, fontWeight: 600 }}>{fix.priority}</span>
                </div>
                {fix.items.map((item, j) => (
                  <div key={j} style={{ fontSize: 12, color: "#bbb", lineHeight: 1.6, marginBottom: 6, paddingLeft: 12, borderLeft: `2px solid ${fix.color}20` }}>
                    {item}
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        <div style={{ textAlign: "center", padding: "20px 0 10px", fontSize: 10, color: "#333" }}>
          Towards Eternity Network · Data Analysis Report · April 2026
        </div>
      </div>
    </div>
  );
}
