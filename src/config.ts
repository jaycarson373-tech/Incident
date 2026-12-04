// Everything you'd change lives here. The contract address can also come from VITE_CA on Vercel,
// so it can go live without a code change.
export const TICKER = "INCIDENT";
export const CA: string = ((import.meta.env.VITE_CA as string | undefined) ?? "").trim();
export const X_URL = "https://x.com/jupiteronpf";
export const PUMP_URL = CA ? `https://pump.fun/coin/${CA}` : "https://pump.fun";
export const DEX_URL = CA ? `https://dexscreener.com/solana/${CA}` : "";
export const KYM_URL = "https://knowyourmeme.com/editorials/see-the-winner-of-november-2026s-meme-of-the-month";

// The tapes, in story order. TikTok ones keep only the bare video ID: no share links, no referral codes.
// Clips you own can be dropped in public/tapes/ and listed with `src` instead: they play with no overlays.
export type Tape = { title: string; len: string } & ({ tiktok: string } | { src: string });
export const TAPES: Tape[] = [
  { tiktok: "7712999362535771414", title: "Full story", len: "1:59" },
  { tiktok: "7712188634488769814", title: "The tragic events", len: "0:46" },
  { tiktok: "7711115980126047510", title: "The keys", len: "0:23" },
  { tiktok: "7712711123706989855", title: "The reason it happened", len: "0:19" },
  { tiktok: "7714785783609085185", title: "The betrayal", len: "0:28" },
  { tiktok: "7712528562791861507", title: "He didn't deserve it", len: "0:27" },
  { tiktok: "7711564926417980686", title: "The only survivor", len: "0:17" },
  { tiktok: "7714707126559591698", title: "He only wanted to be an astronaut", len: "1:20" },
  { tiktok: "7713536617880849686", title: "Twenty years later", len: "1:21" },
];

// The crew, as the tapes tell it. A null name stays redacted.
export const CREW_CARDS: { name: string | null; state: string }[] = [
  { name: "IShowSpeed", state: "DECEASED" },
  { name: "Forest Waldron", state: "DECEASED" },
  { name: "Joe Bartolozzi", state: "DECEASED · THE TRAITOR" },
  { name: null, state: "DECEASED" },
  { name: "CaseOh", state: "SOLE SURVIVOR" },
];

// The crew photo. Put the image at public/crew.jpg and it shows up in the memorial.
export const CREW_PHOTO = "/crew.jpg";
