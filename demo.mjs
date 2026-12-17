import { spawn } from "node:child_process";
import readline from "node:readline";
import path from "node:path";

const root = process.cwd();
const configPath = path.join(root, ".knolo-home", ".knolo", "box", "knolo-mcp-shared.json");
const mcpBin = path.join(root, "node_modules", "@knolo", "mcp", "bin", "knolo-mcp.mjs");

const child = spawn(process.execPath, [mcpBin, "--config", configPath], {
  stdio: ["pipe", "pipe", "inherit"],
});

const rl = readline.createInterface({ input: child.stdout });
const pending = new Map();
let nextId = 1;

rl.on("line", (line) => {
  if (!line.trim()) return;
  const msg = JSON.parse(line);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(JSON.stringify(msg.error)));
    else resolve(msg.result);
  }
});

function rpc(method, params = {}) {
  const id = nextId++;
  child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n");
  return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
}

function notify(method, params = {}) {
  child.stdin.write(JSON.stringify({ jsonrpc: "2.0", method, params }) + "\n");
}

async function main() {
  await rpc("initialize", {
    protocolVersion: "2024-11-05",
    capabilities: {},
    clientInfo: { name: "knolo-uk-sla-demo", version: "1.0.0" },
  });
  notify("notifications/initialized");

  const searchRes = await rpc("tools/call", {
    name: "knolo_search",
    arguments: {
      query: "Scotland St Andrew's Day BACS cutoff",
      topK: 3,
    },
  });

  const text = searchRes?.content?.[0]?.text || JSON.stringify(searchRes);
  const parsed = JSON.parse(text);
  console.log("MCP_SEARCH_RESULT:", JSON.stringify({
    receiptId: parsed.receiptId,
    hits: (parsed.results || parsed.hits || []).length,
    decision: parsed.authorization?.decision,
  }));

  child.stdin.end();
  child.kill();
}

main().catch((err) => {
  console.error(err);
  child.kill();
  process.exit(1);
});
