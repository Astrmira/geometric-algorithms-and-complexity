# Exact bounded same-gauge exceptions: finite convex-majorant cover of nonconvex gradient pair costs

Pure abstract extension of the exact signable mixed convex/concave integer gradient solver. A bounded bank of actual same-gauge nonconvex pairs can be handled EXACTLY by finite convex majorant selections without adding new hard constraints or expanding binary numeric potential widths. Scope restricted gauge and measured number/product of exceptional branches, no general nonconvex solver.

## 1. Exact finite convex cover

Let f be an arbitrary finite piecewise-affine function on an integral bounded difference interval I=[L,U], interpreted by linear interpolation of its integer values. For weighted Boolean defect aggregates, finite segment list computed from actual window breakpoints, polynomial count (boundaries integer). For each affine segment [a,b] in that list, construct a convex majorant g_{a,b} on ALL I:
- on [a,b], g=f (its affine segment);
- for d<a, g(d)=f(a)+M(a−d);
- for d>b, g(d)=f(b)+M(d−b),
where M≥maximum absolute slope of f on I (finite rational). If a=b singleton segment, use same V-shaped definition. Slopes −M, segment slope, +M nondecreasing, so g convex. Since f piecewise affine with all slopes absolute≤M, f is M-Lipschitz on entire interval. Therefore for every point d outside segment, f(d)≤f(a)+M|d−a| on left, f(d)≤f(b)+M|d−b| on right. On segment equal by definition. Thus g≥f everywhere, including endpoints. Every d∈I belongs to a segment, so
f(d)=min_{segments [a,b]} g_{a,b}(d).
Exact in particular on integer states. Number of convex alternatives equals actual segment count, not numerical label width; each has at most three pieces. Coefficients/breakpoints binary sizes polynomial. This is only a finite minimum of convex functions, not itself convex; need branch selection.

Special single actual Boolean window: f(d)=w·1[d∉{t,t+1}] on integral interval, w≥0. Exactly TWO convex alternatives suffice:
g0(d)=w constant,
g1(d)=w·dist(d,[t,t+1]) (ordinary absolute distance to closed real interval).
On integer d inside window g1=0=f; outside nearest distance≥1 so g1≥w and g0=w=f. Thus min exact, even if actual interval ends within/outside window, no false continuous interpolation claim outside integer points. For an aggregate of several weighted windows, either use product of per-term choices (possibly large) or the actual aggregate segment construction above, typically only linearly many alternatives. For a concave piecewise-affine f, its supporting affine lines already give exact convex majorant cover (least of those lines); previous slope construction is special case. Constant/convex pairs need no branching.

## 2. Restricted hard-compatible gauge and exact optimization

Actual bounded potentials and hard difference constraints as in abstract_integer_gradient_separable_Boolean_defect_aggregate_curvature_gauge_difference_LP_submodular_slope_interval_bitpolynomial_optimization_proof-20261227.md. First compute true sharp attainable difference intervals, tight individual bounds, verify hard-compatible sign gauge: for any hard inequality not redundant on independent tight boxes, endpoints same sign; after gauge all cross-hard inequalities redundant and transform to exact remaining difference-domain sublattice. This condition unchanged by optimizer branches below.

For each actual aggregated pair cost f:
- if endpoints same gauge and f convex on attained interval, retain exact;
- if endpoints opposite gauge and f concave on attained interval, retain exact;
- if endpoints SAME gauge but f nonconvex, declare an exceptional pair and use its finite convex majorant alternatives;
- if endpoints OPPOSITE gauge but f nonconcave, this gauge not covered by our exception theorem. We do not try arbitrary convex majorants on such pair: after opposite order reversal they become nonconvex/anti-Monge sum interactions relative to the desired convex-base class.

For every assignment of one majorant index to each exceptional pair, solve the resulting exact signable mixed problem by prior bit-polynomial slope/interval SFM + TU inner LP theorem. Hard domain untouched; no added branch constraints narrowing difference intervals. All selected majorants convex in actual SAME-gauge difference coordinates (reflection harmless), so convex-base certification remains, and exact opposite concave terms/unaries retained. Arbitrary piecewise-affine unary costs continue handled by prior interval labels.

Let J be product of numbers of alternatives across all exceptional pairs. Minimize over these J exact optimization branches. Every branch objective ≥ actual original F at each feasible potential (majorants dominate), so every branch optimum≥true global OPT. Conversely for a true optimal potential, choose one segment majorant attaining each exceptional actual value; simultaneous equality possible independently per pair, so that branch potential has exact objective OPT and branch optimum≤OPT. Thus min branch optimum exactly true OPT. Its optimizer direct actual f evaluation equals OPT (cannot be smaller by definition, cannot exceed branch objective). Exact feasible word verified. This holds at integer endpoints and arbitrary signs; no reliance on gating impossible local profiles. 

Complexity J·poly(binary input) given gauge. If log J=O(log N), deterministic polynomial; if log J=O(log² N), deterministic quasipolynomial. Single-window exceptional pair count k gives J≤2^k. For aggregate costs with finitely many windows, J is measured product of actual segment counts; do not replace by2^k unless each indeed single window/two alternatives. Numerical potential ranges not expanded; binary-bit exact inner solver inherited. No generic small exceptional bank.

## 3. Mechanical restricted-gauge acquisition by actual signed edge deletion

One sufficient search for such a gauge with small exception count:
- force equal gauge along hard nonredundant pairs;
- force equal gauge along any soft pair with convex-only curvature or neither convex nor concave (because opposite-gauge nonconcave outside theorem);
- soft pairs both convex/concave can use any gauge;
- remaining concave-only pairs would prefer opposite; if their endpoints already forced-equal, they are mandatory same-gauge exceptions.

Contract all forced equality components. Between components concave-only pairs require opposite unless allowed as exception. This is ordinary graph bipartiteness after deleting at most k additional actual concave-only pair edges (multiedges distinct aggregate IDs if relevant); same-component self-contradictions mandatory exceptions accounted. For exact simple acquisition enumerate subsets of ≤k such edges, delete and test bipartite graph, choose any coloring. A gauge violating at most k such pair requirements implies one enumerated deletion subset makes remaining bipartite, and conversely a bipartite coloring violates only possibly deleted pairs, so exact structural search at that budget within this restricted forced-equality model. Runtime N^{O(k)}poly; no unproved FPT claim needed (standard edge-bipartization algorithms possible separately). Include all "neither" pairs and mandatory exceptions in actual branch count, not just additional edge-deletion k. Verify actual chosen gauge and exceptional pair bank before solve.

This search is deliberately asymmetric: all convex-only/neither pairs forced SAME; allowing opposite nonconcave pairs might need different methods and is not claimed. A gauge may always set all signs equal, leaving many exceptions; small budget is a measured structural condition. No hard constraints ever treated as paid. A failure of restricted search/budget is not actual optimization NO, and other gauges/representations/algorithms may help.

## 4. Scope

Pure abstract bounded gradient potential problem. Exact majorant branch cover handles small banks of actual nonconvex SAME-gauge costs using preceding bit-polynomial signable solver, no artificial hard interval narrowing. Upper-majorant branch optimization exact by finite minimum identity, distinct from lower-minorant/SDP additive approximation. The earlier abstract path covering-subset identity fits with all gauges same and many unit-window exceptions (2^k branches), illustrating why no generic small k. No external application or general complexity claim.