# C4 exact global G38 additive certificate upgrade

## Theorem

For the original strict complete-pair problem on eight distinct planar points covered by two strictly positive coaxial metrics,

**38 < g8* < 39.8014705967588398852416461277368721995.**

The upper is the independent actual rational witness in the class-4 algebraic-local-optimum packet (not a global optimality claim). The lower follows from the previously proven complete seven-class / 1,057 necessary projection-order atlas, with all cases now having exact logarithmic lower bounds strictly exceeding log38. No assertion is made at threshold 39.

## 1. Dependencies and exact global coverage

Use the old original global exact support corpus (G33 manifest SHA fa76e5a0999dd405f9532cfdb704b20eaa774898d1ff340fca09d20b88c1995d), the complete G36 rank-prefix packet (manifest SHA fe0a45e8359af0a7e28f0e77fccdc0a65101ce8e18e9d0d45948a8af7d44d78b), and the G37 additive upgrade (manifest SHA d345a2e0e00b96ca71731306af278504181cda2db1bf477a36bc07a61be29307). Their determinant identities, physical necessary inequalities, exact arithmetic and original order/orientation coverage are unchanged.

The old coarse corpus was independently replayed at the stronger threshold 38. No holes occur in classes 1,2,5,6. Its only holes are:

- class 0: orders 63,73,83;
- class 3: orders 64,67,71,76,77,78,79;
- class 4: orders 108,109,112,117,123,124,130,138.

There are precisely 18 affected charts. For order0/63, this supplement strengthens the full rank-prefix tree. The other 17 holes get individual exact dual certificates using actual unconditional geometric upper bounds, signed cumulative rank-aware Vandermonde bounds, and exact adaptive positive-sum tangents. The archive also includes two valid extra certificates (class0/orders65,66) at the stronger threshold39; they are not required by the G38 coarse hole coverage. All 19 individual certificates have been independently replayed.

For the individual-order packets the full x/y spans are each normalized to 1 by positive diagonal scaling (exact gauge rows), retaining the original signs and true wall spread. Every upper bound is a geometric identity/inequality already proven in G36; every adaptive row is a valid AM-GM inequality from the full signed flag bank. The verifier reconstructs the order's own complete signed relations and all rows, rather than assuming the special order63 bank applies elsewhere. The resulting selected rational weights are all strictly positive and cancel all log variables except -gamma. Each exact objective strictly exceeds the indicated integer threshold, which is at least 38.

## 2. Complete local order0/63 upgrade

The prior G37 rank-prefix tree has 49 initial roots, 74 internal branches and 278 leaves. Among these leaves, 208 have exact rational lower bound strictly above log38 and are retained unchanged. All remaining 70 leaves are replaced by actual branch subtrees in the same rank variables: 32 additional internal rank-prefix nodes and 157 new terminal certificates. Every branching node still enumerates every remaining next-largest adjacent-gap index in its selected axis (ties included). The full resulting tree has 49 roots, 106 internal branches, 365 terminal leaves, 471 nodes, and no missing/duplicate/orphan region.

The new support rows are precisely the inherited true sign/geometry/rank-cone inequalities, adaptive exact flag entropy rows, and coefficientwise nonnegative interval-product ratio upper rows proven in the G37 supplement. Numerical searches only selected which such inequalities to combine and their support index sets. All final entries are exact rational inequalities on real coordinates, with no imposed lower gap cutoff or numerical exclusion. There are 93,940 strictly positive rational weights in the complete 365-leaf corpus; the new support bank uses 14,355 selected flag rows and 37 selected product rows, counted per leaf.

Every new leaf has its positive rational weights solved afresh by the pure standard-library checker. The checker independently cancels every coordinate in A^T w=-e_gamma, verifies every supplied free coordinate and every coefficient sign, and matches exactly the recorded objective. Retained leaves can either be replayed again in full or rely on the independently exact G36/G37 certificates; in either case their exact objectives are compared to a rational upper bound on log38. All 365 rational objective comparisons have been independently checked without converting fractions to floating point. This final check catches arbitrary-size rational numerators/denominators; no approximate selection/display is trusted to determine the retained set.

The minimum exact rational logarithmic lower bound on this chart is recorded in the manifest. Its exponent has numerical display **38.020242903113456**. The finite minimum is strictly above log38. The full local tree therefore excludes every actual order0/63 realization with contrast at most 38 by a uniform positive margin.

## 3. Literal replay

Stage the old G36 packet, the G37 additive packet, and this packet separately. Run

    python3 -B check-tree-g38.py OLD-RANK/manifest.json G37/manifest.json G38/manifest.json

to independently verify all 365 local leaves, all 19 other order certificates, and all branching. The --overrides-only mode verifies the 157 new local leaves and all 19 individual-order certificates if the older G36/G37 weights have already been independently replayed; it still checks every retained exact objective. --coverage-only checks tree regions. Numeric part indices 0..26 support parallel independent new-part replay. Each data file's bytes and SHA-256 are checked.

Run the full global independent entry point

    python3 -B check-global-g38.py OLD-GLOBAL/manifest.json OLD-RANK/manifest.json G37/manifest.json G38/manifest.json

to replay the old 57-part coarse corpus at 38 and supply precisely the checked adaptive missing charts. Additional trailing integer class indices select partial coarse audit only. The global theorem uses all seven classes, not one partial check.

All 27 new-part native replays, all 19 individual-order native replays, complete 471-node coverage and all 365 exact objective comparisons succeeded. The other classes' coarse case coverage has been independently audited as above. The strict inequality 38<g8* follows from finitely many exact log lower bounds each strictly greater than log38. The refined strict global upper is an independent actual rational witness; neither the new lower nor its closeness to the upper proves the exact optimum.
