# C6: Two simultaneous actual tetrahedral layers over a crossed spherical grid

**Theorem.** For every m,k≥3 there is a rational, inscribed, full-dimensional simplicial 4-polytope on exactly N=4mk labeled vertices, with four labels R1,R2,C1,C2 at each cell (a,b) of an m×k grid, having all the following strict tetrahedral facets:
- every two distinct cells in the same row contribute the four R labels;
- every two distinct cells in the same column contribute the four C labels.

The first family has outward-minimum supporting normals in one open hemisphere of normal space, the second in the opposite hemisphere. Its marked facet count is m binom(k,2)+k binom(m,2). Every independent set in the FULL actual facet hypergraph has size at most 2mk+m+k. In particular in the balanced case this gives α≤N/2+sqrt(N). The marked subfamily alone has equality and is weakly 2-colorable. We make no claim that the full facet hypergraph has equality or is weakly 2-colorable. This is a geometric two-layer module, not a polynomial suppression of the original C6 independence number.

## 1. The base smooth spherical bank

Use A(t)=r_A(2t,1−t²)/(1+t²) and B(s)=r_B(2s,1−s²)/(1+s²) in orthogonal coordinate planes, with r_A=3/5, r_B=4/5. Define f_j(x)=x^j/(1+x²), J(x,y)=(-y,x), and
    p=(A(t),B(s)), q=r_B² f_4(t)−r_A² f_4(s),
    U=(q/r_A²)A(t)+L J A(t) f_3(s),
    V=−(q/r_B²)B(s)+L J B(s) f_3(t),
    W=(U,V).
Then p·W=0, and the smooth rational expression
    P(t,s;ε)=((1−ε²||W||²)p+2εW)/(1+ε²||W||²)
lies exactly on S³. Its expansion is p+2εW+O(ε²), with all derivatives on a fixed compact parameter domain.

Fix t_a=a/(10M), s_b=b/(10M), zero-based, M=max(m,k), L=100M². At a fixed row a and distinct columns b,c, write
    (s−s_b)²(s−s_c)²=s⁴+c3 s³+c2 s²+c1 s+c0.
At ε=0 the limiting scaled row curve is X_0(s)=(U(t_a,s),B(s)), the limit of
    X_ε(s)=((P_U(t_a,s;ε)−A(t_a))/(2ε), P_V(t_a,s;ε)).
The five affine coordinate functions (1,X_0(s)) span exactly all polynomials of degree≤4 divided by 1+s²: the A radial feature supplies a nonzero coefficient of f4, its JA feature supplies a nonzero coefficient of f3, and 1,B_1,B_2 supply the three lower degrees. In particular the affine linear functional with vector
    u=−A(t_a)/r_A²+(c3/L)J A(t_a)/r_A²,
    v=(c1/(2r_B),(c0−c2)/(2r_B))
and an appropriate additive constant evaluates on X_0 as the displayed quartic divided by 1+s². The quartic is nonnegative, vanishing doubly exactly at s_b,s_c. The limiting vector (u,v) is nonzero.

For any different row i, u·(A(t_i)−A(t_a))>0: the radial contribution is 1−cos θ, whereas the magnitude of its tangent correction is at most |c3| |sin θ|/L. Here |c3|≤2/5, and |tan(θ/2)|=|t_i−t_a|/(1+t_it_a)≥1/(11M), strictly larger than |c3|/L. The limiting row minimum therefore separates all other rows strictly.

The symmetric argument for a column uses the same q, because the sign in V reverses it. The limiting vector in the B block is −B(s_b)/r_B²+(c3'/L)J B(s_b)/r_B², with c3'=−2(t_a+t_c).

## 2. Exact nearby bitangent minimum normals

For fixed row a and b≠c impose the three homogeneous equations on a scaled vector h:
    h·(X_ε(s_c)−X_ε(s_b))=0,
    h·X_ε'(s_b)=0,
    h·X_ε'(s_c)=0.
At ε=0 they have rank exactly three. Indeed, adding the affine constant and imposing both value-zero equations gives the Hermite system of four constraints on the five-dimensional polynomial space above. Its kernel consists precisely of multiples of the quartic with roots s_b,s_c doubled, and hence is one-dimensional. Eliminating the constant by the first value equation proves rank three for the vector-only system. Rank and a continuously normalized nonzero cofactor normal persist for small ε. Orient and normalize the cofactor so that h_ε=(u_ε,v_ε)→(u,v), using a component nonzero at zero. The actual normal is n_ε=(u_ε,2ε v_ε), since the affine row-coordinate rescaling subtracts only a constant.

The three equations say that n_ε is equal at both selected actual macro points and annihilates the s derivative at each. Against any other point of the same macro row it is strictly larger, by dividing the support comparison by 2ε and using the quartic's positive value at other samples. Against other rows it is strictly larger by the unscaled strict macro separation from Section 1. Finiteness gives a single sufficiently small positive ε making all row and column bitangent supports strict simultaneously.

There is also a key strictly oriented transverse derivative. Since A'(t)=−2J A(t)/(1+t²), we have, at either selected row endpoint,
    lim_{ε→0} n_ε·∂_t P(t_a,s;ε)=u·A'(t_a)=−2c3/(L(1+t_a²))>0.
The last strict sign follows because c3=−2(s_b+s_c)<0 for distinct nonnegative s_b,s_c. For columns the analogous transverse derivative in s is strictly positive, because c3'=−2(t_a+t_c)<0. Again a common sufficiently small ε preserves all these strict signs. Fix such a rational ε>0.

## 3. Four actual labels per cell

For small rational δ>0 put, at each (a,b),
    R_ab,1=P(t_a,s_b+δ;ε), R_ab,2=P(t_a,s_b+2δ;ε),
    C_ab,1=P(t_a+δ,s_b;ε), C_ab,2=P(t_a+2δ,s_b;ε).
All 4mk labels are distinct for sufficiently small δ: different cells converge to distinct macro points; inside a cell the two coordinate derivatives are linearly independent for small ε because at ε=0 they occupy different nonzero blocks, and the four displacement directions are pairwise distinct. Distinct unit-sphere points are extreme vertices.

Consider a row pair b,c. Form the actual four R points, and impose equality of a linear functional on all four. Using the difference between first points in the two cells, and the two within-cell difference vectors divided by δ, the three equations converge at δ=0 precisely to the bitangent equations of Section 2 in the actual coordinates. Their rank is three (the invertible scaled row-coordinate transformation retains rank at fixed ε>0). A continuously normalized normal n_{ε,δ}→n_ε therefore exists and the four R points are affinely independent. Its common support value is attained at these four points.

Every outsider in a different macro cell remains strictly on the minimum's outside by continuity. The only other outsiders in the two selected macro cells are their C labels. At either cell,
    C_ab,j − R_ab,1 = δ(j∂_t P−∂_s P)(t_a,s_b;ε)+O(δ²), j=1,2.
Taking the dot product with n_{ε,δ} and dividing by δ gives in the limit j n_ε·∂_t P>0, because the bitangent equation kills ∂_s P. Thus every C label in the selected cells lies strictly above the common support. We have isolated exactly the four affine-independent R vertices of this tetrahedral facet. Swap rows/columns and R/C for the second family, using the column transverse derivative. Finiteness gives one δ working for all facets.

For the hemisphere claim choose w=(0,−1,0,1). The limiting row normal (u,0) has u_2<0 for our small parameter arc and large L, hence n·w>0; limiting column (0,v) has v_2<0, hence n·w<0. These signs persist at the chosen small ε and δ. Full affine dimension follows from any strict supporting tetrahedron and an outsider, or from the perturbed full-dimensional macro product. All strict signed support inequalities and affine independence of the marked tetrahedra survive arbitrary sufficiently small independent moves on the sphere, since the supporting normal is continuous whenever its three difference vectors have rank three. Rational points on S³ are dense by stereographic parameterization. Sequential finite avoidance of each affine span of at most four earlier points gives a rational affine-GP perturbation still satisfying every marked facet. This makes the full polytope simplicial.

## 4. Independence bound and precise scope

An independent set may include both R labels in at most one cell per row, since otherwise it contains the marked row tetrahedron. There are mk cells and m rows; its R cardinality is at most mk+m. Independently the C cardinality is at most mk+k. This is a necessary bound for independence against the FULL true facet hypergraph, since all marked facets are actual. For just the marked subfamily equality is attained by selecting R1,C1 in every cell, R2 in column zero, C2 in row zero. The marked subfamily itself has a 2-coloring by the copy index 1 versus 2. In the balanced m=k=s case, α≤2s²+2s=N/2+sqrt(N). This does not approach o(N), much less N^(1−η); it gives an explicit simultaneous row/column tetrahedral exposure and may serve as a module for a different architecture, not as a closure of C6.

## 5. Exact control

check.js uses rational BigInt spherical coordinates and fraction-free determinant cofactors to verify all marked tetrahedra, each nonzero rank and every other label's strict support sign individually. All six examples succeed at ε=M^(−10), δ=M^(−20) with no halving. This finite precision choice is a reproducible witness for the displayed examples, not claimed uniform for all m,k (the theorem uses finite existence of sufficiently small parameters). The raw exact output contains homogeneous coordinates, all marked facets with primitive signed support normals, and a maximum marked-independent set. verify.js independently checks their unit norms, pairwise distinctness, exact label incidence, cofactor-free linear inequalities and all outsider signs; the verifier does not invoke the construction or assume that no unlisted actual facets exist. The full stock is not asserted affine GP before the optional theoretical perturbation. Run:
    node check.js > actual.json
    node verify.js actual.json control.json
