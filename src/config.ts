export const CA = ((import.meta.env.VITE_CA as string | undefined) ?? "").trim();
export const X_URL = "https://x.com/jupiteronpf";
export const BLACK_BOX = "7712999362535771414";
export const KEYS_TAPE_ID = "7711115980126047510";
export const chapters = [
  { id: "7714779635241815318", title: "The boy in the striped shirt.", when: "Before the flight", line: "The teacher asks what he wants to be. Mateo puts his hand up. An astronaut.", art: "classroom.webp", credit: "" },
  { id: "7712188634488769814", title: "One day to liftoff.", when: "Departure", line: "Speed can hardly stand still. CaseOh packed snacks. Someone jokes about losing the keys.", art: "stills/portrait.jpg", credit: "gigasethh" },
  { id: BLACK_BOX, title: "Everything good in here?", when: "Cabin microphone", line: "That’s how the tape opens. Seventeen seconds later the same microphone picks up three words: “Keys! Keys! Keys!”", art: "stills/cabin.jpg", credit: "ifollowback_375" },
  { id: KEYS_TAPE_ID, title: "At the glass.", when: "First contact", line: "Look past the crew, through the cockpit window. The faces outside are looking back.", art: "stills/cockpit.jpg", credit: "0zmde0" },
  { id: "7712711123706989855", title: "Someone says Joe.", when: "The accusation", line: "“Was it the keys?” There’s barely time for an answer. Then someone calls Joe by name.", art: "stills/surface.jpg", credit: "vvs.efx" },
  { id: "7714785783609085185", title: "Joe’s side of the tape.", when: "The other cut", line: "Another edit goes back to the two boys who wanted to fly together. Watch what happens when a third asks to come along.", art: "classroom.webp", credit: "edits" },
  { id: "7711564926417980686", title: "One seat home.", when: "Return broadcast", line: "Five people posed for the crew photograph. When the cameras start rolling back on Earth, only CaseOh is there.", art: "return.jpg", credit: "s4nti.ag0" },
  { id: "7713536617880849686", title: "Twenty years later.", when: "Epilogue", line: "The last cut goes back to Mateo. After all the spacesuits and news footage, it’s the striped shirt you remember.", art: "classroom.webp", credit: "hazy1aex" },
] as const;
