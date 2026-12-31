# Scalable actual inscribed universal matchings requiring linearly many common cyclic link orders

This construction amplifies the finite noncommon-order counterexamples without assuming arbitrary prescribed rotation systems are realizable. The physical construction is a fully explicit positive double lexicographic lifting of a planar convex polygon, using the familiar framework of Gonska and Padrol, *Neighborly inscribed polytopes and Delaunay triangulations* (https://arxiv.org/abs/1308.5798). The specific matched-pair placement, link formula, and linear lower bound on the number of global cyclic orders are the results here. We provide direct integer determinant proofs and do not rely on a black-box realization assertion.

## 1. Statement

For every \(m\ge3\) and every cyclic ordering σ of labels \(0,\dots,m-2\), there is a rational, uniform, neighborly inscribed four-polytope on \(N=2m\) vertices with universal perfect matching \(E_i=\{2i,2i+1\}\), i=0,...,m−1. Every union of two distinct E_i is a true strict tetrahedral facet. In the link of E_i, collapse the consecutive two-vertex edges E_j to beads as in the finite counterexample packet. The resulting unoriented cyclic order \(\pi_i\) has an explicit description:
- for i<m−1, first list the insertion predecessors \(j<i\) in the cyclic σ order starting immediately after i, then list the insertion successors \(j>i\) in increasing order;
- for i=m−1, use σ itself.

For the particular choice \(\sigma=(m-2,m-3,\dots,0)\), any family of global unoriented cyclic orders on all m labels whose single-label-deletion restrictions cover the link orders \(\{\pi_i\}\) must contain at least \(\lfloor m/3\rfloor\) distinct global orders. In particular for all m≥6 there are incompatible link orders on one physical stock, and this incompatibility scales linearly in its number of macros. This does not assert realization of arbitrary rotation systems, nor does it give a polynomial independent-number improvement for C6.

## 2. Explicit rational spherical stock and uniform lexicographic sign law

Number the N vertices by insertion indices 0,...,N−1, and reserve vertex N−1 as the spherical north pole. Assign planar parameters \(t_{2i},t_{2i+1}\) to the first m−1 beads so that their order along the planar parabola is the prescribed σ: for the bead i appearing at zero-based position j in σ take \(t_{2i}=2j+1,\ t_{2i+1}=2j+2\). Thus these N−2 planar points \((t,t^2)\) all have distinct integer t between 1 and N−2, and the two labels of each bead form a consecutive positively oriented pair in the planar convex polygon order. Give the last ordinary point (index N−2) planar parameter 0, distinct from all others.

Set
\[
 C=6(N+1)^3,\quad H=(N+1)^2,\quad R=128C+1,
 \qquad h_i=H R^i \quad(0\le i\le N-2).
\]
The actual ordinary points are \(P_i=(t_i,t_i^2,h_i)\) in R³. Their rational stereographic images have positive homogeneous integer rows
\[
 S_i=(1+\|P_i\|^2,\,2t_i,\,2t_i^2,\,2h_i,\,\|P_i\|^2-1).
                                                               \tag{18}
\]
The pole row is \(S_{N-1}=(1,0,0,0,1)\). Dividing each row by its positive first coordinate gives a genuine rational S³ point. The norm identity holds exactly by the usual stereographic square expansion; points are distinct by injectivity of stereography and no ordinary site is the pole.

We prove the complete sign law. For any three distinct planar parameters (in any stated row order), denote by \(\chi_2\) the sign of their affine 3-row determinant in columns (1,t,t²). These determinants are nonzero integers, absolute values at least one and at most C, by the Vandermonde formula (or the elementary determinant bound on these coordinates).

For four distinct ordinary insertion indices \(i_1<i_2<i_3<i_4\), expand their affine 4-row determinant in the height column. The largest height \(h_{i_4}\) has coefficient the planar determinant of the first three indices, with positive cofactor sign. The absolute contribution of the other three terms is at most \(3C h_{i_4-1}\), strictly less than \(h_{i_4}/2\). Consequently
\[
          \operatorname{sgn}\det(1,t,t^2,h)_{i_1i_2i_3i_4}
                   =\chi_2(i_1,i_2,i_3),
          \qquad \tfrac12 h_{i_4}<|\det|\le4C h_{i_4}.        \tag{19}
\]
All four-subsets of ordinary sites are affinely independent. The planar order of the last ordinary point never matters for the first-three determinant here, since that point has largest ordinary insertion index.

For five distinct ordinary insertion indices \(i_1<\cdots<i_5\), consider the determinant of the ordinary homogeneous paraboloid rows \((1,t,t^2,h,\|P\|^2)\). Expand in the squared-norm column. The largest-index term has positive cofactor and absolute value greater than \(h_{i_5}^2h_{i_4}/2\) by (19). Every other squared norm is at most \(2 h_{i_4}^2\), since \(h_i^2\ge t_i^2+t_i^4\), and each associated four-row determinant has absolute value at most \(4C h_{i_5}\). The sum of all four other terms is at most \(32C h_{i_5}h_{i_4}^2\), a ratio less than \(64C/R<1/2\) to the lower bound on the leading term. This proves the same sign law \(\chi_2(i_1,i_2,i_3)\) for the five ordinary rows.

The passage from the ordinary paraboloid homogeneous row to (18) is an invertible linear column transformation of positive determinant 16. The north row is the image under this transformation of the row (0,0,0,0,1). For an ascending five-row determinant containing the north pole as its final index, first apply the inverse positive-determinant column map and then expand along this last row; the remaining four-row determinant is exactly (19), again with positive sign. Thus for **every** increasing five-subset of actual spherical vertices (including north)
\[
                      \operatorname{sgn}\chi_4(i_1,\dots,i_5)
                            =\chi_2(i_1,i_2,i_3).             \tag{20}
\]
In particular the stock is full-dimensional and uniform. All its points are vertices by strict convexity of the sphere. All the first three indices in (20) are among the original planar polygon labels, because the final two insertion indices cannot both or individually be in the first three positions of any five-subset. The planar parameter of the last ordinary point was therefore immaterial to the sign law.

## 3. Every requested matched-pair join is a real facet

Fix i<j. Evaluate the appended-outsider determinant of the five rows ordered \(E_i,E_j,x\), where x is any other vertex. Since each E is a pair of consecutive insertion indices, putting x into ascending position moves it past 4, 2 or 0 rows according as x is before the earlier pair, between the pairs, or after the later pair. These are the only cases, and all such swaps have even parity.

In each case the first three indices in the ascending sequence consist of both vertices of the earlier pair E_i, together with one other planar vertex. They occur as \(a_i,b_i,\text{other}\) or as \(\text{other},a_i,b_i\), which is an even cyclic permutation of that row order. (Here i cannot be the final bead, because i<j.) In the planar convex polygon the pair \(a_i,b_i\) is an edge oriented consistently with the increasing t cycle. Directly by Vandermonde, for any different polygon parameter t outside the interval \([t_{a_i},t_{b_i}]\), the determinant of those two consecutive parameters followed by t is positive. Therefore (20) gives the **same strictly positive appended determinant for every outsider x**, including the north pole when it is an outsider. The four contacts are affinely independent by uniformity. Their vertex set is exactly a strict exposed tetrahedral facet of this actual rational inscribed hull. Every pair of vertices lies in one of these tetrahedra, proving neighborliness; every triangle joining a matched edge and any other label is a subface of one of them, proving universality. No orientations or contact inequalities are asserted just from the combinatorial drawing.

## 4. Deriving the actual link rotation formula

Fix the matched edge E_i. Its actual edge figure is a convex polygon containing all remaining vertices; every other matched pair forms one consecutive two-vertex edge by §3. It suffices to determine the cyclic order of their representatives, say label 2j of bead j. Indeed replacing a projected vertex by any point in the interior of its bead edge does not change the collapsed cyclic bead order. The oriented triples of these representatives determine their polygon cyclic order up to simultaneous reversal. In the homogeneous quotient by the two rows of E_i, their determinant signs are the original five-row determinant signs with rows E_i followed by the three chosen representatives, up to a common orientation and positive slice factors.

Consider three distinct other beads \(j<k<l\) in increasing insertion order. Moving the block E_i past any earlier singleton requires two swaps and preserves determinant sign. Let r be the number of the three beads that precede i. If r≤1, the first three indices in the ascending sequence have both labels of E_i and one other planar vertex. As in §3 their planar orientation is positive. If r=2, the first three indices are the representatives of j,k and then the first label of E_i; their orientation is the planar cyclic orientation \(\sigma(j,k,i)\). If r=3, the first three indices are exactly the representatives of j,k,l and their orientation is \(\sigma(j,k,l)\). For the final bead only r=3 occurs, and all these representatives are planar.

For i<m−1 the cyclic word formed by listing the earlier beads in σ order starting after i and then all the later beads increasingly has exactly these oriented triples. If r≤1, the insertion-sorted triple appears in its displayed order and has positive orientation. If r=2, the relative order of the earlier j,k after cutting σ at i has the sign of \(\sigma(j,k,i)\). If r=3 the restriction is simply σ. Thus this word agrees with every oriented triple of the actual convex quotient polygon, and therefore gives its true cyclic order up to reversal. The final bead's word is σ. This proves the claimed exact geometric link-order formula.

## 5. Linearly many mutually incompatible rows for the reversed planar order

Choose \(\sigma=(m-2,m-3,\ldots,0)\). By §4, \(\pi_i\) is the earlier insertion labels in decreasing order \(i-1,\dots,0\), followed by the later labels in increasing order \(i+1,\dots,m-1\); the final bead obeys the same formula with empty later part.

Take the row index set \(I=\{2,5,8,\ldots\}\cap[0,m-1]\), of size \(\lfloor m/3\rfloor\). For any i<j in I, select two earlier beads \(a_1<a_2<i\) and two intermediate beads \(i<b<c<j\), possible because i≥2 and j−i≥3. These four beads are all in the common label set of links i and j. In \(\pi_i\) their cyclic order, rotated to start at a_1, is \((a_1,b,c,a_2)\). In \(\pi_j\), again starting at a_1, it is \((a_1,c,b,a_2)\). These are not equal and are not reversals: the first word reversed with the same starting bead would have a_2 immediately after a_1. Thus their unoriented restricted cyclic orders are incompatible. If a single global cyclic order restricted by deleting i and j gave both \(\pi_i,\pi_j\), their common four-label restrictions would coincide as unoriented cyclic orders, contradiction. Consequently each global order can account for at most one row in I, proving the lower bound \(\lfloor m/3\rfloor\). This is a true scalable physical refutation of “boundedly many coherent global link orders,” not merely six exceptional finite stocks.

The construction uses only O(N log N) bits per height (and rational spherical coordinates of the same asymptotic bit length). It uses two global permutations, insertion and planar, so its strong incompatibility does not by itself imply arbitrary pseudorandom link structure or an independent-set improvement; even some families requiring many exact global link orders can admit short interval decompositions.

## 6. Exact native replay

The companion check.py constructs every actual rational homogeneous row (18), verifies its sphere norm exactly, checks the complete ordinary four-minor and spherical five-minor lex signs for the smaller stocks (including every north-containing five-set), and computes the full literal tetrahedral facet inventory by the independent exact ridge-pivot procedure. That procedure starts at a verified strict facet and traverses every triangular ridge to its next true facet by minimum positive support ratio. The final verified strict facet set is ridge-closed, hence by connectedness of the dual graph is complete. Every requested matched-pair facet and every actual outsider sign is checked. It then obtains each actual edge link from that inventory, collapses the pair beads and compares the resulting cyclic words up to dihedral symmetry with §4. On reversed stocks the program additionally checks all the incompatible row subpairs on the explicit four shared beads of §5. The larger stocks use the same exact complete facet inventory and signs; the analytical all-minor proof in §2 is uniform in N, hence is not a sampling inference.

This supplies actual scalable noncommon link order, but leaves open the main question whether any such variation can generate sufficiently rich simultaneous local pair assignments and reduce the independence number of an inscribed four-polytope to \(O(N^{1-\delta})\).
