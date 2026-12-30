# Spherical trace feasibility and metric-palette results: precise scope and quantifiers

Write D=d(d+3)/2, K=floor((D-1)/2), L0=floor((d+1)/2), for fixed d>=2. A metric shape is an SPD quadratic form up to positive scalar; translations and radii vary independently. All traces here are strict exact incidence traces.

## General near-identity palette equivalence on a sphere

For ANY fixed finite unit-sphere stock and ANY finite family of strict trace targets, the minimum number of unrestricted SPD shapes needed to cover those targets equals the minimum number when every allowed shape is required to have a representative with operator distance <eta from the identity, for any eta>0. If no palette covers the targets, neither model covers them. To see this, take any finite covering palette Q_i and normalize every witness of shape i to have its quadratic matrix exactly Q_i (positive scale the whole power). Choose one fixed positive scalar alpha_i sufficiently small for that palette member. Replace EVERY power F of shape i by

    F_new(x)=||x||^2-1+alpha_i F(x).

On the stock its sign equals that of the original F. Its SPD matrix I+alpha_i Q_i is the same for all the original witnesses of shape i, and is within eta of I. A nonempty strict hit guarantees positive squared radius after completing the square, as usual; for an empty target a translated small positive-radius body far from the finite stock gives the same shape. Thus an entire original finite palette can be converted, with no increase in cardinality, not merely each trace individually. The reverse inequality holds since near-I representatives are a restriction of the original SPD model. This equivalence is an exact sphere fact, not a thin-perturbation stability claim and not a claim about two fixed coaxial metrics.

## Sharp all-subset feasibility threshold

For every N a specially chosen single rational sphere stock admits all k-subsets, simultaneously for every fixed 1<=k<=K, via actual near-I ellipsoids. For k>=K+1 and N>=k+D, every spherical stock has some k-subset impossible even for an arbitrary degree-two separating power. Proof and exact controls: theorem.md, replay.py/txt and radon-replay.py/txt. This is an asymptotic fixed-size threshold; small N or k close to N outside the stated N>=k+D condition is not ruled out.

## Worst-case palette among spherical stocks with all k-subsets feasible

For every fixed 2<=k<=K the worst-case minimum number of metric shapes has exact order Theta_{d,k}(N^k). For the smaller k<=d, use the tangent-space simplex guard construction: zero tangent-critical pairs force eigenchords of the shared form, generic nonorthogonal/forest-independent chords and a common-shape matrix inverse bound give constant designated core capacity binom(d,k). All whole-stock k-subsets are feasible by thin-flat witnesses on the affinely generic stock. See tangent-guard-palette.md, tangent-guard-constants.md and tangent-guard-replay.py/txt.

For k>d up to K (and in fact all 2k>d+1), use rational spherical curve guards and the sunflower shape-quotient avoidance. Generic full-rank sunflower Hermite systems plus derivative guards force a uniform constant per-metric core capacity; count core k-sets. See sunflower-palette-theorem.md and sunflower-palette-replay.py/txt. The maximal k=K specialization for d>=3 additionally yields designated capacity one, via pairwise projected shape-space separation (maximal-palette-theorem.md and independent replay/wronskian interval controls).

All these asymptotic statements use fixed d,k, and may use different spherical stocks for different k. Shape cardinalities are unchanged if all representatives must be arbitrarily near I by the general equivalence above. For k=1 the minimal palette is one on every nonempty stock (arbitrarily small translated bodies). For k>K there is no all-subset-feasible spherical stock in the stated large-N regime.

## A different, deliberately shared-stock simultaneous spectrum

One special single rational spherical curve stock has a simultaneously sharp spectrum across k: one single fixed near-I shape covers *all nonempty subsets of every low size* k<=L0, whereas for every high size L0<k<=K it has palette complexity Theta(N^k) with all those traces feasible. This is achieved by a common curve and guard spacing after imposing all high-size sunflower generic conditions at once. The odd-dimensional low borderline uses a single fixed quadratic quotient q, unique affine double-root correction and one global sign by connectedness of ordered interpolation parameters; the same Q covers smaller sizes by affine domination. See unified-palette-spectrum.md and fixed-low-replay.py/txt. The explicit d=3 guarded 18-site bank independently has all 171 low traces from one fixed near-I Q and all 3060 four-sets feasible by its certified Chebyshev interval, with at least 15 different shapes needed for the 15 designated core four-sets.

This special low-one-shape stock does NOT contradict the spherical worst-case result above for k between 2 and L0, because that worse stock is chosen differently. There is no claim that one spherical stock simultaneously attains worst-case high neighborliness AND worst-case small-k palette exponents for all k. None of these spherical results settles the planar two-metric contrast threshold.
