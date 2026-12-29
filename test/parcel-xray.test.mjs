import assert from "node:assert/strict";
import test from "node:test";
import { xrayCounty } from "../src/index.mjs";

test("xrayCounty combines zoning/hazards and county distress calls", async () => {
  const calls = [];
  const out = await xrayCounty({
    state: "tx",
    county: "Travis",
    zip: "78701",
    fetchImpl: async (_url, init) => {
      const body = JSON.parse(init.body);
      calls.push(body.params.name);
      return {
        async json() {
          return { result: { structuredContent: { ok: true, tool: body.params.name } } };
        },
      };
    },
  });
  assert.deepEqual(calls, ["check_parcel_zoning_and_hazards", "get_county_distress_summary"]);
  assert.equal(out.ok, true);
});
