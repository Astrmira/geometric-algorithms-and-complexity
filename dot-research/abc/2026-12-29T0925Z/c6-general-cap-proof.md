# Uniform arithmetic optimum, coloring exceptions, and the cap-eleven structural threshold

For an integer \(q\ge4\), let \(W_q(k)\) be the largest number of unordered cofacial vertex pairs of a convex three-polytope with \(k\) vertices and facets of size at most \(q\). This is a local extremum; none of these statements settles the global four-dimensional inscribed independence question.

## 1. Exact arithmetic relaxation for every q

In the simple 3-connected plane polar let \(E\) be the sum of the excess of every face size above three and \(n_d\) the degree counts. The polar has \(k\) faces, \(v=(k+E+4)/2\), and degree sum \(3k+E\), so \(E\equiv k\pmod2\). As in the preceding cap-specific accounts,
\[
4W=3(q+2)k-12q-D,\qquad
D=(q-2)E+2\sum_{d=4}^{q-1}(d-3)(q-d)n_d .
\]
This follows from \(2W=\sum_d d(d-2)n_d\) and
\(d(d-2)=(q+1)d-3q-(d-3)(q-d)\).

Write \(h=q-3\), \(e=k\bmod2\) (zero or one), and let \(b\) be the least nonnegative residue modulo \(h\) of
\[
 ((q-6)k+4q+(q-2)e)/2.
\]
The numerator is even by parity. Every possible graph must satisfy the curvature/degree divisibility
\[
h n_3=((q-6)k+4q+(q-2)E)/2
      -\sum_{d=4}^{q-1}(q-d)n_d.
\]
Set \(f(x)=x(h-x)\). The unique minimizer of the loss relaxation that retains the congruences and nonnegative intermediate counts is
\[
\boxed{D_0=(q-2)e+2f(b).}
\]
Its profile has \(E=e\), one intermediate degree \(q-b\) if \(b>0\), and no intermediate degree if \(b=0\). This is an arithmetic relaxation, not an assertion of an actual polar graph. The implied \(n_3,n_q\) must also be nonnegative; for \(q\ge6\) this is true at sufficiently large \(k\), including \(q=6\); for \(q<6\) it introduces essential additional constraints.

**Proof.** At fixed \(E\), replace any two nonzero residues \(x,y\in[1,h-1]\) represented by intermediate degrees with the single residue \(z=(x+y)\bmod h\), dropping it when \(z=0\). This preserves the degree congruence and strictly decreases loss because
\[
 f(x)+f(y)-f(z)=
 \begin{cases}2xy,& x+y\le h,\\
 2(h-x)(h-y),& x+y\ge h .
 \end{cases}
\]
Thus the fixed-\(E\) optimum has at most one nonzero residue, forced by the congruence. Increasing \(E\) by two increments this residue by one modulo \(h\), since \(q-2=h+1\). For current residue \(x\) the exact increase of the optimum loss is \(4(h-x)>0\), also for the wrap from \(h-1\) to zero. Therefore \(E=e\) is the unique minimum. This includes \(h=1\), when no nonzero residues exist.

## 2. Stronger geometric lower losses when 3 divides q

The following elementary coloring lemmas were established independently in the companion cap-six proof. We restate the necessary content, whose arguments apply to every \(q\).

In a triangulated sphere or disk where every interior degree is a multiple of three, propagate four distinct color symbols: neighboring triangles share two vertex colors, and give their opposite vertices the two distinct remaining colors. Around each interior vertex its neighbor colors cycle with period three. Trivial monodromy at each interior vertex implies path-independence (dual cells at interior vertices fill all dual closed paths on the simply connected surface). In a sphere each vertex of color \(i\) contributes degree/3 incidences to faces missing any prescribed color \(j\ne i\). Summing these counts shows all four missing-color face counts equal, hence the total number of triangles is divisible by four.

If a triangulated sphere contains exactly two vertices with degrees not multiples of three, take its cyclic triple branched sphere cover at those vertices. Every triangle lifts three times, branch degrees triple, all other degrees stay unchanged. The preceding propagation gives \(4\mid3k\), hence \(4\mid k\). Moreover the branch vertices cannot be adjacent: the order-three deck generator acts on the four propagated colors as a unique permutation. At either branch lift the deck generator cycles its other three neighbor colors nontrivially and fixes the branch color. The permutation has exactly one fixed color, so the two branch lifts have the same color, contradicting adjacency.

Finally suppose there is exactly one quadrilateral and one exceptional degree, congruent to one modulo three. If the exceptional vertex is on the quadrilateral, adding the diagonal through it makes the only two exceptional degrees adjacent, impossible by the preceding argument (the triangular cellulation may have parallel edges, which do not affect the propagation). Otherwise delete the quadrilateral interior and take the triple branched disk cover at the exceptional vertex. Its boundary has twelve vertices, each with its original degree divisible by three. The neighboring colors in each boundary fan repeat cyclically, so the first and last neighbor colors are distinct, and the second and penultimate coincide. The boundary-edge triangles at consecutive vertices then have the same third color. The boundary thus uses three cyclically repeating colors, four of each, and omits one common color \(m\). Each boundary fan is missing one virtual triangle that would omit \(m\). Counting missing-color face incidences from vertices of the omitted color gives equal counts \(s\) of each other missing color, while counting from any boundary color gives the count \(s-4\) of missing color \(m\). Thus the number of cover triangles is \(4s-4\), divisible by four. It equals \(3(k-1)\), forcing \(k\equiv1\pmod4\).

### Even k congruent to two modulo four

Here \(e=0\), \(h\) is divisible by three, and \(b\equiv0\pmod3\). Then
\[
 D\ \ge\ D_0+\min\{4(h-b),T_h(b)\},\quad
 T_h(b)=
 \begin{cases}
 8h-12,&b=0,\\
 8\min(b,h-b)-12,&b>0.
 \end{cases}
\]
If \(E\ge2\), the arithmetic monotonicity already gives \(D-D_0\ge4(h-b)\). If \(E=0\), a zero-exception triangulation or a two-exception triangulation violates the four-divisibility lemmas. A single exceptional degree is excluded by the degree sum modulo three. Thus there are at least three nonmultiple-of-three intermediate residues. Merge any multiple-of-three nonzero residue into an exceptional one, and whenever there are more than three exceptional residues, merge two of the same residue class modulo three. These strictly reduce loss; the latter merge is still exceptional. Exactly three remain, all of the same nonzero class modulo three, since their sum is zero modulo three.

For three such residues \(x,y,z\), their positive integer sum is one of \(b,b+h,b+2h\), between three and \(3h-3\). If the sum is \(b>0\), concavity of \(f\) minimizes the sum of costs under the larger integer box \(1\le x,y,z\le h-1\) at \((1,1,b-2)\), giving loss excess \(8b-12\). The case \(b+2h\) follows by reflecting residues \(x\mapsto h-x\). For the middle sum when \(b>0\), the same concavity puts one residue at 1, another at \(h-1\), and the third at \(b\), giving excess \(4(h-1)\), no smaller than \(8\min(b,h-b)-12\). If \(b=0\), the only attainable sums are \(h\) and \(2h\); minimizers in that box are \((1,1,h-2)\) and their reflection, giving \(8h-12\). The claimed lower bound follows. The extreme triples used for the smaller of the two outer sums really do have a single residue class modulo three. No existence of a graph with these minimized profiles is implied.

### Odd k congruent to three modulo four

Here \(e=1\), \(b\equiv2\pmod3\). Then
\[
                   D\ \ge\ D_0+4\min(b-1,h-b).
\]
For \(E\ge3\), use monotonicity as before. For \(E=1\), there is exactly one quadrilateral. A single exceptional degree would be congruent to one modulo three and is impossible by the branched disk argument. Zero exceptions violate the degree sum. Absorb the multiple-of-three intermediate residues and merge pairs of same-class exceptions until two remain, strictly reducing cost. The two remaining residues both equal one modulo three. If their sum is \(b\), their cost excess is \(4xy\ge4(b-1)\). If their sum is \(b+h\), their complementary residues \(h-x,h-y\) are both at least two and sum to \(h-b\ge4\). Their excess is \(4(h-x)(h-y)\ge8(h-b-2)\ge4(h-b)\). This proves the bound. For cap six and cap nine, these expressions reproduce the strengthened arithmetic restrictions in the companion exact eventual proofs.

## 3. A structural obstruction starting at cap eleven

This gives a different reason why the arithmetic leading term cannot automatically extrapolate to large caps. Assume \(k\ge7\), so the following triangulated core has at least four vertices.

Starting with the simple 3-connected plane polar, triangulate its faces by adding \(E\) missing diagonals. In any face of length at least four a missing chord exists: if both alternating diagonals between four consecutive vertices already existed outside the face they would cross in the complementary disk. Induction gives an augmentation into a simple sphere triangulation. Let \(m\) be the original number of vertices with degree at least four, and \(t\le2E\) the number of original degree-three vertices promoted by those added edges. The remaining degree-three vertices are pairwise nonadjacent. Indeed two adjacent degree-three vertices in a simple triangulated sphere force all four triangular faces of a tetrahedron, hence the entire sphere would have four vertices.

Delete all degree-three vertices from this triangulation. Each removal replaces a triangular star with its neighbor triangle, and the removed stars are independent. The retained neighbor graph is a simple triangulated sphere on \(m+t\) vertices; the only possible case of three retained vertices would be a triangle with two faces in which at most two vertices could have been stacked, hence at most six original triangles. This is excluded by \(k\ge7\). Every retained vertex of old augmented degree \(\tilde d\) has retained degree \(d'\ge\max(3,\lceil\tilde d/2\rceil)\): in its cyclic link the deleted neighbors are independent, so there are at least as many retained neighbors as deleted neighbors. Euler gives \(\sum d'=6(m+t)-12\).

Put
\[
 R(d)=6-\max(3,\lceil d/2\rceil)
\]
for original degrees \(d\ge4\). Summing the bounds above and allowing each of the \(t\) promoted original degree-three vertices to use at least three retained incidences gives
\[
 \boxed{\sum_{d=4}^{q} R(d)n_d\ge12-3t\ge12-6E.}
\]
For \(q=11\) or \(q=12\), \(R(q)=0\), and each intermediate vertex contributes at most three. The unique arithmetic profile of Section 1 has \(E\le1\) and at most one intermediate vertex, which is incompatible with this inequality. Consequently **every residue of both cap eleven and cap twelve lies strictly below the naive arithmetic optimum**, for every \(k\ge7\) for which a feasible polytope exists. For \(E=0\), at least four intermediate vertices with \(d\le10\) are necessary; for \(E=1\), at least two are necessary. In particular, the all-degree-3-or-q sphere is impossible for all \(q\ge11\) at any nontrivial size.

### A uniform linear loss for every q greater than twelve

Let \(s=\sum_{d=4}^q(q-d)n_d\). The retained degree sum also implies
\[
 \sum_{d=4}^q d n_d\le2\sum_{\text{original high}}d'
 \le12(m+t)-24-6t\le12m+12E-24.
\]
Hence \(s+12E\ge(q-12)m+24\). Independently the original degree sum gives
\[
 h m-s=(3k-E-12)/2.
\]
Eliminating \(m\) yields
\[
 18s+(25q-84)E\ge3(q-12)k+36q.
\]
The loss formula gives \(D\ge2s+(q-2)E\). For \(q\ge12\), \((q-2)/(25q-84)<1/9\), so
\[
 \boxed{D\ge\frac{q-2}{25q-84}\bigl(3(q-12)k+36q\bigr).}
\]
For each fixed \(q>12\) this is a true positive linear loss, even for nontriangular polars. In particular \(3(q+2)k/4-3q-O_q(1)\) cannot be the asymptotic local maximum. For \(q=12\) the constant bound is nontrivial and the preceding per-vertex constraint is stronger for the congruence-optimal profiles.

## 4. A uniform closed annulus mechanism for lower constructions

The earlier explicit caps seven through ten used a finite search of strip masks to find compatible cycles. The following provides a reusable unsearched source of closed-cycle interiors, although compatible end caps still have to be built.

Use an ordinary equal-width triangular cylinder, width \(m\ge3\) divisible by three, with ring index \(j\). Its upward triangles are \(X_{i,j}=((i,j),(i+1,j),(i,j+1))\) and downward triangles \(Y_{i,j}=((i+1,j),(i,j+1),(i+1,j+1))\), with \(i\bmod m\). Label each face by its orientation \(X/Y\) and \(i+2j\bmod3\). Around every interior vertex the three incident X faces have all three labels, and likewise the three incident Y faces. Choose any \(t\) of these six labels and stack exactly the corresponding faces. Every interior ring vertex has final degree \(6+t\). The pattern repeats after three bands. In those three bands each of the six labels occurs exactly \(m\) times; each repetition introduces \(3m\) ring vertices and \(tm\) stacked vertices, giving \(2m(t+3)=2m(q-3)\) new triangular faces for \(q=6+t\). Since the endpoint state repeats, the band is a genuine repeatable degree-preserving pump whenever its end state is compatible with the surrounding fixed cap patches. It is not by itself a closure or full-residue construction, and the preceding structural obstruction blocks naive all-3-or-q sphere closures at \(q\ge11\).

## 5. Independent controls

The replay attached to this note checks the arithmetic minimizer using shortest weighted paths on residue states instead of the pair-merging proof; for multiples of three it independently checks the strengthened even/odd relaxations using residue states augmented by the capped number of exceptional degrees. It also checks the local six-label incidence and periodic face-increment identities on a wide range of ring widths and all 64 label choices. Separate explicit triangulated-sphere cases test the stripping inequality, including high caps, and nontriangular cases verify the augmentation version. The independent run checked 1,559,960 weighted residue-state transitions, 583,220 arithmetic shift conditions, 2,460 coloring-restricted relaxation conditions, 25,110 face-label incidences, 1,920 complete pump-label selections, 265 stripped cores (91 from nontriangular maps), 1,325 quantitative loss inequalities at caps 12 through 80, and 38,300 connectivity-deletion checks, with no failures. These tests are independent finite controls, not substitutes for the proofs above.
