# Uniform log-volume surrogate and rational repertoire exponents for independent box-compatible demands

## Scope and main result

This is a rigorous positive subclass of the semialgebraic repertoire rationality conjectures C-R1–C-R3. It is **not** the general outsider-dependent, fixed-free-Θ problem. Here each independent sampled demand has its own fixed feasible parameter window. The windows need not themselves be boxes, but they must be uniformly comparable to axis-aligned boxes in one fixed parameter chart.

Fix a compact full-dimensional semialgebraic set X ⊂ R^m of positive Lebesgue measure and an iid law μ having density between two fixed positive finite constants on X. Let A_x ⊂ R^p be nonempty feasible windows, semialgebraically parametrized by x ∈ X, with semialgebraic center c(x) and radii r_j(x)>0 a.e. Assume a fixed C≥1 such that, almost everywhere,

    B_open(c(x),r(x)) ⊂ A_x ⊂ B_closed(c(x),C r(x)),

where boxes are axis aligned in the same chart. All centers and all radii are bounded. The shape parameter space here is free R^p (or contains all the inner boxes); selecting any point in an A_x is allowed, not only a sample-derived parameter.

Write E_n for the minimum number of parameter points meeting A_{X_1},...,A_{X_n}. Then there is a rational α∈[0,1] and finite K such that

    c n^α ≤ E[E_n] ≤ C' n^α (1+log n)^K,

and log E_n/log n → α in probability. More precisely, if α>0 then E_n≥c' n^α with probability tending to one; if α=0 the lower bound 1 is automatic. For every ε>0, E_n≤n^(α+ε) with probability tending to one. If the semialgebraic descriptions have bounded format (dimensions, number and degree of polynomials, and quantifier format), the denominator of α has a finite uniform bound depending only on that format, not on the density or polynomial coefficients. No computationally small bound is claimed, and no claim of a finite local valuation formula for the full C-R4 is made.

Measurability: for each fixed n,k, feasibility of k parameter points hitting all windows is a semialgebraic condition by quantifier elimination, hence E_n is measurable. Almost-sure exceptional x with zero radii or failed sandwich can be discarded; windows remain nonempty, so E_n≤n universally on the almost-sure event. Rescale X by a fixed nonsingular affine transformation into [0,1]^m and scale the output coordinates by a fixed constant to make all r_j≤1; neither changes the conclusion. A fixed bounded rectangle contains all centers and their unit-radius neighborhoods. Constants from fixed coordinate changes and μ may depend on the model. The elementary volume estimate below is uniform for *all* parameter values in its stated unit cube.

## Lemma 1. A semialgebraic surrogate for Lebesgue volume

For any semialgebraic family A_y⊂[0,1]^d (arbitrary real parameter domain, empty or lower-dimensional fibers allowed), there is a semialgebraic function U_d(y)∈[0,1] such that uniformly in y,

    U_d(y) ≤ vol_d(A_y) ≤ C_d U_d(y) [log(e^d/U_d(y))]^(d-1).

The upper expression is interpreted as zero at U_d=0. C_d depends only on d. In bounded semialgebraic format the graph of U_d has bounded semialgebraic format. In particular, for a univariate parameter t→0+ or t→∞, a nonzero such volume has a rational logarithmic power order if the parameter is one-dimensional and the surrogate is eventually positive.

Proof. For d=1, the fiber is a finite union of intervals and points. A fixed finite bound on its number of intervals follows from semialgebraic cell decomposition (or the root count for a quantifier-free formula). Its length is semialgebraic: partition the parameter base into finitely many cells with graph endpoints, then sum the differences of the endpoints of the intervals, ignoring their boundary inclusions and isolated points. Empty fibers have length 0. Equivalently, define the endpoints by a first-order real formula and sum them, with finitely many cases. This proves d=1 and its bounded-format assertion.

For d>1 let f_y(u)∈[0,1] be the one-dimensional fiber length in the last coordinate at u∈[0,1]^(d-1). By the d=1 argument this is semialgebraic uniformly in (y,u). Put

    D_(y,t)={u∈[0,1]^(d-1):f_y(u)≥t},  0<t≤1.

Apply the inductive lemma to this family to get W(y,t)∈[0,1]. Define

    U_d(y)=sup_(0<t≤1) t W(y,t).

A supremum of a nonempty bounded definable subset of the real line is definable: its least-upper-bound formula is first order, and Tarski–Seidenberg removes quantifiers. No attainment or regularity in t is required.

By layer cake (or Fubini), vol(A_y)=∫_0^1 vol(D_(y,t))dt. For every t, t vol(D_(y,t))≤vol(A_y), so U_d≤vol(A_y). If U_d=0 then W(y,t)=0 for every t>0, all D_(y,t) have zero (d−1)-volume by induction, and layer cake gives zero. Suppose 0<U=U_d≤1. The range t≤U contributes at most U. For t>U we have W(y,t)≤U/t≤1. The function z→z[log(e^(d−1)/z)]^(d−2) is increasing for 0<z≤1, since its derivative has the sign of log(e^(d−1)/z)−(d−2)>0. Thus

    vol(D_(y,t)) ≤ C_(d−1) (U/t) [log(e^(d−1)t/U)]^(d−2).

Its integral from U to 1 is at most C''_d U [log(e^d/U)]^(d−1). This proves the estimate. The construction uses a bounded number of first-order real formulas recursively for fixed d. Effective quantifier elimination supplies uniform format bounds, including arbitrary values of all real parameters and coefficients. There is no coefficient-dependent inequality in the volume comparison itself.

For a fixed bounded rectangle instead of the unit cube, use a nonsingular affine map to the unit cube and multiply by the rectangle volume; the logarithmic bound changes only by fixed constants. No assertion is made for arbitrary unbounded domains without such a normalization.

Sharpness of the logarithmic loss: for A_t={u∈[0,1]^d: product_j u_j≤t}, 0<t≤1, this surrogate construction yields U_d=t. Indeed the last fiber length is min(1,t/product_(j<d)u_j), so the recursive level-set surrogate is min(1,t/s) at level s; the supremum of s times this is t. Iterated integration gives actual volume

    t Σ_(j=0)^(d−1) (log(1/t))^j/j!.

Thus the dimension-dependent log power in this particular uniform comparison cannot generally be removed. This is an elementary surrogate argument, not a claim that semialgebraic volumes themselves are semialgebraic. More refined log-analytic integration results are classical (see context below).

## Lemma 2. Dyadic occupancy controls deterministic repertoire cost

For any positive vector h=(h_1,...,h_p) define Q_h for a stock as the number of occupied half-open grid boxes ∏[i_j h_j,(i_j+1)h_j) among centers of demands whose radii satisfy h_j≤r_j<2h_j for every j. This definition makes sense for arbitrary real positive h, not just dyadic.

For dyadic h_j=2^(-a_j), a_j=0,1,..., each demand is in exactly one scale vector. There are fixed constants M,L depending on p,C such that deterministically on each finite nonempty stock,

    L^(-p) Q_h ≤ E_n (any real h),
    E_n ≤ M Σ_(dyadic h) Q_h.

For the lower bound, color an occupied grid box by its p indices modulo an integer L>4C+1. Choose one demand from each occupied box of the largest color class. Distinct such indices differ by at least L in a coordinate, so their centers differ there by more than (L−1)h_j >4C h_j. Since both outer half-widths are <2C h_j, their feasible windows are disjoint in that coordinate. Each needs a different point, giving the packing bound. The argument works even at closed grid/window boundaries because the chosen spacing is strict.

For the upper bound, in each occupied scale box take its center as one parameter point; every demand centered in that grid box has coordinate differences ≤h_j/2<r_j. It therefore meets every such inner open box. One point per occupied box suffices (M=1 in the stated free chart); using one fixed bounded local mesh instead also works, provided the mesh lies in the available chart. Summing over scale vectors gives the upper bound. This proof does not require a measurable or explicit solver for the global minimum.

If h is arbitrary with 0<h_j≤1, let g_j≤h_j<2g_j be the dyadic floor, and consider those 2^p dyadic vectors h' with h'_j∈{g_j,2g_j} and h'_j≤1. Every eligible demand at h belongs to one such dyadic vector. Each dyadic grid box of width h' intersects at most 4^p h-grid boxes because h'_j≤2h_j. Hence

    Q_h ≤ 4^p Σ_(these h') Q_h',

also when a radius equals 1; the half-open radius bins handle equality. The reverse maximum comparison is immediate by taking a dyadic h, with no boundary approximation or limiting argument.

## Lemma 3. Expected occupancy = continuous saturating volume, up to constants

Write H(h)=∏h_j and

    P(θ,h)=μ{x: h_j≤r_j(x)<2h_j and |c_j(x)−θ_j|≤h_j for every j}.

Let Ω be a fixed bounded axis-aligned rectangle containing every such θ-neighborhood for 0<h_j≤1; integrate only over Ω. For n≥1, uniformly over h,

    E Q_h ≍ (1/H(h))∫_Ω min(1,nP(θ,h)) dθ.

Proof. For a fixed stock take the union of the boxes with half-widths h centered at all eligible centers. Each occupied half-open cell of volume H is covered by the neighborhood of a point in it, up to measure-zero boundaries, so its volume is at least H Q_h. Each neighborhood is contained in the union of at most 3^p neighboring cells up to measure-zero boundaries, so union volume ≤3^p H Q_h. At a fixed θ, iid sampling gives coverage probability 1−(1−P)^n. This lies between (1−e^(-1)) min(1,nP) and min(1,nP). Integrate by Fubini. 

The occupancy indicators for distinct grid boxes are negatively correlated: their empty-event joint probability (1−a−b)^n is at most (1−a)^n(1−b)^n, where a,b are the disjoint single-draw category masses. Occupied-event covariance is the same empty-event covariance. Therefore Var(Q_h)≤E Q_h, even if n,h vary. If E Q_h→∞, Chebyshev gives Q_h≥(1/2)E Q_h with probability tending to one. No concentration is needed at exponent zero.

## Theorem proof

### Step 1. Polynomial cutoff in width, including expectation

For each j let F_j(s)=vol{x∈X:r_j(x)<s}, s>0. By positivity a.e. F_j(s)→0. Lemma 1 gives a nonnegative semialgebraic surrogate U_j(s)≤F_j(s)≤C U_j(s)(1+log(1/U_j(s)))^(m−1).

We use standard one-variable semialgebraic growth: any eventual nonzero nonnegative semialgebraic function has a leading power with rational exponent at 0 or infinity, up to positive finite constant factors. In bounded format its denominator is bounded. One explanation is that after quantifier elimination the graph is contained in the zero locus of a nonzero polynomial on the relevant eventual interval (a nonzero open sign-cell cannot lie in a graph). Finitely many coefficient-zero polynomials are discarded. The real algebraic branch has a Puiseux leading order, or equivalently the leading exponent is a slope of a Newton polygon, with denominator bounded by the polynomial degree in its second variable. The interval can be chosen eventual by finite one-dimensional semialgebraic decomposition. This also holds for eventually constant nonzero functions (exponent 0). The only alternative to eventual positivity here is eventual zero.

Consequently F_j(s)=0 eventually, or F_j(s)≤C s^(β_j)(1+log1/s)^(m−1) for some β_j>0 rational. The bounded density transfers this to μ. Choose an integer D so large that

    Pr(some j and some sampled radius r_j<2n^(-D))=O(n^(-3)).

The union bound is valid without coordinate independence. Since β_j positive and its denominator bounded when format is bounded, D itself may be chosen uniformly in semialgebraic format (constants and the threshold n can vary). On this exceptional event use E_n≤n, so its expected contribution is O(n^(-2)), not merely a high-probability assertion.

On the complementary event the radius bins of all demands have dyadic floor widths h_j≥n^(-D) (equality allowed). There are O((1+log n)^p) dyadic vectors in this range. Let

    M_D(n)=max_(dyadic h∈[n^(-D),1]^p) E Q_h.

Then E[E_n]≤ O((1+log n)^p M_D(n))+O(n^(-2)). For lower bounds we are free to use any dyadic vector, including one with a coordinate between n^(-D)/2 and n^(-D). This one-sided cutoff convention is intentional: it avoids equating a real cutoff to a power of 2.

### Step 2. Replace saturating volume by a semialgebraic supremum

For h∈[n^(-D),1]^p the fiber defining P(θ,h) is semialgebraic. By Lemma 1 applied to its Lebesgue volume in the normalized X-cube, there is a semialgebraic W(θ,h)∈[0,1] such that, with fixed constants from μ,

    c W ≤ P ≤ C W [log(e^m/W)]^(m−1).

Use the zero convention if W=0. Fix an integer M>pD+4. On W≥n^(-M) the logarithmic factor is O((1+log n)^(m−1)); on W<n^(-M), monotonicity of z log(e^m/z)^(m−1) implies P≤O(n^(-M)(1+log n)^(m−1)). Thus

    c' min(1,nW) ≤ min(1,nP)
                 ≤ C' (1+log n)^(m−1) min(1,nW)
                   + O(n^(1−M)(1+log n)^(m−1)).

The constants are uniform in θ,h and n≥2. Integrate over Ω and divide by H(h)≥n^(-pD); the additive error is O(n^(-2)), after enlarging constants.

Define the semialgebraically parametrized hypograph

    Y_(n,h)={(θ,t): θ∈Ω, 0≤t≤min(1,nW(θ,h))},  n≥2.

Here n is a real variable for definability, and only later is it restricted to sample-size integers. By Lemma 1 after a fixed affine reparameterization of Ω, its volume J(n,h)=∫_Ω min(1,nW)dθ is comparable from below to a semialgebraic V(n,h)∈[0,1], and above by a fixed constant times

    V(n,h) [log(e^(p+1)/V(n,h))]^p.

The same split, now with V≥n^(-M') and <n^(-M') for integer M'>pD+3, turns the latter into O((1+log n)^p V)+O(n^(-M')(1+log n)^p). The division by H again produces negligible additive error.

Combining Lemma 3 with these two steps, there are constants c_0,C_0 and K_0=m−1+p such that for every real h∈[n^(-D),1]^p,

    c_0 V(n,h)/H(h) ≤ E Q_h
        ≤ C_0 (1+log n)^K_0 V(n,h)/H(h)+O(n^(-2)).

The comparison is uniform even for empty eligibility fibers. In particular, no uncontrolled logarithm of an arbitrarily tiny volume can spoil the exponent.

Set

    S(n)=max(1, sup_(h∈[n^(-D),1]^p) V(n,h)/H(h)).

The supremum is finite because 0≤V≤1 and H≥n^(-pD). The least-upper-bound formula gives a semialgebraic univariate function by Tarski–Seidenberg. Since S≥1, standard semialgebraic growth yields S(n)≍n^α for a rational α≥0. Its description has uniform bounded format, so the denominator of α is uniformly bounded (no explicit effective cost is claimed).

### Step 3. Relate this semialgebraic exponent in both directions to the physical cover

For upper bound, every dyadic vector used in Step 1 is in the continuous supremum domain. The preceding comparison gives M_D(n)≤C (1+log n)^K_0 S(n)+O(n^(-2)). Thus E[E_n]≤C (1+log n)^(K_0+p) S(n)+O(n^(-2)).

For lower bound, if S(n)>1 choose some real h in its domain with V/H ≥S(n)/2 (supremum need not be attained). By the lower estimate E Q_h≥c S(n). Lemma 2's real-h comparison then ensures one adjoining actual dyadic h' has E Q_(h')≥c' S(n). It may have a width as small as n^(-D)/2, which is permitted for this lower bound. The deterministic packing inequality gives E[E_n]≥c'' S(n). If S(n)=1, use the trivial E_n≥1, since n≥1 nonempty windows. This is a two-sided comparison to the continuous semialgebraic supremum with constant and logarithmic losses only. It also gives α≤1 because E_n≤n.

If α>0 then the chosen h' has expectation ≥c n^α→∞. Lemma 3's variance bound and disjoint-box packing imply E_n≥c' n^α with probability tending to one. If α=0 use E_n≥1. For every ε>0, Markov and the expected upper bound imply Pr(E_n>n^(α+ε))→0. These prove the claimed logarithmic convergence in probability and expected exponent. A fixed sufficiently large D works; no limit exchanging n and number of possible h occurs.

## Concrete power laws and why the class matters

Take independent uniform u∈[0,1]^p and v∈[0,1] with axes c(u,v)=u and r_j(u,v)=v^(b_j), fixed integers b_j≥1. Denote B=Σ b_j. The actual α=B/(B+1) is exact. For any nonempty eligible radius class, choose any eligible v_0; all h_j≈v_0^(b_j), hence H≈v_0^B, and eligibility mass O(v_0). The number of eligible grid boxes is O(1/H) and expected sampled eligible points O(nv_0), so E Q_h≤C min(v_0^(-B),nv_0)≤C n^(B/(B+1)). The number of dyadic bins accessible after cutoff is only logarithmic power, yielding an upper bound with polylogs. For lower choose t=n^(-1/(B+1)), h_j=t^(b_j). The eligible v interval [t,c t), c=min_j 2^(1/b_j)>1, has mass ≍t for large n. A constant fraction of the ∼1/H grid boxes are full-size interior boxes, every such bin has mass ≍tH. Thus E Q_h≥c/H ≍n^(B/(B+1)) by occupancy (or Lemma 3). Lower packing and concentration apply. The example includes exponents arbitrarily near 1 from genuine continuously varying geometric windows.

Contrast independent v_j and r_j=v_j^(b_j), with all u_j,v_j independent uniform. A scale vector h has eligibility mass ≲∏h_j^(1/b_j), and H^-1 grid upper. If b_max=max b_j, then ∏h_j^(1/b_j)≤H^(1/b_max), so expected occupancy ≤C min(H^-1,n H^(1/b_max))≤C n^(b_max/(b_max+1)). Matching lower uses only the widest-order coordinate shrinking h_j=n^(−b_max/(b_max+1)) and fixed positive constant scales in other coordinates. Thus α=b_max/(b_max+1). Shared versus independent *geometric* width singularities can change the exponent despite identical marginal width exponents, illustrating why the correct statistic is genuinely multivariate.

## Attribution and remaining question

The standard ingredients are Tarski–Seidenberg quantifier elimination, semialgebraic cell decomposition and real algebraic/Puiseux growth. Volume integration in the globally subanalytic category is much stronger and classical; see J.-M. Lion and J.-P. Rolin, “Intégration des fonctions sous-analytiques et volumes des sous-ensembles sous-analytiques”, Ann. Inst. Fourier 48 (1998), 755–767, https://www.numdam.org/item/AIF_1998__48_3_755_0/. The proof of the present surrogate bound is self-contained apart from elementary semialgebraic facts and does not rely on that theorem. No priority claim is made for the surrogate lemma in isolation.

The main contribution here is a concrete global cover exponent reduction to a finite-dimensional semialgebraic optimization, with all discretization and concentration steps uniform. It does not solve the central difficulty of fixed-free-Θ outsider-dependent demands, where A_(demand,stock) changes on deletion of outsiders. It also does not settle arbitrary thin rotated or curved parameter windows that have no uniform box sandwich in a fixed chart. The general C-R conjecture therefore remains open.
