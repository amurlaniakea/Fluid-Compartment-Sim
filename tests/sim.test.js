/* SPDX-License-Identifier: AGPL-3.0-or-later | Author: Pedro Sordo Martínez <amurlaniakea@gmail.com> */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("index.html contains SPDX, author, motto, and glow", () => {
  const h = fs.readFileSync("index.html", "utf8");
  assert.match(h, /SPDX-License-Identifier: AGPL-3.0-or-later/);
  assert.match(h, /Pedro Sordo Martínez/);
  assert.match(h, /MagoPredator/);
  assert.match(h, /SPAIN/);
  assert.match(h, /shadowBlur/);
});
