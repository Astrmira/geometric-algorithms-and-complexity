# Weighted tuple counts and rational probabilities for isolated semialgebraic patterns

## Two results

1. **Weighted occurrence reduction, distribution-free.** For any fixed arity r, measurable relation R on r iid color groups of fixed finite sizes, there is a nonnegative deterministic measurable tuple weight w(x_1,...,x_r), supported on R, such that the weighted realized tuple count Z has
       c_r p_R≤E Z≤1,   E Z²≤C_r E Z,
   where p_R is the probability that a realized tuple lies in R. Constants depend only on r. This holds for arbitrary underlying distributions (respective color measures may differ), relations with clustering, and arbitrary group counts≥1. The weights are functions of the tuple values and fixed relation/law/counts, NOT of the rest of the realized stock.

2. **Fixed-pattern isolation theorem.** Let X⊂[0,1]^d be a compact semialgebraic support of positive volume with iid law μ having bounded comparable density, r fixed. Fix a semialgebraic desired relation R(x_1,...,x_r,u) with arbitrary fixed-dimensional auxiliary u (unbounded allowed), and a semialgebraic forbidden outsider range B_(x,u)⊂X. In an n-point iid stock, let I_n be the event that there exist r **distinct** sample indices and an auxiliary u satisfying R, and every other sampled index lies outside B_(x,u). The selected points themselves need not be outside B (indeed they generally are not when inside/outside predicates are disjoint). Then exactly one of the following asymptotic alternatives holds:
   - Pr(I_n)=n^(−δ+o(1)) for a finite nonnegative rational δ;
   - Pr(I_n)=O_M(n^(−M)) for every M>0 (including possible eventual zero).
   The denominator of the finite exponent is bounded in fixed semialgebraic format. The result holds with any additional **fixed** real parameters in the model; constants and the rational exponent can depend on them.

This directly handles a positive fixed-arity pattern with an existential auxiliary and a universal outsider-absence condition, without assuming a bounded infeasibility witness or Helly property for the auxiliary. It is a local occurrence theorem; it does not assert rationality of an unrestricted global set-cover repertoire optimum. The restriction that the relation and extra parameters are fixed as n varies is substantive; §5 gives a simple example illustrating why.

## 1. Weighted count lemma via descending subset trimming

First recall the overlap second moment for a relation A on l independent color groups of respective counts n_i≥1 and measures μ_i. Write λ=(∏n_i) μ(A). Suppose for every nonempty proper subset J of its coordinates, every conditional fiber in the complement has measure ≤1/∏_(i∉J)n_i. Then the realized tuple count X satisfies

    E X=λ,  E X²≤λ²+(2^l−1)λ.

Indeed pairs of tuples sharing exactly the indices in J (and distinct otherwise) have joint probability ∫ f_J² dμ_J. For nonempty proper J, f_J bounded by the stated threshold and ∫f_J=μ(A), while #index-pairs≤(∏_(i∈J)n_i)(∏_(i∉J)n_i²). Their contribution≤λ. Empty overlap ≤λ², full overlap λ. This is the same independent-color overlap calculation as in the earlier finite-arity pattern theorem, now with true conditional masses (nothing semialgebraic needed).

Prove the weighted count result by induction on r for any product-measurable R (the semialgebraic application satisfies all measurability assumptions). Define deterministic descending-degree trimming, using exact fiber measures. Starting with current A=R, enumerate nonempty proper subsets I in decreasing cardinality and put

    H_I={x_I: μ_(I^c)(A_(x_I)) ≥ 1/∏_(i∉I)n_i}.

Record H_I and the relation A_before before deleting all tuples having projection x_I∈H_I from A. After a subset J is processed, the corresponding fibers of all later relations are uniformly bounded by 1/∏_(j∉J)n_j (if high, removed entirely; otherwise below threshold and only shrink). All such fiber functions and projection high sets are measurable by Fubini. In particular for a high x_I at its step, the conditional extension relation in I^c has mean number of extensions λ(x_I)≥1, and all its nontrivial proper conditional degrees meet the second-moment lemma because the corresponding strictly larger subsets were processed before I.

Let p_H be the occurrence probability of a recorded high set in just its I color groups; let λ_final be expected count on the final remainder after all deletions. Every realized original tuple either survives or projects to some realized H_I. Thus

    p_R ≤ min(1,λ_final)+Σ_I p_(H_I).

There are only 2^r−1 terms. At least one term is ≥p_R/(2^r−1). Pick one such maximal term deterministically from the relation and law (no algorithmic efficiency or semialgebraicity of this choice/weight is needed). If p_R=0 the zero weight suffices.

### Final-remainder branch

Use weight 1/max(1,λ_final) on the final remainder and zero elsewhere. With its raw count X, Z=X/max(1,λ_final). Its expectation is min(1,λ_final), between the selected term and 1. Since all proper-subset degrees are low,

    E Z² ≤ [λ_final²+(2^r−1)λ_final]/max(1,λ_final)²
           ≤ 2^r E Z.

This handles the base arity r=1 as well (there are no trimmed subsets).

### High-projection branch

By the induction hypothesis in I color groups, there is a weight w_I on H_I with induced count Z_I satisfying

    c_|I| p_(H_I)≤E Z_I≤1,  E Z_I²≤C_|I| E Z_I.

Define the weight on a full tuple by

    w(x) = w_I(x_I) · 1{ x ∈ A_before } / λ(x_I)
           if x_I ∈ H_I,
           0 otherwise,

where λ(x_I)=(∏_(i∉I)n_i) μ_(I^c)((A_before)_(x_I))≥1. This is a deterministic measurable function of the tuple values only, supported on R. Conditional on the full observed I groups, each of their high realized tuples has complement realized count X_x with conditional expected count λ(x_I). Define W_x=X_x/λ(x_I). By the larger-subset trimming and overlap lemma,

    E[W_x | I groups]=1,
    E[W_x² | I groups]≤1+(2^r−1)/λ(x_I)≤2^r.

The conditional relation depends only on that high tuple, while all complement groups remain independent of the I data; different high tuples' extension counts may of course be highly correlated. The induced full weighted count is

    Z=Σ_(realized I tuples with x_I in H_I) w_I(x_I) W_x.

Conditional expectation yields E Z=E Z_I. Conditional Minkowski for the finite sum in L² gives

    (E[Z²|I groups])^(1/2)
          ≤ Σ_{I tuples} w_I(x_I) (E[W_x²|I groups])^(1/2)
          ≤ 2^(r/2) Z_I.

Hence E Z²≤2^r E Z_I²≤2^r C_|I| E Z. The chosen p_H≥p_R/(2^r−1), so the induction lower gives E Z≥c_r p_R. This proves the lemma, including all dependence and arbitrary unequal group counts. Unlike a lexicographic tuple-selection argument, the resulting global weighted count is additive in realized tuples with weights independent of other indices. That property is the key for outsider isolation.

## 2. Small forbidden mass: actual absence conditional on a weighted tuple

Suppose a candidate relation C(x_1,...,x_r) is given and for each candidate tuple we have chosen a measurable auxiliary u(x_1,...,x_r) such that its forbidden outsider mass satisfies μ(B_(x,u))≤c/n with fixed c and n sufficiently large. We claim the probability of an actual isolated candidate in n uncolored iid points is at least a fixed multiple of the probability that some distinct-index candidate tuple exists in that n-stock.

Deterministically split the stock into r independent color groups of m=floor(n/r) (ignore leftovers as selected candidates, but keep them as genuine outsiders). Apply §1 to candidate tuples with one point per color group. Their existence probability is comparable within r-dependent constants to distinct-index occurrence in n uncolored points. Explicitly: if an uncolored tuple is present, label all n indices randomly by colors; that chosen tuple has prescribed r-color labels with probability r^(-r), independent of data. Given the resulting group sizes≤n, pad to n iid draws per color. Then partition the n-per-color groups into at most 2r+1 groups of size≤m; any tuple lies in a block combination, so union bound over ≤(2r+1)^r combinations shows the independent m-per-color probability is at least a fixed multiple of uncolored occurrence. The other direction follows by the deterministic split. This comparison holds with the same fixed candidate relation even if it depends on n in some way.

Take the deterministic tuple weights from §1 for these groups. For each candidate color tuple, let its success indicator be 1 if all of the other n−r actual sample indices avoid **its chosen** forbidden range. Let Z_iso be the weighted count restricted to the successful tuples. Conditional on the chosen r observations themselves, all other observations have the original iid law, and the chosen auxiliary is a measurable function of that tuple alone. Hence the conditional success probability is

    (1−μ(B_(x,u)))^(n−r) ≥ (1−c/n)^n ≥ c'>0

for n≥2c (with a fixed positive bound depending on c). In particular each tuple's weight and its probability contribution can be multiplied before averaging even if its presence correlates with many other realized tuples. Therefore

    E Z_iso≥c' E Z,   E Z_iso²≤E Z²≤C_r E Z,

using nonnegative weights and the pointwise Z_iso≤Z. Cauchy–Schwarz yields

    Pr(Z_iso>0)≥ (E Z_iso)²/E Z_iso² ≥ c'' E Z
               ≥ c''' p_candidate,

with p_candidate the uncolored occurrence probability in the n-stock. Every positive-weight successful tuple gives a genuine isolated event; additional auxiliaries only help. The selected r observations are explicitly excluded from the outsider test, including those that lie in the forbidden range by construction. All leftover observations and all unchosen observations in the selected color groups are tested. No conditional independence of outsiders after choosing a high tuple based on the whole stock is being assumed: the individual weighted tuple conditioning uses only fixed selected indices, which is why §1's deterministic weight representation was necessary.

## 3. Large forbidden ranges cannot be empty of all but r points

For the upper direction use the standard finite-VC/growth-function empty-range estimate. A fixed semialgebraic range family B_(x,u) has polynomial growth function: on any list of m points, its incidence masks have number O(m^D) for fixed D, by quantifier elimination followed by the standard sign-pattern bound for O(m) fixed-degree polynomials in a fixed number of parameter variables (the parameters include x,u). This bound does not require bounded u. Equivalently one may use the standard finite VC dimension of a fixed semialgebraic range family.

The usual epsilon-net estimate then gives, for a block of m iid observations, probability O(m^D exp(−c m t)) that some range of mass≥t misses the block, when m t≥a fixed constant. Briefly, independently sample a second m-block; a missed range of mass≥t receives at least m t/2 points in the second block with probability at least 1/2 (binomial tail). Pool the two blocks and uniformly relabel which m indices were in the first block. Conditional on the pool, there are only O(m^D) range masks; for any mask of size≥m t/2 the chance it lies entirely in the second block is ≤2^(−m t/2) by the hypergeometric split. Union bound gives the estimate (or use the standard outer-probability version of the VC epsilon-net theorem; semialgebraic events in the present application are measurable). Constants may be enlarged for small m t.

Split n observations into r+1 disjoint blocks of floor(n/(r+1)). If a forbidden range contains at most r actual stock indices, one of these blocks entirely misses it, irrespective of which indices were selected. Apply the empty-range estimate to the fixed r+1 blocks. Taking

    t_n=C_M log n/n

with sufficiently large constant C_M gives, outside an event of probability O_M(n^(-M)), the uniform assertion: **every** range B containing at most r actual sample indices has μ(B)≤t_n. This includes ranges with all r possible selected points inside, as required for isolation. No finite Helly condition on the auxiliary domain is used.

## 4. Semialgebraic candidate threshold and rational probability power

Use the elementary log-volume surrogate U(x,u) from the finite-pattern probability theorem (dependency A) for Lebesgue volume of B_(x,u)∩X; μ has comparable density. Then uniformly,

    c U ≤ μ(B_(x,u)) ≤ C U [log(e^d/U)]^(d−1),

with zero convention. Define for real N≥2 the *candidate* semialgebraic relation on r selected points

    C_N = {x: ∃u, R(x,u) and U(x,u)≤1/N}.

This is semialgebraic by projection, even for unbounded auxiliary domains. Let q(N) denote the probability that an integer N-stock contains distinct indices forming this candidate pattern (with relation C_N). The earlier fixed-arity semialgebraic pattern occurrence theorem applies. Consequently for large integer N either q(N) is exactly zero, or

    q(N)=N^(−δ+o(1))

for finite rational δ≥0 with bounded-format denominator. That theorem's positive semialgebraic surrogate cannot vanish on infinitely many nonterminal isolated N values; along the univariate parameter it is eventually zero or eventually positive, and in the zero case the actual probability is zero. In the positive case arbitrary small polynomial additive error is dominated by the rational-power lower bound.

We will compare the actual isolation probability p(n)=Pr(I_n) to q at **polylogarithmically rescaled** sample sizes, keeping the original fixed relation and any fixed real model parameters unchanged. For any fixed tuple relation C and n≥m≥2r, uniform thinning of an n-stock to m indices gives

    Pr_n(C occurs) ≤ C_r (n/m)^r Pr_m(C occurs).

Indeed conditional on a realized stock with a witness, select one ordered distinct witness tuple by its indices. A uniformly chosen m-subset includes all r indices with probability (m)_r/(n)_r≥c_r(m/n)^r, and the retained observations have the iid m-stock law. Equivalently p_m≥c_r(m/n)^r p_n. This comparison works even if C is itself defined using some other parameter N held fixed during thinning.

### Upper with high-probability range mass cap

By §3 an actual isolation witness has μ(B)≤C_M log n/n outside O(n^-M). Then U≤C'_M log n/n by the density/surrogate lower bound. Choose integer

    N_- = floor(n/(C''_M log n))

with C'' sufficiently large so 1/N_-≥C'_M log n/n. Any actual witness on the good event is a C_(N_-) candidate within the original n-stock. Thinning to N_- gives

    p(n) ≤ C_r (n/N_-)^r q(N_-)+O_M(n^(-M)).

### Lower with small true mass

Choose

    N_+ = ceil(n (log n)^(d+1)).

If x∈C_(N_+), one can choose an auxiliary u satisfying both relation R and surrogate smallness. A measurable semialgebraic choice exists by definable choice in real closed fields (no compactness required). It is a function only of the selected tuple and the fixed N_+ parameter. The uniform volume upper and monotonicity of z log(e^d/z)^(d−1) on [0,1] yield

    μ(B_(x,u)) ≤ C N_+^(-1) (log(e^d N_+))^(d−1) ≤ 1/n

eventually, uniformly in the tuple and auxiliary. Apply the actual isolation lower of §2 to C_(N_+) in an n-stock, then compare by thinning the N_+-stock:

    p(n) ≥ c_r Pr_n(C_(N_+) occurs)
         ≥ c'_r (n/N_+)^r q(N_+).

These inequalities are a two-sided comparison up to fixed powers of log n and an arbitrary polynomially tiny upper error. Both N_-,N_+ satisfy log N/log n→1. If the candidate occurrence has finite rational power δ, take M>δ+2; the upper error is negligible and both inequalities give p(n)=n^(−δ+o(1)). If q is eventually zero, upper gives O_M(n^-M) for arbitrary M. This proves the isolation theorem including the fixed-format denominator, which comes from the fixed candidate relation C_N, its volume/quantifier-elimination format and the earlier occurrence theorem. Note that the log-volume surrogate's possible logarithmic overestimate is exactly covered by the polylogarithmic sample-size rescaling; it is not silently ignored.

## 5. Important boundary: programmed n-varying auxiliary parameters

The fixed-parameter hypothesis in §4 is essential for the comparison of q(N_±). If a separate parameter y is prescribed as y(n) with its own n-dependent magnitude, thinning keeps y(n), not y(N_±); one cannot identify the probabilities with a single univariate semialgebraic candidate path without additional work.

For example on the unit square with uniform stock, take the forbidden region B_y={(x,z)∈[0,1]^2:xz≤y}. Its elementary area is y(1+log(1/y)) for 0<y≤1. Prescribe y=c/n for a fixed arbitrary real c>0. The probability the region is empty of n samples is

    [1−(c/n)(1+log(n/c))]^n
      = e^(−c(1−log c)+o(1)) n^(−c).

Indeed n times the square of the forbidden mass tends to zero, so expand log(1−mass). The exponent c may be irrational. This example involves an n-programmed parameter y(n), so it is not a counterexample to the fixed B_n theorem, nor to the original fixed-free repertoire rationality conjecture by itself. It does show why promoting local fixed-parameter rationality to arbitrary n-dependent optimization scales requires a real argument rather than substituting a path into the semialgebraic surrogate: the logarithmic volume correction may be exponentiated by the absence probability.

Similarly the global set-cover repertoire still lacks a general deterministic occupancy/packing bridge. The theorem here supplies a local probability mechanism for true universal outsider constraints, in contrast to only positive bounded witness patterns, but does not assert the remaining global step.

Dependency A: c4_finite_pattern_probability_final/proof.md (elementary semialgebraic volume surrogate and rational fixed-arity occurrence via descending degree trimming). The weighted lemma uses exact conditional masses, not the surrogate, so its statement is distribution-free. Standard polynomial sign-pattern/VC epsilon-net bounds and definable choice from real algebraic geometry are used only in the isolated semialgebraic application.

Primary references for the standard tools in §3: Basu, Pollack and Roy, *An asymptotically tight bound on the number of semi-algebraically connected components of realizable sign conditions*, Combinatorica 29 (2009), 523–546, https://arxiv.org/abs/math/0603256 (fixed-degree, fixed-variable sign-condition polynomial bound including zeros); Haussler and Welzl, *Epsilon-Nets and Simplex Range Queries*, Discrete Comput. Geom. 2 (1987), 127–151, https://link.springer.com/article/10.1007/BF02187876 (epsilon-net/double-sampling theorem). The polynomial growth and high-probability empty-range application here are standard consequences; the specialized weighted tuple reduction and threshold comparison are proved directly.
