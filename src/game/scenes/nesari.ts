/* ============================================================
   Chapter 17, part 2 — Nesari: a short memorial scene, not a battle
   (DESIGN §5; Scenario.afterword = 'nesari'). Shown after Umrani whatever
   its result. Every fact on this screen comes from CHRONOLOGY
   C-1674-NESARI (W-SARKAR-NESARI, W-PRATAPRAO, W-NESARI): the date, Bahlol
   Khan's return, Prataprao Gujar charging his army in a narrow pass with
   six horsemen, all seven killed, the letter from Raigad, Hambirrao Mohite
   as the next senapati. Nothing of the deaths is shown (D-07). The names of
   the six and why he charged are TRADITION: not on this screen; the History
   note labels them. Drawn over the empty `nesari` battlefield: seven small
   saffron pennants, lit one by one, then the text.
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

/** C-1674-NESARI: Prataprao Gujar and six horsemen */
export const NESARI_SEVEN = 7;

/** a plain saffron pennant on a lance, drawn at its foot */
function pennant(): Graphics {
  const g = new Graphics();
  g.rect(-1.5, -70, 3, 70).fill(0xd9b46a);
  g.moveTo(1.5, -70).lineTo(30, -62).lineTo(1.5, -52).closePath().fill(0xe8892b);
  return g;
}

export function nesariScene(stage: Stage, onDone: () => void): Scene {
  const s: Scene = new Container();
  const dim = new Graphics();
  s.addChild(dim);

  const headText = loc('NESARI', 'नेसरी');
  const head = new Text({ text: headText, style: { fontFamily: fontFor(headText, FONT_TITLE), fontSize: 46, fontWeight: '700', letterSpacing: fontFor(headText, FONT_TITLE) === FONT_TITLE ? 10 : 0, fill: INK.goldPale, stroke: { color: 0x1a0d05, width: 5 } } });
  const dateText = loc('24 February 1674', '२४ फेब्रुवारी १६७४');
  const date = new Text({ text: dateText, style: { fontFamily: fontFor(dateText, FONT_STORY), fontSize: 26, fontStyle: 'italic', fill: INK.gold } });
  const bodyText = loc(
    'Bahlol Khan came back. In a narrow pass at Nesari, Prataprao Gujar, the Sarnaubat, rode at his army with only six horsemen beside him. None of the seven came back. A letter written at Raigad that spring records it. Hambirrao Mohite became senapati in his place.',
    'बहलोलखान परत आला. नेसरीच्या अरुंद खिंडीत सरनौबत प्रतापराव गुजर फक्त सहा स्वारांसह त्याच्या फौजेवर चालून गेले. सातांपैकी कोणीही परतले नाही. त्या वसंतात रायगडावर लिहिलेल्या एका पत्रात याची नोंद आहे. त्यांच्या जागी हंबीरराव मोहिते सेनापती झाले.'
  );
  const body = new Text({ text: bodyText, style: { fontFamily: fontFor(bodyText, FONT_STORY), fontSize: 24, fill: INK.creamBright, wordWrap: true, wordWrapWidth: 880, lineHeight: 34, align: 'center' } });
  [head, date, body].forEach(t => { t.anchor.set(0.5, 0); t.eventMode = 'none'; });

  const row = new Container();
  row.eventMode = 'none';
  const flags: Graphics[] = [];
  for (let i = 0; i < NESARI_SEVEN; i++) { const f = pennant(); f.alpha = 0; flags.push(f); row.addChild(f); }
  s.addChild(row, head, date, body);

  const noteText = loc(
    'Why he charged, and the names of the six, come down to us from tradition. Read the History note.',
    'ते का चालून गेले, आणि त्या सहांची नावे, परंपरेतून आपल्यापर्यंत आली आहेत. इतिहासाची टीप वाचा.'
  );
  const note = new Text({ text: noteText, style: { fontFamily: fontFor(noteText, FONT_BODY), fontSize: 17, fontStyle: fontFor(noteText, FONT_BODY) === FONT_BODY ? 'italic' : 'normal', fill: INK.smoke, wordWrap: true, wordWrapWidth: 820, align: 'center' } });
  note.anchor.set(0.5, 0); note.eventMode = 'none';
  s.addChild(note);

  const go = makeButton(loc('Continue', 'पुढे'), () => {
    audio.play('click');
    gsap.to(s, { alpha: 0, duration: 0.4, onComplete: onDone });
  }, { primary: true, w: 300 });
  s.addChild(go);

  function layout(): void {
    const W = view.w, H = view.h, ph = view.phone;
    dim.clear().rect(0, 0, W, H).fill({ color: 0x0a0604, alpha: 0.28 });
    head.position.set(W / 2, ph ? 34 : 60);
    date.position.set(W / 2, head.y + head.height + 6);
    const step = Math.min(70, (W - 80) / NESARI_SEVEN);
    const flagY = date.y + date.height + (ph ? 86 : 104);
    flags.forEach((f, i) => { f.position.set(W / 2 + (i - (NESARI_SEVEN - 1) / 2) * step - 8, flagY); f.scale.set(ph ? 0.8 : 1); });
    body.style.wordWrapWidth = Math.min(880, W - 80);
    body.position.set(W / 2, flagY + 24);
    note.style.wordWrapWidth = Math.min(820, W - 80);
    note.position.set(W / 2, body.y + body.height + 18);
    go.position.set(W / 2, Math.min(H - 50, note.y + note.height + 50));
  }
  layout();
  s.relayout = layout;

  let destroyed = false;
  s.enter = () => {
    void loadBattlefield('nesari').then(t => { if (!destroyed) stage.setBackdrop(t, 0.35); });
    gsap.from([head, date], { alpha: 0, y: '+=14', duration: 0.9, stagger: 0.15 });
    flags.forEach((f, i) => gsap.to(f, { alpha: 1, duration: 0.6, delay: 1.2 + i * 0.35 }));
    gsap.from([body, note], { alpha: 0, duration: 1.2, delay: 1.2 + NESARI_SEVEN * 0.35, stagger: 0.4 });
  };
  s.leave = () => {
    destroyed = true;
    gsap.killTweensOf([head, date, body, note, s, ...flags]);
  };
  return s;
}
