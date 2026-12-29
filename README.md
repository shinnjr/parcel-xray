# parcel-xray

One-command zero-key US county and ZIP X-ray combining ADU/zoning preemption, GridShock electric grid strain, TapWall water/sewer moratoriums, NOAA hail/insurance risk, federal tax incentives, and county distress rollups across 142.9M parcels (2,904 counties).

Powered by the live public [shinnslist. MCP gateway](https://shinnslist.com/mcp).

## Quick Start

```bash
npx -y github:shinnjr/parcel-xray --state TX --county Travis --zip 78701
```

## JavaScript API

```js
import { xrayCounty } from "parcel-xray";

const report = await xrayCounty({ state: "TX", county: "Travis", zip: "78701" });
console.log(report);
```

## Privacy & License

100% zero-PII aggregate county and ZIP signals (zero homeowner phones, zero unmasked personal street addresses). MIT License.
