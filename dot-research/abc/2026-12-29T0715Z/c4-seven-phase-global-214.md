# Global seven-site ratio bound 107/50 by fixed-phase branching

In the original seven-point two-metric strict empty-pair problem, the new global lower bound is

    g* ≥ 107/50 = 2.14.

This replaces the pinned main value 101/50=2.02 and the intermediate verified 2.12. The exact threshold remains open; the published upper endpoint <2.36550083843853 remains unchanged.

The proof combines the previously described directed angle atlas, stronger exact angle inequalities in `c4-seven-refined-global-212.md`, and the new geometric absolute-phase bound and **fixed three-way phase cells** in `c4-four-site-phase-cell.md`. All extra chart rows are necessary geometry; each new near-end branch simultaneously adds the positive and complementary arc-ratio bounds. The retained original ratio branches are independently proved by the same exact sine inequality. New branch discovery used numerical maximization of the shared strict angle-order margin and violated nonlinear phase inequalities, followed by rational reconstruction of every leaf dual. The verifier requires only standard Python rational/integer arithmetic and no optimizer or external package.

In `c4-seven-phase-check.py`, the fixed source dependencies are the seven file digests from revision `80dc46c57f45624e42d1a6f0185a42f80b76d8f61edd7e2cd0a96cb76f49648e`. The same 2268 orientation words, 31 classes and 62 projection switches are regenerated. For each convex-quad arc the code recomputes its exact phase-cell interval by enumerating the compatible linear orders and their step extrema. The rational rows |u−v|≤ρ q and |u−v|≤ρ(2−q) are added and verified in the geometric proof. At a phase branch, the checker certifies its radius by the rational sine upper polynomial, constructs all three children and checks every leaf. It also checks original five-way ratio branches and every positive integer weight. Nothing is trusted from floating discovery.

At G=107/50, R=14629/10000, the individual displacement bound is 12037/200000 and the sum displacement bound 11651/1000000. Complete portable replay exited successfully, with the following independently reproduced counts:

| Group | Projection cases | Colorings | Leaves | Five-way branches | Three-way branches | Positive integer terms |
|---|---:|---:|---:|---:|---:|---:|
| base | 50 | 66 | 66 | 0 | 0 | 2105 |
| class 2 | 2 | 4 | 58 | 8 | 11 | 1463 |
| class 29a | 1 | 4 | 384 | 29 | 132 | 9267 |
| class 29b | 1 | 4 | 456 | 36 | 154 | 10980 |
| Total | 54 | 78 | 964 | 73 | 297 | 23815 |

The checker exhausts direct classes (27), then applies mirror closure yielding 29 classes. Exactly [21,30], canonical 35619836, remain. The new independent physical color-sensitive geometric proof `c4-seven-residual-225.md` excludes both remaining classes through 9/4=2.25, which is greater than 107/50. That proof includes a radical-free scalar AM–GM contradiction in one coloring and exact N/P polynomial certificates in the other. Thus every one of the 31 directed classes is excluded at 107/50. Strict exclusion at this endpoint establishes the stated lower bound on the infimum.

Replay:

    python3 c4-seven-phase-check.py /path/to/pinned/repository c4-seven-phase-214-manifest.json
    node c4-four-site-phase-cell-replay.js
    node c4-seven-residual-225-replay.js
    node c4-seven-residual-225-audit.js c4-seven-residual-225-result.json

The manifest names eleven base64 parts, each at most 36000 characters, concatenated per group; their zlib JSON stores the exact branch modes/rational parameters and positive denominator/weight combinations. The ordered child paths are explicit and no missing or unvisited bank entries are accepted. The resulting certificate is a complete witnessed finite rational exclusion, rather than a claim about solver tolerances.

For comparison, the earlier exploratory five-way splitting strategy at this G took over 1500 numerical leaf checks; the three-way branch uses 964 exactly certified leaves. At higher G=2.17 numerical attempts reached unresolved deep paths in classes 29a/b. Those failures show only a weakness of this relaxation/branch strategy and do not establish physical realizations. No bound beyond 2.14 is claimed globally.
