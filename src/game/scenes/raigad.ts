/* ============================================================
   Chapter 21 — Raigad: the campaign's epilogue, no battle (DESIGN §5,
   3.7). Shown after Sangamner (its afterword) whatever the result, then
   the campaign map. Every fact on this screen comes from CHRONOLOGY
   C-1680-DEATH (Raigad, an illness, 3 April 1680 per CONTESTED #14,
   aged about 50; Rajaram installed on 21 April; Sambhaji took Panhala and
   then Raigad on 18 June and became the second Chhatrapati). The verse is
   the shahir's, the game's own words (chapters.json `invented`); it is
   labelled as his song. No battle against Sambhaji is ever played and his
   coming to the throne is told in one line (D-07). Drawn over the `raigad`
   battlefield (no figures, batch 17 rule).
   ============================================================ */
import { Container, Graphics, Text } from 'pixi.js';
import gsap from 'gsap';
import { FONT_BODY, FONT_STORY, FONT_TITLE, INK, fontFor } from '../theme';
import { view } from '../view';
import { makeButton } from '../ui/button';
import { audio } from '../audio';
import { loadBattlefield } from '../../assets/manifest';
import { pick as loc } from '../../i18n';
import type { Scene, Stage } from '../stage';

/** the shahir's closing song, line by line (invented: the game's words) */
export const RAIGAD_SONG = {
  en: [
    'From Torna\'s rock to Khanderi\'s wave',
    'he raised the forts, and the forts held true.',
    'Sing it in the Maval, sing it on the shore:',
    'Swarajya was his gift, and the gift is yours.'
  ],
  mr: [
    'तोरण्याच्या कड्यापासून खांदेरीच्या लाटेपर्यंत',
    'त्यांनी गड उभारले, आणि गड इमानाने उभे राहिले.',
    'मावळात गा, किनाऱ्यावर गा:',
    'स्वराज्य त्यांची देणगी, आणि ती देणगी तुमची.'
  ]
} as const;

export function raigadScene(stage: Stage, onDone: () => void): Scene {
  const s: Scene = new Container();
  const dim = new Graphics();
  s.addChild(dim);

  const headText = loc('RAIGAD', 'रायगड');
  const head = new Text({ text: headText, style: { fontFamily: fontFor(headText, FONT_TITLE), fontSize: 46, fontWeight: '700', letterSpacing: fontFor(headText, FONT_TITLE) === FONT_TITLE ? 10 : 0, fill: INK.goldPale, stroke: { color: 0x1a0d05, width: 5 } } });
  const dateText = loc('3 April 1680', '३ एप्रिल १६८०');
  const date = new Text({ text: dateText, style: { fontFamily: fontFor(dateText, FONT_STORY), fontSize: 26, fontStyle: 'italic', fill: INK.gold, stroke: { color: 0x1a0d05, width: 3 } } });
  const bodyText = loc(
    'In the spring after Sangamner the Chhatrapati fell ill at Raigad, and there he died, aged about fifty. Rajaram, ten years old, was installed later that month. Sambhaji came from Panhala, took Raigad in June and became the second Chhatrapati.',
    'संगमनेरनंतरच्या वसंतात छत्रपती रायगडावर आजारी पडले, आणि तिथेच, सुमारे पन्नास वर्षांचे असताना, त्यांचे निधन झाले. दहा वर्षांच्या राजारामांना त्याच महिन्यात गादीवर बसवले गेले. संभाजीराजे पन्हाळ्याहून आले, जूनमध्ये त्यांनी रायगड घेतला आणि ते दुसरे छत्रपती झाले.'
  );
  const body = new Text({ text: bodyText, style: { fontFamily: fontFor(bodyText, FONT_STORY), fontSize: 22, fill: INK.creamBright, wordWrap: true, wordWrapWidth: 880, lineHeight: 31, align: 'center', stroke: { color: 0x1a0d05, width: 3 } } });
  const singsText = loc('The shahir sings:', 'शाहीर गातो:');
  const sings = new Text({ text: singsText, style: { fontFamily: fontFor(singsText, FONT_BODY), fontSize: 17, fontStyle: fontFor(singsText, FONT_BODY) === FONT_BODY ? 'italic' : 'normal', fill: INK.goldPale, stroke: { color: 0x1a0d05, width: 3 } } });
  const songText = loc(RAIGAD_SONG.en.join('\n'), RAIGAD_SONG.mr.join('\n'));
  const song = new Text({ text: songText, style: { fontFamily: fontFor(songText, FONT_STORY), fontSize: 24, fontStyle: fontFor(songText, FONT_STORY) === FONT_STORY ? 'italic' : 'normal', fill: INK.gold, lineHeight: 34, align: 'center', stroke: { color: 0x1a0d05, width: 4 } } });
  const noteText = loc(
    'Most references give 3 April for his death; some give 5 April.',
    'बहुतेक संदर्भ निधनाची तारीख ३ एप्रिल देतात; काही ५ एप्रिल.'
  );
  const note = new Text({ text: noteText, style: { fontFamily: fontFor(noteText, FONT_BODY), fontSize: 16, fontStyle: fontFor(noteText, FONT_BODY) === FONT_BODY ? 'italic' : 'normal', fill: INK.cream, wordWrap: true, wordWrapWidth: 820, align: 'center', stroke: { color: 0x1a0d05, width: 3 } } });
  [head, date, body, sings, song, note].forEach(t => { t.anchor.set(0.5, 0); t.eventMode = 'none'; });
  s.addChild(head, date, body, sings, song, note);

  const go = makeButton(loc('Continue', 'पुढे'), () => {
    audio.play('click');
    gsap.to(s, { alpha: 0, duration: 0.4, onComplete: onDone });
  }, { primary: true, w: 300 });
  s.addChild(go);

  function layout(): void {
    const W = view.w, H = view.h, ph = view.phone;
    dim.clear().rect(0, 0, W, H).fill({ color: 0x0a0604, alpha: 0.38 });
    head.position.set(W / 2, ph ? 16 : 40);
    date.position.set(W / 2, head.y + head.height + 2);
    body.style.wordWrapWidth = Math.min(880, W - 60);
    body.style.fontSize = ph ? 18 : 22;
    body.style.lineHeight = ph ? 25 : 31;
    body.position.set(W / 2, date.y + date.height + (ph ? 12 : 24));
    sings.position.set(W / 2, body.y + body.height + (ph ? 12 : 22));
    song.style.fontSize = ph ? 19 : 24;
    song.style.lineHeight = ph ? 26 : 34;
    song.position.set(W / 2, sings.y + sings.height + 6);
    note.style.wordWrapWidth = Math.min(820, W - 80);
    note.position.set(W / 2, song.y + song.height + (ph ? 10 : 18));
    go.position.set(W / 2, Math.min(H - 36, note.y + note.height + 40));
  }
  layout();
  s.relayout = layout;

  let destroyed = false;
  s.enter = () => {
    void loadBattlefield('raigad').then(t => { if (!destroyed) stage.setBackdrop(t, 0.6); });
    gsap.from([head, date], { alpha: 0, y: '+=14', duration: 1.0, stagger: 0.2 });
    gsap.from(body, { alpha: 0, duration: 1.2, delay: 0.9 });
    gsap.from([sings, song], { alpha: 0, duration: 1.4, delay: 2.2, stagger: 0.5 });
    gsap.from([note, go], { alpha: 0, duration: 0.8, delay: 3.6 });
  };
  s.leave = () => {
    destroyed = true;
    gsap.killTweensOf([head, date, body, sings, song, note, go, s]);
  };
  return s;
}
