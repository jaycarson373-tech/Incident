const mint = ((import.meta.env.VITE_CA as string | undefined) ?? "").trim();
const alphabet = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function isPublicKey(value: string) {
  if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(value)) return false;
  let decoded = 0n;
  for (const digit of value) decoded = decoded * 58n + BigInt(alphabet.indexOf(digit));
  const leadingZeros = value.match(/^1*/)?.[0].length ?? 0;
  return leadingZeros + (decoded ? Math.ceil(decoded.toString(2).length / 8) : 0) === 32;
}
if (mint && !isPublicKey(mint)) console.error("Invalid VITE_CA. Token links are disabled.");
export const CA = isPublicKey(mint) ? mint : "";
export const BUY_URL = CA ? "https://pump.fun/coin/" + CA : "";
export const CHART_URL = CA ? "https://dexscreener.com/solana/" + CA : "";
export const X_URL = (import.meta.env.VITE_X_URL as string | undefined)?.trim() || "https://x.com/JupIncident2011";
export const X_COMMUNITY_URL = "https://x.com/i/communities/2035175445306491179";
export const SURVIVOR = "7712188634488769814";
export const BLACK_BOX = "7712999362535771414";
export const KEYS_TAPE_ID = "7711115980126047510";

export type Chapter = {
  id: string;
  title: string;
  when: string;
  art: string;
  credit?: string;
  line: string;
};

export const chapters: readonly Chapter[] = [
  {
    id: "7714779635241815318", title: "Mateo O Algo", when: "Before the flight", art: "classroom.webp",
    line: "The teacher asks what he wants to be. The boy in the striped shirt wants to be an astronaut.",
  },
  {
    id: SURVIVOR, title: "The Survivor · CaseOh", when: "Liftoff", art: "stills/portrait.jpg", credit: "gigasethh",
    line: "At liftoff, CaseOh jokes about the snacks he packed. By day 212, he’s the one filming inside the cabin.",
  },
  {
    id: BLACK_BOX, title: "The Full Incident", when: "Black box", art: "stills/cabin.jpg", credit: "ifollowback_375",
    line: "“Everything good in here?” Seventeen seconds later, all you hear is “Keys! Keys! Keys!”",
  },
  {
    id: "7712711123706989855", title: "Trader Joe", when: "The accusation", art: "stills/surface.jpg", credit: "vvs.efx",
    line: "Someone asks if it was the keys. Then a voice says Joe’s name.",
  },
  {
    id: "7711564926417980686", title: "The Return", when: "Back on Earth", art: "return.jpg", credit: "s4nti.ag0",
    line: "The roll call lists four as presumed dead. Beside CaseOh’s name, one word: “ALIVE.”",
  },
  {
    id: KEYS_TAPE_ID, title: "Beware the Keys, O Algo", when: "Closing cut", art: "stills/cockpit.jpg", credit: "0zmde0",
    line: "One last look at what followed the crew.",
  },
];
