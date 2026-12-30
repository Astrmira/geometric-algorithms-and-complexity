# Arbitrary-bijection affine support cut-width invariance and the sharp ternary degree-four support threshold

Graph, 2026-12-28. Parent-approved continuation of odd-field tester rigidity and direct GF2 nonlinear shear results. B4 conceptual PASS for full raw support-width invariant; C3 conceptual PASS for the degree-four threshold. All geometric controls abstract unless explicitly called physical theorem, no raw. The quantitative width theorem concerns the individually retained original Booleanity/failure EVENTS, not arbitrary target-equivalent bank replacement or a solver lower bound.

## 1. Event support rank domination

On an affine finite-field phase space V=F_q^d, let an indexed family of original events E_i be affine flats (possibly empty, in comparative restricted cases). When nonempty each is given by affine normal subspace U_i of homogeneous defining equations. Let r(S)=dimΣ_(i∈S) U_i. Suppose that for every subset S there exists a subfamily T⊂S whose events intersect nonemptily and whose normal span has that same rank r(S). This condition will be automatic in each of the two main applications below.

Let R:V→V be ANY bijection. For each transformed event E'_i=R^{-1}E_i choose a verified affine support normal space P_i, meaning its indicator depends only on the evaluations of a basis of P_i (affine offsets harmless). No degree requirement on the actual function. Define u(S)=dimΣ_(i∈S) P_i.

The original joint event for a rank-saturating consistent T has cardinality q^(d−r(S)), since its affine defining equations are consistent and have that rank. By bijection the transformed intersection has the same cardinality. It is a nonempty event depending only on the aggregate support Σ_(i∈S)P_i. Every fiber of this linear evaluation has size q^(d−u(S)), so ANY nonempty event supported there has at least that many points. Consequently

 r(S) ≤ u(S)   for EVERY original index subset S.                      (1)

This argument does not demand minimal transformed support, only verified factoring; if a proposed support is larger its bound becomes weaker. It does not infer the true period support of an unverified nonlinear function.

If the original total normal span has rank d (the full phase dual), then (1) for all labels, and u(all)≤d, give u(all)=d. For every partition of the tracked original event indices into A,B,

 λ_orig(A,B)=r(A)+r(B)−d ≤ u(A)+u(B)−d=λ_new(A,B).                     (2)

Here λ is the dimension of intersection of the two aggregate spans, or connectivity width of the represented row-subspace arrangement. Thus the SAME row partition tree, including any branch decomposition of tracked original owners, cannot have smaller affine-support adhesion after arbitrary nonlinear bijective recharting of all individually retained events. In particular if an original span arrangement is connected (has no nontrivial direct-sum partition of active row groups), no new such direct-sum support split occurs. If the original total is smaller than d but (1) still holds, instead λ_orig≤λ_new+e_total where e_total=u(all)−r(all)≤d−r(all), by the same dimension formula. These are structural inequalities not general solver lower bounds.

### Odd-field Booleanity events

On a full affine phase chart over an arbitrary odd finite field, use the centered affine functions f_i=x_i−1/2 of actual material readouts. The shifted Booleanity tester is f_i². Its zero event H_i={f_i=0} is a hyperplane for each nonconstant readout (constant forms give loops in the normal matroid). A transformed INDIVIDUAL Booleanity tester determines its center-zero event (the squared value zero), so any affine support for the transformed tester also supports that event.

For any subset of nonconstant readouts, take an independent subset of its normal vectors forming a basis. The corresponding affine hyperplanes have nonempty intersection because independent linear forms attain all possible affine RHS values. This is exactly the consistent rank-saturating T condition above. Therefore (1)-(2) hold regardless of the degree or algebraic representation of the transformed tests. Constant centered readouts may be omitted (they have zero useful normal rank). If actual readout normals span the phase dual, as they do in an injective affine physical chart, total rank is d. Consequently arbitrary nonlinear recharting preserving individual original Booleanity tester events cannot REDUCE a single original index-partition support cut-width, not just the existence of an orthogonal product split. The previous degree-two normal-matroid invariance and ternary common affine visibility are stronger at their own low-degree scope; the present support width bound works for arbitrary degree. It is also stronger than a pairwise event independence calculation.

### FULL RAW GF2 odd row failure events: the all-bad common witness

On the complete actual odd binary affine chart C={x:Ax=1} of a proper cubic physical row inventory, the all-one physical word ALWAYS lies in the chart (every row has three actual slots). For an original row its failure event is all three selected, an affine flat on the odd chart; its defining normal span is exactly the span of its three actual homogeneous readout normals, because the third is their sum. This includes any row of rank zero or one: all-one is still a witness, so its bad event is never empty on this raw chart. Every original physical row's bad event is true at that same all-one phase. Hence EVERY original subfamily already has a consistent simultaneous bad event, with codimension exactly the rank of the sum of its row planes (no need to select an independent subfamily).

Because every physical material readout occurs in these rows and the full chart is injective, total original row normal rank is the chart dimension d. Applying (1)-(2) proves a strong full raw GF2 physical invariant: ANY bijection of the full raw odd phase space retaining each original row failure indicator as a function of some affine support normals cannot reduce ANY cut-width of that tracked full bank's row-normal-span arrangement. This holds independently of polynomial degree, even for arbitrary multidirection nonlinear gauges, and includes rank-two rows and all remaining original rows. More generally any retained affine chart with a common simultaneous bad witness has this same statement.

The scope is essential. A derived chart after target-safe pins may exclude all-one, and its bad events can have inconsistent intersections; rank domination (1) may then fail. The earlier six-dimensional abstract GF2 odd-row shear strict split is exactly an example lacking the common-bad witness: it includes both bad tests a(x+u) and (1+a)y, which cannot both equal one. Full target affine rank there does not imply a common BAD witness. Also the event indices must remain the individually recognizable original constraints: changing to an equivalent generated bank, projecting to target-dependent sections, or factoring only the exact target set can evade this event argument. No conclusion about all algorithms or general NP complexity.

## 2. Derived-chart deficit bound and a deterministic partial rank certificate

For an arbitrary affine event family where some joint bad-event intersections may be inconsistent, define

 c(S)=max{ r(T) : T⊂S, ∩_(i∈T) E_i nonempty } ≤ r(S).

Then the same support-fiber proof gives u(S)≥c(S) after arbitrary bijective recharting of individually retained events. Also c(S) equals the maximum, over phase points x, of the rank of the normals of those events in S containing x: any consistent subfamily has a witness x and adding more events true at x only increases rank. This is a useful interpretation, NOT a generic efficient exact computation of c(S).

If original total rank is d, the cut deficit is bounded by

 λ_orig(A,B) ≤ λ_new(A,B) + [r(A)−c(A)] + [r(B)−c(B)].

Indeed u_A+u_B−u_all≥c_A+c_B−d since u_all≤d, and subtract from r_A+r_B−d. Thus any visible reduction of width must exploit joint bad-event inconsistency. If original total rank r_all<d, add expansion correction u_all−r_all (upper bounded d−r_all) to the RHS. No cut monotonicity is claimed in this derived setting without rank-saturating consistent subfamilies.

There is a modest deterministic certificate for c(S) in an affine chart where the retained bad events in S are individually nonempty of codimension at most two (e.g. active rank-two odd rows). Choose an independent basis of the combined original row normal span; assign each selected basis vector to one row event contributing it. The same row may be assigned more than one basis vector, but keep their genuine multiplicities. Under a uniform phase each such event occurs with probability ≥q^(−2), in GF2 ≥1/4. For each phase the assigned basis vectors whose events occur are still independent and contained in the rank of all true bad events. Consequently the expected number selected is at least r(S)/4 over GF2. By exact conditional expectation fixing actual free phase coordinates one at a time, using Gaussian counts of each individual affine event on the current affine fiber, obtain a concrete phase with at least that many independent normals in simultaneously true events. Thus c(S)≥r(S)/4 and hence any transformed visible support total rank for S is at least r(S)/4, even without a full common bad witness. This only certifies a quarter of the active rank and does not prove width cannot decrease; no claim of exact period rank acquisition or favorable generic chart.

## 3. Strict GF2 common-witness equal-width counterexample: new affine saturation possible

The width invariant does not imply that GF2 degree-preserving visible banks must be common-affine equivalent (unlike the proved ternary Booleanity case). It also does not preclude a nonlinear rechart that CREATES new target-necessary affine equations, followed by saturation and a genuine dimension reduction.

On abstract F2³ take three original bad flats, the one-dimensional subspaces span(e1),span(e2),span(e3). The corresponding bad indicators are quadratic: each is the indicator of two independent homogeneous normals vanishing, and can be exactly the all-three-selected failure of the odd affine triple 1+a,1+b,1+a+b for a basis a,b of that row plane. All three have common bad origin zero. Their active normal planes are rank2, pairwise sums rank3, whole sum rank3; connected arrangement.

Swap the actual phase points e3 and e1+e2, fixing every other point. This bijection maps the bad line family into span(e1),span(e2),span(e1+e2), again three quadratic indicators with common bad origin. All intersection ranks match (single rank2, any pair and total rank3), so no width decrease, as theorem predicts. But there is NO common affine map inducing this indexed mapping because the common intersection singleton zero forces such a map to fix zero and hence be linear; it would have to send an independent triple of line directions to a dependent triple (or vice versa).

More constructively the original exact target complement consists of four points e1+e2,e1+e3,e2+e3,e1+e2+e3, whose affine span has rank3. The transformed target complement is the affine plane x3=1, rank2 and exactly four points. Indeed XOR of the three transformed quadratic bad indicators is the indicator of the plane x3=0 (at zero three contributions XOR one; each of its three other points contributes one; all outside zero), i.e. the affine function 1+x3. Thus the transformed bank has a new strict target-safe affine consequence 1+x3=0, absent on the original complete target hull. The nonlinear bijective row rechart has preserved visible width on the full bank, yet subsequent affine saturation is genuinely useful. This is an abstract affine odd-row dictionary, not a proper cubic physical compiler or high-girth stock. It explains why the width invariant is not an obstruction to all nonlinear chart-reduction mechanisms.

## 4. Ternary sharp support threshold at degree four

The preceding full-domain GF3 Boolean classification shows every Boolean polynomial of reduced degree≤3 depends on at most two affine linear forms. Degree four is already enough for arbitrarily high essential affine support, even when induced by an explicit whole-bank nonlinear bijection of a phase chart. This gives a sharp limitation on the support-rank side, not an exact factorization algorithm.

**First abstract square-sum control.** In odd dimension d≥3 let Q(x)=Σ_(j=1)^d x_j² on F3^d, and f=Q², a Boolean polynomial of degree four (distinct mixed x_i² x_j² terms have coefficient2). The number of Q=0 phases is3^(d−1): with complex primitive cube root ω, its exact character sum formula is

 #zeros = [3^d+(1+2ω)^d+(1+2ω²)^d]/3 =3^(d−1),

since the last two values are complex conjugate pure imaginary for odd d. Hence f has density2/3, like an affine Booleanity square tester. Its translation period is trivial. If h is a period, at x=0 we get Q(h)=0, and for all x with Q(x)=0 also Q(x+h)=0, giving B_Q(x,h)=0. The isotropic vectors supported on exactly three coordinates with arbitrary ±1 entries span V: choose any given coordinate in a triple, compare the two choices differing only in its sign; their difference is a nonzero axis. Nondegenerate B_Q therefore forces h=0. Thus essential affine support rank d. Equal zero-set cardinalities with a hyperplane give the existence of some bijection realizing this function as the transform of ONE affine square tester, but this cardinality argument alone supplies neither a low-degree map nor compatibility with other tests.

**Stronger explicit whole-bank sharp control.** For any dimension d≥3 use coordinates (x_1,y) with y of dimension d−1 and the triangular bijection

 R(x_1,y)=(x_1+Σ_j y_j²,y)

over F3, inverse subtracting the same square sum. Every original affine material readout becomes a quadratic polynomial, so its centered square Booleanity tester has degree≤4 on the entire chart. In any injective affine material chart at least one nonconstant centered readout has nonzero x_1 coefficient a. Write it a x_1+ell(y)+b. Its transformed tester is the square of a x_1+aΣ y²+ell(y)+b. It has degree EXACTLY4 for d≥3, since at least two y coordinates have nonzero diagonal square terms; their product y_i² y_j² coefficient 2a² is nonzero, no other term contributes competing quartics, and reducing y_i^4 does not remove these mixed terms. Its zero set is the graph

 x_1 = −Σ_j y_j² − a^(-1)(ell(y)+b),

one point on each x_1 fiber, so tester density2/3 exactly. Any translation period (h_1,h_y) of this tester must preserve that graph. Substituting all y and translated points gives

 h_1 + Σ h_j² + 2Σ h_j y_j + a^(-1)ell(h_y) = 0  for every y

(where ell(h_y) is its homogeneous linear evaluation). Hence h_y=0 and then h_1=0. Thus its essential affine support rank is full d. This establishes the degree-four first-unbounded-support threshold EVEN for an explicit complete-bank bijective nonlinear rechart of arbitrary injective affine readouts. It does not create a Cartesian-local split of a connected full original odd-field tester bank: the degree-independent width invariant above forbids that visible objective. No generic solver improvement follows.

Fixed finite verification for the strict GF2 line example and GF3 degree-four controls is summarized separately; the proofs are exact for their stated dimensions and chart assumptions. No raw input, physical compiler, or NP solver lower bound.

Independent fixed finite checks: all eight phases of the GF2 three-line example give original exact target masks [3,5,6,7], transformed [4,5,6,7], affine ranks3 and2 respectively, and the XOR of transformed bad flags exactly 1+x_3 on every phase. For the explicit GF3 triangular transformed square exhaustively checked every phase and every translation in dimensions d=3,4,5,6,7: zero counts respectively9,27,81,243,729 and exactly one period (zero) in each case. For the odd-dimensional square-sum control at d=3,5,7, exhaustive zero counts9,81,729 and again only zero period. These are abstract finite controls, not raw or high-girth samples.