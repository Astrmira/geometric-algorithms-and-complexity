# A4 — exact physical LP price transfer for arbitrary finite downward-cap families

This is an add-only strengthening of the previously completed A4 equivalence T2215/A0910, not a second solution of that historical equality. See dot-research/abc/2026-12-30-T2215-a4-original-K3-downward-pair-depth-equivalence/A4-downward-depth-exact-K3-equivalence.md and main notes/132_research_frontiers.md §A4. The old proof already established the bipolar slope-interval and physical inversion construction, but its reverse local guarantee assumed b<1/4 and only bounded the realized LP from above. Two new observations yield an exact nonlinear price law with no small-value restriction.

## Theorem

Let d≥2, P a finite set of at least three distinct points in R^d with a fixed vertical coordinate z, and C a nonempty finite indexed family of closed downward halfspace traces on P (normal has positive vertical component, hence z≤a x+b·w+c for x∈R, w∈R^(d−2)). Each cap is a proper subset of P. Assume **every two distinct points of P belong together to some cap**. Equivalently, in the abstract cover where candidate p serves precisely those rows C for which p∉C, no two candidates cover all rows. Every cap is proper, so the abstract unit-cost fractional optimum W_P is finite. Write its integral optimum K_P (necessarily at least 3). Then there is a genuine **shared-site** Euclidean single-source navigation instance in R^d, with all sites simultaneously candidates and targets, such that

    K_phys=3,
    W_phys = min{ W_P, 3−2/W_P }
           = W_P                  if 1≤W_P≤2,
             3−2/W_P              if W_P≥2.                 (1)

The reciprocal price is exact, not solely a fractional feasible upper or a prescribed candidate-row restriction. The same price pair is realizable by integer Euclidean coordinates in strict general position if desired, and by rational points in the hyperbolic unit ball after a small common scaling. No new statement about the optimum of unrestricted A4 or B2 is being made.

Consequently, if arbitrary weighted downward support P has a cap of mass≤b<1 containing every pair (a possibly different cap for each pair), then the finite cap family gives W_P≤1/(1−b), hence actual K=3 and W≤1/(1−b). This strengthens the earlier reverse realization's b<1/4 threshold to all b<1, although the previous b<1/4 result already sufficed to prove G_3=3(1−δ_down) in dimension three. Formula (1) is the substantive new exact LP statement. In particular, no separation theorem or prescribed U-only covering triple is needed. For W_P>2 the physical stock may have smaller integral value than the abstract system; e.g., all n singleton-complement rows on a projected convex polygon force abstract K_P=W_P=n, but give physical K=3,W=3−2/n.

## 1. Strict traces, cap slopes, and the clipped dual median

For every cap translate its intercept upward by a sufficiently small amount so every finite input comparison is strict and its trace unchanged. Properness guarantees a nonempty strict exterior. If vertical limiting halfspaces are included, first shift to make all finite comparisons strict, then tilt the normal slightly to have a positive vertical component and divide to graph form. Empty caps cause no issue. All indexed copies can be retained even if some traces agree. The following argument only uses finite strict traces.

Let x≥0 and y≥0 be optimal primal and dual solutions of the abstract LP. Explicitly,

    min Σ_p x_p,      Σ_{p∉C} x_p≥1   for every cap C;
    max Σ_C y_C,      Σ_{C:p∉C} y_C≤1 for every p.

Feasibility and finite-dimensional LP duality give both prices W=W_P. W≥1 because a nonempty row sums over a subset of candidates; the family is nonempty by the pair property and feasibility implies |P|≥3. Define ν_C=y_C/W, a probability on indexed caps, and θ=1−1/W. Then

    Σ_{C:p∉C} ν_C≤1/W,      Σ_{C:p∈C} ν_C≥θ.              (2)

Fix the horizontal coordinate x. For each p let a_p^- and a_p^+ be the least/greatest x-slope a_C among the caps containing p. These extrema exist; every p occurs in some pair cap. The closed intervals [a_p^-,a_p^+] have pairwise intersections, since a shared pair cap supplies a common slope value. Thus

    L_0=max_p a_p^- ≤ U_0=min_p a_p^+.

At a label achieving L_0, every cap containing it has a_C≥L_0, so ν(a≥L_0)≥θ by (2). At a label achieving U_0, ν(a≤U_0)≥θ.

Choose any weighted median m of the finite slope distribution ν, with ν(a≤m),ν(a≥m) both at least 1/2. Clamp it to the common closed interval:

    t=min(U_0,max(L_0,m)).
    h=min(θ,1/2).

If t=m both inclusive masses are ≥1/2. If m<L_0, the left inclusive mass is ≥1/2 and the right inclusive mass ≥θ by the L_0 property. If m>U_0 the symmetric U_0 property holds. Consequently ν(a≤t),ν(a≥t)≥h, including the case L_0=U_0 and/or a large atom at t. Write A=ν(a<t), B=ν(a>t), Z=ν(a=t). Since A+Z,B+Z≥h and 2h≤1, split the tied total Z into a left amount q and right Z−q so both A+q,B+Z−q≥h. For example q=max(0,h−A) satisfies q≤Z and A+q≤1−h. Distribute this q among the tied indexed cap masses without requiring a cap's mass to be indivisible. When W≥2, h=1/2, so the two final masses equal exactly 1/2.

Now create **two** trace-preserving variants of every cap C, replacing its x-slope by a_C±ε_C, with ε_C>0 sufficiently small. The already strict incidence on the finite support is preserved. If a_C≠t, also require ε_C<|a_C−t|; if a_C=t, the two variants lie on opposite sides of t. Choose the split dual mass between them as above: for nontied cap rows keep all mass on either variant, and for tied cap rows assign an amount to each. All masses over the variants still project to the original ν_C. Each label p has min slope≤t≤max slope, so one retained variant containing it has slope strictly below t and another variant containing it has slope strictly above t; this holds even if both extrema equal t. Dual mass need not be positive on the probe variant.

Apply the affine shear z'=z−t x to P and the cap system; each variant becomes z' < a x+b·w+c with a≠0, and retains its exact original trace. From now on write P and cap parameters in the sheared frame. Every label has both-sign probes, and the probability ν' on these variants splits into two sign masses each ≥h. Zero-dual-weight rows were retained, so the pair-containment property remains true.

## 2. Shared-site physical realization (credited old construction and new same-side domination)

Let B_0=max_C ||b_C||, with norm zero in dimension 2. Choose a stretch M≥1 so

    M min_C |a_C| > 8(1+B_0),

then choose η>0 so every ||η(x/M,w)||, |η z'|, and |η c_C| is at most 1/32. Both choices are simultaneous over finite support and variants; in d dimensions use the norm of the entire horizontal vector, not an unqualified coordinatewise bound. Define actual points with source zero by

    v(p)=(1+η z', η x/M, η w),
    u(p)=v(p)/||v(p)||²,
    T(C)=(1,−M a_C,−b_C)/(2(1+η c_C)).

All denominators are positive. These are precisely points of R^d. The following strict comparison statements suffice; no constraint is needed on arbitrary unused same-side T comparisons. Recall u serves t iff 2u·t>||u||².

(a) Every U site serves every U site. In inverted coordinates this means 2v(p)·v(q)>||v(q)||². The left side is at least 2[(31/32)^2−(1/32)^2], the right side at most (33/32)^2+(1/32)^2. The inequality is strict.

(b) u(p) serves T(C) iff p lies strictly outside cap C. Indeed, after inversion,

    2 v(p)·T(C)−1 = η(z'−a_C x−b_C·w−c_C)/(1+η c_C),

whose sign is nonzero and correct by the strict trace.

(c) No T serves any U: ||u(p)||≤32/31, whereas ||T(C)||≥M|a_C|/[2(1+η c_C)]>8/(2·33/32)>2·32/31. Cauchy gives strictly negative coverage margin for T→U.

(d) Two T of opposite a sign do not serve each other. Their numerator dot product is 1+M² a a'+b·b' < 1+B_0²−64(1+B_0)²<0.

(e) **New**: every T of a given sign lies in a tight cone around the corresponding signed second-coordinate axis. Its transverse numerator vector is (1,−b) and the ratio of its norm to |M a| is strictly below 1/8. Thus the inner product of normalized directions of two same-sign targets is greater than or equal to (1−1/64)/(1+1/64)=63/65>1/2. Pick a shortest actual T point of that sign, denoted t_σ (ties arbitrary). It serves every same-sign target T', since ||T'||≥||t_σ|| and

    2 t_σ·T' > ||t_σ|| ||T'|| ≥ ||t_σ||².

Both sign classes are nonempty by the probes. This domination is why there is no need for an all-U covering triple in the new theorem.

Distinct p give distinct U by affine injectivity and inversion; U and T differ by their norm bounds. Duplicate T coordinates imply identical parameter triples (their first coordinate recovers c, ratios recover a,b) and identical sign and trace. Deduplicate such T if necessary, combining their assigned dual masses. All comparisons, traces, and the two side masses remain correct. The resulting union of U and T is the actual same point stock; no auxiliary candidate or target is suppressed.

Two U sites jointly miss a pair cap by (b). Mixed u(p),T(C) jointly miss the opposite-sign probe T(D) containing p, by (b),(d). Two T miss every U by (c); no singleton can cover either. Thus K_phys≥3. Conversely one arbitrary U and the two shortest t_± serve all actual U and T by (a),(e). Hence K_phys=3.

## 3. Exact fractional optimum

Upper bounds: Use the abstract optimal x on the U sites, zero on T, to obtain W_phys≤W; all U targets get weight W≥1 and T rows match abstract complements. Alternatively use x/W on U (total 1), and give each t_± weight 1−1/W. Every U receives total one, and every T receives at least 1/W from the U candidates plus 1−1/W from its shortest same-side T. Hence

    W_phys ≤ min(W,3−2/W).

For the reverse inequality use the normalized variant mass ν' from §1. Set g=min(W,2), z=1−g/W≥0. Give the actual T **target rows** dual weights g ν' (adding duplicates as above), and give any one U target row dual weight z; other U rows have zero dual weight.

Each U candidate serves at most ν' mass 1/W among T by (2) and exactly all U; its dual column load is at most g/W+z=1. Each T candidate serves no U and only T of its own sign by (c),(d); each sign total ν' mass is at most 1−h, hence load at most g(1−h)=1. (If W≤2, h=1−1/W and g=W; if W≥2, h=1/2 and g=2.) Thus this is a feasible physical dual of objective

    g+z=g+1−g/W
       = W                  for 1≤W≤2,
         3−2/W              for W≥2.

Weak duality matches the two physical primal bounds and proves (1). Notice a candidate T is an actual LP column, not an artificially prohibited choice; its entire dual bound comes from real strict same-side/opposite-side geometry. The identity holds for any real finite caps, their arbitrary projected/hidden support, and dual weights with atoms or zeros.

## 4. Rationality, strict general position and hyperbolic transfer

All strict finite cap incidences can first be represented by nearby rational P and cap coefficients. This preserves the abstract 0/1 LP exactly, not approximately. A rational abstract LP admits rational optimal primal and dual solutions. Choose t as the clamped median of rational slope values, split mass rationally, and choose rational positive sufficiently small variants, M,η. Then the actual sites are rational, and one common denominator scaling gives integer sites. All comparisons used by the primal and dual certificates and by the three-choice/no-pair argument are strict. Small generic rational perturbations therefore preserve the exact integral and fractional optimum, while avoiding any finitely many nontrivial incidence/equal-distance polynomial degeneracies in the actual output stock. A common integer scaling again preserves every required Euclidean comparison.

For a hyperbolic unit-ball instance, scale the finite rational Euclidean stock by a sufficiently small positive rational s, so all scaled sites lie in the open unit ball. In the Poincaré metric the comparison from source zero is

    d_H(su,st)<d_H(0,st)
    iff ||u−t||²/(1−s²||u||²)<||t||²
    iff 2u·t−||u||² > s²||u||²||t||².

Every finitely many required strictly positive Euclidean margins remains positive in this exact formula for small enough s; negative margins are still negative. Therefore the actual same primal and dual certificates and integral triple/pair failures persist. No assertion is made about an independent hyperbolic upper bound on G_3 or about higher K.

## 5. Relation to the original A4 equality and controls

The previous T2215/A0910 equivalence G_3=3(1−δ_down) for Euclidean dimension three remains valid and already closed that named equivalence. Its upper direction (origin separation only on W<3/2, handling the W≥3/2 boundary separately) is unchanged. The new result is the exact cap-complement LP price transfer for every finite all-pair cap family, plus an explicit three-site physical cover even outside the older b<1/4 regime. In particular, the abstract cap family need not itself admit any U-only triple covering every cap complement. This is not a numerical evaluation of δ_down or of all-K A4 gap.

The companion verifier independently starts from finite strict rational caps and exact abstract primal/dual certificates, implements the clipped median, splitting, two-side dominance, and all ordered physical comparisons by rational/integer arithmetic. It checks every actual two-site selection fails, the explicit mixed triple covers, and all primal/dual row/column loads exactly. The theorem is vector-norm independent of ambient dimension, but the original A4 use is d=3. 
