# The product-parabola model transfers to every nonumbilic sphere surface; exact local 4/7 construction

## Theorem A (universal local nonumbilic transfer)

Let M be any C² immersed two-dimensional surface in the unit sphere S³⊂R⁴, and let p be a nonumbilic smooth point, meaning the two principal curvatures of M as a surface in S³ at p are distinct. Work on one locally embedded patch at p. Let V be any finite set of distinct planar parameter points (u_i,v_i) whose model stock
F(u_i,v_i)=(u_i,v_i,u_i²,v_i²)
is in affine general position and spans R⁴. Then in every arbitrarily small neighborhood of p on M there is an actual stock of the same size whose full affine oriented matroid, up to the common determinant sign of an invertible affine coordinate change, is the same as that of the model stock. In particular it realizes exactly the same simplicial facet hypergraph, independence number, weak chromatic number, and combinatorial type.

More generally, any specified finite collection of strict simplex facets of a full-dimensional model stock transfers (even if there are unrelated coplanar degeneracies) and the actual stock can be made affine generic within the same patch. This latter statement preserves the marked support conditions, not necessarily every unmarked face of a nonsimplicial stock.

### Proof

Choose an orthonormal pair e_1,e_2 tangent to M at p along principal directions, and a unit normal n to M within the tangent space to S³ at p. The outward radial normal is p itself. The local orthogonal projection onto the tangent plane is a C² coordinate chart by the inverse function theorem. In this chart write
q(s,t)=p+s e_1+t e_2+A(s,t)n+B(s,t)p.
The two normal graph functions vanish with their first derivatives at (0,0). The sphere identity gives
2B+B²+s²+t²+A²=0,
so B(s,t)=−(s²+t²)/2+o(s²+t²). The second-order expansion of A is the second fundamental form of M in S³ in its principal frame, hence
A(s,t)=(k_1 s²+k_2 t²)/2+o(s²+t²),
where k_1≠k_2. This is also immediate by differentiating the normal graph in the tangent chart; the sphere's radial acceleration is orthogonal to n and does not affect the n-component.

The two normal quadratic forms therefore span the independent monomials s²,t² because the 2×2 coefficient matrix with rows (-1/2,-1/2) and (k_1/2,k_2/2) is invertible. For ε>0, translate p to zero, scale the two tangent components by ε^{-1}, scale the two normal components by ε^{-2}, and apply the fixed inverse of that 2×2 matrix on the normal coordinates. This gives an invertible affine map T_ε such that
T_ε(q(εu,εv))→(u,v,u²,v²)
at every fixed (u,v), uniformly over any finite input set. Consequently every affine determinant on five labels tends to the corresponding model determinant. If all model determinants are nonzero, finitely many strict signs survive simultaneously for sufficiently small ε. The determinant of T_ε gives just one global sign alignment. The supporting-hyperplane tests of all tetra facets are therefore identical.

For the marked-facet version, it is enough to retain each selected tetra's affine independence and its strictly separated outsiders; these conditions are open in the transformed stock and thus hold for the actual q(εu_i,εv_i) for sufficiently small ε. We can further perturb within M to obtain affine general position. Indeed the principal curvature distinction persists on a sufficiently small open patch by continuity. No nonempty open subpatch lies in an ambient affine hyperplane: an affine functional vanishing on it would have zero tangent derivatives and then the two independent normal quadratic coefficients force both normal components zero at any of its nonumbilic points. Thus each fixed proper affine hyperplane meets the patch in a relatively closed set of empty interior. Select points successively inside arbitrary sufficiently small open neighborhoods, avoiding the finitely many affine spans of earlier subsets of at most four points (each contained in a proper hyperplane). This yields full affine general position while retaining all strict marked conditions. Distinct unit-sphere points are always actual exposed vertices.

This transfer is one-way. Higher-order degeneracies of far more delicate geometric constructions on a sphere surface may not be captured by this fixed limiting quadratic model. No exclusion of all such surface stocks follows from a negative theorem about the model.

## Theorem B (coherent block implantation on the product-parabola surface itself)

Fix finitely many disjoint ordered nonempty blocks, at least two, with distinct positive rational centers T_b; in block b prescribe strictly ordered rational local parameters u and coherent generic local heights z over the standard projected three-dimensional moment-curve stock (u,u²,u³). There exists a rational stock on the **fixed** product-parabola model F(x,y), with alternating affine order type of the projection (x,x²,y), such that:
* every mixed lower/upper tetra facet (vertices in at least two blocks) is exactly the corresponding cyclic 4-polytope facet on the globally ordered labels;
* the completely within-block tetra facets are exactly the prescribed local coherent lower facets, with no local upper facets.

### Proof (physical one-coordinate osculation)

This is a constrained variant of the prior ordered coherent-block inscribed implantation. Here the physical base curve inside the fixed product-parabola surface is
x=t, y=t³, projected to p(t)=(t,t²,t³), with height h(t)=t⁶.
Take centers and sufficiently small ε so all t=T_b+εu are positive. Then h^{(4)}(t)=360t²>0, and every increasing five-lift determinant on positive t is positive. At each center T let L_T be the affine function of (x,x²,y) restricting on (t,t²,t³) to the cubic Taylor polynomial of t⁶ at T. The coefficient of y in L_T is h'''(T)/6=20T³. The y-derivative of the actual residual y²−L_T(x,x²,y) at (T,T³) is thus 2T³−20T³=−18T³≠0. Set k_T=h^{(4)}(T)/24=15T². Define the actual parameters
x=T+εu,
y=(T+εu)³ + ε⁴(z−k_Tu⁴)/(−18T³).
There are no independent or freely assigned extra coordinates. Every stock point is exactly on F(x,y)=(x,y,x²,y²). Taylor's formula and the displayed nonzero derivative give
(y²−L_T(x,x²,y))/ε⁴→z
on each prescribed label. The projected p_i=(x,x²,y) differs by O(ε⁴) solely in its third component from the old moment-curve point; the true lifted height y² likewise changes by O(ε⁴).

All details of the mixed and local sign convergence can be made directly as follows. In a block, let the osculating basis be the three column vectors p'(T),p''(T)/2,p'''(T)/6, and divide their respective coordinates by ε,ε²,ε³. The normalized projection tends to (u,u²,u³). For any four local labels, interpolate the scaled residual above as an affine function in these scaled coordinates. Its coefficients are bounded and converge to those of the prescribed local z-interpolant, because its four-point Vandermonde matrix is invertible. After reversing normalization, the actual interpolating height plane differs from L_T by O(ε) on the bounded whole stock (the powers are ε⁴, ε³,ε²,ε). Every other-center point has a positive limiting residual h(T')−L_T(p(T')) by the strictly positive fourth Taylor derivative on the positive interval between T and T'. Within the same block all residual signs match the prescribed strict local lift signs after division by ε⁴. Thus exactly the local lower tetrahedra are full lower facets, and none are upper.

For a mixed five-label lifted determinant, the multiplicity s of any one block is at most four. Apply the inverse positive-determinant s×s Vandermonde in the local u row labels, and divide its output row k by ε^k for k=0,...,s−1. Each row tends to the corresponding Taylor derivative coefficient of (1,t,t²,t³,t⁶) at that block center, because the O(ε⁴) actual perturbation vanishes after these divisions. The limiting confluent determinant is nonzero: a nontrivial combination of 1,t,t²,t³,t⁶ vanishing with total multiplicity five at positive centers would by repeated Rolle have a zero fourth derivative on their positive convex hull, unless the coefficient of t⁶ is zero, in which case polynomial degree≤3 gives contradiction directly. Its sign is positive, since the unperturbed determinants were positive and the limit is nonzero. Apply the same argument to any projected four-label determinant with functions (1,t,t²,t³), allowing all four labels from one block, to get the alternating sign. All local five-lift determinants are nonzero by the local strict genericity and interpolating residual test already proved. Therefore all mixed facet side tests match the cyclic original, and all true lifted points are in full affine general position (assuming total count≥5). All finite limits hold simultaneously at one sufficiently small positive rational ε; rational parameters give a rational stock. Every projected planar parameter point (x,y) is exposed individually in F by the support function (u−x)²+(v−y)²≥0, so all labels are indeed vertices.

## Theorem C (exact independence 3k+2 on a single fixed diagonal surface and all nonumbilic S³ patches)

For every k≥2 use k blocks of seven labels, u=0,...,6 and z=(0,1,0,3,0,7,0) in the preceding theorem. Exact four-point interpolation gives the local coherent lower tetrahedra (zero-based labels)
0126, 0234, 0246, 0456, 2346.
In particular the odd one-based four-set (zero-based 0246) is a facet. The entire local lower list is the Novik–Zheng L7 ball; see their arXiv:2407.19693v2, Theorem 5.5, which uses this retriangulation for PL 3-spheres. In this fixed physical model the globally implanted hull now has
N=7k, alpha=3k+2, and transversal ratio (4k−2)/(7k) →4/7.

Proof of the upper bound: if an independent set contains one adjacent selected pair inside each of two distinct blocks, those four vertices are a mixed cyclic lower facet. Thus at most one block can have consecutive selected labels (a bad block). A good seven-label path has at most four selected vertices without adjacency, and attaining four uniquely selects 0246, which is forbidden. Hence each good block contributes at most three. A bad block contributes at most five, because the listed five local tetrahedra have empty total intersection: every six-label subset contains some local facet. This yields alpha≤3(k−1)+5=3k+2. For the lower bound choose labels {0,1,2,3,5} in the first block and {0,2,4} in every other block. The first group is locally independent by the listed facets, and the others have only three vertices. No global adjacency crosses a block boundary because label 6 is always omitted. All selected adjacent pairs are inside the first block, so no mixed cyclic lower facet (union of two disjoint adjacent pairs) is contained. Every mixed cyclic upper facet includes both full-order end labels, and the final label is omitted. Hence this set is independent, proving equality.

Applying Theorem A gives exactly the same facet hypergraph, and the same alpha value, on every arbitrarily small neighborhood of every nonumbilic point of every C² surface in S³ (including the Clifford torus). This does not by itself establish alpha=o(N); the fixed ratio is merely a first actual positive construction on this extremely restrictive common quadratic surface model. It lies within the alternating-projection regime whose general alpha≥N/(8 ceil(log₂ N)) bound excludes a polynomial improvement there.

## Exact controls

The standalone checker constructs the diagonal block stocks by rational arithmetic using centers T_b=2b+1 (zero-based b). It verifies their projected determinants, full lifted determinant catalog, each mixed/local facet identity, and exact alpha by exhaustive branch-and-bound. Separately it maps each actual (x,y) input to rational circle parametrizations of the Clifford torus of radii 1/sqrt(2), taking circle parameters x/B,y/B and rational circle map
c(t)=((1−t²−2t),(1−t²+2t))/(2(1+t²)).
Each c has norm²=1/2, making (c(x/B),c(y/B)) exactly unit sphere, and each coordinate rational. It verifies all sphere homogeneous norm identities and all five-point determinant signs up to one common sign against the entire diagonal model. This gives a direct exact realization of the transfer, not just a numeric Taylor limit.

Banks N=14,21,28 use ε=1/10000,1/1000000,1/1000000 respectively and B=1000000,10000000000,10000000000. Independent numbers 8,11,14 exactly, lower facets 56,156,305 and upper facets 11,18,25. All controls compare the entire facet predicate and every torus determinant. Run node check.js, compare control.json.

## Direction boundary

The major open threshold is whether ANY fixed tame two-dimensional sphere surface can support alpha=o(N) in dimension four. The fixed diagonal quadratic model is a natural sufficient candidate because of the universal pointwise local transfer. The above proof establishes a constant ratio improvement inside this model; it does not provide the desired unbounded-density amplification.
