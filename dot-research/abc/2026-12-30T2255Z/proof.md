# Thin-circle realization and a linear triple excess bound for height-dominant weighted lexicographic sphere traces, allowing weak nonedges

The proof uses true 3D Euclidean balls rather than treating generic weighted 3D score banks as automatically physical. It extends the earlier complete-triangulation ear result for a different and broad *weighted* subclass: no assumption that every missing pair is strong. The unrestricted order-three coefficient and H(16,3) are still open.

## 1. General thin-circle weighted-to-physical lemma

Let u_i=(x_i,y_i) be distinct unit-circle directions in R², z_i and w_i arbitrary rational numbers. Suppose the weighted affine and lifted homogeneous banks
\[
A_i=(1,x_i,y_i,z_i),\qquad V_i=(1,x_i,y_i,z_i,w_i)
\]
have all maximal minors nonzero. For rational delta>0 put
\[
a_i=(w_i-z_i^2)/2,\qquad
p_i=((1+\delta^2 a_i)x_i,(1+\delta^2 a_i)y_i,\delta z_i).
\]
Then ||p_i||²=1+delta² w_i+delta⁴ a_i². In the physical homogeneous paraboloid lift subtract the first column from the last and divide it by delta²; divide the vertical column by delta. This gives exactly
\[
(1,(1+\delta^2a_i)x_i,(1+\delta^2a_i)y_i,z_i,w_i+\delta^2a_i^2).
\]
The two banks converge to A,V while the augmented north row (0,0,0,0,1) is unchanged up to a positive factor. For sufficiently small delta, every finite and augmented determinant sign is preserved. Thus all strict true ball trace subsets agree with the original weighted bank of monic scores w_i+b dot (x_i,y_i,z_i)+c. This follows either from the augmented oriented matroid sign cells with north positive, or directly from the five-site Helly catalogue established previously: all raw affine cofactors and finite lifted determinants have preserved signs. Each nonempty physical score-negative subset represents a Euclidean ball of positive squared radius by completing the square. The affine order type is preserved, hence all physical labels are extreme (they were already extreme by the unit-circle projection).

This is applicable to **arbitrary** weights and vertical coordinates satisfying the nondegeneracy conditions; it is not limited to the special lex separation used below. A finite rational delta can be obtained directly by conservative determinant bounds or by exact sign checks.

## 2. A useful exactly specified height-dominance regime

Order the distinct circle directions by arbitrary insertion labels 1,...,n; their spatial cyclic order can be unrelated. Fix arbitrary generic rational planar weights w such that all four-minors of (1,x_i,y_i,w_i) are nonzero. Choose signs sigma_i in {-1,1} and vertical coordinates z_i=0 for i<=3, z_i=sigma_i L^i for i>=4, where L>0 is sufficiently large **relative to the fixed planar data and fixed weights**. The precise needed dominance is: in every affine four-minor expanded along z, and every finite lifted five-minor expanded along z, the term at the latest label outweighs all earlier terms by a factor of at least two. This holds for sufficiently large L, since all relevant planar three- and weighted planar four-minors are nonzero. We give an explicit integer choice below. One important distinction: if weights are allowed to grow on arbitrary larger scales than L^i, this dominance can fail and the marker theorem does not follow. The physicalization itself still applies.

Fix a four-set A of old labels in increasing order. Its planar affine dependence has raw coefficients l_j=(-1)^j det(1,x,y)_{A minus j}, with positions j=0,1,2,3, and splits 2 versus 2 because the projected quadrilateral is strict convex. Write p_A=det(1,x,y,w)_A=-sum l_j w_j. Define its forbidden diagonal
\[
D_A=\{A_j:\mathrm{sgn}(l_j)=-\mathrm{sgn}(p_A)\}.
\]
For any later fifth label k>max A, let K=A union {k}. Its finite determinant c_K=det(1,x,y,z,w)_K has sign -sigma_k sign(p_A), by dominant z expansion at position 4 and column 3 (both zero-based). The raw affine dependence coeffs lambda_j for j<4 have signs sigma_k sign(l_j), because the affine minor uses newest z_k in its last row and last column. The coefficient lambda_4=det(1,x,y,z)_A=d_A is independent of k. Applying the exact previous local Helly criterion, forbidden subset F_K={j:sgn(lambda_j)=sgn(c_K)} therefore obeys
\[
F_K\cap A=D_A,\quad
F_K=D_A\quad\Longleftrightarrow\quad
\sigma_k=\operatorname{sgn}(d_A)\operatorname{sgn}(p_A).
\]
Otherwise F_K=D_A union {k}. Crucially for a fixed four-set A **which of the two old diagonals is forbidden never depends on the later label**. Whether the latest label joins that diagonal depends only on its sign.

## 3. Two marker labels hit every strong missing pair's blocker

As usual, a missing pair is strong iff it has exactly one five-site forbidden pair circuit, i.e. one blocker triple. If e is a strong pair, its unique forbidden circuit is K=A union {k} for the latest label k, necessarily e=D_A, and k is in its blocker triple, not in its endpoints. If there were a still later label k' with sigma_{k'}=sigma_k, the same A and k' would generate another distinct forbidden pair circuit for e, by Section 2. Contradiction.

Consequently every strong pair's unique blocker triangle contains one of at most TWO marker labels: the final positive-sign label or the final negative-sign label. Only signs whose last occurrence is at position >=5 need be retained. This conclusion imposes no restriction on weak missing pairs.

Each strong pair has two actual Delaunay tetrahedra on opposite sides of its blocking triangle; tetrahedra for different strong pairs are disjoint (prior strong-pair theorem). Both consumed tetrahedra contain its marker label. Therefore
\[
2S\le\sum_{v\in Z} t_v,
\]
where S is the number of strong missing pairs, Z the at-most-two marker labels and t_v the number of actual Delaunay tetrahedra incident with v. For a hull vertex of Delaunay degree d_v and hull degree b_v its simplicial link is a triangulated disk with d_v vertices and b_v boundary vertices, so t_v=2d_v-b_v-2 <=2n-7. Moreover the globally latest label (a marker) is a universal hull vertex of the lex affine type: its high/low position cones the visible upper/lower triangulation of the projected polygon, whose boundary includes all older projected vertices. Transfer of its affine signs gives the same hull incidence to the actual thin-circle physical stock. Thus t_latest=n-3. We obtain
\[
S\le\lfloor(3n-10)/2\rfloor,
\]
or S<=floor((n-3)/2) when only one marker sign occurs. Since all physical labels are convex and every nonstrong missing pair has unlocker count at most two, the physical triple identity gives
\[
\boxed{b_3\le(n-2)^2+\lfloor(3n-10)/2\rfloor.}
\]
This is an upper on actual true triples for this specific height-dominant physicalizable weighted lex subclass, valid with arbitrary weak missing pairs. It neither bounds arbitrary affine lex orders with weights that break dominance nor pretends the coefficient is optimal.

## 4. Explicit finite rational coordinates and epsilon bound

For exact controls use stereographic plane-circle directions u_i=(X_i/c_i,Y_i/c_i), with X_i=2ns_i, Y_i=s_i²−n², c_i=n²+s_i², s_i a permutation of 1,...,n. Integral weight w_i is generic for planar weighted four-minors. Let C=max c_i, W=max(1,max|w_i|). Let m_j,M_j be the minimum and maximum absolute nonzero integer cofactor magnitudes c_i det(row-cleared planar matrix on the other indices) for all expansions of size j (j=4 affine, 5 weighted). All are nonzero. Choose
\[
L=100+20\max\{\lfloor M_4/m_4\rfloor+1,\lfloor M_5/m_5\rfloor+1,W\}.
\]
Then all latest z terms dominate earlier sums, and every raw row-cleared nominal determinant has magnitude at least |z_t|/2 for its latest t. This also ensures W<=z_t² on every such minor.

Let Z=max|z_i|, E=10^4 C³ W Z², delta=1/E, L_c=lcm_i c_i, V_i=w_i−z_i². The physical integer coordinates after a common positive scale 2 E² L_c are
\[
P_i=((2E^2+V_i)X_i(L_c/c_i),\ (2E^2+V_i)Y_i(L_c/c_i),\ 2 E L_c z_i).
\]
They realize all signs exactly. To see the finite bound, on any minor with height maximum Z_t=|z_t| the row-cleared nominal column sup norms for a five-minor are C,C,C,C Z_t,C W. The x,y perturbation column sup norms are <= C delta² Z_t², and the last perturbation <=C delta² Z_t⁴, since |V_i|<=2Z_t². Put rho_t=delta² Z_t⁴<=1. By multilinearity in the three perturbed columns, the absolute five-minor determinant error is at most
\[
120 C^5 Z_t\{W[(1+\rho_t)^2-1]+\rho_t(1+\rho_t)^2\}
\le840 C^5 W Z_t\rho_t<Z_t/2 .
\]
For affine four-minors the corresponding two-column bound is <=72 C⁴ Z_t rho_t<Z_t/2. The explicit E above satisfies both strict inequalities and 1+delta² a_i>0. Positive row/column scaling does not change determinant signs. Thus there is no numerical-limit assumption in the physical coordinates.

## 5. Independent exact controls

The seven input stocks have arbitrary insertion permutations/signs and generic integer planar weights. The code constructs the displayed *actual physical integer points*, independently tests exact weighted versus physical affine/finite determinant signs and all monic Cramer circumsphere powers, constructs a strict physical sphere for each true triple, and compares with a separate local forbidden-pattern/Helly catalogue. It directly verifies the earlier forbidden diagonal and exact latest-sign criterion in every five-circuit, marker membership for every strong missing pair, and physical tetrahedron disjointness/capacity.

The results list n=6,8,10,12,14,14,14. The first has two missing pairs, one strong and one weak with unlocker count 2, and b3=17 (true positive excess +1); the other generic-weight controls exhibit 0 or 1 strong pair and many weak pairs. They certify the scope with weak nonedges; the proof, not these finite counts, gives the displayed asymptotic bound.

Exact replay counts: affine=3793, lifted=7112, localF=7112, strongLatest=4, contactZero=30344, weightedPhysicalPower=35560, strictWitness=425, strictMembership=5280.
