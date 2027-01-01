# C4 exact global G39 additive upgrade

## Theorem

For the original eight-site strict complete-pair problem with two positive coaxial metrics, the exact uniform global contrast interval is strengthened to

**39 < g8* < 39.8014705967588398852416461277368721995.**

The upper is the separately independently verified rational witness obtained near the isolated class-4/order-123 algebraic local minimizer. The lower is a complete all-seven-class rational certificate, not a local optimum heuristic. It does not prove 39.5, 39.8, or the exact global extremum.

## 1. Complete coarse coverage and repaired charts

Dependencies are the original 1,057-order atlas and exact G33 all-order coarse corpus (manifest SHA fa76e5a0999dd405f9532cfdb704b20eaa774898d1ff340fca09d20b88c1995d); the complete G36 rank tree (SHA fe0a45e8359af0a7e28f0e77fccdc0a65101ce8e18e9d0d45948a8af7d44d78b); the G37 exact upgrade (SHA d345a2e0e00b96ca71731306af278504181cda2db1bf477a36bc07a61be29307); G38 exact global upgrade (SHA 52b9b73e60100d96c2275b54b9b2d4d4b400429e988bbebcbb0bc5a2e89393fd); and the separately complete class4/order123 G39 rank-prefix proof (SHA e5c8627ad4953c68ece46fc2e8ebc81e01e794c0aecce49375392d3093fdb414). All orientation coverage, physical log-minor necessary inequalities, exact full flag relations, geometric and rank-aware bounds, layer-cake interval ratios and degree-two coefficientwise interval-product bounds retain their earlier proofs.

Replaying the old coarse support bank at exact threshold39 yields no holes in classes 1,2,5,6. Its only holes are:

- class0 orders 63,65,66,73,83 (five);
- class3 orders 64,67,71,72,73,76,77,78,79 (nine);
- class4 orders 102,108,109,112,117,118,120,121,123,124,125,129,130,132,138,139 (sixteen).

All thirty are repaired. Class0/63 uses the complete local tree below. Class4/123 uses its separate actual-chart exact G39 rank certificate: 49 roots, 5 branches, 64 exact leaves, 18,683 positive rational weights, no missing region. Its independent checker supplies a strict lower bound greater than39 for that entire chart, including the chart of the known actual upper witness.

Of the other 28 charts, 15 already have G38-packet individual-order exact objective strictly greater than log39; their old exact coefficient weights are replayed. The remaining 13 get new individually verified exact supports (2 class3, 11 class4), using the same physical geometric upper rows and adaptive exact full-flag entropy selection appropriate to each chart. The native checker recomputes each chart's own orientation signs, coordinate order, determinant positive relations and all necessary inequality rows.

## 2. Complete strengthening of local order0/63

The G38 exact complete local tree had 365 terminal leaves and 106 branches. Precisely 109 terminal leaves need strengthening at threshold39, while 256 exact old lower objectives already exceed log39. Selection is performed by literal rational comparison; approximate displayed values play no role.

Among those 109 weak old regions, 54 are closed by exact support transfers from stronger certificates. Such a transfer is valid only if each branch-specific inequality used in the old support is literally among the necessary rows for the receiving region. All flag entropy rows remain true universal identities for this fixed order chart. The other 55 initial weak regions are partitioned using 24 further exhaustive rank-prefix branches; this yields 116 additional terminal exact supports. Overall the resulting tree has 49 roots, 130 internal nodes, 426 terminal leaves, and 556 total nodes. There are no uncovered, duplicate or orphan regions. Exactly 170 new terminal records replace the 109 old ones.

The proof uses only the same actual geometric/log inequalities and exact rank/product ratio bounds from the earlier packets. Adaptive entropy tangent choices and selected support sets vary by branch; the optimizer is only a chooser. Every branch includes every remaining candidate for the next-largest adjacent gap in one axis, with ties allowed, so it covers all actual positive gap vectors.

The complete local corpus has 110,967 strictly positive rational weights. The 170 new supports use 14,916 exact selected flag rows and 57 exact selected interval-product rows, counted per leaf. Every new support has been independently reconstructed by exact rational elimination; all free-coordinate data, weight signs and cancellation of every noncontrast coordinate are checked. All 426 exact recorded logarithmic objectives were compared to a rigorous rational upper bound on log39. The exact minimum is recorded in the manifest; its exponent's numerical display is 39.00670852862057. This produces a uniform strict lower gap greater than39 for the entire order0/63 chart, not a bound for a numerical witness only.

## 3. Native verification and global conclusion

The 54 transferred supports independently replayed in five native data parts; the 116 additional supports independently replayed in 25 native data parts. Every part matched exactly. All new 13 nonlocal support packets independently replayed; the previously retained 15 were already checked in the preceding G38 native corpus, and are again verified by the full checker. Class4/123 entire rank certificate independently matched all eleven parts, and exact tree coverage is complete. Full local topology 556 nodes and all 426 objective comparisons independently matched.

Stage G36, G37, G38 and this G39 packet separately. The local and 28 nonlocal exact checks are

    python3 -B check-tree-g39.py G36/manifest.json G37/manifest.json G38/manifest.json G39/manifest.json

Use --overrides-only if all previous G38 and earlier retained weight certificates have been independently replayed; this still checks their exact log39 comparisons. --coverage-only checks complete tree regions. Numeric part indices 0..29 specify parallel new-part exact checks. All referenced data files and prior manifests are checked by their exact byte lengths and SHA-256.

The independent full seven-class replay is

    python3 -B check-global-g39.py OLD-GLOBAL/manifest.json G36/manifest.json G37/manifest.json G38/manifest.json G39/manifest.json CLASS4-123-G39/manifest.json

Additional integers select coarse classes only, not a global result. The complete run uses every old coarse necessary order case and precisely the thirty strengthened charts. A finite minimum of rational logarithmic lower bounds strictly above log39 implies the displayed strict global inequality. The refined actual upper remains an independent rigorous construction, not an assertion of equality with the lower.
