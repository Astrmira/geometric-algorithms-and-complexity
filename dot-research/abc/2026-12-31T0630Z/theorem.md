# At the exact lattice threshold, a cubic finite-stock perturbation removes shared interior Delaunay edges

The companion Farey lattice theorem gives a strict threshold G_0=3+2√2 for disjoint Delaunay direction sets of two generic infinite periodic lattices. Its necessity is not a necessity for arbitrary finite stocks. We now show that **at G=G_0 itself**, two actual fixed coaxial ellipse aspect ratios attain 6n−O(√n) union edges on finite general-position stocks and only O(√n) common edges. This uses an explicit nonperiodic cubic perturbation of a degenerate lattice, selecting opposite diagonals in two different rectangular tilings simultaneously. No claim is made for G<G_0.

## 1. The two rectangular tilings in a common rational index chart

Put v=(√2−1,1), b=Jv=(-1,√2−1). The physical squared metrics are diag(G_0,1) and diag(1,G_0), corresponding to the two actual coaxial aspect ratios with quotient G_0. In index coordinates i v+j b their Gram matrices, up to the common factor 2, are exactly the rational positive-definite matrices

    A=[[1,−1],[−1,3]], B=[[3,1],[1,1]].

Under A the integer lattice has orthogonal basis r=(1,0), s=(1,1), with norm² 1 and 2. Under B it has orthogonal basis a=(1,−1), b_0=(0,1), with norm² 2 and 1. (The symbol b_0 here is an index vector, not the physical b.) All elementary rectangles in each respective basis tile the plane and have empty circumcircles through exactly their four vertices. To prove strict exclusion of other lattice points, write a site m r+n s in the first rectangular basis or m a+n b_0 in the second. The power difference to the rectangle circumcircle equals U m(m−1)+V n(n−1), U,V>0, zero exactly when m,n∈{0,1}. All other lattice points have positive power.

We want in every A-rectangle the diagonal from its base point to r+s=(2,1), and every B-rectangle the diagonal between the a and b_0 endpoints (direction a−b_0=(1,−2)). Then the six incident triangulation directions at an interior site are

    A: ±(1,0),±(1,1),±(2,1),
    B: ±(1,−1),±(0,1),±(1,−2),

disjoint. The alternative diagonal in each metric would be a base-edge direction of the other metric. At this threshold no single affine perturbation of a lattice makes both strict choices globally, by the previous lattice necessity theorem. The trick is a finite non-affine point displacement.

## 2. Exact first-order incircle power formula

Consider an orthogonal metric rectangle with base point p, side vectors r,s, and vertices p,p+r,p+s,p+r+s. Let the four vertices be displaced by small ε times an arbitrary vector field d at those vertices. The circumcenter c(ε) and radius R(ε) of the first three vertices depend differentiably on ε near zero (noncollinearity). Let Ψ(ε) be the power of the fourth vertex with respect to that circumcircle.

At ε=0 all four powers are zero. The signed affine dependence of the four unperturbed vertices is λ=(1,−1,−1,1) in the listed order. Differentiating the λ-weighted sum of their powers eliminates both the center derivative and radius derivative, because sum λ=0 and sum λ x_i=0. The first three powers are identically zero even under displacement. Thus Ψ'(0) is the exact linear expression

    Σ_i 2λ_i (x_i−c(0))^T Q d(x_i).

Here c(0)=p+(r+s)/2, so it equals

    −(r+s)^TQ d(p) +(s−r)^TQ d(p+r)
    +(r−s)^TQ d(p+s) +(r+s)^TQ d(p+r+s).             (1)

For small displacement the quadrilateral stays strictly convex. If Ψ'<0, its fourth vertex lies inside the first three's circle and the chosen empty diagonal is p→p+r+s. If Ψ'>0, the empty diagonal is between p+r and p+s. This is the usual strict empty-circle diagonal criterion for a convex quadrilateral (the other two triangles' circumcircle exclusion is equivalent by alternating the oriented incircle determinant). The original circumcircles excluded all other lattice sites strictly, so for any finite retained patch and sufficiently small ε, the two triangles on the chosen diagonal remain strictly empty of every other site by continuity.

## 3. Cubic displacement choosing both opposite diagonal families

Use the horizontal index displacement d(i,j)=(f(i,j),0), with

    f(i,j)=−(i−j)^3/3−j/2.

Substituting the two matrices and their rectangular bases into (1) gives the scalar operators

    T_A f = −f(i,j) − f(i+1,j) + f(i+1,j+1) + f(i+2,j+1),
    T_B f = −3 f(i,j) − f(i+1,j−1) + f(i,j+1) + 3 f(i+1,j).

Both can be verified just by multiplying the four displayed row vectors in (1) by the first-coordinate displacement. For this f, T_A f=−1 identically: the cubic terms cancel because the first and third, and the second and fourth, have the same i−j; the j term contributes −1. For T_B, putting z=i−j, its cubic terms give

    z³ +(z+2)^3/3 − (z−1)^3/3 − (z+1)^3 = 2,

while the linear j term contributes −1. Thus T_B f=1 identically.

Hence on any finite index patch, one sufficiently small positive ε simultaneously makes every retained A-rectangle choose the p→p+r+s diagonal and every B-rectangle choose the p+a→p+b_0 diagonal. The signs are uniformly strict at first order, independent of indices; no finite-orientation search is used. All selected triangles that have their vertices retained are strictly empty of all other retained sites, by the margin from Section 1.

A square L×L patch, or full such rows plus a partial new row/column to reach an arbitrary n, has all but O(√n) points at index margin at least two. These points have complete fans of the selected strict triangles under both metrics. Make an additional tiny generic perturb preserving all these strict triangle incidences. Each metric's pair-trace graph is a planar generic Delaunay triangulation. An edge from an interior site to anything except its six fan neighbors would cross another fan edge or pass through a site, impossible for a strict exact-pair trace. Since the two sets of six directions are disjoint, no physical common edge is incident to an interior site. Hence the shared graph has only O(√n) vertices of positive degree, and by planarity only O(√n) edges. Hull vertices also lie among these boundary sites because hull edges are always shared. Each metric has 3n−O(√n) edges and union 6n−O(√n), at the exact fixed quotient G_0.

## 4. Exact small rational perturbations and physical coordinates

The construction can use polynomial-bit index coordinates. Multiply f by 6 to get F(i,j)=−2(i−j)^3−3j, integer; the derivative signs become −6,+6. First replace (i,j) by (i+tF(i,j),j) for t=1/H_1 sufficiently small reciprocal. Orientation and cocircular determinants for A,B are integer polynomials in t of bounded degree three; their coefficient absolute values are bounded by a fixed polynomial in n and the maximum coordinate/displacement magnitude, by determinant expansion. Choose H_1=8C_1+1 for a common coefficient bound C_1≥1. The sign of every nonzero such polynomial equals that of its lowest nonzero coefficient, since the relative tail is≤C_1/(H_1−1)=1/8. This preserves every initially strict empty-circle inequality and realizes every chosen local diagonal, whose determinant derivative sign is nonzero by (1). All coordinates have O(log n) bits. Scale by H_1 to integer coordinates.

The one-coordinate perturb may leave unrelated collinear/cocircularities. For definiteness number distinct sites by ℓ=0,...,n−1 and apply a second tiny perturbation (X,Y)→(X+t'ℓ,Y+t'ℓ²), again using a reciprocal integer polynomial-coefficient bound. For a triple orientation its t'^2 coefficient is a nonzero Vandermonde. For a metric Q=[[q_11,q_12],[q_12,q_22]], the t'^4 coefficient of a four-point cocircular determinant is

    det(1,ℓ,ℓ²,q_11ℓ²+2q_12ℓ³+q_22ℓ⁴)
      = Vandermonde(ℓ)·(2q_12+q_22 Σℓ).

This follows from the monic polynomial with the four labels as roots (its cubic coefficient is −Σℓ), or the ordinary Vandermonde identity. In A and B the factor is nonzero for any four distinct nonnegative labels (Σℓ≥6). Thus neither determinant polynomial is identically zero. The same lowest-integer-coefficient bound resolves all degeneracies and preserves every nonzero orientation/incircle sign from the first step. This is precisely the explicit perturb used by the checker.

The index metrics A,B are exact pullbacks of the two actual coaxial physical metrics, as in Section 1, so a rational index certificate suffices even though v,b are algebraic physical vectors. If rational physical coordinates are desired, independently approximate √2−1 dyadically closely enough in the basis v,b. After scaling the exact perturbed index stock to integers of maximum magnitude L'=poly(n), both original 2A,2B cocircular determinants are nonzero integers of absolute value≥1. The determinant changes by at most 96 ε (L')^4 when each Gram coefficient changes by at most ε (one column linear in these coefficients, determinant expansion); orientation sign is preserved by the invertible physical basis. The physical Gram entries are Lipschitz in a neighborhood of the fixed exact basis, so O(log n)-bit approximation of v,b preserves every determinant sign and both actual Delaunay graphs at the exact fixed physical metrics diag(G_0,1),diag(1,G_0). Thus the actual stocks can have rational O(log n)-bit coordinates if required.

## 5. Exact control and scope

The checker uses A,B directly in integer index coordinates, which are exact equivalent metrics by the fixed physical basis. It independently checks power derivatives −6,+6 for every base grid point, the strict equidistant-center interval signs for true pair edges in both metrics, the exact triangulation edge cardinality, and each interior site's complete six-neighbor set. The matrix-general bisector formula uses Q J Q=det(Q) J for a symmetric 2×2 matrix, so the scalar orientation constraints again have the form quadratic mixed product minus a free scalar times the chord orientation. No floating point or rational-angle surrogate. 

This pinpoints an important scope distinction: strictly triangulating infinite periodic lattices need quotient >G_0 for disjoint directions; an arbitrarily large *finite* stock at equality can select opposite diagonals via a cubic nonperiodic perturbation and obtain asymptotically near-maximal union density. It does not prove any lower threshold for arbitrary finite stocks, nor a small independence number or large chromatic number.
