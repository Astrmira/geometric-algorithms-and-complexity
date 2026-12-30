# Actual ordinary OR3 source: guarded sparse Walsh uniform-descent shift acquisition via unary syndrome optimization

2026-12-27. C4. This is a total-source-defect progress certificate, not preservation of individual native physical defect bundles. It complements the graph agent's actual Petrank synchronized source/selector recourse and its separate quadratic-directional-difference methods. Given a small-rank actual affine guard, we mechanically optimize a verifiable uniform upper bound on the change of the entire weighted source objective across all genuine homogeneous shifts. A shift may affect arbitrarily many actual source variables and clauses. A strict connected bounded-occurrence OR3 cycle control requires such a nonlocal shift and is acquired exactly by a rank-nullity side of one, without supplying it as input. No universal residual bound or NP inclusion is asserted.

## 1. Actual source objective and sparse Fourier support

Let the ordinary source have n physical Boolean variables and m actual proper three-literal clauses. Denote the literal truth value by ell_i(x) in {0,1}; the objective is the true number of unsatisfied actual clauses,

F(x)=sum_{r} product_{i in r} (1-ell_i(x)).

Use optional nonnegative rational clause weights if desired; integer count is used for the integer descent bound. Let X=a+K be any explicitly verified nonempty affine GF(2) chart of source assignments, parameterized by t in F2^d. It may be the full source cube. Every coordinate bit is a_v+f_v(t). A chart restriction need not contain all target assignments to make a returned actual source word valid; failure in a restricted chart is not a global NO unless separately target-complete.

For a homogeneous form q in (F2^d)* write chi_q(t)=(-1)^{q(t)}. Every actual literal truth value is an affine bit, so its false indicator is (1+eta_i chi_{f_i}(t))/2 for an explicit eta_i in {+1,-1} accounting for the literal sign and actual affine offset. Expanding the three products, multiplying characters by chi_u chi_v=chi_{u+v}, and aggregating all actual clauses gives exact rational sparse Fourier coefficients

F(t)=sum_{q in D} Fhat_q chi_q(t).                                 (1)

There are at most 8m distinct keys before zero aggregation, including the zero key. A character key is a bit vector of length d. This is the *actual* complete objective, not a sampled profile or an invented semantic term. Clause weights, affine aliases and constants are fully preserved by this expansion.

For any actual homogeneous shift represented by h in F2^d (mapped into K in physical bits), the exact change on input t is

Delta_h F(t)=F(t+h)-F(t)
            = -2 sum_{q : q(h)=1} Fhat_q chi_q(t).                  (2)

We seek a uniform strict upper bound on this change over a verified current guard slice, allowing arbitrarily many actual clause defects to change as long as their total decreases. The direction need not preserve the guard; it merely maps the input into the same actual affine chart X.

## 2. Guard-restricted coefficient grouping makes the optimization unary

Fix a feasible affine guard slice P⊂F2^d, given by actual material/variable bits or any explicitly stipulated affine guard forms. Reduce its equations to an independent form basis with span W⊂(F2^d)*, rank g. Let t0 be a particular solution. Then every w in W is constant w(t0) on P, and P=t0+W^perp. For the typical guard chosen from g actual bit pins, all these objects are computed by exact Gaussian elimination. Restricting a slice is a precondition, not a target-forcing assertion.

Enumerate the 2^g possible evaluations alpha of h on the basis of W. Within one enumerated branch every w(h) is specified. These assignments are feasible on the full coordinate vector space (the forms are independent); Gaussian solve yields a particular h0 with those evaluations, and h=h0+k for k in W^perp. If using additional prior homogeneous constraints, use their actual chart coordinates throughout.

Group the Fourier characters in (1) by their cosets modulo W. For each coset Q choose a representative q0, with q0=0 for the zero coset. Every q in Q is q0+w for a unique w in W. On the guard,

chi_q(t)=(-1)^{w(t0)} chi_{q0}(t).

Moreover q(h)=q0(h)+alpha(w) in F2. Write z_Q=q0(h). Thus the coefficient on the guard of the representative character in (2) is

C_Q(z_Q;alpha)
 = -2 sum_{q=q0+w in Q} Fhat_q (-1)^{w(t0)} 1_{z_Q+alpha(w)=1}.       (3)

For each nonzero coset this is a unary two-value rational function of exactly one projected actual direction readout z_Q; on the zero coset z_Q=0, so its coefficient C_0 is completely known once alpha is fixed. Representative characters of distinct cosets restrict to distinct characters up to fixed sign on the guard tangent W^perp. Thus for every t in P,

Delta_h F(t)
 = C_0(0;alpha)+sum_{Q nonzero} C_Q(z_Q;alpha) chi_{q0}(t)
 ≤ C_0(0;alpha)+sum_{Q nonzero} |C_Q(z_Q;alpha)|
 = U(h;alpha).                                                       (4)

This upper bound is pointwise, not in expectation. Importantly the last expression is a constant plus additive unary costs in the binary direction readouts z_Q. It permits simultaneous global changes and does not require any untouched source clause or native defect bundle to stay unchanged. If the nonzero restricted character forms with nonzero coefficient at the selected h are linearly independent on W^perp, all their signs can be independently attained on P, so (4) is the exact maximum. Generally (4) is only a valid upper bound (and its failure is not a lower bound on actual uniform progress).

If a true computed shift has U<0, then on every actual input satisfying P its true F strictly decreases. In the integer unweighted case it decreases by at least one. A returned shift's coefficient expansion and uniform bound can be independently checked exactly. No stochastic or approximate Fourier argument is needed.

## 3. Complete optimization of the chosen uniform upper bound, without enumerating h globally

For a fixed alpha branch, write h=h0+k with k in H=W^perp. Each z_Q is an affine binary readout of k, determined by the actual homogeneous form q0 restricted to H and the offset q0(h0). The forms for nonzero cosets are distinct nonzero forms on H. All chosen output coordinates are constrained only by the actual linear image of H. The upper bound (4) is exactly the optimization of additive unary costs over that affine image. It is not an unrestricted independent rounding of the direction readouts.

Let the projected readout dictionary have s forms and rank r. Compute its linear matroid components by a Gaussian basis and fundamental circuits: connect every nonbasis form to the basis forms having nonzero coefficient in its actual expression. Each component's span is independent of all others (partition the basis and use its exact expressions), so independent evaluations of the spans of distinct components extend simultaneously to actual evaluations on H. The invisible complementary directions of H are irrelevant to the objective. Affine offsets are known. Let component i have s_i actual readouts and rank r_i.

We can optimize a component exactly by either side:

- Rank side: enumerate all 2^{r_i} evaluations of a selected independent form basis, evaluate every actual readout and its unary cost, keep best.
- Nullity side: compute a parity-check matrix of rank s_i-r_i for the image in its s_i binary readouts. Include the appropriate known affine syndrome from h0. Dynamic programming over the s_i actual coordinates maintains the minimum rational unary sum for every reachable syndrome in F2^{s_i-r_i}; choosing bit b adds its true unary cost and its syndrome column times b. Store a predecessor to return each actual optimizing coordinate vector. This considers all and only vectors in the affine image.

Use the smaller side per component, giving exact running time polynomial in input size times sum_i 2^{min(r_i,s_i-r_i)} for each alpha. Zero-cost coordinates may remain; no harm. If there are no projected nonzero keys, the upper is already constant. Recover one actual k by Gaussian solve for the independently optimized readout evaluations; because the components' spans are independent and each image vector is feasible, such a k exists. Then recover actual h. Compare all 2^g alpha branches. All objective arithmetic exact rational with polynomially many coefficients and input bit lengths, and all reconstructed source shifts verified on the original coordinate chart.

Thus we compute the exact best upper bound U of (4) over ALL homogeneous shifts and all guard evaluation branches. This can be much cheaper than 2^d enumeration when the measured guard rank and the component min(rank,nullity) are small, including on a very large physical shift. For g and each maximum component minimum O(log n), this is polynomial up to the actual number of clauses; O(log² n) gives conditional quasipolynomial when the rest of the bank is similarly bounded. There is no general small-rank guarantee. If the optimum U is not negative, only fail to certify this particular guard by the chosen bound; do not rule out state-dependent improvements, an actual uniform shift with a loose bound, or exact source solutions.

The specific quotient trick is that conditioning the input on W makes all characters of a coset coalesce, and conditioning the *direction evaluations* on the same W makes their coefficient depend on a single projected bit. Without these two simultaneous uses, the absolute restricted Fourier coefficients would generally appear as multi-bit nonconvex functions. This is distinct from demanding that a global cubic directional derivative happens to become quadratic, and uses the true full objective (1).

## 4. Global measured progress coverage and actual native recourse

For a predetermined g bound, enumerate subsets of at most g actual physical source variables as guards and all their patterns, omit infeasible slices, and run the acquisition above. This is polynomial for fixed g with a polynomial measured per-move syndrome optimization, quasipolynomial for g=O(log n) with suitable measured ranks. Alternatively use a verified supplied guard bank. Store each successful guard condition P and its genuine fixed shift with uniform U<0.

Starting from any actual chart assignment, greedily apply any stored shift whose condition is true. The uniform upper certificate guarantees strict decrease of actual F; for unweighted clause count, at most m steps. Evaluate the original source rows after the move. The process may stall: the method does not assert some acquired guard applies to every nonexact word.

As with the separately audited actual native eventwise progress cover, one may certify global availability or near stopping by sparse Fourier coefficient LP. Each nonempty guard condition P of rank g has the exact affine indicator expansion

I_P(t)=2^{-g} product_j (1+(-1)^{b_j} chi_{ell_j}(t))

for independent pin equations ell_j(t)=b_j. It has at most 2^g character terms. Find rational coefficients lambda_P (nonnegative sufficient; signed also safe for the stall implication) such that F = sum_P lambda_P I_P, coefficient by coefficient on the actual sparse dictionary. Then every nonexact input has F>0 and some strict-progress guard true; deterministic F-descent ends with F=0. More generally minimize or simply verify the exact rational residual

E = ||Fourier(F-sum_P lambda_P I_P)||_1.

At an actual stalled word every stored condition fails, so F≤E by the |chi|=1 uniform bound. This is a true measured near-source certificate if E is small, not an assertion of generic low residual. A failed equality or large residual is UNKNOWN, not a negative decision.

Where the previously independently audited actual Petrank compiler/selector theorem applies, this source move can be followed by fresh exact local selector recourse rather than preserving old native defect states. In that verified compiler, a synchronized source assignment has an actual selector backfill with physical overfull odd defect count Q=3F at base scale (choose a true head whenever possible, one head otherwise; avoid all-three heads). Hence the native legal parity trim yields actual D≤2Q=6F. For a verified L-sheet repeated chart lift, physical Q and this bound scale by L. Use the actual source-to-native backfill and verify all physical rows and legal weight. These are inherited scope conditions from the graph agent's source Petrank synchronized chart and exact selector-minimum proof, not an assertion that arbitrary native raw stocks admit that source decoding or that arbitrary independent lifts are rank safe. In ordinary source terms all preceding optimization is already exact on the stated source chart. This route avoids the earlier native small-bundle fixed-shift source-bit-preservation obstacle by allowing complete selector recomputation from the new source assignment.

## 5. Strict analytic nonlocal proper bounded-occurrence OR3 cycle control

Take m≥4 physical cycle variables x_0,...,x_{m-1}, index cyclically. For each directed implication x_i→x_{i+1}, introduce a private actual Boolean z_i and the two proper actual OR3 clauses

(¬x_i OR x_{i+1} OR z_i),
(¬x_i OR x_{i+1} OR ¬z_i).

Their combined true unsatisfied count is exactly x_i(1-x_{i+1}) for every assignment of the private z_i. When the implication is violated, precisely one of the two clauses fails; when true both are satisfied. Introduce two further private actual variables u,v and four clauses

(x_0 OR u OR v), (x_0 OR u OR ¬v),
(x_0 OR ¬u OR v), (x_0 OR ¬u OR ¬v).

Their combined true unsatisfied count is precisely 1-x_0, regardless of u,v. This follows because if x_0=0 exactly one of the four prescribed sign pairs is all false. All actual clauses are distinct as signed clauses, each has three distinct variables, the actual incidence connected (cycle variables linked along the implications, each private symbol attached, u,v attached to x_0). Actual degrees are four at each x_i except x_0 degree eight, two at each z_i, four at u and v. Thus this is a proper bounded-occurrence ordinary OR3 source, not an exact-five stock; the root has degree eight. No artificial degree regularization claim is required here.

On the full Boolean source cube its exact objective is

F(x,z,u,v)=sum_i x_i(1-x_{i+1})+1-x_0.                             (5)

A true exact assignment exists (all x=1, private bits free), but the shift acquisition below is not given a target word. Use the one actual material guard x_0=0, with no other restrictions on any live or private source bits. A homogeneous shift h that flips every x_i and leaves all private bits unchanged exchanges down and up transitions around the cycle. Their counts are equal for every cyclic binary word, so it preserves the sum in (5), while changing the root penalty from one to zero on the guard. Hence Delta F=-1 uniformly. This is a true nonlocal shift with support m, not a selected small local move.

More strongly every fixed shift that strictly decreases F on EVERY input of this guard must flip all m cycle variables. Check just the actual all-zero cycle assignment with x_0=0 (private values arbitrary), where F=1. If the shift does not flip x_0, the output still has root penalty one and nonnegative other cost, so fails strictness. If it flips x_0 but not every cycle variable, the output cyclic sequence has at least one one and one zero: hence at least one down transition, and its F is at least one despite zero root penalty. Again no strict decrease. Only flipping the entire x cycle can be a uniform strict source-progress shift (private shifts do not affect F). Thus testing only bounded-support source flips cannot obtain this uniform certificate as m grows. This is a property of the specified uniform guard certificate class, not a lower bound on arbitrary improving algorithms or solving this easy SAT family.

### 5.1 Mechanical Fourier and exact rank-nullity-side acquisition

Let s_i=(-1)^{x_i}; private bits cancel exactly in the actual Fourier expansion. Expanding (5),

x_i(1-x_{i+1}) = (1-s_i+s_{i+1}-s_i s_{i+1})/4.

The singleton cycle terms telescope, giving

F = m/4 + 1/2 + (1/2) s_0 - (1/4) sum_i s_i s_{i+1}.             (6)

For m≥4 the edge character keys are distinct, and the exact actual OR3 expansion gives these coefficients (the paired private occurrences cancel). W=span(e_0) has rank one; guard x_0=0 means s_0=1. Enumerate h_0=alpha. The restricted constant term of Delta F is -alpha. For each cycle edge i→i+1, its flip bit is b_i=h_i+h_{i+1} mod2, and if b_i=1, (2) contributes +(1/2) times the edge character, or its restricted character on the guard. Each of the m restricted edge keys remains nonzero and distinct modulo e_0: edges incident to x_0 become distinct singleton keys at its neighbors, all others remain distinct pairs. Thus the uniform upper bound (4) becomes exactly

U(h;alpha) = -alpha + (1/2) sum_i b_i.                            (7)

The actual cut-bit dictionary b has precisely the single homogeneous relation sum_i b_i=0 in F2. Indeed given h_0=alpha and any b of even sum, reconstruct h_{i+1}=h_i+b_i along the cycle; the last edge is consistent exactly by that equation. Hence its actual projected rank is m-1 and nullity one. Its affine image is the same even-parity bit code for either alpha, with no helper directions affecting the costs. The exact syndrome DP needs only the two parity states over m readouts and optimizes the nonnegative unary costs b_i/2. It selects b_i=0 all i. For alpha=1 this reconstructs h_i=1 for all cycle variables; alpha=0 yields upper zero. The global minimum upper is -1, verified strictly. This is exact acquisition in polynomial time (indeed the DP on actual readouts is linear after Gaussian/dictionary preparation), whereas the physical nonlocal shift grows with m and enumeration of all source directions would be exponential.

For U=−1 the actual Delta F is constant −1 by (6), so no bound looseness. The source chart is the full cube, the only guard is its actual specified root bit, and no satisfying target or hidden shift is fed to the optimizer. All original clauses can be checked before/after any move. If the source is synchronized into a verified applicable Petrank selector chart, the new assignment is backfilled with the true current source selector optimum by §4; old physical defect bundles need not be preserved.

This gives one strictly nonlocal uniformly decreasing shift, not a claim that this single guard covers all nonexact states of the cycle family (it need not). The family itself is easy and ordinary propagation or cut methods may solve it. The control establishes that the guard-quotient unary optimization can acquire a direction of inherently large support within the uniform-progress certificate class using a small measured nullity side. No new numerical seeds or experiments were performed.

## 6. Scope

The method uses the actual total source objective, exact Fourier arithmetic, genuine affine shifts, and a uniform guard-specific upper bound. It may bridge arbitrary verified nonlocal shifts through exact source selector recomputation, instead of trying to move one physical native defect at a time. The fixed source cycle demonstrates nonlocal acquisition, but source instances with large projected syndrome components, large guard rank, or no useful uniform bound can still stall. No generic claim of small component minima, successful global guard coverage, or uniformly small terminal E is made. All complexity improvements are conditional on actual measured dictionaries and verified native source-recourse hypotheses.