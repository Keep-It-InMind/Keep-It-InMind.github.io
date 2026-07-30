"use client";

import { useState } from "react";

const bibtex = `@article{li2026keepinmind,
  title   = {Keep It InMind: Benchmarking the Implicit-Association Blind Spot in Agent Memory},
  author  = {Li, Ruizhe and Du, Mingxuan and Xu, Benfeng and Mao, Zhendong},
  journal = {arXiv preprint arXiv:2607.24368},
  year    = {2026},
  doi     = {10.48550/arXiv.2607.24368},
  url     = {https://arxiv.org/abs/2607.24368}
}`;

export default function CitationBlock() {
  const [copied, setCopied] = useState(false);

  async function copyCitation() {
    await navigator.clipboard.writeText(bibtex);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="citation-block">
      <div className="citation-block-header">
        <span>BibTeX</span>
        <button type="button" onClick={copyCitation} aria-live="polite">
          {copied ? "Copied" : "Copy citation"}
        </button>
      </div>
      <pre>
        <code>{bibtex}</code>
      </pre>
    </div>
  );
}
