/* SPDX-License-Identifier: AGPL-3.0-or-later | Author: Pedro Sordo Martínez <amurlaniakea@gmail.com> */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("download modal has clean git clone instructions and AGPL license", () => {
  const m = fs.readFileSync("src/download-modal.js", "utf8");
  assert.match(m, /SPDX-License-Identifier: AGPL-3.0-or-later/);
  assert.match(m, /Pedro Sordo Martínez/);
  assert.match(m, /git clone https:\/\/github\.com\/amurlaniakea\/Fluid-Compartment-Sim\.git/);
  assert.doesNotMatch(m, /parche|patch/i);
});
