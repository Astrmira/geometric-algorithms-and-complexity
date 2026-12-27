# Signed integer pair bounds: half-integral vertices, exact nearest-cube proximity, and soft-2SAT convex correction

Independent abstract mathematics. We study bounded integer optimization in a verified signed-pair inequality chart. This note proves a nearest-integer proximity theorem for affine and separable convex signed-pair objectives, not just half-integrality of the relaxation. It gives exact integer feasibility by a rounding 2SAT, exact zero-gap test, a measured correction objective and bounded-component solver. A strict connected cubic family shows why a small number of fractional components does not imply a small optimization gap. No general claim outside this chart.

## 1. Model and exact vertex structure

Let x∈R^n satisfy a bounded nonempty rational polytope P given by inequalities of the forms

    σ_i x_i + σ_j x_j ≤ b,   i≠j, σ_i,σ_j∈{+1,−1}, b∈Z;
    σ_i x_i ≤ b,             σ_i∈{+1,−1}, b∈Z.

Equalities may be encoded by both opposing inequalities. Include actual hard variable ranges. Distinct two-variable indices are essential in this displayed model; a same-index term 2x_i is not silently treated as unit unary. For integer feasibility it can be normalized to an integer unary bound first (rounding its right-hand side appropriately), but that may change its original real relaxation. We only use the stated unit signed-pair/integer-unary hard system. Absolute coordinate gauges are fixed if needed so that P is bounded. This is the usual structural signed unit-two-variable-inequality chart; no analogous statement is asserted for arbitrary higher-arity forms.

At any feasible point, a tight pair inequality is an equality and can be rearranged as

    x_j = s_ij x_i + c_ij,

where s_ij=−σ_iσ_j∈{±1}, c_ij=σ_j b∈Z. Construct the multigraph of such actual tight pair equalities; include all variables, and mark any actual tight unary equation at its variable. For each connected component choose a spanning tree and a root parameter t. The tree equalities express every variable uniquely as

    x_v = s_v t + c_v,   s_v∈{±1}, c_v∈Z.

An extra tight pair edge either gives a constant consistency condition (coefficient of t is 0), or fixes 2t to an integer (coefficient is ±2). Equivalently the latter is a signed cycle of negative orientation product: following its equality transforms the root value as t→−t+c. A cycle of positive product has condition t=t+c and feasibility forces c=0. A tight unary sets t to an integer. All these checks can be done by one tree traversal and the actual remaining edges, including parallel edges. Consistency holds at a feasible point.

A point is a vertex of P exactly when every tight component is pinned in one of these two ways: a tight unary, or at least one negative signed cycle. If a component has neither, its root parameter can be shifted by small positive and negative amounts, propagating the signed shifts through its variables. All its tight pair equalities remain fixed; there is no tight unary and all other inequalities have positive slack, so sufficiently small shifts in both directions are feasible. This contradicts vertexhood. Conversely, if every tight component is pinned, all tight equalities uniquely determine the entire vector, so the feasible point is a vertex (otherwise it would be a nontrivial midpoint of two feasible points, each of which must satisfy all its tight equations).

Consequently every vertex is half-integral. Every tight component is either all-integer or all-strict-half-integer; integer offsets/signs preserve this distinction. A strict-half component cannot contain a tight unary. In an unanchored negative-cycle component its parity is obtained from any fixing equation 2t=c: odd c means strict half, even c integer. This is an exact tight-component characterization, including zero-dimensional/fixed/intersection cases. Bounded feasible P has a vertex, computable by standard rational LP and lexicographic vertex selection; no numerical rounding of arbitrary rational optima is used.

## 2. Exact nearest-cube integer feasibility at ANY half-integral feasible point

Let x* be any half-integral feasible point of the stated hard system (not necessarily a vertex or optimum). Hold every integer coordinate of x* fixed. For each fractional coordinate i choose a sign η_i∈{+1,−1} and round

    z_i=x_i*+η_i/2,

while z_i=x_i* for integer coordinates. Thus z ranges over the nearest integer coordinate cube.

The only hard inequalities restricting the rounding signs are the pair inequalities tight at x* whose two variables are both fractional. Indeed:

* integer-integer pairs and integer unaries do not change;
* a mixed integer/fractional pair or fractional unary has a strict half-integer left side and integer right side, hence slack ≥1/2, and its change is at most 1/2;
* a fractional-fractional pair has an integer left side; if not tight, its slack is at least 1 and its change at most 1;
* a tight fractional-fractional pair is respected precisely when

      σ_i η_i + σ_j η_j ≤ 0.

This last condition forbids the one event σ_iη_i=σ_jη_j=+1. It is one ordinary 2CNF clause on the two rounding-sign bits. Build a hard 2SAT instance containing just these actual tight pair clauses.

Every satisfying sign vector yields a genuine integer feasible z by the four cases above. Conversely, if ANY integer feasible vector y of the whole hard system exists, choose η_i=sign(y_i−x_i*) for fractional i (the difference is nonzero because y_i is integer). At a tight fractional pair, feasibility of y gives

    σ_i(y_i−x_i*) + σ_j(y_j−x_j*) ≤ 0.

It cannot have both signed summands strictly positive, so the resulting two signs satisfy its rounding clause. Thus this directed rounding of y is integer feasible. We have proved the exact equivalence:

    Hard system has an integer feasible point
      iff the nearest-cube rounding 2SAT at x* is satisfiable.

In particular, a half-integral real feasible vertex followed by ordinary 2SAT decides integer feasibility for this verified bounded unit signed-pair system. Unsatisfiable rounding 2SAT is a genuine integer infeasibility certificate, not just a failed heuristic, because an integer feasible y would induce valid signs. This proof does not generalize to higher-arity inequalities or noninteger right-hand sides. The hard rounding clauses lie within the actual tight fractional components; distinct such components have no crossing hard rounding clause. Even a strict half vertex from a different optimization procedure can use this result, provided x* satisfies the ORIGINAL hard bounds.

## 3. Exact global proximity for an affine objective

Now let x* be a half-integral vertex minimizing an affine objective c·x (constants irrelevant) over the original hard polytope P. Assume integer feasibility (otherwise Section 2 settles it). By exact LP duality there exist nonnegative multipliers λ_h for the original hard inequalities a_h·x≤b_h, supported on bounds tight at x*, with

    c = −sum_h λ_h a_h.

This is the correct sign for a minimization problem with upper inequalities; complementary slackness gives

    c·(u−x*) = sum_h λ_h (b_h−a_h·u)

for every u∈P.

Take ANY integer feasible y and its directed nearest rounding z from Section 2. For every original tight hard inequality,

    b_h−a_h·z ≤ b_h−a_h·y.

Here is the complete case proof. Any tight bound involving only integer coordinates of x* has z left side unchanged, so rounded slack 0. A mixed fractional/integer pair or a fractional unary cannot be tight with integer b. At a tight fractional pair, the directed signs cannot both make the signed increments positive. If the two signed increments have opposite signs, the rounded left-side change is 0 and z slack 0. If both are negative, their true y−x* magnitudes are each at least 1/2, so y slack at least 1; the rounded change is −1 and z slack exactly 1. These are all cases. The same reasoning works when an equality is encoded by both opposing bounds.

Multiplying by λ_h≥0 and summing yields c·z≤c·y. Hence an exact GLOBAL integer optimum exists in the nearest rounding cube of this optimal half-integral vertex x*. This is stronger than feasibility preservation: fixing the integer coordinates to their LP-optimal values and rounding fractional coordinates only up/down does not discard every integer optimum. It is not claimed for an arbitrary nonoptimal x*.

The exact correction objective over the nearest cube is affine in the rounding signs, with constraints the hard 2SAT of Section 2. It need not be easy merely because feasibility is 2SAT; the next sections give the precise structural solver and boundary.

## 4. Extension to separable signed-pair convex piecewise-affine costs

On the same bounded original hard polytope, let the true convex objective be

    F(x)=ℓ·x + sum_e f_e(q_e(x)),

where each q_e is one ORIGINAL signed pair ±x_i±x_j with distinct indices, or a unary ±x_i, and f_e is a convex rational piecewise-affine function with INTEGER knot positions. Its hard interval domain, if finite, also has integer endpoints and is included in the ORIGINAL hard system as the corresponding signed pair/unary bounds. Constants and affine costs fit. Rational slopes and cost values are allowed; integer-cost rounding conclusions below do not depend on them being integers. This is a separable objective in these actual forms, not an arbitrary multi-terminal convex function. The proof uses that each f_e is affine between consecutive integers, which follows from integer knots.

First compute a real minimizer of the convex objective by the exact finite epigraph LP (each convex f_e is the maximum of its supporting affine segment lines on its domain). Choose an active closed affine interval of each f_e containing its q_e value at this optimum; at a knot use either an adjacent interval or the singleton. All chosen interval endpoints are integers. Restrict to those intervals. They impose only signed pair or unary bounds with integer constants. The objective is affine on this restricted polytope, and its minimum is still the global real optimum. Choose a vertex of this optimal face. By Section 1 this vertex x* is half-integral and is also a genuine minimizer of the original convex objective. A singleton term domain is handled by its original equality and a constant affine cost. Thus there is an effective optimal half-integral point even though arbitrary real convex optimal points may not be half-integral.

Form the rounding 2SAT using ONLY the ORIGINAL hard constraints tight at x*. The extra active intervals used to acquire the half-integral minimizer are not imposed on the eventual integer solution. An integer optimum may cross an objective knot, and the following comparison deliberately permits it.

Compatible subgradients and original hard dual prices exist at this original optimum. In the epigraph LP, let the nonnegative multipliers for the epigraph affine lines of term e sum to 1 (stationarity of its epigraph variable), and use only active lines by complementary slackness. Their weighted slope is a subgradient s_e of f_e at q_e*=q_e(x*) on its interval. The ordinary LP optimality equation is

    c := ℓ + sum_e s_e q_e^{lin} = −sum_h λ_h a_h,

where q_e^{lin} is its signed coefficient vector, λ_h≥0 are dual prices of ORIGINAL hard bounds, and λ_h=0 for nontight hard bounds. This is a standard direct consequence of finite exact LP duality. At a nonknot interior point the supporting active slopes are the unique affine slope. Domain endpoint bounds are included in the hard side.

Define for each term its nonnegative convex Bregman excess relative to this chosen slope,

    B_e(q) = f_e(q)−f_e(q_e*)−s_e(q−q_e*) ≥ 0.

This is just the surplus over one supporting affine line, not an assumption of differentiability. It is convex and has value zero at q_e*.

Let ANY integer feasible y be given and let z be its directed nearest rounding, feasible for the original hard system by Section 2. The linear part obeys c·(z−x*)≤c·(y−x*) by the tight-slack proof of Section 3 using the ORIGINAL λ. We next prove separately for every objective term

    B_e(q_e(z)) ≤ B_e(q_e(y)).

* If all variables of q_e are integer at x*, q_e(z)=q_e*, so B_e=0.
* If exactly one variable in q_e is fractional at x* (including a fractional unary), q_e* is a strict half-integer. Rounding changes q_e by ±1/2, to one of its two neighboring integers. As all knots and any domain endpoints are integers, f_e is affine across this entire unit interval and s_e is that affine slope. Therefore B_e(q_e(z))=0, regardless of how the other integer coordinate moves in y. This is the essential mixed-coordinate case.
* If both variables of a pair are fractional, q_e* is integer. The two signed increments towards y are nonzero half-integers in magnitude at least 1/2. If their signs are opposite, rounded signed increments cancel and q_e(z)=q_e*. If both have the same sign, rounding moves q_e by +1 or −1 in that sign direction, while the actual q_e(y) has the same signed change of magnitude at least 1. Thus q_e(z) lies between q_e* and q_e(y) on the same segment of the real line. Convexity of B_e and B_e(q_e*)=0 imply B_e(q_e(z))≤B_e(q_e(y)) (indeed by the corresponding convex interpolation).

All compared term values lie in their actual domains because original hard feasibility was retained. Summing the exact decomposition

    F(u)−F(x*) = c·(u−x*) + sum_e B_e(q_e(u))

proves F(z)≤F(y). We conclude:

**For this verified separable convex signed-pair objective, at an optimal half-integral point obtained as above, some exact global integer optimum is a nearest rounding of x*.**

No need to keep the acquiring active objective intervals. The proof is not merely local optimality inside one chosen affine cell. The integer optimum might need to cross its knot, and the Bregman comparison is precisely what justifies the global result. This does not assert the analogous property for arbitrary convex functions whose local cells merely happen to be signed-pair domains, nor for general nonconvex piecewise-affine costs, nor for arbitrary three-variable linear forms.

## 5. Exact hard/soft 2SAT representation of the convexification gap

Fix the half-integral optimum x*, its exact epigraph dual multipliers above, and its rounding signs. For every feasible nearest cube word z, there is the exact NONNEGATIVE correction formula

    F(z)−F(x*) =
      sum_{original tight hard h} λ_h (b_h−a_h·z)
      + sum_e B_e(q_e(z)).

For an affine objective the Bregman sum is absent. All terms are nonnegative.

This becomes a finite weighted soft-clause objective over the hard rounding 2SAT, without approximating any original objective.

**Hard-price events.** Only original tight hard pairs with two fractional variables can have positive slack after nearest rounding; integer-coordinate tight constraints hold at equality and mixed fractional/ integer ones cannot be tight. A tight fractional pair's slack on any HARD-feasible rounding is exactly 1 if both signed increments are −1/2, and 0 if they have opposite signs. The hard clause already rules out both +1/2 increments. Thus a positive dual price λ_h is precisely the weight of one soft 2CNF clause forbidding the both-negative sign event. Its violation costs λ_h exactly.

**Convex excess events.** Every objective unary, mixed pair, or wholly integer pair contributes zero Bregman excess to nearest rounding, as shown in Section 4. For each pair objective with two fractional variables, q_e* is integer and q_e(z)∈{q_e*−1,q_e*,q_e*+1}. The middle excess is zero. The upper value occurs exactly when both signed objective increments are +1/2, the lower when both are −1/2. For each of these events with positive B_e value, add a soft clause forbidding that event, with weight exactly the excess. If that endpoint is outside the actual hard term domain, the event is infeasible under the hard rounding clauses (domain bounds were included), so omit it. Zero-weight events also need no soft clause.

Each such clause is literally the OR of the two literals opposite to the forbidden signs of the pair. Keep multiple actual events distinct, or combine identical clauses by adding their weights; specify the convention if counting events. With this finite hard/soft clause list, the exact optimum over hard-feasible sign vectors of total violated-soft weight equals

    integer OPT − real convex OPT.

Indeed every hard-feasible sign vector is a true integer feasible nearest word and the displayed objective is its exact cost surplus. Conversely the global proximity theorem ensures an exact integer optimum occurs among these words. Thus the correspondence includes the full integer optimum, not just a restricted heuristic search objective.

Two immediate consequences:

1. **Exact zero-gap test.** Satisfy all hard clauses AND all positive-weight soft clauses by ordinary 2SAT. This is possible iff the real convex optimum has an actual integer optimum of exactly the same value. If feasible, the reconstructed word is globally optimal; if infeasible but the hard system has integer feasible roundings, the integrality gap is strictly positive. Proof: a zero surplus has every nonnegative term zero, and global proximity supplies a nearest optimal witness. This is polynomial-time within the explicit verified model even though positive-gap minimization need not be easy.
2. **Measured additive bound for any hard-feasible rounding.** The loss is at most the sum of all relevant positive dual weights plus, for each fractional-fractional objective term, the maximum of B_e over its actual available q_e*+{−1,0,+1} values. This is a computable exact-rational upper bound on the gap, and the actual soft-clause violation sum of a returned word is an even sharper certificate. It may be large.

For a bounded number k of positive soft events, there is a simple exact conditional correction: enumerate sets S of at most k actual soft clauses, drop those clauses and solve the remaining hard+soft system as ordinary 2SAT. Evaluate the actual original cost of every returned satisfying rounding. If some global optimum nearest rounding violates at most k soft clauses, its exact violated set is amongst the choices, and a satisfying rounding for that choice has no larger total violation weight (only clauses in S can be violated, all weights nonnegative). The best result is then exact. Without that assumption the search remains a verified upper-bound routine; failure to find a branch only excludes a rounding using at most k soft violations, NOT global integer feasibility or arbitrary near solutions. The enumeration is polynomial for fixed k in explicit clause count, not an unconditional FPT or small-k theorem. A budget restriction can additionally discard S with total weight above the desired gap; if all positive weights are at least δ>0, a rounding of gap ≤B violates at most floor(B/δ) such events under the chosen counting convention.

## 6. Measured fractional-component exact solver

For an affine objective one may minimize the linear rounding cost independently in each connected component of the tight fractional hard-pair graph, since no other hard sign clauses exist. For the convex objective use the graph on fractional variables containing all hard rounding clause pairs and all pairs supporting positive-weight soft events from Section 5. Equivalently include conservatively all original objective terms joining two fractional variables; terms which are affine across all their possible rounded values need not couple the signs. It is IMPORTANT to include objective interactions in the convex case: tight hard components alone may not suffice for objective separability.

The hard feasibility and exact correction objective then factor across the components of this explicit graph. Original integer coordinates are fixed; all interactions between differing fractional components are absent from the hard/soft sign system, including automatically safe nontight hard bounds. Any choices of satisfying sign words in different components combine to an actual feasible integer word, with summed exact correction cost. With maximum component size s, enumerate all 2^s sign words separately per component, choose the least feasible correction there, and glue. Time is poly(input bits)·2^s and produces an exact global integer optimum by proximity. If s=O(log input size), this is polynomial. It does not require few components; it requires their individual measured sizes (or some other actual exact weighted-solver certificate).

An arbitrary hard-feasible rounding can instead be obtained directly by ordinary 2SAT and evaluated for an additive guarantee. The soft-clause formulation expresses why ordinary feasibility does not minimize positive cost in general. No generic small s, small soft count, or small additive gap is assumed.

The complete algorithm uses finite rational LPs for convex minimizer acquisition/dual, exact graph traversal for tight equations and sign feasibility, and finite hard/soft lists of polynomial size in the supplied piece counts and physical interactions. Bit lengths are polynomial: half-integral vertex coordinates have magnitudes controlled by tight paths of integer offsets and possible negative-cycle fixing equations, within the supplied bounded domain. Slopes, dual multipliers and Bregman evaluations use polynomial-size rational LP encodings and rational arithmetic. No scanning over numeric coordinate ranges is required.

## 7. Strict connected cubic one-component limitation

Here is a growing explicit example showing that the NUMBER of tight fractional components alone is not a bound on exact optimization or even on the additive gap.

For an even integer m≥4, form m disjoint triangles with vertices (a_i,b_i,c_i), indices i modulo m. Add edges a_i—b_{i+1} for every i, and pair c_i with c_{i+m/2} once for i=0,...,m/2−1. The support graph is simple, connected, and 3-regular: every triangle vertex has its two original neighbors and exactly one new neighbor; the a-b cross edges connect the triangles cyclically. It contains triangle odd cycles. There are N=3m vertices and 3N/2 edges.

Consider the actual signed-pair polytope

    0≤x_v≤1,
    x_u+x_v≥1 for every graph edge,

and the affine objective min sum_v x_v. These are original hard unit signed-pair/unary integer bounds. The all-half point x*=1/2 in every coordinate is feasible. Summing all original edge inequalities gives 3 sum_v x_v ≥ 3N/2, so its objective N/2=1.5m is LP-optimal. All pair inequalities are tight, their equality signs force x_v=1−x_u along edges, and a triangle odd cycle fixes x=1/2; connectivity propagates it throughout. Thus this is one half-integral vertex with ONE strict fractional tight component.

Nearest integer rounding is exactly selecting bits x_v∈{0,1}, and feasibility is exactly the vertex-cover condition. Each original triangle requires at least two selected vertices, hence integer optimum ≥2m. The gap is at least

    2m−1.5m = m/2 = N/6,

despite there being only one fractional component. The integer feasible set is nonempty (all ones). More generally on any connected nonbipartite regular graph the same all-half point is an optimal vertex for the unit cardinality objective, and exact nearest correction is precisely that graph's minimum vertex cover. This is an exact mathematical identity, not an unconditional complexity lower bound. It shows why the hard 2SAT rounding feasibility does not by itself solve the weighted positive-gap optimization. A bounded-degree graph also has an independent set of size at least N/(d+1) by greedy selection, so the number of feasible rounding words can be exponential even when there is just one connected fractional component (complements of subsets of that independent set are vertex covers). No universal bound on component size follows from component count.

## 8. Scope

The main positive result is exact nearest-cube proximity for ORIGINAL integer signed-pair bounds and affine or separable convex signed-pair objectives with integer knots, with polynomial integer-feasibility/zero-gap tests and measured exact correction structures. It relies on the exact half-integral tight equations and on termwise Bregman monotonicity. For a multivariate convex envelope with arbitrary affine-cell geometry, acquisition of a half-integral optimum alone does NOT prove this proximity comparison; the objective must have the stated separable signed-pair form or a separately verified equivalent argument. Arbitrary nonconvex objective pieces are also outside this theorem. There is no general claim of small additive error, small fractional components or soft-budget bounds beyond these verified hypotheses.
