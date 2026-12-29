# Four-site fixed-phase-cell lemma and a smaller exact branch

This is an ordinary geometric strengthening of the seven-point angle-chart machinery. It is **independent of the size of the seven-point atlas** and does not itself improve the global 2.12 lower bound. It supplies a smaller branching primitive for future higher-ratio exact searches.

## Fixed half-cycle by a finite order lemma

Let 0,1,2,3 be four sites in a strict projection order in convex position, with distinct chord directions in normalized coordinates [0,1]. Their increasing-triplet signs in lexicographic order are necessarily one of ++++, ----, ++--, --++ (the other allowed one-change patterns have a site inside the triangle of the other three). For each positive triangle ab,ac,bc have increasing line directions and each negative triangle decreasing directions. Let x_d denote a chord direction. The six chord directions thus have a known partial order. Define rank(i,p)=1 if x_i precedes x_p and 0 otherwise.

Take two distinct partitions (i,t),(p,r) into opposite pairs of chords, allowing either ordering of p,r. All orientation comparisons within U=x_i−x_p+rank(i,p) and V=x_r−x_t+rank(r,t) are known, since the compared chords share an endpoint. Their normalized midpoint phase is

    z=x_i−x_t+x_p−x_r+rank(i,p)−rank(r,t)=2(α−β)/π.

**Claim:** For each of the four orientation patterns and twelve choices of oriented arc pair, its particular z interval lies wholly in either [-2,0] or [0,2]. In particular the appropriate j∈{-1,0} in z∈[2j,2j+2] is fixed by the four-site order, not by metric deformation.

**Proof by exact finite exhaustion.** Build six-direction comparison partial order from the four triangle signs and take transitive closure. Among the four relevant chord directions enumerate the 24 permutations compatible with that partial order. Any direction assignment in [0,1] belongs to one of these order simplices. A linear functional on 0≤x1≤x2≤x3≤x4≤1 has extrema at its five step vectors, so computing integer z on those vectors suffices. The standalone checker `c4-four-site-phase-cell-replay.js` exhausts four patterns, 48 arc cases, 104 compatible permutations and 520 step vectors. All resulting intervals satisfy the claim. Their multiplicities:

| Triplet signs | [-2,0] | [-1,0] | [0,1] | [0,2] |
|---|---:|---:|---:|---:|
| ++++ | 8 | 1 | 1 | 2 |
| ---- | 2 | 1 | 1 | 8 |
| ++-- | 7 | 0 | 0 | 5 |
| --++ | 5 | 0 | 0 | 7 |

The exhaustive output records the actual quartet of chord labels for every case. This is a valid upper/lower interval for the real directions even if some of these linear orders are not geometrically realizable. Further global comparisons can only shrink it. A seven-point check may look up the four-pattern table after relabeling each convex quad; lookup covers all arc orders.

## Sharp absolute-difference phase bound

For equalizable arcs U,V in radians, the existing cotangent proof yields

    sin²(α−β) ≥ sin²((U−V)/2) + G/(G−1)² ⋅ sin²(U−V)/(sin U sin V).

The elementary product identity gives sin U sin V ≤ (1+cos(U−V))/2=cos²((U−V)/2). Hence

    sin²(α−β) ≥ [(G+1)/(G−1)]² sin²((U−V)/2).

With ρ=(G−1)/(G+1), normalized arc lengths u=U/π, v=V/π and q=z−2j∈[0,2], this implies

    |u−v| ≤ (2/π) asin(ρ sin(πq/2)).

This is sharper than a bound on the difference using only the worst angular-displacement constants. The right side is concave on q in [0,2]: for θ=πq/2 the second derivative of asin(ρ sin θ) is −ρ(1−ρ²)sin θ/(1−ρ²sin²θ)^(3/2)≤0. In particular the two endpoint tangents give the exact rational linear constraints |u−v|≤ρ q and |u−v|≤ρ(2−q). Interior upper tangents are available by rational outward arctangent and square-root bounds, just as for the half-angle bank.

## Three-way phase branch, with all four ratio bounds in the near branches

For any upper G<3 the log-sinc concavity argument in `c4-seven-refined.md` gives sin² phase ≥ G/(G−1)² (w−1)²/w if max(U,V)/min(U,V)≥w>1. The same holds for their two complementary arcs π−U and π−V: they also become equal, and complementing both shifts each midpoint by π/2 modulo π, preserving sin² phase. For a rational 0<d<1/2 certified by

    sin²(πd) < G/w ⋅ ((w−1)/(G−1))²,

split only into the following three closed children:

1. q≤2d, and all four inequalities u≤w v, v≤w u, 1−u≤w(1−v), 1−v≤w(1−u).
2. 2d≤q≤2−2d, with no extra ratio constraints.
3. q≥2−2d, and the same four inequalities as child 1.

Because each child has nondecreasing phase interval union [0,2], this covers the entire possible geometry. The near-end groups satisfy |sin phase|≤sin(πd), so failure of any of their four ratio constraints would contradict the strict certified inequality. Each row is linear in the original 67 nonnegative chart coordinates; the constant terms are carried by the coordinate equal to one. Unlike the previous five-child branch, the reciprocal and complementary constraints are applied together in every near-end branch, and no empty distant-phase intervals must be revisited. The analytical result is unconditional for any such four-point order and G<3. Its effectiveness on the remaining hard classes at larger G is a separate numerical discovery question requiring exact leaf certificates.

Run `node c4-four-site-phase-cell-replay.js` for the complete integer enumeration. This proof does not use protected external materials or any numerical solver. It does not assert that restricted case lower bounds transfer to the full atlas.
