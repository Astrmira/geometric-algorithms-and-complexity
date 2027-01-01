# Convex radial-normal envelope with an exact exposed extreme manifold and its entire normal-sphere edge family

## Theorem

Let X⊂R^m, m≥2, be a nonempty compact C² embedded manifold with faces of positive intrinsic dimension, with the finite globally labelled closed facets and local orthant conditions of T15000 normal-cone manifold-with-corners exact face incidence. The boundaryless and ordinary smooth-boundary cases are included, as are full-dimensional compact smooth domains. There exists a full-dimensional compact convex body K⊂R^{m+1} with all dimensional Hausdorff face spaces compact, satisfying:
- F_0 contains a clopen subset exactly homeomorphic to X, and all its points are exposed.
- F_1 is homeomorphic to the entire actual unit normal cone bundle
   U(X)={(u,n):u∈X, n∈C_u, ||n||=1},
  equivalently to the exact outer distance level {x:dist(x,X)=r} for a sufficiently small r>0. The corresponding edges have uniform horizontal length r, and directions with the same label u share the exposed apex representing u.
- The only other positive-dimensional proper face is a single round top facet of dimension m. All faces of K, including every extreme point, are exposed. No nonexposed faces need to occur in this construction.

Thus the actual compact extreme-point space can contain an exact homeomorphic smooth or corner manifold in only one higher dimension than its Euclidean embedding, not just its homotopy type. It also has a completely controlled genuine continuous edge family. For a smooth closed codimension-c manifold X, the edge space is exactly its unit normal sphere bundle with fibers S^{c−1}. We do not assert that X exhausts the extreme space; the exterior quadratic graph supplies a separate clopen family of exposed points.

This is a companion construction to the previous normal-disk / normal-cone envelope papers, with a radial slope term which changes all the nearby flat faces into genuine radial segments. It is not a priority claim about the classical full extreme-set characterization literature. It is not a closure of the finite H(16,3) ordinary-ball problem.

## 1. Uniform normal cone and compact parameter domain

Use the outward normal cone C_u of X, given in the cited corner theorem by the orthogonal normal space plus the simplicial cone of all active outward conormals. That proof gave a constant L≥0 such that for any u,w∈X and a unit n∈C_u,
   n·(w−u) ≤ L||w−u||².                                 (1)
This follows from finitely many C² orthant charts with first-order polar inequality and uniform quadratic remainder, and holds for all pairs, far pairs by increasing the constant. It also gave the exact nearest projection: if 2Lr<1, every x with dist(x,X)≤r has unique nearest u, with x=u+v, v∈C_u and ||v||≤r; conversely each such normal vector projects uniquely to its base u. Indeed squared-distance difference to any w≠u is at least (1−2Lr)||w−u||²>0, and first-order optimality gives the normal-cone condition.

The parameter set D={(u,n):u∈X,n∈C_u,||n||≤1} is compact. To verify closedness, take u_l→u and n_l→n. By closedness of each labelled global facet, every active facet at u_l eventually belongs to I(u). Pass to a subsequence with a fixed active subset J⊂I(u), possible since finitely many labels. In varying continuous orthonormal normal frames and the continuous independent conormals for J, the coordinate map (normal vector coefficients, nonnegative ray coefficients) to C_{u_l} has smallest singular value bounded away from zero near u, because the limiting frames and fixed subset conormals are independent. The coefficients are therefore bounded when ||n_l||≤1; pass to convergent coefficients, preserving their nonnegative ray restrictions. The limit n∈C_{u,J}⊂C_u and ||n||≤1. This proves sequential closedness and hence compactness in X×closed unit ball. Its closed subset U(X) given by ||n||=1 is also compact. It is permissible for the normal cone of individual interior points of a full-dimensional domain to consist only of zero, so those points contribute no unit directions.

Choose r>0 sufficiently small that Lr<1/8 if L>0, and choose 0<ε<r/2 with L(r+ε)<1/2. When L=0 any positive choices respecting ε<r/2 work. Both inequalities are possible simultaneously. All subsequent nearest-label statements use exactly the tube radius r and uniform bound (1).

## 2. A convex affine envelope with radial norm on the exact tube

For any (u,n)∈D let
   ℓ_{u,n}(x)=u·x−||u||²/2 + ε n·(x−u).
This is an affine form in x for each parameter. Define the continuous finite convex function
   f_ε(x)=max_{(u,n)∈D} ℓ_{u,n}(x),
with the maximum attained by the preceding compactness. Write q(x)=||x||²/2. For every x=u+v in the closed normal tube with unique nearest u and δ=||v||≤r, we prove the exact expression
   f_ε(x)=q(x)−δ²/2+εδ.                                 (2)
Moreover a maximizing parameter has base label u only; if δ>0 its unit direction is uniquely n=v/δ; if δ=0 any allowed n at u maximizes.

To see it, use (1) twice in the comparison with any (w,n)∈D:
   [w·x−||w||²/2]−[u·x−||u||²/2]
      = (w−u)·v−||w−u||²/2
      ≤ (Lr−1/2)||w−u||²,
   n·(x−w)=n·(u−w)+n·v≤L||w−u||²+δ.
The unit assumption in (1) extends to ||n||≤1 and to v scaled by its norm, since C_u is a cone containing zero. Hence
   ℓ_{w,n}(x) ≤ u·x−||u||²/2+εδ
                      −[1/2−L(r+ε)]||w−u||².          (3)
The bracket is positive by our choices, so w≠u never maximizes. When w=u, equality in the remaining Cauchy bound is attained exactly as stated, since v/δ∈C_u when δ>0, and any n when v=0. The value u·x−||u||²/2 equals q(x)−δ²/2. This proves (2) and all maximizer assertions.

For outside the tube a global bound is enough. For any x and candidate (u,n), write D_x=||x−u||≥dist(x,X)=δ. Then
   ℓ_{u,n}(x)≤q(x)−D_x²/2+ε D_x.
If δ≥r>ε, the scalar expression −t²/2+εt is decreasing for t≥δ; consequently
   f_ε(x)≤q(x)−δ²/2+εδ                                 (4)
for all such x, even if outside the nearest projection radius.

Define
   g(x)=q(x)−r²/2+εr,   F(x)=max(f_ε(x),g(x)).
This is a convex continuous function. On δ≤r by (2),
   f_ε(x)−g(x)=(r−δ)((r+δ)/2−ε),
which is strictly positive for δ<r and zero for δ=r since ε<r/2. For δ>r the bound (4) is strictly below g, by the same quadratic factor sign. Thus the exact separation into the radial envelope region and the outside strictly convex quadratic is established, with no extra far-center label issue.

## 3. Actual compact convex body with round projection and top facet

Choose R large enough that
   R²>max_{dist(x,X)≤r} ||x||²+(r−ε)²,
which is possible by compactness of the tube. Set
   C=R²/2−r²/2+εr,
   K={(x,z):F(x)≤z≤C}⊂R^{m+1}.
Throughout the closed tube, formula (2) gives F≤q+ε²/2<C by the chosen strict inequality for R. The tube also lies strictly inside the ball B_R because (r−ε)²>0. Outside it F=g, so its sublevel F≤C is exactly ||x||≤R. Consequently the horizontal projection of K is exactly the round closed B_R, and F<C at every point of its interior, with F=C on the boundary sphere. Convexity of F implies convexity of K, and its closed boundedness and nonempty interior follow as in the prior graph-envelope theorem. Its boundary is the lower graph over this ball and the top round facet T={(x,C):||x||≤R}. All lower graph points of the closed tube are strictly below the top.

## 4. Every normal ray is one genuine exposed edge, and apices are exposed singletons

For a unit parameter (u,n)∈U(X), the affine form ℓ_{u,n} satisfies z≥ℓ_{u,n}(x) throughout K because F≥f_ε. Its equality set is precisely the graph-lifted closed radial segment
   E(u,n)={(u+t n, ℓ_{u,n}(u+t n)):0≤t≤r}.              (5)
Indeed equality forces ℓ_{u,n}(x)=f_ε(x)=F(x), so dist(x,X)≤r by the strict outside comparison. There is a unique nearest label by §1. The strict label comparison in (3) forces it to be u. For interior distance >0, equality in the remaining Cauchy bound forces x−u=t n with t=δ≥0; at δ=0 we get the common apex u. Conversely all x of this radial form have nearest u by the actual normal projection, and (2) together with the matching Cauchy equality proves equality of the corresponding graph height. The segment is genuinely affine because ℓ_{u,n} is affine, and its horizontal length is the fixed r>0. Thus (5) is an actual exposed edge, not merely a line segment on a larger face. Different labels u have disjoint horizontal tube pieces, while different unit directions at the same u give different segments sharing only the common apex.

If n=0 (which is always allowed in C_u), the analogous equality set of ℓ_{u,0} is precisely the single apex
   P_u=(u,q(u)).
Indeed the strict label inequality forces nearest u and the value of the radial term is εδ; n=0 can maximize only when δ=0. The outside region cannot give equality either. Thus every P_u is genuinely exposed as a singleton, even when other rays start there.

At every lower graph point with dist≥r, F=g. Its tangent affine minorant to the strictly convex g supports K and vanishes in the height inequality only at that one graph point, since g lies strictly above its tangent at all different x. This includes each junction dist=r, which is a singleton exposed face despite also being an endpoint of an exposed segment from (5). At top rim points the same conclusion already follows from maximizing a horizontal linear functional on the round projection.

## 5. No other positive-dimensional faces and no nonexposed faces

Classify a nonzero exposing linear form a·x+bz. If b>0, every maximizer is on the top plane, giving either the whole round facet (a=0) or one rim singleton (a≠0). If b=0 then a≠0 and its horizontal maximizer is again a unique rim point where F=C. If b<0, the exposed face lies on the lower graph and F is affine on its horizontal projected convex set.

Suppose this last face has positive dimension, and choose a relative interior point x_0 of its projection. It cannot have dist≥r, as the strict quadratic tangent affine minorant touching at x_0 would, by the affine-on-face and relative interior properties, have to coincide throughout this positive-dimensional projected set, contradicting its unique contact. It cannot have distance zero either, because the affine form ℓ_{u,0} gives a likewise unique singleton equality at that apex by §4. Thus 0<dist(x_0,X)<r. The unique nearest u and n=(x_0−u)/dist give a valid affine minorant ℓ_{u,n} touching the graph there. Its difference from F is nonnegative and affine on the whole projected exposed face, with zero at a relative interior point. It therefore vanishes throughout the face. By (5) this face is contained in E(u,n), and, being a face of K contained in another face, is a face of E(u,n). A nontrivial segment has only its endpoints as proper nonempty faces, so the positive-dimensional exposed face equals E(u,n).

For an arbitrary nonempty proper face not assumed exposed, take a relative interior point and expose any supporting hyperplane there; minimal-face uniqueness includes the entire face in the resulting proper exposed face. The exposed faces just classified are singleton points, these segments, and the round top facet (strictly convex in its m-dimensional affine span). The only proper nonempty subfaces of segments or of the round facet are singleton endpoints/boundary points, all already proved exposed individually. Therefore no nonexposed faces occur. All positive-dimensional proper faces are precisely (5) and the top facet. The full body is conventionally exposed by the zero affine form if one wishes to call the improper face exposed; the proper-face conclusion does not rely on that convention.

## 6. Exact face-space topology and compactness

The map U(X)→F_1(K), (u,n)↦E(u,n), is continuous because its two graph endpoints in (5) depend continuously on the parameter and their segment hull depends continuously on the endpoints in Hausdorff metric. It is injective by the exact nearest label and ray direction: different base labels give disjoint tube regions; for the same label, different unit directions have distinct non-apex endpoints and segments. It exhausts F_1 by §5 because m≥2 separates the top facet rank. The compact source therefore maps homeomorphically onto the whole edge space, which is compact.

Moreover the compact unit normal cone bundle U(X) is homeomorphic to the exact distance level {dist(x,X)=r}: the map (u,n)↦u+rn is continuous injective and onto, by §1's actual unique nearest projection at the closed radius. Both are compact Hausdorff. No smoothness of the full corner normal cone bundle is assumed in this argument. For a closed smooth manifold it is the usual unit normal sphere bundle. The higher positive-dimensional proper face spaces are the singleton top facet and emptiness elsewhere; thus all are compact.

Finally the nonextreme points of the lower graph are exactly the relative interiors of the radial segments (5), namely the graph over 0<dist(x,X)<r by uniqueness of the nearest label and ray. Its endpoints at distance zero and distance r are exposed singleton points as proved. This union is relatively open in the full boundary because the entire closed tube is below the top and away from the projection rim, and the distance condition is open. The relative interior of the top facet is also relatively open in the boundary, using F<C on the projection interior. Their union is exactly the nonextreme boundary by the complete face classification. Hence the extreme set F_0 is closed compact.

The exact apex copy X→F_0, u↦P_u=(u,q(u)), is continuous injective and has compact source, giving a homeomorphism onto its image. All other extreme points have horizontal distance at least r from X: positive inner distances are nonextreme and top relative interiors are not extreme; top rim is outside the tube. Thus this apex copy is clopen in the full extreme-point space, separated by a positive horizontal distance from every other extreme point. If X is connected, the copy is one connected component; if it has multiple components, a clopen union. This proves every asserted topology and exposure property.

## Scope
The theorem is exact for the actual face spaces and all exposed/nonexposed faces, and uses the true normal tube with uniform nearest uniqueness. It is stronger than prior homotopy-only realization of extreme sets for smooth manifold targets, but it does not classify possible extreme sets or claim all classical Klee/Collier characterization results are new. The only compactness assumptions on X are the specified smooth embedded manifold-with-faces conditions (for which the earlier quadratic normal estimate was proved), not arbitrary compact sets where nearest point continuation can fail. The case m=1 would have the top facet also of edge rank, so it is deliberately excluded from the exact entire F_1 wording; the rest of the construction still makes sense.
