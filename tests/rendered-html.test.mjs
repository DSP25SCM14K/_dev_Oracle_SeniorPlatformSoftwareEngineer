import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const page = await readFile(new URL("../app/platform.tsx", import.meta.url), "utf8");

test("renders the platform engineering portfolio", () => {
  assert.match(page, /Infrastructure<br\/>should/);
  assert.match(page, /CONTROL PLANE/);
  assert.match(page, /FAILURE LAB/);
  assert.match(page, /PLATFORM ATLAS/);
  assert.doesNotMatch(page, /LinkedIn/i);
  assert.doesNotMatch(page, /<footer/i);
});

test("keeps every résumé bullet and requested project link", () => {
  const projectBlock = page.slice(page.indexOf("const projects"), page.indexOf("const failureModes"));
  assert.equal((page.match(/company:/g) ?? []).length, 3);
  assert.equal((page.match(/^\s+"(?:Sustained|Cut|Improved|Reduced|Eliminated|Doubled|Migrated|Enabled|Secured|Strengthened)/gm) ?? []).length, 15);
  assert.equal((projectBlock.match(/source:"/g) ?? []).length, 16);
  assert.equal((projectBlock.match(/demo:"/g) ?? []).length, 4);
  for (const fragment of ["EXPOS","Character-Device-Driver","LangChain-Chat-with-Search","Hardware-lab","Realtime-Stock-Market-Analysis","CME-Multicast-Market-Data-Feed-Handler-C-","tradesentinel","AskMyStore","Pitch_Perfect","Strangers","hireloop","openAI-Agent-SDK","TicTacToe-Game","/MCP","Kubernetes-K8","oxide-hv"]) assert.match(projectBlock, new RegExp(fragment.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")));
});
