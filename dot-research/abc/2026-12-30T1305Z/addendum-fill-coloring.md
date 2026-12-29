# Addendum: the defect filling complexity bounds the chromatic number after odd-face deletion

The exact defect class of addendum-defect-class.md gives a more quantitative geometric coloring criterion than vanishing homology, applicable to arbitrary-size odd-face hitting deletions S.

## 1. The bound

Let \(P\), \(M\), \(S\), \(K\), and \(\mathcal N(S)\) be as before, with \(d\ge4\). Assume S meets every odd polygonal 2-face. Choose any nerve \((d-3)\)-cycle \(z\) representing the parity defect class. In the **complete simplex on S**, choose a mod-two simplicial \((d-2)\)-chain \(\tau\) having boundary z. Such a filling exists since a full simplex is contractible; its simplices are not required to be cofacial in P. Let \(m\) be the number of simplices in the reduced mod-two support of \(\tau\).

If \(m=0\) the defect class is zero and the graph of K is bipartite. For \(m\ge1\),
\[
\boxed{\chi(G(K))\le
 4\sum_{j=0}^{d-1}\binom{m-1}{j}.}
\]
If all support simplices of \(\tau\) contain a fixed set of q labels, the upper summation limit improves to \(d-q-1\). In particular one may fill by coning z to a single chosen label, taking \(m\le|\operatorname{supp}(z)|\), with upper limit \(d-2\). As usual a larger color class gives
\[
\alpha(P)\ \ge\ \left\lceil (n-|S|)/\chi_{\rm bound}\right\rceil.
\]
Thus an arbitrary-size odd-face deletion whose defect class is representable as the boundary of a single missing \((d-2)\)-simplex gives a four-colorable complement, not only the \(|S|=d-1\) case of addendum-minimal-S.md. More generally the bound depends on the sparsity of a filling of a representative of the defect *class*, not the number of odd faces, the size of S, or the whole Betti number.

## 2. A literal realization of each nerve cycle in the complement

Choose \(o\in\operatorname{int}P\) and radially identify M with the unit sphere about o. For each label \(s\in S\) use nonzero vector \(u_s=s-o\). On every nerve simplex T the original convex combination of its vertices is contained in a proper face and is disjoint from K, since a point with positive weight on an S vertex cannot lie in an exposed face disjoint from S. After the radial identification this is precisely normalization of the barycentric combination of the vectors \(u_s\). It is a continuous map of the nerve into the sphere complement of K.

This map induces the same homology isomorphism as the homotopy inverse \(g\) from addendum-defect-class.md: on a barycentric simplex indexed by T, the original label barycenter can move to the barycenter of its least containing proper face \(G(T)\), inside that face; extend linearly on each chain. The largest containing proper face contains the full interpolated simplex, and the interpolation retains positive weight on S vertices. It is therefore a homotopy in \(M\setminus K\), also after radial identification. Thus the realized z represents exactly the dual defect class.

Now perturb all vectors \(u_s\) slightly to generic nonzero vectors \(w_s\). For original nerve simplices the perturbed radial simplices remain in the complement and homotopic to the originals: their old images form a finite compact set disjoint from K, and normalization is continuous uniformly on their barycentric parameter domains because the old cofacial cone lies in an open hemisphere. Sufficiently small perturbation therefore preserves distance from K, including throughout linear interpolation of the vectors.

In addition require that every set of at most \(d-1\) perturbed vectors occurring in the filling chain be linearly independent. This is possible generically. Each such chain simplex has a well-defined normalized convex combination map to a spherical simplex, including when it was not in the nerve. Its boundary agrees with the sphere images of its faces; hence the perturbed image of \(\tau\) is a mod-two singular filling of the perturbed representative z. Each support top simplex T of this chain lies in a great hyperplane
\[
H_T=\operatorname{span}\{w_s:s\in T\}
\]
of dimension \(d-1\) through o (in translated coordinates).

## 3. Intersection parity and a proper sign coloring

Perturb generically also so that no surviving graph vertex's radial vector belongs to any \(H_T\), and no radial graph edge intersects a filling simplex boundary. These are finite polynomial nonvanishing conditions that are simultaneously attainable in any open perturbation neighborhood. For the first, append a fixed nonzero graph vertex vector to the \(d-1\) variable label vectors for T and demand nonzero determinant. For the second, append the two endpoint vectors to the \(d-2\) variable label vectors on any codimension-one boundary of T and demand nonzero determinant. The endpoint vectors are linearly independent because distinct boundary vertices cannot lie on the same radial ray, and cannot be on opposite rays along an edge passing through the interior point o. Thus the determinant polynomials are not identically zero in the variable perturbed label vectors. This also ensures any intersection of an edge and a filling simplex is transverse, and no ambiguous endpoint or boundary contact is counted.

For a surviving graph edge e let \(a(e)\in\mathbb F_2\) be the parity of intersections of its radial arc with the support simplices of the filling \(\tau\), counting each simplex separately (so multiplicity cancellation agrees with the mod-two chain). For every graph cycle \(\gamma\) in K,
\[
 \sum_{e\in\gamma} a(e)
 ={\rm link}_2(\gamma,z)
 =\sum_{e\in\gamma} 1 .
\]
The first equality is the bounding-chain definition of mod-two linking; intersections are well-defined by the general-position conditions. The second is the defect-class characterization from addendum-defect-class.md. In more detail: fill \(\gamma\) by a cellular 2-chain in the boundary sphere, then evaluation of the odd-face cocycle on that chain equals the evaluation of the constant-one edge cochain on its boundary. This counts intersection with the dual defect cycle. Since z is homologous to that cycle in the complement of K, linking is unchanged. Intersecting \(\gamma\) with a filling of z instead gives the same mod-two count (equivalently use the chain-intersection boundary identity with the two fillings).

Consequently the edge function \(1+a(e)\) is a graph coboundary: choose a bit \(b(v)\) on each vertex by spanning-tree propagation separately in each component, so \(b(u)+b(v)=1+a(uv)\) mod two on every edge. Now give vertex v the color consisting of b(v) and its entire side-sign vector for the great hyperplanes \(H_T\).

For an edge with opposite b bits the colors already differ. If its b bits agree, then \(a(e)=1\), so at least one of the spherical filling simplices intersects the radial edge. Because that simplex lies on its great hyperplane, and neither endpoint lies on that hyperplane, the edge endpoints must be on opposite sides. Indeed the radial edge is normalization of the actual straight-segment combination of its endpoint vectors, and same strictly signed endpoints give a strictly signed combination over the entire arc. Hence the side-sign vectors differ. This proves the coloring is proper.

An arrangement of m central hyperplanes in real dimension D has at most
\(2\sum_{j=0}^{D-1}\binom{m-1}{j}\)
nonempty full-dimensional sign cells, by the elementary add-one-hyperplane recurrence restricting the earlier arrangement to that hyperplane. Multiplying by the two b choices gives the claimed chromatic bound for \(D=d\). If all filling simplices contain q fixed labels, the hyperplanes share their q-dimensional span, so their arrangement factors through a quotient of dimension \(D=d-q\). The generic linear-independence assumption ensures that span has precisely dimension q. This proves the refinement. The coning filling identity over \(\mathbb F_2\) follows immediately from \(\partial(\operatorname{cone}z)=z+\operatorname{cone}(\partial z)=z\).

## 4. Exact replay as actual radial geometry

The replay constructs the same 18 rational 4D/5D polytope banks as proof.md and computes their exact defect cycles. For all 13 nonzero defect cases, and 15 additional cases with nonempty chain but zero homology class, it fills the chain by coning to a chosen S label. It now computes rational outward normals for all actual facets at the interior centroid. Averaging normalized supports of facets containing a graph edge gives an exact functional \(b_E\) of maximum 1 exactly on that edge. A normalized support \(a_T\) of any facet containing an original nerve simplex T is at most 1 on every graph edge endpoint and exactly 1 on T labels. Thus
\[
(1+\eta)b_E-a_T
\]
is strictly positive on the edge vectors and strictly negative on T vectors for sufficiently small positive rational \(\eta\). It gives a literal separating linear functional between their ray cones. The replay constructs these and retains their strict signs under rational generic perturbation, certifying the original-to-perturbed representative homotopy stays disjoint from all true graph edges (sufficient for the linking calculation). The cofacial supports also retain positive signs, so the normalization stays well-defined.

For every filling hyperplane the replay checks exact nonzero signs at graph vertices and exact nonzero boundary-edge determinants. For opposite-side edges its actual transverse crossing ray is a positive combination of the two endpoint vectors with weights given by absolute hyperplane evaluations. Solve for the unique coefficients in the filling simplex basis by rational elimination; all coefficients positive means the crossing is inside that spherical simplex, and no coefficient vanishes by the generic boundary check. These are exact radial-simplex intersection tests, not a numerical linking approximation. It then propagates the vertex b bits and checks the resulting sign-cell-and-bit colors on every true graph edge.

All 28 banks pass, using 35 filling simplices (25 banks have exactly one), 1,834 literal homotopy separator signs, 996 generic edge-boundary determinants, and 83 actual spherical edge/simplex intersections. The previous class/nonclass bipartiteness controls are rerun independently unchanged.

This result does not claim the filling complexity is universally small; unrestricted defect classes can require growing support, and odd-face hitting sets may be large. It therefore gives a new explicitly quantified structural obstruction, not a complete C6 rate settlement.
