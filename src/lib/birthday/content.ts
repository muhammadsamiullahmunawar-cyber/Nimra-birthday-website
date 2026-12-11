export const chapters = [
  "The beginning",
  "For Nimra",
  "Make a wish",
  "Three little wishes",
  "Our memories",
  "A letter for you",
  "A special day",
  "Always celebrated",
] as const;
export const birthdayContent = {
  name: "Nimra",
  sender: "Hashir",
  date: "12 DECEMBER 2005",
  day: "MONDAY",
  wishes: [
    "Allah tumhein itni khushiyan de, jitni tum khanay, sonay aur akelay rehne mein paati ho. 😄❤️",
    "Saalgirah Mubarak ho, Nimra! Dua hai tumhari zindagi mein khanay ki kabhi kami na ho, neend kabhi poori honay se pehle na tootay, aur koi tumhari tanhai mein khalal na daalay. 😆",
    "Hamesha khush raho, khoob khao, sukoon se so aur apni tanhai ke saath khushgawar zindagi guzaro. Allah tumhari har khwahish poori kare. 😂💕",
  ],
  letter:
    "Saalgirah bohat bohat Mubarak ho! Dua hai ke tumhari zindagi mein khanay ke naye naye menu kabhi khatam na hon, neend hamesha bina kisi alarm ke poori ho, aur tumhara sukoon aur tanhai hamesha mehfooz rahe. 😄\n\nTum hamesha isi tarah hansti muskurati raho, dher saari khushiyan aur aasaaniyan pao. Allah tumhari har dili khwahish aur dua poori farmaye, aur aane wala saal tumhare liye be-inteha barkat aur khushi le kar aaye. ❤️",
  musicUrl: null as string | null,
};
export type Progress = {
  scene: number;
  furthest: number;
  cake: number;
  wish: number;
  wishOpened: boolean[];
  memory: number;
  letterOpened: boolean;
};
export const initialProgress: Progress = {
  scene: 0,
  furthest: 0,
  cake: 0,
  wish: 0,
  wishOpened: [false, false, false],
  memory: 0,
  letterOpened: false,
};
export function canContinue(p: Progress) {
  if (p.scene === 2) return p.cake === 3;
  if (p.scene === 3) return p.wishOpened[p.wish] === true;
  if (p.scene === 5) return p.letterOpened;
  return true;
}
export function advance(p: Progress): Progress {
  if (!canContinue(p)) return p;
  if (p.scene === 3 && p.wish < 2) return { ...p, wish: p.wish + 1 };
  if (p.scene === 4 && p.memory < 1) return { ...p, memory: 1 };
  const scene = Math.min(p.scene + 1, 7);
  return { ...p, scene, furthest: Math.max(p.furthest, scene) };
}
export function goBack(p: Progress): Progress {
  if (p.scene === 3 && p.wish > 0) return { ...p, wish: p.wish - 1 };
  if (p.scene === 4 && p.memory > 0) return { ...p, memory: 0 };
  return { ...p, scene: Math.max(0, p.scene - 1) };
}
