# C4 restarted research index

This index separates proved global results, restricted results, and unfinished experiments. All files here refer to the pinned ordinary geometric transversals repository main revision 80dc46c57f45624e42d1a6f0185a42f80b76d8f61edd7e2cd0a96cb76f49648e and the accompanying earlier proofs, never to unrelated research.

## 1. Arbitrary-orientation shapes
- `c4-ellipse-translate.md`: exact universal-translation pseudodisk characterization by cubic determinant inequality / normalized Loewner comparability, arbitrary orientation; exact rational controls in replay/result sidecars.
- `c4-ellipse-width.md`: continuous strict/non-strict monotone area shape paths, chain or continuum antichain, nonchain Lipschitz width linear on uniform grids, every Hölder alpha witness width Theta(n^alpha), nonmonotone area finite-width counterexample; replay/result.

## 2. Seven-site critical ratio
**Latest full theorem:** global `g* >= 107/50 = 2.14`; unchanged source upper <2.36550083843853. Exact value remains open.
- `c4-seven-phase-global-214.md`, `c4-seven-phase-check.py`, `c4-seven-phase-214-manifest.json` and named b64 parts: complete 54 charts/78 colorings/964 leaves/370 branches/23,815 positive integer terms (independent root and portable checks passed). Residual classes use the 2.25 proof below.
- `c4-four-site-phase-cell.md` and replay/result: exact four-site phase-cell lemma (4 patterns,48 arcs,104 orders,520 step vertices), stronger absolute phase inequality and three-way near/mid/far branching.
- Historical exact stages 2.022,2.075,2.12: `c4-seven-global.md` and c4-seven-global-*; `c4-seven-refined.md` and refined-2075 bank; `c4-seven-refined-global-212.md` and refined-212 bank. The refined angle atlas uses exact log-sinc concavity and all-pair true half-angle tangent hulls.
- Last mirrored direction type 21/30: `c4-seven-orbit.md` (2.068), `c4-seven-color-split.md` (2.12), `c4-seven-residual-2235.md` (2.235), `c4-seven-residual-225.md` (2.25), each with sparse exact rational Bernstein and independent interpolation replay. These stronger thresholds are only restricted; the latest global threshold is 2.14.
- `c4-common-axis-partial-217.md`: common principal axis order from crossing interpolation ratios, exact partial exclusion of 67 branch nodes with 542 integer terms at G=2.17 on class29 two switches; seven open terminal branches. The (0,1,0) masks are excluded on both. No global 2.17 result.
- `c4-common-axis-quarter-geometry.md` and `c4-common-axis-direct-coupling.md`: analytical shared-axis identities and two-sided displacement bounds using the established lower 2.14, plus direct same-chord difference/sum linear coupling in the quarter phase chart. Exact constant scripts. Exploratory full 2.17 work has not yielded a complete rational atlas; do not extrapolate.

## 3. Upper-bound geometry
The source family g_circle ≈2.36550083843851 remains the same upper construction, but its local optimality is much stronger now:
- `c4-seven-upper-local-slack.md`: local enlargement from 3 parameters to 8 limiting variables with five principal slack coordinates, exact positive derivatives and symbolic active-locus identities.
- `c4-seven-upper-finite-split.md`: physical finite splits with same direction/owner blow-up; strict positive partial derivatives in each small separation coordinate.
- `c4-seven-upper-full-chart.md`: all local finite positive-rate perturbations of the given limiting split directions, automatically forced sides and principal owner constraints; nine derivative signs verified exactly.
- **Latest upper local theorem** `c4-seven-upper-direction-free.md`, its replay/result plus full-chart and local-slack replays: ordinary normalized point/metric neighborhood of the specified double-collision configuration is excluded for g<=g_circle among distinct-site solutions, without imposing split directions, owner patterns or relative shrink rates. Direction limits are themselves forced by exact sign classification. Does not rule out different boundary strata or distant configurations.

## 4. Shape law at the curvature endpoint
- `c4-shape-law-balance.md`: exact equivalence of balanced secants to drop-measure terminal nonconcentration/reverse-doubling power bound, sufficient fixed-law endpoint doubling deficit, good non-Hölder examples and monotone-deficit staircase with unbalanced measure (not claimed superlinear net lower).
- `c4-shape-law-balance-controls.py`: exact dyadic controls.
- `c4-shape-law-oscillatory-good.md`: comparison to doubling deficit gives linear primal and dual nets even for fixed-law g'' with infinite total variation.

## 5. Nondegenerate extremum stress classification
No universal numerical conclusion beyond 2.14 is made here. These conditions concern **nondegenerate local minimizers**, NOT arbitrary feasible configurations.
- `c4-seven-active-stress-core.md`: exact differential and positive equilibrium necessity.
- `c4-seven-active-stress-min4.md`: >=4 active positive-stress rows.
- `c4-seven-active-stress-min4-faces.md`: stronger >=4 distinct loaded empty faces. Each face is an empty quadrilateral since K7 cannot contain a convex pentagon.
- `c4-seven-stress-face-atlas.md` and replay/audit/results/candidates: finite geometry pruning 311->189 candidates, establishes >=5 loaded faces and no nondegenerate core in 6 directed classes.
- `c4-seven-stress-signed-cone-atlas.md` and signed/cone replay/results/candidates with shared independent audit: 189->155->101 by signed tangent support and dual force-cone intersections. Eight classes no core; hard type29/28 and residual21/30 require at least six active faces.
- **Latest structural atlas** `c4-seven-stress-pencil-atlas.md` and replay/audit/results/candidates: 99 remaining incidence candidates (34 five-face,57 six-face,8 seven-face) and eight zero-core classes. Radical-axis nested-pencil geometric contradiction removes the uniform type29/28 six-face regime, leaving each three mixed cases.
- `c4-seven-stress-moment-closure.md`: exact additional metric-by-metric cross-moment cancellation requirement, unclassified further use.

Pinned source proofs and generated banks are deliberately kept separate. The parent/root controls any repository publication; no writes to main are part of these results.
