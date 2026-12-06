// Screenshot setups. Each shot arranges a real game state through the same
// state fields gameplay uses, so the picture shows true play, not a pasted image.
import { say } from './dialogue.js';
import { give } from './inventory.js';

export function shotMode() {
  const q = new URLSearchParams(location.search);
  return q.get('shot');
}

export function applyShot(S, name) {
  S.started = true;
  S.startedAt = Date.now() - 4 * 60000;
  if (name === 'cover') {
    S.scene = 'field';
    S.flags.seenTear = true;
    S.flags.hasSplint = true;
    S.flags.hasPaper = true;
    give(S, 'splint');
    give(S, 'paper');
    S.hero.x = 455; S.hero.y = 495; S.hero.tx = 455; S.hero.ty = 495;
    say(S, 'Grandpa Wiryo', 'You looked at the tear, Puspa, and you brought the bamboo and paper. Now we only need sticky rice paste.');
  } else if (name === 'grove') {
    S.scene = 'grove';
    S.flags.seenTear = true;
    S.flags.hasSplint = true;
    give(S, 'splint');
    S.selected = 'splint';
    S.hero.x = 880; S.hero.y = 492; S.hero.tx = 880; S.hero.ty = 492;
    say(S, 'Puspa', 'This green splint bends without breaking. And listen, the starling is watching me from his branch.');
  } else if (name === 'mend') {
    S.scene = 'field';
    S.flags.seenTear = true;
    S.flags.hasSplint = true;
    S.flags.hasPaper = true;
    S.flags.riceTaken = true;
    S.flags.hasPaste = true;
    S.flags.mending = true;
    give(S, 'paste');
    S.hero.x = 640; S.hero.y = 490; S.hero.tx = 640; S.hero.ty = 490;
    say(S, 'Grandpa Wiryo', 'You brought everything, Puspa. Paste on the paper, paper on the tear, splint along the spine. Slow hands, warm heart.');
  } else if (name === 'end') {
    S.scene = 'rooftop';
    S.flags.seenTear = true;
    S.flags.mended = true;
    S.flags.kiteCarried = true;
    S.flags.heardBird = true;
    S.flags.windAwakens = true;
    S.flags.polite = true;
    S.flags.launched = true;
    S.endedAt = Date.now();
    give(S, 'spool');
    S.hero.x = 252; S.hero.y = 498; S.hero.tx = 252; S.hero.ty = 498;
    say(S, 'Puspa', 'She climbs over the festival. Grandpa, look, the heirloom kite flies again.');
  }
}
