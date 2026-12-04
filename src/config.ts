// Everything you'd change lives here. The contract address can also come from VITE_CA on Vercel,
// so it can go live without a code change.
export const TICKER = "INCIDENT";
export const CA: string = ((import.meta.env.VITE_CA as string | undefined) ?? "").trim();
export const X_URL = "https://x.com/jupiteronpf";
export const PUMP_URL = CA ? `https://pump.fun/coin/${CA}` : "https://pump.fun";
export const DEX_URL = CA ? `https://dexscreener.com/solana/${CA}` : "";
export const KYM_URL = "https://knowyourmeme.com/editorials/see-the-winner-of-november-2026s-meme-of-the-month";

// Evidence locker. Only the bare video IDs are kept: no share links, no referral codes.
// To add one, open the video on TikTok and copy the number after /video/.
export const TIKTOK_IDS: string[] = [
  "7711094386305568022", // the sole survivor (7.9M views)
  "7712999362535771414", // full story, black box audio (7.6M)
  "7712188634488769814", // the tragic events (6.5M)
  "7712711123706989855", // the reason it happened (3.5M)
  "7713536617880849686", // twenty years later (1.4M)
  "7714785783609085185", // the betrayal (924K)
  "7712528562791861507", // he didn't deserve it (6.6M)
  "7711564926417980686", // the only survivor (5.8M)
  "7711115980126047510", // the keys (4.0M)
  "7714707126559591698", // he only wanted to be an astronaut (3.1M)
];

// The crew photo. Put the image at public/crew.jpg and it shows up in the memorial.
export const CREW_PHOTO = "/crew.jpg";
