#!/usr/bin/env node
/* Tests for brand/replay.v1.js (ddReplay) in Node, no browser: spacing (18 h / 3 days / 7-day check-up), two right answers
   to clear, a miss starting over, two-tab merge (two instances on one shared store, saved in either order), reset across
   tabs, no-repeat picking, day streak, skill bars and the round summary.
   Usage: ~/.local/node/bin/node tools/test-replay.js   (also run by github/run-checks.js) */
const path = require('path');
const lib = require(path.join(__dirname, '..', 'brand', 'replay.v1.js'));
let fails = 0, passes = 0;
function ok(c, msg) { if (c) passes++; else { fails++; console.log('FAIL ' + msg); } }
function eq(a, b, msg) { ok(JSON.stringify(a) === JSON.stringify(b), msg + ' (got ' + JSON.stringify(a) + ', want ' + JSON.stringify(b) + ')'); }
function store() { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; }, m }; }
const H = 36e5, D = 864e5;
let T = new Date(2027, 0, 11, 9, 0).getTime();   /* a Monday morning */
const clock = () => T;
const mk = (s, extra) => lib.create(Object.assign({ id: 't', storage: s, now: clock, skills: { a: { label: 'Skill A', can: 'do skill A' }, b: 'Skill B' }, slips: { lead: 'counted the zeros in front' } }, extra || {}));

/* 1. spacing and clearing */
{
  const s = store(), R = mk(s);
  let r = R.answer('q1', false, { skill: 'a', data: { n: 5 }, slip: 'lead' });
  ok(r.saved, 'a miss is saved');
  eq(R.dueCount(), 0, 'not due right after the miss');
  T += 17 * H; eq(R.dueCount(), 0, 'not due at 17 hours');
  T += 1 * H; eq(R.dueCount(), 1, 'due at 18 hours');
  eq(R.nextDue().data, { n: 5 }, 'data comes back with the key');
  eq(R.nextDue().slip, 'lead', 'slip comes back');
  r = R.answer('q1', true, { skill: 'a' });
  eq([r.step, r.fixed], [1, false], 'first right answer: step 1, not fixed');
  T += 3 * D - H; eq(R.dueCount(), 0, 'not due before 3 days');
  T += H; eq(R.dueCount(), 1, 'due again at 3 days');
  r = R.answer('q1', true, { skill: 'a' });
  ok(r.fixed && !r.checkup, 'second right answer clears it');
  eq(R.counts().fixed, 1, 'fixed count 1');
  eq(R.dueCount(), 0, 'cleared item not due');
  T += 7 * D - H; eq(R.dueCount(), 0, 'check-up not due before 7 days');
  T += H; eq(R.dueCount(), 1, 'one last check-up at 7 days');
  ok(R.nextDue().checkup, 'it is marked as a check-up');
  r = R.answer('q1', true, { skill: 'a' });
  ok(r.checkup, 'check-up passed');
  eq(R.mistakes().length, 0, 'gone after the check-up');
}
/* 2. a right answer before it is due does not count; a miss on a review starts over */
{
  const s = store(), R = mk(s);
  R.answer('q2', false, { skill: 'a' });
  R.answer('q2', true, { skill: 'a' });
  eq(R.mistakes()[0].rights, 0, 'right before due does not count');
  T += 18 * H; R.answer('q2', true, { skill: 'a' }); eq(R.mistakes()[0].rights, 1, 'right when due counts');
  T += 3 * D; R.answer('q2', false, { skill: 'a' });
  eq([R.mistakes()[0].rights, R.mistakes()[0].misses], [0, 2], 'miss on a review: rights back to 0, misses 2');
  eq(R.dueCount(), 0, 'not due right after');
  T += 18 * H; eq(R.dueCount(), 1, 'back at 18 hours');
  T += 1 * D;
}
/* 3. two tabs: never overwrite, merge */
{
  const s = store(), A = mk(s), B = mk(s);
  A.answer('x', false, { skill: 'a' });
  B.answer('y', false, { skill: 'b' });   /* B never saw x: a plain write would drop it */
  const C = mk(s);
  eq(C.mistakes().map(m => m.key).sort(), ['x', 'y'], 'both tabs\' mistakes kept');
  eq([C.skill('a').n, C.skill('b').n], [1, 1], 'both tabs\' skill tries kept');
  T += 18 * H;
  A.answer('x', true, { skill: 'a' });
  T += 3 * D; A.answer('x', true, { skill: 'a' }); T += 7 * D; A.answer('x', true, { skill: 'a' });   /* A clears x fully */
  B.answer('y', true, { skill: 'b' });  /* B still holds a stale copy of x in memory */
  const E = mk(s);
  eq(E.mistakes().map(m => m.key), ['y'], 'a cleared mistake stays cleared after the other tab saves');
  /* storage-event style merge, both orders give the same result */
  const d1 = lib.merge(A.data(), B.data()), d2 = lib.merge(B.data(), A.data());
  eq(Object.keys(d1.mist).sort(), Object.keys(d2.mist).sort(), 'merge gives the same mistakes in either order');
  eq(Object.keys(d1.skill).sort().map(k => d1.skill[k]), Object.keys(d2.skill).sort().map(k => d2.skill[k]), 'merge gives the same skill tries in either order');
  /* reset in one tab wins over old data in the other */
  E.reset(); B.answer('z', false, { skill: 'b' });
  const F = mk(s);
  eq(F.mistakes().map(m => m.key), ['z'], 'after a reset only newer answers come back');
  eq(F.skill('a').n, 0, 'reset clears skill bars');
}
/* 4. no-repeat memory */
{
  const s = store(), R = mk(s), items = ['p', 'q', 'r', 's'];
  const got = [];
  for (let i = 0; i < 4; i++) { const x = R.pick(items); got.push(x); R.seen(x); }
  eq(got.slice().sort(), items, 'four picks show all four before any repeat');
  const x = R.pick(items); eq(x, got[0], 'the fifth pick is the one shown longest ago');
  R.seen(x);
  /* shared across instances (modes / tabs) and kept between visits */
  const R2 = mk(s); R2.seen('q'); const R3 = mk(s);
  ok(R3.age('q') > R3.age('r'), 'recently shown is shared and saved');
  eq(R3.pick([{ id: 'r' }, { id: 'q' }], o => o.id).id, 'r', 'picker uses idOf');
}
/* 5. streak */
{
  const s = store(), R = mk(s);
  eq(R.streak().n, 0, 'no streak at first');
  R.answer('', true, { skill: 'a' }); eq(R.streak(), { n: 1, best: 1, today: true }, 'played today: 1');
  T += D; ok(/play today to keep it/.test(R.streakText()), 'next day: play today to keep it');
  eq(R.streak().n, 1, 'yesterday still counts');
  R.answer('', true, { skill: 'a' }); eq(R.streak().n, 2, 'two days in a row');
  T += 2 * D; eq(R.streak().n, 0, 'a missed day ends it');
  eq(R.streak().best, 2, 'best stays');
}
/* 6. skill bars: last 10 first tries */
{
  const s = store(), R = mk(s);
  for (let i = 0; i < 14; i++) R.answer('', i >= 6, { skill: 'a' });
  const m = R.skill('a'); eq([m.n, m.ok], [10, 8], 'only the last 10 count');
  eq(m.word, '✅ mastered', '8 of 10 is mastered');
  ok(/8\/10/.test(R.skillsHTML(['a'])), 'bar shows 8/10 in words');
}
/* 7. round summary */
{
  const s = store(), R = mk(s);
  R.roundStart('test');
  R.answer('k1', true, { skill: 'a' }); R.answer('k2', true, { skill: 'a' });
  R.answer('k3', false, { skill: 'b', slip: 'lead' });
  const r = R.roundResult(); eq([r.n, r.ok, r.saved], [3, 2, 1], 'round counts');
  const h = R.summaryHTML();
  ok(/You can now/.test(h) && /do skill A/.test(h), 'summary lists what they can do');
  ok(/Keep practicing:<\/b> Skill B/.test(h), 'summary lists what to keep practicing');
  ok(/counted the zeros in front/.test(h), 'summary names the slip in plain words');
  ok(/comes back tomorrow/.test(h), 'summary says the miss comes back');
}
console.log((fails ? 'FAIL ' : 'OK ') + passes + ' passed, ' + fails + ' failed');
process.exit(fails ? 1 : 0);
