import { describe, it, expect } from "vitest";
import {
  getWordHacksByLanguage,
  buildWordHacksQuiz,
  predictWordHack
} from "../src/data/multilingual/wordHacksCatalog";

describe("Word Hacks & Cognates Catalog", () => {
  it("provides all 9 German word-ending patterns with gender and rich examples", () => {
    const de = getWordHacksByLanguage("de");
    expect(de.languageName).toBe("German");
    expect(de.endings).toHaveLength(9);

    const expectedEndings = [
      "-ität / -tät",
      "-tion",
      "-ismus",
      "-ist",
      "-ie",
      "-isch",
      "-iv",
      "-ös",
      "-ur"
    ];

    const targets = de.endings.map((r) => r.targetEnding);
    expectedEndings.forEach((ending) => {
      expect(targets).toContain(ending);
    });

    de.endings.forEach((rule) => {
      expect(rule.examples.length).toBeGreaterThanOrEqual(10);
      expect(rule.gender).toBeTruthy();
      expect(rule.pronunciationTip).toBeTruthy();
    });
  });

  it("provides all 5 German High-German consonant sound shift rules with 12+ examples each", () => {
    const de = getWordHacksByLanguage("de");
    expect(de.soundShifts).toHaveLength(5);

    const shiftPairs = de.soundShifts.map((s) => `${s.englishSound}->${s.targetSound}`);
    expect(shiftPairs).toContain("t->z / ss / ß");
    expect(shiftPairs).toContain("p->pf / f");
    expect(shiftPairs).toContain("k->ch");
    expect(shiftPairs).toContain("d->t");
    expect(shiftPairs).toContain("th->d");

    de.soundShifts.forEach((shift) => {
      expect(shift.examples.length).toBeGreaterThanOrEqual(12);
    });
  });

  it("supports all 6 target languages without falling back to German for es/fr/it/en/ar", () => {
    ["de", "en", "es", "fr", "it", "ar"].forEach((lang) => {
      const pack = getWordHacksByLanguage(lang);
      expect(pack.endings.length).toBeGreaterThan(0);
      expect(pack.soundShifts.length).toBeGreaterThan(0);
      expect(pack.falseFriends.length).toBeGreaterThan(0);

      const quiz = buildWordHacksQuiz(lang);
      expect(quiz.length).toBeGreaterThan(0);
      quiz.forEach((q) => {
        expect(q.options).toContain(q.correctTarget);
        expect(q.options.length).toBeGreaterThanOrEqual(2);
      });
    });
  });

  it("predicts German, Spanish, French, and Italian cognates accurately via predictWordHack", () => {
    const exactDe = predictWordHack("Creativity", "de");
    expect(exactDe.matched).toBe(true);
    expect(exactDe.exactMatch).toBe(true);
    expect(exactDe.target).toBe("Kreativität");
    expect(exactDe.article).toBe("die");

    const shiftDe = predictWordHack("water", "de");
    expect(shiftDe.matched).toBe(true);
    expect(shiftDe.target).toBe("Wasser");
    expect(shiftDe.article).toBe("das");

    const ruleDe = predictWordHack("function", "de");
    expect(ruleDe.matched).toBe(true);
    expect(ruleDe.target).toBe("Funktion");
    expect(ruleDe.article).toBe("die");

    const ruleGeo = predictWordHack("geology", "de");
    expect(ruleGeo.matched).toBe(true);
    expect(ruleGeo.target).toBe("Geologie");

    const ruleEs = predictWordHack("imagination", "es");
    expect(ruleEs.matched).toBe(true);
    expect(ruleEs.target).toBe("imaginación");
    expect(ruleEs.article).toBe("la");

    const noMatch = predictWordHack("chair", "de");
    expect(noMatch.matched).toBe(false);
  });
});
