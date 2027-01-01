# Randomly reordered lexicographic towers: exact all-dimensional expected facet transform and uniform linear face complexity

This extends the previous 3D→4D random-order theorem to arbitrary fixed dimensions and independently reordered successive lifts. The statements concern actual convex polytopes, with no assumption that all high-dimensional realizations are inscribed.

## 1. Exact one-step facet transform

Let Q be an affine-GP convex-position stock of N≥d+2 vertices in R^d, d≥2. Choose a total order B of its labels in decreasing dominance of the new lexicographic height, and form the actual signed lex lift into R^(d+1). Each lifted label remains extreme because its projection was an exposed vertex of Q. The lift is GP by the leading-height determinant sign on every d+2 rows, and no facet is vertical because any d+1 projected labels are independent.

As in the earlier exact 3D→4D recursion, write Q_s for the subhull of the last s remaining labels in the dominance-deletion order, b_s for its next dominant label, f_s for the number of (d−1)-facets of Q_s, d_s for the number of its facets incident with b_s, and v_s for the number of facets visible from b_s in Q_(s−1). All these subhulls have their true full dimensions for s≥d+1. The ordinary exposed-facet update gives
                    d_s−v_s = f_s−f_(s−1).                    (1)
 (No use of Euler's special 3D formula is needed now.)

For the projection of either side of the lex lift, pulling at one vertex gives the cone triangulation over the base facets not containing that vertex, of size f_s−d_s. Pushing contributes exactly v_s new d-dimensional simplices over the visible facets of Q_(s−1), plus the recursive remaining triangulation. This lex recursion is standard and follows from the dominant strict signed height comparisons; see Padrol, *Many neighborly polytopes and oriented matroids*, arXiv https://arxiv.org/abs/1202.2810 , §4.1, Definition 4.9, and the earlier independent-order proof.

One side always pulls immediately at b_N. The other pushes until its first opposite-sign label (if any), at remaining size t; else it reaches the simplex base t=d+1. Thus the exact facet count F of the actual lifted (d+1)-polytope is
       F=f_(N−1)+Σ_(s=t+1,...,N−1)v_s+R_t ,
       R_(d+1)=1,   R_t=f_t−d_t for t≥d+2.                     (2)
 Indeed the first pull count f_N−d_N and opposite first push v_N cancel to f_(N−1) by (1). The upper and lower triangulations together give all actual facets once. In particular if the height signs are constant,
               F=f_(N−1)+Σ_(s=d+2,...,N−1)v_s+1.              (3)

Choose B uniformly randomly, independently of the fixed old stock Q. Conditional on the remaining set of s labels, b_s is uniformly random. The exact conditional average of d_s is d f_s/s, since every old simplex facet has exactly d vertices. Taking expectations of (1) gives
 E v_s = d E f_s/s − E f_s + E f_(s−1).
 Summing (3) telescopes, using the simplex seed f_(d+1)=d+1:
                **E F = d+2 + d Σ_(s=d+2,...,N−1) E f_s/s.**    (4)

This is an exact transform, not an asymptotic estimate. The expectation of f_s is the uniform s-substock facet count of the original geometry. It holds for either fixed constant sign, which merely swaps the two sides.

### Maximum exact expectation for a fixed base dimension

By McMullen's Upper Bound Theorem each f_s is at most U_d(s), the number of facets of the cyclic polytope C(s,d), and this is attained simultaneously on every substock of a cyclic base. Therefore the maximal E F in (4), over all actual GP convex-position d-polytopes on N labels, is exactly
              d+2+d Σ_(s=d+2,...,N−1) U_d(s)/s.
 With m=floor(d/2) one has
 U_(2m)(s)=binom(s−m,m)+binom(s−m−1,m−1) ~ s^m/m!,
 U_(2m+1)(s)=2binom(s−m−1,m) ~ 2s^m/m!.
 Consequently the maximal expectation has leading coefficient d/(m·m!) if d is even, and 2d/(m·m!) if d is odd, multiplying N^m. This illustrates a sharp parity distinction: random lifting from an odd d to the next even d+1 loses a whole power of N relative to the cyclic upper bound of the new dimension; from an even d to the next odd dimension it matches the upper bound to leading order, and indeed a neighborly even-dimensional base lifts to a neighborly odd-dimensional polytope for every height choice in GP, because its m-vertex faces persist by vertical support. Thus in that base class the exact UBT facet count is preserved at the next odd dimension.

For d=3 all convex GP stocks already have the same f_s=2s−4, recovering E F=6N−12H_(N−1).

## 2. Independently reordered random towers from a convex polygon, constant signs

Start with any strict convex polygon on N labels (all triples GP). Repeat genuine signed lex lifts dimension by dimension up to one fixed D≥3. At each lift choose a fresh independent uniform dominance permutation of all labels, independent of the previous geometric history; let the signs at that entire stage be constant (one may switch the overall sign at will). Each stage preserves all convex-position labels and GP. Restricting a height order to a subset gives precisely its restricted lex lift, because the finite dominant inequalities are hereditary and common sign choice does not affect the total facet count.

Let F_D(n) denote the expected number of facets in dimension D on a fixed n-label substock when enough labels remain, under this random tower. In dimension two F_2(n)=n, regardless of the polygon shape. Inductively the expectation depends only on n and dimension: the uniform order at the next lift restricts to an independent uniformly random order on the substock, and (4) applies with the inductive expected remaining-substock values. Thus for n≥D+1,
         F_D(n) = D+1 + (D−1) Σ_(s=D+1,...,n−1) F_(D−1)(s)/s.  (5)
 This is an explicit exact rational recurrence; the simplex base is F_D(D+1)=D+1.

Immediately F_3(n)=2n−4, F_4(n)=6n−12H_(n−1). More generally for fixed D≥3,
                   F_D(n) = (D−1)! n − O_D((log n)^(D−3)).
 The leading linear coefficient follows by summing the previous leading term divided by s, multiplying by D−1. The exact leading correction for all fixed D≥4 is
 F_D(n)=(D−1)! n − 2(D−1)(D−2)(log n)^(D−3)
                         + O_D((log n)^(D−4)).                 (6)
 To prove this, write E_D(n)=(D−1)!n−F_D(n). Rearranging (5) gives
 E_D(n)=(D+1)((D−1)!−1)+(D−1) Σ_(s=D+1,...,n−1) E_(D−1)(s)/s.
 With E_3=4, one gets E_4=12H_(n−1)=12 log n+O(1). If E_(D−1) has leading coefficient c_(D−1) multiplying log^(D−4)n, summing over reciprocals gives log^(D−3)n/(D−3) with lower-order error (integral comparison or elementary Euler summation). Thus c_D=(D−1)c_(D−1)/(D−3)=2(D−1)(D−2), proving (6). All logs here natural.

Therefore independent random permutations at the successive lex levels create only linear expected facets in **every fixed final dimension**, despite the same-order/adversarial lift constructions having much larger face counts. Because every face of a simplicial D-polytope is a subface of a simplex facet, the expected number of faces of every fixed dimension is also O_D(n).

## 3. Robust bound with arbitrary adaptive signs within each stage

The iterative linear bound does not depend on using constant signs. At each stage permit an arbitrary rule for the signs, including observing the entire current permutation and all previous geometric information, provided the previous actual stock does not depend on future stage permutations (each new order is independent uniform conditional on the past). The whole stage may use either sign and any pattern.

From (1) we have f_(s−1)≤f_s+v_s since d_s≥0. Thus in (2) the terminal pull size R_t≤f_t (also true for the simplex base), and f_t≤f_N+Σ_(s=t+1,...,N)v_s. Before cancellation the immediate pull contributes at most f_N, and all pushes contribute at most Σ v_s. Hence deterministically for **every** possible sign choice
                  F ≤ 2f_N+2 Σ_(s=d+2,...,N)v_s .              (7)
 The v_s counts are computed from the original Q and dominance order, not its new signs. Conditional on the fixed old geometry, their expected sum telescopes by (1):
 Σ E v_s = dΣ_(s=d+2,...,N) E f_s/s − E f_N + d+1.
 Multiplying in (7) and cancelling yields
                 E F ≤ 2d Σ_(s=d+2,...,N) E f_s/s + 2(d+1).

Induct simultaneously over all fixed label subsets, with no need to assume the chosen sign rule restricts to a simple rule on that subset. If all previous fixed s-substocks have expected facet count ≤C_d s under every permitted adaptive history, then the current uniform restricted order remains independent of the previous geometry. The displayed bound yields E F≤2d C_d N (because the additive simplex term fits the initial omitted d+1 terms). Begin C_2=1, obtaining
                E F_D(n) ≤ 2^(D−2) (D−1)! n
 for every fixed subset of sufficient size and every permitted within-stage adaptive sign strategy. This is a robust linear expected-size theorem. Dependence of earlier sign choices on future orders is deliberately excluded; such advance coordination could invalidate the conditional uniform-deletion argument.

## 4. Consequences for facet independence and random geometry

For a D-uniform hypergraph with n labels and F edges, independent Bernoulli retention probability p then deletion of one vertex from each fully retained edge gives α≥pn−p^D F. For actual simplicial D-polytopes F≥n/D, so p=(n/(D F))^(1/(D−1))≤1 is permissible. Therefore
 α ≥ (1−1/D) D^(−1/(D−1)) n (n/F)^(1/(D−1)).
 By the linear expected F bound and Markov, for every failure probability η>0 and fixed D the random tower has α≥c_D η^(1/(D−1)) n with probability ≥1−η. In particular the probability α≤C n^(1−δ) is O_(C,D)(n^(−(D−1)δ)); taking η=1/log n gives a near-linear high-probability independent-set lower bound. The conclusion is not merely an average facet count: the random architecture is unsuitable for the polynomial suppression goal in any fixed dimension.

This does not rule out carefully chosen adversarial orders. The old same-order lift and Gale-sewing independent-set barriers are different deterministic results, with special graph covers despite high facet counts. The present theorem isolates the universal random-order face-history mechanism, complementing the separate fixed-two-order random-sign/run-debt theorem.

## 5. Exact controls

The BigInt checker constructs actual ordinary convex GP lex-tower coordinate banks using separately separated integer powers at each lift, with base greater than all old determinant coefficients needed for the leading comparison. For cyclic moment bases in dimensions d=2,3,4,5, it enumerates all actual subhulls and their visibility counts, verifies (1) and the local degree sum, then exhaustively enumerates all deletion-order prefixes down to the simplex base. It computes their exact constant-sign facet totals and confirms the rational formula (4).

Finite results: d2 base n7, 840 prefixes, expectation10; d3,n8, 1680 prefixes, 591/35; d4,n8, 336 prefixes, expectation20 (all maximal odd output); d5,n9, 504 prefixes, expectation393/14. These contain 294,512,232,333 actual base-substock visibility tests, respectively. Each prefix count represents the remaining (d+1)! equivalent full orders.

It then constructs five actual random reordered multi-stage towers from convex polygons, using mixed/constant sign patterns and final dimensions through D=6, with full exact actual determinant supports and (1)-(2) facet ledger verified at every stage. The largest ten-label dimension-six tower has integer homogeneous rows of up to 130,888 bits, explicitly checking the independently dominant geometric construction. A recursive exact rational table of (5) through D=8 at several sizes up to 40 is additionally recorded. These prove finite reproducibility of the geometry and recurrence identities, not a sampling-based basis for the expectation theorem.

Run node check.js > replay.json and compare with the archived exact JSON.
