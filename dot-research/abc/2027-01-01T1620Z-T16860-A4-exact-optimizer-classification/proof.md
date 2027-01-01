# A4 — exact optimizer refinement of the one-sided K=2,3 limit classification

This add-only supplement strengthens the converse in `A4-one-sided-nearmax-limit-classification/proof.md`. That packet classified normalized asymptotically optimal **feasible** cover measures for K=2,3, but did not prescribe literal LP optimizers. We now obtain actual exact optimal LP vectors, under the same hyperplane-null/full-affine-span hypotheses. The general necessary condition and exclusion of the closed trigonometric moment curve in the previous packet are unchanged.

## 1. Statement

Let r=1 or 2, and let μ be a compactly supported hyperplane-null probability in R^d with full affine span. Then the following are equivalent:

(a) μ is one-sided r-cofacial: for some fixed nonzero h and every nonempty tuple of ≤r support points there is a common proper supporting outer unit normal n with n·h≥0.

(b) μ is a normalized inverse-support weak limit, after varying invertible affine coordinate changes, of **exact optimal** fractional covers of actual finite same-site single-source navigation stocks with integral optimum K=r+1 and fractional optima W_N→1, in the original dimension d.

The statement holds separately in Euclidean and hyperbolic (Poincaré) geometry. In fact one may arrange exact fractional prices

    W_N = 1+1/N          (r=1),
    W_N = N/(N−2)        (r=2, N≥4),

for arbitrary sufficiently large finite empirical core size N along the construction. The r=1 normalized optimizer places mass N/(N+1) on the empirical core; the r=2 optimizer places all its mass there. The affine normalization sends those core inverse points to the empirical stock approximating μ. Necessity of (a) was proved earlier for all feasible W_N→1, not just optimizers.

## 2. Sampling isolates exactly the prescribed tuples

The previous proof used deterministic fine partitions and small cap masses. Here use an iid sequence X_1,X_2,... with law μ. With probability one all points are distinct (hyperplane-nullity implies no atoms), empirical measures converge weakly to μ on its compact support, and every chosen finite subset of at most d+1 points is affinely independent. The last assertion follows by conditioning on the earlier points and avoiding their affine span in some proper affine hyperplane, then taking a countable union. Weak empirical convergence follows from the strong law on a countable uniformly dense family of continuous functions on the compact support.

For a tuple (x_1,...,x_q), q≤r, let F(x) be the compact nonempty set of unit n satisfying n·h≥0 and n·x_i=h_K(n) for each i, where K=conv supp μ and h_K is its continuous support function. It admits a Borel choice depending only on the tuple. Here is a direct construction rather than assuming uniqueness of support planes. For each j≥1 fix a finite closed-ball cover of the unit sphere with ball radii 2^(−j). Choose the first ball at each j whose intersection with F(x) and all previously chosen balls is nonempty. For each fixed previously selected prefix and next index, this intersection-feasibility condition is closed in tuple space: if tuples converge, take a subsequence of witness normals in the compact sphere and pass to the continuous support equalities and closed ball memberships. Hence the recursively selected indices are Borel on the compact support tuple space. The nested intersections are compact nonempty and have diameters tending to zero, giving a unique limiting normal. It is Borel, for example as the limit of the centers of the selected balls.

Now for any fixed indexed tuple I of distinct labels of size q≤r, condition on those sampled points and use that Borel normal. Every other independent X_j avoids this chosen hyperplane almost surely, because μ assigns zero mass to **each** proper affine hyperplane. This conditioning is valid even when the chosen normal is horizontal in direction h. All other points are on the strict inward side. By a countable union over index tuples and other labels, almost surely, simultaneously for every such I, the support plane meets the entire sampled sequence exactly in the selected points.

Fix one realization satisfying those properties. For each finite prefix N and each desired tuple I, shift its exterior closed halfspace slightly inward at its boundary so the selected labels become strictly inside it, keeping every other one strictly outside. Perturb the normal slightly toward h if its original h-dot is zero, preserving all finite signs. Rotate h to the downward vertical direction. This produces proper strict downward graph cap traces **exactly I**, for every nonempty |I|≤r, simultaneously as a finite trace family. Rational approximation of the finite coordinates and cap coefficients, with perturbation magnitude tending to zero as N grows, can keep every finite strict sign if wanted; no change in the combinatorial certifying LPs results. The sampled points still converge empirically to μ. Rationality is optional.

## 3. K=3: exact core-only optimum

Use all C(N,2) pair caps just obtained for r=2, one per pair. Their abstract cover complements have uniform cardinality N−2. The uniform primal x_i=1/(N−2) is feasible, and the uniform dual assigning 1/C(N−1,2) to each pair-cap row is feasible because each core candidate is outside exactly C(N−1,2) caps. Both objectives equal

    W_P=N/(N−2).

For N≥4 this lies in [1,2]. Apply the exact physical LP price transfer from the earlier packet `A4-exact-cap-LP-price-transfer/proof.md`, in the same ambient dimension. It constructs the core as inversions of an invertible affine transform of the sampled stock, adds two genuine opposing guard classes (all sites are both candidates and targets), and establishes K=3, physical W=min(W_P,3−2/W_P)=W_P. Its core-only primal is precisely the listed uniform abstract primal, hence is an **exact** physical fractional optimum, not just a feasible approximation. For clarity, the transfer's clipped dual median splits positive cap-row mass among the two classes so each normalized sign mass is at least 2/N; the physical dual puts the abstract total W_P on the actual target variants and zero on core rows. Each core column has load one, and each guard column has load at most W_P(1−2/N)=1. This explicitly covers the boundary N=4 as well.

Normalized optimum weights on the core are exactly 1/N and on guards zero. The inverse-affine core coordinate change in the original transfer recovers the sampled stock, so the exact normalized optimal measures converge weakly to μ.

## 4. K=2: exact one-guard optimum

Use all N singleton caps for r=1. The previous one-sign physical realization applies: all core candidates serve every core row, every guard misses every core row, each singleton cap's target is served by all core labels except its unique designated label, and a shortest actual guard t serves every guard target. There is one distinct target per singleton trace (distinct traces force distinct physical target positions). No singleton candidate covers the stock, while one core plus t does, hence K=2.

Place weight 1/N on each core and additional 1/N on t. Every core row gets exactly one, every guard row gets (N−1)/N plus 1/N, and the total is 1+1/N. The following physical dual attains the same cost: place weight 1/N on every one of the N guard rows, plus 1/N on any fixed core row. Each core column serves N−1 guard rows and all core rows, total dual load exactly one. Each guard column serves no core rows and at most N guard rows, hence load at most one. Thus both primal and dual are feasible and matching; the displayed vector is literally optimal.

After normalization the core mass is N/(N+1), distributed uniformly among the N labels. The remaining mass 1/(N+1) is on the selected guard. Inverse-affine normalization may send that guard far away, but its vanishing mass contributes at most 2||f||∞/(N+1) to differences in integrals against any bounded continuous test f. The full normalized exact optimizer therefore still converges weakly to μ. This does not claim that all optimizers have the same support.

## 5. Hyperbolic transfer, generalization scope, finite controls

All strict physical comparisons supporting these certificates survive sufficiently small common Euclidean scaling into the Poincaré metric, by the previous exact transfer equation. The same physical primal and dual bounds certify precisely the same optimum W_N and integral K. Inverse coordinates have just a common scale change, absorbed into the chosen affine normalization.

The Borel sampling isolation lemma is valid for general r, not only 1,2. It gives an abstract exact uniform optimum N/(N−r) on the pure r-subset cap family (assuming N>r), but it does not give same-dimensional actual shared-site K=r+1 or an exact transfer price for r≥3. Thus this supplement does not resolve the separately archived higher-r same-dimensional conjecture.

The native verifier extends the previous rational cap controls to check matching physical primal/dual certificates on every actual row/column, including W_P=2, horizontal witness tilts, the distinct target deduplication checks, and full exact hyperbolic coverage equivalence. The sampling lemma, not these finite tests, is the universal conclusion.
