# Exact one-vacancy restrictions on outgoing ideal duplicates

This is a structural refinement of sector-b-census-insertion-saturation, not a proof of the full extra-cap sector cardinality bound. Assume a,b≥2, d=1, extra whole X-cap≤b+1, the usual directional cup bounds a,b and convex bound K=a+b. Outgoing B ideals lie in the full a×b rectangle with F=binom(a+b,a) types. Suppose exactly ONE type M is absent. Then n=F−1+Σ_D(mult(D)−1), where the sum is over occupied types. The theorem below describes the possible overage n>F.

We use the preceding strengthened cap-ladder theorem: for any outer W inner w, small endpoint D whose row widths d_c (c=1,...,b−1) satisfy h_(c+1)−1≤d_c≤h_c−1, its canonical source cap spine is obtained by top-to-bottom row removal from W=(a,w_1+1,...,w_(b−1)+1) to D (top row zero). If these types are occupied, all intermediate labels have width a, so B-related in forced order. The final endpoint p of type D is also necessarily later; if its final edge is C, the cap turn still holds. Thus there is a whole ordinary cap of b edges to p, even if mixed. Transposed sink cup spine has all intermediate labels of height b, and a B cup of a edges to any final label q of type D having no C outgoing. These are the exact scope and direction conditions of the previous theorem.

All equal-type labels form a strict C chain in increasing X order; every duplicate type is small. If a class p_1,...,p_r has a fully occupied cap spine, that b-edge cap followed by p_1→p_2→p_3 would violate extra cap whenever r≥3. If r=2, it forces p_2 to have no C outgoing. Fully occupied simultaneous cup spine then yields convex K+1, so no duplicate. We always choose the same actual outer label for both spines.

## 1. Reduction by type of the single hole

If M is small, it cannot occur on another small type's own-inner canonical spine, since all nonendpoint spine slots have width a (cap) or height b (cup), including outer W. Thus every occupied type has multiplicity one. In particular no overage.

If M is outer (width a,height b), all own-inner spines are complete except possibly for its unique inner type D. Therefore all duplicates have that one type. An overage requires multiplicity at least 3. If D is nonempty, remove one removable corner cell from it to obtain w≠D. This w and D interlace on both rows and columns: D\\w has just one cell, so w_c≤d_c and d_(c+1)≤w_c, and likewise for transposed widths. The different outer W of inner w is occupied; all its source intermediate slots are nonouter and hence occupied. Its full b-cap to the first class label followed by two C edges violates extra cap. Thus the only possible outer-hole overage has
    M=(a,1,...,1),  D=empty,  mult(empty)≥3.
This case is not yet excluded.

If M is nonouter full-width ("source hole"), the cup spine of every small D is complete, since all nonendpoint cup types have height b. Every duplicate D has M on its canonical cap spine. Skip that one interior spine type. The merged rank-coordinate intervals remain nondecreasing, as shown in the nested-path theorem. All retained nonendpoint types have full width a, final ordering and possible C edge are handled exactly as before. Hence there is an actual ordinary cap of b−1 edges from its outer W to the first class label p_1. If the class has r≥4, append a C track of length three to get b+2, contradiction. If r=3, the resulting cap of b+1 edges ends at p_3; any C successor would violate extra cap, so p_3 is a true sink and the complete cup spine to it yields convex K+1. Therefore every duplicate class has size exactly two. An overage requires at least two distinct duplicated small types, all of whose relevant cap spines hit the same single hole M.

If M is nonouter full-height ("sink hole"), every small D has its full b-cap spine. Consequently each duplicate class size≤2, its second label is a true C sink, and each duplicate's cup spine must meet M. Again overage requires at least two distinct duplicated small types. This conclusion uses the original extra ordinary cap bound, not a symmetry assumption about the Y-cap bound.

## 2. Exact candidate chain for a nonouter source hole

Write q=b−1, M=(a,m_2,...,m_q,0) in row-width notation, with nonincreasing entries. For any duplicated small D=(d_1,...,d_q,0), its own-inner canonical cap intermediate slot at index j∈{1,...,q} is
    S_j(D)=(a,d_1+1,...,d_(j−1)+1,d_(j+1),...,d_q,0).
It differs from D exactly in its bottom j rows. Since the single hole must occur somewhere on that cap spine, M=S_j(D).

If j≥2 and some r≤j−1 obeys d_r>d_(r+1), remove the removable corner in row r, obtaining w=D minus that cell. The new outer W inner w is distinct from the old one but is occupied (M is nonouter). Both source and sink interlacing hold by the single-cell removal. Its j-th intermediate source slot differs at row r+1 from S_j(D)=M. No other source slot can equal M, because its changed rows relative to D have a different count; each changed row remains strict by interlacing. Therefore the entire source cap spine is occupied. Its cup spine is also entirely occupied because all nonendpoint cup types have height b. This contradicts the duplicate pair via the full-cap and sink endpoint argument. Hence a necessary condition is
    d_1=d_2=...=d_j.

Equivalently, the candidate types are exactly the intersection criterion for the *family of simultaneous-interlaced cap spines*: the hole must occur in every such spine, and this happens precisely for the plateau condition. To see the converse, for any w simultaneously interlaced with D, its row widths satisfy d_(r+1)≤w_r≤d_r. Thus when d_1=...=d_j, every prefix entry w_1,...,w_(j−1) is forced equal to the corresponding d, so S_j(W,D)=M. No geometric sufficiency is claimed: other paths or actual slope constraints may rule out these candidates.

For fixed M, this is an especially rigid one-dimensional candidate family. If q=1, j=1 is the only possibility and candidates D have single width d_1=0,...,a−1. If q≥2, set t=m_2:
* For j=1, all possibilities are D=(d_1,m_2,...,m_q,0) with t≤d_1≤a−1.
* For j≥2, plateau forces d_1=...=d_j=t−1, and m_2=...=m_j=t, while the following m_(j+1)≤t−1 (where m_(q+1)=0). Thus if t≥1 there is at most one such j, the last row of the initial run of value t starting at row 2. The candidate D has first j rows t−1, then the fixed tail m_(j+1),...,m_q,0. It lies below all j=1 candidates by inclusion. If t=0 no j≥2 candidate exists.

All potential duplicate types therefore form a single nested chain: varying bottom width, plus at most one smaller plateau-lowered type. If t=a, there are no j=1 candidates and at most one j≥2, so this specific source-hole profile cannot support an overage at all. The transposed reasoning for a sink hole is identical in its type combinatorics. To justify actual contradiction there, the full cap spine is already occupied, so the second class point is a genuine sink; if one corner removal on the transposed side avoids the missing cup type, the simultaneous cap spine from that same W is also occupied, yielding K+1. We need no bound on the ordinary cap in the swapped projection.

For clarity, "exact candidate family" means an exact combinatorial intersection of this specific canonical simultaneous-interlaced spine family, not an exact characterization of geometrically realizable overage stocks. It is a necessary restriction on actual duplicate classes.

## 3. Remaining one-hole cases

An overage with a single absent ideal must therefore be either:
1. the missing outer hook with empty ideal class multiplicity at least three; or
2. a nonouter source/sink hole and at least two distinct duplicated small types in the corresponding one-dimensional candidate chain described above.

These restrictions are stronger than charging arbitrary canonical vacancies independently. They still leave meaningful cases, including source holes with m_2 well below a and mixed C endpoints. No universal injection from duplicated types to missing types is proved.

The exact combinatorial verifier exhausts the common-small lattices and every pair of simultaneously interlaced endpoints in small dimensions. It verifies the intersection-of-spines plateau characterization, the explicit fixed-hole candidate chain, and its transposed analogue by swapping dimensions. The geometric proof itself uses the preceding independently verified actual ladder theorem, including final negative cap edges; this packet's controls do not assert realizability of remaining type inventories.
