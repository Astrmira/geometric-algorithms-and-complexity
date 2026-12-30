# All-facet linear obstruction for the lacunary reciprocal pair-code grid

## Statement and relationship to the positive construction

Use the complete reciprocal inscribed pair-code construction in ../c6-complete-mutual-pair-grid/proof.md, but take its micro abscissae \(b_1<\cdots<b_k\) with \(b_{i+1}/b_i\ge128\). For sufficiently small \(\epsilon\), sufficiently close rational approximations of its ideal local tangent parameters, and sufficiently small \(\lambda\) in that order, the **entire** resulting simplicial 4-polytope, not just its designated reciprocal facets, admits a facet-free subset of size at least
\[
\left\lfloor k/2\right\rfloor
\left\lfloor\frac{\binom{k}{2}-\binom{\lfloor k/2\rfloor}{2}}{2}\right\rfloor
=(3/16-o(1))N,\qquad N=k\binom{k}{2}.
\]
This conclusion is maintained by sufficiently small independent generic perturbations of the local tangent/second-order parameters before choosing \(\lambda\). The scope is the specific lacunary two-scale reciprocal architecture. It does not cover non-lacunary micro banks or arbitrary recursively coupled scales, nor does it contradict the previous designated-only upper bound \((1/\sqrt2+o(1))N\).

We explicitly control all facets of all macro-support partition types. Assume \(k\ge5\) so the local cyclic four-dimensional hulls have full dimension. The asymptotic claim does not need smaller \(k\).

## 1. Macro and local cyclic types

In the construction, macros are \(U_r=U(a_r)\) on the two-harmonic trigonometric curve \((r_1\cos a,r_1\sin a,r_2\cos 2a,r_2\sin 2a)\), \(r_1,r_2>0\), with distinct half-angle parameters \(s_r=\tan(a_r/2)\). After multiplying an augmented row by the positive denominator \((1+s_r^2)^2\), its five coordinates form a fixed invertible linear transformation of \((1,s_r,s_r^2,s_r^3,s_r^4)\): these polynomials span the five-dimensional space, by independence of \(1,\cos a,\sin a,\cos2a,\sin2a\). Thus their affine oriented matroid is that of the moment curve ordered by \(s_r\).

For an ordered finite moment-curve stock in four dimensions, every facet is formed by two pairs adjacent in cyclic order (the first-last pair is allowed). This follows directly from the sign of the quartic polynomial vanishing at the four facet abscissae: if the exterior sign is positive, the first-second and third-fourth zeros delimit negative intervals containing no stock abscissae; if exterior sign is negative, the two outside intervals must be empty and the middle interval empty, giving the wrap pair and middle adjacent pair. Every triangular face is contained in a facet and hence contains at least one cyclic-adjacent pair. In particular, any set of pairwise nonadjacent macros contains no whole triangular or tetrahedral face of the macro hull.

The physical micro stock at each fixed macro separately has the cyclic oriented matroid ordered by \(b_i\). Indeed, recall its ideal local data \(L_z\in T^\perp\) with normal-basis coordinates
\[
(N_0\cdot L_z,N_1\cdot L_z,N_2\cdot L_z)
=(\epsilon^2 z^4/4,-\epsilon z^3,z^2).
\]
Writing \(x_z^2=U\cdot L_z>0\), \(B_z=x_z^2U-L_z\), \(q_z=x_z/\|T\|\), its physical points expand
\[
P_z=U+2\lambda q_z T-2\lambda^2 L_z+O(\lambda^3).
\]
Rescale the \(T\)-coordinate by positive inverse order \(\lambda\), and the three coordinates determined by the basis \(N_0,N_1,N_2\) by inverse order \(\lambda^2\), followed by the indicated nonzero coefficient scales in the displayed basis. The local normalized physical stock tends to an affine invertible image of \((q_z,z^2,z^3,z^4)\) as \(\lambda\to0\). After a common positive rescaling of the first coordinate, \(q_z\to\text{const}\cdot z\) as \(\epsilon\to0\), as proved in the original construction. Therefore, for every finite \(k\) and sufficiently small \(\epsilon>0\), all affine 5-minor signs of these local limiting stocks coincide with the cyclic stock. Finitely many nonzero signs persist under the rational approximation of \(q_z\) (and independent tiny changes in \(B_z\)), and then under sufficiently small \(\lambda>0\).

Any global facet with at least three contacts in one macro contains a triangular face of that macro's local cyclic stock, hence a cyclic-adjacent local pair. More precisely, for a simplicial global facet, the contacts of that local stock form a proper face of the local stock because the global hyperplane supports it, its dimension is four, and there are at least five micro labels. If there are three or four contacts, they are a triangle or tetrahedron (affine independence follows from local cyclic general position), and the conclusion follows.

## 2. A programmed quartic has exactly one possible nonconsecutive lower edge

Fix a target pair \(a<c\) from the \(b\)-stock, and the positive parameter
\[
t=\frac{2}{2a+c+\sqrt{a(a+2c)}},\qquad h_t(z)=z^2(1-tz/2)^2 .
\]
The line through the target pair is strictly below all other sample heights, by the original factor formula (tangent at \(a\)):
\[
h_t(z)-\ell_{ac}(z)=(t^2/4)(z-a)^2(z-c)(z-d),\qquad
d=c+2a+2\sqrt{a(a+2c)}\in(c,3c].
\]
Lacunarity ensures no sample in \((c,d]\).

The stronger lacunarity gives strict convexity of \(h_t\) on the entire interval of samples strictly preceding \(c\) and on \([c,\infty)\). Indeed
\[
h_t''(z)=2-6tz+3t^2z^2
\]
has roots in the variable \(tz\) at \(1\pm1/\sqrt3\). Every sample before \(c\) is at most \(c/128\), and \(tc<2\), so all these samples lie in the first strictly convex interval. Since \(a/c\le1/128\),
\[
2a/c+1+\sqrt{(a/c)(a/c+2)}
\le 1+1/64+\sqrt{257}/128 <6/5 .
\]
Hence \(tc>5/3>1+1/\sqrt3\), proving the second convex interval starts before \(c\).

It follows that any **nonconsecutive** sample pair \(u<v\), other than the programmed pair \(\{a,c\}\), has some sample point strictly below the line through its two heights, so is not even a weak lower supporting edge. The cases are exhaustive:

* If both endpoints precede \(c\), or both are \(\ge c\), strict convexity puts any intervening sample below their chord.
* If \(u<c<v\), the strict supporting line through \(a,c\) has at least one endpoint \(u,v\) strictly above it, so their chord is strictly above \(h_t(c)\) at \(c\).
* If \(v=c\) and \(u<a\), the same line comparison shows \(a\) lies strictly below the \(u,c\) chord. If \(a<u<c\), then \(h_t(u)\) is above the \(a,c\) supporting line; the \(u,c\) line has smaller slope than the \(a,c\) line. At the left-hand sample \(a\) it is strictly above \(h_t(a)\).

This is a strict finite obstruction to all nonconsecutive edges except the designated one; if the designated pair happens to be consecutive there are no nonconsecutive lower edges at all. Small changes in t, heights and abscissae preserve every strict witness. The construction takes \(s_g=\epsilon/t_g\). At any macro r and opponent g, its local limiting heights are a positive row-dependent scalar multiple of \(h_{t_g}(z)\), while its normalized abscissae approach a common positive multiple of \(z\). For finitely many pairs, choose a sufficiently small common \(\epsilon\), then sufficiently accurate rational parameters, so all these strictly below-line witnesses persist in every required local height bank. That is stronger than merely retaining the strict designated lower edge.

## 3. Excluding all other physical facet partitions

Fix a selected set of macros with no cyclic-adjacent pair, and within each macro select a set of labels with no cyclic-adjacent local pair.

For sufficiently small \(\lambda\) no global facet on these labels can meet at least three distinct macros. If otherwise along a sequence \(\lambda\downarrow0\), pass to one fixed four-label tuple (finite stock of labels), and to a convergent subsequence of its outward unit facet normals. The limit is a nonzero support normal to the old macro hull; each macro of the contact tuple must lie on its supporting hyperplane. Since the old macro hull is simplicial, three distinct supported macros form a triangular face and include a cyclic-adjacent pair, a contradiction.

No such facet can have three or four contacts inside one macro, by the local cyclic statement of §1. Therefore any hypothetical selected full facet has exactly two contacts at each of two distinct macros r,g.

For a fixed such four-label tuple, any limiting support normal is the unique up-to-scale normal \(n_{rg}\) of the reciprocal construction, which is orthogonal to \(T_r,T_g,U_g-U_r\). To see this, the cross-macro contact difference tends to \(U_g-U_r\); the two within-macro differences, divided by \(\lambda\) and the respective fixed nonzero micro abscissa gaps, tend to \(2T_r\) and \(2T_g\). The three limiting vectors are independent (as in the original construction). Normal orientation is positive: \(n_{rg}\) strictly supports the macro hull, with strictly smaller heights at all other macros. Its negative cannot support that same pair, as there is some other macro. Use this limit without assuming the tuple is one of the designated reciprocal facets.

Within macro r write the physical support equalities using
\[
P_z=U_r+2\lambda q_zT_r-2\lambda^2 L'_z+O(\lambda^3),
\quad L'_z=q_z^2\|T_r\|^2 U_r-B_z.
\]
Equality at the two contacts forces the scaled quantity \(n(\lambda)\cdot T_r/\lambda\) to converge to the slope of the line through their two limiting height values \(H_z=n_{rg}\cdot L'_z\) in abscissae \(q_z\), with one common positive normalization of the limiting normal. All other support inequalities then imply that every local height is at least its value on that line, after division by \(2\lambda^2\) and passage to the limit. In other words the pair must be weakly lower exposed in the limiting local bank. By §2, because the selected labels are nonconsecutive, that pair must be precisely opponent g's programmed pair. The same argument applies at macro g, which must select r's programmed pair. Thus the only possible selected full facet of the entire physical polytope is an actually designated reciprocal facet.

These exclusion arguments are uniform for sufficiently small \(\lambda\), by finiteness of all candidate tuples. Our strict local properties are open in the micro tangent/second-order parameters for fixed \(\epsilon\); for each micro its scalar tangent parameter and its two transverse coordinates can independently vary in an open set, spanning the entire local tangent three-space in the sphere parametrization for fixed \(\lambda\). Hence one may take the physical stock simplicial by arbitrarily tiny generic changes while preserving the strict exclusions. Equivalently, select generic fixed parameters first; rational generic choices are dense, and all needed inequalities persist. No degeneracy assumption on an unexamined numerical bank is used in the asymptotic proof.

## 4. Independent selection and count

Let \(I\subseteq\{1,\ldots,k\}\) be a maximum independent set of the cyclic adjacency graph on micro labels, so \(|I|=\lfloor k/2\rfloor\). Delete every macro whose index code is a pair wholly contained in \(I\); this removes \(\binom{|I|}{2}\) of the \(m=\binom{k}{2}\) macros. Among the remaining macros retain a cyclic-adjacency independent set of size at least \(\lfloor(m-\binom{|I|}{2})/2\rfloor\), using the macro order by \(s_r\). Indeed the induced subgraph of a cycle after deletions is a union of paths (or a cycle if there are no deletions), and has such an independent set. Retain all micro labels in \(I\) at every retained macro.

The exclusions of §3 apply. A designated reciprocal facet between retained r and g would require that both index codes be subsets of I, contrary to the deletion rule. Thus **no actual facet**, including undesignated ones, is wholly retained. The stated count follows. Every step is compatible with the original strict supportive reciprocal construction; the stock still has all \(\binom m2\) designated tetrahedra.

This is a lower bound for the full actual independent number on the stated family. It neither asserts that the actual independent fraction equals \(3/16\) nor establishes a universal C6 lower bound. The calculation notably relies on the strong lacunarity making each local bank have at most one nonconsecutive lower edge at a macro-pair normal; more complicated non-lacunary or recursively synchronized banks are not ruled out.
