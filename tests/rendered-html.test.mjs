import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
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
  assert.match(html, /BGE-small-en-v1\.5/);
  assert.doesNotMatch(html, /all-MiniLM-L6-v2/);
  assert.match(html, /https:\/\/github\.com\/imlrz\/InMind/);
  assert.doesNotMatch(html, /Your site is taking shape|codex-preview|Building your site/);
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
