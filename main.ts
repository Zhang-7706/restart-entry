// Restart Required to Update: The Honest One-Line Popup — writes one
// brutally honest restart popup line (199 characters or less) to
// /output/entry.txt. The popup names the exact things about to be lost
// (40 unsaved tabs, the report due at 9, the one perfect sentence written
// at 2 a.m.), the exact countdown (60 seconds), and the exact lie it
// punctures (that Snooze was ever a real option).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Restart required to install updates. Your 40 unsaved tabs, the report due at 9, and the one perfect sentence you wrote at 2 a.m. will all be gone in 60 seconds. Snooze was never real.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
