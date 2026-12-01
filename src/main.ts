/* YUDDH: Swarajya — entry point.
   Phase 1 step 5: the title now leads somewhere — a coached tutorial,
   the Swarajya campaign, and the battle screen, chained by each
   scenario's `nextId` (ch00_maval → ch01_torna → ch04_pratapgad).
   The YUDDH campaigns in src/campaign/ stay as scaffolding (D-17):
   this entry point never shows them; only the Swarajya campaign
   (src/campaign/campaign.ts, SWARAJYA_CAMPAIGN) is reachable. */
// fonts ship with the game (offline, Android) — no Google Fonts request
import '@fontsource/alegreya/500.css';
import '@fontsource/alegreya/500-italic.css';
import '@fontsource/alegreya/700.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/500-italic.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/700.css';
import '@fontsource/tiro-devanagari-hindi/400.css';
import '@fontsource/cinzel/600.css';
import '@fontsource/cinzel/700.css';
import '@fontsource/alegreya-sans/500.css';
import '@fontsource/alegreya-sans/500-italic.css';
import '@fontsource/alegreya-sans/700.css';
import '@fontsource/alegreya-sans/800.css';
import { Stage } from './game/stage';
import { swarajyaTitleScene } from './game/scenes/swarajyaTitle';
import { campaignScene } from './game/scenes/campaign';
import { battleScene, preloadBattle } from './game/scenes/battle';
import { bhetScene } from './game/scenes/bhet';
import { treatyScene } from './game/scenes/treaty';
import { nesariScene } from './game/scenes/nesari';
import { rajyabhishekScene } from './game/scenes/rajyabhishek';
import { raigadScene } from './game/scenes/raigad';
import { SWARAJYA, localizeCampaign, scenarioById } from './campaign/campaign';
import { MAVAL_TUTORIAL } from './campaign/mavalTutorial';
import { localizeScenario, type Afterword, type Scenario } from './campaign/scenario';
import type { BhetOutcome } from './engine/bhet';
import { FONT_DEVA, FONT_SERIF, FONT_TITLE } from './game/theme';

async function boot(): Promise<void> {
  // Pixi draws text onto canvas, so the web fonts must be ready first.
  try {
    await Promise.race([
      Promise.all([
        document.fonts.load(`700 40px ${FONT_TITLE}`),
        document.fonts.load(`italic 600 40px ${FONT_SERIF}`),
        document.fonts.load(`italic 500 40px ${FONT_SERIF}`),
        document.fonts.load(`40px ${FONT_DEVA}`, 'स्वराज्य')
      ]),
      new Promise(r => setTimeout(r, 2500))
    ]);
  } catch { /* fall back to system serif */ }

  const stage = new Stage();
  await stage.init();
  document.getElementById('boot')?.remove();

  const showTitle = (): void => stage.show(swarajyaTitleScene(stage, { tutorial: () => void enterBattle(MAVAL_TUTORIAL), campaign: showCampaign }));
  // the Swarajya campaign only: pass a single-campaign pool so "More empires" (the YUDDH
  // scaffolding campaigns) never shows up here (D-17).
  const showCampaign = (): void => {
    const sw = localizeCampaign(SWARAJYA); // Phase 1 step 8: Marathi titles/places on the map, when active
    stage.show(campaignScene(stage, sc => void enterBattle(sc), showTitle, sw, [sw]));
  };
  /** DESIGN 3.5: a scenario with a Bhet plays it first; its outcome then feeds the battle's preset. */
  async function enterBattle(scIn: Scenario, bhetOutcome?: BhetOutcome): Promise<void> {
    // Phase 1 step 8: swap in the chapter's Marathi text when that's the active language
    // (src/i18n.ts). `sc.game` and ids are untouched — only the words shown on screen change.
    const sc = localizeScenario(scIn);
    if (sc.bhet && !bhetOutcome) {
      stage.show(bhetScene(stage, sc, outcome => void enterBattle(sc, outcome), showCampaign));
      return;
    }
    await preloadBattle(sc);
    const goNext = (): void => {
      const n = sc.nextId && scenarioById(sc.nextId);
      if (n) void enterBattle(n); else showCampaign();
    };
    // DESIGN 3.7: a chapter with an afterword (the treaty of Purandar) shows it on the way on, won or lost
    // a list of afterwords plays in order (Umrani: Nesari, then the coronation interlude, chapter 18)
    const scenes = { treaty: treatyScene, nesari: nesariScene, rajyabhishek: rajyabhishekScene, raigad: raigadScene };
    const words = sc.afterword ? ([] as Afterword[]).concat(sc.afterword) : [];
    const onward = words.reduceRight<() => void>((then, w) => (): void => stage.show(scenes[w](stage, then)), goNext);
    stage.show(battleScene(stage, showCampaign, sc, sc.nextId || sc.afterword ? onward : undefined, undefined, bhetOutcome));
  }

  showTitle();
}

void boot();
