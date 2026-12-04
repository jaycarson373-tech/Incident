export const CA = (
  (import.meta.env.VITE_CA as string | undefined) ?? ""
).trim();
export const X_URL = "https://x.com/jupiteronpf";

type Tape = {
  id: string;
  title: string;
  duration: string;
  chapter: string;
  note: string;
  src?: string;
};
export const KEYS_TAPE_ID = "7711115980126047510";
export const tapes: readonly Tape[] = [
  {
    id: "7712999362535771414",
    title: "The black box",
    duration: "1:59",
    chapter: "Mission recording",
    note: "The crew are still joking in the cabin. Listen for the moment their voices change.",
  },
  {
    id: "7712711123706989855",
    title: "The case against Joe",
    duration: "0:19",
    chapter: "Betrayal",
    note: "Someone stamped TRAITOR across Joe Bartolozzi’s crew portrait. This is the tape behind the accusation.",
  },
  {
    id: "7714779635241815318",
    title: "Mateo’s backstory",
    duration: "0:59",
    chapter: "Before the flight",
    note: "A teacher asks what he wants to be when he grows up. Mateo raises his hand.",
  },
  {
    id: "7713536617880849686",
    title: "Twenty years later",
    duration: "1:21",
    chapter: "Remembering Mateo",
    note: "The spacesuit is gone. The striped shirt is how you recognize him.",
  },
  {
    id: "7711564926417980686",
    title: "CaseOh comes home",
    duration: "0:17",
    chapter: "Return broadcast",
    note: "Five people in the crew photograph. Only CaseOh makes it back for the cameras.",
  },
  {
    id: KEYS_TAPE_ID,
    title: "Keys O Algo",
    duration: "0:23",
    chapter: "The keys",
    note: "Keys, keys, keys. Listen to the cabin recording.",
  },
];
