# C5/C6 — Exact average middle Betti law, cyclic run compression, and the obstruction to universal two-sided mixing

## The exact average formula in every even dimension

Let K be the boundary complex of an m-neighborly simplicial 2m-dimensional convex polytope on N vertices, m≥1, N≥2m+1. All homology is over any fixed field. For a set S of original vertices, K[S] denotes the induced subcomplex of the **original boundary**; do not replace it by the boundary of conv S. For every nonempty proper S, ordinary connectivity and Alexander duality on its triangulated (2m−1)-sphere imply that its only possible nonzero reduced homology is in degree m−1. In fact the complete (m−1)-skeleton on S kills reduced homology in degrees ≤m−2 by filling cycles inside that skeleton; Alexander duality identifies the reduced homology of K[S] with complementary reduced cohomology of K[V\S] in degree 2m−2−i, killing degrees ≥m. For m=1 the same statement is simply reduced degree-zero homology of proper subsets of a circle.

The exact expected middle Betti number for a uniformly random s-subset is
\[
 \boxed{\qquad
  \mathbb E_{|S|=s}\widetilde\beta_{m-1}(K[S])
     =\frac{\binom{s-1}{m}\binom{N-s-1}{m}}{\binom{N-1}{m}}
       \qquad (1\le s<N).}
\]
In particular it is zero for s≤m or N−s≤m. At any fixed interior density p=s/N it is asymptotic to
\[
                 \frac{N^m}{m!}[p(1-p)]^m .
\]
The law is universal across all such neighborly stock geometries, not special to a cyclic or random realization. It does not imply any individual induced subcomplex satisfies the mean.

### Proof by the same Vandermonde-circuit mechanism as C7

Write d=2m, c=N−d, f_{k−1}=|{F∈K:|F|=k}| (including f_{−1}=1), and define the h-polynomial
\[
 h(t)=\sum_{k=0}^d f_{k-1}t^k(1-t)^{d-k}.
\]
Induced reduced Euler characteristic has generating identity
\[
 \sum_{S\subseteq V}\widetilde\chi(K[S])z^{|S|}
    =-\sum_{k=0}^d f_{k-1}(-z)^k(1+z)^{N-k}
    =-(1+z)^c h(-z).
\]
This follows by interchanging the sum over S and the sum over faces F⊂S, with the empty face contributing minus one. Let B_s=Σ_{|S|=s}\widetilde\beta_{m-1}(K[S]) for proper nonempty S. The empty induced complex has reduced Euler characteristic minus one, the full sphere of odd dimension also minus one. For the proper nonempty complexes only the middle degree can contribute. Replacing z by −t yields
\[
   (1-t)^c h(t)=1+
      \sum_{s=m+1}^{N-m-1}(-1)^{s-m} B_s t^s
     +(-1)^N t^N.
\]
The range follows since the smaller side is a simplex whenever s≤m or N−s≤m.

The allowed power exponents are precisely the c+1 distinct integers
\[
 d_0=0,quad d_i=m+i\ (1\le i\le c-1),\quad d_c=N.
\]
At t=1 this polynomial has a zero of multiplicity at least c. Its coefficient vector on the displayed support therefore annihilates all c falling-factorial moment rows in the d_i (derivatives of order 0,…,c−1 at 1). These span the ordinary Vandermonde moments. This matrix has rank c and a one-dimensional kernel with alternating signs. Exactly as in the C7 five-point signed time measure, its vector is proportional to the divided-difference weights
\[
                       \frac1{\prod_{j\ne i}(d_i-d_j)}.
\]
Normalize the coefficient at d_0=0 to one. For an inner s=m+i its absolute value now equals
\[
 B_s=\frac{\prod_{j=1}^c d_j}{s(N-s)(i-1)!(c-1-i)!}
    =\frac{N(N-m-1)!}
     {s(N-s)(s-m-1)!(N-m-s-1)!}.
\]
Dividing by binom(N,s) gives exactly the boxed formula. If c=1 (simplex), there are no interior allowed exponents and both sides vanish for every proper s. The same expression with vanishing binomial coefficients handles the remaining endpoint size ranges.

This derivation uses the signed moment kernel, not an assumption that the chosen stock is quasirandom. It can equivalently be seen via the pure graded Betti pattern of the Stanley–Reisner ring, but no commutative-algebra theorem is needed to get the closed form.

## Macroscopic random-subset concentration is universal, not geometry-specific

The average law can be strengthened for a *random subset*, without assuming the conjectured quasirandom geometry. Fix d=2m and any such neighboring convex polytope. Altering a subset by exchanging one selected vertex for another changes its reduced Euler characteristic by at most the sum of the numbers of original faces incident to those two vertices. Those are bounded by the number of faces in the corresponding vertex figures plus constants. Each vertex figure is a simplicial (2m−1)-polytope on at most N−1 vertices; the upper-bound theorem in that fixed dimension gives total face count O_m(N^{m−1}), including m=1. For proper nonempty subsets the middle Betti is signed Euler, so the same exchange-Lipschitz bound L=O_m(N^{m−1}) holds.

For a uniform fixed-size sample S without replacement, expose the s selected labels in a random order and use its Doob martingale. Conditional distributions after choosing two different candidates for the next label are coupled by a transposition of those two labels in the remaining random sequence; the final subsets are then either identical or differ by one exchange. Hence each conditional expectation range and each martingale jump has width at most L. The bounded-difference martingale bound gives
\[
  \Pr\{|\widetilde\beta_{m-1}(K[S])-\mathbb E\widetilde\beta_{m-1}|
                                \ge \varepsilon N^m\}
     \le 2\exp(-c_m\varepsilon^2 N)
\]
for a positive constant depending only on fixed m (since s≤N). In particular at macroscopic densities the limiting normalized curve [p(1−p)]^m/m! holds in probability for every such stock. This result is for uniform random subsets, not all subsets or a claim of the desired mesoscopic face supersaturation. It explains why even a deterministic highly structured stock can have the same typical macro Betti behavior as a hypothetical geometric expander.

More generally individual face-count functions obey the same bounded difference scale, and their expectations at fixed s are exactly f_{k−1}(K)·binom(s,k)/binom(N,k). Thus macroscopic two-sided mixing for a random typical subset, normalized by the global face counts, is not sufficient to establish any simultaneous uniform large-subset lower bound.

## Every true linear cap defeats uniform all-subset double-sided Betti mixing

For any simplicial convex polytope and 1≤s<N, take a generic linear functional and a level strictly separating its s highest vertices from the others. The clipped part of the boundary above this plane is a topological ball: the convex polytope intersected with the upper closed halfspace has a new cut facet, and the remainder of its boundary after removing the relative interior of that facet is a closed ball. Let S be those s original high vertices.

On each boundary simplex, every point in that clipped part has positive total barycentric coordinate on the high vertices (otherwise its affine height is below the cut). Normalize just those high barycentric coordinates to sum to one and set the others to zero. This piecewise map agrees on intersections, is a retraction onto the original induced subcomplex K[S], and its straight-line homotopy in each simplex stays in the clip: both the starting point and the image have height at least the threshold. It fixes K[S]. Hence K[S] is contractible.

Thus for **every** stock and every proper s there is a true cap S with zero reduced Betti. At a macroscopic density this is incompatible with uniform all-subset convergence to the strictly positive average middle-Betti curve of an even-dimensional neighborly stock. In particular the previously floated stronger requirement of two-sided random macroscopic face-count首项 across all subsets is impossible wherever it would force that positive uniform Betti curve. This is an unconditional topological countermechanism.

It does NOT directly disprove the main C5/C6 conjecture of one-sided lower face supersaturation on mesoscopic original-vertex subsets: a cap can have enough middle-dimensional faces to satisfy Euler contractibility without implying the small upper-bound count of top facets required for such a contradiction. The one-sided conjecture remains separate; no replacement by random typical behavior is made.

## Stronger exact topology for the cyclic benchmark: one representative per selected run

Use the cyclic order of vertices of a cyclic 2m-polytope C(N,2m), N≥2m+1. Gale evenness says that each facet is the union of m disjoint cyclically adjacent pairs, and conversely (including the last-first pair). This is also directly realized by the trigonometric moment curve
\[
  θ\mapsto (a_1\cos θ,a_1\sin θ,\ldots,a_m\cos mθ,a_m\sin mθ)
\]
with positive amplitudes a_j and Σa_j²=1, an actual inscribed stock. A nonzero affine functional restricted to this curve is a trigonometric polynomial of degree ≤m, with at most 2m roots on the circle counting multiplicity (multiply by z^m in z=e^{iθ}). Every 2m+1 distinct sample points are thus affinely independent. A hyperplane through any 2m vertices gives exactly those simple roots, with alternating signs on the circular inter-root intervals. It supports the finite stock iff the opposite-side gaps are empty of other observations, equivalently those vertices are the union of m disjoint cyclic adjacent pairs. The stock is m-neighborly: for any set of ≤m vertices use a perfect cycle matching if N is even, or delete one unselected vertex and use a perfect matching of the remaining even path if N is odd. At most m edges of that matching cover the given subset; extend to exactly m edges, producing a facet containing it. Rational amplitudes with Σa_j²=1 can be chosen nonzero by rational stereographic parametrization and rational sin/cos samples with rational half-angle tangent produce rational sphere coordinates.

Now for any nonempty proper S let r be the number of selected runs in its circular vertex order. The original induced subcomplex K[S] strongly deformation retracts onto the (m−1)-skeleton of the simplex on r vertices, one representative in each selected run. In particular
\[
             \boxed{\ \widetilde\beta_{m-1}(K[S])
                          =\binom{r-1}{m}.\ }
\]

To prove it, choose an endpoint x of a selected run of length at least two, with selected neighbor y and other cycle neighbor outside S. For every original face F⊂S containing x, some original facet contains F; choose its m-edge cyclic matching cover. If y is covered, then F∪{y} is already in that facet. Otherwise the edge covering x must pair x with its unselected neighbor (since its only other neighbor is y). Replace that edge by xy. It remains a disjoint matching of m cycle edges because y was not covered; the removed unselected neighbor is not in F, hence all of F together with y is covered by the new genuine facet. Thus every induced simplex F containing x extends by y. The simplicial map sending x to y and fixing all other vertices is a retraction and is contiguous to the identity (each simplex and its image jointly span a simplex). The straight-line homotopy which moves x to y gives a strong deformation retract onto deletion of x. Iterate each run until a single representative remains. Different runs remain separated by original unselected vertices.

There are no cyclically adjacent retained representatives. Every at-most-m subset is an original face by neighborliness; a larger subset cannot be contained in a union of m adjacent pairs since each pair can cover at most one representative. Hence precisely the (m−1)-skeleton of the simplex on r vertices remains. That skeleton has reduced homology only in degree m−1 (lower-dimensional cycles fill within the skeleton as in an entire simplex), and its alternating Euler sum gives binom(r−1,m); if r≤m it is itself a simplex and contractible.

This gives a vivid geometric contrast to the universal average law: at the same macroscopic size a contiguous selected block in the cyclic order has r=1 and Betti zero, while a maximally alternating subset has r=min(s,N−s) and much larger Betti. The precise average of binom(r−1,m) over all such cyclic subsets must equal the Vandermonde-derived average formula. A single-parameter neighborly stock can thus have highly nonuniform individual induced topology despite universal random-typical concentration. This is an explanatory benchmark, distinct from a conjecture about all inscribed polytopes.

## Exact controls and checks

Run `check.mjs` (Node 18+, no dependencies). It independently constructs the neighborly h- and f-vectors in 690 (m,N) cases, m=1,…,10, N≤80, forms the whole coefficient polynomial and directly tests its support and alternating Vandermonde moment identities. For all 30,885 proper subset sizes it independently computes the mean via the full Euler face expectation and checks the boxed rational expression.

The physical part constructs four actual rational trigonometric moment-curve sphere stocks (m,N)=(1,7),(2,8),(3,10),(4,12), with rational positive amplitudes and rational half-angle parametrizations. It enumerates actual supporting facets by homogeneous determinant tests and independently confirms that they are exactly the cycle-matchings. Across all 5,496 proper nonempty subsets it verifies every dominated vertex deletion by actual face incidence, and the precise induced simplex skeleton after all selected runs are compressed. Independent GF(2) boundary ranks check the middle Betti number for 2,166 of those induced complexes; actual Euler and mean tests check all. The 750,620 exact assertions support the geometric and algebraic interfaces. The proofs themselves establish the formulas for arbitrary m,N and all appropriate real cyclic stocks, not just these finite tests.

The joint C5/C6 primary conjecture remains simultaneous **one-sided** original-face density at mesoscopic scales. The universal mean law, random-typical concentration, cap retraction and cyclic run topology are exact facts delineating its true difficulty, not weaker substitute objectives.
