/**
 * Search-result titles (the <title> tag) chosen for SEO, keyed by page path.
 *
 * These are used exactly as written: the " · California Fastener" suffix from
 * the root layout's title template is NOT added, so each stays within the
 * ~60 characters Google shows before truncating. They only change the
 * browser-tab / search-result title, never the heading shown on the page.
 *
 * Pages that set their own metadata (home, anchor bolts, stud bolts,
 * Hollo-Bolt) use `title: { absolute: ... }` directly instead.
 */
export const SEO_TITLES: Record<string, string> = {
  // Spec library
  "/spec-library/thread-fit-classes": "Thread Fit Classes: 1A/1B, 2A/2B, 3A/3B Explained",
  "/spec-library/astm-f1554": "ASTM F1554 — Grade 36, 55 & 105 Anchor Bolts",
  "/spec-library/astm-a194": "ASTM A194 — Nuts for High-Pressure & High-Temp Service",
  "/spec-library/astm-f593": "ASTM F593 — Stainless Bolts, Hex Cap Screws & Studs",
  "/spec-library/astm-a449": "ASTM A449 — Heat-Treated Steel Bolts Above 1½\" Diameter",
  "/spec-library/astm-f3125": "ASTM F3125 — A325 & A490 Structural Bolt Standard",
  "/spec-library/astm-a307": "ASTM A307 — 60 ksi Carbon Steel Bolts, Grade A & B",
  "/spec-library/astm-a193": "ASTM A193 — High-Temp & High-Pressure Bolting Spec",
  "/spec-library/astm-f959": "ASTM F959 — Direct Tension Indicators (DTI Washers)",
  "/spec-library/astm-a320": "ASTM A320 — Low-Temperature Alloy & Stainless Bolting",
  "/spec-library/sae-j429": "SAE J429 — Grade 5 & Grade 8 Bolt Specifications",

  // Blog posts (override the title stored in Sanity)
  "/blog/the-comprehensive-guide-to-astm-a193-understanding-each-grade":
    "ASTM A193 Grade Guide: B7, B8, B8M, B16 Explained",
  "/blog/astm-a193-b7-vs-a193-b16": "A193 B7 vs B16 — Specs, Strength & When to Use Each",
  "/blog/astm-a194-grade-2h-vs-astm-a563-grade-dh-nuts":
    "A194 Grade 2H vs A563 DH Nuts — Which to Specify?",
  "/blog/deep-dive-astm-a194-2h-nuts": "ASTM A194 Grade 2H Nuts — Specs, Grades & Pairing Guide",
  "/blog/astm-a490-heavy-hex-bolts-specs-uses": "ASTM A490 Heavy-Hex Structural Bolts — Specs & Uses",
};
