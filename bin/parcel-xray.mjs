#!/usr/bin/env node
import { xrayCounty } from "../src/index.mjs";

const args = process.argv.slice(2);
const opts = {};
for (let i = 0; i < args.length; i += 1) {
  const a = args[i];
  if (a === "--state") opts.state = args[++i];
  else if (a === "--county") opts.county = args[++i];
  else if (a === "--zip") opts.zip = args[++i];
  else if (a === "-h" || a === "--help") {
    console.log("Usage: parcel-xray --state TX --county Travis [--zip 78701]");
    process.exit(0);
  }
}

if (!opts.state && !opts.zip) {
  console.error("Provide --state (plus optional --county) or --zip. Run with --help for usage.");
  process.exit(1);
}

const out = await xrayCounty(opts);
console.log(JSON.stringify(out, null, 2));
