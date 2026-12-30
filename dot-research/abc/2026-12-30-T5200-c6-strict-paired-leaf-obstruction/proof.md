# C6: strict nonadjacent paired-leaf contact forces actual cross-leaf nonedges

## Statement

The existing paired-leaf/tree construction gives high-transversal inscribed four-polytopes and a dummy-root near-neighborly refinement. Here is a new obstruction to making the **genuine** tree blocks fully neighborly by taking the micro-scale small.

Fix any finite macro stock of at least three leaves satisfying the original double-tangent macro assumptions described below, and a selected macro pair i,j whose limiting common normal makes a strictly supported local chord with endpoints a<h and at least one intermediate label b (a<b<h). In the actual rational inscribed four-dimensional construction, for all sufficiently small positive micro-scale lambda, no edge joins the b-site in leaf i to any interior label c in leaf j (1<c<k). This statement concerns the **whole actual vertex-edge graph**, allowing any affine support of the inscribed hull, not only the designated spheres or lower facets. The same holds with i,j interchanged.

For the monograph's k-label complete m-ary tree of height H=binomial(k,2), the second genuine level is the pair (k-2,k), and b=k-1 is an intermediate label. Thus for every leaf its b-site has, within the block, at least

    (k-2)(m-1)m^(H-2)

missing neighbors at sufficiently small lambda, for k>=3. In proportion to the N_k=k m^H stock this is asymptotic to 1/m as k,m tend to infinity. A dummy root can add all cross-root edges as in the earlier refinement, but cannot eliminate the displayed missing neighbors within each original strict-pair block.

This is a fixed-macro, strict leading-residual obstruction. It does not forbid a different coupled-scale or weak-tie construction, nor prove that a larger lambda outside this asymptotic regime cannot preserve facets and neighborliness.

## 1. Macro and micro hypotheses

Use the actual paired-leaf coordinates of the monograph:

    X_ir=x_i+lambda r,
    Z_ir=Y_i+lambda r V_i+lambda^2 B_r,
    P_ir=(X_ir,lambda^2 Z_ir) in R^3.

Here the fixed finite macro abscissas x_i are distinct, Y_i,V_i and B_r are in R^2, the micro indices run over integers r=1,...,k, and [w,Z]=p Z_1-q Z_2 for w=(p,q).

For the chosen pair of leaves i,j suppose the two macro curvature equations

    [w,C_ij]=[w,C_ji]=1,
    C_ij=(Y_j-Y_i-(x_j-x_i)V_i)/(x_j-x_i)^2

have an invertible two-by-two coefficient matrix. Let the unique solution w0 determine

    ell0=2x_i-[w0,V_i],
    c0=x_i^2-[w0,Y_i]-ell0*x_i.

The corresponding quadratic macro support vanishes on leaves i,j, is tangent to their macro directions, and is strictly positive on every other macro leaf. These are exactly the already established monograph conditions at each genuine or dummy split.

In addition the designated pair (a,h) of the genuine level has the strict local support property: the value of

    f(r)=r^2-[w0,B_r]

at every r other than a,h is strictly larger than the affine interpolant through a,h. In particular the strict positive residual at b is available. The proof uses this genuine strict inequality; weak equality of intermediate labels at the limit is insufficient.

## 2. Allow every possible supporting functional, not only sphere normals

Consider the actual inscribed stock obtained from inverse stereographic projection of the P_ir, with or without the north pole. If a supporting affine function on the inscribed hull is chosen nonnegative on all vertices, multiply its values at the finite sites by the positive stereographic denominator 1+||P_ir||^2. After rescaling the transverse coordinates, every such function has the form

    R_ir=A(X_ir^2+lambda^4 ||Z_ir||^2)-[w,Z_ir]-ell X_ir-c

with real coefficients A,w,ell,c, not all zero. This is an invertible linear correspondence of the five homogeneous support coefficients for each lambda>0. It includes A>0 empty spheres, A<0 exterior-sphere supports, and A=0 affine-plane supports. It imposes no a priori bound on physical sphere centers. If a pair is in any proper face of the hull, some such nonzero functional vanishes on both its sites and is nonnegative on every finite site.

Suppose contrary to the theorem that this can occur for P_ib and P_jc along arbitrarily small positive lambda, with b and c both interior indices. Normalize the five coefficients (A,p,q,ell,c) to have Euclidean norm one, always retaining the nonnegative support orientation. Compactness supplies a convergent subsequence with nonzero limit.

The exact contact equalities give at the limit the two macro value equations

    A x_i^2-[w,Y_i]-ell x_i-c=0,
    A x_j^2-[w,Y_j]-ell x_j-c=0.

For each r=b-1,b+1, subtract R_ib=0 from R_ir>=0, divide by lambda and take the limit. All normalized coefficients are bounded, and the two signs of r-b give

    2 A x_i-[w,V_i]-ell=0.

Similarly the two neighbors of c give 2 A x_j-[w,V_j]-ell=0. Thus any normalized limit of **any** supporting functional of such an interior-interior pair satisfies the four homogeneous double-tangent equations. Eliminating ell,c gives [w,C_ij]=[w,C_ji]=A, so by the invertible curvature system its solution space is exactly the one-dimensional span of (1,w0,ell0,c0). In particular A is nonzero in the limit.

Choose a third macro leaf, which exists by hypothesis. Its limiting macro value is A times the strictly positive prescribed macro support there. Nonnegativity implies A>0. Consequently for sufficiently small lambda on the selected subsequence we may divide by the actual positive A, so that A=1 and (w,ell,c)->(w0,ell0,c0). This argument eliminates possible support normals with divergent physical centers and reversed or zero sphere coefficient; none can escape the same macro tangent limit.

## 3. Chord interpolation gives the contradiction

Since R_ib=0 and R_ia,R_ih are nonnegative, their interpolation residual satisfies

    R_ib - [(h-b)/(h-a)] R_ia - [(b-a)/(h-a)] R_ih <= 0.

For each actual lambda, inserting the coordinate formulas cancels the exact constant and linear terms in r (no approximate subtraction). Divide by lambda^2. The remainder is the interpolation residual of

    r^2-[w,B_r] + lambda^2 ||Z_ir||^2

through a,h, now with A=1. All the Z values are bounded on the fixed finite stock and w->w0. The limit at b is exactly the strictly positive residual of f(b) in Section 1, a contradiction. Therefore for sufficiently small lambda no such nonnegative functional exists. In fact the pair is not even contained in any proper exposed face, stronger than failure of it being an edge in a possible nonsimplicial hull.

The proof is uniform over the finitely many specified leaf pairs and their interior labels after choosing lambda sufficiently small. It also persists under sufficiently small perturbations of the final finite configuration: if arbitrarily close perturbed stocks admitted a nonnegative support through the pair, normalized affine support coefficients on the sphere would converge to such a nonzero support in the unperturbed stock, which was just ruled out. Equivalently the geometric segment-pair intersection certificates below are strict in their signed circuit. Thus the usual subsequent sufficiently small general-position perturbation does not rescue these missing edges.

In the complete m-ary tree, a fixed leaf has (m-1)m^(H-j-1) other leaves first differing at genuine level j indexed from zero. At j=1 the order of pairs decreasing h then increasing h-a gives (a,h)=(k-2,k); b=k-1. In every one of those leaves there are k-2 interior labels c. Multiplying gives the displayed complement-degree bound. This is a blockwise lower bound on the complement degree of particular labels, complementary to (not conflicting with) the earlier dummy-root upper bound N_k-1.

## 4. Exact control on a real 24-vertex sphere stock

The checker constructs the compressed rational version of the monograph stock k=3,m=2,M=16, scale exponent 40, lambda=2^-1024. This is the same physical parameter stock independently used by the C5 worker for the leaf-jet tests. It makes no numerical approximations. It computes all 42,504 rank-five determinant signs of the actual sphere lift (clearing positive coordinate row denominators), then checks every four-subset for a real supporting facet. All 28 designated physical tetrahedra are actual facets. The whole hull has 212 actual facets and 236 actual edges, hence 40 missing edges in total.

The predicted eight interior-interior pairs at the second genuine split are all actual nonedges. Moreover each comes with an independent six-point signed affine circuit: the two target sphere vertices have the same coefficient sign, and the other four opposite. The checker finds supports by exact determinant signs, then independently evaluates the integer affine relation and transports it to the **actual rational sphere coordinates** using the positive stereographic weights. Both the sum of coefficients and all four sphere-coordinate sums vanish exactly; all signs are strict, and each point is exactly on the unit three-sphere. Thus the target segment intersects the convex hull of the other four actual vertices, an explicit geometric nonedge certificate. This is independent of the enumeration of real facets.

The eight supports and sign patterns are in results.json. The analytic proof does not depend on their particular size or coordinates.

Run `python3 check.py`.
