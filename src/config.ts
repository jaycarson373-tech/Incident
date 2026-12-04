export const CA = (
  (import.meta.env.VITE_CA as string | undefined) ?? ""
).trim();
export const X_URL = "https://x.com/jupiteronpf";

type Tape = {
  id: string;
  by: string;
  title: string;
  duration: string;
  chapter: string;
  note: string;
  src?: string;
};
export const tapes: readonly Tape[] = [
  {
    id: "7712999362535771414",
    by: "ifollowback_375",
    title: "The black box",
    duration: "1:59",
    chapter: "Mission recording",
    note: "Start here. A routine conversation breaks down as the crew try to tell each other what they can see.",
  },
  {
    id: "7711115980126047510",
    by: "0zmde0",
    title: "The Keys",
    duration: "0:23",
    chapter: "First contact",
    note: "Listen to what the crew call the things outside. That one word gives the edits their strangest recurring character.",
  },
  {
    id: "7712188634488769814",
    by: "gigasethh",
    title: "The invasion",
    duration: "0:46",
    chapter: "First contact",
    note: "CaseOh introduces the expedition. The edit cuts from the crew to the Keys that overrun their mission.",
  },
  {
    id: "7712711123706989855",
    by: "vvs.efx",
    title: "The case against Joe",
    duration: "0:19",
    chapter: "Betrayal",
    note: "This cut puts Joe Bartolozzi at the center of the disaster. Its accusation is stamped across his crew portrait.",
  },
  {
    id: "7714785783609085185",
    by: "edits",
    title: "Joe’s side",
    duration: "0:28",
    chapter: "Betrayal",
    note: "A second editor takes the same betrayal and asks what could have made Joe do it.",
  },
  {
    id: "7714707126559591698",
    by: "rinkad",
    title: "Before Mateo left",
    duration: "1:20",
    chapter: "Mateo’s story",
    note: "A prequel to the flight. The Portuguese caption translates to “He just wanted to be an astronaut.”",
  },
  {
    id: "7712528562791861507",
    by: "_pontanjaeditz_",
    title: "For Mateo",
    duration: "0:27",
    chapter: "Mateo’s story",
    note: "A short tribute to Mateo O. Algo, set to Alex G’s “Sarah.”",
  },
  {
    id: "7713536617880849686",
    by: "hazy1aex",
    title: "Remembering Mateo",
    duration: "1:21",
    chapter: "Mateo’s story",
    note: "Hazy gives Mateo a longer cut of his own. Watch it after the childhood prequel and the shorter tribute.",
  },
  {
    id: "7711564926417980686",
    by: "s4nti.ag0",
    title: "CaseOh comes home",
    duration: "0:17",
    chapter: "Return to Earth",
    note: "This is the ending the archive follows. Of the five in the crew photograph, only CaseOh comes home.",
  },
] as const;
