import { test } from "node:test";
import assert from "node:assert/strict";
import { allLabs } from "../server/lab-definitions";

test("catalog includes all seven security categories", () => {
  assert.equal(new Set(allLabs.map(lab => lab.category)).size, 7);
  assert.ok(allLabs.length >= 97);
});
test("scenario titles are nonempty and unique", () => {
  const titles = allLabs.map(lab => lab.title.trim().toLowerCase());
  assert.ok(titles.every(Boolean));
  assert.equal(new Set(titles).size, titles.length);
});
test("scenario steps have sequential numbers and descriptions", () => {
  for (const lab of allLabs) {
    assert.ok(lab.steps.length > 0, lab.title);
    lab.steps.forEach((step, index) => {
      assert.equal(step.number, index + 1, lab.title);
      assert.ok(step.title.trim() && step.description.trim(), lab.title);
    });
  }
});
test("scenario remediation commands are nonempty", () => {
  for (const lab of allLabs) {
    assert.ok(lab.fixCommands.length > 0, lab.title);
    assert.ok(lab.fixCommands.every(command => command.trim().length > 0), lab.title);
  }
});
