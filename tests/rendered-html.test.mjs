import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the InMind paper website", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Keep It InMind/);
  assert.match(html, /implicit-association blind spot/i);
  assert.match(html, /125 tasks/);
  assert.match(html, /84\.0%/);
  assert.match(html, /Direct recall \(naive query\)/);
  assert.match(html, /100\.0%/);
  assert.match(html, /16\.0%/);
  assert.doesNotMatch(html, /Always-in-state probe|68\.8%/);
  assert.match(html, /figures\/implicit-association-example\.png/);
  assert.match(html, /figures\/benchmark-taxonomy\.png/);
  assert.match(html, /figures\/similarity-comparison\.png/);
  assert.match(html, /href="\/leaderboard\/"/);
  assert.match(html, /BGE-small-en-v1\.5/);
  assert.doesNotMatch(html, /all-MiniLM-L6-v2/);
  assert.match(html, /https:\/\/github\.com\/imlrz\/InMind/);
  assert.match(html, /https:\/\/arxiv\.org\/pdf\/2607\.24368/);
  assert.match(html, /Ruizhe Li, Mingxuan Du, Benfeng Xu, and Zhendong Mao/);
  assert.match(html, /10\.48550\/arXiv\.2607\.24368/);
  assert.match(html, /li2026keepinmind/);
  assert.match(html, /Copy citation/);
  assert.match(html, /name="citation_title"/);
  assert.match(html, /name="citation_doi" content="10\.48550\/arXiv\.2607\.24368"/);
  assert.match(html, /Read the paper/);
  assert.doesNotMatch(html, /Your site is taking shape|codex-preview|Building your site/);
});

test("server-renders the paper leaderboard without the persistent-state diagnostic", async () => {
  const response = await render("/leaderboard");
  assert.equal(response.status, 200);

  const html = await response.text();
  const normalizedHtml = html.replaceAll("<!-- -->", "");
  assert.match(normalizedHtml, /<h2>Leaderboard<\/h2>/);
  assert.doesNotMatch(normalizedHtml, /Retrieval leaderboard|Systems follow the requested/i);
  assert.match(normalizedHtml, /Shared answer backbone/);
  assert.match(normalizedHtml, /GPT-5-mini/);
  assert.match(normalizedHtml, /Naive RAG[\s\S]{0,80}\(text-embedding-3-large\)/);
  assert.match(normalizedHtml, /MemoryOS[\s\S]{0,80}\(text-embedding-3-large\)/);
  assert.match(normalizedHtml, /A-RAG[\s\S]{0,80}\(MiniLM\)/);
  assert.match(normalizedHtml, /pd-memory\/combined[\s\S]{0,80}\(pplx-embed-v1-0\.6b\)/);
  assert.match(normalizedHtml, /pd-memory\/agentic[\s\S]{0,80}\(pplx-embed-v1-0\.6b\)/);
  assert.match(normalizedHtml, /ARM \(Almaia Tech\)[\s\S]{0,80}\(not disclosed\)/);
  assert.match(normalizedHtml, /href="https:\/\/almaia\.tech"[^>]*>[^<]*<span[^>]*>↗<\/span> Website/);
  assert.match(normalizedHtml, /Team verified/);
  assert.match(normalizedHtml, /99\.2%/);
  assert.match(normalizedHtml, /96\.8%/);
  assert.match(normalizedHtml, /87\.2%/);
  assert.match(normalizedHtml, /A dash means the metric has not been evaluated/);
  assert.match(normalizedHtml, /70\.4%/);
  assert.match(normalizedHtml, /69\.6%/);
  assert.match(normalizedHtml, /submitted contexts and answers/);
  assert.match(normalizedHtml, /Memory construction and answer generation were not rerun/);
  assert.match(normalizedHtml, /16\.0%/);
  assert.match(normalizedHtml, /84\.0%/);
  assert.match(normalizedHtml, /NeurIPS 2025/);
  assert.match(normalizedHtml, /ICML 2025/);
  assert.match(normalizedHtml, /ECAI 2025/);
  assert.match(normalizedHtml, /EMNLP 2025/);
  assert.match(normalizedHtml, /Venue unconfirmed/);
  assert.match(normalizedHtml, /Team verified/);
  assert.match(normalizedHtml, /Unverified scores are reported, not guaranteed/);
  assert.match(normalizedHtml, /mailto:imlrz@mail\.ustc\.edu\.cn/);
  assert.match(normalizedHtml, /https:\/\/arxiv\.org\/abs\/2607\.24368/);
  assert.doesNotMatch(normalizedHtml, /Always-in-state/i);
});

test("removes the disposable starter and publishes site metadata", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /Keep It/);
  assert.match(layout, /https:\/\/keep-it-inmind\.github\.io/);
  assert.match(layout, /og\.png/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));
});
