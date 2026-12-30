# Perfect Delaunay cones give an arbitrarily high joint-affine certificate-rank hierarchy (abstract theorem)

Frozen 2026-12-27. No new raw stock or native carrier claimed. This is a certificate-system theorem about arbitrary integer quadratic lattices. It complements the explicit physically proper cubic E7 construction and its sharp rank-six **one-shot affine lower bound**. It is not a lower bound for adaptive chart refinement, full integer-hull operations, branches, SAT, or arbitrary algorithms.

## 1. Setup and precise theorem

For integer d≥1 let V_d denote the finite-dimensional real vector space of quadratic polynomials
`f(y)=yᵀQ_f y + l_fᵀy+c_f`, with symmetric Q_f and y∈R^d. Define the closed convex cone

`C_d = { f∈V_d : f(z)≥0 for every z∈Z^d }.`

Every member has Q_f positive semidefinite: for any v∈Z^d, the univariate polynomial f(tv) is nonnegative for every integer t, hence vᵀQ_f v≥0; scaling and density of rational directions give positivity on R^d.

For 0≤k<d define the finite-conical-sum certificate cone

`C_d^{≤k} = cone{g∈C_d : rank Q_g≤k}.`

In particular this family includes nonnegative constants; for k≥1 it includes PSD residuals written as sums of affine squares. It also includes every valid joint integer-profile lower bound using at most k true integer affine readouts: if φ(y)=Ty+a maps Z^d to an integer affine lattice and h is a quadratic nonnegative on its attainable integer image, then g=h∘φ belongs to C_d and rank Q_g≤rank T≤k. The rank restriction here is on the leading quadratic part, not the number of written polynomial terms. Thus C_d^{≤k} can even be larger than an ordinary low-dimensional profile certificate class.

**Theorem.** If the d-dimensional integer lattice admits a perfect Delaunay polytope, with positive definite defining quadratic f≥0 attaining zero on its vertices and determined up to scale by vanishing at those vertices, then:

1. f∈C_d but f∉C_d^{≤d−1}, even if arbitrary finite nonnegative sums of lower-rank valid quadratic inequalities and PSD squares are allowed.
2. There exists a normalized rational moment functional E:V_d→R, E(1)=1, such that E(g)>0 for every nonzero g∈C_d of leading rank less than d, while E(f)<0. In particular for d≥2 its degree-two moment matrix is PSD, indeed positive definite.
3. The same E invalidates every lower-rank joint-affine certificate for f≥0; allowing one full-rank profile suffices because f itself is valid on Z^d.
4. This gives obstructions of unbounded required joint-profile rank in the abstract lattice setting: perfect Delaunay polytopes are known in infinite sequences of successive dimensions.

The role of (2) is a true separating degree-two pseudo-functional. It is not asserted to be a true probability law on lattice points or on Boolean words.

## 2. Closedness of the entire low-rank certificate cone

An important point is that this is not just failure of a finite decomposition with an arbitrarily small limiting gap. Define the finite set

`S={0}∪{e_i,−e_i : 1≤i≤d}∪{e_i+e_j : 1≤i<j≤d}`

and the linear functional L(g)=Σ_{s∈S}g(s). On C_d, L≥0. If L(g)=0, each sampled value is zero by nonnegativity; then g(0)=0 gives c=0, g(±e_i)=0 gives every diagonal quadratic and linear coefficient zero, and g(e_i+e_j)=0 determines every off-diagonal coefficient zero. Therefore L is strictly positive on C_d\{0}.

The base B={g∈C_d:L(g)=1} is compact and convex. Indeed C_d is closed as an intersection of integer evaluation halfspaces. If B were unbounded, take g_j∈B of coefficient norm tending to infinity. A subsequence of normalized g_j/||g_j|| converges in the finite-dimensional unit sphere to nonzero h∈C_d with L(h)=0, contradiction.

Let B_k={g∈B: rank Q_g≤k}. Rank ≤k is closed (all (k+1)-minors vanish), so B_k is compact. Its convex hull H_k is compact by finite-dimensional Carathéodory: every point is a convex combination of at most dim(V_d)+1 points of B_k, the compact image of a finite simplex times a finite product. Exactly H_k is the L-normalized base of C_d^{≤k}, since all nonzero generators have positive L; coefficients can be rescaled to sum one. Consequently C_d^{≤k} itself is closed, including at zero. To see that explicitly, if t_j h_j converges, h_j∈H_k and t_j≥0, evaluating L shows t_j converges to L(limit); boundedness of H_k and compactness then give a cone member.

## 3. Perfectness implies strict separation

Take a perfect Delaunay f and rescale so L(f)=1. Its leading part Q_f is positive definite, rank d. If f=αg+(1−α)h for 0<α<1 and g,h∈B, every integer zero of f is simultaneously a zero of g,h by nonnegativity. By perfection the linear space of quadratics vanishing on the Delaunay vertex set is the single line spanned by f. The L normalization then gives g=h=f. Thus f is an extreme point of B. (Equivalently this is the positive definite perfect extreme-ray type in Erdahl's structural theorem.)

For completeness, if perfection is defined via uniqueness of the empty circumscribing ellipsoid rather than via the linear polynomial nullspace, the equivalence in this situation follows by a perturbation: if another independent quadratic vanishes on all Delaunay vertices, sufficiently small positive or negative perturbations retain a positive definite leading form and all nonzero lattice values positive. Outside a large radius positive definiteness and the coefficient perturbation bound give positivity uniformly; inside only finitely many integer points not on the original sphere remain, each with strict positive slack. This produces a different empty ellipsoid with the same vertex set, contradiction.

Since f is extreme and f∉B_k for k<d, it cannot be in H_k. If a convex combination of finitely many other B-points equaled f, extremality would force each positive-weight point equal to f. H_k is compact and convex, so strict finite-dimensional separation gives a linear functional T and scalar a such that

`T(f)<a<min_{g∈H_k} T(g).`

Set E_0=T−aL. It is negative on f and strictly positive on H_k. By compactness the latter minimum margin is positive. Hence a sufficiently small rational perturbation of the coefficients of E_0 remains negative on f and positive on H_k. This is an existence assertion for a rational linear functional, using only density and the finite coefficient-space norm; no computational bound on its encoding length or acquisition is claimed. Call it E_1. It is positive on every nonzero g of C_d with leading rank≤k, after dividing by L(g). For k=d−1, d≥1, constants lie in that class, so E_1(1)>0. Normalize E=E_1/E_1(1), which is rational.

For d≥2, every nonzero affine polynomial u gives u²∈C_d of rank≤1 (including constant u). Thus E(u²)>0 for u≠0. In block form

`M_E = [[1, E(y)ᵀ],[E(y), E(yyᵀ)]] ≻ 0.`

This verifies genuine degree-two positive semidefinite pseudo-moments, even strict positivity on every nonzero affine square. For d=1 the k=0 certificate cone only contains valid constants, so the rank-one separation is still valid but this positivity conclusion does not follow from the rank-zero hypothesis.

No finite conical assembly of lower-rank valid inequalities can equal f, because evaluating with E makes every summand nonnegative while E(f)<0. Nor can arbitrary limits of such assemblies certify f, since the cone is closed. One full-rank nonnegative lattice quadratic f itself proves the exact minimum zero.

## 4. Primary source and unbounded dimensions

The geometric input is classical, not a new construction of perfect Delaunay polytopes. Primary source: Robert Erdahl, Andrei Ordine and Konstantin Rybnikov, *Perfect Delaunay Polytopes and Perfect Quadratic Functions on Lattices* (2006), https://arxiv.org/abs/math/0701006 . Its abstract explicitly reports constructed infinite sequences of perfect Delaunay polytopes, one in each successive dimension beginning at an initial dimension. Their earlier *Perfect Delaunay Polytopes and Perfect Inhomogeneous Forms* (2004), https://arxiv.org/abs/math/0408122 , states the same unbounded-dimensional construction result. R. M. Erdahl, *A cone of inhomogeneous second-order polynomials*, Discrete & Computational Geometry 8 (1992), doi:10.1007/BF02293055, https://doi.org/10.1007/BF02293055 , gives the structure theorem for the cone of integer-point-nonnegative quadratics, including perfect Delaunay extreme rays.

Choose each lattice's actual basis to identify it with Z^d. Its positive definite perfect defining form has the above properties. Taking d arbitrarily large proves this abstract hierarchy of necessary joint-affine certificate rank, not a complexity hierarchy.

The explicit E7 one-shot affine lower theorem already proved separately is stronger in a different respect: an actual proper cubic N945 physical realization, common true scalar and all rank≤5 joint-profile affine lower inequalities, an explicit PSD pseudo-support, and an exact rank-six break. This general separation theorem does **not** construct proper cubic carriers at higher dimensions. Nor does it give the native E7 pseudo-object by separation or imply that the new abstract functionals respect physical Boolean diagonal equalities.

## 5. Critical distinction: affine lower bound versus full minimizer-hull refinement

A valid rank-k joint-affine inequality g≥0 can evaluate to zero under a pseudo-point. Imposing g=0 on actual integer targets then permits potentially new lattice constraints: take the integer affine hull of the entire set of integer minimizers of g in its profile. This operation is not equivalent to adding another nonnegative quadratic of rank≤k. The hull can be a proper finite-index sublattice of its real affine hull; a pseudo-functional of degree two, even one satisfying scalar residue inequalities, need not be preserved after replacing the entire true integer chart with that smaller lattice.

Hence neither this separation theorem nor the rank≤5 E7 affine-lower theorem asserts persistence under full minimizer-hull conditioning. In the earlier E7 work only rank≤3 full-hull persistence was established using the obtuse-superbasis representation plus integral decomposition for the resulting graph-tension difference polytope. Rank≤5 scalar decomposition establishes tight affine-square equalities and individual adjacent-reader virtual bits, not arbitrary joint minimizer-hull closure. Separate fixed proper-flat work can distinguish the latter operation. Any multi-round proof must establish the pseudo-functional on the *new* integer lattice or show an actual target-safe improvement, not reuse the old one automatically.

No actual native generalized carrier, no general near-gap transfer, no runtime lower, no SAT lower, and no NP inclusion is asserted.
