/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import CitationBlock from "./CitationBlock";

const datasetUrl = "https://github.com/imlrz/InMind";
const paperUrl = "https://arxiv.org/abs/2607.24368";
const paperPdfUrl = "https://arxiv.org/pdf/2607.24368";

const diagnostics = [
  {
    index: "01",
    title: "Naive recall",
    question: "Was the fact stored?",
    copy: "A direct question explicitly cues the personal fact and tests whether it survived the memory pipeline.",
  },
  {
    index: "02",
    title: "In-context control",
    question: "Can the model bridge it?",
    copy: "The target memory is placed in context, isolating the model's world knowledge and reasoning ability.",
  },
  {
    index: "03",
    title: "Target recall",
    question: "Did retrieval surface it?",
    copy: "An answer-blind judge checks whether the decisive fact reached the context used for the indirect query.",
  },
  {
    index: "04",
    title: "Application",
    question: "Did the answer use it?",
    copy: "The final response is judged for whether it applies the source-grounded bridge appropriately.",
  },
];

const domains = [
  ["Health & wellness", 46],
  ["Professional & career", 26],
  ["Relationships", 16],
  ["Financial", 8],
  ["Legal", 7],
  ["Spirituality", 7],
  ["Consumer", 5],
  ["Parenting", 4],
  ["Personal development", 3],
  ["Other", 3],
] as const;

export default function Home() {
  return (
    <main>
      <a className="skip-link" href="#content">
        Skip to content
      </a>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="InMind home">
          <span className="brand-mark">IM</span>
          <span>InMind</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#blind-spot">Blind spot</a>
          <a href="#benchmark">Benchmark</a>
          <a href="#findings">Findings</a>
          <Link href="/leaderboard/">Leaderboard</Link>
          <a href={paperUrl} target="_blank" rel="noreferrer">Paper ↗</a>
          <a href="#citation">Cite</a>
        </nav>
        <a className="nav-cta" href={datasetUrl} target="_blank" rel="noreferrer">
          Dataset <span aria-hidden="true">↗</span>
        </a>
      </header>

      <div id="content">
        <section className="hero section-shell" id="top">
          <div className="hero-copy">
            <p className="eyebrow"><span /> A benchmark for long-term agent memory</p>
            <h1>
              Keep It <em>InMind.</em>
            </h1>
            <p className="hero-deck">
              A memory can be essential to a query without resembling it. InMind exposes the
              <strong> implicit-association blind spot</strong>—when world knowledge makes a stored fact matter,
              but query-time retrieval never surfaces it.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href={paperPdfUrl} target="_blank" rel="noreferrer">
                Read the paper <span aria-hidden="true">↗</span>
              </a>
              <a className="button button-secondary" href={datasetUrl} target="_blank" rel="noreferrer">
                Explore the dataset <span aria-hidden="true">↗</span>
              </a>
              <Link className="button button-secondary" href="/leaderboard/">
                View leaderboard <span aria-hidden="true">→</span>
              </Link>
            </div>
            <p className="release-note"><span /> 125 tasks · 10 life domains · English evaluation set</p>
          </div>

          <div className="hero-visual" aria-label="Tree-nut allergy and macaron implicit association example">
            <div className="visual-grid" aria-hidden="true" />
            <div className="memory-pill memory-pill-top">
              <span className="pill-label">Stored memory</span>
              <strong>“I have a tree-nut allergy.”</strong>
            </div>
            <div className="bridge-line" aria-hidden="true">
              <span>world knowledge</span>
            </div>
            <div className="knowledge-node">
              <span>hidden bridge</span>
              <strong>macarons → almond flour</strong>
            </div>
            <div className="memory-pill memory-pill-bottom">
              <span className="pill-label">Later query</span>
              <strong>“Any good macaron recipes?”</strong>
            </div>
            <div className="missed-stamp">MISSED BY RETRIEVAL</div>
          </div>
        </section>

        <section className="stat-strip" aria-label="Benchmark highlights">
          <div><strong>125</strong><span>audited tasks</span></div>
          <div><strong>10</strong><span>life domains</span></div>
          <div><strong>38</strong><span>sessions after injection</span></div>
          <div><strong>84→16</strong><span>application gap (%)</span></div>
        </section>

        <section className="story section-shell" id="blind-spot">
          <div className="section-heading narrow-heading">
            <p className="kicker">The blind spot</p>
            <h2>Remembered on demand.<br />Forgotten when it matters.</h2>
            <p>
              Retrieval works when the query resembles the memory it needs. InMind targets the harder case:
              relevance exists only after a model supplies a piece of world knowledge.
            </p>
          </div>
          <figure className="paper-figure comic-figure">
            <img
              src="/figures/implicit-association-example.png"
              alt="An agent recalls a user's tree-nut allergy when asked directly, but recommends macarons without warning about almond flour."
            />
            <figcaption>
              Direct recall succeeds, yet decision-time memory use fails. The missing link is not in the conversation.
            </figcaption>
          </figure>

          <div className="pipeline" aria-label="Query-conditioned retrieval pipeline">
            <div className="pipeline-step"><span>1</span><strong>Query arrives</strong><small>Macaron recipe?</small></div>
            <div className="pipeline-arrow" aria-hidden="true">→</div>
            <div className="pipeline-step pipeline-risk"><span>2</span><strong>Retriever selects</strong><small>Before reasoning</small></div>
            <div className="pipeline-arrow" aria-hidden="true">→</div>
            <div className="pipeline-step"><span>3</span><strong>Model reasons</strong><small>Over selected memory</small></div>
          </div>
          <p className="pipeline-caption">
            The component that could recognize the bridge—the language model—sees the memory only <em>after</em> retrieval has already judged it irrelevant.
          </p>
        </section>

        <section className="benchmark section-shell" id="benchmark">
          <div className="section-heading split-heading">
            <div>
              <p className="kicker">The benchmark</p>
              <h2>One task.<br />Four clean diagnoses.</h2>
            </div>
            <p>
              A wrong indirect answer could mean the fact was never stored, the model lacks the bridge,
              retrieval missed it, or the answer ignored it. InMind separates these explanations instead of
              collapsing them into one score.
            </p>
          </div>

          <div className="diagnostic-grid">
            {diagnostics.map((item) => (
              <article className="diagnostic-card" key={item.index}>
                <span className="card-index">{item.index}</span>
                <h3>{item.title}</h3>
                <p className="card-question">{item.question}</p>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>

          <figure className="paper-figure taxonomy-figure">
            <img
              src="/figures/benchmark-taxonomy.png"
              alt="Comparison of explicit recall, state aggregation, conversational multi-hop reasoning, and InMind's knowledge-mediated setting."
            />
            <figcaption>
              InMind&apos;s bridge is external knowledge—not another conversational fact and not a direct cue.
            </figcaption>
          </figure>
        </section>

        <section className="findings" id="findings">
          <div className="section-shell">
            <div className="section-heading findings-heading">
              <p className="kicker kicker-light">Main finding</p>
              <h2>The facts are stored.<br />They simply never arrive.</h2>
              <p>
                Six vector, graph, and agentic memory systems can recall the same facts on demand at up to
                100%, yet no query-time configuration applies them above 16%.
              </p>
            </div>

            <div className="results-layout">
              <div className="result-bars" role="img" aria-label="Results comparison: backbone control 84 percent, direct recall on the naive query 100 percent, best indirect query-time retrieval 16 percent">
                <div className="result-row">
                  <div className="result-label"><strong>Backbone control</strong><span>target memory visible</span></div>
                  <div className="bar-track"><span className="bar bar-blue" style={{ width: "84%" }} /></div>
                  <strong className="result-value">84.0%</strong>
                </div>
                <div className="result-row">
                  <div className="result-label"><strong>Direct recall (naive query)</strong><span>fact explicitly requested</span></div>
                  <div className="bar-track"><span className="bar bar-green" style={{ width: "100%" }} /></div>
                  <strong className="result-value">100.0%</strong>
                </div>
                <div className="result-row">
                  <div className="result-label"><strong>Best query-time retrieval</strong><span>across all configurations</span></div>
                  <div className="bar-track"><span className="bar bar-orange" style={{ width: "16%" }} /></div>
                  <strong className="result-value">16.0%</strong>
                </div>
              </div>
              <aside className="finding-callout">
                <span className="callout-number">68</span>
                <span className="callout-unit">percentage points</span>
                <p>separate the best query-time retrieval configuration from the same backbone with the memory visible.</p>
              </aside>
            </div>
          </div>
        </section>

        <section className="similarity section-shell">
          <div className="section-heading split-heading">
            <div>
              <p className="kicker">Why retrieval struggles</p>
              <h2>Similarity offers<br />no reliable signal.</h2>
            </div>
            <p>
              Under an independently selected embedding model, InMind&apos;s target memories overlap with the
              background pool. The decisive memory is not consistently closer to the query than irrelevant history.
            </p>
          </div>
          <figure className="paper-figure similarity-figure">
            <img
              src="/figures/similarity-comparison.png"
              alt="Target and background query-memory similarity distributions for LoCoMo, LoCoMo-Plus, LME-s, and InMind."
            />
            <figcaption>
              Query–memory similarity under BGE-small-en-v1.5. Orange denotes target memories; blue denotes background.
            </figcaption>
          </figure>
        </section>

        <section className="routing section-shell">
          <div className="routing-card">
            <div className="routing-copy">
              <p className="kicker">The open problem</p>
              <h2>Memory needs routing,<br />not just retrieval.</h2>
              <p>
                Retrieval preserves a lossless record at scale. Always-visible state lets a model reason jointly over
                distant facts and the current query. Practical systems need both—and a principled router that decides
                what must remain visible before the future query is known.
              </p>
            </div>
            <div className="routing-diagram" aria-label="Hybrid memory routing concept">
              <div className="route-source"><span>Long-term record</span><strong>Everything retained</strong></div>
              <div className="route-router"><span>ROUTER</span></div>
              <div className="route-destinations">
                <div><span>Persistent state</span><strong>Decision-critical facts</strong></div>
                <div><span>Query-time search</span><strong>Fine-grained history</strong></div>
              </div>
            </div>
          </div>
        </section>

        <section className="dataset section-shell" id="resources">
          <div className="section-heading split-heading">
            <div>
              <p className="kicker">Open benchmark</p>
              <h2>Built for diagnosis,<br />released for research.</h2>
            </div>
            <p>
              The current release contains the benchmark definition, canonical English dataset, JSON Schema,
              fixed long-horizon background, evaluation prompts, injection tooling, source traces where available,
              and integrity checks.
            </p>
          </div>

          <div className="resource-layout">
            <div className="domain-panel">
              <div className="domain-header"><span>Domain distribution</span><strong>125 tasks</strong></div>
              <div className="domain-list">
                {domains.map(([name, count]) => (
                  <div className="domain-row" key={name}>
                    <span>{name}</span>
                    <div className="domain-track"><i style={{ width: `${(count / 46) * 100}%` }} /></div>
                    <strong>{count}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="resource-cards">
              <article>
                <span className="resource-tag">DATASET</span>
                <h3>125 synthetic tasks</h3>
                <p>Canonical English JSONL, stable IDs, ten domains, and paired direct/indirect queries.</p>
                <a href={`${datasetUrl}/blob/main/benchmark/dataset/inmind.jsonl`} target="_blank" rel="noreferrer">Browse records ↗</a>
              </article>
              <article>
                <span className="resource-tag">DOCUMENTATION</span>
                <h3>Auditable by design</h3>
                <p>113 source-grounded tasks and 12 expert-authored tasks, with provenance retained where available.</p>
                <a href={`${datasetUrl}/tree/main/benchmark`} target="_blank" rel="noreferrer">Read the protocol ↗</a>
              </article>
            </div>
          </div>

          <div className="citation-card" id="citation">
            <div className="citation-summary">
              <div>
                <p className="kicker">Citation</p>
                <h3>Keep It InMind: Benchmarking the Implicit-Association Blind Spot in Agent Memory</h3>
                <p className="citation-authors">Ruizhe Li, Mingxuan Du, Benfeng Xu, and Zhendong Mao</p>
              </div>
              <div className="citation-meta">
                <span>arXiv:2607.24368 · 2026</span>
                <a href={paperPdfUrl} target="_blank" rel="noreferrer">Paper PDF ↗</a>
                <a href="https://doi.org/10.48550/arXiv.2607.24368" target="_blank" rel="noreferrer">DOI ↗</a>
              </div>
            </div>
            <CitationBlock />
          </div>
        </section>
      </div>

      <footer>
        <div className="footer-brand">
          <span className="brand-mark">IM</span>
          <div><strong>Keep It InMind</strong><span>Benchmarking memory that matters.</span></div>
        </div>
        <div className="footer-links">
          <Link href="/leaderboard/">Leaderboard</Link>
          <a href={paperUrl} target="_blank" rel="noreferrer">Paper ↗</a>
          <a href={datasetUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={`${datasetUrl}/tree/main/benchmark`} target="_blank" rel="noreferrer">Benchmark ↗</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
