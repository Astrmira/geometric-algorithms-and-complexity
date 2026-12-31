# C1/C2: tame center-locus phase classification via one-dimensional envelopes

Ordinary 3D balls, genuine center restrictions, strong nets selecting original labels. Packet 177 established the sharp full-log pointwise/compact critical-window profile when the allowed centers contain a nonflat C² two-dimensional patch, and linear upper on plane centers. Here combine it with an improved sublog upper for one-dimensional center paths, hence a complete **full-log versus sublog** criterion for any fixed o-minimal definable center locus. No full C1 same-sample polynomial-width window or C2 bit bound follows.

## 1. Statements

Let c:I→R³ be a fixed C¹ path on a real open interval I, possibly unbounded. Suppose there is an integer s≥1 such that each affine plane section of this path has at most s connected components in its parameter inverse image. (An inverse image equal to all I counts as one component, not infinitely many.) One may also use a finite family of such paths and fixed isolated centers, with finite constants multiplied.

Let λ_s(m) denote the maximum length of an order-s Davenport–Schinzel sequence on m labels (no consecutive repetition, no alternating subsequence of two labels of length s+2); put λ_s(0)=0. Define for R=N/k≥1
\[
 B_s(R)=\max_{1\le m\le\lceil4R^2\rceil}\frac{\lambda_s(m)}m .
\]
Every N-point actual stock has a strong net hitting all its k-heavy balls centered on the path, with **unrestricted radii**, of size
\[
                       O_s(R[1+\ln B_s(R)]).                 \tag{1}
\]
Constants are independent of stock, k, path derivatives, radius, and location, once s is fixed. In particular this is O(R) for s≤2, O(R[1+ln α(R)]) for s=3, and o(R ln R) for every fixed s as R→∞ (α is an inverse-Ackermann function; replacing R by a fixed polynomial in its argument changes α by at most a constant). Formula (1) is a rigorous upper, not a claimed matching lower for s≥3.

A fixed set Σ⊂R³ definable in an o-minimal expansion of the real field admits the following dichotomy.
- **Full profile:** if Σ contains an open 3D region or a local embedded nonflat C² two-dimensional patch, then its restricted-center extremal H_Σ(N,k) has the unrestricted ordinary 3D sharp profile
\[
                 (1+o(1))N(1-e^{-\ln R/k}),\quad R\to\infty,
\]
and the original compact critical-window same-sample conclusion transfers.
- **Sublog:** otherwise Σ is contained in a finite union of affine planes together with a fixed definable set of dimension at most one. For some fixed integer s and constant depending on Σ, H_Σ(N,k)=O_Σ(R[1+ln B_s(R)]). In particular H_Σ(N,k)/(R ln R)→0; this forbids a positive fraction of the sharp full logarithmic profile in both the critical regime k~ln R and the higher-threshold regime k/ln R→∞.

The alternatives are exclusive. In the second case H_Σ(N,k) is at least floor(R) if Σ is infinite (choose disjoint tiny balls centered at any finite bank of distinct allowed centers), but we do **not** assert the sharp general order is linear for all definable curves. Finite Σ instead admits a net of size at most its cardinality, selecting one nearest actual label per center.

## 2. From physical balls to a generic finite bank of score functions

For an actual data label p set \(f_p(t)=|p|^2-2p\cdot c(t)\). Ball membership at parameter t and radius r is exactly \(f_p(t)<r^2-|c(t)|^2\). Allowing all thresholds h∈R only enlarges the abstract score-range space; every true ball trace remains one of its ranges.

We may analyze the auxiliary continuous functions \(g_p(t)=f_p(t)+\delta_p\) for a sufficiently small generic vector of constant real offsets δ_p. This does not physically perturb sample points or centers. On finite data the family of original physical ball traces is finite. For each nonempty trace choose a true witness center t and radius r and then choose a strict score threshold representing the same trace: move h=r²−|c(t)|² slightly downwards for an open ball, slightly upwards for a closed ball. Finitely many included/excluded values ensure this preserves the trace and all its signs become strict. For an open ball choose the change also smaller than r²; then the new true radius squared stays positive. (Empty traces needn't be represented at k≥1.) The same finite strict trace signs at the chosen t,h survive every sufficiently small δ. Thus any net on the labels for the expanded auxiliary threshold range family hits all original physical ball traces.

Choose generic δ within this small open offset box so that no two auxiliary functions are identical, every equality of two has nonzero derivative of their difference, and no three functions meet at a common point. To justify existence without an algebraic genericity assumption: for each fixed pair, f_p−f_q is C¹ on I, and its set of critical values has Lebesgue measure zero by the one-dimensional Sard theorem (or the elementary derivative-small interval covering argument on countably many compact subintervals). The offsets for which δ_q−δ_p hits this null set have measure zero by the linear projection/Fubini argument. An identical pair after translation would be entirely critical, so is excluded. For each distinct triple, the image of the C¹ map t↦(f_q(t)−f_p(t), f_r(t)−f_p(t)) has planar measure zero (Lipschitz on each compact subinterval). Requiring the two corresponding independent offset differences to lie in this image is again a null condition. Take the finite union. If using finitely many path pieces, offsets can be chosen simultaneously and one may split off finitely many piece endpoints as separate centers. These steps require no bound on their magnitudes outside I.

The equality g_p(t)=g_q(t) is an affine-plane restriction on c(t), since the data labels are distinct physical points and the coefficient of c is −2(p−q)≠0. By the stated section-component condition and the generic simple-root property, each pair has at most s roots on I, all crossings. No triple equality means at any lower envelope break only two functions change roles. All auxiliary ranges still have uniformly bounded VC dimension: their membership inequality is affine halfspace in the labeled 4D feature (p,|p|²+δ_p), with coefficient of the last coordinate fixed positive and variable c(t),h. In particular a standard O(q/t ·ln(2q/t)) strong net exists on any q-label substock at threshold t. No incidence structure of the abstract offsets beyond this is used.

## 3. Potential lower envelope cells and exact conflict occurrence

For any nonempty sampled subset S of the N labels, take its lower envelope \(\min_{p\in S}g_p(t)\). Its maximal open intervals of constant active label give a sequence of labels, with no consecutive repeats. An alternating subsequence of two labels of length s+2 would force at least s+1 crossings of their two functions by continuity and strict winning on interval interiors, impossible. Thus there are at most λ_s(|S|) such intervals. Between breakpoints the winning label is strictly below all others in S. The open intervals can extend to either endpoint of I (including infinity). Isolated tangency ambiguities cannot occur by the simple-root condition. For the empty sample, use one sentinel cell I with no actual active label.

Define all possible **potential cells** by an active label i, an open interval (a,b)⊂I with left/right endpoints either boundaries of I or crossing parameters of g_i with a particular neighboring label, and a defining set D comprising i and these left/right neighbors (neighbors may repeat or be absent). Keep only those candidates which are genuine maximal active interval cells in the envelope of D itself. This is a finite family because pairwise roots and labels are finite. A candidate's open interval, active label and defining set are uniquely determined whenever it appears in some envelope: the crossing pair at any finite endpoint within I is unique by absence of triple equality. Define the conflict set C as all labels j with \(g_j(t)<g_i(t)\) somewhere on (a,b). By candidate definition C∩D=∅. For the sentinel cell set D=∅, C=P.

For every sample S the candidate appears exactly when D⊂S and C∩S=∅. Necessity follows since active interval is genuinely below all sampled others, and finite left/right endpoints are actual changes with the uniquely defined neighbors. For sufficiency, D⊂S makes the indicated interval active against its defining neighbors, and absence of conflicts means no other sampled function can win there. Nor can such a function tie inside without being below in some nearby interior point, by its simple crossings. The defining neighbors become strictly better immediately outside the finite endpoints, so maximality of the indicated cell is maintained. At domain endpoints no other extension is possible. The sentinel condition is precisely S empty.

For a Bernoulli inclusion probability p∈(0,1), a candidate with d=|D|≤3 and m=|C| appears with probability p^d(1−p)^m. Compare to Bernoulli p/2:
\[
 { \Pr_p(\text{cell})\over\Pr_{p/2}(\text{cell})}
  =2^d\left({1-p\over1-p/2}\right)^m
 \le 8 e^{-p m/2}.                                          \tag{2}
\]
The empty-sample sentinel satisfies the same inequality. This is the usual local sample-repair exchange, proved here directly without assuming a global arrangement bound.

Every auxiliary threshold range at any t disjoint from S is {j:g_j(t)<h} with h≤min_S g (unless S empty). If t belongs to an open envelope cell, all labels in that range conflict with its active envelope interval. If t is a breakpoint, choose either adjacent open interval: strict below of every label in the range at the common endpoint implies strict below at nearby interior parameter values by continuity, so all those labels belong to the corresponding conflict set. The sentinel covers the empty S case. A k-heavy missed range is therefore entirely contained in one cell's conflict list, of size at least k, and can be hit by a strong VC epsilon net on that conflict list at absolute threshold k. This proof includes arbitrary original distance ties through the finite strict representative step, as well as actual query parameters at envelope transitions.

## 4. Improved logarithm-of-envelope-complexity upper

Write B=B_s(R). For bounded R the standard finite VC bound already gives (1); constants may depend on s. We can therefore suppose R exceeds a fixed large threshold s-dependent. Take a Bernoulli sample S of labels with
\[
 p=\min\{1,C(1+\ln B)/k\}
\]
for a sufficiently large absolute C. If p=1, selecting all labels costs O(R[1+ln B]) as desired. Otherwise p k=C(1+ln B)≥1. For each appearing cell of S with m=|C_cell|≥k choose a local standard VC net on its conflict list at threshold k, costing O((m/k)ln(2m/k)). Add them to S. By §3 this gives a true strong net on original labels, for every sample outcome.

For x=m/k≥1, A=p k≥1, the product \(x\ln(2x)e^{-Ax/2}\) is ≤absolute constant·e^{-A/4} (bound x ln(2x)e^{-x/4} uniformly, as in §2 of 178). By (2), summing potential cells and local costs yields
\[
 \mathbb E_p(\text{total local cost})
   \le O(e^{-p k/4})\,\mathbb E_{p/2}\!\left[\#\text{cells}\right].   \tag{3}
\]
We now bound this random envelope complexity without evaluating λ at N.

There is a crude bound λ_s(m)≤1+s m(m−1) for fixed s. Indeed every consecutive transition between distinct labels is associated to one pair; if the same unordered pair occurs in too many consecutive transitions, restrict the sequence to that pair and delete adjacent repeats to obtain a forbidden long alternation. Thus each pair accounts for at most s (or any fixed O(s) bound sufficient here) of the consecutive transitions. This proves the stated crude O_s(m²) bound. In particular B≤O_s(R²) and ln B=O_s(ln(2+R)). Consequently pN=C R(1+ln B)≤R² for R sufficiently large (with C fixed). Under probability p/2 the sampled size X is binomial of mean μ≤R²/2. For X≤ceil(4R²), envelope length≤BX (plus one for X=0). For X>4R², the crude O_s(X²) bound and the binomial exponential-moment tail give
\[
    \mathbb E[X^2\mathbf1_{X>4R^2}]=O((1+\mu^2)e^{-cR^2})=O(1).
\]
For a direct verification, use \(\mathbf1_{X>T}\le e^{X-T}\) with T=4R², and differentiate the binomial mgf twice to get \(\mathbb E[X^2 e^X]\le O((\mu+\mu^2)e^{(e-1)\mu})\); then absorb the negative T exponent. Thus expected number of cells is O(BpN+1) (the empty sentinel is included). In (3), \(B e^{-pk/4}=B e^{-C(1+\ln B)/4}=O(1)\) when C≥4. Hence total expected net size including S is O(pN+1)=O(R[1+ln B]). Existence by averaging proves (1), with all constants uniform for the prescribed s.

The standard DS estimates give λ₁(m)=m, λ₂(m)=2m−1, λ₃(m)=Θ(m α(m)), and for every fixed s, λ_s(m)/m=m^{o(1)} (indeed much smaller). Applying the estimates up to m≤ceil(4R²) gives the claimed sublog and s≤2, s=3 special bounds. For reference, Seth Pettie, Sharp Bounds on Davenport–Schinzel Sequences of Every Order, JACM 2015, https://arxiv.org/abs/1204.1086 (primary paper, sharp fixed-order asymptotics). We only use the standard upper estimates, not a new DS sequence result. The log-of-overhead improvement came from choosing the larger sample p and controlling the binomial tail, not replacing a bound on λ_s(N) by an unsupported monotonicity assertion.

## 5. Fixed tame center loci: complete full-log criterion

A fixed definable one-dimensional set in an o-minimal expansion of the real field can be partitioned into finitely many C¹ definable parameterized arcs and finitely many points (C^p cell decomposition). For each such path the definable family \(\{t:a_0+a\cdot c(t)=0\}\), parameterized by (a₀,a)∈R⁴, has a uniform finite bound on the number of connected components of its fibers (uniform finiteness via cell decomposition). Thus some finite s works for all finitely many arcs; possible intervals of equality are allowed in the assumption of §1 and removed for the fixed stock by generic offsets. No uniform bound depending solely on dimension of the center set is asserted. Standard reference Lou van den Dries, Tame Topology and O-minimal Structures (Cambridge, 1998), or T. L. Loi, O-minimal structures, Theorem 2.10 (uniform finiteness, C^p cell decomposition), https://maths.anu.edu.au/files/CMAProc43_Loi1.pdf . The only o-minimal facts used are these finite smooth decompositions, uniform finite component counts, and ordinary dimension/closure.

Take the union of the nets (1) for all arc pieces; here each query has its center in **one** such piece, so the absolute threshold k is unchanged. For finitely many isolated centers choose one nearest data label per center (any tie representative works because every nonempty centered ball contains all minimum-distance labels). This handles all radii. Finite number of affine planes adds only O_Σ(R) by the exact plane-center feature halfspace reduction from 177. Thus the asserted sublog upper holds for any center locus contained in fixed finitely many planes and a fixed ≤1D definable set.

For general definable Σ take a finite C² cell decomposition. A three-dimensional cell contains an open set, in which a genuine curved surface patch can be chosen. A connected two-dimensional cell with zero second fundamental form everywhere lies in an affine plane by the normal-map/connectedness argument in 177. Otherwise it contains a point with nonzero second fundamental form, to which 177 applies. If every 2D cell lies in a plane and there is no 3D cell, the remaining finitely many cells form a definable set of dimension at most one. This proves exhaustive cases.

The cases genuinely exclude one another: the union of finitely many planes and a ≤1D definable set has empty 3D interior; if a definable curved C² patch has nonzero second fundamental form on a small open subpatch, each plane intersects it with empty relative interior (an open plane piece there would have zero second fundamental form). Plane intersections are relatively closed; the closure of the lower-dimensional definable remainder still has dimension ≤1 and empty relative interior in the two-dimensional definable subpatch. A finite union of these relatively nowhere dense sets cannot cover that subpatch. Equivalently the cell decomposition argument forces some nonplanar 2D patch if not contained in the stated finite planar+curve union. For a nondefinable curved patch inside a definable center locus, (177) still applies directly; the sublog case cannot contain one by the mutually contradictory lower/upper critical-scale profiles, so the criterion itself is not restricted to definable patches.

In the full-profile case, 177 realizes the main b=1 thm:profile on actual balls centered on that curved patch, with localized sample and arbitrarily narrow positive radius band; hence the unrestricted leading upper is attained and the compact critical-window same-stock conclusion holds. In the sublog case, B_s growth as above gives bound o(R ln R), ruling out the same leading profile at k∼c ln R and k≫ln R. At small k where the unrestricted leading profile saturates N≪R ln R, no assertion about asymptotic optimal fraction follows merely from this sublog bound. The distinction is the presence or absence of genuine full logarithmic order, not the complete exact threshold profile for every tame set in the sublog branch.

## 6. Independent conjecture (not proved)

**Tame one-dimensional center linearity.** For every *fixed* definable center set of dimension ≤1, all actual R³ ball strong nets have size O_Σ(R) without any radius restriction. Together with 177 and the finite-cell classification, this would give an exact linear-versus-full-log phase dichotomy for all infinite fixed definable center sets in R³ (the finite sets are bounded by their size). The result above reduces the possible nonlinearity to an exceptionally small DS-related window but does not prove this conjecture. A nonplanar tame analytic center curve requiring any unbounded growing factor would refute it and reveal a genuinely intermediate geometry. The general envelope proof does not exploit the geometric coupling of the linear score coefficients with the ordinate |p|², so there is substantial room for a new mechanism. Separate discovery-stage idea: if definability is dropped, wild smooth center paths may support full-log banks by embedding increasingly small center families at disjoint scales; that possibility is not excluded by (1), since such a path can have unbounded affine plane oscillation count and the geometry may need extreme radii.

## 7. Scope and checks

Native controls use a nonplanar piecewise affine center path with genuine rational centers and rational data, generic tiny offsets, exact finite original ball trace preservation, exact candidate-cell appearance criterion over every sampled subset, and conflict coverage at virtual envelope breakpoints plus true ball representative traces. They validate the finite identities and coverage independently, but not the asymptotics, which are analytic. No claim of novel general DS bounds, o-minimal decomposition theorem, or full new lower combinatorics; the new bridge is the center-locus geometry and log-of-overhead net repair. B2/NP/manual lines unchanged.
