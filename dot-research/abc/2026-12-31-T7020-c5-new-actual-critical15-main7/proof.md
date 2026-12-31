# New actual critical fifteen-site stock from the current seven-hole sixteen-stock

## Literal construction

Use the main7 sixteen-site integer stock in input.json (actual full stock has 208 strict ordinary three-traces and seven safe fives, independently established in the preceding packets). Remove its original zero-based labels 6 and 9, preserving all other fourteen coordinates and their order. Append the single new literal integer point
(-5042500000000, 19302600000000, 10183900000000).
This is the rationalized normalized position (-2017/40000, 96513/500000, 101839/1000000) times the source scale 10^14. All sites distinct. The actual fourteen-core coordinates were not jointly moved. The new point was found by constructive crossing of score-sphere/plane boundaries and then independently rounded to the above compact exact finite stock; the numerical search is not part of the proof.

## Exact result

For each physical stock, set Y_i=(p_i,1,||p_i||²) and append the pole row e=(0,0,0,0,1). Ordinary strict sphere score requires the selected rows positive, all other sites and the pole strictly negative. For an exact strict three-site catalogue, enumerate all four-row kernel directions and two orientations. For a desired positive label mask, collect all compatible weak score rays. If their nonzero signed supports cover every row including the pole, summing a finite subset makes every required sign strict. Conversely a nonempty strict score cone is pointed since the rows span rank5, and decomposes into extreme rays; each has at least four independent zero rows. Thus this criterion is complete. Every constructed strict score is converted to an explicit rational sphere center and positive squared radius, and every actual physical site sign independently checked.

As a separate complete oracle, enumerate all support-minimal signed row dependencies by exact cofactors, and apply Gordan's strict alternative. On these rank5 GP stocks all circuits have six rows; the no-conformal-circuit catalogue equals exactly the raw score-ray catalogue. All rank-five minors checked directly with integer determinants.

The new fifteen-site stock has exactly 180 strict ordinary three-traces, and every one of its 3003 five-point subsets contains such a trace. There are 191 safe four-point subsets, so its ordinary threshold-three hitting number is exactly 15−4=11, a **new true critical15**. The independent catalogue tests cover 4368 rank-five minors,8008 signed circuits and29120 raw strict-score row checks, with explicit rational ball witnesses for all180 triples.

The same fixed fourteen-core has exactly152 ordinary triples, no safe five,117 safe fours. However the original fifteen-site deletion stocks (only original label6 deleted or only original label9 deleted) have respectively180 and177 ordinary triples and3 and4 safe fives, so neither is critical. In particular the new rational insertion is different from both original fixed-stock extensions and the fact that one original stock has the same triple count180 does not suffice for criticality. This is an actual new critical15 on the current main7-based core, not merely an abstract trace mask.

## Replay and scope

Run python verify.py using standard library only; input.json freezes all literal original coordinates, removed labels, new point and expected exact trace set. The program verifies all actual rank minors, ordinary score witness catalogue, independent signed circuit catalogue, every five/four subset, and the two literal original deletion controls. Generated replay.json hash pinned in manifest. Nothing here establishes a sixteen-point no-safe-five stock, and unrestricted H(16,3) remains open with candidates11,12. The new fixed physical core is a promising starting point for genuinely joint two-point insertion exploration, not a theorem about all such insertions.
