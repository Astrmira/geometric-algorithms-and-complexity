# A continuous uniformly finite extreme-point barycentric section for compact dimension-stratified face spaces

Status: analytic convex-geometry/topology theorem, root reviewed. Provides an exact continuous finite atom choice under a natural strong face-compactness condition. It does not assert a characterization of all stable convex compacta, nor priority over all related continuous Choquet theory.

## Statement

Let K⊂R^D be a nonempty compact convex set (affine dimension at most D). Use ordinary convex faces, including nonexposed faces and K itself, excluding empty. Assume for each j the space F_j(K) of ALL j-dimensional nonempty faces is compact in Hausdorff metric (or empty). Thus no sequence of same-dimensional faces can collapse to a smaller face; this is stronger than compactness of the union of all face dimensions. In particular E=ext K=F₀(K) is compact.

Then the barycenter projection b:P(E)→K admits a continuous section
               σ:K→P_fin(E),     b(σ(x))=x,
whose measures have uniformly bounded finite supports, e.g. at most [2(D+1)]^D atoms. This bound not optimized. It maps into the finite-support subspace with Wasserstein/weak topology and is continuous even on nonexposed face stratum changes. For every x∈E, σ(x)=δ_x automatically.

Consequently for ANY subset A⊂K, the full inverse image b^(-1)(A) in P(E) and the finite-support inverse image both strongly deformation retract onto σ(A)≅A by
                μ_t=(1−t)μ+t σ(b(μ)).
All moment-dependent arbitrary sublevels/filtrations, including exact closed thresholds, have natural actual homotopy equivalences to the corresponding subsets of K via the same section. The construction preserves prescribed moment exactly, not approximate barycentric coordinates.

This generalizes the earlier face-recursive finite section of Fantope
 T16035
 and applies to many compact spectral convex bodies with compact flag-type face strata as well as ordinary polytopes and strongly regular curved-face examples.

## 1. Compact minimal-face strata and continuously centered faces

Every face F of a finite-dimensional compact convex K is closed. Indeed choose x in relint F; if y∈cl F⊂K, then y∈aff F (closed affine subspace), and one can find z∈F slightly beyond x on the extension away from y (relint ball). Unless y=x, x is strict convex combination of y,z, so by face property y∈F. The general minimal face F(x) containing x has x in its relative interior: intersect all faces containing x, or use the standard face characterization by line segments through x; if x on relative boundary of minimal face, supporting hyperplane inside it gives a smaller face of that face (also a face of K), contradiction. Distinct faces of same dimension cannot properly contain one another.

Let K_≤j union of faces with dim≤j, equivalently points whose minimal face dimension≤j. It is closed compact: finite union of images of incidence sets {(F,x):F∈F_i,x∈F} compact (Hausdorff membership closed). If x_i→x with minimal faces all dimension j, compactness of F_j gives subsequence F_i→F∈F_j; x∈F. If x's minimal face dimension j, then F=F(x) by containment/equal dimensions, hence F_i→F(x) uniquely. If dim F(x)<j, x is on RELATIVE BOUNDARY of such limiting F (interior would force minimal face equal F). These are exact mechanisms for continuity across strata.

For each positive dimension j, choose c(F) relative centroid of F (Lebesgue volume in its affine span). It lies in relint F: any supporting proper hyperplane through centroid would force all volume on its one side with positive strict region, contradiction to barycenter average equality. It varies continuously on F_j in Hausdorff topology, as follows. If F_i→F all dimension j, their affine spans converge to aff F: choose j+1 affinely independent points in F, approximate each by points of F_i, eventually independent and spanning, giving convergent directional subspaces and one basepoint. Identify affine spans by Euclidean isometries varying to identity (choose orthonormal frames by Gram–Schmidt from these convergent bases). In common R^j, sets converge Hausdorff with full-dimensional limit. Their volume and centroid integrals converge by dominated convergence: points off boundary of limit eventually in/out accordingly (outside positive distance or interior positive ball; interior stability follows from support functions), boundary has j-volume0, and bodies uniformly bounded. Thus centroid continuous.

Let r(F) be distance of centroid from relative boundary, positive. Equivalently minimum of support function of F−c(F) over unit directions in its affine direction subspace. It is continuous on F_j by convergent affine frames and uniform Hausdorff-support function convergence. Compact F_j gives r_j=min_F r(F)>0 when nonempty. Diameters uniformly bounded by diam K. This gives a dimension-specific strictly positive center-to-boundary margin needed below.

Also for interior x∈F and unit direction u in its affine span, the two chord lengths t±(F,x,u) to relative boundary are continuous in F,x,u for such fixed dimension and interior limit. After identifying affine spans, upper semicontinuity by converging endpoints; lower because every point strictly between interior x and its boundary endpoint is interior, hence remains in approximating bodies by support-function margins. The ray endpoint lengths from centroid likewise continuous everywhere on unit direction bundle. No smoothness of face boundaries required.

## 2. Inductive finite barycentric section

Induct on dimension j of minimal face. At j=0 x extreme, set σ(x)=δ_x, continuous on compact E. Assume σ defined continuously on K_≤j−1 with exact barycenter and support bound.

For x with minimal face F of dimension j>0, x relative interior. For any chosen unit vector u in direction subspace L(F), let x±=x±t±u be the two boundary endpoints of chord through x. Each endpoint has smaller minimal-face dimension in K: boundary proper face of F, face-of-face property. Define chord barycentric measure
           ν_(F,x,u) = [t_- σ(x_+) + t_+ σ(x_-)]/(t_++t_-).
It has barycenter exactly x and finite support by induction; continuous as F,x,u vary with x interior under preceding chord continuity.

To choose chord directions continuously without global tangent frames, fix one orthonormal basis e₁,...,e_D of ambient R^D. Let w_i=P_(L(F)) e_i, continuous in F∈F_j. Sum squared lengths j (trace of orthogonal projection). Define
           ν_center(F,x)= Σ_(w_i≠0) (||w_i||²/j) ν_(F,x,w_i/||w_i||).
This is finite-support, exact barycenter x, and continuous on current stratum, including w_i→0 since corresponding probability coefficient vanishes. It supplies a globally defined choice near face centers.

For s=||x−c(F)||>0, use additional radial chord u=(x−c)/s. Its endpoints are c+R_+(F,u)u, c−R_-(F,u)u, where R± positive distances from centroid to boundary, continuous and ≥r_j; weights are
            (s+R_-)/(R_++R_-)   and   (R_+−s)/(R_++R_-).
Choose a continuous cutoff θ_j(s) equal0 for s≤r_j/4, equal1 for s≥r_j/2, any interpolation in between. Set
           σ(x)=(1−θ_j(s))ν_center(F,x)+θ_j(s)ν_(F,x,u),
omitting radial term where θ=0. This is continuous and exact on current stratum (minimal face varies continuously there). It has at most 2(D+1) times previous support bound, since center mixture at most D chords, radial adds one, each two endpoints. This proves finite uniform growth.

## 3. The essential cross-dimensional continuity

Suppose x_i of minimal face dimension j tends to x of smaller dimension. Pass to subsequence F_i→F∈F_j by assumed compactness. Then x on relative boundary of F (§1). Centroids c_i→c, s_i=||x_i−c_i||→s≥r_j. Thus eventually cutoff θ_j=1. Radial directions u_i→u=(x−c)/s, and R_+(F_i,u_i)→R_+(F,u)=s because x is boundary point along this ray from interior centroid. Hence positive/outward chord endpoint
             x_{+,i}=c_i+R_+(F_i,u_i)u_i → x
and its weight tends1, while negative/opposite endpoint coefficient (R_+−s_i)/(R_++R_-)→0. Since x_{+,i} in K_≤j−1, induction gives σ(x_{+,i})→σ(x), and far probability term vanishes. Therefore σ(x_i)→σ(x). Every subsequence with j fixed has such further compact face subsequence establishing the same limit, so full convergence. If x_i vary lower dimensions, finite number of dimensions and induction cover. If limit same dimension j, continuity of minimal face F(x_i) and intra-stratum formula hold. Thus extension to entire compact K_≤j continuous.

Induct to full dimension of K. Uniform bound [2(D+1)]^D. All atom supports drawn from ext K via recursion; exact barycentric identity each convex chord and mixture. This proves theorem. No unique convex decomposition or continuously varying ordered list of atom positions is claimed; the measure itself continuous, zero-weight atoms may change or disappear.

## 4. Consequences for extreme-point mean fibers and relation to classical stability

Since exact b(σ(x))=x, every b^{-1}(A) deformation retracts by convex mixture to σ(A) (section homeomorphism onto image since continuous inverse b). Same for finite-support mixture. This works for arbitrary A subset, even nonclosed or singular, because mean held exactly. Any metric energy depending only on finitely many affine coordinate expectations with moment convex hull satisfying face-compactness inherits exact moment model, as in projective/Fantope examples. This avoids subtle general infinite-dimensional ANR issues or selection across closed constraints.

The face-compactness hypothesis relates to classical stable convex compacta but is explicitly stronger than usual compactness of entire face hyperspace. Primary H. B. Reiter and N. Stavrakas, On the compactness of the hyperspace of faces, Pacific J. Math. 73(1) (1977), 193–196, DOI 10.2140/PJM.1977.73.193, https://msp.org/pjm/1977/73-1/pjm-v73-n1-p14-p.pdf , distinguishes their “faces” as exposed and “poonems” as ordinary iterated faces, and relates compactness of union of proper face spaces to closed dimensional skeletons (they permit face dimension collapse). Classical stability / Vesterstrøm–O'Brien relates openness of barycenter maps and continuity of convex envelopes. See V. Shirokov, Generalized compactness in linear spaces and its applications, Sbornik Math. 200 (2009), arXiv:1002.3610, https://arxiv.org/abs/1002.3610 (generalized Vesterstrøm–O'Brien theorem), and classic Papadopoulou stable compact convex sets. These are different claims than the explicit uniformly finite continuous section proved here. We do not assert stability is necessary/sufficient for our section under weaker dimension-collapse assumptions, do not claim openness of all finite-support barycenter maps, and do not imply arbitrary Choquet support can be chosen continuously in general.

The proof genuinely uses each j-face space compact separately: center-to-boundary margin positive uniform and a same-dimensional face limit allow radial endpoint convergence. If dimensions collapse within Hausdorff limits, a point of lower-dimensional stratum can be interior of collapsing limiting face, invalidating the key outward endpoint argument. Removing that restriction is a separate problem. Literature priority for this specific finite section claim requires broader search; theorem and mechanism are independent analytic consequences now, not a claim all prior stable set results new.

No closure claim for unrestricted finite ball hitting problem H(16,3); this is a new structural convex-geometric bridge useful for metric topology and compact face-space work.