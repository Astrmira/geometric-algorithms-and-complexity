# Linear true safe omissions for strongly separated axial sites on a circular cylinder

This theorem concerns all ordinary three-dimensional ball traces, not a designated family. In particular it excludes an H(16,3)=12 witness on this restricted, physically realized class. It does not apply to general mixed-radix cylinder stocks whose angular gaps shrink as rapidly as their axial coordinates.

## 1. Statement

Fix distinct finite real parameters t_0,...,t_{n-1} with |t_i|≤1, n≥4, in an arbitrary order. Let
\[
 p_i=(\delta^{i+1},\ (1-t_i^2)/(1+t_i^2),\ 2t_i/(1+t_i^2)),\qquad i=0,...,n-1 .
\]
For sufficiently small positive δ, every finite ordinary ball trace with at least three sites meets the complement of a fixed set S with
\[
 |S|\ge 1+\lceil(n-2)/4\rceil .
\]
Equivalently the same S is safe simultaneously for every exact-size threshold r≥3, and the strong transversal at all such thresholds is at most n-1-ceil((n-2)/4). At n=16 this gives a true safe five and τ_3≤11. There is no assertion for arbitrary spatial configurations, nor for arbitrary x-to-angular scale ratios.

Any circular cylinder, after Euclidean similarities, can use this construction; the bound |t|≤1 is for this explicit half-circle parametrization. More generally arbitrary distinct finite real t have the same sufficiently-small-δ conclusion by replacing the factor 2 below by max_i(1+t_i²). One can rotate a finite circle stock to avoid the omitted stereographic point, so every cyclic angular order is realizable. For rational t, δ can be rational, giving an actual rational stock.

## 2. Exact signs, with a finite scale guarantee

Write x_i=δ^{i+1}, q_i=1+t_i². For an ordered triple of labels J=(i,j,k) put V(J)=(t_j-t_i)(t_k-t_i)(t_k-t_j). This is the determinant of rows (1,t,t²), is alternating, and is nonzero. Set σ=min|V(J)| and T=max|V(J)| over triples.

For an affine determinant of four sites, multiply every row by its positive q_i. From columns (q_i, q_i x_i,1-t_i²,2t_i) change to (1,t_i,t_i²,q_i x_i), by a fixed column transform of determinant +1/4. In detail the first and third columns become (old first+old third)/2 and (old first-old third)/2, the second becomes old fourth/2, and the last becomes old second. The lifted squared norm is 1+x_i²; subtracting the first column from the fifth and performing the same transform gives columns (1,t_i,t_i²,q_i x_i,q_i x_i²). All determinant signs are unchanged.

For sorted F=(a,b,c,d), expand the final column. The earliest term is at a with sign −sgn V(b,c,d). Its absolute value is at least σ δ^{a+1}. Each later term has absolute value at most 2T δ^{a+2}; so δ<σ/(12T) certifies strict dominance.

For sorted five-tuple (a,b,c,d,e), expand the last two columns on rows i<j. Their minor is q_i q_j x_i x_j(x_j-x_i), with negative sign and magnitude q_i q_j δ^{2(i+1)+(j+1)}(1-δ^{j-i}). Among row pairs, (a,b) uniquely minimizes the exponent. It has magnitude after multiplying by V at least σ δ^{2(a+1)+(b+1)}(1-δ). Each of nine other terms has magnitude at most 4T δ^{2(a+1)+(b+1)+1}. The cofactor for rows zero and one in columns three and four has positive sign. Thus δ<min(1/2,σ/(144T)) makes the lift sign −sgn V(c,d,e), and also suffices for the affine sign. All four points are affinely independent and no five are co-spherical. (For general finite t, replace 2 by Q=max q_i and 4 by Q², shrinking δ accordingly.)

For t_i=a_i/(n−1), where the a_i are any permutation of 0,...,n−1, σ≥2/(n−1)^3 and T≤1. The uniform explicit δ=1/[1000(n−1)^3] satisfies the stated strict inequalities, independently of the permutation. Exact rational coordinates are p_i=(1/D^{i+1}, (Q²−a_i²)/(Q²+a_i²),2Qa_i/(Q²+a_i²)) with D=1000(n−1)^3 and Q=n−1.

## 3. Complete actual ball-trace catalogue structure

For sorted four-index F=(a,b,c,d), write the unique circumsphere power as
\[
 f_F(p)=\|p\|^2-L_F(p)
\]
where L_F is affine and interpolates the norms on F. For any outsider p_i, its power sign is the determinant sign of the five lifted rows in order (a,b,c,d,i) times the corresponding affine four-row sign. From section 2:

* i<a: exterior, since moving i from the first sorted position to last uses four swaps; both signs equal −sgn V(b,c,d).
* a<i<b: interior, since moving i from second position to last uses three swaps; the lift sign is the opposite of the affine sign.
* i>b: sign sgn(V(c,d,i)V(c,d,b)). Indeed the first two sorted rows stay a,b and the last three reorder to c,d,i. Also V(b,c,d)=V(c,d,b) by cyclic permutation.

The last sign is negative precisely on the open circular arc between the angular directions of c,d **not containing the direction of b**. This follows from the signed area orientation of three distinct circle points, or directly from V, whose sign matches that orientation. Consequently the strict inside set is all indices strictly between a,b, plus the contiguous angular-arc block in the suffix {b+1,...,n−1}. Each of the four zero-power boundary labels may be included or excluded independently.

This describes the complete catalogue, not just sufficient examples. Given a strict finite ball trace, regard f_i=||p_i||²−L(p_i) as affine inequalities on the four coefficients of L. Relax its strict signs to weak signs. The resulting nonempty polyhedron contains a vertex: if the currently active normals have rank below four, choose a nonzero vector orthogonal to them. The affine site rows span rank four, so some other inequality has nonzero derivative. Move in the appropriate sign direction to its first boundary, preserving all old equalities and every weak sign. This adds an independent normal, and after at most four increases reaches a vertex. General position forces exactly four active labels there. The vertex therefore has a circumsphere F and the original trace is precisely its strict interior plus some subset of F. Conversely, the four active affine rows are independent, hence any prescribed signs on them can be enforced by a sufficiently small affine perturbation, keeping every other power sign. The radius stays positive because the circumsphere has four distinct contact sites. Every resulting nonempty trace is thus an ordinary physical ball trace. A finite trace of a closed ball can be made strict by a sufficiently small outward radius change. This also covers traces of balls with existing boundary contacts.

Reading the included labels along the axial prefix [a,b], they comprise a consecutive interval (possibly empty), since every point strictly between a,b is included. Reading the included labels around the suffix {b+1,...,n−1}, they comprise a single circular interval (possibly empty), since c,d are its two endpoints and may be included or omitted. No label before a is included. These intervals are the only structure used next.

## 4. A real-geometry omission bound

On labels 2,...,n−1 form a graph: put an edge between consecutive axial labels; additionally, for every j≥2, put the adjacency edges from the circular order of the suffix {j,...,n−1} (ignore loops and repeats). A vertex i has at most two later angular neighbors in this graph. Indeed if a later pair (i,k) is consecutive in any suffix containing i, it is still consecutive after deleting all labels <i. Once i is deleted it cannot acquire new incident edges. Including the axial path gives at most three later neighbors. Color in reverse index order using four colors, so some color class I has at least ceil((n−2)/4) vertices. Set S={0} union I. It contains no consecutive axial labels (label 1 is omitted). It has no angular edge of any suffix starting at j≥2.

Suppose an actual trace of size at least three were contained in S. Use the four-contact description of section 3. If at least two of its selected points are in the axial prefix, two consecutive axial labels in that interval are selected, a contradiction. Otherwise at least two are in the suffix's contiguous circular interval. As the second smallest contact b≥1, the suffix begins at b+1≥2, so two consecutive circular neighbors in that suffix are selected, again a contradiction. This rules out every all-S physical trace of any size≥3. The proof does not use the trace number or a combinatorial relaxation of realizability.

## 5. The leading coefficient 1/4 is sharp in the class

Let n=4k with k≥2. In each block of four consecutive axial labels, lay its angular directions consecutively in cyclic order (2,0,3,1), using indices local to that block. Arrange the k blocks successively around the angular circle. In particular every pair in a block that is not consecutive in axial order is consecutive in the full angular circular order. The following two sufficient physical trace facts follow directly from section 3 and the independent perturbation of four contacts.

(i) Every axial neighboring pair (i,i+1), together with any later label j>i+1, is a true three-trace. If the suffix >i+1 has at least two labels, set a=i,b=i+1. In the angular order of that suffix, choose an angular neighbor of j for which the empty gap from j to that neighbor avoids b. Such a gap exists, since the two gaps incident to j are disjoint and at most one contains the direction of b; with a two-site suffix use its two complementary open arcs. Use j and that neighbor as contacts c,d, sorted by axial index, and include a,b,j but not the other contact. There are no strict inside sites. If the suffix contains only j, then i,i+1,j are the final three consecutive axial labels, isolated by an ordinary ball centered on the cylinder axis whose intersection with the cylinder is the appropriate axial interval.

(ii) Every full-angular neighboring pair j<l, together with an earlier label i<j, is a true three-trace whenever either i≥1 or j≥2. For i≥1 take contacts (a,b,c,d)=(i−1,i,j,l) and include only b,c,d. The empty full-angular gap of j,l avoids b, and the axial interval has no strict interior labels. For i=0,j≥2 use contacts (0,1,j,l) and include only a,c,d. Again there is no strict interior. The restriction excludes the one index case i=0,j=1, which is never needed below.

Consider a safe omission set. If at least two blocks are occupied, its first occupied block can contain at most two selected labels by (i): every three labels of a four-block include an axial neighboring pair, and a later selected label exists. Its last occupied block can contain at most two selected labels by (ii): every three labels contain a non-axial-neighbor pair, which is a full-angular neighbor pair, and an earlier selected label is in a previous block. Each intermediate occupied block contains at most one selected label by (i) and (ii), because every possible pair in the block is an axial neighbor or a full-angular neighbor. Thus, with s≥2 occupied blocks the safe set has size at most s+2≤k+2. With one occupied block it has at most four labels, which is also ≤k+2. The lower bound of section 4 is k+1. Therefore in the full class the minimum maximum safe omission over n=4k stocks is between k+1 and k+2, and its leading constant is precisely 1/4. This is a two-sided true-geometric result, not a bound for only designated traces.

## 6. Sharp finite H(16,3) within the restricted class

Take t_i=a_i/15 with
\[
(a_0,...,a_{15})=(12,11,9,7,4,6,1,15,13,3,10,5,8,14,0,2)
\]
and δ=1/3375000. This is an actual rational sixteen-site stock. The full catalogue has 196 strict actual three-traces. An independent all-six-set enumeration finds no safe six-set (8008 masks checked), while 124 safe five-sets exist; one is {0,5,7,10,15}. The replay checks all 1820 affine four-row determinants and all 4368 lifted five-row determinants; the separate direct Cramer sphere calculation checks all 29120 contact/full-site powers, including 21840 outsider powers. It reproduces precisely the 196 triples and verifies the safe set. Accordingly the maximum strong hitting number at threshold three over this restricted class is exactly 11. The general H(16,3) remains open.

## 7. Replays and limitations

The exact replay implements the uniform rational scale, and compares (i) literal fraction-free Bareiss signs of affine and lifted row determinants with the leading sign formula, (ii) literal Cramer sphere powers on a single integer scaling of the rational stock with both determinant signs and the interval catalogue. It enumerates all exact three-traces and directly checks the graph's safe set. A general-position complete vertex argument was given in section 3; there is no numerical tolerance. The separate combinatorial replay constructs the graph and catalogue without any sphere arithmetic and checks exact safe sets for the listed cyclic orders. The finite controls are not needed for the proof and do not extend the class to arbitrary axial coordinate ratios.

This construction is a genuine linear omission obstruction for a geometric multi-scale subfamily, rather than just a designated-path obstruction. The earlier digit-stock catalogue in which angular and axial powers compete requires a different analysis; in particular no universal bound for that whole class follows here. The general H(16,3) question remains open.
