# C1: a movable-rank inverse theorem for arbitrary free ball witnesses

No supporting variety is assumed. The issue is not whether a tiny generic jitter raises the evaluation rank (it usually does), but how much simultaneous freedom a logarithmically hard construction can allow. We obtain a hard residual on which almost every 14-tuple has full rank **under every independent allowed displacement**, and a single-threshold analogue using 25 labels without any bit restriction. An arbitrary number of separate local patches is possible at a quantified fragmentation cost.

Use the 14-column row
$$
 d(p)=(1,x,y,z,x^2,xy,xz,y^2,yz,z^2,xq,yq,zq,q^2),\quad q=x^2+y^2+z^2 .
$$
The two geometric inputs are the [Darboux integrated theorem](../c1-darboux-closure/README.md) and the [rank ≤12 pointwise theorem](../c1-darboux-rank-obstructions/README.md). Put H=ceil(log₂(2N)), J=log₂(2H). Constants may depend on fixed bit exponents, format, hardness and band parameters.

## 1. Independent uncertainty cells

Give label i a nonempty cell U_i in Cartesian three-space. Cells are arbitrary bounded-format semialgebraic sets: a bounded number of Boolean operations on a bounded number of bounded-degree polynomial sign tests. They need not be congruent, convex, disjoint, or positive-volume. Define two kinds of bad tuples, of **distinct indices**:

* mode 1: 14 labels admitting representatives u_i∈U_i for which det[d(u_i)] vanishes;
* mode 2: 25 labels admitting representatives for which the 25 by 14 matrix has rank ≤12.

Equivalently the cells of the tuple can all be met by a common Darboux zero set, or respectively by the common zero locus of **two linearly independent** Darboux forms. A label must have a single representative satisfying both equations in mode 2.

**Counting lemma.** On n labels let M be the largest number of cells met by a locus of the specified kind. For h=14 or 25 respectively, the number of bad unordered tuples is at most
$$
                         C M n^{h-1}.
$$
No precision assumption is needed here.

Indeed, normalized equations are covered by finitely many charts with h−1 real parameters. For one equation set a nonzero coefficient to one. For two, use an invertible two-column minor to put those columns of the coefficient matrix into identity form by row operations, leaving 24 entries. On every chart the condition that the locus meets U_i is a bounded-format semialgebraic condition in the parameters by real quantifier elimination in fixed dimensions. For instance the common three local coordinates can be eliminated with the bounded-degree projection construction of [rational §4](../c1-uniform-rational-meridians/README.md), or directly by the real closed field theorem with the input coefficients treated as extra parameters. Thus m labels realize at most O((1+m)^(h−1)) distinct hit patterns, by the [Basu–Pollack–Roy sign-condition bound](https://arxiv.org/abs/math/0603256). This counts zero signs as well. The use of the dual shatter bound here is the fractional Helly mechanism of [Matoušek](https://doi.org/10.1007/s00454-003-2859-z); the quantitative argument follows.

If M<h there is nothing to count. Otherwise fix a witnessing locus for each bad tuple. Sample labels independently with probability 1/M. A given bad tuple survives with **no other sampled hit of its own witness** with probability at least M^(−h)(1−1/M)^(M−h) ≥ M^(−h)/4. Each such surviving tuple is a different realized pattern even though witnesses need not be unique. If m is the sample size,
$$
 E[(1+m)^{h-1}]=\sum_{j=0}^{h-1} S(h,j+1) (n)_j M^{-j}
                  =O_h((n/M)^{h-1}),
$$
by the Stirling numbers of the second kind and falling factorial moments, since n≥M. Comparing expectations proves the lemma.

**Stripping.** In each prescribed disjoint patch of size n, repeatedly remove all remaining labels met by a locus meeting more than n/t labels there, t≥1. Fewer than or equal to t groups are removed in a patch. In its remainder of size m, the number of bad tuples is O((n/t)m^(h−1)). In particular if m≥δn and m≥h their fraction is O(1/(δt)); an empty tuple population is harmless. Each removed group, with independent representatives chosen once, has the indicated rank bound. This conclusion does not involve query locations.

## 2. Hard ranges and sound proxies

At each integer k under consideration let arbitrary designated original ball traces T of size ≥k on the same N labels require at least c(N/k)H labels to hit. The original labels themselves may have arbitrary coordinates. A fixed disjoint patch partition and cells are used. Assume for each designated T there are a patch P, a subset C_T⊆P∩T of size at least ρk (0<ρ≤1), and a lifted linear test f_T, negative for membership, such that
$$
 f_T(u)<0\quad(i\in C_T,\ u\in U_i),\qquad
 f_T(u)\ge 0\quad(i\in P\setminus T,\ u\in U_i).
$$
Here f is linear on (1,u,||u||²). There is **no requirement** on the remaining members of T or on other patches. Neither equality of proxy and original traces nor preservation of the full k hits is required. For a finite proxy group, zero outsiders may be made strictly positive by a small constant shift preserving all strictly negative hits. Without outsider safety an inner mass condition alone would not suffice.

For example, in a single patch take U_i closed balls about p_i of arbitrary rational radii e_i≥0. For a designated open ball B(z,R), it suffices that at least ρk labels have ||p_i−z||+e_i<R and every outsider has ||p_i−z||−e_i≥R. One can instead shrink R independently for each witness to meet both inequalities. In particular with common e the gap between the ⌈ρk⌉-th nearest distance and the nearest outsider need only exceed 2e; a small margin between the very last insider and first outsider is immaterial. The ball chart also allows oriented ellipsoids, boxes, or clipped cells using the displayed general condition.

Let R be the union of the patch remainders after stripping, and call a designated T residual if at least ρk/2 of its chosen core remain in R. Every nonresidual T has ≥ρk/(2t) core labels in one removed group of its patch. So nets on those groups at threshold ⌈ρk/(2t)⌉ hit all nonresidual T using only original indices. No factor for the **number of patches** is paid. For residual T, use only the original traces restricted to R; let their minimum hitting size be a_k. It is always bounded by O(|R|H/(ρk)) by the ordinary bounded-VC strong-net theorem (or zero if there are none).

## 3. Inverse conclusions

**Mode 2, one threshold.** No precision condition. The removed groups together cost O(tN/(ρk)) by their pointwise linear nets. Consequently if t/ρ=o(H), then
$$
                 a_k\ge(c-o(1))(N/k)H,\qquad |R|=\Omega(\rho N).
$$
In a single patch with fixed ρ, take for instance t=√H. We retain a positive fraction of labels supporting full logarithmic hardness at core threshold ⌈ρk/2⌉, on which all but O(1/√H) of the 25-tuples always have rank at least 13. More sharply one can take t a sufficiently small **constant times H** for fixed ρ, retaining c/2 and exception fraction O(1/H). This is rank ≥13, not full rank.

**Mode 1, one polynomial band.** Assume all k∈[N^a,N^b], 0<a<b<1, have the stated hardness with one fixed collection of cells and patches. Require that the cell descriptions have rational coefficient bit budget ≤N^A for fixed A. The equations meeting each removed group are not required to have such a presentation initially. By [simultaneous CAD](../c1-uniform-rational-meridians/README.md) applied to its one shared normalized equation and one local representative per label, choose representatives of uniformly bounded algebraic degree and O(N^A+1) logarithmic height per coordinate. For groups ≥√N this is polynomial in their size. The integrated Darboux theorem applies to those algebraic representatives: its only rational-input step is the strict separator margin in [quadratic closure §2](../c1-uniform-all-quadrics/README.md). For clarity, a positive optimal margin with coefficient box constraints is attained at a vertex of the six-variable linear program. The defining six constraints involve at most six labels. Their entries generate a bounded-degree field, so Cramer's rule and the elementary height bound of rational §4 give a positive margin ≥2^(−O(N^A+1)). Use this smaller margin instead, and bounded-degree algebraic coefficients can be represented by their integer polynomial and isolating rational interval of the same order of bit length (root separation follows by the same height bound on differences). This works also at the singular-section step. Alternatively all the simple spectral chambers already operate on algebraic descriptions.

For **arbitrarily many small groups** an extra observation is essential: discard from the cost calculation groups with size <ρN^a/(2t), as no such group can pay for a nonresidual T. For t/ρ=o(J^(1/64)), every group that matters therefore has size ≥N^(a/2) for large N, so the preceding polynomial-height argument applies to all of them. Summing costs over k in the band, each local threshold appears O(t/ρ) times. The total cost for nonresiduals is
$$
                 O\left(\frac{t}{\rho}\frac{N H^2}{J^{1/64}}\right).
$$
Hence when t/ρ=o(J^(1/64)), for all except a set of thresholds of harmonic weight o(H) we have
$$
                       a_k≥(c-o(1))(N/k)H .
$$
Indeed the 1/k-weighted sum of the losses normalized by (N/k)H is O(Ht/(ρJ^(1/64))); apply Markov with the square root of the relative bound. In particular |R|=\Omega(\rho N). For a single patch and constant ρ, taking t=J^(1/128) leaves a positive fraction of the original labels still logarithmically hard at a 1−o(1) fraction of the logarithmic band and with all but O(J^(−1/128)) of its 14-tuples having nonzero determinant **for all choices in their cells**. With connected cells each such determinant even has a fixed sign. Taking a small constant times J^(1/64) instead gives O(J^(−1/64)) bad fraction at the cost of retaining c/2 on a fixed positive harmonic fraction.

**Local version.** In either mode with ρ fixed, the union R can be further limited to patches with remainder m≥δn for sufficiently small fixed δ: move the other remainders into an exception pool of size ≤δN. Hit residuals drawing ≥ρk/4 core labels there using original ball nets at cost O(δNH/(ρk)), and keep the remaining residuals at core threshold ⌈ρk/4⌉ in the retained union. They still require at least (c/2)(N/k)H in the little-o regimes above, with robust fraction 1−O(1/(δt)) **within each retained patch** of size ≥h after stripping. Small retained patches with <h surviving labels cannot supply the required core for large k. Thus if a construction localizes a constant proportion of every witness in one of arbitrarily many patches, it cannot hide the rank obstruction merely by using different approximate sheets in each. If witnesses disperse across s patches, taking ρ proportional to 1/s records that loss explicitly.

## 4. What this excludes

For example, if some fixed δ>0 guarantees that **every** subfamily of ≥δN cells has at least a fixed positive fraction of bad 14-tuples, then no hard band with fixed ρ and a single patch can have a residual of size ≥δN once t tends to infinity. For an unconditional contradiction at every fixed hardness constant it suffices to assume this density for each fixed δ>0 (the lower bound on bad fraction may depend on δ). The mode-2 version applies even to a single hard threshold. Taking singleton cells recovers exact rank tests; positive-volume cells make the obstruction insensitive to small generic perturbations. For instance centers independently jittered by <e from a common Darboux locus typically have rank 14, yet every 14-tuple of their radius-e cells is bad. Full logarithmic band hardness would then need witnesses violating the stated one-sided margin condition.

No condition on **all** free samples has been proved: they may have very narrow necessary margins, disperse across proposed patches, or possess dense robust subproblems. This inverse theorem alone does not settle free C1.

The [exact control](check.py) evaluates the isolation and moment formulas at finite parameters and gives 48 distinct rational points of rank 14 whose radius-1/512 cells admit simultaneous rank 9. This checks the distinction between nominal and movable rank, not a lower-bound instance.
