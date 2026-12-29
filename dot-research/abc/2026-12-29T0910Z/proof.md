# Eventual local cap-ten cofacial extremum

Let \(W_{10}(k)\) denote the maximum number of unordered distinct cofacial vertex pairs of a convex three-polytope with \(k\) vertices, all of whose facets have at most ten vertices. This is the local problem arising in Chapter 13.

**Theorem.** For every integer \(k\ge522\),
\[
4 W_{10}(k)=36k-120-D_{k\bmod14},\qquad
(D_0,\ldots,D_{13})=(12,28,24,28,0,20,24,32,12,8,20,32,20,20).
\]
In contrast to the preceding cap-nine result, the elementary arithmetic lower bound for the loss is attainable in every residue. The threshold is sufficient, not asserted minimal. The global four-dimensional inscribed independence problem is not settled by this local theorem.

## 1. Upper bound and arithmetic profiles

Use the simple 3-connected planar polar. Its number of faces is \(k\), \(E\) denotes the sum of face sizes minus three, and \(n_d\) counts degree-\(d\) vertices, with \(3\le d\le10\). Write \(v,e\) for its numbers of vertices and edges. Then \(2e=3k+E,\ v=(k+E+4)/2\), and \(E\equiv k\pmod2\). Every cofacial primal vertex pair belongs to exactly one facet unless it is an edge, when it belongs to two. Thus
\[
2W=\sum_d d(d-2)n_d.
\]
Interpolating \(d(d-2)=11d-30-(d-3)(10-d)\) and eliminating \(v,e\) gives
\[
4W=36k-120-D,\quad
D=8E+12(n_4+n_9)+20(n_5+n_8)+24(n_6+n_7).
\]
Moreover,
\[
7 n_3 = 2k+20+4 E-(6n_4+5n_5+4n_6+3n_7+2n_8+n_9).
\]
Use its divisibility by seven and parity of \(E\). Enumerating the finite nonnegative integer box for \(D\le32\) gives the following unique minimum profile in each row; each omitted intermediate count is zero. The replay independently exhausts this box and verifies there is no smaller value.

| \(k\bmod14\) | \(D\) | \(E\), nonzero intermediate counts |
|---:|---:|---|
|0|12|0, \(n_4=1\)|
|1|28|1, \(n_5=1\)|
|2|24|0, \(n_7=1\)|
|3|28|1, \(n_8=1\)|
|4|0|0, none|
|5|20|1, \(n_4=1\)|
|6|24|0, \(n_6=1\)|
|7|32|1, \(n_7=1\)|
|8|12|0, \(n_9=1\)|
|9|8|1, none|
|10|20|0, \(n_5=1\)|
|11|32|1, \(n_6=1\)|
|12|20|0, \(n_8=1\)|
|13|20|1, \(n_9=1\)|

## 2. A finite, repeatable geometric construction

The attached seeds.json is certificate data for fourteen explicit polar triangulations, one for every even residue modulo 28. It uses the following integer recipe, which also defines an infinite family by independently repeating two closed annular pumps in each seed. All indices are cyclic, all binary masks are little-endian, and distinct rings use fresh vertices.

A cap on a width-\(m\) ring uses a fresh pole and its \(m\) triangles. Its cap mask selects faces to stack. On every selected face insert one new vertex and replace that face by its three subtriangles. These inserted vertices all have degree three and add one to the degree of each old vertex on their face.

An annulus between rings \(A\) of width \(m\) and \(B\) of width \(h\) is encoded by a word of \(m+h\) bits containing exactly \(m\) ones, and a face-selection mask of the same length. Start at \((i,j)=(0,0)\), and for bit one add triangle \((A_i,A_{i+1},B_j)\) and advance \(i\); for bit zero add \((A_i,B_j,B_{j+1})\) and advance \(j\). End at \((0,0)\). No intermediate pair repeats. This is a triangulated annulus: cut the initial cross edge, follow the two unrolled boundary chains, and successively append the triangles along the current cross edge. Identifying the two end cross edges produces the annulus; distinct intermediate pairs ensure that it has no accidental duplicate cross edges. Every width is at least three. The ordinary equal-width band has the alternating word \(1,0,1,0,\ldots\).

For an annulus, let \(\alpha_i,\beta_j\) be the cross-edge degrees, and \(a_i,b_j\) the numbers of selected incident faces. Compute them by counting distinct pair states and selected triangular incidences. With regular ring target degree ten, two same-ring edges already present, the required full contribution \(u_i\) from an outgoing annulus is eight minus the incoming annulus contribution; the outgoing annulus is compatible iff \(\alpha_i+a_i=u_i\). The new outer ring requirement is
\[
u'_j=8-\beta_j-b_j.
\]
At the first ring, if its prescribed target is \(d_i\), the incoming cap has contributed one cross edge, so \(u_i=d_i-3-\) (selected cap faces incident to this vertex). The pole itself has degree \(m+\operatorname{popcount}(\text{cap mask})\). When two patches meet at a common regular frontier, their respective remaining requirements satisfy \(u_L+u_R=8\) at corresponding vertices. All these identities are checked exactly in replay.mjs.

### Ordinary pump

In an ordinary width-\(m\) band \(\alpha=\beta=2\) componentwise. Let \(c=u-2\); compatibility is \(a=c\) and the successor state is \(c'=4-b\). The selected face incidences \(a,b\) are computed from the alternating triangular strip. In particular, the bit at \(2i\) selects \((A_i,A_{i+1},B_i)\), and the bit at \(2i+1\) selects \((A_{i+1},B_i,B_{i+1})\). The stored state is the base-five encoding \(\sum_i c_i5^i\), with every pump coordinate in \(\{1,2,3\}\).

Each stored pump consists of a nonempty list of ordinary masks. The actual entry state is determined by the cap/path or the preceding original band. Each listed mask has \(a=c\), \(c'=4-b\) legal, and the final state equals entry. Hence inserting any number of copies preserves all original neighboring degrees, leaves the original suffix compatible, and gives degree ten to every newly introduced old ring vertex. Fresh vertices and strips preserve embedding and simplicity at every repetition. For a pump of \(\ell\) bands with \(s\) selected faces, telescoping the state equations yields \(3s=4m\ell\); the number of added old vertices is \(m\ell\) and added degree-three vertices is \(s\). By Euler, the face increment is \(2(m\ell+s)\). This equals the stored pump step.

### Data interpretation and closure

A standard patch specifies width, target pole and first-ring-zero degrees, number of rings, cap mask, ordinary bands, final transition word and mask, and optional pump. Construct the cap with the prescribed pole, then the rings and ordinary bands in the given order. Insert copies immediately before ordinary band number pump.i (zero based); a pump at the end is inserted before the transition. The first ring has the specified ring0 target at index zero, all others target ten. The final annulus goes from the last ring to the designated frontier ring.

A joined seed specifies a left cap of width left.m with targets left.p and left.r (pole and ring-zero), a path of variable-width annuli with m,n,word,mask, and one ordinary pump at an indicated path position of the indicated width. Its final existing ring is the shared frontier. The right standard patch closes onto that ring using perm, where perm[j] is the left frontier index corresponding to the jth index on the right. The first pump is in the left path; the second is in the right standard patch.

A bridge seed specifies two standard cap patches and a central strip of centralWidth. The left patch ends at the initial central ring. Construct the ordinary central bands, inserting the central pump at its specified band index. The right patch ends at the final central ring, permuted by perm. The first pump is in the right standard patch; the second is in the central strip. Any patch without a pump stays fixed.

In each seed the exact cap, state, compatibility and closing identities, and the degree histogram are checked independently from the data in replay.mjs. Every construction consists of two disks and intervening annuli glued along disjoint simple cycles, yielding a simple sphere triangulation. Stacking selected faces preserves that property. Thus it is a simple maximal planar graph on at least four vertices and is 3-connected. By Steinitz, its polar is a convex three-polytope with vertex count equal to the number of polar faces. This is valid for arbitrary pump repetition, not just the finite replay samples.

## 3. Even residues and numerical semigroup proof

Here d=0 indicates no intermediate-degree vertex; otherwise exactly one vertex has degree d, and all others have degree three or ten. Every even seed is a triangulation, so \(E=0\).

|even residue mod 28|seed k|d|pump steps|
|---:|---:|---:|---|
|0|252|4|56,140|
|2|254|7|140,84|
|4|256|0|140,56|
|6|230|6|84,140|
|8|232|9|140,56|
|10|262|5|84,140|
|12|180|8|140,56|
|14|182|4|56,140|
|16|324|7|140,84|
|18|298|0|140,56|
|20|300|6|28,140|
|22|246|9|140,56|
|24|192|5|84,140|
|26|222|8|140,56|

After dividing the two step sizes by 28, the generators are \(\{2,5\}\), \(\{3,5\}\), or \(\{1,5\}\). Their minimum representatives modulo the smaller generator are respectively \((0,5),(0,10,5),(0)\); the conductors are respectively 4, 8 and 0. Therefore a residue seed of size \(k_0\) misses no sizes \(k_0+28t\) for \(t\) at or above its conductor. The largest possibly missing even size over this table is \(324+7\cdot28=520\). Every even \(k\ge522\) has the required minimum arithmetic profile.

## 4. Passing from even to odd sizes

For each even equality polar, work in the primal polyhedron at the unique anomalous \(d\)-gon, or any triangle if there is no anomaly. This facet shares an edge with a decagon: in the polar the degree-three vertices are pairwise nonadjacent in any such simple triangulation with more than four vertices (two adjacent degree-three vertices would force all four faces of a tetrahedron), and the cyclic link of the anomalous vertex of degree at least four cannot consist solely of independent degree-three vertices. Hence there is a degree-ten neighbor in all cases.

Subdivide the selected shared edge by a new vertex \(z\), making the decagon an 11-gon. Join \(z\) to the second subsequent vertex along the 11-gon boundary, splitting the 11-gon into one triangle and one decagon. This preserves planarity and simplicity, and gives \(k+1\) primal vertices. It preserves 3-connectivity: when deleting two old vertices, old surviving vertices remain connected using the replacement two-edge path if necessary, and \(z\) has three distinct old neighbors, one surviving. If \(z\) and at most one old vertex are deleted, the old graph minus that vertex is 2-connected, hence deletion of the original edge cannot disconnect it. The primal new vertex has degree three; the other endpoint of the new diagonal increases its old degree from three to four. All remaining old vertex degrees stay three. Thus in the new polar \(E=1\). The selected original facet increases its size from d to d+1 (or three to four), the original decagon is replaced by triangle and decagon, and other facets keep their sizes. If d=9, the anomaly disappears. The resulting profiles are precisely the odd rows in the arithmetic table. They are attained for every odd \(k\ge523\).

Together with the arithmetic upper bound, this proves the theorem.

## 5. Independent certificate

Run node replay.mjs in a folder containing the accompanying seeds.json. This program does not use the seed-search procedure. It exhausts the arithmetic box, decodes the explicit cap/annulus maps, checks actual interfaces and closed-state pumps, verifies the Euler and manifold links, checks base-map 3-connectivity before and after the odd operation, and counts the cofacial pairs directly from intersecting polar face vertex sets before comparing to the arithmetic formula. It tests four pump combinations for each seed and the corresponding odd constructions. The output results.json records 112 verified maps, 226,639 one/two vertex deletion connectivity tests, 7,178,416 direct cofacial pair comparisons, 112 pump checks (500 exact pump transitions), 1,050 interface checks, and 9,479 integer coverage checks, with no failures. The finite tests exemplify, rather than replace, the closed-state and topological argument for arbitrary repetition.
