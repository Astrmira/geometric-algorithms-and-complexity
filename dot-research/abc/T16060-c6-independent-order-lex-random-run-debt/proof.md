# Independent-order double lex lifts: exact face history and probabilistic architecture barriers

## 1. Exact facet count of an arbitrary signed lex lift from dimension three to four

Let Q be any N≥5 distinct affine-GP vertices in convex position in R³. Choose any total order B=(b_N,b_(N−1),...,b_1) in which earlier labels have dominant lexicographic height magnitude, and arbitrary height signs. Equivalently the lifted real four-dimensional coordinates (q_i,h_i) satisfy the strict signed lex comparisons with increasingly dominant heights as the reverse order is inserted. All lifted labels remain extreme because their projections are vertices of Q; the lift is GP by expansion at its dominant height coordinate.

Write Q_s for the actual convex hull of the B-tail with s labels (delete b_N,...,b_(s+1)). For s≥5 let v_s count the triangular facets of Q_(s−1) strictly visible from the deleted label b_s, and let d_s count the triangular facets of Q_s incident with b_s. Both hulls are simplicial and preserve all labels, so
              d_s − v_s = 2                                     (1)
 by the ordinary underneath/beyond facet update and f_2(Q_s)=2s−4. The latter is Euler's formula for a simplicial three-polytope.

The upper and lower facets of the lex lift project to the upper/lower lexicographic triangulations of Q. We use the following strict ordinary recursion, also stated as the lex subdivision in Arnau Padrol, *Many neighborly polytopes and oriented matroids*, arXiv https://arxiv.org/abs/1202.2810 , §4.1, Definition 4.9. For one side, a dominant height of its favored sign pulls that vertex: every maximal simplex is the cone from it over an old base facet not containing it. The count at Q_s is f_2(Q_s)−d_s=2s−6−v_s. A dominant height of the opposite sign pushes it: the tetrahedra are the corresponding-side triangulation of Q_(s−1) and the cones from b_s over the v_s visible boundary triangles of that subhull. Hence pushing adds exactly v_s. For a tetrahedral base on four labels the side triangulation has one cell.

One can see this directly from the first dominant height: a pulling vertex lies strictly below all affine heights interpolated by four other labels (for the lower side), so no lower facet omitting it is possible. The cone triangulation from that convex hull vertex over the base boundary facets not containing it covers the base; the visible determinant comparisons select exactly these simplices as lower. Under a push the old lower support functions all lie strictly below that vertex, so old lower tetrahedra survive and projected newly covered region consists precisely of cones over the base facets visible from the added point. The upper case reverses signs. This is the standard placing/pulling hull mechanism, with all finite lex sign inequalities strict. The recursion terminates at four base points.

Let t be the number of remaining labels at the first opposite-sign label after b_N, stopping at t=4 if no sign change is encountered while there are at least five labels. Then one of the two sides pulls immediately at b_N, and the other pushes through that initial sign run until its first pull or the tetrahedral base. Thus the exact full four-polytope facet count is
       f_3 = 2N−6 + Σ_(s=t+1,...,N−1) v_s + R_t,
       R_4=1,  R_t=2t−6−v_t  (t≥5).                            (2)
 The visible contribution v_N cancels against the immediate pull count at b_N. The lifted polytope is GP and full-dimensional, so no vertical facet and no overlapping top/bottom facet are counted: a vertical facet would require four projected points on an affine plane, impossible by GP.

In particular for one constant sign (t=4),
             f_3=2N−5+Σ_(s=5,...,N−1) v_s.                       (3)
 Uniformly for arbitrary signs, even ones chosen after inspecting the entire order and coordinates,
             f_3≤4N+Σ_(s=5,...,N) v_s .                          (4)

## 2. Random independent order is universally sparse, regardless of signs

Suppose the second lift dominance order B is a uniformly random permutation of any fixed Q as above. Conditional on the current remaining set of s labels, its next removed vertex b_s is uniformly random. The sum of the incident triangle counts over its vertices is 3(2s−4). By (1) this gives exact conditional mean
                 E[v_s | Q_s] = 4−12/s .
 Therefore for the constant-sign lift, (3) yields the exact expectation
                E f_3 = 6N−12 H_(N−1),
 where H_j is the j-th harmonic number. For arbitrary, even adaptively chosen height signs, (4) yields E f_3<8N. This estimate holds for any fixed true three-dimensional convex-position GP bank rather than just a planar first-lift subclass.

More generally the O(N) upper remains true if at each deletion stage the conditional probability of choosing each remaining label is at most C/s for one fixed constant C, by nonnegativity of v_s and the same degree sum. The first-order physical stock may be wholly adversarial.

A four-uniform hypergraph on N vertices with F>0 edges has an independent set of size at least pN−p^4 F for any 0≤p≤1: retain each vertex independently with probability p, then delete one vertex from each remaining full edge. For a four-polytope choose p=(N/(4F))^(1/3)≤1 (there are at least N/4 facets, indeed many more, because each vertex is extreme and each facet has four labels). Thus
           α≥(3/4^(4/3)) N (N/F)^(1/3).                          (5)
 By Markov's inequality and the face expectation above, for any 0<η<1 the random-order architecture has α≥c η^(1/3) N with probability at least 1−η (an absolute constant c). In particular with η=1/log N it almost surely in the asymptotic high-probability sense has independence at least order N/(log N)^(1/3), not a polynomially smaller ratio. For any fixed δ>0 and C_0>0, probability of α≤C_0 N^(1−δ) is O_(C_0)(N^(−3δ)). This is an obstruction to obtaining the main C6 polynomial goal merely by randomly changing the second lex order. Adversarial orders remain outside this random guarantee.

## 3. Random signs alone in the second lift also exclude polynomial suppression

For any fixed Q and any fixed B, let L be the length of the initial constant-sign run of the second lift (truncated at the tetrahedral base when necessary). There are at most L push steps in (2), and each v_s≤2s−6≤2N. Therefore f_3≤4N+2NL deterministically.

If the second signs are independent fair choices, P(L≥l)≤2^(1−l), regardless of the geometry and B. In particular E f_3=O(N) even for adversarial fixed order (E L≤2). More sharply, by (5), α≤C_0 N^(1−δ) would force F≥(27/(256 C_0³)) N^(1+3δ), and then L≥Ω_(C_0)(N^(3δ)) for large N. Its probability is at most 2^(−Ω_(C_0)(N^(3δ))) (or zero if the required run exceeds N). A polynomially small independence set is an extremely rare event under random second-lift signs even with fixed arbitrary different orders. Long initial sign runs are a necessary deterministic feature of this architecture for such a goal.

## 4. Arbitrary independent orders from a convex polygon: a sharper sparse graph certificate controlled by first signs

Now suppose Q itself is the signed lex lift into R³ of a strict convex polygon on the N labels, with any first dominance order A and signs σ. Its upper and lower hulls project to the two lexicographic triangulations of the polygon, with the analogous push/pull recursion. This statement holds also on any subset S of labels: the strict lex height comparisons restrict to the corresponding A-order of S, and its projected substock is still convex.

For each B-tail S of original labels beneath a current pushed label b, let J(S) be the length of the initial same-sign run of the A-order restricted to S (take all |S| if none changes). The facets of Q[S] have a simple two-fan description. One side immediately pulls the first A-label and is a fan of triangles centered at that label, each cone over a nonincident polygon boundary edge. The other side pushes through the initial same-sign labels until a first pull (if any), giving one ear triangle per pushed vertex because deleting a convex polygon vertex has exactly one visible boundary edge in the smaller polygon. At the first opposite-sign label the opposite side becomes a fan centered at that label; if no pull before the final triangle, the remaining base contributes one triangle. Thus all but at most J(S) triangular facets contain one of at most two chosen fan centers: the earliest A-label, and, if the opposite sign exists, its first label. In the no-opposite or terminal-base cases the count of nonfan ears plus terminal triangle is still ≤J(S); if an opposite occurs only within the last three labels, there is enough slack because at most |S|−3 pushes and one final triangle occur. This is a deterministic statement for each actual subhull's facets, not a heuristic degree model.

We construct an ordinary graph G of pairs of old labels hitting every actual tetrahedral facet of the final 4D lex lift:
* Add a star at each of its one or two second-stage pull centers (b_N and the first opposite second-sign label when encountered before the base). Each costs at most N−1 edges. This hits all tetrahedra produced by pulling.
* At every second-stage pushed label b, all tetrahedra just added are cones b∪R over triangular facets R of the actual remaining Q[S] (specifically visible ones). Add the at most two edges b−a for its first-stage fan centers a as above. Every cone over a fan triangle is hit.
* At most J(S) of its new tetrahedra remain uncovered, since the uncovered triangles are among the nonfan ears. For each choose any one pair of its vertices and add that edge.
* If the base of the second-stage recursion is a terminal tetrahedron of four labels, add any of its edges if necessary.

This gives an explicit deterministic hitting graph with
       |E(G)| ≤ 4N + Σ_(S in all nontrivial B-tails) J(S).        (6)
 One may include unused tails in this sum; nontrivial tails here have at least four labels. The two star costs are at most 2(N−1), the at-most-two fan gates per pushed label at most 2(N−4), and the possible terminal edge fits their slack. There is no need to choose a minimum cover. Every independent set of G is independent in the actual facet hypergraph. By the random-priority graph bound and Cauchy (keep a label whose priority precedes all its graph neighbors),
                α ≥ N²/(N+2|E(G)|).                             (7)

This strengthens the architecture obstruction: even if the actual facet count is quadratic, the cover graph is sparse under modest first-stage runs. In particular **for any fixed, completely arbitrary two distinct orders A,B**, choosing just the first height signs independently and fairly gives E J(S)≤2 on every fixed tail, so E |E(G)|≤6N. The second signs may be chosen adversarially after looking at the entire first sign bank, since (6) is independent of those signs.

For each of at most N tails, P(J(S)≥l)≤2^(1−l) without any independence between tails required. Thus with probability ≥1−η their maximum is O(log(N/η)), and (6)-(7) give α≥Ω(N/log(N/η)). More sharply α≤C_0 N^(1−δ) would force |E(G)|≥(N^(1+δ)/C_0−N)/2, hence some J(S)≥Ω_(C_0)(N^δ). Its probability is at most N·2^(−Ω_(C_0)(N^δ)). The first signs alone therefore impose another strong random barrier even with adversarial fixed independently reordered lex lifts. This first-sign claim does require that the two orders are fixed independent of the first signs; an adaptive adversary choosing B afterward can deliberately choose tails with long same-sign runs.

Together these theorems show why large combinatorial families from independent permutations or random signatures do not automatically produce C6 high-transversal geometry. Any successful adversarial two-order version must have both substantial second-stage visibility history and first-stage long-tail run structure; arbitrary worst-case same-sign first lifts and independent adversarial orders remain unclosed.

## 5. Exact controls and a caution about naive graph unions

The standalone checker uses actual integer homogeneous determinants, first lifting convex parabola vertices by powers in the first rank order with chosen signs, then lifting their true three-dimensional coordinates by separately dominant powers in the independent second order. The power base is strictly greater than the sum bound from all old minors, so the required leading signs are exact. It also constructs an unrelated real S² rational GP eight-vertex stock by inverse stereographic projection and applies independent second lex lifts to it.

For 24 orders/sign choices of this unrelated stock, and 32 polygon double-lift banks with independently permuted orders and mixed/all-positive signs, it reconstructs every genuine full facet and every true base subhull's facets. It checks each actual visible count, the exact identity d_s−v_s=2, the full facet formula (2), two-fan/ear counts, and every final facet hit by the explicit graph (6). For the 32 polygon banks there are 908 actual final facets, 803 graph edges across banks, 724 total first-tail run debt units, and 2,400 direct subhull triangle checks. These are exact finite correctness checks, not empirical premises.

On the fixed unrelated eight-vertex stock, enumerate every s≥5 subset and every removed label (512 exact visibility tests), independently checking that their sum equals 4s−12 for each subset. Then enumerate all 1,680 possible ranked deletion prefixes down to a four-label base (each represents 4! complete orders). The constant-sign total facet count sums to 28,368, verifying the exact expectation 7,092/420=6·8−12 H_7.

The checker includes a concrete 15-label independently reordered actual polygon double lift with mixed signs in which facet {3,7,10,12} contains **no edge of the union of the two ordinary dynamic polygon adjacency graphs for A and B individually**. It is nevertheless hit by the new run-debt graph. Thus the older same-order coloring method cannot be generalized simply by taking the union of the separate-order outerplanar graphs. The exact orders and sign bank are in control.json, and the rational coordinates are generated deterministically with the full support signs checked.

Run node check.js > replay.json, compare exact JSON to control.json. These results concern genuine ordinary convex 4-polytopes; arbitrary non-parabolic second lex heights do not automatically give an inscribed realization. Neither the original unrestricted 4D independence question nor the fully adversarial independent-order lift architecture is claimed closed.
