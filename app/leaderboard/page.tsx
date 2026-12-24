import type { Metadata } from "next";
import Link from "next/link";

const datasetUrl = "https://github.com/imlrz/InMind";
const paperUrl = "https://arxiv.org/abs/2607.24368";

export const metadata: Metadata = {
  title: "Leaderboard — Keep It InMind",
  description:
    "Paper-reported InMind results for GPT-5-mini across retrieval-based memory systems and embeddings.",
};

type LeaderboardRow = {
  rank: number;
  system: string;
  embedding: string;
  naive: number | null;
  recall: number | null;
  application: number;
  family: "control" | "memory" | "submission";
};

type SystemEvidence = {
  paperUrl: string | null;
  codeUrl: string | null;
  websiteUrl?: string | null;
  acceptedVenue: string | null;
  acceptedUrl: string | null;
  verified: boolean;
  verifiedLabel?: string;
};

const evidence: Record<string, SystemEvidence> = {
  "Naive RAG": {
    paperUrl: "https://papers.neurips.cc/paper_files/paper/2020/hash/6b493230205f780e1bc26945df7481e5-Abstract.html",
    codeUrl: "https://github.com/huggingface/transformers-research-projects/tree/main/rag",
    acceptedVenue: "NeurIPS 2020",
    acceptedUrl: "https://papers.neurips.cc/paper_files/paper/2020/hash/6b493230205f780e1bc26945df7481e5-Abstract.html",
    verified: true,
  },
  "A-RAG": {
    paperUrl: "https://arxiv.org/abs/2602.03442",
    codeUrl: "https://github.com/Ayanami0730/arag",
    acceptedVenue: null,
    acceptedUrl: null,
    verified: true,
  },
  xMemory: {
    paperUrl: "https://arxiv.org/abs/2602.02007",
    codeUrl: "https://github.com/HU-xiaobai/xMemory",
    acceptedVenue: null,
    acceptedUrl: null,
    verified: true,
  },
  Mem0: {
    paperUrl: "https://arxiv.org/abs/2504.19413",
    codeUrl: "https://github.com/mem0ai/mem0",
    acceptedVenue: "ECAI 2025",
    acceptedUrl: "https://ecai2025.org/accepted-papers/",
    verified: true,
  },
  "A-Mem": {
    paperUrl: "https://proceedings.neurips.cc/paper_files/paper/2025/hash/19909c36f51abc4856b4560aff3d36d6-Abstract-Conference.html",
    codeUrl: "https://github.com/WujiangXu/A-mem",
    acceptedVenue: "NeurIPS 2025",
    acceptedUrl: "https://proceedings.neurips.cc/paper_files/paper/2025/hash/19909c36f51abc4856b4560aff3d36d6-Abstract-Conference.html",
    verified: true,
  },
  "HippoRAG 2": {
    paperUrl: "https://proceedings.mlr.press/v267/gutierrez25a.html",
    codeUrl: "https://github.com/OSU-NLP-Group/HippoRAG",
    acceptedVenue: "ICML 2025",
    acceptedUrl: "https://proceedings.mlr.press/v267/gutierrez25a.html",
    verified: true,
  },
  MemoryOS: {
    paperUrl: "https://aclanthology.org/2025.emnlp-main.1318/",
    codeUrl: "https://github.com/BAI-LAB/MemoryOS",
    acceptedVenue: "EMNLP 2025",
    acceptedUrl: "https://aclanthology.org/2025.emnlp-main.1318/",
    verified: true,
  },
  "pd-memory/agentic": {
    paperUrl: null,
    codeUrl: "https://github.com/markschroedr/pd-memory",
    acceptedVenue: null,
    acceptedUrl: null,
    verified: true,
  },
  "pd-memory/combined": {
    paperUrl: null,
    codeUrl: "https://github.com/markschroedr/pd-memory",
    acceptedVenue: null,
    acceptedUrl: null,
    verified: true,
  },
  "ARM (Almaia Tech)": {
    paperUrl: null,
    codeUrl: null,
    websiteUrl: "https://almaia.tech",
    acceptedVenue: null,
    acceptedUrl: null,
    verified: true,
    verifiedLabel: "Team verified",
  },
};

const rows: LeaderboardRow[] = [
  { rank: 1, system: "ARM (Almaia Tech)", embedding: "not disclosed", naive: 99.2, recall: 96.8, application: 87.2, family: "memory" },
  { rank: 2, system: "pd-memory/combined", embedding: "pplx-embed-v1-0.6b", naive: 93.6, recall: 84.8, application: 70.4, family: "memory" },
  { rank: 3, system: "pd-memory/agentic", embedding: "pplx-embed-v1-0.6b", naive: 87.2, recall: 80.8, application: 69.6, family: "memory" },
  { rank: 4, system: "Naive RAG", embedding: "text-embedding-3-large", naive: 97.6, recall: 6.4, application: 16.0, family: "control" },
  { rank: 5, system: "MemoryOS", embedding: "text-embedding-3-large", naive: 96.8, recall: 7.2, application: 14.4, family: "memory" },
  { rank: 6, system: "Naive RAG", embedding: "MiniLM", naive: 92.0, recall: 0.8, application: 9.6, family: "control" },
  { rank: 6, system: "Naive RAG", embedding: "BM25", naive: 53.6, recall: 3.2, application: 9.6, family: "control" },
  { rank: 6, system: "A-Mem", embedding: "text-embedding-3-large", naive: 100.0, recall: 12.0, application: 9.6, family: "memory" },
  { rank: 9, system: "HippoRAG 2", embedding: "MiniLM", naive: 93.6, recall: 0.8, application: 8.8, family: "memory" },
  { rank: 10, system: "MemoryOS", embedding: "MiniLM", naive: 87.2, recall: 2.4, application: 8.0, family: "memory" },
  { rank: 11, system: "A-RAG", embedding: "text-embedding-3-large", naive: 93.6, recall: 11.2, application: 7.2, family: "memory" },
  { rank: 12, system: "xMemory", embedding: "text-embedding-3-large", naive: 91.2, recall: 6.4, application: 6.4, family: "memory" },
  { rank: 12, system: "Mem0", embedding: "text-embedding-3-large", naive: 76.8, recall: 6.4, application: 6.4, family: "memory" },
  { rank: 12, system: "A-Mem", embedding: "MiniLM", naive: 99.2, recall: 2.4, application: 6.4, family: "memory" },
  { rank: 15, system: "HippoRAG 2", embedding: "text-embedding-3-large", naive: 96.0, recall: 2.4, application: 5.6, family: "memory" },
  { rank: 16, system: "A-RAG", embedding: "MiniLM", naive: 97.6, recall: 5.6, application: 4.8, family: "memory" },
  { rank: 16, system: "xMemory", embedding: "MiniLM", naive: 84.8, recall: 3.2, application: 4.8, family: "memory" },
  { rank: 18, system: "Mem0", embedding: "MiniLM", naive: 76.0, recall: 2.4, application: 3.2, family: "memory" },
];

const formatScore = (value: number | null) => value === null ? "—" : `${value.toFixed(1)}%`;

function EvidenceBadges({ system }: { system: string }) {
  const item = evidence[system];
  return (
    <div className="evidence-badges" aria-label={`${system} publication and verification status`}>
      {item.paperUrl ? (
        <a className="evidence-badge evidence-yes" href={item.paperUrl} target="_blank" rel="noreferrer">
          <span aria-hidden="true">✓</span> Paper
        </a>
      ) : (
        <span className="evidence-badge evidence-no"><span aria-hidden="true">×</span> Paper not listed</span>
      )}
      {item.codeUrl ? (
        <a className="evidence-badge evidence-yes" href={item.codeUrl} target="_blank" rel="noreferrer">
          <span aria-hidden="true">✓</span> Code
        </a>
      ) : (
        <span className="evidence-badge evidence-no"><span aria-hidden="true">×</span> Code unavailable</span>
      )}
      {item.acceptedVenue && item.acceptedUrl ? (
        <a className="evidence-badge evidence-yes" href={item.acceptedUrl} target="_blank" rel="noreferrer">
          <span aria-hidden="true">✓</span> {item.acceptedVenue}
        </a>
      ) : (
        <span className="evidence-badge evidence-no" title="No accepted venue could be publicly confirmed">
          <span aria-hidden="true">×</span> Venue unconfirmed
        </span>
      )}
      <span className={`evidence-badge ${item.verified ? "evidence-verified" : "evidence-no"}`}>
        <span aria-hidden="true">{item.verified ? "✓" : "×"}</span> {item.verifiedLabel ?? "Team verified"}
      </span>
    </div>
  );
}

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
          <a href={paperUrl} target="_blank" rel="noreferrer">Paper ↗</a>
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
            A single view of paper configurations and verified submissions. Rankings use end-to-end
            <strong> Application</strong> accuracy.
          </p>
        </div>

        <aside className="backbone-card" aria-label="Shared evaluation backbone">
          <span className="backbone-label">Shared answer backbone</span>
          <strong>GPT-5-mini</strong>
          <p>The paper configurations use GPT-5-mini to answer the same 125 English InMind tasks.</p>
          <div className="backbone-meta">
            <div><span>Configurations</span><strong>19</strong></div>
            <div><span>Query-time runs</span><strong>18</strong></div>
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
            <h2>Leaderboard</h2>
          </div>
          <p>
            Results are ordered by end-to-end <strong>Application</strong>. Higher is better for every metric,
            tied scores share a rank, and evidence badges link to the public paper and code where available.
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
                    <span className="system-name">
                      {evidence[row.system].websiteUrl ? (
                        <a href={evidence[row.system].websiteUrl!} target="_blank" rel="noreferrer">{row.system}</a>
                      ) : row.system} <em>({row.embedding})</em>
                    </span>
                    <small>{row.family === "submission" ? "Verified submission" : row.family === "memory" ? "Memory system" : "Retrieval control"}</small>
                    <EvidenceBadges system={row.system} />
                  </th>
                  <td>{formatScore(row.naive)}</td>
                  <td>{formatScore(row.recall)}</td>
                  <td className="application-cell">
                    <strong>{formatScore(row.application)}</strong>
                    <span className="score-track" aria-hidden="true"><i style={{ width: `${row.application}%` }} /></span>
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
          pd-memory uses Perplexity pplx-embed-v1-0.6b embeddings. BM25 is lexical retrieval.
          Scores are percentages on the same 125-task evaluation set. A dash means the metric has not been evaluated.
        </p>

        <div className="leaderboard-notices">
          <article className="verification-notice">
            <span className="notice-label">pd-memory verification</span>
            <h3>Submitted answers were independently re-judged.</h3>
            <p>
              The InMind team re-judged the submitted contexts and answers with the official prompts, routing GPT-5-mini
              through Zhizengzeng. Memory construction and answer generation were not rerun, so this cross-provider
              check is not a protocol-identical rerun. These are the team-verified re-judging scores; differences from
              the submitter&apos;s report may reflect LLM judge variability.
            </p>
          </article>
          <article className="verification-notice">
            <span className="notice-label">Verification policy</span>
            <h3>Unverified scores are reported, not guaranteed.</h3>
            <p>
              For entries without an InMind team verification badge, we cannot independently confirm the
              authenticity of the results. Those scores come from the submitting author team&apos;s report and
              are provided for reference only.
            </p>
          </article>
          <article className="submission-notice">
            <span className="notice-label">Submit a result</span>
            <h3>Need a spot on the leaderboard?</h3>
            <p>Contact the InMind team with your system, configuration, and reproducible result package.</p>
            <a href="mailto:imlrz@mail.ustc.edu.cn">imlrz@mail.ustc.edu.cn <span aria-hidden="true">↗</span></a>
          </article>
        </div>
      </section>

      <footer>
        <div className="footer-brand">
          <span className="brand-mark">IM</span>
          <div><strong>Keep It InMind</strong><span>Benchmarking memory that matters.</span></div>
        </div>
        <div className="footer-links">
          <Link href="/">Paper site</Link>
          <a href={paperUrl} target="_blank" rel="noreferrer">Paper ↗</a>
          <a href={datasetUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="#leaderboard-table">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
