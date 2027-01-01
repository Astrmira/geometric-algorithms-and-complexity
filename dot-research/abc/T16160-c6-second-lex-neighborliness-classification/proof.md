# Neighborliness classification for a second signed lex lift and a concrete all-positive high-gate-core counterexample

## 1. Exact neighborliness criterion from any three-dimensional convex base

Let Q be any affine-GP convex-position stock of N≥5 vertices in R³. Form an actual signed lexicographic height lift to R⁴, with B order from most dominant to least. As in the companion face-history theorem write Q_s for the remaining s-label base subhull in the B-deletion order, b_s for its dominant vertex, v_s for the triangular facets of Q_(s−1) visible from b_s, and d_s for the number of triangular facets incident with b_s in Q_s. For s≥5, d_s=v_s+2 by the exact 3D facet update. The graph degree of b_s equals its incident triangle count d_s because its vertex link is a polygon cycle in a simplicial three-polytope. Hence
                  v_s ≤ s−3,
 with equality iff b_s is universal in the old graph of Q_s, that is, adjacent to every other vertex. The term universal here concerns the ordinary graph of a 3D polytope, not a four-dimensional universal edge.

Let t be the remaining size at the first opposite-sign second-height label after b_N, with t=4 if no such sign has occurred before the tetrahedral base. The exact lifted four-polytope facet count from the companion theorem is
 f_3=2N−6+Σ_(s=t+1,...,N−1) v_s+R_t,
       R_4=1; R_t=2t−6−v_t  (t≥5).
 The simplicial 4-polytope face identity f_3=f_1−f_0 (Euler plus Dehn–Sommerville, equivalently ridge incidence 2f_2=4f_3) gives f_3≤binom(N,2)−N=N(N−3)/2, attaining equality exactly when every pair is an edge, i.e. actual 2-neighborliness. The upper count can also be expressed as
 N(N−3)/2 = 2N−6+Σ_(s=5,...,N−1)(s−3)+1.

Compare the terminal contribution with the maximal possible remaining push sum:
  1+Σ_(s=5,...,t)(s−3) = (t−3)(t−2)/2.
 At t=4 the two terminal values coincide. At t=5 the value is 3, while R_5=4−v_5≤3 (v_5≥1 since the vertex is external), attaining equality iff v_5=1 or d_5=3. For t≥6, R_t≤2t−7<(t−3)(t−2)/2; the strict inequality follows by factoring the difference or checking t6 and increasing.

Consequently we obtain the following complete criterion:

* **The lifted 4-polytope is neighborly iff t is 4 or 5, every pushed label b_s with t+1≤s≤N−1 is a universal graph vertex of Q_s (degree s−1), and if t=5 the terminal pulled vertex b_5 has degree 3 in Q_5.**
* In particular neighborliness forces the second signs to be constant through all but at most the last five labels of dominance order. A sign change while six or more labels remain rules it out, regardless of the base geometry or all later signs.
* For a constant-sign lift the only condition is universal deletion at every stage s=5,...,N−1 (the very first dominant label b_N is unrestricted because its visible contribution cancels against the other side's fan).

This criterion is actually geometric: it is about the true subhulls and their true graph degree, not just an abstract upper possible combinatorial count. It includes N=5, where the lifted stock is a simplex and the conditions are vacuous.

## 2. Pure order-theoretic specialization to the all-positive first lift of a convex polygon

Suppose now Q itself comes from the first signed lex lift of a strict convex polygon, with first dominance order A, and all first heights have the same sign (take positive without loss of generality by reflection). Let S be any remaining B-tail of at least five labels and x its earliest A-label.

The upper envelope of Q[S] is the pull triangulation of the polygon at x, i.e. the fan at x; the lower first pushes x, leaving the ear triangle at x and the recursively all-positive pushing triangulation of the smaller polygon S\{x}. This follows exactly from the lex push/pull recursion proved earlier. In the lower envelope the recursively pushing triangulation is obtained by deleting the remaining A-labels in order, clipping off their boundary ear triangles down to the last three labels.

Hence the actual ordinary 3D graph on S has x adjacent to all other labels. Its induced graph on S\{x} is exactly the edge graph of the ear triangulation of that smaller polygon. Indeed all original polygon edges not incident with x also survive as boundary edges of the smaller polygon, the lower ear at x supplies the new boundary chord, and the upper fan adds no other edges among non-x labels.

In a triangulation of a convex q-gon, q≥4, a vertex is adjacent to all others iff the triangulation is a fan at that vertex: a universal vertex requires all q−3 possible incident diagonals, and there are exactly q−3 diagonals total. For the ear-deletion construction the fan condition at a candidate b is equivalently that, before the terminal triangle, the restricted A-order always deletes one of the two current cyclic neighbors of b and never b itself. If so every ear triangle contains b and terminal triangle does too, so it is a fan. Conversely if the final triangulation is a fan, every first removed ear must be one of the two current neighbors of its center b (all other noncenter vertices have triangle degree at least two except the quadrilateral case where the same description holds); removing that ear leaves the fan on the remaining polygon, proving the condition inductively.

Thus the universal graph vertices of Q[S] are exactly:
  x = first A-label in S;
  and those b∈S\{x} for which the A-ear triangulation on S\{x} is a b-centered fan (equivalently the neighbor-deletion rule).
 This result depends only on the two orders and the base polygon's cyclic order, not its actual coordinates. Combined with the theorem in §1 it gives a complete purely order-theoretic **neighborliness feasibility test** for the independent two-order all-positive double-lex architecture. It does not assert that all resulting neighborly types are cyclic, nor solve their weak chromatic number.

## 3. Genuine finite obstruction to a simple hereditary two-anchor/gate-two reduction

Consider the following explicit 12-label polygon stock labeled 0,...,11 in cyclic order. Its base coordinates are (i,i²); these strictly convex points have the indicated circular order. All first and second signs are positive. Choose the two independent dominance orders
 A = [2,10,6,5,9,11,1,4,7,0,3,8],
 B = [10,3,2,8,0,7,6,5,9,11,4,1].
 Construct the genuine two-stage lex lift by the explicit integer dominant powers in the checker. The final four-dimensional convex hull is affine GP, all 12 points extreme, with exactly 45 true tetrahedral facets and true independent number 8.

For EVERY vertex p in this physical hull, remove it, independently compute every actual facet of the remaining convex 4-polytope, and test the old visibility signs of p. The following both hold:

* No vertex p satisfies the two-anchor recoloring insertion criterion of the earlier primal lex extended-sewing theorem. Its visible facets either have empty common intersection, or a single common label x but the beneath facets containing x have no other common label y. In particular it is not merely a matter of choosing a different vertex-removal presentation.
* The true link facet hypergraph of every p has transversal number at least 3. Exact minimum gates for p=0,...,11 respectively are 3,4,3,3,3,3,4,4,3,3,4,3. Thus the entire polytope is already a genuine high-gate core for the threshold g=2, with no legal first deletion under the gate-two condition.

These facts give a physical counterexample to the possible deterministic induction "every independent-order double lex lift has some removable vertex satisfying the two-anchor/gate-two step." They do NOT refute a possible weak three-color theorem for the whole independent-order class by some other global argument, and α=8 shows this particular bank is not a high-transversal witness itself. The point is the actual structural failure of that particular inductive mechanism, not a numeric inability to find a favorable ordering.

## 4. Exact controls

The BigInt checker independently constructs strict rational lifts from convex parabola coordinates using separated integer powers, enumerates all true support facets and graph edges, and checks the formula in §1 versus exact actual neighborliness. For three polygon banks of n=7,8,9 it checks the universal-vertex characterization in §2 against complete actual facet lists for every subset of at least five labels, 378 exact subhull tests. It examines 30 random independent-order/sign second lifts (one neighborly) and 18 explicitly universal-deletion-generated neighborly banks, including opposite sign changes at the allowed t=5 endpoint. The latter use the finite true graph criterion in their construction and the actual 4D support facet/edge criterion independently for verification; many alternative universal pivots differ from the first A-label.

For the explicit 12-label counterexample, the full exact rational homogeneous coordinate bank, all 45 tetrahedral facets, actual maximum independent set witness, all per-vertex complete visible facet lists, common-vertex/retained-star intersection checks, and minimum gate witnesses are archived. The checker exhaustively enumerates all smaller candidate gate subsets to certify these minima, and exhaustively enumerates vertex subsets for the independent-number value. No reliance on numeric geometry or optimization feasibility states enters either the new classification or the counterexample.

## Scope

This is a complete neighborliness classification for the stated true second lex lift (and its all-positive polygon first-lift specialization) plus a finite structural counter to two simple deletion criteria. Neither the classification nor the concrete high-gate bank proves unrestricted high-dimensional facet independence suppression; the original C6 4D polynomial-scale goal and the full adversarial independent-order lex independence question remain open.
