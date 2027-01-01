# Minimal robust five-point obstruction to all-visible bottleneck convexification

The A4 free pair-depth maximum can strictly increase when a hidden lifted point is made lower-visible, even if all crossing-height signs may change and one optimizes all new heights. This is stronger than the earlier five-point obstruction to preserving crossing signs. It fixes projected geometry and weights; it does not assert a gap between globally optimized arbitrary versus all-visible projection stocks.

## Exact stock and two relevant height assignments

Use five horizontal projections indexed 0,...,4:

    p₀=(-3,18), p₁=(-26,37), p₂=(4,27), p₃=(-30,13), p₄=(25,-12).

Give positive weights w=(15,5,19,25,19), total 83. For a height vector z, let M(z) be the maximum over distinct unordered pairs of the minimum downward-halfspace *containing* mass (not restricted to a plane through the pair). All finite traces can be witnessed strictly.

**Theorem.** At hidden heights z=(0,0,0,-11,-9), M(z)=45. Over all possible heights on these same projections making every label strictly lower-visible, the smallest possible M is 49, attained at z*=(0,0,0,6,1). Thus normalized maxima 45/83 and 49/83 have a strict gap 4/83. This obstruction is robust to small changes in projections and weights. Five is minimal for such a fixed-projection obstruction under projected general position.

## Circuit sign convention

For any four labels, λ is a nonzero affine relation Σλ_i=0, Σλ_i p_i=0. None of its four coefficients vanishes because the projections have no collinear triple. Let A be the positive class, B the negative class. For a downward cap z_i<L(p_i) with strict membership, taking Σ λ_i(L(p_i)−z_i)=−λ·z shows:

- a cap containing all A and excluding all B is possible only if λ·z<0;
- a cap containing all B and excluding all A is possible only if λ·z>0.

Other labels may be included or excluded arbitrarily in these two necessary implications. Subtracting any affine height function preserves all cap traces, so henceforth normalize first three heights to zero (their projections are noncollinear).

The three key circuit relations, padded with zeros, are

    λ₀=(-760,-208,628,340,0)        (quad 0123),
    λ₁=(-960,462,158,0,340)         (triangle 124 contains 0),
    λ₂=(1420,-950,0,158,-628)       (quad 0134).

Their height evaluations after normalization are

    λ₀·z=340 z₃,  λ₁·z=340 z₄,  λ₂·z=158 z₃−628 z₄.

All circuit identities are checked directly with exact integer arithmetic. In particular λ₁ proves the stated interior projection of point 0.

## Universal all-visible lower bound

If label 0 is strictly lower-visible, choose an exposing affine plane equal at 0 and strictly below 1,2,4. Their convex combination in λ₁ forces λ₁·z>0; hence z₄>0.

Suppose an all-visible height vector had M(z)<49. The heavy pair {2,3} weighs 44. Any additional label weighs at least 5, so this pair must be isolated by a strict downward cap. By λ₀ (positive class {2,3}, negative {0,1}), isolating {2,3} requires z₃<0. It follows that λ₂·z=158z₃−628z₄<0. This circuit has positive class {0,3}, negative class {1,4}; therefore no cap can contain 1,4 while excluding both 0,3.

Now pair {1,4} weighs 24. To stay strictly below 49, its cap cannot include label 3 (weight 25). Thus it must contain 0 by λ₂. But λ₀·z<0 also forbids a cap containing both 0,1 and excluding both 2,3. Since 3 is excluded, 2 must be included. The resulting weight is at least w₀+w₁+w₂+w₄=58, contradiction. Hence M(z)≥49 for every all-visible assignment, including coplanar height choices: strict cap implication needs no height genericity, and strict exposure still gives z₄>0. No enumeration or numerical optimization proves this lower bound.

## Exact physical upper witnesses and equality

The following strict affine cap witnesses use z=(0,0,0,-11,-9). A tuple (a,b,c,d) is the plane z=(a x+b y+c)/d, d>0. Every row's listed trace is checked by integer residual signs; duplicate witnesses are retained to associate a row to each pair.

    pair     trace          mass      (a,b,c,d)
    01       {0,1,2}      39        (2,4,-52,4)
    02       {0,1,2}      39        (2,4,-52,4)
    03       {0,1,3}      45        (-2,0,1,2)
    04       {0,4}        34        (2,-2,44,2)
    12       {1,2}        24        (0,2,-51,2)
    13       {1,3}        30        (-2,0,-29,2)
    14       {1,2,4}      43        (4,6,-98,8)
    23       {2,3}        44        (2,4,-99,10)
    24       {2,4}        38        (2,0,-1,2)
    34       {3,4}        44        (0,0,-9,2)

Thus all pair depths ≤45. At this hidden height, λ₂·z=3914>0, so its positive pair {0,3} cannot be included while excluding 1,4. It must include at least one of them, giving weight≥40+5=45. Hence M(z)=45. Label 0 is hidden because λ₁·z=−3060<0, i.e. above the triangle interpolation of 1,2,4. The other four are projected hull vertices (their affine circuit has two positive/two negative coefficients and 0 lies inside their hull), thus each strictly lower-visible.

For z*=(0,0,0,6,1) use separate exact witnesses:

    pair     trace          mass      (a,b,c,d)
    01       {0,1}        20        (-2,0,-3,10)
    02       {0,2}        34        (2,2,-27,2)
    03       {0,1,3}      45        (-2,0,1,2)
    04       {0,4}        34        (0,-2,37,2)
    12       {1,2}        24        (0,2,-45,2)
    13       {1,3}        30        (-2,0,-27,2)
    14       {0,1,4}      39        (-2,-2,52,16)
    23       {1,2,3}      49        (-2,2,-44,2)
    24       {2,4}        38        (2,0,-1,2)
    34       {3,4}        44        (-2,-4,41,4)

Each weighs ≤49. The plane with integer tuple (0,-2,37,62) selects exactly label 0, thus exposes 0; the four projected hull vertices are also lower-visible. The universal lower bound now establishes equality 49. (An exact singleton cap implies strict lower visibility: lower the plane intercept to the singleton's height, preserving all other strict exclusions.)

## Minimality and robustness

For at most three noncollinear projected sites, every label is a projected hull vertex. For four sites in convex projection position, all are likewise necessarily visible for any heights. With four sites and one projected interior label, there is a single 1+3 circuit. For every distinct pair, its exact two-label trace is a mixed circuit sign pattern, hence feasible at any height (the four affine residuals satisfy one linear relation; a mixed sign pattern realizes every right-hand side). Therefore all pair depths equal the endpoint weights, and a lower-visible height assignment preserves them. This shows minimality of five in this projected-general-position model.

Under small projection perturbation all three key circuit sign patterns, λ₀'s positive z₃ coefficient, λ₁'s positive z₄ coefficient, and λ₂'s positive z₃/negative z₄ coefficient remain strict (normalize first three heights as before). Hence the same logical lower bound on all-visible M is at least

    min(w₂+w₃+min_{i∉{2,3}}w_i,  w₁+w₄+w₃,  w₀+w₁+w₂+w₄),

which equals 49 at the stated weights. The hidden explicit strict witnesses persist by continuity; their maximum trace weight is 45 at the stated weights. These finite continuous expressions retain a positive gap near the given stock and positive weights. This is an open robust obstruction.

## Scope and relation to A4

The previous sign-preserving-convexification obstruction (Farkas) ruled out a stronger transformation of every projected crossing sign. The present example rules out even arbitrary height reoptimization while preserving the max weighted free pair depth on fixed projections. The exact flip theorem explains the mechanism: favorable 1+3 flips must eventually trade one heavy 2+2 diagonal against another, and all-visible constraints prevent both needed cheap traces from coexisting. It does not show that the global unrestricted infimum δ↓ differs from the all-visible infimum; changing projections can evade the local condition and these normalized values are far from the best known global upper construction.
