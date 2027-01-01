# Exact center-resolved homotopy cofiber of the restricted nerve map at sharp reach

Status: proof complete, independent root audit pending. This is actual ordinary Euclidean geometry and topology, extending the closed sharp threshold theorem. It is not a claim that unrestricted H(16,3) is solved.

## The theorem

Let A⊂R^D be closed with reach>=tau>0 and let B_i=B(c_i,R_i), i in finite I, satisfy
 R_i<=sqrt(tau^2+(tau−dist(c_i,A))^2).
Discard empty K_i=A∩B_i. Set K_J=∩_{i∈J}K_i, U=∪K_i, N the ordinary restricted nerve, and
 Y=∪_{J∈N,J≠∅} K_J×Δ^J ⊂ U×|N|.
Assume U nonempty. The previous packet proves Y→U a homotopy equivalence. Let f:Y→|N| be the other projection.

Call a center z exceptional if some nonempty K_J is a full great sphere of radius tau centered at z, including a two-point S^0. There are finitely many such distinct centers Z, since there are finitely many J and a sphere has a unique center in its affine span. By the full-contact theorem, S_z=A∩∂B(z,tau) is itself a full great sphere, say of dimension t_z>=0. For each z define active indices
 I_z={i:z∈conv(K_i)}
and local sections L_{z,i}=K_i∩S_z for i∈I_z. Each is a full sphere or a closed hemisphere on S_z, specifically a full sphere exactly when e_i=tau−dist(c_i,A)=0, otherwise the hemisphere with normal u_i=(z−c_i)/e_i in the span of S_z−z. They cover the complete S_z. Let N_z be their local nerve and Y_z their blowup.

The exact homotopy type of the global mapping cone (homotopy cofiber) of f is
  Cone(f) ≃ ∨_{z∈Z} ( S^{t_z+1} ∨ |N_z| ).           (A)
A wedge over no centers means a point. For any z, |N_z| is either contractible, or has the explicit positive-dependence suspension form
  |N_z| ≃ Σ^{t_z+1} B_z,                              (B)
where B_z is the nonempty rank-deficient support boundary subcomplex of the dependence polytope of the active unit normals (defined below). Thus in particular the reduced integral homology of the global cofiber is the direct sum of the single-center sphere class in degree t_z+1 and the corresponding local nerve homology. This is a homotopy cofiber statement, not a direct wedge decomposition of U or the absolute homology of U. The long exact sequence of f determines the resulting relation between U and N; its boundary maps are not claimed trivial.

The result is inclusive of equality and no generic-position hypothesis is imposed.

## Prerequisites and local center geometry

Use the preceding frozen results:
- T15510 (sharp closed threshold): every nonempty K_J has reach>=tau and is either an absolute retract or full great sphere; weighted projection/equality conditions.
- T15530 (closed-cover sphere spectral sequence): finite closed cover blowup equivalence (latching NDR proof).
- T15570 (dependence suspension): full contact sphere theorem and exact non-positive-spanning suspension theorem (including all degenerate cases).

An exceptional center z has dist(z,A)=tau. Equality in the weighted theorem for z∈conv(K_i) forces
  R_i^2=tau^2+e_i^2,    |z−c_i|=e_i=tau−dist(c_i,A).
If e_i=0, c_i=z and the local section is all S_z. Otherwise u_i=(z−c_i)/e_i is unit, and z−tau u_i is an actual contact point in S_z. Thus u_i belongs to its linear span M_z=span(S_z−z). For p=z+tau v∈S_z, direct squaring gives p∈B_i iff <u_i,v><=0. This proves the claimed local hemisphere description.

Fix a subfamily J witnessing an exceptional sphere K_J centered z. If S is that sphere and W=span(S−z), its local contact cone is exactly W. As in the full-contact proof, the nonzero normals of J, if any, positively span a linear subspace C with M_z=W⊕C. Therefore for any direction v∈M_z at least one of these normals has <u_i,v><=0 (otherwise a functional strictly positive on every generator would be incompatible with their cone being linear). If J contains a zero-normal ball, that single local section already covers the sphere. This shows the active local sections cover S_z in all cases.

A key exact observation is the equivalence:
  nonempty local intersection L_{z,J} is a full sphere
  iff the global K_J is that very same full sphere centered z,
for J⊂I_z.
The reverse direction follows immediately from K_J⊂S_z. For the forward direction, the local cone P_J=M_z∩⋂_{i:e_i>0}{v:<u_i,v><=0} is a nonzero linear subspace W'. If some e_i=0, K_J⊂S_z by that ball. Otherwise, put C=cone(u_i:i∈J), a closed finitely generated cone. If it is not linear, the prior pointed-part argument supplies w∈C nonzero with <w,u_i>>=0 all and >0 some. Since −C⊂M_z, −w is in P_J but the strict inequality is impossible in a linear subspace. Thus C is linear. For any p∈K_J, b=|p−z|^2−tau^2>=0 and
 2e_i<u_i,p−z><=−b.
The linear functional p−z is nonpositive on all generators; hence zero on the linear C. This implies b=0, so K_J⊂S_z and must equal the local sphere. This proves the equivalence. Every global exceptional K_J appears in the local diagram for its unique center since z∈conv(K_J)⊂conv(K_i) for all i∈J.

Any nonempty local intersection is the spherical section of a closed convex cone, hence a topological disk (including point) or full great sphere. This follows from the earlier cone classification; alternatively decompose the cone into lineality and a pointed cone and use the spherical join with a hemisphere. The local blowup Y_z is homotopy equivalent to S_z: the finite closed hemisphere cover of the sphere is semialgebraic, so the sets admit a common finite triangulation and the closed cover blowup theorem applies. One can also apply the preceding local contractibility/NDR proof to the actual sphere A'=S_z and these same sharp ball sections. Indeed reach(S_z)=tau, dist(c_i,S_z)=tau−e_i for its radial c_i=z−e_i u_i (also when e_i=0), and exactly the required radius threshold holds. We use this latter argument, so no triangulation assumption is necessary.

## Local nerves and local cofibers

If some e_i=0 for i∈I_z, then N_z is a cone on the full-sphere label, hence contractible. If all e_i>0 but their generated cone is proper in M_z, a nonzero polar direction satisfies every hemisphere inequality; all local sections share that point, so N_z is a full simplex and contractible.

In the remaining case the active normals positively span M_z of dimension k=t_z+1. The local nerve is exactly the non-positive-spanning complex
 N_z={J⊂I_z : cone(u_i:i∈J) ≠ M_z},
because the homogeneous inequalities have a nonzero solution precisely in that case. The polytope
 P_z={lambda_i>=0, Σlambda_i=1, Σlambda_i u_i=0}
on the active labels meets the interior of the simplex. Its bad subcomplex B_z⊂∂P_z consists of supports whose normals have rank <k. The exact suspension theorem cited above gives |N_z|≃Σ^k B_z, with the careful empty-B convention there.

Here B_z is necessarily nonempty. A subfamily J witnessing the exceptional sphere has nonzero W=span(K_J−z), so its normals positively span a proper linear subspace C of M_z. Because there are no zero normals, C is nonzero and a positive dependence exists on all J. Extending its coefficients by zero gives a point of P_z of rank <k. This is in B_z, necessarily in the boundary. Therefore the suspension has connectivity at least k−1=t_z (a nonempty finite polyhedral space joined with S^{k−1} is (k−1)-connected). This also handles potential small dimensions: if the dependence polytope were zero dimensional, its bad subcomplex would be empty, incompatible with an exceptional center in this full-span case.

In either case f_z:Y_z→|N_z| is nullhomotopic: its domain has the homotopy type of S^{t_z}, and its target is contractible or t_z-connected. If t_z=0, the same statement means that both point components can be contracted into one path-connected target. Thus
  Cone(f_z) ≃ |N_z| ∨ S^{t_z+1}.
This is the ordinary mapping cone of a nullhomotopic map, using the unreduced suspension of its nonempty domain. The local cofiber is path connected and simply connected whenever t_z>=1.

## The natural cofiber comparison is a homology equivalence

Each local nerve embeds as a subcomplex of N (nonempty local intersection implies nonempty global intersection). The inclusions of local sections give Y_z→Y commuting with projections. Hence there is a natural based map
  g: ∨_{z∈Z} Cone(f_z) → Cone(f)
sending all mapping cone apex points to the global apex. It is a finite wedge, not a union along all of the images; no geometric disjointness of those images is asserted.

We verify that g induces an integral homology isomorphism, using finite filtrations. Filter each mapping cone by p-skeleta of its nerve, retaining the common apex at filtration -1; the stage p consists of the p-skeleton and the cone on the blowup above that skeleton. The cone has a concrete compact quotient description, obtained by gluing Δ^J×Σ_unred(K_J) over faces: the lower suspension vertex gives the base simplex in the nerve; the upper suspension vertex is the common cone apex, independent of J and the simplex parameter. The face map uses the inclusion K_J⊂K_{J\{i}} and thus the corresponding suspension inclusion.

At stage p attach the finitely many products Δ^p×Σ_unred(K_J), |J|=p+1, along (∂Δ^p×Σ_unred(K_J)) ∪ (Δ^p×{upper cone vertex}). This is a compact Hausdorff pushout, with the attaching subspace an NDR subspace of its product: use the simplex boundary NDR and the suspension apex collar NDR, whose product union is again NDR. Thus the previous-stage inclusion is a cofibration. For p=0 the simplex boundary is empty; the apex inclusion still gives the same construction. The relative quotient is a finite wedge of S^p∧Σ_unred(K_J), with the convention that at p=0 these are just the suspensions pointed at the upper vertex. Therefore the filtration spectral sequence in reduced integral homology has
 E^1_{p,q}=⊕_{|J|=p+1}  H~_{q−1}(K_J;Z),
indexed by total degree p+q. The empty case contributes no summand. This follows by suspension and smash with S^p; all K_J nonempty, so no reduced homology in degree −1 appears. The stage -1 is the single apex, so the abutment is precisely reduced homology of the mapping cone. The same finite filtration works for the wedge of local cones, by taking the wedge of stages.

On E^1 the map g is induced by the inclusions L_{z,J}⊂K_J (where the local simplex exists). Every global summand is zero except for full spheres, by the sharp closed threshold theorem. A nonzero global summand corresponds to one exceptional sphere S and its unique center z. By the exact local/global sphere equivalence above, it is included identically in that local diagram, and any nonzero local summand must arise in this way. Thus every nonzero global summand is reached by exactly one identical local summand, and there are no extra local ones. Hence g is an isomorphism on E^1, including the reduced H0 terms of S^0. Finite filtration comparison gives an integral reduced homology isomorphism on cofibers. Both sides are path connected: every nerve simplex has a point in the blowup above it and hence a path to the common cone apex. This also gives H0 isomorphism.

## From homology to homotopy: no full-contact S^0 centers

First assume every exceptional center has t_z>=1. In this case every cover element K_i is path connected. Indeed it is an absolute retract or a full sphere; a two-point sphere section of a single ball must be the entire full contact S^0: in the full-contact proof, a single nonzero normal positively spans only a ray, not a linear subspace, so the nonzero-normal case is impossible. Thus a two-point singleton section would create a t_z=0 center. All other spheres are connected.

It follows that Y and |N| have corresponding path components. Each point of Y can move within its simplex fiber to some vertex fiber; each vertex fiber K_i is path connected; and for an edge of N a point in K_{ij} provides a path between those vertex fibers inside the blowup. Conversely a path between components projects to a path in N. On each such component f is surjective on fundamental groups: an edge loop of the simplicial complex can be lifted up to homotopy by choosing a point in every crossed intersection K_{ij}, connecting successive choices by paths inside the path-connected K_i vertex fibers, and traversing the edge parameter at each chosen point. Projected paths inside individual K_i fibers are stationary at that vertex, so the projected loop is the original edge loop with pauses. These edge loops generate the fundamental group of each simplicial component.

The mapping cone on each corresponding component is consequently simply connected (the cone kills the image of every fundamental group generator, by the usual van Kampen argument for a mapping cylinder plus cone). The global cone is the finite wedge of these component cones along the common apex, and is simply connected. The wedge of local cones is also simply connected since every t_z>=1.

All spaces needed here have CW homotopy type. In particular each K_J is contractible or a sphere, and the finite blowup skeletal attachment construction uses products with simplices and their boundaries, attached along cofibrations. By induction such homotopy pushouts have CW homotopy type (replace the inputs by CW models and the maps by maps of these models; a double mapping cylinder computes the homotopy pushout). Likewise the finite mapping cone constructions, and their finite well-pointed wedges (the apex has a suspension collar), have CW homotopy type. Thus the homology Whitehead theorem for simply connected CW types applies to g, turning its integral homology equivalence into a homotopy equivalence. This proves (A) in the absence of full-contact S^0 centers.

## Removing the S^0 restriction by splitting two-point cover elements

It is harmless first to remove repeated identical balls. For completeness, merging duplicate labels in the nerve has a section including chosen representatives, and the other composite is contiguous to the identity (adjoining duplicate labels preserves intersections). On blowups the barycentric coordinates on duplicates can be added; the section has a straight fiberwise homotopy back to the identity because all duplicate labels are available at exactly the same original points. These two homotopy equivalences commute with the projections and so induce a homotopy equivalence of mapping cones. Local duplicate nerves are likewise homotopy equivalent. We may therefore use distinct original balls.

A full-contact S^0 exceptional center z occurs precisely from a single cover element K_i equal to the two-point contact set S_z, with B_i=B(z,tau). Indeed if an exceptional intersection is S_z with t_z=0, any ball containing that sphere has a normal in M_z (because −u_i is a contact) perpendicular to its one-dimensional span (because it contains both antipodes). A nonzero u_i is impossible, so it must be the centered radius-tau ball. Distinctness means only one such ball exists. Conversely that ball cuts out the full-contact S^0. No distinct other original cover element contains both points of this two-point section, by exactly the same normal argument. In particular the local nerve for this center is a single vertex, giving local cofiber S^1.

Split every such two-point element into two separate singleton cover elements, each realized by the actual radius-zero ball centered at its point in A. Let Y',N',f' denote the refined blowup, nerve and map. Over any point p∈U, the original set of containing cover labels corresponds bijectively to the refined containing labels: in a split pair exactly the copy corresponding to p is present. The simplices of barycentric coordinates over p therefore correspond bijectively. The label-forgetting map Y'→Y is continuous and bijective, hence a homeomorphism (compact Hausdorff). On nerves the induced map a:|N'|→|N| identifies exactly the two split vertices in each pair, and no other points of open positive-dimensional simplices. In detail every simplex J of N with at least two original labels has a unique choice of split copies for all its split labels: if i∈J was split and j∈J with j distinct, K_j cannot contain both points of K_i; since K_J is nonempty it must select one and only one. No refined simplex contains both copies of a split pair, because they are disjoint singleton sets. Consequently |N| is precisely the quotient of |N'| identifying those pairs of vertices, with no other identifications (apart from those forced at the vertices). These identifications commute exactly with f=a∘f' after the homeomorphism of blowups.

Attach one new edge E_i between each pair of split vertices to |N'|, forming the CW complex Nhat. The new edges have disjoint endpoints as LABELS even if some singleton sections happen to coincide geometrically across different pairs. They are not existing edges, since the two copies of a given split element are distinct points. Contracting the finitely many disjoint interval subcomplexes E_i to points produces |N|. Each contraction of a contractible CW subcomplex is a homotopy equivalence (e.g. the standard quotient-by-contractible-subcomplex proposition); disjointness guarantees subsequent intervals are still unchanged. Thus q:Nhat→|N| is a homotopy equivalence and q composed with the inclusion of |N'| is a.

The refined cover has no t_z=0 exceptional centers. Any intersection involving a newly split singleton is a singleton or empty, so cannot create new exceptional spheres. The other intersections are unchanged. Higher exceptional centers have the same local nerves as before: the convex hull of an original split S^0 section is the chord segment, whose only hull point at distance tau from A is its own midpoint z (from the equality theorem for radius tau), so removing it cannot change I_z at any other exceptional center. The new radius-zero singleton cover elements never contain a bad hull point. By the no-S^0 case, Cone(f') is simply connected (and path connected), and homotopy equivalent to the wedge of the higher-center local cofibers.

By invariance of homotopy cofibers under homotopy equivalence of the target q, Cone(f) is homotopy equivalent to Cone(inclusion∘f':Y'→Nhat). This latter space is exactly Cone(f') with the new 1-cells E_i attached along their endpoints in |N'|⊂Cone(f'). Since Cone(f') is path connected, the attaching map of each S^0 of endpoints is homotopic to the constant map at a common basepoint. Homotopy invariance of the pushout along the boundary inclusion S^0⊂[0,1] therefore gives a wedge of one S^1 for every new edge, in addition to Cone(f'). These new circles are precisely the t_z=0 local cofibers identified above. This proves (A) with no restriction on dimensions or disconnected components. The argument establishes existence of the homotopy wedge equivalence in (A); for the S^0 case no claim is made that the original natural map g itself is a homotopy equivalence on fundamental groups.

## A concrete higher correction

Take A the radius-tau sphere S^{k−1} in R^k, k>=2, and for each basis direction +/-e_j use the actual ball centered at −e u with fixed 0<e<=tau and radius sqrt(tau^2+e^2). Its section is the corresponding hemisphere. The union is the entire sphere and the common center z=0 is the only exceptional center; intersecting an antipodal pair gives an equatorial sphere. The active normals positively span R^k, and only the full 2k-vector list is positively spanning. Thus the global and local nerve is the boundary sphere S^{2k−2}, while Y≃S^{k−1}. Here the rank-deficient dependence subcomplex is the boundary of a (k−1)-simplex (S^{k−2}), so the suspension theorem reproduces N_z≃S^{2k−2}. The projection map f is nullhomotopic in this dimension range, and its mapping cone is S^k∨S^{2k−2}, exactly as (A) asserts. In particular even for ordinary round spheres the cofiber correction need not consist only of the single center sphere; the degeneracy-dependent local nerve term matters.

## Scope

No arbitrary closed-cover nerve theorem, no collapse of higher spectral differentials, and no unproved general-position assumptions are used. All nonempty intersections and local contacts are real ordinary Euclidean balls or spherical sections; the dependence polytope describes a finite normal configuration arising from them. The result does not determine the actual map from U to its nerve on absolute homology, only its homotopy cofiber and hence exact constraints via the long exact sequence. It does not solve free H(16,3) and involves no algorithmic complexity claim.
