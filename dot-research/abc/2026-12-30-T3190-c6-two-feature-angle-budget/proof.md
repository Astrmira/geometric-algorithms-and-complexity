# Two nonlinear coordinates: sharp exposed-line incidence, projected facet interiors, and a global 4D angle/fatness budget

This note has two connected parts. The first is a general finite-dimensional convex dependence argument using only **two** extra coordinates, valid for arbitrary nonlinear functions on a finite stock. The second applies it to actual 4-polytopes and gives an exact intrinsic angular identity (also independently proved by spherical polygons and Euler's formula), yielding a shape-sensitive global facet-transversal bound. None of the shape bounds is claimed to control all 4-polytopes by a uniform constant independent of shape.

## 1. Two-feature exposed-set incidence theorem

Let P be a finite labeled stock of N source vectors x_i in any real vector space of finite dimension, and attach two completely arbitrary real features F_i,G_i. The lifted stock consists of (x_i,F_i,G_i). Consider any family C of incomparable strictly exposed label sets: for each A∈C there is an affine score on the lift, zero at exactly the labels in A and strictly positive at all labels outside A. Incomparable means no one of these sets is contained in another, as holds for distinct actual polytope facets.

Call an incidence (i,A) *source-interior* if i∈A and

x_i ∈ relint conv{x_j : j∈A minus {i}}.

Then the total number of source-interior incidences is at most 2N; in fact each source label has at most two such incidences.

### Proof

Fix i and all sets A for which it is a source-interior incidence. Relative-interior membership in a finite convex hull permits a convex representation with strictly positive weights on **all** the other labels of that set:

x_i=Σ_{j∈A minus i} θ_j x_j,   θ_j>0,   Σ θ_j=1.

For completeness, the average of all those vectors is itself in their relative interior. Extend the ray from this average through x_i a little further within the hull, then write x_i as a convex combination of that extended point and the average, giving every original label positive weight. The all-identical-vector case is immediate. This proves the needed positive representation even when some other source labels are not extreme.

Define the two-dimensional residual vector

z_A=Σ_{j∈A minus i} θ_j (F_j,G_j) − (F_i,G_i).

All affine functions of the source coordinates cancel in this combination. Write h_T for the two extra-coordinate coefficients of the strict support score of another set T∈C containing i. Then h_A·z_A=0. For T≠A, incomparability gives at least one j∈A minus {i} outside T; its score for T is strictly positive, and its weight θ_j is strictly positive. All other scores are nonnegative and the score at i is zero. Thus h_T·z_A>0. We have a finite collection of vectors in R² for which each vector has a linear functional zero on itself and strictly positive on all the others.

Such a collection has size at most two. If any vector is zero, any other one's strict positivity on it would be impossible. Otherwise, fixing one available supporting functional shows their positive cone is pointed: its zero part under that functional lies in the single positive ray of its own vector, because every other generator is strictly positive. A pointed cone in R² has at most two extremal rays, and each uniquely isolatable vector must occupy one of them, with no other vector on that ray. Hence at most two incidences at i. Summing completes the theorem.

This proof uses neither polynomial structure of F,G nor any geometric restriction on the source vectors. It also works if the retained source coordinates are any collection of fixed affine functions of an underlying stock, since such coordinates cancel under any source affine dependence.

## 2. Sharp exposed real-line incidence bound and the DHJ consequence

Take distinct source points P. For each strictly exposed real line support L (zero set exactly all r_L≥3 source labels on that line, all other stock labels strict), all but the two extremal line labels lie in the relative interior of the convex hull of the remaining line labels. Distinct such line sets are incomparable, since two distinct lines share at most one source point. Thus the general theorem gives the stronger absolute bound

Σ_L (r_L−2) ≤ 2N.

The constant 2 is asymptotically sharp. On an ordinary k×k grid, lift by the two extra features F=x²,G=y². The scores (x−a)² and (y−b)² show all horizontal and vertical k-point lines are strictly exposed. Their total mass is 2k(k−2)=2N−4k. In [k]^H, H≥2, choose two linear hash coordinates separately encoding all positions except coordinate 1 or except coordinate 2, using an integer radix >k. Their squared features strictly expose all fibers varying coordinate 1 or coordinate 2, giving 2N/k distinct k-lines and the same asymptotically sharp mass 2N(1−2/k).

In particular, in the full density-Hales–Jewett word stock [k]^H, if one tries to lift each word using any fixed affine projection coordinates and **only two arbitrary further features**, the number of complete combinatorial lines that can be isolated by strict support is at most 2k^H/(k−2). This also has a transversal of size at most that number (choose one label per line). Thus for growing richness k, this architecture cannot provide a near-one transversal from the strictly isolated line family, even if the two nonlinear features are not quadratic or continuous. It does not rule out lifts with three nonlinear coordinates, such as the Dobbins–Lee five-dimensional construction, or non-affine source embeddings using more nonlinear degrees of freedom.

The result is strictly stronger than the strict two-quadratic-pencil rich-line bound, and does not need its sweep analysis. **It does not extend to weak support where extra zero labels outside the target line are permitted**, because then the cross-residual inequality used above need not be strict. The weak quadratic-pencil bound of c6-quadratic-pencil-rich-line-obstruction remains separately useful for thin-limit transfers.

## 3. Arbitrary 4-polytopes: projected interior facet incidences

Let Q be a full-dimensional 4-polytope on N vertices. Choose any rank-two affine projection π into R² and two complementary coordinates so that the full ambient four coordinates are an invertible affine combination of the two projection coordinates and these complementary coordinates. Regard the latter two as arbitrary F,G. Distinct actual facets form an incomparable family of strict exposed label sets. Applying Section 1 proves

Σ_facets F #{v∈V(F) : π(v)∈relint conv π(V(F) minus {v})} ≤ 2N.

This holds for every fixed projection, including nongeneric cases where projected facet dimensions drop or projection coordinates coincide.

As a second angular interpretation, use a uniformly random orthogonal projection onto a two-plane. For each fixed 3-dimensional facet F, the kernel direction inside its affine direction space is almost surely a single uniformly distributed unoriented line; this follows by rotation invariance within that 3-space. The projected vertex π(v) lies in the interior of π(F) iff this kernel line through v enters the relative interior of F, equivalently one of its two unit directions is in the interior of the facet tangent cone at v. Indeed linear projection maps relative interior of a convex body to relative interior of its image; conversely an interior point of F on that kernel line projects to an interior image. Let ω_F(v) be the spherical area (steradians) of this pointed tangent cone in the facet's three-dimensional affine space. Both directions cannot lie in its interior, so the projection-interior event has probability 2ω_F(v)/(4π). Such an interior projected point belongs to the relative interior of the convex hull of the other projected vertices (removing an interior point does not change their convex hull). Taking expectations of the preceding incidence bound gives

Σ_F Σ_{v∈F} ω_F(v) ≤ 4π N.

This probabilistic proof uses no simpliciality or uniform facet shape assumption.

## 4. Exact angle identity, including its deficit

The preceding angular inequality is in fact part of an exact **per-vertex identity**. Let e be an actual edge of Q. Its normal cone N_Q(e) lies in the three-dimensional linear space orthogonal to the edge. Write ν_e for its spherical solid angle (steradians).

For a facet F containing e, let θ_{F,e}∈(0,π) be the usual interior dihedral angle of the 3-polyhedron F along that edge; its exterior angle is π−θ_{F,e}. At a vertex v∈F, the intersection of the facet's tangent cone with its unit S² is a convex spherical polygon, whose vertices correspond to edges of F at v. Its interior angles are the θ_{F,e} (intersection of the two incident facet planes at the edge ray), so spherical Girard formula gives

ω_F(v)=Σ_{e⊂F,e∋v} θ_{F,e} − (d_F(v)−2)π,

where d_F(v) is the degree of v in the 3-dimensional facet's own edge graph.

At e, take the transverse three-dimensional tangent cone obtained by quotient along the edge direction. Its unit S² link is a convex spherical polygon; its sides correspond to facets F containing e and have lengths θ_{F,e}. If its perimeter is P_e, then

P_e=Σ_{F∋e} θ_{F,e}=2π−ν_e.

The last equality is the elementary spherical polar-polygon identity: the dual normal polygon has interior angles π minus the primal side lengths; Girard gives area 2π minus the primal perimeter. Both cones are pointed/full-dimensional in the transverse 3-space, as e is an exposed one-dimensional face and Q is full-dimensional, so the spherical links are bona fide convex polygons in open hemispheres. The formula also follows by small perturbation if one writes redundant constraints; only actual facets/ridges are counted.

Now fix a vertex v of the original 4-polytope. The combinatorial 3D vertex figure at v has V_v vertices = original edges at v, E_v edges = original 2-faces at v, and F_v faces = original facets at v. In each link face corresponding to F, its number of vertices is d_F(v). Thus Σ_{F∋v}d_F(v)=2E_v (edge-face inc count of the vertex figure). Summing the Girard areas at v and the perimeter formula for each incident edge gives

Σ_{F∋v}ω_F(v)
 = 2π V_v−Σ_{e∋v}ν_e−2π E_v+2π F_v
 = 4π−Σ_{e∋v}ν_e,

by planar Euler V_v−E_v+F_v=2.

We obtain the exact per-vertex equality

**Σ_{F∋v}ω_F(v)+Σ_{e∋v}ν_e=4π,**

and globally (each edge counted at both endpoints)

**Σ_F Σ_{v∈F}ω_F(v)+2Σ_eν_e=4πN.**

This is consistent with general conic Gauss–Bonnet angle laws; the displayed proof uses only 3D spherical polygon facts and Euler's formula, not a higher-dimensional angle theorem. In particular each ν_e≥0 and Σ_eν_e≤2πN. Very many actual edges force their average transverse normal-cone solid angle to be small. This cannot alone bound richness; angular mass can become arbitrarily small in nearly flat geometry.

## 5. Global shape-sensitive facet bound and uniform-fat independent sets

For a genuine 3-dimensional facet F of any full-dimensional 4-polytope, let r_F>0 be its inradius (in its own affine 3-space), and D_F its Euclidean diameter. Choose an inball of radius r_F and center c. For each vertex v of F, its tangent cone contains the cone from v to that ball, of half-angle arcsin(r_F/|v−c|). All points of the ball are in F; the ball point farthest from v gives |v−c|+r_F≤D_F. Since r_F≤D_F/2, the following lower bound is valid:

ω_F(v) ≥ 2π(1−sqrt(1−(r_F/(D_F−r_F))²))
         ≥ π (r_F/(D_F−r_F))²,

using 1−sqrt(1−x)≥x/2 for 0≤x≤1. Hence the exact global angle budget implies

**Σ_F |V(F)| (r_F/(D_F−r_F))² ≤4N,**

and in particular the slightly weaker simpler sum Σ_F |V(F)|(r_F/D_F)²≤4N.

Consequences:
- For any r≥4 and γ>0, the number of actual facets having at least r vertices and r_F/D_F≥γ is at most 4N/(rγ²). These fat-rich facets have a strong transversal of that size (choose one vertex per facet). Therefore a superlinear family of growing-richness facets cannot be uniformly fat. This is true for any ordinary or inscribed 4-polytope.
- If every facet has ratio r_F/D_F≥γ, then the entire facet hypergraph has an independent set of linear size, even allowing all simplex facets. More generally if every facet has ≥s vertices (s≥4), the number of facets is ≤4N/(sγ²). Include vertices independently with probability p, then remove one from each entirely selected facet. Expected retained size is at least N[p−4p^s/(sγ²)]. With p=(γ²/4)^(1/(s−1)) this yields

  α(Q) ≥ (1−1/s)(γ²/4)^(1/(s−1)) N.

  For s=4 the coefficient is (3/4)(γ²/4)^(1/3). Thus no uniform-fat sequence can have transversal ratio tending to one. This is a shape-sensitive restriction rather than a universal linear independent-set theorem: thin facets are not covered by a fixed γ.

The exact deficit identity also points to thin-geometry and small normal-cone regimes as the necessary setting for any attempted superlinear rich-facet construction.

## 6. Independent controls

line-check.py exhausts all actual rich lines on finite integer stocks in dimensions 2,3,4, computes exact positive barycentric midpoint residuals for arbitrary feature values and the two-square controls, tests the unique-zero directional condition by integer/fraction signs, and counts every eligible rich-line interior incidence. Its explicit hash-square constructions independently check all strict support scores (every zero set exactly a fiber), including nonplanar source grids. The arbitrary random-feature controls test a necessary condition only, not claim all eligible lines are realizable.

poly-check.py enumerates exact actual facets of eight true 4D stocks via integer homogeneous-row cofactors and all outsider signs. These include simplex, hypercube, cross-polytope, cyclic moment, product triangular/pentagonal polygons with genuinely nonsimplicial facets, and rational spherical stocks. Thirty-six rank-two rational projections per stock (including axis and random projections) then independently test relative interior of every projected facet-minus-one hull by exact planar convexity, count every incidence and verify the per-vertex cap two. For an additional numerical angular check, every actual tangent and edge normal cone is reconstructed from the exact facet inventory, triangulated on S², and its solid angle evaluated numerically; all per-vertex identities agree to ≤4×10^−14. This latter check is floating cross-validation, not a replacement for the exact analytic identity.

There are immediate exact angular controls without numerical evaluation: on a 4-cube each incident facet tangent cone and each incident edge normal cone is an octant of angle π/2, and eight such incidences at a vertex give 4π. More generally for the product of any two convex planar polygons, at a vertex there are two incident facets of each type, with tangent solid angles equal to the interior turn angle of the other polygon. The incident edge normal-cone solid angles are the corresponding exterior turn angles. The per-vertex sum is 2(θ_1+π−θ_1)+2(θ_2+π−θ_2)=4π exactly, including arbitrarily rich non-simplex prism facets. This verifies the identity in an infinite exact physical family.

All polynomial/nonpolynomial incidence theorems and angle/fatness statements above are mathematical deductions independent of these finite controls.