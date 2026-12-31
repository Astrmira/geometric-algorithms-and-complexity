# Exact leading palette constant for finitely many critical non-L³ angular singularities

## Theorem (actual physical circular SPD repertoire)

Let T=R/Z, and let f be a probability density continuous on T\S for a fixed finite nonempty set S of angular points. On each of the two one-sided neighborhoods of each point of S, either f is bounded, or it obeys, as t decreases to zero on that side,

    f(x_j ± t) ~ c_j t^(-1/3) g_j(log(1/t)),   c_j>0.

Index the unbounded-form branches by j=1,...,J (the same x_j may appear twice). Each g_j is positive measurable regularly varying at infinity with index β_j, and bounded above and away from zero on compact subintervals of a common domain [s_0,∞). A branch of the displayed asymptotic form may have integrable cube; it need not diverge. Put G_j=g_j³ and

    H_j(T)=∫_(s_0)^T G_j(u)du,
    A_n=1+Σ_j H_j(log n).

Assume A_n→∞. Define

    M_n=n^(6/5) A_n^(1/5),
    w_(j,n)=c_j³ H_j((3/5)log n)/A_n,
    F_n(s)=2 Σ_j w_(j,n) f(s−x_j)^3,
    D_n=c_* ∫_T F_n(s)^(1/5) ds,

where c_*=[15^(1/5)Γ(6/5)]^(-1). The values of f at the singular points themselves do not matter. The function F_n may be infinite there or at the finitely many sums below; the displayed integral is well defined since f^(3/5) is integrable.

For P_n consisting of n iid points with density f, let E_n be the minimum actual strict circular SPD pair palette, and ν_n its maximum disjoint-window packing. Then

    E[E_n]/M_n − D_n → 0,
    E_n/M_n − D_n → 0 in probability,
    E[(E_n/M_n)^q] − D_n^q → 0 for every fixed real q>0.

The same conclusions hold for ν_n. The sequence D_n is bounded above and bounded away from zero. These statements do not require relative weights of different slowly varying branches to converge, and are an exact asymptotic formula even when those weights oscillate.

For one singular branch with A_n→∞, necessarily β≥−1/3. In that case D_n converges to

    c_* (2 c³ κ_β)^(1/5) ∫_T f(s)^(3/5)ds,
    κ_β=(3/5)^(3β+1) if β>−1/3,
    κ_β=1 if β=−1/3 and H(T) diverges.

For the simple critical density f(x)~c x^(-1/3), this is c_* (6 c³/5)^(1/5) ∫f^(3/5), and M_n~n^(6/5)(log n)^(1/5). The constant for a divergent critical modulation is thus a new limiting convolution with **atomic truncated cubic mass at the singular points**, not the infinite L³ functional of the integrable-cube regime. The coefficient 2 counts the two possible roles of the singular endpoint in the unordered-pair convolution; the factor 3/5 in the cutoff is a real local-density saturation threshold.

Only finitely many critical branches as above are covered. No formula for γ>1/3 power singularities, arbitrary nonregular modulation, fractal measures or noncircular ovals is asserted.

## 1. Common notation and regular-variation estimates

First Poissonize with intensity n f(x)dx, allowing real n→∞. Write T_n=log n, h=M_n^(-1), b=n³h², N_*=b A_n. Then

    n^6 h^5 A_n=1,    N_*(nh)^3=1,
    b=n^(3/5)A_n^(-2/5),   N_*=n^(3/5) A_n^(3/5)→∞,
    nh→0.

The standard uniform convergence theorem and Potter estimates for positive measurable regularly varying functions (see the integral-law precursor) give fixed polynomial upper and lower bounds on every G_j(T), and uniform bounded-factor comparison on [aT,AT] for any fixed 0<a<A. In particular

    T G_j(T)≤C [1+H_j(T)],   A_n≤C(1+T_n)^C,
    Σ_j [1+H_j(DT_n)]≤C_D A_n  for any fixed D>0.

For the first bound integrate G_j on [T/2,T]; for the last compare the portion from T to DT with T G_j(T), if D>1, and use monotonicity otherwise. The same estimates for bounded additive shifts show that a sum of G_j over an arithmetic grid of fixed positive step in [s_0,DT_n] is at most C_D A_n (replace each large grid point by the comparable integral over its unit neighborhood, then handle finitely many initial terms). These estimates also hold if H_j converges.

If H_j diverges and α=3β_j>−1, H_j(T)~T G_j(T)/(α+1) by the direct scaled integral v=u/T and Potter domination v^(α−ε) with ε<α+1. The finite initial interval becomes negligible since T G_j(T)→∞ in this case. If α=−1 and H_j diverges, T G_j(T)=o(H_j(T)): on every fixed multiplier interval [2^(-k),1], uniform convergence makes the scaled integral asymptotic to k log 2 times T G_j(T), for arbitrary fixed k. The ratio H_j(aT)/H_j(T)→1 for all fixed a>0 then follows by comparison of the difference with O_a(T G_j(T)). If α<−1 Potter gives finite H_j. Consequently, on every divergent branch,

    H_j((3/5)T)/H_j(T) → κ_(β_j)>0

with κ as in the theorem. Finite H branches contribute o(A_n). Since at least one branch diverges, the sum of w_(j,n) is bounded above and below by positive constants. Thus along any subsequence of n there is a further subsequence with all w_(j,n)→w_j and ∑ w_j>0. It suffices to prove the proposed mean formula along every such convergent-weight subsequence. The target functions then converge off the finite set S+S and their 1/5 powers are dominated by C Σ_j f(s−x_j)^(3/5), an integrable function. This also proves the asserted bounds on D_n, using max_j w_(j,n) bounded below for the lower bound.

We use the exact physical window description from the circular palette and uniform renewal theorems: a nonadjacent unordered pair {x,y} has open arc V_x+V_y modulo one, with V_x the open angular Voronoi interval. Write (a_x,b_x) for the true left/right half-gaps of x divided by h. Its start is x+y−h(a_x+a_y) and its scaled width ℓ=a_x+b_x+a_y+b_y. The sum x+y itself lies in the open arc. Adjacent pairs are free. Also ν≤E≤ν+1 and inclusion monotonicity hold in this physical model. Fix bounded local start-length rectangle [0,L]×[0,B], with L,B positive constants.

## 2. Unsaturated near-band marked sites

Define L_n=exp(−(3/5)T_n+sqrt(T_n)). Choose u_n→∞ with u_n≤T_n/4 and ∑ H_j(u_n)=o(A_n). Such a choice exists by taking the minimum of T_n/4 and the inverse level where 1+∑H_j equals sqrt(A_n) for all sufficiently large n; this continuous strictly increasing function tends to infinity. Put U_n=exp(−u_n). Then h≪L_n≪U_n→0. On each asymptotic branch retain first the angular band L_n≤t≤U_n. Distinct branch bands are disjoint for large n.

All O(h) neighborhoods of these bands are unsaturated:

    sup n h f(x) → 0,

and f(x+v)/f(x)→1 uniformly there for |v|≤C h and x in the band, any fixed C. Indeed the maximal polynomial-log factor times n h L_n^(-1/3) is at most a polynomial in T_n times exp(−sqrt(T_n)/3). Also h/L_n→0; the t ratio tends uniformly to one, the two log arguments have bounded difference and tend to infinity, and regular variation is uniformly convergent on compact multiplier ranges. The relative asymptotic error in the original branch density tends uniformly to zero as U_n→0. The same argument holds for either orientation of the branch.

We have the exact cubic mass to additive o(A_n):

    ∫_(band j) f(x)^3 dx = c_j³ H_j((3/5)T_n)+o(A_n).

In fact substitute t and s=log(1/t), use the uniform relative equivalence within the band, remove the initial H_j(u_n)=o(A_n), and compare the upper cut (3/5)T_n−sqrt(T_n) with (3/5)T_n. The latter difference is O(sqrt(T_n) G_j(T_n))=o(A_n), by §1. Enlarging bands by O(h) keeps their total cubic integral O(A_n), by the same uniform local comparisons or by enlarging the t interval by a fixed relative factor.

Call a near-band site eligible if its two scaled actual half-gaps (a,b) lie in [0,B]². By one-point Mecke and independent first-gap survival in the two disjoint angular directions, for any bounded measurable mark test φ(a,b) its mean marked sum over band j is exactly the integral of

    4 n³h² φ(a,b) f(x) f(x−2ha) f(x+2hb)
      exp(−n∫_(x−2ha)^(x+2hb) f(v)dv) dx da db

over x in that band and the mark square. This is the usual Poisson first-gap formula, valid for measurable f via differentiation of integrated intensity. On our bands the exponential tends uniformly to one and the adjacent densities have ratio one relative to f, so the normalized expectation is

    (1/N_*) E Σ_(near eligible band j) φ(a,b)
      = 4 w_(j,n) ∫_[0,B]^2 φ(a,b) da db + o(1).

For concentration partition into angular cells of width comparable to h (equal cells using ceil(1/h), for example). A site's eligibility and mark are measurable in a fixed O_B(h) enlargement of its own cell. Cell contributions are independent within a bounded number of colors because enlarged intervals in a color are disjoint. The absolute cell contribution is bounded by ||φ||∞ times N_cell 1{N_cell≥3}, where N_cell counts the enlarged block. For mean λ≪1, the first and second moments of this dominating variable are O(λ³) by its Poisson series starting at three. The λ's tend uniformly to zero for cells meeting the bands. Hölder over block length O(h) yields ∑ λ³≤C n³h² ∫_(enlarged bands) f³=O(N_*), using bounded block overlap. Hence the variance of the marked sum is O_(φ)(N_*): use independence within each color and the Cauchy–Schwarz bound across finitely many colors. Thus the normalized empirical mark measure has limit 4w_j times Lebesgue measure on the mark square along a convergent-weight subsequence, in probability against every fixed bounded continuous test. The total marked count's second moment is O(N_*²).

Now remove every eligible near-band site at circular distance ≤C_0 h from another eligible near-band site, with C_0 a large constant depending on L,B. Two such distinct sites being eligible force at least four actual points in their common O_(C_0,B)(h) neighborhood: in a local lift, the extreme left and right selected sites each require a distinct exterior immediate neighbor, in addition to the two selected sites. For cells containing removed sites use the same enlarged-block domination N_cell 1{N_cell≥4}, whose expectation is O(λ⁴) uniformly since λ=o(1). The total expectation is at most C λ_max∑ λ³=o(N_*). Hence removal changes every bounded normalized mark test by o(1) in probability and expectation. The retained sites are separated by >C_0 h; their marked empirical limit and second moment bound are unchanged. This retention is determined entirely within an O(h) enlargement of the near bands.

## 3. All omitted near eligible sites have negligible intensity

Fix a sufficiently small constant near-region radius η>0 around S, with disjoint neighborhoods. It can later depend on a compact set of allowed target starts. Let omitted sites in this region be those eligible but not retained in §2. We prove their expected total count is o(N_*).

Consider an asymptotic branch j, and set

    z_j=(nh)^3 G_j(T_n).

Polynomial upper and lower bounds give log(1/z_j)=(3/5)T_n+O(log T_n), and h≪z_j≪L_n. For t≤z_j simply count all sites on that side, without demanding eligibility. The standard local mass bound from the integral-law precursor is

    ∫_0^z f(x_j±t)dt ≤ C z^(2/3) g_j(log(1/z)).

It also follows by substituting t=zu and using Potter domination of powers of 1+log(1/u) against u^(-1/3). Consequently their expected total count is at most C n z_j^(2/3) g_j(T_n)=C b G_j(T_n)=o(N_*), by §1 and T_n→∞. This bound does not require knowing the opposite-side gaps.

For z_j≤t≤L_n, the nearby O(h) density is at most C times the local asymptotic profile, since h≪z_j and regular-variation comparisons are uniform. The one-site Mecke probability of both neighboring points within 2Bh is then at most C (n h f(x))²; this upper bound remains valid even if its right side exceeds one, by independent counts in the two directions. Thus the expected eligible count here is at most C b∫_(z_j)^(L_n) t^(-1) G_j(log(1/t))dt. After substitution this log interval has length O(sqrt(T_n)+log T_n) and G_j(s)≍G_j(T_n) there. Its integral is o(A_n), so the expected count is o(N_*). For U_n≤t≤η the same local probability bound gives C b[1+H_j(u_n)]=o(N_*). Any fixed part outside the asymptotic regime has bounded density and gives the same O(b) estimate. On a bounded side of a singularity, count all points within O_B(h) of it by O(nh)=o(N_*), which handles any singular opposite-side neighbors; elsewhere the density in a local O(h) block is uniformly bounded, yielding O(b)=o(N_*). Add the near-neighbor removal already bounded in §2 and the finitely many branches; the claim follows.

All omitted-site information needed here (eligibility, retained status) for x at distance ≤η from S is measurable from the process restricted to distance <2η from S for sufficiently small h. This fact will be used only to bound its interaction with macro-separated endpoints, not to assert independence of the omitted near sites.

## 4. Local limit away from the finite sum singularity set

Fix any compact K⊂T\(S+S), so its distance from S+S is some ρ>0. Choose the radius η in §3 much smaller than ρ and than the minimum separation of distinct points of S, e.g. ≤ρ/10. Consider windows with start in s_0+h[0,L] modulo one, scaled length≤B, for s_0∈K. Conditional on the entire near Poisson region d(x,S)<2η, retained near sites are fixed. For any such site x and its mark (a,b), a far partner y in this local rectangle must satisfy

    y = s_0−x+h(s+a+c) mod1,

where s∈[0,L] is the pair's scaled start coordinate and (c,d) the far half-gap marks, with a+b+c+d≤B. All possible y and their necessary O(h) neighbor blocks lie in a deterministic-length O_(L,B)(h) interval about s_0−x, away from the near region and at distance at least ρ/2 from S. By taking C_0 in §2 sufficiently large, these far intervals are pairwise disjoint for every pair of retained near sites, since x↦s_0−x is an isometry. Conditional on the near region they contain independent Poisson processes; the intervals' dependence on the near configuration causes no dependence in their independent remaining Poisson restriction.

Every eligible near-far pair so formed is actual nonadjacent: endpoints are macro-separated, with actual neighbor points on both sides within O(h), making adjacency impossible. Any far-site eligible determination for the local event is internal to its prescribed far interval because it needs two neighbors within 2Bh.

For a fixed half-open rectangle D⊂[0,L]×[0,B] of start and scaled length, the conditional expected number of partners from a retained site x in branch j is, by the one-point far Mecke formula and change of variable y↔s,

    (nh)^3 [ 4 f(s_0−x_j)^3 H_D(a,b) + o(1) ],
    H_D(a,b)=∫_{s∈[0,L], c,d∈[0,B]}
                      1{(s,a+b+c+d)∈D} ds dc dd.

The error is additive and uniform over s_0∈K, near x and marks in the square. The factor is 4 from the two independent scaled half-gap densities, selected factor n f(y), and location change dy=h ds. Uniform continuity and boundedness of f on a compact set away from S give f(y), f(y±2h mark)→f(s_0−x_j) uniformly, since |x−x_j|≤U_n→0. The local survival factors tend uniformly to one. This does not require f to be bounded below away from the singular points; it holds at zero-density locations as an additive estimate. H_D is a bounded continuous function of (a,b), by dominated convergence: on changing a+b, only a null set of (s,c,d) equals one of the rectangle's length boundaries.

If W_x is the total number of all emitted arcs from site x in the local rectangle, its conditional mean is O((nh)^3). Its conditional second factorial moment is O((nh)^4): two distinct eligible far partners force at least four actual points in their common far interval (each extreme requires its own exterior neighbor). This interval has Poisson mean O(nh), and E[N² 1{N≥4}]=O((nh)^4). Thus the probability of multiple emission from any retained near site, conditional and then averaged, is O(E[#retained]*(nh)^4)=O(nh)→0.

For finitely many disjoint rectangular tests D_r, sum the conditional means using the empirical limit of §2 and N_*(nh)^3=1. Along a subsequence w_(j,n)→w_j and s_0(n)→s_*∈K, they converge in probability to

    16 Σ_j w_j f(s_*−x_j)^3
                ∫ ds da db dc dd 1{(s,a+b+c+d)∈D_r}.

All four marks are nonnegative with sum≤B; integrating over their sum gives density ℓ³/6. The resulting local Poisson intensity is therefore

    Λ_(s_*)(ds,dℓ) = (4/3) F(s_*) ℓ³ ds dℓ,
    F(s)=2 Σ_j w_j f(s−x_j)^3.

To justify the conditional independent rare-emission Poisson limit, for PGF arguments v_r∈[0,1] expand each site's contribution as 1+Σ_r(v_r−1) E[W_(x,r)|near]+ error bounded in absolute value by C E[W_x(W_x−1)|near]. The total latter error is o(1) in probability by the estimate above, and the largest individual mean is O((nh)^3)→0. The sum of squared individual means is bounded by C #retained (nh)^6=o_P(1). The product of the independent conditional PGFs thus converges in probability to the independent Poisson PGF with the stated limiting means, by the logarithm estimate for small deviations from one. Conditional PGFs lie in [0,1], so the same convergence holds in expectation. This proves joint convergence of the rectangular counts. Their uniformly bounded first moments imply local tightness on the compact start-length rectangle; approximating continuous test functions by rectangular step functions gives marked point-process convergence. No global independence of all pairs is assumed.

We must show that *all* actual local arcs omitted by this retained near-far process contribute o(1) to local expected counts, uniformly in s_0∈K. A pair with an eligible endpoint in d(x,S)≤η has its other endpoint macro-separated from S, by the target sum restriction (the start offset is O(h)). It is not possible for two near endpoints to give such a target. Condition on the near region d(x,S)<2η. Every omitted eligible near site in that smaller radius has conditional expected far partners ≤C(nh)^3 by the same one-site far local estimate. The count of omitted sites in expectation is o(N_*) by §3, so this discarded local mean is o(1).

For a pair whose endpoints both have d(x,S)>η, both local density neighborhoods are bounded. If their distance exceeds 4Bh, two-point Mecke leaves disjoint witness neighborhoods, each needing two additional points; the positional sum constraint has Haar area O(h), so the expected count is O(n² h (nh)^4)=O(1/A_n)=o(1). If they are at distance ≤4Bh, both eligible sites force two exterior distinct witnesses in the local O(h) joined block; the probability is O((nh)^2). Simultaneously their positional difference and sum are constrained to O(h)-intervals, giving Haar area O(h²): the transform (x,y)↦(x−y,x+y) on the torus is a surjective degree-two homomorphism and preserves normalized Haar measure. Thus the expected count is O(n² h²(nh)^2)=O((nh)^4)=o(1). These bounds also hold across the angular seam by working modulo one with local lifts. All estimates are uniform in the base point.

Finally the retained local count has uniformly bounded second moment: conditional independence and the single-site bounds give conditional second moment ≤C[#retained (nh)^3 + (#retained)^2(nh)^6]. Its expectation is bounded by §2. Consequently the maximum contained-arc packing functional converges in expectation along local processes: on the retained process it is bounded by this count, and continuous at the limiting Poisson configurations with almost surely distinct endpoints and no block-boundary coincidences; discarded arcs change it by at most their count, whose expectation tends to zero. If Z_(n,L)(s) is the optimal actual packing wholly inside [s,s+Lh] modulo one, and j_L(c) the expected packing in [0,L] for the Poisson interval process of intensity (4/3)c ℓ³ ds dℓ, then along the convergent-weight subsequence

    E Z_(n,L)(s) → j_L(F(s))

uniformly on K. Indeed apply the local argument to any subsequence of base points converging in K, and use continuity and boundedness of F there, and continuity of j_L on bounded c intervals. The latter follows from the finite Poisson count and fixed conditional atom-location law on the bounded rectangle, including c=0. This completes the local argument.

## 5. No concentration of leading mass at S+S

The local proof alone is insufficient: the finitely many sum singularities may have large local intensities. We prove a uniform global expected packing tail. Let T_δ be a union of circular neighborhoods of radius C_1 δ around the finite set S+S, with any fixed C_1. Let ν_δ denote maximum number of disjoint actual arcs whose anchors x+y belong to T_δ. We claim

    lim_(δ↓0) limsup_(n→∞) E ν_δ / M_n = 0.

We give a direct dyadic physical packing proof. For a dyadic width H, consider actual packed arcs of width in [H,2H). Each endpoint has both true neighbors within 4H; call such points H-eligible. The anchor lies in the arc, and an arc has both endpoints within 2H of the anchor. Thus disjoint arcs in this width scale anchored in T_δ number at most C(δ/H+1), by the total length of its O(H) enlargement (the number of target intervals is fixed). This holds even for arbitrary large widths.

A tiny width cutoff can be imposed with negligible expected error. The density, by its polynomial log bound, satisfies f(x)≤C[1+d(x,S)^(-1/2)] almost everywhere, giving mass O(H^(1/2)) in any angular interval of length H. For H_min=n^(-D), D a sufficiently large fixed constant, the expected number of pairs of sample points within H_min is O(n² H_min^(1/2)) by two-point Mecke. Moreover E[N² 1{a close pair exists}]≤C(n⁴+n³+n²)H_min^(1/2), by bounding the indicator by the pair count and applying the same Mecke with remaining Poisson total count of mean n; N is total stock size. This is o(1) for D=20, for example. On the complementary event all physical windows have width≥H_min since original adjacent gaps are larger. Since total packing ≤1+N², omitting this rare event costs o(1) in expectation. Constant-size stocks can be handled with the same trivial envelope. Hence only O(log n) scales H≥H_min/2 need be counted.

We record true-site shell bounds for those scales. Partition circle into cells of size comparable to H, and enlarge each by radius 4H. An H-eligible site in its cell contributes at most N_cell 1{N_cell≥3}. Group cells by their distance z≈2^(-i) to the finite singular set S (z≥H, with a near shell containing all cells within a fixed multiple of H). There are O(z/H) cells in a shell since S is fixed. For z≫H in a branch's asymptotic region its enlarged-block mean is ≤C n H z^(-1/3) g_j(log(1/z)); if closest-side profile is bounded, use O(nH). For z≈H use the sharper near-seam mass bound of §3 on each side, giving the same total bound up to the finite sum of profiles. For cells a fixed distance from S use bounded density. Introduce fixed positive weights

    W_i=2^(-i)+Σ_j G_j(s_0+c_2(1+i))

up to fixed multiplicative constants and finitely many initial modifications, where c_2=log 2. Then the sum of enlarged-block Poisson mean cubes in shell z≈2^(-i) is ≤C n³ H² W_i. The 2^(-i) term accounts for bounded sides; it is important not to add one per small shell when A_n grows slower than log n. The polynomial/log-grid estimates of §1 give ∑_{i≤C_D log n} W_i≤C_D A_n and W_i≤C(1+i)^P for a fixed P. All constants allow the finitely many branches.

For m=1,2, E[(N_cell 1{N_cell≥3})^m]≤C_m λ³ for every λ≥0, not only small mean: for λ≤1 use its Poisson series, and for λ≥1 ordinary Poisson moments of order≤2 give O(λ³). Enlarged blocks have bounded overlap and a bounded number of disjoint colors, including circular wrap. If B_z counts H-eligible sites in shell z, independence within each color gives, with b_H=n³H²,

    E B_z≤C b_H W_i,
    ||B_z||_2≤C[b_H W_i+sqrt(b_H W_i)]≤C(1+b_H W_i).
    E[#all H-eligible sites]≤C b_H A_n.

Now fix small ε>0. First count packed arcs with both original endpoints within ε of S, anywhere in the target. At coarse scales H≥h their anchors all lie within 2ε of S+S, so their count is ≤C(ε/H+1), and the dyadic sum is O(ε M_n+log n). At fine scales H<h, classify each pair by its largest endpoint shell z. Since both endpoints lie within ε, z≤Cε for all sufficiently large n (as h≪ε). Anchors lie within O(z) of S+S; disjoint count in each such shell is bounded by C z/H, since z≥H. The actual eligible-pair count is at most B_z Σ_(w≤z) B_w (a constant factor harmless). By Cauchy–Schwarz its expectation is at most

    C(1+b_H W_i)(1+log n+b_H A_n).

Expand this expression. Besides the main term b_H² A_n W_i, all mixed/additive terms have total o(M_n) over O((log n)²) truncated shell-scale indices: b_H≤n^(3/5) and A_n,W_i are bounded by fixed log powers. Thus the only remaining expected sum is bounded by a constant times

    Σ_(H<h, z≤Cε) min(z/H, b_H² A_n W_i).

Write H≈h 2^(-j), j≥0, and z≈2^(-i). Divide by M_n, use n^6 h^5 A_n=1, and bound by the tail of the **convergent** double series

    Σ_(j≥0, i≥I(ε)) min(2^(j−i), 2^(-4j)(1+i)^P),

where I(ε)→∞ as ε→0. For each j the terms i≤6(1+j) sum to O(2^(-4j)(1+j)^(P+1)); the rest sum to O(2^(-5j)). These yield absolute convergence. Therefore the normalized expected disjoint count of near-near arcs has limsup at most ω(ε)→0, including the coarse bound. This step uses actual disjoint arc lengths and actual local triple counts, not independence of pair windows.

For the remaining packed arcs at least one original endpoint y has d(y,S)≥ε. Coarse scales H≥h contribute O(δ M_n+log n) by the support bound from the start of §5. At fine scales H<h, for n large H≪ε. Consider all H-eligible ordered pairs with y outside the ε-neighborhood and anchor x+y in T_δ. If d(x,y)>8H the two actual eligibility witness neighborhoods of radius 4H are disjoint and contain no other selected fixed endpoint, so two-point Mecke factors their eligibility probabilities. The inner integral over y for fixed x, including its selected factor n f(y), is bounded by C_ε δ n³H²: its allowed position lies in T_δ−x, of length O(δ), and on y's local macro-away neighborhood the density is bounded by a constant depending on ε. Each side-neighbor existence probability is at most C_ε nH, even if this bound exceeds one. The other (arbitrary) x integral is the one-point Mecke expectation of all H-eligible sites. Its bound just proved is C b_H A_n. Thus the expected separated-pair count is at most C_ε δ b_H² A_n. If d(x,y)≤8H, both sites and their O(H) neighborhoods are macro-away from S (distance≥ε/2 for large n); two distinct exterior neighboring witnesses in their joined O(H) block are necessary. The selected positional area is O(H), even ignoring target, and conditional witness probability is O_ε((nH)^2). Hence their expected count is O_ε(n⁴ H³). Summing fine scales gives respectively

    O_ε(δ n^6 h^4 A_n)=O_ε(δ M_n),
    O_ε(n⁴ h³)=o(M_n).

This is a legitimate upper bound for disjoint arcs, as the number of all eligible pairs bounds any disjoint subset. The argument includes a near endpoint paired with any other endpoint, not just those near a singularity. It also treats pairs crossing angular seam via the circular distance and local lifted witness block.

Combining the two parts, for each fixed small ε,

    limsup_n E ν_δ/M_n ≤ ω(ε)+C_ε δ,

where ω(ε)→0. First take δ→0 at fixed ε, then ε→0. This proves the claim, with no hidden assumption about pairwise independent extremes or uniform local intensity at the sum-singularities.

## 6. Global mean and exact constant

Work along any subsequence with w_(j,n)→w_j. Let F(s)=2Σ_j w_j f(s−x_j)^3. Fix L>0 and a small δ>0. Partition the scaled circle of length M_n into full blocks of length L and a possible remainder. Use “good” full blocks whose base points are at distance≥δ from S+S; we may additionally ensure their entire angular interval lies at distance≥δ/2 for large n. The expected sum of their optimal contained-arc packings, divided by M_n, tends to

    (1/L)∫_{d(s,S+S)≥δ} j_L(F(s))ds.

This follows from uniform local convergence on that compact set and ordinary Riemann sums for continuous functions off the finitely many removed intervals. A last remainder block not near S+S has bounded expected packing by the same local upper bound; otherwise include it in the target tail. For lower bound the union of these good disjoint within-block packings is global disjoint. For upper bound, any maximum global packing loses at most the number of cuts (floor(M_n/L)+1) arcs not contained in any one block: each such open arc has at least one boundary in its interior, and disjoint arcs cannot share an interior cut. The union of within-block packings of bad blocks is disjoint and all its anchors lie within 2δ of S+S for large n, so §5 bounds its normalized expected count by a function tending to zero with δ. Hence

    (1/L)∫_{d≥δ} j_L(F) ≤ liminf Eν/M_n
      ≤ limsup Eν/M_n ≤ (1/L)∫_{d≥δ} j_L(F)+1/L+o_(δ)(1),

where o_(δ)(1) is uniform in fixed L (the tail uses width 2δ for sufficiently large n).

For every fixed c≥0 the uniform renewal theorem computes j_L(c)/L→c_* c^(1/5): the greedy earliest-finish interarrival survives t with probability exp(−c t^5/15), and by the renewal strong law and uniform integrability its mean packing rate is c_*c^(1/5). On the compact d≥δ, c=F(s) is bounded, so monotone Poisson coupling to the maximal c gives uniform integrable domination of j_L(F)/L for L≥1 (the same exponential renewal-count tail as in the uniform theorem). Take L→∞ at fixed δ, then δ→0. Since F^(1/5)≤C∑ f(s−x_j)^(3/5) is integrable, the local integral tends to ∫_T F^(1/5). We obtain

    Eν(P_(Pois nf))/M_n → c_*∫_T F(s)^(1/5) ds

along this subsequence. The corresponding target D_n tends to that value by dominated convergence. Every subsequence has a convergent-weight subsubsequence, so Eν/M_n−D_n→0 on the original full sequence. As ν≤E≤ν+1, the same holds for the palette mean. No stationarity of f, and no global weak convergence of a growing interval point process, are used.

## 7. Fixed sample size and all moment limits

For m=(1±a)n with fixed 0<a<1, A_m/A_n→1 and w_(j,m)−w_(j,n)→0. Indeed the log arguments shift by a bounded additive amount, so the differences of all H_j are O(G_j(T_n))=O(A_n/T_n), uniformly over the finite branch list. The same argument holds at (3/5)T_n. Consequently D_m−D_n→0 by the integrable bound

    |F_m(s)^(1/5)−F_n(s)^(1/5)|
      ≤ C Σ_j |w_(j,m)−w_(j,n)|^(1/5) f(s−x_j)^(3/5).

Couple these Poisson counts to fixed iid n by the common iid sequence and use physical inclusion monotonicity. Poisson tail errors are exponentially small after the deterministic quadratic stock envelope, as in the uniform renewal theorem. The two bounds have factors M_m/M_n→(1±a)^(6/5). Taking a→0 and using boundedness of D_n gives the exact fixed-n mean relation in the theorem.

The physical distribution-free self-bounding theorem gives Var(ν_n)≤18 n Eν_n and for every fixed p>0 E[E_n^p]≍(E E_n)^p. Since Eν_n≈M_n≫n, the normalized relative variance tends to zero. Chebyshev and E_n−ν_n∈[0,1] imply E_n/M_n−D_n→0 in probability. A higher fixed moment p>q provides uniform integrability for the q-th powers. Since D_n are bounded, the claimed normalized mean power difference tends to zero, even if D_n do not converge. This proves the all-moment formula.

## Attribution and scope

Dependencies (earlier frozen proof packages in this research line):

- c4_palette_circle_rotation_final/proof.md: exact physical nonadjacent Voronoi-sum arcs, open interval packing and palette difference.
- c4_uniform_circle_renewal_constant_final/proof.md: uniform exact renewal constant, local continuous packing functional and cut-boundary sandwich.
- c4_circle_l3_density_constant_final/proof.md: actual circular convolution constant for integrable cube; this theorem is genuinely outside that regime.
- c4_circle_critical_modulation_integral_final/proof.md: previous exact order (not constant) and regular-variation local mass estimates/shell summation.
- c4_circle_distribution_free_self_bounding_final/proof.md: variance and fixed moment control.

The new proof establishes the precise saturation cutoff, the near-site marked concentration followed by conditional independent far emissions, and the vanishing sum-singularity packing tail even for multiple critical branch singularities. It does not presume any universal multifractal exponent law.
