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

/**
 * Search-result descriptions (<meta name="description">) from the SEO
 * title/meta spreadsheet, keyed by page path. Only the snippet Google shows
 * changes; on-page text (e.g. spec-library card notes) is untouched.
 */
export const SEO_DESCRIPTIONS: Record<string, string> = {
  "/":
    "Structural & industrial fasteners — anchor bolts, stud bolts, structural bolts, and CNC machined components. Stocked and shipped nationwide.",
  "/blog/the-comprehensive-guide-to-astm-a193-understanding-each-grade":
    "ASTM A193 covers alloy and stainless bolting for high-temp, high-pressure service. B7, B8, B8M, and B16 — specs, strength properties, and when to use each grade.",
  "/spec-library/thread-fit-classes":
    "Thread fit classes determine clearance between mating threads. 2A/2B is the standard for 95% of inch fasteners. 3A/3B for aerospace. 1A/1B for dirty or plated conditions.",
  "/spec-library/astm-f1554":
    "ASTM F1554 covers cast-in-place anchor bolts in Grade 36, 55, and 105 ksi — straight, J, L, headed. The AISC-referenced spec for structural concrete connections.",
  "/blog/astm-a193-b7-vs-a193-b16":
    "A193 B7 is chromoly alloy steel rated to about 750°F. B16 adds vanadium for sustained service up to 1100°F. Here's how to choose between them and what the specs actually require.",
  "/spec-library/xylan-fluoropolymer-coatings":
    "Xylan PTFE coating for fasteners — color-coded by torque factor, anti-galling, and offshore corrosion resistance. Specified for subsea, chemical, and high-temp applications.",
  "/blog/astm-a194-grade-2h-vs-astm-a563-grade-dh-nuts":
    "2H and DH are both heavy-hex nuts for structural bolting — but they're not interchangeable. Here's when each applies, how they're tested, and what the specs say.",
  "/bolt-weight-calculator":
    "Estimate bolt weight by type, size, material, and quantity. Hex, heavy hex, socket head, threaded rod, nuts, and washers — imperial and metric. Free online calculator.",
  "/spec-library/astm-a194":
    "ASTM A194 heavy-hex nuts for pressure flanges and high-temperature bolted joints. Grade 2H pairs with B7; 7M with L7M; 8M with B8M. Carbon, alloy, and stainless grades.",
  "/spec-library/astm-f436":
    "ASTM F436 hardened washers are required under every A325/A490 (F3125) bolt head and nut. Type 1 is plain steel; Type 3 is weathering-steel compatible. Required by AISC and RCSC.",
  "/spec-library/astm-f593":
    "ASTM F593 stainless bolts by alloy group (304, 316, etc.) and condition (A, CW, SH). Pairs with F594 for nuts. Available from stock, ready to ship.",
  "/spec-library/astm-a449":
    "ASTM A449 is the Grade 5 equivalent for large-diameter bolts above 1-1/2\" — where J429 Grade 5 stops. Type 1 plain, Type 3 atmospheric-corrosion-resistant.",
  "/spec-library/astm-f3125":
    "F3125 consolidates A325, A490, F1852, and F2280 into one standard. If a drawing calls A325 or A490, you're ordering F3125. Grades A325 and A490 available.",
  "/blog/deep-dive-astm-a194-2h-nuts":
    "A194 Grade 2H is the standard heavy-hex nut for A193 B7 studs in pressure flanges and bolted joints. Carbon steel, hot-dip galvanized or plain. Stocked in Benicia.",
  "/spec-library/astm-a307":
    "ASTM A307 is 60 ksi carbon steel — Grade A for general mechanical use, Grade B for pressure flanges up to 500°F. The entry-level structural fastener standard.",
  "/blog/astm-a490-heavy-hex-bolts-specs-uses":
    "A490 is the 150 ksi structural bolt — stronger than A325, with stricter coating rules. No galvanizing allowed. Here's what F3125 Grade A490 actually requires.",
  "/anchor-bolts":
    "Anchor bolts from stock and custom. J-bolt, L-bolt, swedge, bent, headed, and straight configurations. ASTM F1554 Grade 36, 55, and 105. Ships in 24 hours.",
  "/stud-bolts-threaded-rod":
    "Full thread and double-end stud bolts in A193 B7, B8, B8M, B16, and 304/316 stainless. Cut to length. Ships same day.",
  "/structural-fasteners":
    "A325/A490 structural bolts, heavy-hex nuts, and F436 hardened washers. F3125 compliant. Includes Grade 36 anchor bolts. Full assemblies in stock, ships nationwide.",
  "/hollo-bolt":
    "Lindapter Hollo-Bolt for hollow sections. No blind-side access required. Sizes M8–M24, grades 8.8 and 10.9. Ships worldwide.",
  "/cnc-machining":
    "Custom CNC machining — ±0.0005″ tolerances, 5-axis turning and milling, full in-house inspection. Upload your drawing for a 24-hour quote.",
  "/spec-library/astm-a193":
    "ASTM A193 covers alloy and stainless bolting for high-temperature and high-pressure service. B7, B8, B8M, B16, and more. The standard for pressure flanges and valve bonnets.",
  "/spec-library/astm-f959":
    "ASTM F959 DTI washers have protrusions that crush at target bolt tension — giving installers and inspectors a visual confirmation of proper preload. Required on some bridge specs.",
  "/spec-library/astm-a320":
    "ASTM A320 covers Charpy impact-tested bolting for low-temperature service down to −150°F. L7 pairs with grade 4 or 7 nuts; L7M is NACE MR0175 compliant for sour-service environments.",
  "/spec-library/sae-j429":
    "SAE J429 covers Grade 2, 5, and 8 hex bolts — the most common inch-series fastener grades. Grade 5 is medium-carbon quenched; Grade 8 is alloy steel at 150 ksi.",
  "/stainless-steel-fasteners":
    "Stainless steel bolts, nuts, studs, and washers — 304, 316, duplex 2205/2507, 17-4 PH. A193 B8/B8M, F593, F594. Passivated or electropolished. Full MTRs from stock.",
  "/silicon-bronze":
    "Silicon Bronze C651 fasteners for marine, electrical, and architectural use. Saltwater corrosion resistance, excellent conductivity, plain or tinned. Ships nationwide.",
  "/industries/power-generation":
    "A193 B7, B16, and B8 stud bolts for turbines, flanges, and boiler connections. Charpy-tested grades, full MTRs, and same-day shipping available.",
  "/industries/power-transmission":
    "ASTM A394 galvanized tower bolts for power transmission and utility structures. High-strength, weather-resistant, with full MTRs and nationwide shipping.",
};
