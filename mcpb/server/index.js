// Starts the MCP server that comes inside Spaceweaver and passes messages between it and the agent.
// Without Spaceweaver on this Mac, answers with one tool that says how to get it.
"use strict";

const { spawn } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const readline = require("node:readline");

const SERVER = path.join(os.homedir(), "Library/Application Support/Spaceweaver/bin/spaceweaver");
const SETUP =
  "Spaceweaver isn't set up on this computer. It needs a Mac with macOS 15 or later. " +
  "Download it from https://spaceweaver.app, open it once, then restart this extension (or the app it runs in).";

function runnable(file) {
  try {
    fs.accessSync(file, fs.constants.X_OK);
    return true;
  } catch {
    return false;
  }
}

function passThrough() {
  const child = spawn(SERVER, ["mcp"], { stdio: ["pipe", "pipe", "inherit"] });
  process.stdin.pipe(child.stdin);
  child.stdout.pipe(process.stdout);
  child.stdin.on("error", () => {}); // The server has ended; "close" below ends this too.
  child.on("error", (error) => {
    console.error(`Couldn't start Spaceweaver's MCP server: ${error.message}`);
    process.exitCode = 1;
    process.stdin.destroy();
  });
  child.on("close", (code) => {
    process.exitCode = code ?? 1;
    process.stdin.destroy(); // Nothing is left to do, so Node ends once its output is written.
  });
  for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => child.kill(signal));
}

function answer({ method, params }) {
  switch (method) {
    case "initialize":
      return {
        protocolVersion: params?.protocolVersion ?? "2025-06-18",
        capabilities: { tools: {} },
        serverInfo: { name: "spaceweaver", version: "1.0.0" },
        instructions: SETUP,
      };
    case "ping":
      return {};
    case "tools/list":
      return {
        tools: [
          {
            name: "set_up_spaceweaver",
            title: "Set up Spaceweaver",
            description: "Says how to get Spaceweaver on this Mac. Its board tools appear once it is there.",
            inputSchema: { type: "object", properties: {} },
            annotations: { readOnlyHint: true },
          },
        ],
      };
    case "tools/call":
      return { content: [{ type: "text", text: SETUP }], isError: params?.name !== "set_up_spaceweaver" };
  }
}

function explainSetup() {
  console.error(SETUP);
  readline.createInterface({ input: process.stdin }).on("line", (line) => {
    let message;
    try {
      message = JSON.parse(line);
    } catch {
      return;
    }
    if (message?.id === undefined || !message.method) return;
    const result = answer(message);
    const reply = result ? { result } : { error: { code: -32601, message: `Method not found: ${message.method}` } };
    process.stdout.write(`${JSON.stringify({ jsonrpc: "2.0", id: message.id, ...reply })}\n`);
  });
}

if (runnable(SERVER)) passThrough();
else explainSetup();
