# Rational squared target isolator: exact count floor, deterministic positive-score extraction, and conditional RP sampling from low-degree attainable syndrome moments

B4, 2026-12-28. This is a substantive extension of the exact rational coordinate-residue isolator and moment count theorem. It does NOT require that the target indicator be exactly representable. All statements concern the explicitly verified additive menu tree (including hidden-syndrome packet charts) and preserve the original physical target/coverage scope. Graph conceptual peer PASS (variance optimization and squared refinements); C3/C7 overlap cleared. No new raw sample, universal small variance, or general NP inclusion.

## 1. Exact rational Gram acquisition on actual reachable tuple multiplicities

Use a tree of explicit finite menus, adjacent compatibility tables, and contributions g_i(σ_i)∈GF(3)^δ. A tuple is compatible when all tree edges accept its local states. The target is total syndrome s=Σ_i g_i(σ_i)=0. Write Ω for all compatible tuples, M=|Ω| and Z=#{τ∈Ω:s(τ)=0}. If Ω is empty the system is already infeasible. Counts concern tuples, not just distinct attainable totals; several compatible tuples may have the same total syndrome.

Use the rational coordinate-residue indicator features Φ_h(s) from the preceding proof:

  Φ_h(s)_{J,a}=1[s|_J=a], |J|≤h, a∈GF(3)^J,

including the unit. Let b=Φ_h(0). The exact bilinear coproduct for group addition and moment SUM recursion compute all sums of these features over actual compatible tuples, including after conditioning on one coordinate of the total syndrome. Computation is over Q/integer arithmetic, never a modular count inferred to be an integer.

Define two rational symmetric positive semidefinite Gram matrices

  H = Σ_{τ∈Ω} Φ_h(s(τ)) Φ_h(s(τ))^T,
  G = Σ_{j=1}^δ Σ_{τ∈Ω: s_j(τ)≠0} Φ_h(s(τ)) Φ_h(s(τ))^T.                (1)

Thus H counts each compatible tuple once, and G counts each tuple exactly wt(s) times, where wt(s) is the number of its nonzero syndrome coordinates. No zero-syndrome tuple contributes to G. The multiplication of any two coordinate indicator features is either zero (their prescribed residues disagree on an overlapping set of coordinates) or the indicator feature on the union of their prescribed coordinates, of degree≤2h. Hence H is mechanically acquired by the unconditioned moment SUM DP at degree 2h. To acquire G, for each j run that DP with three total-residue buckets for coordinate j, taking only buckets 1,2 at the root. Sum their degree-2h moments over j and fill the Gram entries by the indicator product rule. This includes actual tuple multiplicity. A nonzero total having several nonzero coordinates is intentionally counted more than once in G, not treated as a disjoint union of tuples.

Every entry in H,G is an exact nonnegative integer ≤δM. Its bit length is polynomial in the explicit menu input because M≤product of menu sizes. Matrix dimension is D_h=Σ_{k≤h} binom(δ,k)3^k. Feature redundancy is harmless. A polynomial dependence in D_{2h}, δ, the explicit input size and 3^{O(h)} suffices. For δ≤poly(N), fixed h gives polynomial arithmetic; h=O(log N) gives quasipolynomial arithmetic. Use exact rational Gaussian elimination for subsequent linear solves.

If desired, for h=1 retain the equivalent smaller basis {1,1[s_j=1],1[s_j=2]} (unit and two nonconstant indicators per coordinate); the category-zero indicator is their complement. The all-support Gram H then uses only univariate and bivariate total-residue count tables, obtainable by the same tree product recursion with only 3 or 9 residue states. There are O(δ²) choices of one/two queried coordinates. For fixed h=1 this often gives a simpler practical H acquisition than a large generic feature dictionary. The G entries can likewise be acquired from total-residue counts of at most three coordinates (27 states) because of their one nonzero-coordinate condition. No empirical runtime or favorable rank on a raw chart is claimed.

## 2. Exact best quadratic isolator, without a semidefinite numerical approximation

Choose a coefficient vector p with b^T p=1. Define P(s)=p^T Φ_h(s), thus P(0)=1. Let

  E=p^T H p=Σ_{τ∈Ω} P(s(τ))²,
  V=p^T G p=Σ_{τ∈Ω} wt(s(τ)) P(s(τ))²,
  R=Σ_{τ∈Ω:s(τ)≠0} P(s(τ))².                                             (2)

These are ordinary nonnegative rational quantities. For any p normalized at zero,

  E=Z+R,       0≤R≤V.                                                     (3)

The inequality holds because wt(s)≥1 for each nonzero total. This is the key advantage of squared, rather than signed, moment sums.

Acquire p minimizing V with exact rational linear algebra. If ker G contains a vector w with b^T w≠0, normalize it to p; V=0 and this is precisely the exact isolator case of the previous theorem. Otherwise b is orthogonal to ker G, so for symmetric G it belongs to im G. Solve Gz=b. The rational scalar b^T z=z^T Gz is strictly positive: if it were zero, positive semidefiniteness would give Gz=0, contradicting b≠0. Put p=z/(b^T z). For any other normalized p'=p+r, b^T r=0, hence

  (p+r)^T G(p+r)=1/(b^T z)+r^T G r ≥ 1/(b^T z).

Thus the exact optimum is V=1/(b^T z)>0. Singular matrices cause no problem; solutions z differ by kernel vectors with b^T difference=0. The proof also covers redundant feature dictionaries. Alternatively any explicitly verified rational normalized p and certified V are sufficient for the subsequent algorithms, regardless of optimality.

Minimizing E using H is the same linear algebra with H in place of G. It minimizes the unweighted offzero residual R because Z is a constant independent of p, although Z is not known. It does not generally minimize the Hamming-weighted V. The cheaper H-only acquisition can still give exact NO by E<1, and the sampling procedure below uses directly measured E. No need to compute G for that particular certificate.

## 3. Strong deterministic and randomized count / target extraction

### 3.1. Exact count by a one-sided floor, independent of the total number of tuples

If the measured normalized p satisfies

  V < 1,                                                                 (4)

then (3) implies Z≤E<Z+1, hence

  Z = floor(E) exactly.                                                  (5)

It is essential that V be a certified exact rational value and the inequality strict. The target indicator polynomial itself may not be in the selected feature span, and M may be exponential; there is NO condition M V<1. This is an exact deterministic count of compatible zero-syndrome tuples.

For a prefix fixing any subset of local states, edges or other admissible menu restrictions, the remaining compatible tuples form a subset of the original Ω. Keep the SAME p. Its normalized target value is unchanged, and the corresponding V_prefix≤V by nonnegative terms. Thus (5) gives exact prefix counts with no reacquisition of p. Recompute moment sums with the restricted explicit tables. Sequentially choose a local state with positive exact count, obtaining a complete compatible zero-syndrome witness; choices are exhaustive over the explicit menu. If the root count is zero, this is exact NO for the represented target-necessary chart.

More generally for any verified additive integer local cost c(τ)=Σ_i c_i(σ_i), shift local minima and let C be the measured total cost span. The degree-2h moment SUM with coefficients in Q[t] and contribution t^{shifted cost}, as in the previous count-cost DP, computes

  E(t)=Σ_{τ∈Ω} t^{shifted c(τ)} P(s(τ))².

For every individual cost coefficient E_c, the nonzero residual in that cost bucket is ≤V. If (4) holds, floor each coefficient to obtain the exact integer target count polynomial. Find its first nonzero coefficient and use prefix moment cost floors to reconstruct a minimum-cost target. Complexity polynomial in C (pseudopolynomial in huge binary-coded costs); this is exact counted optimization, independently of signed moment cancellation. It requires the cost really be the verified additive objective on reconstructed tuples; arbitrary physical-row metric decompositions are not presumed.

### 3.2. Even without V<1: positive squared score yields a deterministic witness

Define the exact rational score

  S=E−V=Σ_{τ∈Ω} P(s(τ))² (1−wt(s(τ))).                                   (6)

Each zero target contributes exactly one, and every nonzero syndrome contributes a nonpositive number. Thus S>0 implies at least one zero-syndrome tuple. Compute the same score on each prefix using moment DP and the fixed p. It is additive over a disjoint partition into the next vertex's possible local states. If a prefix positive, at least one compatible next-state child is positive; choose such a child. At a full tuple a positive score is possible only at an actual zero target. This gives deterministic target extraction whenever the measured score is positive, even if V≥1 and exact integer counts are not available. If score nonpositive, it is not an exact NO certificate.

There is also the cheap one-sided NO test E<1: every target contributes one to E, so absence of such a contribution is forced. This uses H only and any normalized p (in particular its exact optimizer). The higher-degree moment certificate may fail; E≥1 is not evidence of target existence unless accompanied by an independent positive-score/count/witness certificate.

### 3.3. Nonnegative squared-weight law: conditional RP even with much larger variance

When E>0, define a probability distribution on compatible tuples by

  Pr(τ) = P(s(τ))² / E.

Weights are nonnegative rational. They need not factor by local menus, but exact conditional weight sums are available from the degree-2h moment DP, because products of two degree-h indicators have degree≤2h. Sample sequentially: condition all previous chosen local states, evaluate each next compatible state's total weight, and choose proportionally to these exact rational weights. Such conditional sampling is exact by the chain rule and the disjoint state partition. A zero total weight means that prefix has no mass and is not sampled. If root E=0, there is no target.

Rational sampling uses a common denominator (p's rational denominators squared suffice) and uniform random integer selection in the resulting integer interval. All numeral bit lengths are polynomial in the exact moment/linear-algebra input. Standard binary rejection from a containing power-of-two range accepts with probability at least 1/2; cap repeated rejection at a polynomial + logarithmic confidence budget to obtain a bounded-time sampler with arbitrarily small failure probability. A sampling failure is discarded, never an accepted witness.

On a YES chart with Z≥1 the probability of a target is exactly

  Z/E = Z/(Z+R) ≥ 1/(1+V).                                                (7)

Alternatively using only H, measured E gives the lower bound 1/E on YES, and if E−V positive then probability is also at least 1−V/E. There is no dependence on M in (7). If V≤poly(N), polynomially many independent trials suffice for a constant high probability of a true target. If V≤exp(O(log²N)), quasi-polynomially many suffice. Verify every sampled total equals zero and verify the reconstructed original physical target before acceptance. A chart with no actual compatible zero target can never generate a false exact acceptance. Thus this is a conditional one-sided randomized polynomial/QP algorithm when feature acquisition and the corresponding measured variance budget are within the stated overall complexity. On a promised YES whose measured variance is too large, this method is UNKNOWN (not a claimed NO).

More explicitly, t≥(1+V)log(1/η) exact-law trials suffice when the bound V is finite, with negligible/capped rational-sampling failure accounted separately. Use a predeclared polynomial/QP cap to maintain the claimed running time; do not claim universal time if the measured V exceeds the cap. The cheaper E-bound works analogously. This uses no unverified assumption of independence of local physical variables; the exact law is attained by conditional moment DP on the specified compatible-tuple tree.

### 3.4. Earlier signed count rounding is valid but now secondary

Let M=|Ω| and A=Σ_{τ∈Ω}P(s(τ)), computable at degree h. Then

  |A−Z| ≤ sqrt(M R) ≤ sqrt(M V)

by Cauchy-Schwarz across actual offzero tuple multiplicities. If M V<1/4, rounding A to the nearest integer gives Z (strict inequality avoids a tie). The same certificate works for every prefix or cost subset. This was our initial approximate isolator test; (4)-(5) using squared moments strictly strengthens it, at the cost of using degree 2h moments already available to acquire the Gram. All variance/count bounds are rational exact, not Monte Carlo estimates.

## 4. Strict scalable rational approximate-isolator control with no exact degree-one separator

We construct an explicit abstract additive menu tree. It proves a separation of exact and approximate coordinate-degree-one target isolation; it is not newly compiled physical cubic data.

Take integer m≥1. Hard syndrome coordinates are named u_i,v_i for i=0,...,m and w_i for i=0,...,m−1; their number is d=3m+2. For a vector of coefficients with these names, form d equations, each row a distinct nonzero binary support vector in GF3^d:

  u_i+v_i=1                          for 0≤i≤m,
  w_i+v_i=1                          for 0≤i<m,
  u_i+w_i+v_{i+1}=1                  for 0≤i<m,
  u_m=1.                                                                   (8)

These are rational coefficient equations, not new GF3 physical clauses. The syndrome vectors are the 0/1 coefficient rows of (8). There are exactly d such rows; their coordinate supports are distinct. Equations (8) imply w_i=u_i, v_i=1−u_i, and 2u_i=u_{i+1}. The terminal u_m=1 fixes uniquely over Q

  u_i=w_i=2^{i−m} (w only when i<m),  v_i=1−2^{i−m}.

Thus the d-row rational matrix is invertible. Add one EXTRA nonzero binary syndrome vector r_*=e_{u_m}+e_{u_0}, distinct from the d earlier rows. It has coefficient sum 1+2^{-m}. The affine polynomial

  P(s)=1−a^T s,                                                            (9)

where a is the unique solution to (8), has P(0)=1, vanishes on the d original vectors, and equals −2^{-m} at the extra point.

Degree-one residue feature polynomials are additive univariate functions, hence restrict to ordinary affine polynomials on a binary subcube. Any degree-one exact isolator for a support including these d+1 nonzero vectors and zero must have constant1 after restricting all other coordinates to zero; it must vanish on the d independent rows, so its coefficients there are uniquely (8). It cannot also vanish on the extra row. Thus no exact degree-one separator exists.

To obtain exponentially many actual reachable totals, take an additional k=floor(m/2) binary coordinates and a path of menus with a common mode. The first vertex has mode-0 singleton state (hard syndrome zero) and mode-1 states for each of the d+1 nonzero hard vectors. Each subsequent vertex i for an auxiliary coordinate has one mode-0 singleton state contributing0 and two mode-1 choices 0 or e_i in that auxiliary coordinate. Adjacent vertices require the same mode; no other constraint. All contributions are actual GF3 syndrome vectors; disjoint coordinate supports imply no wrap in the displayed totals. The reachable support is precisely

  {0} ∪ (d+1 hard rows) × {0,1}^k,

with one compatible tuple per point, M=1+(d+1)2^k, target count one. All auxiliaries zero in mode0. Restricting auxiliaries to zero gives the earlier impossibility of exact degree-one isolation. The witness P in (9) ignores auxiliary coordinates and is still a degree-one coordinate-residue polynomial, normalized. Every offzero tuple has P=0 except the extra row combined with any auxiliary choices, where P=−2^{-m}. Its Hamming weight is 2 plus the auxiliary Hamming weight. Therefore

  R_witness = 2^k 4^{-m},
  V_witness = (2+k/2)2^k 4^{-m} ≤ (k+2)2^k 4^{-m}.                       (10)

In particular V<1 already for the fixed m values below, and exact squared count floor applies although an exact degree-one indicator is impossible. For m≥16,

  M V ≤ (3m+4)(k+2)4^{k−m} ≤ 4m² 2^{-m} < 1/4,

using k≤m/2, 3m+4≤4m and k+2≤m, and the decreasing bound for m≥16. Even the weaker signed-count rounding would succeed there. The support size and M are exponential in m, rather than a single small explicit set of reachable totals; the menu description is polynomial size. This is an exponential-support strict separation of exact algebraic isolation versus certified approximate-square isolation. It does not assert that the particular easy abstract tree requires any of these sophisticated solvers.

If the mode-0 state is deleted and the remaining modes enforced, there is no zero target. The unweighted all-support Gram E on this modified system is exactly the offzero square sum; (10) is a certificate E<1. Addition of the mode-0 target increases the minimum of the normalized all-support objective by exactly one since P(0)=1 for every candidate p. This yields a separate exact NO-only certificate on a closely related abstract control.

## 5. Fixed exact rational replay

The companion standalone JS uses no raw inventory. For fixed m=4,8,16, k=2,4,8, it verifies the distinct hard rows, exact full rational hard rank, impossibility of exact degree-one isolation (the d+1 points have full affine rank d), the explicit rational recurrence solution, and actual multiplicities. On this binary support it uses the equivalent affine degree-one basis [1,s_1,...,s_{d+k}]. It explicitly enumerates all compatible nonzero tuples for these fixed small controls, forms their unweighted and Hamming-weighted Grams and first moments, and independently verifies the entire Gram and moment arrays by closed-form sums over independent auxiliary subsets (the same moment identities exploited by tree DP). Exact fraction-free Bareiss solve and rational residual checks implement the normalized PSD optimizers, not a floating eigen bound.

For m=4,8,16 respectively:
* hard dimension 14,26,50, affine feature ranks 17,31,59; compatible tuple counts 61,433,13057.
* No exact degree-one isolator in each case.
* Witness M V=183/64,433/1024,39171/8388608.
* Optimized M V=1067744/1348909,180515968/1399029525,748576820992/505365804871359. Thus signed Cauchy rounding is unavailable at m=4, succeeds at m=8 and16 with count exactly1 (m=8's simple witness fails signed rounding, optimum succeeds).
* All optimized V values are strictly<1. Exact squared moment floor gives count1 for ALL three controls, including m=4 not certified by signed rounding. The score E−V is positive in all. The m=4 squared moment is 5487439953563/5458666470843, positive score 5416606044155/5458666470843; the squared law has exact target probability reciprocal to that squared moment.
* Rational squared moments are also grouped into every Hamming cost bucket (17,31,59 buckets). Hamming is truly additive in these controls (hard vector has no overlap with auxiliary coordinates). Every bucket floor is exact, only cost0 count1; the replay verifies weighted sum equals optimized V.
* On the mode-0-deleted controls the optimized unweighted E is 60/12017,432/5322271,13056/657136681019, all positive but strictly<1, hence exact NO certificates via all-support Gram alone. Adding the true zero target gives exactly these minima plus one, independently verified.

These are fixed abstract arithmetic controls and method separations, not raw performance claims. Sampling probability is derived exactly from weights; no empirical random success claim needed.

## 6. Honest low-degree squared-law boundary and actual scope

Consider the independent uniform full GF3^δ cube (one actual compatible tuple per residue vector, e.g. δ independent ternary coordinate menus). It has target zero unique and is trivially solvable by other methods. We can state the exact best possible success probability for ANY squared degree-h coordinate-feature law here, so the method is not a universal low-degree theorem.

Equip functions on the full cube with the uniform probability inner product. In each one-coordinate three-point function space take an orthonormal basis consisting of the constant1 and two nonconstant mean-zero functions. The sum of squared values of all three basis functions at any fixed point is exactly3 (the squared norm of the point-evaluation functional), so the nonconstant contribution is2. Tensor products having at most h nonconstant factors form an orthonormal basis for the coordinate-feature degree≤h function space: they expand in indicator features on the selected coordinates, and each such indicator likewise expands in the tensor basis on its own coordinates. The squared norm of evaluation at all-zero is therefore

  D'_h = Σ_{j=0}^{min(h,δ)} binom(δ,j) 2^j.

For any function P in this space with P(0)=1, Cauchy-Schwarz gives mean(P²)≥1/D'_h, with equality at the normalized evaluation kernel (proportional to the sum of each basis element times its value at zero). This kernel is rational as a function of residue indicators: the single-coordinate nonconstant kernel at zero is 3·1[s_j=0]−1, and the degree-h kernel is the sum of products of these on all subsets of size≤h, divided by D'_h. Thus the rational degree-h minimum attained all-support E is exactly 3^δ/D'_h.

The squared target sampling probability is consequently at most

  D'_h / 3^δ = Pr[Binomial(δ,2/3)≤h],

and this bound is attained by the optimal normalized rational kernel. For h≤(2/3−η)δ with fixed η>0, the bound is exponentially small in δ (the elementary Chernoff tail bound). In particular fixed/logarithmic h with linear δ gives very small probability, and V≥E−1 is large. This is a strict limitation on THIS squared-feature law; it is not a global algorithmic lower bound. The exact-isolator degree δ lower from the previous proof is consistent with this stronger approximate-law characterization.

Actual scope: the separately acquired N2115 local packet benchmark has hidden dimension δ=64. The h=1 all-support H diagnostic could use only exact univariate/bivariate syndrome count tables on that supplied tree; no such Gram acquisition or count result on the raw benchmark by this worker. The measured variance or E could be too large. On a verified full target-necessary chart, exact NO tests apply only to represented exact targets; no arbitrary all-legal fixed-gap lower is inferred from an odd/affine restriction alone. Positive target witnesses, or partial covered words with separately verified actual owner pay and legal trim, are checked on the original physical inventory. The theoretical gain is a certified small SQUARED RESIDUAL route even when exact target feature isolation fails, with deterministic count floor under V<1 and RP under measured polynomial V. It supplies no generic small variance, no universal NP⊆BPTIME(n^{O(log n)}) or NP⊆BPP proof.
