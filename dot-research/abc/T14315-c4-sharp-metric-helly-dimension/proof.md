# Exact Helly dimension of simultaneous strict empty-ellipsoid pair requests

## 1. Theorem and scope

Let d >= 2. Let P be a finite stock of distinct sites in R^d. A **request** is an unordered pair e={p,q} of distinct sites. A positive definite symmetric matrix Q serves the request when there is an affine function x ↦ a·x+b such that

    f_e(x)=x^T Q x+a·x+b,
    f_e(p)=f_e(q)=0,
    f_e(w)>0 for every w in P\{p,q}.

Completing the square shows this is a true empty ellipsoid through precisely the two sites. Its radius is strictly positive, because Q is positive definite and the two zeros are distinct. Different requests may choose different centers and radii, but the matrix Q must be shared. Scaling Q by a strictly positive scalar does not change service.

**Theorem (sharp metric Helly number).** The least universal Helly number for common SPD service of these pair requests is

    h = d(d+1)/2.

That is, if every subfamily of at most h requests can be served by one SPD matrix, all requests can be served by one SPD matrix. Conversely, for every d >= 2 there is one finite stock with h requested, pairwise disjoint edges, such that each proper subset is simultaneously served by one SPD matrix, whereas all h cannot be simultaneously served. The counterexample survives all sufficiently small perturbations of the sites, hence may be chosen in affine general position (and avoiding any prescribed finite collection of proper algebraic degeneracies). The h lower bound remains sharp even if every permitted metric must have condition number at most any fixed K>1.

This is a theorem about actual ordinary pair traces on one stock. In particular the lower construction is not an artificial collection of feasible halfspaces in abstract matrix space. It does not assert that the union of feasible metric layers is a planar drawing in higher dimension, nor any complexity class statement.

## 2. Upper bound (finite convex Helly)

Normalize tr Q=1, with Q SPD. The space of symmetric matrices has dimension h, so the trace-one affine space has dimension h-1. For each request e, consider the set of (Q,a,b) given by the two endpoint equations, the strict outsider inequalities, tr Q=1, Q SPD. All constraints are affine or convex; this set is convex. Its projection to Q is convex as well. A subfamily has a common metric iff its projected sets intersect.

The standard finite Helly theorem in R^(h-1) applies to arbitrary convex sets, including strict/open or relatively open sets, and gives the upper bound h. No closure of the SPD cone or of the outsider inequalities is used. If desired, restrict Q further to a convex metric family. In particular {Q SPD, tr Q=1, lambda_max(Q)<=K lambda_min(Q)} is convex: lambda_max is convex and -lambda_min convex.

## 3. A concrete positive circuit of rank-one directions

Write e_1,...,e_d for the standard coordinate vectors. Let v_i, i=1,...,h, be all e_j and e_j+e_k (j<k). The h rank-one matrices v_i v_i^T are a basis of the vector space Sym_d: in a linear relation, inspect each off-diagonal entry j,k first (the sole corresponding vector is e_j+e_k), then each diagonal.

Let S=sum_i v_i v_i^T, which is SPD since the e_j are included. Whiten by u_i=S^(-1/2)v_i. Then

    sum_i u_i u_i^T=I.

All u_i are nonzero. Define a_i=u_i/||u_i|| and lambda_i=||u_i||^2/d. Consequently lambda_i>0, sum lambda_i=1, sum lambda_i a_i a_i^T=I/d. Congruence by the invertible S^(-1/2) followed by positive scaling preserves the rank-one basis property. Set

    N_i = (I-d a_i a_i^T)/(d-1).

Each N_i is trace-free. The h vectors N_i span the trace-free subspace of Sym_d, dimension h-1. Indeed, they are images of the above basis under the linear map X ↦ [(tr X)I-dX]/(d-1), whose kernel is exactly scalar matrices. The unique linear dependence of the N_i, up to scalar, is

    sum_i lambda_i N_i=0,

and its coefficients are all strictly positive. Hence any h-1 of the N_i are a basis of the trace-free subspace.

For omitted index i, the h-1 linear conditions

    <N_j,Z_i>=1  (j != i),   tr Z_i=0,

have a unique solution, where <X,Y>=tr(XY) is the usual matrix inner product. Choose t_i>0 sufficiently small that

    Q_i = I/d+t_i Z_i

is positive definite. These matrices have trace 1. They may be chosen arbitrarily close to I/d, hence within any fixed condition number K>1. For j != i, <N_j,Q_i>=t_i.

## 4. Turning each abstract halfspace into one physical pair gadget

Choose r>1, close enough to 1 that for every i and j != i,

    <N_j,Q_i> - (r^2-1) a_j^T Q_i a_j > 0.                (1)

This is possible with one common r by the finite strict positive collection just constructed.

Gadget j has pair endpoints -r a_j and r a_j; its d local outsiders b_{j,1},...,b_{j,d} are the vertices of a regular unit simplex in a_j^perp, centered at zero. The simplex has mean zero and second moment

    B_j = (I-a_j a_j^T)/(d-1).

For completeness, start with the d standard unit vectors in R^d, subtract their mean (1/d,...,1/d), then rescale by sqrt(d/(d-1)). These points lie on the unit sphere of the zero-sum hyperplane, and their second moment is the corresponding orthogonal projector divided by d-1. Apply any orthogonal isomorphism to a_j^perp. The d+2 gadget sites form an affine circuit, with unique Radon equality

    (1/2)(-r a_j)+(1/2)(r a_j) = (1/d) sum_l b_{j,l}=0. (2)

Every d+1 sites are affinely independent. If a pair endpoint is removed, the d simplex vertices affinely span the hyperplane, and the remaining endpoint lies outside. If a simplex vertex is removed, the other d-1 vertices span a facet hyperplane not containing zero; adjoining the two pair endpoints adds both independent directions.

For a quadratic f of any shape Q with the endpoint values zero and the local outsiders strictly positive, average the d outsider values and subtract the average pair values. By (2) affine terms cancel, giving the necessary inequality

    <D_j,Q> > 0,
    D_j = B_j-r^2 a_j a_j^T
        = N_j-(r^2-1)a_j a_j^T.                           (3)

There is also exact sufficiency on this isolated gadget. Take constant term b=-r^2 a_j^T Q a_j, and a linear term orthogonal to a_j. Then both endpoint values are zero. On the d simplex vertices the desired linear values

    <D_j,Q> - b_{j,l}^T Q b_{j,l} - b

sum to zero, since the average quadratic value is <B_j,Q>. The space of evaluations of linear functions on the simplex hyperplane is the entire (d-1)-dimensional zero-sum subspace, since the vertices span the hyperplane and sum to zero. Hence choose precisely these values. Each outsider value is now <D_j,Q>. When (3) holds, this is strictly positive.

By (1), metric Q_i serves every gadget j != i (with its own affine correction). However any SPD matrix serving all h necessary inequalities would give

    0 < sum_j lambda_j <D_j,Q>
      = -(r^2-1) <I/d,Q> < 0,

a contradiction. More strongly the aggregate necessary matrix is

    sum_j lambda_j D_j = -((r^2-1)/d) I,                 (4)

strictly negative definite. Thus this obstruction is not confined to Q away from the SPD boundary.

## 5. One stock and general position

Translate gadget j by a vector c_j=L j e_1, for large L. A quadratic support of a local gadget Q_i, j != i, becomes f(x-c_j); translation preserves its quadratic part. For a site in any other translated gadget, ||x-c_j|| tends uniformly to infinity as L→infinity. Each of the finitely many quadratics has SPD leading part, and hence tends uniformly to +infinity outside a sufficiently large ball. One finite L therefore makes every other gadget site a strict outsider for all these supports. Take their union P, of h(d+2) distinct sites. All h marked pair edges are spatially disjoint. Every proper subset of requests is then served by one of the Q_i; each witness is a genuine ellipsoid avoiding all other sites of the same global stock.

Conversely the local necessary inequalities survive translation exactly, because both sides of each Radon equality have total weight one and equal barycenter. Expanding second moments shows translated difference D_j unchanged. Thus (4) still prohibits a common metric.

The conclusion is open with respect to perturbation of this fixed stock. Each local gadget remains a nondegenerate affine circuit with the same Radon side partition. Its unique normalized weights are continuous functions of the sites (solve an invertible affine linear system), and stay positive within the two sides. The corresponding D_j, now defined by these weights and actual second moments, is continuous. Keep the fixed positive lambda_j of (4). Their aggregate matrix stays strictly negative definite. For the finitely many Q_i and all j != i, keep the old quadratic support and correct its affine part continuously so the perturbed endpoints remain zeros: the map from affine functions to the values at two distinct endpoints has rank two, and has a continuous local right inverse (for example use the coordinate along their nonzero difference and a constant). All previously strict outsider inequalities stay strict by finite positive margins. So sufficiently small perturbation simultaneously preserves the lower obstruction and all proper-subfamily witnesses. Affine general position, or any finite collection of proper polynomial nonvanishing requirements, is dense in the finite stock coordinate space. Thus the examples may be taken in true general position, not only in a degenerate limit.

## 6. Consequence: palette coloring is a bounded-rank conflict hypergraph

On a given stock form a hypergraph with the requested pairs as its vertices. Declare a subset of size <=h a hyperedge if no common SPD serves it. The minimum number of shared metric layers covering all requested pairs equals the ordinary chromatic number of this conflict hypergraph (no hyperedge monochromatic). A metric covering family gives a coloring by assigning each request to any serving metric. Conversely by Helly every color class without an infeasible subset of size <=h admits one common SPD. This is an exact reformulation, not a complexity bound for computing the chromatic number. The sharp construction shows the rank h in this formulation cannot universally be reduced, even restricting the input to disjoint requested edges, all individually and pairwise feasible when h>=3.

## 7. More general sharpness: any convex metric family

The following dimension statement follows by the same physical mechanism and does not require full metric freedom.

Let K be a nonempty convex family of trace-one SPD matrices, of affine dimension D. Its sharp universal Helly number for the same requests is D+1, with a perturbation-stable lower stock.

The upper bound is finite Helly in aff(K). For the lower bound first transform coordinates so a relative interior metric Q_0 becomes I/d. Precisely, apply invertible congruence Q ↦ Q_0^(-1/2) Q Q_0^(-1/2), then renormalize trace. Such a congruence corresponds to an invertible linear change of coordinates of all sites. Trace renormalization of the positive cone is an invertible projective change of cross section; it sends convex sets to convex sets because the convex coefficients after renormalization are positive reweightings by the traces. It preserves affine dimension and relative interior (the inverse is the reverse congruence and renormalization). The transformed metric family contains a relative neighborhood of I/d in I/d+W, where W is a D-dimensional linear subspace of trace-free matrices.

For a unit vector a put N(a)=(I-daa^T)/(d-1); let n(a) be its orthogonal projection to W. For each nonzero Z in W, <Z,n(a)>=-d a^T Z a/(d-1) has both signs as a varies on the unit sphere: Z is real symmetric trace-free and nonzero. The projected vectors span W and zero is interior to their convex hull. This follows, for example, by the separating-hyperplane theorem for the compact convex hull; any supporting hyperplane through 0 would contradict the two signs. The average over the sphere is 0 as well.

For D>=1 choose a finite selection of these vectors having zero in the interior of their convex hull. Such a selection exists by taking finite convex combinations representing sufficiently small positive and negative multiples of the coordinate basis of W. Perturb their sphere directions by arbitrarily small amounts so every D of the projected vectors are linearly independent; the interior property persists. To justify the generic choice, the determinant of D projected vectors is a real analytic function on the product of D unit spheres. It is nonzero somewhere by the spanning property, hence has no open zero set on the connected product (d>=2). For the finite list of D-subsets, the intersection of these dense open nonvanishing sets is dense. Every smaller subset is then independent as well, since there are at least D+1 vectors. By Caratheodory's theorem, zero is in the convex hull of at most D+1 vectors. Independence of any <=D forces exactly D+1, all coefficients strictly positive. Denote their original unit axes a_i, vectors N_i, projections n_i and weights lambda_i. Their projections have precisely this one dependence, and every D of them are independent.

For each omitted index i solve <n_j,Z_i>=1 (j!=i) with Z_i in W, and take Q_i=I/d+t_i Z_i in the actual transformed family, t_i small enough to lie in its relative neighborhood. The rest of the gadget, sufficiency, translation proof is the same as Sections 4 and 5. For every Q in the entire affine space I/d+W,

    sum_i lambda_i <N_i,Q>=0,
    sum_i lambda_i a_i^T Q a_i=1/d.

The first holds because the N_i are trace-free and their weighted sum has zero projection to W; the second follows from the formula for N_i and trace(Q)=1. Consequently the sum of the physical necessary forms is exactly -(r^2-1)/d, uniformly over all trace-one SPD Q in that affine space. After perturbation of the sites, the change in this sum is uniformly bounded by the operator norm of the change of its aggregate matrix: |tr(EQ)|<=||E||_op tr Q=||E||_op. The strict negative margin therefore persists, even if the metric family approaches singularity. This supplies robustness without requiring the aggregate matrix itself to be negative definite outside the restricted affine space. The fixed proper-subfamily witnesses also persist as before.

For D=0 one metric is fixed; a single gadget with any axis and r>1 is already infeasible at I/d, and the empty proper subfamily is trivially feasible. This covers the remaining dimension. Transforming back preserves all actual ellipsoid inequalities and the open perturbation property.

Thus **the projective affine dimension of the allowed convex metric family, plus one, is the exact physical request Helly number**, including near-isotropic and lower-dimensional metric families. The theorem only invokes finite Helly and Caratheodory, elementary finite-dimensional convexity, and real symmetric linear algebra.

## 8. Exact controls

The attached standard-library checker verifies four actual rational stocks, d=2,3,4,5. The integer coordinates/(10^12) include independent tiny rational perturbations and the large separating translations. Each original local gadget has a unique exact rational circuit with the prescribed signs. Each trace-one witness Q is an exact rational SPD matrix, verified by positive Schur pivots. Each proper subfamily's support is recomputed from the circuit mean gap and affine linear equations, not accepted from numerical generation. Every single outsider in the entire stock is checked strictly positive, and every pair endpoint exactly zero. The weighted actual negative circuit matrix is checked by positive Schur pivots of its negative. The d=2,3 controls also check all global affine general-position minors. The higher d controls check local affine circuits and actual supports; global general position in all d is already shown by the open perturbation argument rather than by an exhaustive determinant census on these particular banks. The exact matrices and coordinates are frozen in stock-02.json through stock-05.json. Run `python3 check.py`.

No numerical optimizer, heuristic, or eigenvalue tolerance occurs in the checker. Values displayed as positive decimals are only summaries after exact rational tests. The proof, including the dimension extension, is independent of those finite examples. The elementary convex upper is standard Helly; the physical sharpness construction is the contribution established here. A literature scan for "common metric Delaunay Helly" did not locate the same statement, but no claim of literature priority is made.
