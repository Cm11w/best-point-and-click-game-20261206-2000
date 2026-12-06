// Puzzle chain, story flags, goals, hints and the ending.
import { say } from './dialogue.js';
import { give, take, has } from './inventory.js';
import { sfx } from './audio.js';
import { makeHero } from './hero.js';

export function createState() {
  return {
    scene: 'field',
    hero: makeHero(),
    inventory: [],
    selected: null,
    dialog: null,
    hintsUsed: 0,
    startedAt: Date.now(),
    endedAt: null,
    focusIdx: -1,
    hoverId: null,
    flags: {
      seenTear: false,
      hasSplint: false,
      hasPaper: false,
      riceTaken: false,
      hasPaste: false,
      cameEmpty: false,
      polite: false,
      hurried: false,
      mending: false,
      mended: false,
      kiteCarried: false,
      checkedFlag: false,
      checkedSmoke: false,
      heardBird: false,
      windAwakens: false,
      launched: false,
    },
  };
}

export function missingMaterials(S) {
  const m = [];
  if (!has(S, 'splint')) m.push('a flexible bamboo splint');
  if (!has(S, 'paper')) m.push('a paper patch');
  if (!has(S, 'paste')) m.push('sticky rice paste');
  return m;
}

export function goalText(S) {
  const f = S.flags;
  if (f.launched) return 'Goal: The heirloom kite flies again';
  if (f.windAwakens) return 'Goal: Fly the kite from the rooftop';
  if (f.mended) return 'Goal: Wake the morning wind';
  if (missingMaterials(S).length === 0 && f.seenTear) return 'Goal: Mend the kite with Grandpa';
  if (!f.seenTear) return 'Goal: Look at the torn heirloom kite';
  return 'Goal: Gather mending materials';
}

export function hintText(S) {
  const f = S.flags;
  if (f.launched) return 'The festival is saved. Press Play Again to fly once more.';
  if (f.windAwakens) return 'Go up the ladder, stand on the launch mat, and use the Heirloom Kite there.';
  if (f.mended) return 'Talk to Grandpa, then visit the starling in the bamboo grove and listen to his song.';
  if (!f.seenTear) return 'Click the Torn Heirloom Kite on the workbench to see the tear.';
  if (!has(S, 'splint')) return 'In the bamboo grove, choose the green flexible clump. Dry bamboo snaps.';
  if (!has(S, 'paper')) return 'Take a sheet from the Paper Stack beside the workbench.';
  if (!has(S, 'paste')) return 'Take the Rice Bowl near Grandpa, then use it on the workbench to mash sticky paste.';
  return 'Bring everything to Grandpa Wiryo and ask him to mend the kite with you.';
}

export function useHint(S) {
  S.hintsUsed++;
  say(S, 'Hint', hintText(S));
  sfx.click();
}

// ---- puzzle actions, called by hotspots after Puspa arrives ----

export function actExamineKite(S) {
  const f = S.flags;
  if (f.mended) {
    say(S, 'Puspa', 'The patch holds tight and the new bamboo spine bends just right. She is ready for the sky.');
    return;
  }
  f.seenTear = true;
  say(S, 'Puspa', [
    'The heirloom kite is torn along the lower wing, and her bamboo spine is cracked.',
    'I need a flexible bamboo splint, a paper patch, and sticky rice paste to mend her.',
  ]);
}

export function actPaperStack(S) {
  if (has(S, 'paper') || S.flags.mended) {
    say(S, 'Puspa', 'Grandpa keeps the festival paper stacked and dry. One sheet is enough.');
    return;
  }
  S.flags.hasPaper = true;
  give(S, 'paper');
  say(S, 'Puspa', 'A clean sheet of kite paper. This will make a strong patch.');
}

export function actRiceBowl(S) {
  if (S.flags.riceTaken) {
    say(S, 'Puspa', 'The stool is empty now. The warm rice is with me.');
    return;
  }
  S.flags.riceTaken = true;
  give(S, 'rice');
  say(S, 'Puspa', 'Warm sticky rice from Grandpa breakfast bowl. Mashed smooth, it becomes the best kite glue.');
}

export function actDryBamboo(S) {
  sfx.snap();
  say(S, 'Puspa', 'Snap. Dry bamboo breaks the moment I bend it. Grandpa would laugh. I need the green, flexible kind.');
}

export function actGreenBamboo(S) {
  if (S.flags.hasSplint) {
    say(S, 'Puspa', 'The green shoots bend like ribbons. My splint is already cut.');
    return;
  }
  S.flags.hasSplint = true;
  give(S, 'splint');
  say(S, 'Puspa', 'This green splint bends without breaking. Perfect for a new kite spine.');
}

export function actWell(S) {
  say(S, 'Puspa', 'Cool well water, and a bucket on a rope. The bamboo roots drink deeply here, that is why they stay supple.');
}

export function actBird(S) {
  const f = S.flags;
  if (!f.mended) {
    sfx.chirp();
    say(S, 'Puspa', 'The starling tilts his head at me but keeps his song to himself. Perhaps he sings when the moment is right.');
    return;
  }
  if (f.heardBird) {
    sfx.chirp();
    say(S, 'Puspa', 'He sings again, bright and sure. The morning breath is on its way.');
    return;
  }
  f.heardBird = true;
  f.windAwakens = true;
  sfx.chirp();
  setTimeout(() => sfx.wind(), 450);
  say(S, 'Puspa', [
    'There it is. The starling sings, and the bamboo leaves begin to whisper.',
    'The morning breath is waking. I must take the kite to the rooftop now.',
  ]);
}

export function actFlag(S) {
  const f = S.flags;
  f.checkedFlag = true;
  if (f.windAwakens) say(S, 'Puspa', 'The flag flutters and snaps. The wind is awake and steady.');
  else say(S, 'Puspa', 'The festival flag hangs limp. Not a breath of wind yet.');
}

export function actSmoke(S) {
  const f = S.flags;
  f.checkedSmoke = true;
  if (f.windAwakens) say(S, 'Puspa', 'The kitchen smoke bends sideways now. The morning breath has arrived.');
  else say(S, 'Puspa', 'The neighbor kitchen smoke rises straight up. The air is still asleep.');
}

export function actWorkbench(S) {
  const f = S.flags;
  if (S.selected === 'rice') {
    take(S, 'rice');
    f.hasPaste = true;
    give(S, 'paste');
    sfx.mend();
    say(S, 'Puspa', 'I mash the warm rice in the bowl until it turns smooth and sticky. Rice paste, ready for the patch.');
    return;
  }
  if (f.mended) {
    say(S, 'Puspa', 'The workbench still smells of bamboo and rice paste. Grandpa tools rest in a neat row.');
    return;
  }
  if (!f.seenTear) {
    actExamineKite(S);
    return;
  }
  const missing = missingMaterials(S);
  if (missing.length > 0) {
    say(S, 'Puspa', `The bench is ready, but I still need: ${missing.join(', ')}.`);
    return;
  }
  say(S, 'Puspa', 'Splint, paper and paste are all here. I should ask Grandpa to mend the kite with me.');
}

export function actUseOnWorkbench(S, itemId) {
  if (itemId === 'rice') { actWorkbench(S); return true; }
  if (itemId === 'paper' || itemId === 'splint' || itemId === 'paste') {
    const missing = missingMaterials(S);
    if (missing.length === 0 && S.flags.seenTear) {
      say(S, 'Puspa', 'Everything is on the bench. Now I will ask Grandpa to teach me the stitch.');
    } else {
      say(S, 'Puspa', `Good, that belongs in the repair. Still missing: ${missing.join(', ') || 'a look at the tear'}.`);
    }
    return true;
  }
  return false;
}

export function startMend(S, polite) {
  const f = S.flags;
  f.mending = true;
  sfx.mend();
  say(S, 'Grandpa Wiryo', polite
    ? [
      'Watch closely, Puspa. Paste on the paper, paper on the tear, splint along the spine. Slow hands, warm heart.',
      'There. She is whole again. Take the kite and my string spool. Now we only need the wind.',
    ]
    : [
      'Hurry is a poor glue, child, but your hands are steady. Paste, patch, splint. There, done.',
      'Take the kite and my string spool. Now we only need the wind.',
    ]);
  take(S, 'splint');
  take(S, 'paper');
  take(S, 'paste');
  f.mended = true;
  f.mending = false;
  f.kiteCarried = true;
  give(S, 'kite');
  give(S, 'spool');
}

export function actLaunch(S) {
  const f = S.flags;
  if (f.launched) return;
  if (!f.kiteCarried) {
    say(S, 'Puspa', 'This is the launch mat on the ridge. I need the mended heirloom kite in my hands first.');
    return;
  }
  if (!f.windAwakens) {
    // Reading the flag or the smoke first makes Puspa name the missing sign.
    const read = f.checkedFlag || f.checkedSmoke;
    say(S, 'Puspa', read
      ? 'The flag hangs limp and the smoke rises straight. The air is still asleep. Grandpa said the starling sings the morning breath awake.'
      : 'The kite rises a little, then sinks. The air is still asleep. I should read the flag and the chimney smoke, and ask Grandpa about the wind.');
    return;
  }
  f.launched = true;
  S.endedAt = Date.now();
  sfx.wind();
  setTimeout(() => sfx.win(), 350);
  say(S, 'Puspa', 'She climbs. She climbs. The heirloom kite flies over the festival again.');
}

export function endStats(S) {
  const elapsedMin = ((S.endedAt || Date.now()) - S.startedAt) / 60000;
  const dawnLeft = Math.max(1, Math.round(15 - elapsedMin));
  const manner = S.flags.polite ? 'You learned the stitch with patience.' : S.flags.hurried ? 'You mended in a hurry, but with steady hands.' : 'You mended the kite with Grandpa.';
  return {
    dawnLeft,
    hints: S.hintsUsed,
    manner,
    headline: 'Festival saved: the heirloom kite flies again',
  };
}
