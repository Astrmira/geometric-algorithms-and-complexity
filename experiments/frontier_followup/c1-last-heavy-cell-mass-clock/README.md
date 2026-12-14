# C1: stop the spatial clock at the last heavy cell

An upper barrier for arbitrary samples and moving measures, not a resolution of the unrestricted same-input problem. It charges a **long, locally at-most-two-dimensional terminal information window**, rather than low occupancy of a particular ambient grid. It uses the column argument and weighted sample repair of note 67, §§2,4. The changes are a point-dependent grid depth and reuse of the same repair across unboundedly many radius classes.

## 1. A deterministic test

Normalize by similarity into the unit cube in three dimensions. Let μ be any Borel probability there, including a weighted finite sample. Write τ(ε) for the minimum number of support points hitting all open balls of mass at least ε. Take A=64, B=(4A+3)^3, η=ε/B, L=log₂(1/η), 0<ε≤1. Use half-open dyadic cubes Q_i(x) of side 2^{-i}, including the outer boundary in the final cell, i≥0. Almost everywhere put

    I_i(x) = -log₂ μ(Q_i(x)),    H(x) = last depth with I_i(x) ≤ L,
    a_i(x) = L − I_i(x).

If H is infinite (precisely the atoms of mass ≥η), set K(x)=0. Otherwise put

    K(x)=max( {0} ∪ {a_i : 0≤i≤H, a_i ≤ 2(H−i) + 6 log₂(a_i+2)} ).

Then for an absolute C,

    τ(ε) ≤ C ε^{-1} (1 + ∫ K dμ).                                    (1)

The bound holds for closed balls too: for a finite net a missed closed ball can be slightly enlarged to a missed open one. It does not need a bit bound, depth cutoff, doubling or uniformly dispersed support. On a finite sample use only positive-weight labels.

In particular if τ(ε) ≥ c ε^{-1} log₂(1/ε), then for ε sufficiently small depending on c a positive fraction (depending only on c) of the mass has a witness i with

    a_i ≥ c' L,   H−i ≥ a_i/2 − 3 log₂(L+2),
    (I_H−I_i)/(H−i) ≤ 2 + O_c(log L/L).

Indeed 0≤K≤L, so (1) forces a positive fraction above c'L, and I_H≤L. This must happen for **each** hard threshold, not necessarily on identical labels. Conversely if I_{i+h}−I_i ≥ (2+δ)h−D(x) for i+h≤H, δ>0, D≥0, then K=O_δ(1+D): substitute h=H−i and absorb the logarithm. This allows a genuinely linear bound even when the ambient-grid entropy cost of note 67 diverges.

## 2. Exposure at many depths

Call a cube heavy if its mass is ≥η. Select one support representative per terminal heavy cube (no heavy child), and all atoms of mass ≥η. They cost at most 1/η by disjointness. Every heavy cube contains a selected point: otherwise follow a nested infinite heavy path, whose intersection has mass ≥η by continuity from above and diameter zero. This also handles half-open cubes. For any ball missed by these points, with center c and radius R,

    |x−c| ≥ R−√3·2^{-h} whenever H(x)≥h,                            (2)

by the representative in Q_h(x).

Group radii by j≥1 if A2^{-j}≤R<2A2^{-j}, and j=0 if R≥A. At most B depth-j cells meet such a ball. For a heavy depth-j cube Q let U_Q be Q intersected with the union of all missed open balls of that class. This is Borel and contains no selected atoms. All its labels have H≥j. For h≥j,

    μ(U_Q ∩ {H=h}) ≤ C₀ η 4^{h−j}.                                   (3)

To see this, choose one witness x with H=h in each participating h-cell, and its missed ball. Put s=2^{-h}, d=|x−c|≥R−√3s≥R/2, u=(c−x)/d, and choose a signed coordinate direction e with u·e≥1/√3. Compare two witnesses of the same e and same transverse h-cell indices, ordering them so t=(x'−x)·e≥0. If t≥12s then w=x'−x has |w−te|≤√3s, |w|≤2t, |w|≤√3·2^{-j}≤√3R/64. Therefore

    |x'−c| ≤ d−u·w+|w|²/(2d) ≤ R−t/√3 + √3s + 2√3t/64 < R−√3s,

contradicting (2) for x' and the first ball. At most 14 axial indices occur per direction and transverse column, with 6 directions and 4^{h−j} columns. Within each h-cell the part with H=h lies in its light children, hence has mass ≤8η even if its parent is arbitrarily heavy. This proves (3).

## 3. Compress by mass, not physical depth

Bin the heavy cubes by b=floor(log₂(μ(Q)/η)). In each b take the inclusion-maximal such cubes P. They are disjoint within that bin, hence number ≤2^{-b}/η. Under each P the same-bin cubes including P form a single chain: two disjoint ones would already require mass ≥2^{b+1}η>μ(P). There are at most 2/η tasks (b,P) in total, even if a chain is infinite.

For P at depth i let V_P be the union of U_Q along that chain. A point x in V_P with K(x)<b must have finite H=h and

    2(h−i) < a_i − 6 log₂(a_i+2) ≤ b+1 − 6 log₂(b+2).

Summing (3) over such h and i≤j≤h, at most one Q per j, gives

    μ(V_P ∩ {K<b}) ≤ C₁ η 2^b/(b+2)^6 ≤ C₁ μ(P)/(b+2)^6.

Indeed the double sum through h=i+m is at most (16/9)4^m; a negative cutoff gives zero. Take w(x)=1+max({0} ∪ {b:x∈V_P for a task of bin b}). Its integral W is at most

    1 + ∫ K dμ + C₁ Σ_{b≥0} b/(b+2)^6.

Draw ceil(C₂ W/η) independent support points from w dμ/W. For each task with a=μ(V_P)/η≥1, thin samples in V_P independently with probability (1+b)/w(x). The retained count has mean ≥C₂ a(1+b), and conditionally on the count these points are independent μ conditioned on V_P. Since a<2^{b+1}, the usual VC ε-net tail for balls and the binomial lower tail give failure probability ≤1/(2a²) for hitting every ball of V_P-mass ≥η, for large absolute C₂ (note 67 §4). Equivalently one may use countably many rational balls at threshold η/2, approximating each open ball from inside, so failure events are measurable. On failure add a local deterministic net of size O(a log(2a)), with the same threshold convention. Expected extra cost is O(1) per task; independence across tasks is not needed. Every missed heavy ball has mass ≥η in some depth-j cube Q, all in its task's V_P, and is therefore hit. This proves (1).

## 4. Variable local dimension; all iid thresholds on one event

Suppose at μ-almost every nonatom the limit I_j/j=d(x) exists and is finite and strictly larger than two. No uniform convergence or gap above two is needed. A Euclidean local dimension limit gives the same dyadic limit: μ(Q_j)≤μ(B(x,2·2^{-j})), while the mass of points where that ball outweighs Q_j by a factor >j² is O(1/j²), summing bounded-overlap neighboring cells. Apply Borel–Cantelli. Then

    τ(ε) = o( ε^{-1} log(1/ε) ).

Indeed at a typical nonatom H≤O_x(L) and uniformly for i≤H, I_i=d(x)i+o_x(L). Thus a_i≥d(x)(H−i)−o_x(L), forcing K=o_x(L). Each atom eventually has K=0. Use dominated convergence.

More strongly, for one iid sequence from μ, almost surely along **every** choice of integer k=k(n) with n/k→∞, including data-dependent choices, the first n labels satisfy

    τ_n(k) = o( (n/k) log(n/k) ),                                     (4)

where balls must contain k labels counted with multiplicity, and nets use labels.

Here are details of the empirical transfer. Fix any β>0. Almost surely eventually every dyadic cell containing ≥β ln n sampled labels has empirical and true masses within a factor depending only on β. Condition on one label x and consider its nested ancestor cells. For dyadic integers m≥β ln n/2 up to n, the chance that some cell along this path has count in [m,2m] and mass <m/(Dn) is ≤(2e/D)^{m/2}: use the first such low-mass cell, which needs ≥m−1≥m/2 of the other labels. For mass >Dm/n use the last such cell, or their intersection for an infinite chain; its other-label mean is ≥Dm/2, so count ≤2m has probability ≤exp(−Dm/16) for D≥8. Missing cells give no event. Taking D sufficiently large in terms of β makes the union over n center labels and O(log n) bins summable over n. The factor 2D suffices.

First restrict to k≥b ln n with any fixed b>0. Use the transfer with β=b/B. On every empirically heavy path, true and empirical informations differ by O_b(1) down to and including the empirical H. Exhaust all but arbitrarily small μ-mass by finitely many atoms and a nonatom set on which d is bounded, bounded away from two and I_j/j converges uniformly (Egorov). On that set empirical H is O_b(L) for large L=log₂(Bn/k), with constants also depending on the set; empirical I_i=d(x)i+o(L) uniformly through H. For small fixed depths the true I_i are bounded there by monotonicity and the uniform bound at a sufficiently large fixed depth. The preceding K=o(L) argument is now uniform. The chosen atoms eventually have empirical mass ≥η by the strong law; the empirical fraction outside the selected set tends to its μ-mass. Use countably many such sets of vanishing exceptional mass and b=1,1/2,... . For k<b ln n use τ_n(k)≤n, giving normalized ratio ≤b+o(1). Let b decrease to zero. This proves (4).

## 5. A laminate missed by uniform dispersion

Take independent uniform binary digits of x,y at all levels and z at even levels only, with the other digits fixed to zero. I_j=2j+floor(j/2) almost surely, so the deterministic linear bound follows with δ=1/2,D=1 even for this singular law. Now also freeze the z digits at levels m²+1 through m²+floor(√m) for every m≥2. This costs O(j^{3/4}) bits through j, keeping dimension 5/2. At radius 2^{-m²−2} around any support point, all nearby support has z in an interval of width 2^{-m²−floor(√m)} since neighboring prefix slabs are separated by much more than the radius for large m. Uniform off-plane dispersion therefore fails at arbitrarily small scales. The density exponent at the ambient note-67 grid remains 5/2, not three, so its entropy deficit grows linearly in L. Both little-oh conclusions still hold. The theorem does not exclude schedules with long terminal windows of rate two or lower, including arbitrary free C1 inputs.
