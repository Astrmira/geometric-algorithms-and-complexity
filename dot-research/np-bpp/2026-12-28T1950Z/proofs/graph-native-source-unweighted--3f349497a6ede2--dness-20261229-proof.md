# Deterministic unweighted LP on a random proper exact5 source ensemble

Date 2026-12-29. Strengthens the preceding distribution-specific generic-positive-weight arrangement proof to ordinary actual signed incidence with coefficients ±1 and no algorithmic randomness. Uses a separate uniform configuration ensemble rather than five-layer partitions. This is random-input SAT witness acquisition, not arbitrary worst-case SAT or a randomized reduction preserving arbitrary instances. The algorithm may return UNKNOWN on infeasible LP.

## 1. GF2 strict NBC property removes coefficient randomization

Use actual unsigned cubic row incidence B mod2 and actual signed real incidence A, ±1 entries. For any row subset independent over GF2, a square row minor has odd determinant modulo2, and the same signed real minor has odd integer determinant, hence nonzero. Therefore those rows are independent for EVERY literal sign choice.

For an active row subset S, require no nonzero GF2 dependence whose support lies in S or contains only one row outside S. Equivalently S is independent and adding any single outside row stays independent. Then the same holds in the actual signed real row matroid, so by the previous proof S is NBC for every row order. The region formula and broken-circuit theorem (primary exposition references in previous note) imply that for independent uniform global polarity flips of all literals within each row, conditional on any actual scope graph and any initial signs, probability strict A x>0 feasible is at least Pr_S(this GF2 property) under Bernoulli-half independent activation S. LP itself is deterministic with integer coefficients: solve A x>=1, take signs of nonzero real/rational solution, assign zeros arbitrarily, verify all actual clauses. There is no need to sample S in algorithm, only in analysis. A chamber is exactly one feasible strict sign pattern. Input row flips are part of distribution, not a SAT-preserving operation on arbitrary source.

## 2. Configuration model parity union bound

Let n be divisible by3, m=5n/3, uniformly match 5n variable stubs (five per variable) to 5n row stubs (three per row). Initially allow repeated incidences within rows. Active S independent Bernoulli1/2 on rows, with K=|S|. With probability 1-exp(-Omega(n)), K+1<=kappa n for kappa=21/25 (.84), since E K=5n/6. Condition on any such actual active slot set.

For r chosen distinct rows, their 3r variable stubs are a uniform subset of the 5n variable stubs. They have zero XOR incidence precisely when each variable contributes even count (0,2,4), so
    Pr(XORzero) = [z^(3r)](1+10 z^2+5 z^4)^n / binom(5n,3r).
For any z>0 the coefficient is <=(1+10 z^2+5 z^4)^n/z^(3r). The number of r-row choices with <=1 outside S is binom(K,r)+(m-K)binom(K,r-1) <=(m+1)binom(K+1,r) <=(m+1) exp(kappa n H(alpha/kappa)), alpha=r/n (monotone entropy upper bound in K+1). Here alpha<=kappa since r<=K+1. With H(x)=-x ln x-(1-x)ln(1-x), tail union bound for each r is
    (m+1)(5n+1) exp(n g(alpha)),
    g(alpha)=kappa H(alpha/kappa) + inf_{u>0}[ln(1+10u+5u^2)-(3alpha/2)ln u] -5H(3alpha/5).
The positive minimizer u uniquely solves
    alpha=20u(1+u)/(3(1+10u+5u^2)),
because log generating derivative is a strictly increasing weighted mean of degrees. Its range is alpha in (0,4/3), covering (0,kappa]. Thus g continuous there and tends to0 at alpha=0 (u tends to0 linearly in alpha).

## 3. Exact analytic negativity, no numerical extrapolation

Differentiate by the envelope theorem (or direct chain rule with minimizing u) for 0<alpha<kappa:
    g'(alpha)=ln[(kappa-alpha)*alpha^2*(3/5)^3/(u^(3/2)*(1-3alpha/5)^3)].
All terms positive. To check this logarithm negative, square the numerator ratio and compare with1. Substituting alpha(u), exact expansion gives
    ((kappa-alpha)*alpha^2*(3/5)^3)^2 - u^3*(1-3alpha/5)^6
    = -u^3 P(u)/(15625*(5u^2+10u+1)^6),
where P coefficients in descending power order (degree12 to constant) are
    15625, 562500, 8531250, 61550900, 315001575, 935450760,
    1428643260, 969674376, 327387879, 49083956, 273714, -453564, 15625.
All high coefficients positive. For u>=0,
    P(u)>=Q(u)=327387879u^4+49083956u^3+273714u^2-453564u+15625.
Q''(u)>0, and exact rational derivative values at l=9/200=.045, h=23/500=.046 are -22823650809/2000000 and +333410845293/31250000, respectively. Therefore its unique nonnegative global minimum lies in [l,h]. On that interval all positive-power terms nondecrease and the negative linear term loses at most 453564(h-l). Consequently
    Q(u)>=Q(l)-453564(h-l)=1808955618919/1600000000>1100.
Outside interval Q is no smaller than its minimum. Thus P strictly positive everywhere u>=0 and g'<0 for 0<alpha<kappa. Since g(0)=0 by limit, g(alpha)<0 throughout (0,kappa] with endpoint by continuity. On every fixed alpha>=epsilon>0 it has a uniform negative constant; the union over r>=epsilon n is exponentially small despite polynomial prefactors. This exact calculation was independently checked by symbolic expansion and rational derivative arithmetic.

Small r separately: XORzero requires 3r even, hence r even >=2. It touches at most 3r/2 variables (each contributing >=2). Ignore active condition entirely, union over all r rows and all variable sets of size 3r/2 containing their stubs; for r small enough that 3r/2<=n:
    binom(m,r) binom(n,3r/2) (3r/(2n))^(3r)
    <= [C sqrt(r/n)]^r,
    C=e^(5/2)*(5/3)*(3/2)^(3/2)<38.
For epsilon=1/10000, base <=.38 for r<=epsilon n. For 2<=r<=sqrt(n) sum bounds by geometric series with base<=38 n^(-1/4), tending to0; for sqrt(n)<r<=epsilon n exponential tail. This proves w.h.p. no GF2 dependence at all with <=1 outside active S. Unlike a crude m multiplier in the small-r union, this correctly handles r=2 and repeated incidences before simplicity.

## 4. Conditioning to proper connected distinct actual source

**Simplicity (no repeated variable within a row).** Count X unordered pairs of parallel incidence edges. Potential pair events specify variable v, two of its 5 stubs, row r, two of its3 stubs, and one of two cross-bijections. There are n*m*10*3*2=100n^2, each probability 1/(5n(5n-1)), hence E X ->4. For fixed k, factorial moment E[(X)_k] is dominated by k events on disjoint variable and row vertices: count (100n^2)^k(1+o(1)), probability 1/(5n)_(2k), contribution ->4^k. For any other compatible distinct-event tuple, let b be number of occupied variable-row endpoint pairs in the union, e prescribed distinct stub edges, v+w distinct endpoint vertices. Each occupied endpoint pair has >=2 prescribed edges, so e>=2b and v+w<=2b. Unless all endpoint pairs disjoint and each exactly two edges, there is strict gap v+w-e<=-1. If all pairs disjoint and exactly two edges the tuple is the dominant case (each pair corresponds to its unique possible event). For fixed k, bounded degrees/stubs and finitely many overlap schemes give O(n^(v+w)) choices and O(n^(-e)) probability, so other compatible contributions O(1/n); incompatible zero. Thus every fixed factorial moment tends to4^k. Bonferroni inclusion-exclusion for P(X=0), truncated at alternating even/odd fixed k then k->infinity, gives limit exp(-4)>0. This self-contained proof requires no general configuration theorem.

**Connectivity.** If disconnected, some union of components has s<=n/2 variable vertices and t=5s/3 row vertices integral. Probability all5s stubs connect internally to a fixed pair of vertex sets is 1/binom(5n,5s). Union count binom(n,s) binom(m,5s/3), entropy exponent -(7/3)nH(s/n), with polynomial prefactor. For s>=epsilon n and <=n/2 exponential. For s<=epsilon n the elementary binomial bounds give [e^(8/3)(s/n)^(7/3)]^s, sum o(1) by splitting sqrt(n) with epsilon small. Hence connectivity w.h.p.

**Distinct proper scopes.** Two distinct rows sharing the same triple of distinct variables have expectation O(1/n) in unconditioned model: choose row pair O(n^2), variable triple O(n^3), bounded choices of six stub edges, probability O(n^-6). Thus absent w.h.p. Conditioning on simple, connected and distinct scopes has probability exp(-4)+o(1). All proved w.h.p. events (jointly with active independent S) remain w.h.p. after this conditioning. Actual scope rows are proper distinct triples, every variable exactly5 occurrences. Conditional law is uniform on such configuration-labeled graphs.

Combining sections1-4, on this proper connected exact5 ensemble with arbitrary base incidence signs fixed before independent uniform global row flips, the actual unweighted deterministic LP plus literal verification finds exact SAT with probability 1-o(1) over input. No generic coefficient randomness, no approximate arithmetic needed. By Markov, with probability 1-o(1) over scope graph, conditional success over row flips is also 1-o(1) (uniformly in the arbitrary base sign choices, since the GF2 lower event depends only on scopes). This is witness-producing random-input polynomial behavior, NOT a decision guarantee for arbitrary NO or adversarial YES. It does not conflict with fixed-gap hardness results or change the open NP target.

## 5. Finite controls (not used for proof)

Exact symbolic expansion and rational quartic estimates above, independent Python/SymPy. Predeclared 200 unconditioned configuration samples each n=30,60,120,240,600,1500 with independent Bernoulli-half rows; exact bitset Gaussian tested rank S and every outside extension. Successes 40,81,169,194,196,199. Simple raw draws 3,1,3,2,5,6 of 200, consistent with constant positive asymptotic simplicity but no rate estimate asserted.

Separately accept only proper distinct connected sampled configs, 30 at each n=30,60,120,240,600; required raw trials 2180,2251,1616,1402,1795. Strict GF2 NBC sufficient event on independent half subsets passed 13,18,28,30,30 respectively. Actual independent literal base signs and independent row flips tested ordinary signed unweighted LP strict feasibility; 26,29,30,30,30 SAT witnesses, each checked all original literal clauses. Numerical finite LP outputs accepted only after exact Boolean witness evaluation. No false NO inference from failed LP, and small finite results not substituted for asymptotic proof.

Conclusion: a distribution-specific deterministic source SAT search follows from GF2 parity-rank expansion, exact entropy, and real hyperplane chamber counting. The dominant new distinction is removal of coefficient randomization and no high-prob Hall-rank surrogate requirement beyond the proved uniform configuration property. Arbitrary NP algorithm remains completely open.
