/* ============================================================
   Chapter 18 — Rajyabhishek: an interlude, no battle (DESIGN §5, 3.7).
   Shown after the Nesari memorial (Umrani's afterwords), on the way to
   chapter 19. Every fact on this screen comes from CHRONOLOGY
   C-1674-CORONATION (the date, Raigad, Gaga Bhatt of Varanasi, the titles
   Chhatrapati and Shakakarta, the council of eight, the new coins and
   era), C-X-ASHTAPRADHAN (the council's eight offices) and C-1674-NESARI
   (Hambirrao Mohite the new senapati); the closing line from
   C-1674-JIJABAI (Jijabai died at Pachad less than two weeks later).
   The rites are told, not shown (batch 16 rule): the screen shows the
   throne hall, the Chhatrapati, the council and the senapati. Why the
   coronation came when it did, and Gaga Bhatt's genealogy, are
   CONTESTED #12: never on this screen.
   ============================================================ */
import { Container, Graphics, Sprite, Text } from 'pixi.js';
import gsap from 'gsap';
import { FONT_BODY, FONT_STORY, FONT_TITLE, INK, fontFor } from '../theme';
import { view } from '../view';
import { makeButton } from '../ui/button';
import { audio } from '../audio';
import { cardFace, FACE_H, FACE_W } from '../cards/paint';
import { loadArt, loadBattlefield, orTimeout } from '../../assets/manifest';
import { pick as loc } from '../../i18n';
import type { Scene, Stage } from '../stage';

/** the three paintings on the screen, left to right (the Chhatrapati in the middle, larger) */
export const RAJYABHISHEK_CARDS = ['sw_hambirrao', 'sw_chhatrapati', 'sw_ashta_pradhan'] as const;

export function rajyabhishekScene(stage: Stage, onDone: () => void): Scene {
  const s: Scene = new Container();
  const dim = new Graphics();
  s.addChild(dim);

  const headText = loc('RAJYABHISHEK', 'राज्याभिषेक');
  const head = new Text({ text: headText, style: { fontFamily: fontFor(headText, FONT_TITLE), fontSize: 46, fontWeight: '700', letterSpacing: fontFor(headText, FONT_TITLE) === FONT_TITLE ? 10 : 0, fill: INK.goldPale, stroke: { color: 0x1a0d05, width: 5 } } });
  const dateText = loc('Raigad · 6 June 1674', 'रायगड · ६ जून १६७४');
  const date = new Text({ text: dateText, style: { fontFamily: fontFor(dateText, FONT_STORY), fontSize: 26, fontStyle: 'italic', fill: INK.gold } });
  const bodyText = loc(
    'At Raigad the Raje is crowned by Gaga Bhatt of Varanasi and takes the titles Chhatrapati and Shakakarta. The council of eight ministers, the Ashta Pradhan, is set in order, each over a department of the state. New coins are struck, the copper shivrai and the gold hon, and a new era begins. Hambirrao Mohite, senapati since Nesari, leads the army.',
    'रायगडावर वाराणसीचे गागाभट्ट राजांना अभिषेक करतात, आणि राजे छत्रपती आणि शककर्ते ही बिरुदे धारण करतात. अष्टप्रधान मंडळ, आठ मंत्र्यांची परिषद, व्यवस्थित केले जाते: प्रत्येक जण राज्याच्या एका खात्यावर. नवी नाणी पाडली जातात, तांब्याची शिवराई आणि सोन्याचा होन, आणि नवा शक सुरू होतो. नेसरीपासून सेनापती असलेले हंबीरराव मोहिते फौजेचे नेतृत्व करतात.'
  );
  const body = new Text({ text: bodyText, style: { fontFamily: fontFor(bodyText, FONT_STORY), fontSize: 22, fill: INK.creamBright, wordWrap: true, wordWrapWidth: 900, lineHeight: 31, align: 'center', stroke: { color: 0x1a0d05, width: 3 } } });
  const noteText = loc(
    'Less than two weeks later, Jijabai died at Pachad, at the foot of Raigad.',
    'दोन आठवडे उलटण्याआधीच रायगडाच्या पायथ्याशी पाचाड येथे जिजाबाईंचे निधन झाले.'
  );
  const note = new Text({ text: noteText, style: { fontFamily: fontFor(noteText, FONT_BODY), fontSize: 18, fontStyle: fontFor(noteText, FONT_BODY) === FONT_BODY ? 'italic' : 'normal', fill: INK.goldPale, wordWrap: true, wordWrapWidth: 820, align: 'center', stroke: { color: 0x1a0d05, width: 3 } } });
  const joinText = loc('The Chhatrapati and the Council of Eight join your deck.', 'छत्रपती आणि अष्टप्रधान तुमच्या पत्त्यांत सामील होतात.');
  const join = new Text({ text: joinText, style: { fontFamily: fontFor(joinText, FONT_BODY), fontSize: 16, fill: INK.cream, stroke: { color: 0x1a0d05, width: 3 } } });
  [head, date, body, note, join].forEach(t => { t.anchor.set(0.5, 0); t.eventMode = 'none'; });

  const row = new Container();
  row.eventMode = 'none';
  const faces: Sprite[] = [];
  s.addChild(row, head, date, body, note, join);

  const go = makeButton(loc('Continue', 'पुढे'), () => {
    audio.play('click');
    gsap.to(s, { alpha: 0, duration: 0.4, onComplete: onDone });
  }, { primary: true, w: 300 });
  s.addChild(go);

  function layout(): void {
    const W = view.w, H = view.h, ph = view.phone;
    dim.clear().rect(0, 0, W, H).fill({ color: 0x0a0604, alpha: 0.42 });
    head.position.set(W / 2, ph ? 18 : 34);
    date.position.set(W / 2, head.y + head.height + 2);
    // the paintings: sized so the whole screen fits at phone height
    const faceH = Math.max(140, Math.min(ph ? 180 : 300, H * 0.34));
    const k = faceH / FACE_H;
    // the middle card is drawn 1.15× larger: keep its top clear of the date line
    const rowY = date.y + date.height + 16 + faceH * 1.15 / 2;
    const gap = FACE_W * k * 1.05;
    faces.forEach((f, i) => {
      const big = i === 1 ? 1.15 : 0.92;
      f.scale.set(k * big);
      f.position.set(W / 2 + (i - 1) * (gap + 18), rowY);
    });
    body.style.wordWrapWidth = Math.min(900, W - 60);
    body.style.fontSize = ph ? 18 : 22;
    body.style.lineHeight = ph ? 25 : 31;
    body.position.set(W / 2, rowY + faceH * 1.15 / 2 + 14);
    note.style.wordWrapWidth = Math.min(820, W - 80);
    note.position.set(W / 2, body.y + body.height + 10);
    join.position.set(W / 2, note.y + note.height + 8);
    go.position.set(W / 2, Math.min(H - 40, join.y + join.height + 38));
  }
  layout();
  s.relayout = layout;

  let destroyed = false;
  s.enter = () => {
    void loadBattlefield('raigad_darbar').then(t => { if (!destroyed) stage.setBackdrop(t, 0.55); });
    gsap.from([head, date], { alpha: 0, y: '+=14', duration: 0.9, stagger: 0.15 });
    void orTimeout(loadArt([...RAJYABHISHEK_CARDS]), 4000).then(() => {
      if (destroyed) return;
      RAJYABHISHEK_CARDS.forEach(id => { const f = new Sprite(cardFace(id)); f.anchor.set(0.5); f.alpha = 0; faces.push(f); });
      // the Chhatrapati drawn last, so he sits in front of the two beside him
      row.addChild(faces[0], faces[2], faces[1]);
      layout();
      faces.forEach((f, i) => gsap.to(f, { alpha: 1, duration: 0.8, delay: i === 1 ? 0.9 : 0.3 }));
    });
    gsap.from([body, note, join], { alpha: 0, duration: 1.2, delay: 1.4, stagger: 0.4 });
  };
  s.leave = () => {
    destroyed = true;
    gsap.killTweensOf([head, date, body, note, join, s, ...faces]);
  };
  return s;
}
