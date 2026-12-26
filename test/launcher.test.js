// Run with: node --test
"use strict";

const { test } = require("node:test");
const assert = require("node:assert");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const LAUNCHER = path.join(__dirname, "../mcpb/server/index.js");

function run(home, input) {
  const env = { ...process.env, HOME: home };
  return spawnSync(process.execPath, [LAUNCHER], { input, env, encoding: "utf8", maxBuffer: 1 << 24 });
}

function home(server) {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), "spaceweaver-mcp-"));
  if (server) {
    const bin = path.join(folder, "Library/Application Support/Spaceweaver/bin");
    fs.mkdirSync(bin, { recursive: true });
    fs.writeFileSync(path.join(bin, "spaceweaver"), server, { mode: 0o755 });
  }
  return folder;
}

test("passes messages to Spaceweaver's own server, and its exit code back", () => {
  const { stdout, status } = run(home('#!/bin/sh\necho "arguments: $*"\ncat\nexit 3\n'), '{"id":1,"text":"Olá"}\n');
  assert.equal(stdout, 'arguments: mcp\n{"id":1,"text":"Olá"}\n');
  assert.equal(status, 3);
});

test("passes a reply of several megabytes whole", () => {
  const text = "x".repeat(5_000_000);
  assert.ok(run(home("#!/bin/sh\ncat\n"), text).stdout === text);
});

test("ends quietly when the server ends before reading everything", () => {
  const { status, stderr } = run(home("#!/bin/sh\nexit 0\n"), "x".repeat(1 << 20));
  assert.equal(status, 0);
  assert.equal(stderr, "");
});

test("without Spaceweaver, says how to get it", () => {
  const messages = [
    { id: 1, method: "initialize", params: { protocolVersion: "2025-06-18" } },
    { method: "notifications/initialized" },
    { id: 2, method: "tools/list" },
    { id: 3, method: "tools/call", params: { name: "set_up_spaceweaver", arguments: {} } },
    { id: 4, method: "resources/list" },
  ];
  const { stdout } = run(home(), messages.map((m) => JSON.stringify({ jsonrpc: "2.0", ...m })).join("\n") + "\n");
  const [start, tools, call, unknown] = stdout.trim().split("\n").map((line) => JSON.parse(line));
  assert.equal(start.result.protocolVersion, "2025-06-18");
  assert.deepEqual(tools.result.tools.map((t) => t.name), ["set_up_spaceweaver"]);
  assert.match(call.result.content[0].text, /https:\/\/spaceweaver\.app/);
  assert.equal(call.result.isError, false);
  assert.equal(unknown.error.code, -32601);
});
