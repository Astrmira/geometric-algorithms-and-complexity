# Parity-conditioned submodular lower bounds, necessary pins and measured omitted-normal rank exact optimization

2026-12-28 C7. Follows actual signed gauge-submodular dominance, optimized lower-bound, and base-polytope combined gap budget proofs. Uses a known congruency-constrained submodular minimization result, NOT a new general SFM theorem. Primary: Martin Nägele, Benny Sudakov, Rico Zenklusen, *Submodular Minimization Under Congruency Constraints*, arXiv:1707.06212v2 (2018), https://arxiv.org/pdf/1707.06212 ; theorem 1.2 and the enumeration-depth result from theorems 4.2–4.3. The new scoped use is exact conditional physical lower bound optimization / true necessary affine pins / exact handling of a measured low-rank omitted parity objective, even when the unconditioned submodular bound is untight. No general many-parity tractability or generic small rank.

## 1. Actual chart, retained submodular objective and omitted physical parity mass

As in previous proofs: actual proper square cubic native N rows/material IDs, N divisible by3. A verified target-preserving/existence-safe affine odd chart on independent bits b∈GF(2)^d includes an exact target whenever respective covered stock or branch YES; all chart words have odd count on EVERY original row. W is original physical selected material count, W=N/3+2Q3/3≥N/3 on chart. Exact iff W=N/3. D is actual even-parity row count and legality W≤N/3.

Group actual equal restricted normal labels with actual offset multiplicities; constants and opposite-offset cancellation exact. After gauge b=b'+g, choose verified rational submodular surrogate f_θ(b')=W_θ(b'+g) with omitted residual terms

    W(b'+g) = f_θ(b') + sum_a h_a(θ) r_a(b'),                   (1)

where h_a≥0 and r_a is actual affine GF2 evaluation bit representing nonpreferred phase of the original residual material group. In fixed-gauge dominance framework θ belongs to explicit rational polytope K (box plus pair capacities), every f_θ submodular; θ-dependent h and f coefficients affine in θ. All objective constants adjusted according to scaling actual nonnegative residual terms. Any fixed independently verified f with this exact decomposition works for sections not optimizing θ. All original physical IDs/rows remain and final verification mandatory.

## 2. Exact known parity-constrained SFM oracle (primary checked)

The cited NSZ paper's generalized congruency-constrained SFM theorem applies to a submodular integer-valued function on a lattice of subsets of a finite ground set, with k requirements

    |X∩T_j| ≡ r_j (mod m),     j=1,...,k,

where T_j arbitrary fixed subsets, for prime-power modulus m. Its theorem 1.2 gives n^{O(km)} time; the stated enumeration method and theorems 4.2–4.3 use pin-depth k(m−1), with n^{O(k(m−1))} unconstrained SFM calls. We use only m=2 and measured k. In our case lattice the full Boolean cube (or fixed-coordinate sublattice), and each actual GF2 parity equation ell·b'=rho is exactly such a condition with T_j=support(ell). Gauge offsets included in RHS rho; not restricted to total cardinality or pair edges.

Explicit algorithm for m=2: enumerate disjoint include/exclude sets A,B of size≤k, compute an inclusion-minimal minimizer of f on A⊆X⊆V\B by ordinary SFM, retain those satisfying all k parity constraints, take best actual constrained value. The primary theorem guarantees one optimal constrained solution if feasible. For k=1, use only empty or singleton A,B, O((d+1)^2) calls. This is the known NSZ result, not new. In our rational value oracle, multiply by common positive denominator to get integer f with same minimizers; minimal minimizer can be obtained by optimizing (d+1) multiplied integer f + |X| (integer gap≥1, size difference≤d), still submodular. Explicit coefficient denominators have polynomial total bit length, including rational LP queries θ. Thus exact rational objective and exact constrained optimum returned; no numerical approximation. Empty/inconsistent parity conditions on full/fixed-coordinate cube checked directly by Gaussian elimination and fixed bits. This use needs no oracle for arbitrary exponentially many distinct parity constraints.

For measured k, theorem gives d^{O(k)} poly(input) exact computation, polynomial fixed k, QP for k=O(log N). No polynomial claim for arbitrary growing k. For k=0 ordinary SFM. The results below are model-specific applications to actual weight decomposition (1).

## 3. Necessary preferred parity pins by conditional lower bounds, even untight

Choose ANY actual chart affine evaluation bit L(b') = a+ell·b'. A concrete example is an omitted residual r_a, or gauge coordinate, or another verified actual affine parity readout. For v∈{0,1}, restrict to L=v. If inconsistent (e.g. constant label opposite), phase already impossible. Otherwise let J_v index omitted residuals whose bits r_a are FORCED to 1 by this single parity condition. This is measured by Gaussian query: a bit is constant on the fiber iff its homogeneous normal is in span(ell), then evaluate offset/RHS exactly. Include actual constant-one residuals if present. Let

    C_v(θ)=sum_{a∈J_v} h_a(θ).

It is nonnegative and affine in θ. (In ordinary grouped objective case a nonconstant queried residual itself is counted when its nonpreferred phase v=1.) Other omitted residuals are nonnegative and not assumed zero.

For EVERY actual b' on L=v,

    W(b'+g) ≥ f_θ(b') + C_v(θ).

Thus the exact conditional bound

    m_v(θ) = min_{b': L=v} f_θ(b') + C_v(θ)                     (2)

is a true lower bound on original weight among such chart words. Use parity-constrained SFM §2, NOT arbitrary SFM after nonlinear substitution of one dependent XOR bit (that may destroy submodularity). If m_v(θ)>N/3, no exact target can have phase v; enforce necessary L=1−v on the actual chart. If both attainable phases ruled out, no exact target on covered chart. Equality threshold does not force; low bound not existence of exact target.

Comparison with previous slack pins for SAME θ: unconditioned m=min f_θ, so min constrained≥m, and for L=r_a,v=1, C_v≥h_a. Therefore if h_a>N/3−m then (2) rules out violation, and sometimes can do more via true conditional energy penalty. Similarly if exact base dual coordinate preference penalty exceeds slack, the corresponding constrained f minimum is at least m+that penalty; (2) detects that individual coordinate pin. This comparison is with individual threshold/coordinate pins, not every multi-label inference obtainable from B4 weighted parity budgets. No generic additional forced pin.

**Maximize conditional lower bound over fixed gauge dominance polytope.** If using family θ∈K, solve exact rational LP

    maximize u
    θ∈K,   0≤u≤N,
    u≤f_θ(b')+C_v(θ) for EVERY b' with L=v.                      (3)

Each inequality affine in θ,u with actual integer residual coefficients (plus fixed counted terms). All data bounded rational, finite polytope. Separation: first explicit K/box checks, then solve exact single-parity constrained SFM for candidate θ∈K, get actual minimizer b'_v; evaluate its bound including C_v. If u exceeds it, return that violated linear inequality, else all hold. Thus standard exact rational optimization/separation (GLS) gives maximum true conditional lower bound in this verified surrogate class for each tested phase. Query f rational as §2, exact integer scaling, polynomial bit sizes. Bound range 0..N safe since on nonempty fiber all terms ≤true W≤N by (1). This optimizes over all feasible θ, not necessarily global min-weight-pay or maximum unconditioned-bound optimum. It can improve conditional discrimination even when globally chosen θ gives no pin.

For polynomially many tested labels and both phases this remains polynomial at k=1. If any necessary affine pins acquired, check consistency; impose only independent novel equations by Gaussian rechart. All original target coverage retained; all new chart words still odd. Recompute actual readout normal supports, offsets, net weights and gauge/surrogate if useful. At most d independent rank-decreasing iterations; no generic guarantee any novel equation found. Alternatively keep a small acquired bank as additional actual parity conditions on the SAME old gauge cube to preserve its submodularity, using measured k below rather than reparameterization; no arbitrary large bank claim.

## 4. Measured rank of omitted parity objective gives exact optimization EVEN if bound untight

Fix ANY verified submodular f and actual omitted residual decomposition (1), including nonzero h only. Let H be span over GF2 of the homogeneous normals of all omitted r_a in gauge independent bits. Measure rank k by actual Gaussian elimination (constant residuals rank0). Choose a basis ell^1,...,ell^k. For each u∈GF(2)^k, the fiber

    C_u={ b' : ell^j·b' = u_j for all j }

is nonempty because basis independent in full parameter cube (if prior fixed pins, first adjust conditions/check consistency). All r_a are constant on C_u by character span, with exact values computed from offsets and XOR combinations of u. Hence their omitted cost is known constant c(u)=sum h_a r_a(u). Within each fiber,

    min_{b'∈C_u} W(b'+g) = c(u) + min_{b'∈C_u} f(b').           (4)

Compute exact right side by known NSZ GCCSM depth k (actual k arbitrary subsets of gauge coords, modulus2). Enumerate all 2^k profiles u, choose minimum, recover actual binary chart word b', undo gauge and verify original physical W/row counts. Runtime 2^k d^{O(k)} poly(input, bit lengths), exact min original weight on chart. In particular on verified target-covering chart decides exact existence by W=N/3; NO from W>N/3 only under coverage. This works EVEN when original unconditioned submodular minimum m<N/3 or omitted mass large: no requirement that true targets be submodular minimizers, unlike tight lattice method. k fixed gives polynomial, k logarithmic QP; no generic small omitted-normal rank.

Useful near variant: choose any measured normal subspace H0 of rank k (need not be optimal). Include in c(u) every omitted residual whose homogeneous normal lies in H0; those are exactly constant on H0 profiles. Terms outside H0 have total physical objective omission mass

    H_tail = sum_{a: norm(r_a) not in H0} h_a.

Now optimize exactly the partial objective f + all within-span omitted terms using same 2^k profile algorithm, and evaluate ACTUAL remaining terms at returned actual word. Pointwise partial≤W≤partial+H_tail, so returned W≤min_chart W+H_tail. On genuine YES, true odd output W≤N/3+H_tail and arbitrary trim deleting W−N/3 actual selected material IDs yields D_legal≤3H_tail. This can retain large omitted physical objective mass if its actual labels have small span, without expanding higher-order interactions inside f. No generic acquisition of optimal H0, no small H_tail guarantee. Standard measured profile rank, not count of material terms.

One can also use this same measured k oracle to optimize conditional lower-bound LP (3) on a fixed bank of k linear conditions: set J to omitted terms constant1 throughout that affine fiber (Gaussian), separate by exact GCCSM, yielding d^{O(k)} time. Do not claim tractability for unrestricted k. The single-parity pin method §3 needs no such rank bound beyond k=1.

No raw tests, favorable gauge/basis, universal small omitted rank or unconditional generic B2 solver. Primary theorem credited explicitly.
