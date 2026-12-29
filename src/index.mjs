const DEFAULT_BASE = "https://shinnslist.com";

async function callMcp(name, args, { baseUrl = DEFAULT_BASE, fetchImpl = globalThis.fetch } = {}) {
  const endpoint = `${String(baseUrl).replace(/\/+$/, "")}/mcp`;
  const res = await fetchImpl(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name, arguments: args },
    }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message || `${name} failed`);
  return data?.result?.structuredContent ?? data?.result ?? data;
}

export async function xrayCounty({ state = "", county = "", zip = "", baseUrl = DEFAULT_BASE, fetchImpl = globalThis.fetch } = {}) {
  const st = String(state || "").toUpperCase();
  const zArgs = {};
  if (st) zArgs.state = st;
  if (county) zArgs.county = String(county);
  if (zip) zArgs.zip = String(zip).replace(/\D/g, "").slice(0, 5);

  const zoningAndHazards = await callMcp("check_parcel_zoning_and_hazards", zArgs, { baseUrl, fetchImpl });
  const distress =
    st && county
      ? await callMcp("get_county_distress_summary", { state: st, county: String(county) }, { baseUrl, fetchImpl })
      : null;

  return {
    ok: true,
    citation_url: "https://shinnslist.com/explore",
    zoning_and_hazards: zoningAndHazards,
    county_distress: distress,
  };
}
