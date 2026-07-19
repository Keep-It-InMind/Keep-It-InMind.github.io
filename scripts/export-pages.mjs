import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";

const port = "4173";
const origin = `http://127.0.0.1:${port}`;
const outputDirectory = "pages-dist";

const server = spawn("npm", ["run", "start"], {
  env: { ...process.env, PORT: port },
  stdio: ["ignore", "pipe", "pipe"],
});

let serverLog = "";
server.stdout.on("data", (chunk) => { serverLog += chunk.toString(); });
server.stderr.on("data", (chunk) => { serverLog += chunk.toString(); });

async function waitForPage() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(origin);
      if (response.ok) return response.text();
    } catch {
      // The production server is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error(`Production server did not become ready.\n${serverLog}`);
}

try {
  const rendered = await waitForPage();
  const documentEnd = rendered.indexOf("</html>");
  if (documentEnd === -1) throw new Error("Rendered page is missing </html>.");

  const staticHtml = rendered
    .slice(0, documentEnd + "</html>".length)
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<link\b[^>]*rel=["']modulepreload["'][^>]*>/gi, "");

  await rm(outputDirectory, { recursive: true, force: true });
  await cp("dist/client", outputDirectory, { recursive: true });
  await mkdir(outputDirectory, { recursive: true });
  await writeFile(`${outputDirectory}/index.html`, staticHtml);
  await writeFile(`${outputDirectory}/.nojekyll`, "");

  if (staticHtml.includes("<script")) throw new Error("Static export still contains scripts.");
  if (!staticHtml.includes("Keep It InMind")) throw new Error("Static export is missing the paper title.");
  console.log(`Static GitHub Pages export written to ${outputDirectory}/`);
} finally {
  server.kill("SIGTERM");
}
