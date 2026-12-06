// Dialogue bar with branching choices. Grandpa Wiryo remembers what Puspa did.
import { sfx } from './audio.js';

export function say(S, speaker, lines, choices = null) {
  S.dialog = { speaker, lines: Array.isArray(lines) ? lines : [lines], idx: 0, choices };
}

export function advanceDialog(S) {
  const d = S.dialog;
  if (!d) return;
  if (d.choices) return; // must pick a choice
  sfx.click();
  if (d.idx < d.lines.length - 1) d.idx++;
  else S.dialog = null;
}

export function pickChoice(S, i) {
  const d = S.dialog;
  if (!d || !d.choices || !d.choices[i]) return;
  const c = d.choices[i];
  S.dialog = null;
  sfx.click();
  c.run();
}

// Grandpa reacts to what Puspa has actually done so far.
export function grandpaTalk(S, P) {
  const f = S.flags;
  if (f.launched) {
    say(S, 'Grandpa Wiryo', 'Look at her fly. Your grandmother sewed that tail, Puspa. The whole village will see it today.');
    return;
  }
  if (f.mended && !f.heardBird) {
    say(S, 'Grandpa Wiryo', [
      'The kite is whole again, but the air is still asleep. Feel it? Not a breath.',
      'Our heirloom kite only flies when the morning breath arrives. The starling in the bamboo grove always sings it awake. Listen to him, then climb to the roof.',
    ]);
    return;
  }
  if (f.mended && f.heardBird) {
    say(S, 'Grandpa Wiryo', 'You heard the starling sing. Then the wind is waking. Take the kite to the rooftop, watch the flag, and let her go.');
    return;
  }
  if (!f.seenTear) {
    say(S, 'Grandpa Wiryo', [
      'Puspa, the festival opens when the sun clears the hills, and our heirloom kite is torn.',
      'Before you ask me for anything, go and look at the tear yourself. A kite maker trusts her own eyes first.',
    ]);
    return;
  }
  const missing = P.missingMaterials(S);
  if (missing.length > 0) {
    say(S, 'Grandpa Wiryo', [
      `You saw the tear, good. But you came to me ${f.cameEmpty ? 'empty handed again' : 'without everything'}.`,
      `To mend her we still need: ${missing.join(', ')}. Bring them to the workbench and I will show you the stitch.`,
    ]);
    f.cameEmpty = true;
    return;
  }
  // All materials ready: branching choice, polite or hurried. Grandpa remembers.
  say(S, 'Grandpa Wiryo', 'You looked at the tear, and you brought everything. That is the way of our family. Shall we mend her together?', [
    {
      text: 'Please teach me, Grandpa. I want to learn the stitch.',
      run() {
        f.polite = true;
        P.startMend(S, true);
      },
    },
    {
      text: 'Quick, Grandpa, the sun is rising!',
      run() {
        f.hurried = true;
        P.startMend(S, false);
      },
    },
  ]);
}
