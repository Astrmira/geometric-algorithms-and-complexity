# 321. Two direct negative answers to the printed Keller–Smorodinsky Problems 4.1 and 4.4

## Scope and source

Chaya Keller and Shakhar Smorodinsky, *New Sufficient Conditions for Linear-Sized Epsilon-Nets and (p,2)-Theorems*, arXiv:2507.07269v2, 2 January 2026, 16 pages:
https://arxiv.org/abs/2507.07269
https://arxiv.org/pdf/2507.07269v2
https://arxiv.org/html/2507.07269v2

The abstract page currently lists v2 as the latest version (checked 1 January 2027). In the PDF, printed p. 3 (zero-based PDF page 2) defines the hereditary lopsided Zarankiewicz condition (Definition 1.3); printed p. 11 (zero-based page 10), Problem 4.1, asks whether it implies a linear (p,2)-theorem for the primal neighborhood hypergraphs. Printed p. 12 (zero-based page 11), Definition 4.3 and Problem 4.4, ask whether the condition restricted to K_{t,2}, with bounded VC dimension, implies O(1) shallow-cell complexity. Primary direct sections in the HTML are §1.2.1 and §4. The following constructions give negative answers to these implications **as printed**. They satisfy the stronger full lopsided condition with c=1. Problem 4.4 has a counterexample using true ordinary 3D balls, so is especially relevant to C1/C2. These are elementary, independent counterexamples, not priority claims or assertions about any unverified additional intended hypotheses. A targeted search found no clear published correction, but is not exhaustive. No author communication was made.

## 1. Exact full lopsided condition for a one-sided degree-two family

Let G have point-side P and range-side S. For every finite induced restriction G[P'∪S'], the published condition is

    K_{t1,t2}-free ⇒ |I(P',S')| ≤ c (t2 |P'| + t1 |S'|)

for all positive integers t1,t2, where K_{t1,t2} has t1 point-side and t2 range-side vertices. Any of the following two classes satisfies this with c=1, uniformly over every induced restriction, including repeated empty range traces.

(A) Every point has degree ≤2. If t2≥2, the entire incidence count is ≤2|P'|≤t2|P'|. If t2=1, K_{t1,1}-free means every selected range has fewer than t1 neighbors, so |I|≤(t1−1)|S'|≤t1|S'|.

(B) Every range has degree ≤2. If t1≥2, the incidence count is ≤2|S'|≤t1|S'|. If t1=1, K_{1,t2}-free means every selected point has fewer than t2 neighbors, so |I|≤(t2−1)|P'|≤t2|P'|.

Both prove the full condition, irrespective of which particular one-sided K_{t,2} convention is chosen subsequently. The class (A) has VC dimension ≤2 on its primal point set: shattering a 3-point set would require at least four distinct ranges containing any one fixed point of the triple. Class (B) has VC dimension ≤2 because no edge can contain three labels.

## 2. Problem 4.1: negative, even a constant pairwise-intersecting property with unbounded transversal

A fixed infinite explicit planar construction realizes the incidence matrix of the vertex-stars of complete graphs as ordinary geometric line traces. For each positive integer t put

    L_t: y=2t x−t².

Distinct lines are not parallel. For each i<j positive integers let

    p_ij=((i+j)/2, ij).

Then p_ij lies on L_t exactly when

    ij−t(i+j)+t² = (t−i)(t−j)=0.

Thus exactly two lines L_i,L_j contain the point, and the points are distinct since their sum and product recover the two roots. Every finite induced incidence graph satisfies class (A) above, hence the entire fixed-ground-set graph class satisfies Definition 1.3 with c=1 and bounded VC dimension.

For a geometric range family with nonempty interior on the same fixed integer-index stock, replace L_t by the actual open strip

    |y−2t x+t²| < 1/2.

At every p_ij the left-side signed expression is an integer, so the same incidences hold exactly. For finite m one can truncate each strip to a sufficiently large finite rectangle in its own coordinates, preserving all the finitely many designated signs. Thus the example does not depend on a degenerate zero-area range convention. We only need the chosen family of lines or strips on the chosen stock; no claim about the class of ALL planar strips or all lines on arbitrary data.

For m≥2 select S={L_1,...,L_m} and P={p_ij:1≤i<j≤m}. Every two ranges meet on the actual stock p_ij, so the packing number is one and the (2,2)-property holds. A selected stock point hits exactly two ranges, hence any strong transversal needs at least ceil(m/2) points. A matching of pairs covers all range labels when m is even; when odd, match m−1 labels and use one extra pair incident to the remaining label. Hence the transversal size is exactly ceil(m/2). In particular it is unbounded with p=2 fixed. No function of p alone (and therefore no linear function of p) can bound the primal strong transversal in this graph class. The same lower bound holds for ordinary line piercing by arbitrary ambient points because no triple of these lines meets. For the strip variant we claim only the actual-stock transversal, which is the cited hypergraph problem.

For m≥4 the two points p_12,p_13 are shattered by L_1 (both), L_2 (first), L_3 (second), L_4 (neither), so even VC dimension exactly two is possible. This is the literal negative answer to Problem 4.1.

## 3. Problem 4.4: negative already on the fixed parabola and secant ranges

Let P={(t,t²):t a positive integer} and take exactly the secant line ranges joining any two distinct point labels. A line through indices i,j has equation y=(i+j)x−ij. A stock point with index t is on that line iff (t−i)(t−j)=0. Hence every range has degree exactly two, and its trace on the full ground set is one unordered pair. All finite induced restrictions satisfy class (B), c=1 and VC≤2. On every m-point substock the distinct exact two-traces consist of all binomial(m,2) pairs. In fact the same construction works with real t and all real distinct secant pairs.

This violates the stated O(1) shallow-cell bound at l=2: on the single infinite ground hypergraph no fixed exponent c(H) can make binomial(m,2) ≤ C m·2^{c(H)} for every m. It also violates a uniform shallow-cell O(1) bound over the finite induced graph class, which is the usual asymptotic class interpretation. This infinite-ground example handles the paper's wording allowing c(H) to depend on H; if one instead permits an arbitrary unbounded exponent for each separate finite H, then the literal finite-only definition without a uniformity requirement is vacuous for l≥2, not the standard class asymptotics. The paper explicitly allows arbitrary ground sets and finite induced restrictions in Definition 1.3. We use that natural interpretation.

## 4. SAME negative answer with actual ordinary R³ balls and short-bit strict finite traces

Here is a stronger concrete geometric construction. Let X_t=(t,t²,t³), t a positive integer. For distinct positive integer indices i,j write s=i+j,p=ij and define

    q_ij(t) = (t−i)²(t−j)² [ t² + 2s t + (1+3s²−2p) ].

The bracket is (t+s)²+1+2s²−2p≥1, since s²−p=i²+ij+j²≥0. Thus q=0 exactly at i and j, and q≥1 at every other integer label. Let f(t)=t^6+t^4+t²=|X_t|². Expanding the product gives the same t^6, t^5, and t^4 coefficients 1,0,1 as f (the t^4 coefficient is (1+3s²−2p)−3s²+2p=1). Therefore H_ij=f−q is a cubic polynomial, write

    H_ij(t)=h_3 t³+h_2 t²+h_1 t+h_0.

This is also exactly the cubic Hermite interpolant of f at i,j, since q has a double zero at both; the explicit product proves its global sign without any limiting approximation.

Define actual physical ball center c=(h_1,h_2,h_3)/2 and radius squared r²=|c|²+h_0. Then

    |X_t−c|²−r² = f(t)−H_ij(t) = q_ij(t).

The two distinct true stock points X_i,X_j lie on the actual sphere, so r²>0. Now increase radius squared by exactly 1/2, i.e. use q_ij−1/2. Every other integer stock point has power at least +1/2, while X_i,X_j have power −1/2. Thus this is a genuine ordinary 3D OPEN ball containing exactly the chosen pair, with strict absolute power margin at least 1/2 across the whole infinite integer-index moment-curve stock. It also selects precisely the pair as a closed ball. For a fixed continuous algebraic stock X_t,t∈R and pairs i,j∈R, do NOT increase the radius: the original true CLOSED ball q≤0 has exactly the two boundary points. The strict-open statement is for the discrete integer stock (or sufficiently separated finite subsets), not a claim of strict margin on all real t.

For finite stock indices 1≤t≤n, data and all witness squared radii/center coordinates have rational bit length O(log n), since the product coefficients are fixed-degree integer polynomials in i,j, center coordinates are half-integers, and radius squared is a fixed-degree polynomial with denominator at most four before the radius increase. In particular no tiny nonpolynomial gap or coordinate encoding is needed. Every pair has one actual sphere power with a true positive radius, not an abstract 4D lifted halfspace pretending to be a physical ball.

Select exactly this range bank B={B_ij:i<j}. Every range's trace on the fixed stock is exactly its pair, so (B) in §1 gives the complete hereditary Zarankiewicz condition c=1 and bounded VC. The VC dimension on the full stock is exactly two: any two labels can be shattered by using their own pair, pairs with one fresh label, and a pair of two fresh labels. The number of exact two-traces on every m-label substock is binomial(m,2). Hence this restricted true-ball range family gives the same negative answer to Problem 4.4 as §3, even without any line-like degeneracy of the ranges. It is NOT a claim that all balls on this fixed stock have the Zarankiewicz property; the published implication is over classes of selected incidence graphs, so the selected true range family suffices.

## 5. Boundaries and connection to C1/C2

Both counterexamples satisfy the printed lopsided condition for ALL t1,t2 as well as every finite induced subgraph, not merely K_{2,2}. They do not refute the paper's main theorem giving a linear epsilon-net from this condition and bounded VC: the full pair family has a trivial linear strong net guarantee because all edge masses are at most 2/N. Similarly the star family gives a counterexample to the (p,2) implication, not the epsilon-net theorem. For the full m-star stock its threshold (m−1) corresponds to R=m/2, and the exact transversal ceil(m/2) is linear in that R.

The point is that the lopsided degree bound permits one-sided degree-two incidence systems in both orientations, whereas strong Delaunay graph/shallow-cell restrictions are genuinely directional. The 4.4 true-ball example is a small-rank extremal obstruction, not a proof of the C1 polynomial-threshold simultaneous logarithmic profile or C2 critical logarithmic-size short-bit lower. No external claim about Problems 4.2 or 4.5 is made. For a priority/novelty statement a further author/literature check would be needed; the archive records explicit mathematical answers to the printed questions with their scope and version.

Native replay uses integer/rational calculations for all line-star/strip incidences, exact small edge-cover transversal by complete enumeration, fixed-parabola secant traces, full induced biclique conditions on small banks, and actual rational 3D sphere coefficient/positive radius/margin checks. This supplements, not replaces, the symbolic proof.
