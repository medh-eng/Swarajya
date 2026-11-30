/* ============================================================
   DESIGN 3.7 — the treaty of Purandar: "23 forts go dark in a short,
   quiet scene". Shown after chapter 11 whatever the battle's result
   (Scenario.afterword = 'treaty'). Every fact on this screen comes from
   CHRONOLOGY C-1665-TREATY (Sarkar ch. V §17-18 and W-TREATY): the date,
   23 forts given up, 12 kept, Sambhaji's command, the promise to serve and
   to visit the emperor. Only the forts the chronology names are named;
   the rest stand unnamed. No money figure (CONTESTED #19).
   Drawn in code: a row of small hill-forts, all lit at first; then the 23
   dim one by one while the count falls from 35 to 12.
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

/** C-1665-TREATY: the forts the chronology names among the 23 given up, and among the 12 kept */
export const TREATY_GIVEN_NAMED = ['Purandar', 'Rudramal', 'Kondhana', 'Karnala', 'Lohagad', 'Tung', 'Tikona', 'Rohida', 'Mahuli'];
export const TREATY_KEPT_NAMED = ['Rajgad'];
export const TREATY_GIVEN = 23;
export const TREATY_KEPT = 12;

const GIVEN_MR: Record<string, string> = {
  Purandar: 'पुरंदर', Rudramal: 'रुद्रमाळ', Kondhana: 'कोंढाणा', Karnala: 'कर्नाळा', Lohagad: 'लोहगड',
  Tung: 'तुंग', Tikona: 'तिकोना', Rohida: 'रोहिडा', Mahuli: 'माहुली', Rajgad: 'राजगड'
};

/** a small hill-fort glyph drawn at the origin: a hill, a wall, two towers, a flag */
function fortGlyph(lit: boolean): Graphics {
  const g = new Graphics();
  const hill = lit ? 0x6b4a2a : 0x2a2420, wall = lit ? 0xd9b46a : 0x4a423a, flag = lit ? 0xe8892b : 0x3a332c;
  g.moveTo(-26, 18).bezierCurveTo(-16, -2, 16, -2, 26, 18).closePath().fill(hill);
  g.rect(-14, -6, 28, 10).fill(wall);
  g.rect(-17, -11, 7, 15).fill(wall);
  g.rect(10, -11, 7, 15).fill(wall);
  g.rect(-1, -22, 2, 16).fill(wall);
  g.moveTo(1, -22).lineTo(11, -18).lineTo(1, -14).closePath().fill(flag);
  return g;
}

export function treatyScene(stage: Stage, onDone: () => void): Scene {
  const s: Scene = new Container();
  const dim = new Graphics();
  s.addChild(dim);

  const headText = loc('THE TREATY OF PURANDAR', 'पुरंदरचा तह');
  const head = new Text({ text: headText, style: { fontFamily: fontFor(headText, FONT_TITLE), fontSize: 44, fontWeight: '700', letterSpacing: fontFor(headText, FONT_TITLE) === FONT_TITLE ? 8 : 0, fill: INK.goldPale, stroke: { color: 0x1a0d05, width: 5 } } });
  const dateText = loc('11 June 1665', '११ जून १६६५');
  const date = new Text({ text: dateText, style: { fontFamily: fontFor(dateText, FONT_STORY), fontSize: 26, fontStyle: 'italic', fill: INK.gold } });
  const bodyText = loc(
    'The Raje went down to Jai Singh\'s tent at the foot of Purandar and came to terms. Twenty-three forts, with the lands round them, passed to the empire. Twelve, Rajgad among them, stayed his. His son Sambhaji was given an imperial command; he himself promised to serve when called on, and to go to the emperor\'s court.',
    'राजे पुरंदरच्या पायथ्याशी जयसिंगाच्या तंबूत उतरले आणि तह झाला. तेवीस किल्ले, भोवतालच्या मुलुखासह, साम्राज्याकडे गेले. राजगडासह बारा किल्ले त्यांच्याकडे राहिले. त्यांचे पुत्र संभाजी यांना बादशाही मनसब मिळाली; त्यांनी स्वतः बोलावणे येईल तेव्हा चाकरी करण्याचे आणि बादशहाच्या दरबारात जाण्याचे वचन दिले.'
  );
  const body = new Text({ text: bodyText, style: { fontFamily: fontFor(bodyText, FONT_STORY), fontSize: 24, fill: INK.creamBright, wordWrap: true, wordWrapWidth: 900, lineHeight: 34, align: 'center' } });
  [head, date, body].forEach(t => { t.anchor.set(0.5, 0); t.eventMode = 'none'; });
  s.addChild(head, date, body);

  // 35 forts: the 23 given up first (named ones first), then the 12 kept
  const row = new Container();
  row.eventMode = 'none';
  s.addChild(row);
  interface Slot { box: Container; lit: Graphics; dark: Graphics; name?: Text; given: boolean }
  const slots: Slot[] = [];
  const nameOf = (n: string) => loc(n, GIVEN_MR[n] ?? n);
  for (let i = 0; i < TREATY_GIVEN + TREATY_KEPT; i++) {
    const given = i < TREATY_GIVEN;
    const named = given ? TREATY_GIVEN_NAMED[i] : TREATY_KEPT_NAMED[i - TREATY_GIVEN];
    const box = new Container();
    const lit = fortGlyph(true), dark = fortGlyph(false);
    dark.alpha = 0;
    box.addChild(lit, dark);
    let name: Text | undefined;
    if (named) {
      const nt = nameOf(named);
      name = new Text({ text: nt, style: { fontFamily: fontFor(nt, FONT_BODY), fontSize: 15, fill: INK.cream } });
      name.anchor.set(0.5, 0); name.position.set(0, 22);
      box.addChild(name);
    }
    row.addChild(box);
    slots.push({ box, lit, dark, name, given });
  }

  const count = new Text({ text: '', style: { fontFamily: FONT_TITLE, fontSize: 30, fontWeight: '700', fill: INK.goldPale, stroke: { color: 0x1a0d05, width: 4 } } });
  count.anchor.set(0.5, 0); count.eventMode = 'none';
  s.addChild(count);
  const setCount = (n: number) => { count.text = loc(`FORTS HELD: ${n}`, `ताब्यातील किल्ले: ${n}`); };
  setCount(TREATY_GIVEN + TREATY_KEPT);

  const noteText = loc(
    'Sources give the Raje\'s forts before the treaty as thirty-five or thirty-six. Read the History note for the terms and what each side reported.',
    'तहापूर्वी राजांच्या किल्ल्यांची संख्या साधने पस्तीस किंवा छत्तीस सांगतात. अटी आणि दोन्ही बाजूंच्या नोंदींसाठी इतिहासाची टीप वाचा.'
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
    dim.clear().rect(0, 0, W, H).fill({ color: 0x0a0604, alpha: 0.55 });
    head.position.set(W / 2, ph ? 34 : 60);
    date.position.set(W / 2, head.y + head.height + 6);
    body.style.wordWrapWidth = Math.min(900, W - 80);
    body.position.set(W / 2, date.y + date.height + 18);
    // two rows: the 23 given up above, the 12 kept below
    const top = body.y + body.height + (ph ? 40 : 56);
    const step = Math.min(64, (W - 60) / 12);
    slots.forEach((sl, i) => {
      const r = i < 12 ? 0 : i < TREATY_GIVEN ? 1 : 2;
      const inRow = r === 0 ? i : r === 1 ? i - 12 : i - TREATY_GIVEN;
      const n = r === 1 ? TREATY_GIVEN - 12 : 12;
      sl.box.position.set(W / 2 + (inRow - (n - 1) / 2) * step, top + r * (ph ? 64 : 78) + (r === 2 ? 16 : 0));
      sl.box.scale.set(step / 64);
    });
    count.position.set(W / 2, top + 3 * (ph ? 64 : 78) + 4);
    note.style.wordWrapWidth = Math.min(820, W - 80);
    note.position.set(W / 2, count.y + count.height + 10);
    go.position.set(W / 2, Math.min(H - 50, note.y + note.height + 50));
  }
  layout();
  s.relayout = layout;

  let destroyed = false;
  s.enter = () => {
    void loadBattlefield('purandar').then(t => { if (!destroyed) stage.setBackdrop(t, 0.7); });
    gsap.from([head, date, body], { alpha: 0, y: '+=14', duration: 0.9, stagger: 0.15 });
    // the quiet part: one fort at a time goes dark
    const given = slots.filter(sl => sl.given);
    let held = TREATY_GIVEN + TREATY_KEPT;
    given.forEach((sl, i) => {
      gsap.to(sl.dark, { alpha: 1, duration: 0.5, delay: 1.8 + i * 0.22 });
      gsap.to(sl.lit, {
        alpha: 0, duration: 0.5, delay: 1.8 + i * 0.22,
        onStart: () => { if (!destroyed) setCount(--held); }
      });
      if (sl.name) gsap.to(sl.name, { alpha: 0.45, duration: 0.5, delay: 1.8 + i * 0.22 });
    });
  };
  s.leave = () => {
    destroyed = true;
    slots.forEach(sl => gsap.killTweensOf([sl.dark, sl.lit, sl.name].filter(Boolean)));
    gsap.killTweensOf([head, date, body, s]);
  };
  return s;
}
