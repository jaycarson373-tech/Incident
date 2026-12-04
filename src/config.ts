export const CA = ((import.meta.env.VITE_CA as string | undefined) ?? "").trim();
export const X_URL = "https://x.com/jupiteronpf";
export const BLACK_BOX = "7712999362535771414";
export const KEYS_TAPE_ID = "7711115980126047510";

export type Chapter = {
  id: string;
  title: string;
  when: string;
  art: string;
  credit?: string;
  beats: readonly [second: number, text: string][];
};

export const chapters: readonly Chapter[] = [
  {
    id: "7714779635241815318", title: "The boy in the striped shirt.", when: "Before the flight", art: "classroom.webp",
    beats: [
      [0, "The teacher asks what they want to be when they grow up. An actor. A cop. Then it’s Mateo’s turn."],
      [9, "“An astronaut!” Look for the orange stripes. They’re how you’ll recognize him later."],
      [21, "“You’re hired!” The next time we see Mateo, he’s being welcomed aboard."],
      [35, "The boy from the classroom is in a spacesuit now. He got what he asked for."],
    ],
  },
  {
    id: "7712188634488769814", title: "One day to liftoff.", when: "Departure", art: "stills/portrait.jpg", credit: "gigasethh",
    beats: [
      [0, "Less than a day to liftoff. A reporter puts a microphone in front of the crew."],
      [4.7, "CaseOh packed snacks. Just before the broadcast cuts away, someone jokes about losing the keys."],
      [12.2, "“Day 212 on the way to Jupiter.” CaseOh turns the camera around to introduce the flight engineer."],
      [26.5, "CaseOh signs off. The next pictures are harder to make out. Then the crew portraits begin."],
    ],
  },
  {
    id: BLACK_BOX, title: "Everything good in here?", when: "Cabin microphone", art: "stills/cabin.jpg", credit: "ifollowback_375",
    beats: [
      [0, "It sounds like someone checking in on the next room. “Everything good in here?”"],
      [15, "“Help! The keys are chasing me!” Then the word comes through three times in a row."],
      [36, "Someone shouts about a gun. After that it gets hard to tell whose voice is whose."],
      [54, "Back on Earth, a newsreader announces four casualties. CaseOh is on his way home in an escape pod."],
      [74, "The broadcast can give names. It still can’t tell the families what happened."],
      [106, "Mateo’s name appears first in the dedication."],
    ],
  },
  {
    id: KEYS_TAPE_ID, title: "Keys O Algo.", when: "First contact", art: "stills/cockpit.jpg", credit: "0zmde0",
    beats: [
      [0, "In the crew’s audio, the keys are something you hear about. This edit gives them a face."],
      [10, "The picture drains to black and white. Watch the spacesuits and the faces in the last few frames."],
    ],
  },
  {
    id: "7712711123706989855", title: "Someone says Joe.", when: "The accusation", art: "stills/surface.jpg", credit: "vvs.efx",
    beats: [
      [0, "“What happened? Are you okay?” The answer comes back fast: they need to run."],
      [4, "“It wasn’t just the keys.” The speaker gets cut off before finishing the sentence."],
      [10, "One name comes through. Joe."],
      [13, "“What did you do?” The cut gives Joe an answer. The next editor tells his story differently."],
    ],
  },
  {
    id: "7714785783609085185", title: "Joe’s side of the tape.", when: "The other cut", art: "classroom.webp", credit: "edits",
    beats: [
      [0, "Two boys tell their class they’re going to Jupiter together."],
      [11, "A third boy asks to go with them. “Sorry, it’s just me and Mateo.”"],
      [18, "The edit leaves the classroom. Look at the face inside the helmet."],
    ],
  },
  {
    id: "7711564926417980686", title: "One seat home.", when: "The return", art: "return.jpg", credit: "s4nti.ag0",
    beats: [
      [0, "There are five faces in the crew photos. Watch what this cut does with the roll call."],
      [8, "Four entries read “presumed dead.” The one beside CaseOh reads “ALIVE.”"],
      [14, "The last image puts Earth and Jupiter in the same frame. It leaves a long way home."],
    ],
  },
  {
    id: "7713536617880849686", title: "Twenty years later.", when: "Epilogue", art: "classroom.webp", credit: "hazy1aex",
    beats: [
      [0, "It’s the striped shirt again. Long before the flight, Mateo is working up the nerve to say hello."],
      [20, "The other kid sees a cardboard box. Mateo calls it an astronaut suit."],
      [30, "Now the countdown is real. Mateo asks if everything is going to go well."],
      [54, "Back on the ground, the cameras crowd around CaseOh. “Where are the others?”"],
      [62, "Someone asks about their son. CaseOh has to answer."],
    ],
  },
];
