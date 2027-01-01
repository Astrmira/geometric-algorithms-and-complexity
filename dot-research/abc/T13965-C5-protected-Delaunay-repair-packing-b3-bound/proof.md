# Protected maximum pair-repair circuits and a new global 3-trace upper bound

## Scope and statements

Let P be n distinct points in R^d, d>=2, in affine and Euclidean-sphere general position: every d+1 labels affinely independent, and no d+2 cospherical. Assume n>=d+2 unless otherwise explicit. A strict ordinary ball trace means every selected point is strictly inside and every unselected point strictly outside; the finite trace family does not change if weak ball boundaries are allowed, by a small radius adjustment in the appropriate direction. Let Del(P) be its geometric Delaunay triangulation, and let f_j count j-faces. Write e=f_1. A missing pair E={u,v} is not a Delaunay edge. Its repair set R(E) consists of labels z outside E for which E becomes a Delaunay edge after deleting z.

**Theorem 1 (maximal repair geometry).** Every missing pair has |R(E)|<=d. Equality occurs if and only if C=E union R, |R|=d, is a protected Radon bipyramid of type 2+d in the following precise sense: E is missing in Del(C), its segment crosses relint conv(R), and every one of the d+2 ordinary circumspheres through C minus one label is strictly exterior to every point of P outside C. In this equality case the two actual adjacent Delaunay d-simplexes are R union {u}, R union {v}, while the other d circumspheres each have exactly their omitted repair label inside and no other interior label anywhere in P. In particular all d+2 circumspheres are true ordinary spheres, not generalized hyperplanes or arbitrary caps.

**Theorem 2 (packing).** No actual Delaunay d-simplex belongs to two distinct equality-case protected bipyramids. If q_d counts missing ordinary pairs with d repairs, then 2 q_d <= f_d(Del(P)). This finite bound is sharp on the basic d+2-label bipyramid, in every d>=2. We do not claim the maximum packing ratio is asymptotically attainable.

**Theorem 3 (global ordinary 3-trace count).** For d=3, n>=4 affinely spanning GP P, let h be its convex-hull vertex count, delta=C(n,2)-e, and b3 count different strict ordinary three-point ball traces. Then

 b3 = 2e-2n-h+4 + sum_{missing E}|R(E)|,
 sum |R(E)| <= 2delta + min(delta, floor((e-n-h+3)/2)),
 b3 <= 2 C(n,2)-2n-h+4 + floor((C(n,2)-n-h+3)/3).

Consequently for arbitrary distinct 3D points (including degeneracies)

 b3 <= min(C(n,3), floor((7 C(n,2)-7n-1)/3)) for n>=4,

where the last integer bound uses h>=4 after perturbation. Equivalently the leading upper coefficient is 7/6 times n^2, rather than the 3/2 from the previous cumulative upper alone. This is an unrestricted count theorem, not a resolution of H(16,3) or its sharp missing-number constant. For n<4 use b3<=C(n,3).

## 1. Ordinary pair, Helly, and the central simplex

Use center/radius coordinates (c,s), with f_z(c,s)=2 c·z+s-||z||^2 and s=r^2-||c||^2. Strict inside means f_z>0. A strict pair trace implies a strict empty contact sphere through u,v: take its center c, choose the farther of u,v, say u, and move c toward u. Every outside label remains strictly farther than u, since squared-distance differences are affine in c, positive at both endpoints. Equality of distances to u,v is reached along the segment. Conversely a strict empty sphere through them can be expanded slightly. Distinct endpoints ensure positive radius.

The pair-equality space W={f_u=f_v=0} is an affine (d-1)-plane. Its sphere centers have r^2=||c-u||^2. Pair feasibility is the intersection of strict affine halfspaces f_z<0 on W for all z outside E. If E is missing, ordinary finite Helly in dimension d-1 supplies an inconsistent subcollection of at most d. Every repair label must belong to every inconsistent subcollection, proving |R|<=d.

Suppose |R|=d. Then the d halfspaces indexed by R already have empty intersection and form a minimally inconsistent collection. Any d-1 restricted gradients are linearly independent. Indeed on W center motion is orthogonal to v-u, and the differences of these d-1 further labels together with v-u span R^d by affine GP. The affine map W -> R^d of the d values f_i for i in R therefore has image the hyperplane sum lambda_i f_i = C0, all lambda_i nonzero. If lambda has mixed signs, all strictly negative coordinates can satisfy that equation, impossible. Choose all lambda_i>0. The constant C0 is nonnegative by infeasibility of all negative values and nonzero because the d+2 labels E union R are not cospherical (a common zero on W would be a positive-radius ordinary sphere). Thus C0>0. Put g_i=lambda_i f_i/C0; then sum g_i=1, and W is affinely identified with that hyperplane.

For each repair i, an empty contact sphere after deleting i gives a point in the open corner cone K_i={g_j<0 for j!=i}; necessarily g_i>1. For an additional label w outside C, the restricted affine expression f_w on W is l·g for a unique l in R^d, because sum g=1. Its values at vertices of the central simplex are l_i. If i maximizes l_i, on K_i we have

 l·g = l_i + sum_{j!=i}(l_j-l_i) g_j >= l_i.

The sphere witnessing deletion of i satisfies f_w<0. Hence l_i<0, and so all l_j<0. This holds for every outside w. Consequently each central simplex vertex g=e_i is the actual sphere through E and R minus i, with i strictly inside, all outside labels strictly outside. Radius positive by distinct endpoints; uniqueness by affine GP of those d+1 contacts. Conversely strict negativity at every central simplex vertex ensures all outsiders can simultaneously be kept exterior at some point of every K_i (perturb vertex slightly into cone); this is another equivalent characterization.

## 2. The remaining two empty spheres from crossing the Delaunay complex

The closed physical segment uv is inside conv(P). Its open segment lies in the interior of conv(P): if it met the hull boundary at an interior point, a supporting hyperplane would contain both endpoints, hence some simplicial hull facet includes them and they would be a Delaunay edge. Because E is not a Delaunay edge it cannot stay within a single simplex. Any crossing through a face of dimension <=d-2 would give an affine dependence between the two endpoints and at most d-1 other labels; affine GP excludes this. If a crossed codimension-one face contained one endpoint, affine GP also excludes any further intersection along the segment. Thus there is a nonempty finite sequence of crossings in relative interiors of internal (d-1)-faces avoiding E. Each such face F is a strict empty-sphere contact: extend F to a Delaunay d-simplex and perturb its sphere center/radius while retaining the d contacts, moving its last vertex to the exterior; the d+1 corresponding normals are independent, and all previous exterior signs remain strict.

For any repair z not in a crossed face F, this strict sphere proves F remains a Delaunay face after deleting z. The new Delaunay edge uv would intersect relint F, contradicting the geometric face-intersection property of the triangulation. Hence every crossed face contains all repair labels. If there are d repairs, each crossed face equals the d labels R. A straight segment can cross that affine hyperplane only once by affine GP. Therefore the two incident d-simplexes are precisely R+u and R+v (near either endpoint the segment lies in a simplex having that endpoint as vertex; no further crossings occur). Their ordinary circumspheres are strict empty on all P. The segment crosses relint conv(R), giving the unique affine Radon partition E|R by GP. This completes the protected characterization. Conversely if E is missing on C and all d+2 circumspheres avoid P\C, deletion of any i in R=C\E leaves a strict empty circumsphere through C\{i}, hence restores E. E remains missing on P and Helly bounds repairs by d. The two faces and crossing then follow.

## 3. Packing proof: barycentric sign contradiction

Suppose two distinct protected maximum-repair circuits share a true Delaunay d-simplex T={t_0,...,t_d}. Let external apices x and y be their respective other labels. They must be different: a protected circuit on a given C has only one missing pair (the two actual d-simplexes contain every other pair), so equal apices imply the same circuit. Let lambda_j(z) be affine barycentric coordinates relative to T, and Q_T(z)=||z||^2-L_T(z) the sphere power for its circumsphere (L_T affine). As T is an actual simplex, t_x=Q_T(x)>0 and t_y=Q_T(y)>0. No lambda_j(x) or lambda_j(y) is zero by affine GP. The sphere power through T\{j} union {x} is exactly

 Q_{T-j+x}(z)=Q_T(z)-t_x lambda_j(z)/lambda_j(x),

as both expressions are squared norm minus affine and agree at its d+1 affinely independent labels. Protection of each circuit implies Q_{T-j+x}(y)>0 and Q_{T-j+y}(x)>0 for every j. If both barycentric coordinates lambda_j(x),lambda_j(y) have the same sign, the two inequalities give contradictory strict bounds on t_y/t_x versus their positive ratio. Thus their signs must be opposite for EVERY j.

But the crossing Radon partition for each protected circuit implies its external apex has precisely one negative barycentric coordinate in the shared T (the pair's endpoint in T) and d positive coordinates (the repair set). For example solve the strictly positive Radon segment/face equality for the external apex. Two such sign vectors cannot be opposite in every coordinate when d>=2. This proves packing, without a counting approximation.

Sharp finite base: take u,v=(0,...,0, ±d), and d repair vertices in x_d=0 whose horizontal coordinates are e_1,...,e_{d-1},-sum e_i. Any d+1 of these d+2 are affinely independent. Their repair convex hull contains zero strictly. No sphere through u,v can leave all repairs exterior: its center has last coordinate zero, and their uniform positive average of sphere powers is (sum ||r_i||^2/d)-d^2<0. Thus pair missing, no full cosphere. Removing any repair leaves a simplex, and no outside labels obstruct (all other d+1 contacts are the whole residual stock). By the theorem q_d=1 and exactly two true d-simplexes, attaining packing. Two far-separated generically perturbed copies give simultaneous protected circuits; independent exact controls include them in each d=2,3,4,5.

## 4. Count formula and correct finite arithmetic

For d=3 Delaunay triangulation fills the physical hull. With n vertices, e edges, h hull vertices and triangulated boundary with 2h-4 triangles, write f2, f3 for all faces and tetrahedra. Euler n-e+f2-f3=1 and 4f3=2f2-(2h-4) give f2=2e-2n-h+4, f3=e-n-h+3.

We derive b3 exactly, independently of assuming every connected induced triple is a cap. In ordinary ball parameter space R^4, define Q_S={f_z<0 for z in S}. For GP, the number of arrangement chambers meeting Q_S equals the sum over contact subsets I disjoint from S for which the equality flat f_i=0 meets Q_S, by successive hyperplane insertion into open convex domains (also follows from compact-support Euler inclusion-exclusion). Each I is precisely a strict Delaunay contact face on S union I. Thus for s=n-3,

 sum_{k=0}^n b_k C(n-k,n-3)
 = C(n,3)+ (n-2) C(n,2) + sum_v e(P\v)+ f2(P).

Only k<=3 contribute. Since b0=1,b1=n,b2=e, the first two terms on RHS total 4 C(n,3), and the corresponding LHS constant terms b0 C(n,3)+b1 C(n-1,2) equal the same. Hence b3=f2+sum_v e(P\v)-(n-2)e=f2+sum_missing |R|, as old edges persist and each old edge is counted n-2 times. For n=4, the same formula holds; after deletion all remaining triangles are Delaunay.

There are delta=M-e missing pairs, M=C(n,2). Nonmaximum pairs have at most two repairs, maximum ones have three, so Rtotal<=2delta+q3<=2delta+min(delta,floor(f3/2)). Then

 b3 <= 2M-2n-h+4+min(M-e,floor((e-n-h+3)/2)).
 min(M-e,(e-n-h+3)/2) <= (M-n-h+3)/3

by taking the weighted average with weights 1/3,2/3. All counts integral, giving the theorem bound. For arbitrary distinct stock, perturb to affine/sphere GP keeping each old finite strict ball trace (one fixed positive-margin witness per trace, finite list). The new stock spans dimension3 for n>=4 and h>=4. Thus the universally valid **correct finite bound** is

 b3 <= min(C(n,3), 2M-2n + floor((M-n-1)/3))
     = min(C(n,3), floor((7M-7n-1)/3)).

The asymptotic leading coefficient is 7/6. The count theorem by itself changes neither H(16,3) candidates nor proves any fixed-r leading missing-number constant.

## 5. Reproducibility

verify.py uses exact integer Bareiss determinants to construct all ordinary (d+1)-contact circumspheres, true Delaunay faces on full/deleted stocks, independent enumeration of all completely protected (d+2)-subsets and their missing pairs, all maximum-repair incidence, actual adjacent tetrahedron packing, affine Radon circuit signs, and full strict 3-trace counts. For small remaining stocks of at most d+1 labels, affine independence implies all subsets are Delaunay. For n>=d+1 each full strict chamber closes onto an arrangement vertex; exact signs of ties can be freely perturbed in GP, giving independently all b3. Controls cover d=2..5, 48 exact integer stocks, 6,658 distinct sphere contacts, 158 missing pairs, 225 repair incidences, 29 maximal repair pairs, 545 actual d-simplexes, 578 protected exact power tests. Base stock and two copies checked in each d. No floating solver is evidence. Run python verify.py, compare first output line to replay.json (file's trailing newline convention controlled by manifest), then inspect PASS.

Known existing source: main notes/78_mixed_radix_paths.md gives fixed-r order and construction; docs/advances/finite.md (A0372) gives cumulative three-point upper, not this per-level packing bound. Ordinary Delaunay geometry here is classical; we make no claim of literature priority for the local characterization before external literature review.
