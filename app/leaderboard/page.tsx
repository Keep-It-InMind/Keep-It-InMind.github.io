import type { Metadata } from "next";
import Link from "next/link";

const datasetUrl = "https://github.com/imlrz/InMind";

export const metadata: Metadata = {
  title: "Leaderboard — Keep It InMind",
  description:
    "Paper-reported InMind results for GPT-5-mini across retrieval-based memory systems and embeddings.",
};

type LeaderboardRow = {
  rank: number;
  system: string;
  embedding: string;
  naive: number;
  recall: number;
  application: number;
  family: "control" | "memory";
};

const rows: LeaderboardRow[] = [
  { rank: 1, system: "Naive RAG", embedding: "text-embedding-3-large", naive: 97.6, recall: 6.4, application: 16.0, family: "control" },
  { rank: 2, system: "MemoryOS", embedding: "text-embedding-3-large", naive: 96.8, recall: 7.2, application: 14.4, family: "memory" },
  { rank: 3, system: "Naive RAG", embedding: "MiniLM", naive: 92.0, recall: 0.8, application: 9.6, family: "control" },
  { rank: 3, system: "Naive RAG", embedding: "BM25", naive: 53.6, recall: 3.2, application: 9.6, family: "control" },
  { rank: 3, system: "A-Mem", embedding: "text-embedding-3-large", naive: 100.0, recall: 12.0, application: 9.6, family: "memory" },
  { rank: 6, system: "HippoRAG 2", embedding: "MiniLM", naive: 93.6, recall: 0.8, application: 8.8, family: "memory" },
  { rank: 7, system: "MemoryOS", embedding: "MiniLM", naive: 87.2, recall: 2.4, application: 8.0, family: "memory" },
  { rank: 8, system: "A-RAG", embedding: "text-embedding-3-large", naive: 93.6, recall: 11.2, application: 7.2, family: "memory" },
  { rank: 9, system: "xMemory", embedding: "text-embedding-3-large", naive: 91.2, recall: 6.4, application: 6.4, family: "memory" },
  { rank: 9, system: "Mem0", embedding: "text-embedding-3-large", naive: 76.8, recall: 6.4, application: 6.4, family: "memory" },
  { rank: 9, system: "A-Mem", embedding: "MiniLM", naive: 99.2, recall: 2.4, application: 6.4, family: "memory" },
  { rank: 12, system: "HippoRAG 2", embedding: "text-embedding-3-large", naive: 96.0, recall: 2.4, application: 5.6, family: "memory" },
  { rank: 13, system: "A-RAG", embedding: "MiniLM", naive: 97.6, recall: 5.6, application: 4.8, family: "memory" },
  { rank: 13, system: "xMemory", embedding: "MiniLM", naive: 84.8, recall: 3.2, application: 4.8, family: "memory" },
  { rank: 15, system: "Mem0", embedding: "MiniLM", naive: 76.0, recall: 2.4, application: 3.2, family: "memory" },
];

const formatScore = (value: number) => `${value.toFixed(1)}%`;

export default function Leaderboard() {
  return (
    <main className="leaderboard-page">
      <a className="skip-link" href="#leaderboard-table">Skip to leaderboard</a>

      <header className="site-header">
        <Link className="brand" href="/" aria-label="InMind home">
          <span className="brand-mark">IM</span>
          <span>InMind</span>
        </Link>
        <nav aria-label="Primary navigation">
          <Link href="/#benchmark">Benchmark</Link>
          <Link href="/#findings">Findings</Link>
          <Link href="/leaderboard/" aria-current="page">Leaderboard</Link>
          <Link href="/#resources">Resources</Link>
        </nav>
        <a className="nav-cta" href={datasetUrl} target="_blank" rel="noreferrer">
          Dataset <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="leaderboard-hero section-shell">
        <div className="leaderboard-intro">
          <p className="eyebrow"><span /> Paper results · 125 tasks</p>
          <h1>InMind<br /><em>Leaderboard.</em></h1>
          <p>
            A single view of every backbone and query-time memory configuration reported in the paper&apos;s
            main results table. Rankings use end-to-end <strong>Application</strong> accuracy.
          </p>
        </div>

        <aside className="backbone-card" aria-label="Shared evaluation backbone">
          <span className="backbone-label">Shared answer backbone</span>
          <strong>GPT-5-mini</strong>
          <p>Every listed run uses GPT-5-mini to answer the same 125 English InMind tasks.</p>
          <div className="backbone-meta">
            <div><span>Configurations</span><strong>16</strong></div>
            <div><span>Query-time runs</span><strong>15</strong></div>
          </div>
        </aside>
      </section>

      <section className="leaderboard-control">
        <div className="section-shell control-strip">
          <div className="control-copy">
            <span className="control-tag">Reference control</span>
            <div>
              <h2>Backbone control <small>(in-context)</small></h2>
              <p>The target memory is already visible; no retriever or embedding is used.</p>
            </div>
          </div>
          <div className="control-metrics">
            <div><span>Target recall</span><strong>100.0%</strong></div>
            <div><span>Application</span><strong>84.0%</strong></div>
          </div>
        </div>
      </section>

      <section className="leaderboard-section section-shell" id="leaderboard-table">
        <div className="leaderboard-heading">
          <div>
            <p className="kicker">Query-time configurations</p>
            <h2>Retrieval leaderboard</h2>
          </div>
          <p>
            Systems follow the requested <strong>memory system (embedding)</strong> naming convention.
            Higher is better for every metric; tied Application scores share a rank.
          </p>
        </div>

        <div className="leaderboard-table-wrap">
          <table className="leaderboard-table">
            <thead>
              <tr>
                <th scope="col">Rank</th>
                <th scope="col">Memory system (embedding)</th>
                <th scope="col"><span>Direct recall</span><small>Naive query</small></th>
                <th scope="col"><span>Target recall</span><small>Indirect context</small></th>
                <th scope="col"><span>Application</span><small>End-to-end</small></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={`${row.system}-${row.embedding}`} className={row.rank === 1 ? "leader-row-best" : undefined}>
                  <td className="leader-rank">{row.rank === 1 ? <span>01</span> : String(row.rank).padStart(2, "0")}</td>
                  <th scope="row">
                    <span className="system-name">{row.system} <em>({row.embedding})</em></span>
                    <small>{row.family === "memory" ? "Memory system" : "Retrieval control"}</small>
                  </th>
                  <td>{formatScore(row.naive)}</td>
                  <td>{formatScore(row.recall)}</td>
                  <td className="application-cell">
                    <strong>{formatScore(row.application)}</strong>
                    <span className="score-track" aria-hidden="true"><i style={{ width: `${(row.application / 16) * 100}%` }} /></span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="metric-notes">
          <article>
            <span>01</span>
            <h3>Direct recall</h3>
            <p>Can the system retrieve the stored personal fact when the query explicitly asks for it?</p>
          </article>
          <article>
            <span>02</span>
            <h3>Target recall</h3>
            <p>Does the decisive fact reach GPT-5-mini&apos;s context for the indirect query?</p>
          </article>
          <article>
            <span>03</span>
            <h3>Application</h3>
            <p>Does the final answer correctly apply the personal fact through the required world-knowledge bridge?</p>
          </article>
        </div>

        <p className="leaderboard-footnote">
          MiniLM denotes all-MiniLM-L6-v2 (384 dimensions); text-embedding-3-large uses 3,072 dimensions.
          BM25 is lexical retrieval. Scores are percentages on the same 125-task evaluation set.
        </p>
      </section>

      <footer>
        <div className="footer-brand">
          <span className="brand-mark">IM</span>
          <div><strong>Keep It InMind</strong><span>Benchmarking memory that matters.</span></div>
        </div>
        <div className="footer-links">
          <Link href="/">Paper site</Link>
          <a href={datasetUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="#leaderboard-table">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
