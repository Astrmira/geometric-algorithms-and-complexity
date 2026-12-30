# Canonical quadratic selector section: exact affine-span and linearization limits

2026-12-27. Pure finite combinatorics. Companion to the actual Petrank source synchronization and two-sided direct cubic compiler notes. This is a limitation of one specific full-truth-cube selector section, not a lower bound for general algorithms, reductions, or arbitrary nonlinear retractions.

## 1. Exact selector section

Let the original source have n truth variables and q proper OR3 clauses, each on three distinct variables with arbitrary literal signs. In every clause choose an order of its actual literals l1,l2,l3. On the Boolean cube set

s1=l1,   s2=(1-l1)l2,   s3=(1-l1)(1-l2).

These are Boolean, their integer sum is exactly 1, and the chosen literal is true unless all three literals are false. Thus this section selects a true literal whenever available and minimizes the actual used-row triple defect of the synchronized Petrank odd chart clause by clause. The third literal need not be read to choose the selector, although it matters to the actual defect. In the source chart the garbage readout is l+s over GF2 (integer l-s over the real equality chart on exact words). With this GF2 convention, all source variable-phase, selector, and garbage readouts, and all deterministic split/filler continuation readouts on the p0=0 branch, have degree at most 2 as Boolean GF2 polynomials. This includes the all-false clause branch as an odd, not exact, source word.

A selector section valid on all seven satisfying literal patterns cannot have all three selector coordinate functions affine in the literal bits. Indeed s_i must vanish on the three nonzero points of the two-dimensional plane l_i=0. Those three points affinely span that plane; thus the restriction of an affine s_i vanishes on the whole plane. It follows that s_i=0 or s_i=l_i. At the singleton true pattern i, its value must be 1, hence s_i=l_i. Applying this to all i contradicts one-hotness at a two-true pattern. This is an all-pattern assertion, not a claim about a particular formula's smaller solution set.

## 2. Exact full-cube span

Let P be the simple graph on original variables consisting of the unordered first-two pair of each chosen clause order (remove duplicate pairs, not physical row owners). Write p=|E(P)|. In the vector space of GF2 functions on the full n-dimensional truth cube, quotient by the constant-function subspace. The span of all actual source readouts in the above section has exactly dimension n+p. The same statement holds after adding the deterministic direct split/filler continuation.

Proof. The original actual variable-phase readouts include each truth bit x_i or its complement; hence the n unary coordinates are in the span modulo constants. Every selector is built from unary functions and one product of the selected pair's two signed literal functions. Modulo the unary span and constants, s2 for pair {i,j} equals x_i x_j, regardless of their signs. For each actual chosen pair, this yields the corresponding degree-two squarefree monomial in the span. Distinct squarefree monomials are linearly independent as functions on a full Boolean cube: recursively evaluate or take differences at the empty set, singleton sets, and pair sets for this degree range. Conversely no other degree-two monomial appears in the section. Garbage readouts, affine aliases, and split continuations add only affine combinations of existing readouts. Thus the dimension is exactly n+p (or n+p+1 when the constant function itself is included).

Equivalently the affine hull dimension of the actual section image in readout space equals n+p, since the rank of its affine coordinate functions modulo constants is this number. If each original variable has at most B actual clause occurrences, each chosen unordered pair is used by at most B clauses, and p≥q/B. Repeated pair feature identification can therefore lower the extra dimension relative to q, but cannot make it sublinear in q for a fixed occurrence bound. Shared or repeated literal signs do not affect the monomial argument. The complete truth cube, not merely the actual satisfying truth assignments, is essential here.

## 3. Non-coordinate affine slices cannot beat a coordinate vertex cover

Let x0+K be an arbitrary nonempty affine slice of the source truth cube over GF2, with K a linear subspace. Write U=K^perp⊆GF2^n, and let e_i denote the i-th coordinate functional. All actual section readouts are affine on this slice if and only if, for every selected pair {i,j}∈E(P), at least one of

e_i∈U,  e_j∈U,  e_i+e_j∈U

holds.

Proof. The restrictions of signed literal functions are affine functions with linear parts e_i|K,e_j|K. The polar form of their product is (a,b)↦e_i(a)e_j(b)+e_i(b)e_j(a). It vanishes identically exactly when the two restricted linear forms are linearly dependent, including the zero cases: otherwise their joint map onto GF2² is surjective, and evaluating the polar form on inverse images of (1,0),(0,1) gives 1. Over GF2, dependence means the first restriction is zero, the second is zero, or the restrictions are equal. These are exactly the three conditions stated. A Boolean function of degree at most two with zero polar is affine (its pure-square terms reduce to linear terms). The first selector is already unary; the other selectors have this same quadratic polar. Conversely if the actual section readouts are affine, the actual s2 readout on each clause is affine, so each condition is necessary. The offset x0 and literal signs change only affine terms.

Denote the minimum vertex-cover size of P by tau(P). The minimum codimension of an arbitrary affine slice on which ALL these section readouts become affine is exactly tau(P).

Upper bound: pin the coordinates belonging to any vertex cover. The remaining K has those coordinates zero, so every selected pair has at least one zero restricted linear part. Every pin value is allowed on the full truth cube.

Lower bound: suppose U satisfies the three-way condition above. For each actual graph edge, choose one witness among the listed units/differences contained in U. Let U' be the span of the chosen witnesses; U'⊆U. Construct a graph whose edges are the chosen difference witnesses, and mark each vertex whose unit vector was chosen. This graph includes isolated original vertices. On a connected component C the difference span is exactly the even-coordinate-sum subspace supported on C: a spanning tree gives |C|-1 independent differences, and every difference has even sum. If any unit in C was chosen, the span on C is the full coordinate space (dimension |C|); otherwise its dimension is |C|-1. Components have disjoint supports, so these dimensions add to dim U'.

Construct a vertex set V by taking every vertex in every marked component and all but one arbitrary vertex in every unmarked component. The size of V is precisely dim U'. Each original graph edge was witnessed either by a marked unit (whose endpoint belongs to V) or by a difference whose endpoints lie in one component (at most one of them may be outside V). Thus V is a vertex cover, and tau(P)≤dim U'≤dim U. This proves the claimed equality for arbitrarily correlated non-coordinate affine pins, not merely coordinate restrictions.

No hidden assignment is used in this equality. However computing a minimum vertex cover itself need not be easy. A supplied/algorithmically found cover yields a concrete linearization: enumerate its Boolean pin values and use affine readouts on the resulting subslices. This alone does not solve the remaining nonlinear exact-row constraints of the original problem.

## 4. Optimizing the actual clause orders

If the pair of first-two literals can be chosen independently for every clause, the best possible codimension (still for the canonical section and all truth words of each affine slice) is exactly the minimum number of original variables hitting every actual clause scope.

Indeed a vertex cover of any chosen pair graph hits all clauses because it hits that clause's chosen pair. Conversely any clause-hitting variable set H permits choosing a pair in each proper ternary clause containing at least one member of H, so H is a vertex cover of the resulting pair graph. Combine with section 3. This conclusion does not depend on literal signs. It presumes three distinct actual variables per clause; repeated-variable clauses must first be handled as their actual simpler relations and are not covered by this equality as stated.

## 5. Scope and consequence

The quantitative obstruction is only to linearizing this explicitly known locally optimal quadratic selector section over the whole source cube by arbitrary affine restrictions. It excludes a hoped-for gain from choosing non-coordinate affine pins rather than vertex-cover pins in that approach. It does not preclude a different nonlinear selector section, an existence-only projection, restricting to a verified smaller true target family, sharing auxiliaries nonlocally, or an entirely different algorithm. In particular it is not a lower bound on solving the actual source or native B2 problem. No new stock was sampled and no source target was assumed.
