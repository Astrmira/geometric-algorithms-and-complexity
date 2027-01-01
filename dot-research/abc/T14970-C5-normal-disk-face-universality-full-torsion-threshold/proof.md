# Normal-disk face-space realization of every Euclidean smooth manifold, and the exact torsion threshold in all degrees and ranks

## Main theorems

**Actual smooth-manifold face-space realization.** Let X be any nonempty compact smooth embedded submanifold without boundary of R^m, of dimension q with 1≤q<m. Then there is a full-dimensional compact convex body K⊂R^{m+1}, with all dimensional Hausdorff face spaces compact, whose space F_{m−q}(K) is homeomorphic to X. Its only positive-dimensional proper faces are one top facet (a round m-dimensional ball) and a family of actual disjoint affine disks, each of dimension k=m−q, whose horizontal projections are exactly the fixed-radius normal disks over X. In particular the topology is that of the whole designated face space, not only a component or a homotopy approximation. Both exposed and nonexposed faces are accounted for.

**Complete sharp torsion threshold.** For every integer j≥1 and every face rank k≥0, among full-dimensional compact convex bodies with all dimensional Hausdorff face spaces compact, let d_min(j,k) be the least affine ambient dimension for which H_j(F_k;Z) has nonzero torsion. Then
   d_min(j,k)=max(j+4,j+k+2)                               (T)
for ALL j,k. This proves the earlier independently recorded two-barrier torsion conjecture. At the dimension-equality layer d=j+k+2, the earlier top-face cohomology theorem additionally implies that the torsion is necessarily elementary abelian 2; the constructions at this dimension genuinely attain nonzero such torsion. The claim is existence of some torsion, not an arbitrary desired torsion group at the minimal dimension.

Dependencies: the previously established lower and partial upper bounds in T14895 top face cohomology and torsion rank theorem, specifically the compact-face-space top cohomology formula and Alexander duality, and the k=0 sharp realization in T14850 compact convex face-space topology universality §5. The new geometric realization theorem below provides the missing sharp upper for k=1,2 in all degrees, and products with simplices then give every higher rank. We do not assert priority or external peer review.

## 1. Uniform normal disks and exact nearest points

For the compact smooth embedded manifold X⊂R^m there exists a uniform positive radius ρ such that
   (u,v) ↦ u+v,   u∈X, v∈N_u X, ||v||<ρ
is an injective smooth normal-tube parameterization. This is the usual tubular neighborhood theorem, and the positive uniform radius can also be seen directly: its derivative at every zero normal vector is invertible, because the tangent and normal spaces are complementary. By smoothness and compactness this remains a local diffeomorphism on a sufficiently small normal tube. If it were noninjective on arbitrarily small tubes, there would be pairs (u_n,v_n)≠(u'_n,v'_n) with both norms tending to zero and u_n+v_n=u'_n+v'_n. Compactness gives a subsequential common limit u=u' in X, because ||u_n−u'_n|| tends to zero. In a normal-bundle chart near (u,0), the inverse function theorem gives injectivity, contradicting these two pairs for all large n. Thus choose a single ρ>0.

Fix 0<r<ρ. Any point at distance≤r from X has a nearest point by compactness, and each minimizing displacement is orthogonal to the manifold tangent space by first variation along smooth curves in X. It therefore lies in the normal tube just described, with displacement length≤r. Injectivity makes the nearest label unique. Conversely if x=u+v with v∈N_u X and ||v||≤r, it must have u as its unique nearest point: any nearest point furnishes another normal-tube representation with displacement length ≤||v||≤r, so injectivity gives the same representation. This holds at equality ||v||=r as well because r<ρ. For each u∈X the compact normal disk
   D_u={u+v:v∈N_u X, ||v||≤r}
has dimension k=m−q≥1, and distinct D_u are completely disjoint, including boundaries. Their union equals the full closed distance tube {dist(x,X)≤r}; their relative interiors correspond exactly to dist(x,X)<r. In particular no equality ambiguity on the normal-disk rims enters the argument.

## 2. Convex distance-envelope function and the actual body

Define on R^m the affine functions and their convex envelope
   ℓ_u(x)=u·x−||u||²/2,
   f(x)=max_{u∈X} ℓ_u(x) = ||x||²/2 − dist(x,X)²/2.
The second equality follows by minimizing ||x−u||² and the first maximum is attained by compactness. As a maximum of affine functions indexed by a compact set, f is a finite continuous convex function (it is globally Lipschitz since the slopes u are bounded). Define the strictly convex coercive quadratic function
   g(x)=||x||²/2−r²/2
and the continuous convex function
   F(x)=max(f(x),g(x)).
The comparisons are exact: F=f on the closed tube dist(x,X)≤r (f>g in its open tube), while F=g on its exterior (strictly so at dist>r). At a tube point the active affine maximizer in f is the unique nearest u.

Choose R>0 so large that
   R² > max_{dist(x,X)≤r} ||x||² + r².
This is possible since the closed tube about a compact X is compact. Put
   C=(R²−r²)/2,
   K={(x,z)∈R^m×R : F(x)≤z≤C}.
Every tube point has F(x)=f(x)≤||x||²/2<C by the strict choice of R. Outside the tube F=g, and g(x)≤C is exactly ||x||≤R. Together these facts imply the exact identity {x:F(x)≤C}=B_R^m, with equality F=C precisely on its spherical boundary: the tube lies strictly inside and otherwise the quadratic is strict inside. Hence K is a compact convex body, as the epigraph of convex F truncated by an upper halfspace. It is bounded since its horizontal projection is B_R and F is bounded below there; closed by continuity; it has nonempty interior because any tube point x (or any x inside B_R) has F(x)<C and its intermediate heights admit an open neighborhood inside K. Its boundary consists of the lower graph z=F(x) over B_R and the top facet
   T={(x,C):||x||≤R},
which meet exactly at the spherical rim ||x||=R. Indeed every point with ||x||<R and F(x)<z<C is interior by continuity, and all lower/top points have supporting hyperplanes as established below or are constrained at the corresponding height.

## 3. Exact normal disks as exposed affine faces

For each u∈X consider the affine supporting inequality z≥ℓ_u(x), valid throughout K because z≥F≥f≥ℓ_u. Its equality set is exactly
   A_u={(x,ℓ_u(x)):x∈D_u}.                              (1)
To show equality, if z=ℓ_u(x) for (x,z)∈K, necessarily F(x)=f(x)=ℓ_u(x) and f(x)≥g(x), implying dist(x,X)≤r. Maximization of ℓ means u is a nearest point of X. By §1 x belongs to D_u. Conversely any x∈D_u has unique nearest u and dist≤r, so F=f=ℓ_u, and its height is below C by §2. Thus (1) is exactly the exposed face, not a selected subset of a larger trace. It is an affine image of a closed round k-dimensional disk by the affine embedding of the horizontal normal plane into the lower graph; it is strictly convex in its affine span (every nontrivial segment between distinct boundary points has its interior in the relative interior). At k=1 this is simply a nontrivial closed segment. All A_u have dimension exactly k. Distinct such faces have disjoint horizontal projections by unique nearest labels including rims, hence are disjoint as closed faces.

Their relative interiors project onto the open normal disks, and the union of those relative interiors is exactly the part of the lower graph over {dist(x,X)<r}. This union is a relatively open subset of the full boundary of K since the tube is interior to B_R, all its graph heights are strictly below C, and graph projection is a homeomorphism over its domain.

## 4. Every other proper face and compactness of every rank

First classify proper exposed faces of K by the normal of a maximizing affine linear form a·x+bz:
- If b>0, every maximizer must have z=C since increasing z within its vertical fiber strictly improves the form. The exposed face is the whole top ball T when a=0, or a single point on its spherical rim when a≠0 (a nonzero linear form has unique maximizer on the horizontal round ball).
- If b=0 and the normal is nonzero, then a≠0; its unique maximizing horizontal coordinate on B_R lies on the sphere, where F=C. Thus the exposed face is again a single rim point.
- If b<0, every maximizer has z=F(x), so the exposed face lies on the lower graph. Its projected set is convex and F is affine on that set, since a·x+bF(x) equals the fixed maximal score there.

In the last case, suppose the exposed face has positive dimension. Take a relative interior point x_0 of its convex projected set, of the same positive dimension by the affine graph relationship. It cannot have dist(x_0,X)>r, because on a neighborhood then F=g, a strictly convex quadratic which cannot be affine along a nontrivial relative line segment with x_0 in its interior. Therefore dist≤r there. The affine function ℓ_u corresponding to its unique nearest label u satisfies F(x_0)=ℓ_u(x_0). On the entire projected exposed face the function F−ℓ_u is an affine nonnegative function. Its zero at the relative interior point forces it to vanish identically on that face: for any other point extend a short segment through the relative interior point in the opposite direction and apply affine linearity. Thus the exposed face is contained within A_u of (1). As it is a face of K contained in the face A_u, it is a face of A_u. A strictly convex disk of dimension≥1 has no positive-dimensional proper faces, so the exposed face equals A_u.

Every nonempty proper (even nonexposed) face E of K is contained in a proper exposed face: choose y∈relint E and any nonzero supporting normal at that boundary point; its proper exposed face contains y, and the minimal-face uniqueness argument gives E⊂ the exposed face. The only proper exposed faces just classified are singleton points, the strictly convex top facet, and the strictly convex affine disks. Each such disk/facet has only singleton nonempty proper subfaces. It follows that the only proper positive-dimensional faces in the entire body are exactly T and the A_u's. This includes all possible faces at the tube junction and upper rim; there is no hidden positive-dimensional vertical side face.

Because q≥1, k=m−q<m. The top facet therefore belongs to a distinct rank and F_k consists precisely of the disks A_u. The map u↦A_u is continuous in the Hausdorff metric: in local continuous orthonormal normal frames, D_u is the image of the same compact closed r-ball by the varying affine map with center u; the additional lifting x↦(x,ℓ_u(x)) depends continuously on u and x. This yields uniform image convergence locally, and hence global continuity. It is injective by unique nearest labels. Since X is compact the map is a homeomorphism onto the entire F_k. F_m={T}, every other proper positive-dimensional face space is empty. The full body is the single face of dimension m+1.

Finally F_0 is also compact. A boundary point fails to be extreme if and only if its minimal face has positive dimension, equivalently it belongs to the relative interior of a positive-dimensional proper face. By the classification just proved these points are exactly the union of the relative interiors of all A_u and that of T. The former union is open in the boundary as shown in §3; the latter is also relatively open there because its x coordinates satisfy ||x||<R and F(x)<C, so a neighborhood near that top height meets no lower graph. Their union is open in the compact boundary, so the extreme-point complement is closed compact, and agrees with the Hausdorff point-face space. Thus all dimensional face spaces of this body are compact. This proves the entire realization theorem. (For a zero-dimensional compact manifold X the same construction works, with T an additional isolated rank-m face; the displayed main statement only needs q≥1.)

## 5. Explicit smooth RP² in R4 and its tube boundary

We give a self-contained embedding rather than depend on a minimal-dimension assertion from the literature. Write a unit vector in R³ as (x,y,z) and define
   Φ([x:y:z])=(xy,xz,y²−z²,2yz) in R⁴
on projective lines represented by unit vectors. All coordinates are even under simultaneous sign reversal, so this is well-defined and smooth on RP². Write w=y+iz. Its last two coordinates are w², and its first two are xw. If w≠0, w² determines w up to simultaneous sign, and xw determines the corresponding x with that sign. If w=0, the only unit choices are (±1,0,0) representing one line. Hence the map is injective. It is an immersion: at w≠0, a tangent derivative in its kernel has d(w²)=2w dw=0, hence dw=0, and then d(xw)=w dx=0 gives dx=0. At w=0, x=±1 and dx=0 for tangent vectors to the sphere, while d(xw)=x dw determines the tangent vector. Descent by the locally smooth antipodal covering preserves immersion, so compactness gives a smooth embedding. Thus obtain an actual compact smooth X_2=RP² in R⁴.

For rank one we need a compact smooth hypersurface X_1⊂R⁴ with H_1 torsion. Let N be a small closed normal tubular neighborhood of X_2 within the injective normal tube, a compact smooth four-manifold with boundary X_1=∂N (the normal circle bundle). N lies in R⁴, hence is orientable, and it deformation retracts onto X_2 by normal scaling. The boundary is connected because the base RP² and the normal circle fibers are path connected (local bundle trivializations give path lifting and paths within fibers). Its H_1 has nonzero finite torsion by the following integral exact calculation. The RP² cellular chain complex gives H_2(N)=0, H_1(N)=Z/2, H^2(N;Z)=Z/2 and H^3(N;Z)=0. Integral Poincaré–Lefschetz duality for the compact orientable 4-manifold gives
   H_2(N,X_1;Z)≅H^2(N;Z)=Z/2,
   H_1(N,X_1;Z)≅H^3(N;Z)=0.
The homology exact sequence of the pair therefore yields
   0 → Z/2 → H_1(X_1;Z) → Z/2 → 0.
In particular H_1(X_1) is an order-four torsion group. The proof does not require resolving its extension class (it is enough to establish nonzero torsion).

## 6. Shift degree without losing codimension: spinning the embedded manifold
For any compact smooth embedded Y⊂R⁴, translate it so its fourth coordinate t is strictly positive on the whole Y (compactness). Write its points as (a,t) with a∈R³. For j≥2 and v∈S^{j−1}⊂R^j the map
   ((a,t),v) ↦ (a,t v) ∈R^{j+3}
is a smooth embedding of Y×S^{j−1}: recover a, t=||tv||>0 and v=(tv)/t to prove injection. Its differential is injective because vanishing derivative gives da=0 and d(tv)=v dt+t dv=0; taking the scalar product with v gives dt=0 and then dv=0, while the original embedding of Y has injective differential. Compactness again gives an embedding. The increase in ambient dimension is j−1, exactly the increase in intrinsic dimension. There is no extra ambient coordinate cost as in an ordinary Cartesian product embedding.

For Y=X_2=RP², the spun manifold has dimension j+1 and codimension two in R^{j+3}. By the integral Künneth formula (sphere homology is free), its H_j contains the summand
   H_1(RP²;Z) ⊗ H_{j−1}(S^{j−1};Z) ≅ Z/2.
For Y=X_1, the spun manifold has dimension j+2 and codimension one in R^{j+3}, and its H_j similarly contains the nonzero finite torsion group H_1(X_1;Z) tensor the sphere top class. For j=1 no spinning is needed: use X_2 or X_1 directly in R⁴ and their existing H_1 torsion. Equivalently a product with S⁰ would give two separate copies, but the single original connected manifold suffices. This addresses that boundary case separately.

## 7. Proof of the complete sharp threshold
The earlier top-face-cohomology/Alexander-duality theorem gives for all j≥1,k≥0 the necessary lower d≥max(j+4,j+k+2) whenever H_j(F_k;Z) has torsion. Its proof uses the actual sphere boundary and face-direction bundle, not any manifold hypothesis. We now exhibit bodies attaining that lower in every case.

- k=0: the earlier compact-face universality theorem §5 gives dimension j+4 by real embedded RP² suspension homotopy types and finite spherical cap carving. This prior lower/upper is independent.
- k=1: for j≥2 take the codimension-one spun X_1 manifold in R^{j+3} from §6; for j=1 take X_1 itself. Apply the actual normal-disk theorem §§1–4 with m=j+3 and q=j+2, giving F_1 homeomorphic to that manifold, with nonzero H_j torsion. Its convex body's ambient dimension is m+1=j+4, the required lower.
- k=2: similarly use the codimension-two spun X_2=RP² manifold of dimension j+1 in R^{j+3}, or the original RP² for j=1. The normal-disk body gives F_2 homeomorphic to it and ambient j+4=j+2+2. This exactly meets both barriers.
- k≥3: use the preceding k=2 body for this same j and form its Cartesian product with a (k−2)-dimensional simplex. Every face of a product is a product of faces: for an arbitrary face, take a relative interior point, use the coordinate minimal faces and their product, and apply unique minimal-face relative interiors. For each fixed rank the face space is a finite disjoint union of continuous injective images of products of compact factor face spaces over all dimension splits, hence compact, and each split is clopen in that finite union. In particular F_k has a clopen summand F_2 of the original body crossed with the full simplex, preserving all its torsion in H_j. The ambient dimension is (j+4)+(k−2)=j+k+2, again precisely the lower.

This proves (T) for every pair, with actual compact convex bodies and Hausdorff-compact dimensional face strata. It also verifies the earlier conjecture's prediction that the two topological barriers suffice. At the equality layer k≥2, the rank-two examples have nonorientable base manifold and the indicated elementary order-two torsion, consistent with the general top cohomology law. The rank-one examples may have other torsion because they need not lie at the equality of the second barrier.

## Further scope
The normal-disk construction is more general than these torsion instances: every smooth compact closed manifold that embeds in R^m as codimension k≥1 can be realized exactly, homeomorphically, as the entire k-face space in a body of only one higher ambient dimension, with no other positive-dimensional proper faces except a single round facet. Thus it converts differential topology embeddings into genuine convex-sheet configuration families via a convex distance envelope. No Delaunay realization-space or abstract incidence structure is substituted, and no smoothness of the whole convex boundary is asserted (there are real flat faces and tube junctions). No closure of the separate free H(16,3) ordinary-ball finite-stock question follows.
