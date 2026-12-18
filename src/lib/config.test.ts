import { strict as assert } from "assert";
import { afterEach, test } from "node:test";

import { readUrlEnv } from "./config";

const NAME = "STEP_TEST_URL";
const FALLBACK = "https://agent.api.stepsecurity.io/v1";

afterEach(() => {
  delete process.env[NAME];
});

const cases: Array<{ name: string; raw: string | undefined; want: string }> = [
  { name: "unset", raw: undefined, want: FALLBACK },
  { name: "empty", raw: "", want: FALLBACK },
  { name: "only slashes", raw: "//", want: FALLBACK },
  { name: "no trailing slash", raw: "https://api.example.com/v1", want: "https://api.example.com/v1" },
  { name: "trailing slash", raw: "https://api.example.com/v1/", want: "https://api.example.com/v1" },
  { name: "several trailing slashes", raw: "https://api.example.com/v1//", want: "https://api.example.com/v1" },
  { name: "whitespace", raw: " https://api.example.com/v1/ ", want: "https://api.example.com/v1" },
];

for (const c of cases) {
  test(`readUrlEnv: ${c.name}`, () => {
    if (c.raw !== undefined) {
      process.env[NAME] = c.raw;
    }
    assert.equal(readUrlEnv(NAME, FALLBACK), c.want);
  });
}
