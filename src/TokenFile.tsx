import { useEffect, useState } from "react";
import { BUY_URL, CA, CHART_URL, X_COMMUNITY_URL } from "./config";

type Pair = { chainId: string; baseToken: { address: string }; pairAddress: string; liquidity?: { usd?: number }; marketCap?: number };
type Point = { time: number; close: number };
type Feed = { cap?: number; holders?: number; series: Point[]; checked?: Date; failed: boolean };
const initial: Feed = { series: [], failed: false };
const gecko = "https://api.geckoterminal.com/api/v2/networks/solana";
const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumSignificantDigits: 4 });
const number = (n: unknown): n is number => typeof n === "number" && Number.isFinite(n) && n >= 0;

async function read(url: string, signal: AbortSignal) {
  const response = await fetch(url, { signal: AbortSignal.any([signal, AbortSignal.timeout(9000)]) });
  if (!response.ok) throw Error("Feed unavailable");
  return response.json();
}
async function poolData(signal: AbortSignal) {
  const pairs: Pair[] = await read("https://api.dexscreener.com/token-pairs/v1/solana/" + CA, signal);
  const pair = pairs.filter(p => p.chainId === "solana" && p.baseToken?.address === CA)
    .sort((a,b) => (b.liquidity?.usd ?? 0) - (a.liquidity?.usd ?? 0))[0];
  if (!pair) return { series: [], failed: false };
  const cap = number(pair.marketCap) ? pair.marketCap : undefined;
  try {
    const bars = await read(gecko + "/pools/" + encodeURIComponent(pair.pairAddress) + "/ohlcv/hour?limit=24&currency=usd&token=" + CA, signal);
    const cutoff = Date.now()/1000 - 86400;
    const series: Point[] = bars.data.attributes.ohlcv_list
      .filter((r: number[]) => number(r[0]) && r[0] >= cutoff && number(r[4]))
      .map((r: number[]) => ({ time: r[0], close: r[4] })).sort((a: Point,b: Point) => a.time-b.time);
    return { series, cap, failed: false };
  } catch { return { series: [], cap, failed: true }; }
}

function PriceChart({ points }: { points: Point[] }) {
  const values = points.map(p => p.close);
  const low = Math.min(...values), high = Math.max(...values);
  const first = points[0], last = points[points.length-1];
  const line = points.map(p => {
    const x = 4 + (p.time-first.time)/(last.time-first.time)*492;
    const y = high === low ? 50 : 94 - (p.close-low)/(high-low)*88;
    return x.toFixed(1) + "," + y.toFixed(1);
  }).join(" ");
  const hour = (p: Point) => new Date(p.time*1000).toISOString().slice(11,16);
  return <figure className="market-plot"><figcaption>Hourly closes · USD <strong>{usd(last.close)}</strong></figcaption>
    <svg viewBox="0 0 500 100" preserveAspectRatio="none" role="img" aria-label={'Hourly prices from '+usd(first.close)+' to '+usd(last.close)}>
      <path d="M0 6h500M0 50h500M0 94h500" fill="none" stroke="#524335" strokeDasharray="2 5"/>
      <polyline points={line} fill="none" stroke="#f3b277" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/>
    </svg><div><time>{hour(first)} UTC</time><time>{hour(last)} UTC</time></div>
  </figure>;
}

export default function TokenFile() {
  const [feed,setFeed] = useState<Feed>(initial);
  const [retry,setRetry] = useState(0);
  const [copy,setCopy] = useState("Copy address");
  useEffect(() => {
    if (!CA) return;
    const controller = new AbortController();
    const signal = controller.signal;
    let busy = false;
    async function refresh() {
      if (busy || document.hidden) return;
      busy = true;
      const [pool, token] = await Promise.allSettled([poolData(signal), read(gecko+"/tokens/"+CA+"/info", signal)]);
      busy = false;
      if (signal.aborted) return;
      const attrs = token.status === "fulfilled" ? token.value?.data?.attributes : undefined;
      const count = attrs?.address === CA ? attrs?.holders?.count : undefined;
      setFeed({ ...(pool.status === "fulfilled" ? pool.value : initial), holders: number(count) ? count : undefined,
        checked: new Date(), failed: pool.status === "rejected" || pool.value.failed || token.status === "rejected" });
    }
    void refresh();
    const timer = window.setInterval(refresh, 60000);
    document.addEventListener("visibilitychange",refresh);
    return () => { controller.abort(); clearInterval(timer); document.removeEventListener("visibilitychange",refresh); };
  },[retry]);
  return <section id="token" className="token-file" aria-labelledby="token-name"><div className="wrap token-grid">
    <div className="token-identity"><img src="/brand/crew-mark.jpg" width="76" height="76" alt="" />
      <div><small>Solana / Pump.fun</small><h2 id="token-name">$INCIDENT</h2></div>
    </div>
    <div className="token-contract"><small>Contract address</small>
      {CA ? <><code>{CA}</code><button onClick={async()=>{try{await navigator.clipboard.writeText(CA);setCopy("Copied");}catch{setCopy("Select the address to copy");}}} aria-live="polite">{copy}</button></> : <p>Awaiting launch</p>}
    </div>
    <div className="token-actions">{CA ? <><a href={BUY_URL}>Buy on Pump.fun ↗</a><a href={CHART_URL}>DEX Screener ↗</a></> : <a href={X_COMMUNITY_URL}>Launch updates on X ↗</a>}</div>
    {CA && <div className="market-data"><dl><div><dt>Market cap</dt><dd>{number(feed.cap) ? usd(feed.cap) : feed.checked ? "Unavailable" : "Loading…"}</dd></div>
      <div><dt>Holders</dt><dd>{number(feed.holders) ? feed.holders.toLocaleString() : feed.checked ? "Unavailable" : "Loading…"}</dd></div></dl>
      {feed.series.length > 1 ? <PriceChart points={feed.series}/> : <p>{!feed.checked ? "Checking chart…" : feed.failed ? "Chart unavailable" : "Waiting for hourly prices"}</p>}
      <small>DEX Screener · GeckoTerminal{feed.checked && " / Checked "+feed.checked.toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}</small>
      {feed.failed && <button onClick={()=>setRetry(n=>n+1)}>Retry market data</button>}
    </div>}
  </div></section>;
}
