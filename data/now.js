/* "Where we actually are" overrides, so the hub matches real class pace even when the
   syllabus calendar is behind. Update by telling Claude, e.g. "3A: next skill check is #10 on acids".
   week   = the class week this applies to
   lecture = what's being taught now; ch = matching hub chapter id(s)
   check  = the next skill check: number, topic, and chapters for its plan
   next   = id of the next exam (used when the syllabus has no calendar)
   done   = recent things already finished (shown as a small note)
   daily  = optional Daily 5 plan for the Canvas card (#/daily/<course>?ch=now): focus chapter + how many + which skills, and review chapters */
window.HUB_NOW = {
 "3A": {
  updated: "2026-12-03",
  week: 17,
  lecture: {text: "Final Exam Review: practice every chapter with Final Boss and the mock final", ch: "review"},
  next: "final",
  /* Daily 5 on the Canvas home page during final review: Final Boss questions from every chapter,
     2 easy (difficulty 1) → 2 medium (2) → 1 hard (3). */
  daily: {
   title: "Final exam review",
   note: "rotate",
   mix: [
    {level: "easy", n: 2, pool: [{ch: "1", skills: ["finalexam.3a."], diff: [1]}, {ch: "2", skills: ["finalexam.3a."], diff: [1]}, {ch: "3", skills: ["finalexam.3a."], diff: [1]}, {ch: "4", skills: ["finalexam.3a."], diff: [1]}, {ch: "5", skills: ["finalexam.3a."], diff: [1]}, {ch: "6", skills: ["finalexam.3a."], diff: [1]}, {ch: "7", skills: ["finalexam.3a."], diff: [1]}, {ch: "8", skills: ["finalexam.3a."], diff: [1]}, {ch: "9", skills: ["finalexam.3a."], diff: [1]}, {ch: "10", skills: ["finalexam.3a."], diff: [1]}, {ch: "11", skills: ["finalexam.3a."], diff: [1]}, {ch: "12", skills: ["finalexam.3a."], diff: [1]}, {ch: "13", skills: ["finalexam.3a."], diff: [1]}, {ch: "14", skills: ["finalexam.3a."], diff: [1]}]},
    {level: "medium", n: 2, pool: [{ch: "1", skills: ["finalexam.3a."], diff: [2]}, {ch: "2", skills: ["finalexam.3a."], diff: [2]}, {ch: "3", skills: ["finalexam.3a."], diff: [2]}, {ch: "4", skills: ["finalexam.3a."], diff: [2]}, {ch: "5", skills: ["finalexam.3a."], diff: [2]}, {ch: "6", skills: ["finalexam.3a."], diff: [2]}, {ch: "7", skills: ["finalexam.3a."], diff: [2]}, {ch: "8", skills: ["finalexam.3a."], diff: [2]}, {ch: "9", skills: ["finalexam.3a."], diff: [2]}, {ch: "10", skills: ["finalexam.3a."], diff: [2]}, {ch: "11", skills: ["finalexam.3a."], diff: [2]}, {ch: "12", skills: ["finalexam.3a."], diff: [2]}, {ch: "13", skills: ["finalexam.3a."], diff: [2]}, {ch: "14", skills: ["finalexam.3a."], diff: [2]}]},
    {level: "hard", n: 1, pool: [{ch: "1", skills: ["finalexam.3a."], diff: [3]}, {ch: "2", skills: ["finalexam.3a."], diff: [3]}, {ch: "3", skills: ["finalexam.3a."], diff: [3]}, {ch: "4", skills: ["finalexam.3a."], diff: [3]}, {ch: "5", skills: ["finalexam.3a."], diff: [3]}, {ch: "6", skills: ["finalexam.3a."], diff: [3]}, {ch: "7", skills: ["finalexam.3a."], diff: [3]}, {ch: "8", skills: ["finalexam.3a."], diff: [3]}, {ch: "9", skills: ["finalexam.3a."], diff: [3]}, {ch: "10", skills: ["finalexam.3a."], diff: [3]}, {ch: "11", skills: ["finalexam.3a."], diff: [3]}, {ch: "12", skills: ["finalexam.3a."], diff: [3]}, {ch: "13", skills: ["finalexam.3a."], diff: [3]}, {ch: "14", skills: ["finalexam.3a."], diff: [3]}]}
   ]
  }
 },
 "1A": {
  updated: "2026-12-03",
  week: 17,
  lecture: {text: "Final Exam Review: practice every chapter with Final Boss and the mock final"},
  next: "final",
  /* Daily 5 on the Canvas home page during final review: Final Boss questions from every chapter,
     2 easy (difficulty 1) → 2 medium (2) → 1 hard (3). */
  daily: {
   title: "Final exam review",
   note: "rotate",
   mix: [
    {level: "easy", n: 2, pool: [{ch: "1", skills: ["finalexam.1a."], diff: [1]}, {ch: "2", skills: ["finalexam.1a."], diff: [1]}, {ch: "3", skills: ["finalexam.1a."], diff: [1]}, {ch: "4", skills: ["finalexam.1a."], diff: [1]}, {ch: "5", skills: ["finalexam.1a."], diff: [1]}, {ch: "6", skills: ["finalexam.1a."], diff: [1]}, {ch: "7", skills: ["finalexam.1a."], diff: [1]}, {ch: "8", skills: ["finalexam.1a."], diff: [1]}, {ch: "9", skills: ["finalexam.1a."], diff: [1]}, {ch: "10", skills: ["finalexam.1a."], diff: [1]}, {ch: "11", skills: ["finalexam.1a."], diff: [1]}, {ch: "20", skills: ["finalexam.1a."], diff: [1]}]},
    {level: "medium", n: 2, pool: [{ch: "1", skills: ["finalexam.1a."], diff: [2]}, {ch: "2", skills: ["finalexam.1a."], diff: [2]}, {ch: "3", skills: ["finalexam.1a."], diff: [2]}, {ch: "4", skills: ["finalexam.1a."], diff: [2]}, {ch: "5", skills: ["finalexam.1a."], diff: [2]}, {ch: "6", skills: ["finalexam.1a."], diff: [2]}, {ch: "7", skills: ["finalexam.1a."], diff: [2]}, {ch: "8", skills: ["finalexam.1a."], diff: [2]}, {ch: "9", skills: ["finalexam.1a."], diff: [2]}, {ch: "10", skills: ["finalexam.1a."], diff: [2]}, {ch: "11", skills: ["finalexam.1a."], diff: [2]}, {ch: "20", skills: ["finalexam.1a."], diff: [2]}]},
    {level: "hard", n: 1, pool: [{ch: "1", skills: ["finalexam.1a."], diff: [3]}, {ch: "2", skills: ["finalexam.1a."], diff: [3]}, {ch: "3", skills: ["finalexam.1a."], diff: [3]}, {ch: "4", skills: ["finalexam.1a."], diff: [3]}, {ch: "5", skills: ["finalexam.1a."], diff: [3]}, {ch: "6", skills: ["finalexam.1a."], diff: [3]}, {ch: "7", skills: ["finalexam.1a."], diff: [3]}, {ch: "8", skills: ["finalexam.1a."], diff: [3]}, {ch: "9", skills: ["finalexam.1a."], diff: [3]}, {ch: "10", skills: ["finalexam.1a."], diff: [3]}, {ch: "11", skills: ["finalexam.1a."], diff: [3]}, {ch: "20", skills: ["finalexam.1a."], diff: [3]}]}
   ]
  }
 }
};
