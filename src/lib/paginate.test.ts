import { test } from "node:test";
import assert from "node:assert/strict";
import { paginate } from "./paginate.ts";

const items = Array.from({ length: 10 }, (_, i) => i + 1);

test("no page means the first page", () => {
  assert.deepEqual(paginate(items, undefined, 8), {
    page: 1,
    pageCount: 2,
    items: [1, 2, 3, 4, 5, 6, 7, 8],
    offset: 0,
  });
});

test("last page holds the remainder", () => {
  assert.deepEqual(paginate(items, "2", 8)?.items, [9, 10]);
});

test("bad or out-of-range pages are rejected", () => {
  for (const raw of ["0", "3", "-1", "1.5", "abc", ""]) {
    assert.equal(paginate(items, raw, 8), null, raw);
  }
});

test("an empty list still has one page", () => {
  assert.equal(paginate([], undefined, 8)?.pageCount, 1);
});
