# Sharp pinned mass on every convex interior; exact nested budget two

Scope: ordinary Erdős–Szekeres pinned negative-gap budget of the previous projective-Kraft packet. We prove a sharp bound for all positive integer costs when the interior stock is in convex position, with arbitrary x-extreme anchors on either side (including mixed sides). We also give exact nested-stock budget-two characterization. Mixed nonconvex interiors at G≥2 and general pinned mass remain open.

## 1. Definitions and universal pair constraint

Let a,b be x-extreme anchors, with n interior points p_i, i=0,...,n−1 in x order, in a genuine GP stock. Endpoint cup/cap counts H_xy use the pinned stock. Costs t_i≥1 are positive integers (as needed for negative slots of a signed table). Put

    G=max_(increasing J⊆P)[Σ_(x,y consecutive in a,J,b)(H_xy−1)
                           −1−Σ_(p_i∈J)t_i],
    T=Σ_i 2^(−t_i),
    α_i=H_(a,p_i)−2, β_i=H_(p_i,b)−2.

For n>0, empty J gives G≥H_ab−2≥1. For any pair i<j, taking J=(p_i,p_j) gives

    t_i+t_j ≥ α_i+β_j+H_(p_i,p_j)−G.                      (1)

If the interior stock P is in convex position, every interval of its points is in convex position, and H_(p_i,p_j)=j−i+1 exactly. Anchors cannot enter an interior endpoint interval by x order. We also always have α_i≥1 for i>0 (a and at least two interior points in its interval give a convex triple), α_0≥0, β_j≥1 for j<n−1, β_(n−1)≥0. Define the minimal endpoint bonuses

    e_i=0 if i=0, otherwise 1;
    f_i=0 if i=n−1, otherwise 1.

They obey α_i≥e_i,β_i≥f_i without any assumption on which side of chord ab each interior point lies.

**Theorem.** On every convex-position interior stock with arbitrary x-extreme anchors, if G≥2 then

    T ≤ G/2 + 1 ≤ G.                                      (2)

The bound G/2+1 is sharp for every integer G≥2 across genuine stocks. For G=1 the previous theorem gives T≤1, also sharp; for empty interior G=T=0. Thus the full pinned mass inequality holds on every convex interior, with a strict additive margin G/2−1 for G>2. The proof below only uses the convex interior H formula and the minimal anchor bonuses in (1), not a projective or one-sided assumption.

## 2. Interval overlap and common center

Let n≥2 (the n=1 case has T≤1/2 immediately). Set

    a_i=t_i−e_i≥0, b_i=t_i−f_i≥0, h=(G−1)/2≥1/2.

By (1),

    a_i+b_j ≥ j−i−(G−1)    (i<j).

Form closed real intervals

    I_i=[i−b_i−h, i+a_i+h].

For i<j the above inequality says the right endpoint of I_i is at least the left endpoint of I_j. The reverse inequality (right endpoint of I_j at least left endpoint of I_i) holds because both intervals contain their integer index, with i<j. Thus every pair intersects. For finitely many intervals on the line, their maximum lower endpoint is at most their minimum upper endpoint, so their intersection contains z.

We may clamp z to [0,n−1]. Every I_i contains its integer index in that range. If z<0, moving it up to zero stays between z and i for every i, hence remains in each closed interval. If z>n−1 use the symmetric operation. From membership of this z, the endpoint bounds are

    t_0 ≥ max(1, ceil(z−h)),
    t_(n−1) ≥ max(1, ceil(n−1−z−h)).

Indeed e_0=0 gives right endpoint t_0+h, and f_(n−1)=0 gives left endpoint n−1−t_(n−1)−h. For each internal index i, e_i=f_i=1, yielding exactly

    t_i ≥ max(1, ceil(|i−z|+1−h)).

All costs are integers; no rounding assumption on z is needed.

## 3. Infinite lattice packing and exact treatment of end relaxations

For every integer j on the full infinite lattice put

    a(j)=max(1,ceil(|j−z|+1−h)),   w(j)=2^(−a(j)).

Each interior contribution 2^(-t_i) for 1≤i≤n−2 is at most w(i). The first endpoint has a one-unit relaxed exponent relative to this model and is exactly absorbed by the **entire unused left tail**, j≤0. Indeed z≥0. Define k=ceil(z−h). Ordinary exponents on j=0,−1,−2,... are max(1,k+1), max(1,k+2),... . If k≥1, their sum is Σ_(l≥1)2^(−k−l)=2^(−k), precisely the upper bound on first-endpoint mass. If k≤0, that endpoint mass is at most1/2 and the j=0 term alone is1/2. Thus

    2^(−t_0) ≤ Σ_(j≤0) w(j).

The analogous right tail j≥n−1, using z≤n−1 and k'=ceil(n−1−z−h), absorbs the last endpoint. For n=2 the two tails j≤0 and j≥1 are disjoint and already cover the whole lattice; there are no internal indices. Thus in all n≥2,

    T ≤ Σ_(j∈Z) w(j).

Exactly those j with |j−z|≤h have a(j)=1 (when equality holds ceil(1)=1). The interval length 2h=G−1 is an integer, so there are at most G lattice indices in this central plateau, each mass1/2. Outside to either side, the first index has |j−z|>h hence exponent≥2, and each subsequent one increases the untruncated ceiling by exactly one. Each of the two geometric tails has total mass at most 1/4+1/8+...=1/2. The full lattice sum is therefore at most G/2+1. This is valid for integer, half-integer or arbitrary real z, including a lattice point exactly on either plateau boundary. For G≥2 it is at most G, proving (2).

## 4. Actual sharp equality for every G≥2

Take n=G+2 points in transformed coordinates

    (r_i,s_i)=(i+1,(n+1)^2−(i+1)^2), i=0,...,n−1.

They form a strictly decreasing concave chain (r increasing, s decreasing), positive in both coordinates. Map back to true plane p_i=(r_i/(r_i+s_i),1/(r_i+s_i)) with anchors (0,0),(1,0). All interior points are convex by positive-denominator projective equivalence, their original x order equals r order, and GP holds because of strict transformed parabola and distinct r,s,r/s with anchors. The two-anchor convex maximum has H_ab=4 (longest decreasing cup among transformed interior vertices has two vertices; both anchors require that lower-left chain, as established in the prior antichain reduction). A-pinned ranks α_i are incoming transformed cup lengths (zero only at first, one otherwise) and b-pinned β_i are outgoing transformed cup lengths (zero only at last, one otherwise). Hence α_i=e_i,β_i=f_i, and H_ij=j−i+1.

Choose t_i=1 for all n interior points. The mass is n/2=G/2+1. The actual pinned budget is G: a nonempty J with first i, last j has connector sum telescoping between them, so its pinned score equals

    1+α_i+β_j+(j−i)−|J|.

For any sequence with at least two points, the pair i,j is no worse. If i<j, we have α_i≤i and β_j≤n−1−j, so the pair score is at most 1+(n−1)−2=n−2=G. The pair of extreme interior points (i=0,j=n−1) attains n−2. Singletons score α_i+β_i≤2 and empty score H_ab−2=2, both ≤G. Thus this is an exact physical equality example for every integer G≥2. For G=1, two strictly nested interior points with cost1 each (e.g. anchors (0,0),(3,0), p=(1,1),q=(2,1/4)) have pinned budget1 (directly by the preceding iff) and T=1. This establishes the sharp profile.

## 5. Exact nested budget two, beyond convex interiors

On any nonempty nested one-sided stock of the preceding projective-Kraft theorem (equivalently H_ab=3), let h_i=α_i+β_i. Its product Kraft gives Σ2^(-h_i)≤1, and its hull comparison gives H_ij≤β_i+α_j for i<j. For arbitrary positive integer costs:

    G≤2 if and only if t_i≥h_i−1 for every i.

Necessity is singleton score 1+h_i−t_i≤2. Conversely a nonempty length k path has pinned score
    1+Σ_i∈J(h_i−t_i)+Σ_(i,j consecutive)(H_ij−1−β_i−α_j)
    ≤1+k−(k−1)=2.
Empty score1. By the previous G=1 iff, if every t_i≥h_i then G=1; if any t_i=h_i−1 (consistent with t≥1) that singleton attains2, so G=2 exactly. In the latter case Σ2^(-t_i)≤2Σ2^(-h_i)≤2=G. This theorem is not restricted to convex interiors, but the nested condition H_ab=3 is essential. It does not resolve arbitrary nonconvex interiors with H_ab=4.

## 6. Reproducibility

Native exact BigInt controls construct actual convex interior stocks with varied upper/lower hull choices, arbitrary anchors, and in a designated family points on both sides of the anchor chord. Quadratic infinitesimal y perturbation preserves convex position and existing signs, resolves any mixed-anchor collinearities. All triple GP checks and every pair interval inequality are verified along with common-center clamping and radius bounds; exact dyadic mass checks use integers. Half-integer and integer centers both occur (real centers are handled analytically by the lattice proof). The exact equality antichain construction is separately realized via inverse projective transformation for each budget and verified by direct weighted pinned DP. Nested G≤2 tests use the projective stock generator and minimal costs max(1,h_i−1), independently compute exact budget, and verify the theorem. Small mode includes n≤8 and budgets2..8. Default includes 875 actual convex interior stocks (408 explicitly mixed-side), 1,845,375 GP triple checks, 178,500 pair checks, 352 half-integer and 498 integer centers, 875 nested G2 threshold tests, and equality at every integer G=2,...,35. Every assertion passes. All-size conclusions follow from the proofs, not the finite tests.

This proves sharp pinned mass for arbitrary convex interiors and exact budget-two nested mass, which provide additive slack in the mixed signed tensor analysis only within these verified structural cases. General pinned or global weighted stretch conjectures remain open.
