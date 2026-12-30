# One-dimensional robust interval cannot replace the projected planar charge: genuine quadratic adjacency

A possible way to continue the depth-independent robust projected planar-hull theorem is to project a very thin family of 3D hit sets to a scalar coordinate. The common-fibre winner idea works, but the linear adjacency-history charge does not. This note isolates the exact algebraic and geometric failure: not just an abstract kinetic graph, but real ball traces with exact overlap one and all shared incidences demanding a quadratic set of different cross-section power edges.

This is not a counterexample to an arbitrary precision C2 incidence upper bound, nor to a possible theorem that additionally assumes all hits in one long thin tube. The stocks below are genuinely spatial saddle patches augmented by private endpoints. Their query count is much smaller than stock size.

## 1. What remains true for a robust scalar projection

Let the fixed projection be the first Cartesian coordinate X. For each query I, let B_I be its true open or closed ball, and assume that any distinct queries share at most s stock labels. Write its power as g_I(p)=||p-c_I||²−r_I². Let
\[
 J_I=\bigcap_{\substack{D\subseteq I\\|D|\le 3s}}{\rm conv}(\pi_X(I\setminus D))
\]
be the robust scalar interval. Consider any query group all having x in J_I. For each I, its own power cell in the cross-section X=x has a strict winner witness which belongs to B_I. Indeed for every deletion D of at most s labels take the compact convex planar slice of conv(I\D). Any three of these slices meet: the union of the three deletions has at most 3s labels, and by x∈J_I the convex hull of the surviving labels intersects that slice. Helly in the two-dimensional fibre gives a common point z_I. For each other query J, delete the shared labels I∩J. The affine difference g_I−g_J is strictly negative at every remaining I-label, for either open or closed convention. Therefore it is strictly negative at z_I. Also z_I belongs to B_I, by convexity. Hence every I has a full-dimensional cell in that planar power diagram.

For any stock p in this slice, the queries which actually hit p induce a connected graph in the cross-section power adjacency graph. A useful **exact** proof is by violated facets, not by following a line segment through the disks (the latter alone does not preserve membership at the original p). For a query I whose full-dimensional cell does not contain p, its cell is the intersection of its facet-defining power halfplanes. Some facet inequality is violated at p. The corresponding neighbouring query J has strictly smaller g_J(p) than g_I(p), so if I hits p, J also hits p. Iterate these finite strict descents until a cell containing p. If p lies in multiple minimum cells, their planar local fan is edge-connected, so all are joined by adjacencies with the same minimum power. This proves connectivity, including ties. With all cells full-dimensional, no third distinct strictly active cell can occupy the same open facet line between two cells; redundant inequalities can be ignored.

At a **fixed** x the graph is planar and has O(M) edges. This is analogous to the scalar height ordering for a common robust 2D projected cell. But x now varies across stock marks, unlike the fixed height order in that earlier theorem.

## 2. A physical family with every one of m² cross edges required

Fix m≥2. Let d=1/(10m), e=d/10, h=d²/4, and t_i=1+i d for 0≤i<m. Coordinates are (X,Y,Z), projected onto X. Define m balls of each of two classes:
\[
 c_{A_i}=(-1/2,\,2e t_i,\,0),\qquad
 c_{B_j}=(1/2,\,0,\,2e t_j).
\]
Their radii squared are
\[
 r_{A_i}^2=\|c_{A_i}\|^2-2e^2t_i^2+e^2h,\qquad
 r_{B_j}^2=\|c_{B_j}\|^2-2e^2t_j^2+e^2h.
\]
They are strictly positive. All the centers and squared radii are rational with O(log m) bits.

Put the m² shared stock labels on the following saddle:
\[
 p_{ij}=(e^2(t_i^2-t_j^2),\,e t_i,\,e t_j).
\]
At a general point of this saddle with parameter y,z, the two power classes are exactly
\[
\begin{split}
 g_{A_i}(p)&=e^2(2(y-t_i)^2-h)+e^4(y^2-z^2)^2,\\
 g_{B_j}(p)&=e^2(2(z-t_j)^2-h)+e^4(y^2-z^2)^2.
\end{split}
\]
Thus at p_ij both A_i and B_j have exactly equal strictly negative power. The shared error term is at most e^4·(0.21)^2, smaller than e²h, since 1≤t_i<1.1 and e²=d²/100. Every other power is strictly positive by the spacing term at least 2e²d². In particular there are exactly two actual hits at p_ij. Their power equality wall in the plane X=π_X(p_ij) has nonzero transverse normal (the difference of the Y,Z coordinates of their centers). Every other power is strictly higher there. A small open segment of that wall is therefore a true shared cell facet at this x. These are actual pair edges occurring at stock labels, not edges of a speculative all-center triangulation.

All shared projection coordinates satisfy |X|<0.21e². It remains to ensure that every one of these 2m queries has a robust interval containing every such event, and that the requisite extra points do not create any extra overlap.

## 3. Private true stock marks give a common interval, even after deletion

For each A_i use four positive and four negative numbers s in {±0.6,±0.7,±0.8,±0.9}. For each choose a rational z>0 such that
\[
 |z^2-(t_i^2+h/2-s-e^2s^2)|\le h/10.
\]
The bracketed target is in (0,4); such z exists and is obtainable by rational dyadic bisection with O(log m) bits (square error O(h)). Insert
\[
       a_i(s)=(e^2s,\,e t_i,\,-e z).
\]
Its power in A_i is within e²h/10 of −e²h/2, hence strictly negative. Within the A group, every other power is greater by 2e²(t_i−t_l)²≥2e²d², hence strictly positive. In B_j its power is
\[
 \|a_i(s)\|^2-e^2s+4e^2t_jz+2e^2t_j^2-e^2h>0
\]
because |s|≤0.9, t_j≥1 and h is small. Thus each is a genuine A_i-only mark. For B_j use the reflected and swapped counterpart b_j(s)=(-e²s,−e z,e t_j) with the same recipe using t_j; it is B_j-only by the identical calculation.

These private points are all distinct from one another and from the shared saddle stock: the signs of their Y,Z coordinates distinguish the three classes, the indexed positive coordinate distinguishes labels within a class, and X distinguishes endpoint parameters. Every query now has exactly m+8 stock hits. Each pair of queries within the same class is disjoint. Every cross-class pair shares exactly its designated p_ij, so maximum pairwise overlap is exactly one. The original stock size is N=m²+16m; each query is uniform.

Every query has four private labels with scalar projection less than −e²/2 and four greater than e²/2. Even deleting any three labels leaves at least one on each side. Therefore the robust scalar interval with s=1 contains the **same** closed interval [−e²/2,e²/2] for all 2m queries. In particular all real shared-label pair events are in every robust interval, not near an eligibility boundary.

All signs are strict, so open and closed ball conventions agree. If one requires a rational radius rather than a rational squared radius, sufficiently small rational perturbations of the radii preserve every stock trace and the robust intervals. The exact equal-power line may shift slightly within its cross-section, but its transverse normal is nonzero and the strict power gaps at p_ij persist in a neighborhood; all the indicated planar adjacencies survive. The unperturbed construction supplies the stronger exact tie at the original stock labels.

## 4. Sharp negative conclusion for an all-fibre adjacency strategy

There are M=2m true queries. On each individual scalar cross-section the active-cell adjacency graph is planar. Across their common robust scalar interval there are at least m²=M²/4 different planar-cell adjacencies. This is sharp in exponent, since there are at most binomial(M,2) pairs. Moreover every cross edge is **required** by the simplest incidence-charging strategy: at its stock p_ij precisely A_i,B_j hit. Any static graph on these query vertices in which each actual hit set induces a connected subgraph must therefore contain the complete bipartite graph K_(m,m). This conclusion does not depend on the choice of power-cell diagram or an algorithm's tie-breaking.

Consequently a direct one-dimensional analogue of the earlier 2M ever-adjacent history bound, or any attempt to replace it by another O(M)-edge common hit-connectivity graph using only a shared robust scalar interval, is false. Even all queries having the same eligibility interval and strict physical overlap-one do not solve the problem. Our witness has only degree two at each shared stock label; in particular it does not contradict the original near-linear C2 incidence target. It shows precisely which part of a natural extension would require an additional geometric restriction, for example actual tube thinness and much more than common projection eligibility.

## 5. Replay

The independent rational JavaScript replay covers m=2,3,5,8,16,32 and verifies positive radii, all 119,296 stock-ball signs, 1,382 exact negative power-wall ties and nonzero transverse normals, 72,308 strict other-ball gaps at those ties, 264 robust endpoint counts, 2,698 actual pair overlaps, and 1,056 rational private-root bisections. At m=32 it has 64 queries, 1,536 distinct labels, 40 hits per query, and 1,024 different required cross edges. No floating arithmetic decides a sign.
