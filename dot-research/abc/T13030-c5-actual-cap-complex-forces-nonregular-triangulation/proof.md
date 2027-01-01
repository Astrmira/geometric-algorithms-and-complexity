# Actual eight-point ordinary ball-trace complex forcing a unique nonregular four-dimensional triangulation

## Theorems and scope

1. Let P be a finite ordinary R³ stock whose parabolic lifts v_i=(p_i,|p_i|²) are in affine general position in R⁴. The downward closure of its strict exact-three-point ball traces is a straight-line geometrically embedded simplicial 2-complex in R⁴. Moreover, a triangulation of conv(v_i) on those same vertices contains every trace triangle if and only if it contains every edge appearing in at least one such triangle. Equivalently it need only include the repairable missing diagonals, since hull edges already occur. This reduces the extension obstruction to concrete Radon 2/4 circuit sides, not a claim that an extension always exists.

2. There exists an actual affine-GP stock of eight integer sites in R³, with 34 distinct strict exact-three ordinary ball traces, whose lifted trace complex extends to exactly ONE geometric triangulation on the eight given lifted vertices. That triangulation has 14 maximal 4-simplices, and is nonregular. More strongly, its four required non-hull pair edges form a perfect matching and themselves preclude every regular triangulation. Four exact positive Radon-height constraints have a strictly positive integer linear dependence. This is a genuine obstruction to representing all ordinary cap triples as simultaneous faces of one regular lifting, even though their triangles embed without intersections. It is not an obstruction to general nonregular triangulation.

This is minimal in number of vertices for an existing triangulation to be forced nonregular at full dimension4: the classical corank≤2 regularity theorem says all triangulations on at most d+3 points of dimension d are regular (Carl W. Lee, Regular triangulations of convex polytopes, https://www.math.ucdavis.edu/~deloera/MISC/LA-BIBLIO/trunk/LeeCarl/leeregtriang.pdf ; also Santos corank-three paper https://personales.unican.es/santosf/Articulos/Old/corank3.pdf and De Loera–Rambau–Santos, Triangulations, Theorem 5.5.9). This minimality does not rule out a nonextendable trace complex on fewer sites. The eight-site example below is determined by exact rational geometry only. H(16,3) remains unchanged.

## 1. General geometric proper intersection and Radon criterion

A strict ordinary ball trace T is separated from its complement by the affine hyperplane on parabolic lifts given by its circle power (negative coefficient on the squared-norm coordinate for inside-positive sign). For two disjoint trace triangles, each is separated from the other, so their convex hulls disjoint. If two three-element traces share labels, their union has at most5 vertices, affine independence implies their convex hulls intersect exactly in the shared face. The same property follows for their subfaces. Thus the true geometric triangle complex embeds in R⁴, including triangles whose pairs are not all exact ball pairs.

For any sets A,B each spanning a simplex in affine-GP R⁴, their convex hulls meet improperly iff an affine dependence circuit has its two disjoint Radon sides in A and B (or reversed). Forward, subtract convex representations of a point outside the common face, cancel common positive coefficients, then extract a sign-conformal inclusion-minimal dependence; e.g. in the cone of signed homogeneous dependences with fixed signs, an extreme ray is supported on a circuit. Every circuit has exactly6 labels because every5 homogeneous lifts independent. Conversely a circuit with sides in A,B gives an intersection whose unique barycentric representations in each simplex exclude proper shared-face intersection: otherwise both disjoint sides would lie in the common affinely independent face, impossible. All vertices on the strictly convex paraboloid are extreme, so splits can only be2/4,3/3,4/2, never singleton.

If one Radon side equals a strict cap triple T, its convex hull meets complement, contradictory strict separation. Therefore every incompatibility of a 4-simplex U with a cap triangle T has the 2-side e contained in T and its opposite four-label side contained in U. This is the very same certificate that U is incompatible with the edge e. If all trace edges belong to a triangulation, every maximal simplex intersects each cap triangle properly. Since they cover conv(v_i), they cover the entire triangle; finite union of proper faces cannot cover its relative interior, so at least one simplex contains the entire triangle. The converse is immediate. Equivalently a simplex is eligible for the extension iff it avoids all four-label circuit sides opposite two-label trace edges. This equivalence needs actual strict ball triangles, not arbitrary prescribed combinatorial triples.

## 2. Actual integer stock and complete trace family

Use eight sites indexed0,…,7:
0=(-37,97,-11)
1=(64,60,41)
2=(89,-90,82)
3=(-97,-99,-66)
4=(81,45,-46)
5=(-72,-86,-19)
6=(-86,-30,100)
7=(67,91,-74).
Every five augmented vectors (p_i,|p_i|²,1), and every four plus the ordinary pole (0,0,0,1,0), are linearly independent, checked exact integer Bareiss determinants. Thus both original affine GP and lifted GP hold.

Complete exact trace census has 34 triples. All 34 independently have integer ball center and half-integer squared radius with exact strictly signed integer doubled powers in simple-witness.json. The four useful triples and smaller explicit witnesses:
 T=(1,3,5): center(-2,-43,1), 2R²=33492, doubled powers (-8446,362,-610,192,-192,19194,-560,-23192);
 T=(1,4,6): center(10,-9,33), 2R²=29401, powers (-1361,13919,-1005,-29299,1005,-1313,1109,-19995);
 T=(0,2,6): center(-554,93,1000), 2R²=2592356, powers (13504,-13032,13032,-171782,-406934,-13096,504050,-485886);
 T=(0,5,7): center(-92,74,-41), 2R²=57238, powers (48330,-5274,-92334,-3920,-4352,4270,-4228,3920).
Every sign strict; these four suffice for nonregularity.

For exhaustive completeness, write homogeneous vectors H_i=(p_i,|p_i|²,1) and pole H_8=(0,0,0,1,0). A strict ordinary ball trace is a form l with l(H_i)>0 exactly on T, l(H_i)<0 elsewhere, and l(H_8)<0. The closure of each strict chamber is a full-dimensional pointed polyhedral cone (all H span R⁵, so no line). It has an extreme ray through exactly four independent active H_i, because every five independent. Enumerate all four anchors among the nine H, their primitive integer cofactor normals and both signs, reject positive pole value, choose exactly enough finite boundary labels to complete size3. Every such choice is feasible by a rational perturbation assigning the four anchor signs independently (negative for pole if anchored), and small enough to preserve all strict nonanchor signs. Reconstruct ordinary ball center c=-l_xyz/(2l_s), radius squared |c|²−l_const/l_s, verify positive radius and all exact Fraction powers. This gives complete exact list (the integer-center witnesses are independent simple verification, not a substitute for completeness). No floating trace score relied upon.

## 3. No regular triangulation, exact positive relation

The four required diagonals are e₀={1,3}, e₁={4,6}, e₂={0,2}, e₃={5,7}. They form a perfect matching. Each is in one of the actual strict triangles above and each is a non-hull diagonal: exact affine Radon dependence with negative support equal to the pair and positive support four other labels. Primitive signed row vectors r_i on all eight vertices:
 r₀=(303923666,-529436095,201306176,-274502921,144399433,154309741,0,0)
 r₁=(1249345533,11270916661,642964046,4639062134,-10858350029,0,-6943938345,0)
 r₂=(-28688202251,17563759533,-16306127470,3327024258,0,0,13245195901,10858350029)
 r₃=(368999854,62284007,0,874629745,1031871831,-1205438197,0,-1132347240).
Every row annihilates all five homogeneous lift-coordinate columns, verified by exact cofactor computation; positive and negative sums match.

Suppose a regular triangulation on the lifted vertices contains e_i. It arises as lower faces of assigning some heights h. An affine lower supporting form touches precisely the edge endpoints (any lower face of a regular triangulation is exposable by a lower supporting form; for a boundary edge combine a lower facet supporting form with ordinary boundary supports). Opposite four labels then have heights strictly above this same form. Applying r_i to these heights, the affine form cancels, negative entries on endpoints give zero residual, positive entries on the four other labels give strictly positive residual. Thus r_i·h>0 for all four. Yet the exact integer relation
 13089069881352657000 r₀
 + 333292467150148100 r₁
 + 174732209326464830 r₂
 + 1675549180662332400 r₃ = 0
has all coefficients strictly positive (primitive), verified independently by integer arithmetic. Applying to h gives contradiction. This is a four-constraint geometric circuit stress, not a numerical LP status. It excludes any regular triangulation containing the trace complex, even one not necessarily extending the other 30 triangles. Perturbation stability: the four strict ordinary witnesses persist in an open neighborhood; the four row normals in the 3-dimensional dependency space have rank3 with unique positive dependence, also open (provided aff GP). Thus failure of common regular extension is not an isolated degenerate coincidence.

## 4. Exact unique NONREGULAR extension

There are C(8,5)=56 candidate maximal simplices. Every actual Radon circuit (28 six-subsets) is recovered using signed exact integer maximal minors. Among all 56 candidates, exactly20 are compatible with every one of the34 trace triangles, by the criterion in §1. Independently deriving repairable missing pair edges from all circuit sides recovers exactly the same four matched diagonals, and 15 forbidden opposite four-label sides. Removing every simplex containing any of those sides independently gives the identical20 candidates. All requested true trace triangle pairs proper.

The exact complete convex hull has 16 tetrahedral supporting facets, enumerated by normal and support signs (all strict at nonlabels). Coning their non-0 faces to vertex0 gives total volume multiplied by 4!=24 equal to 263035559580; no geometric volume estimate. Enumerate all pairwise compatible subsets of the20 allowed candidate simplices via sorted-index bitmask clique recursion using exact Radon circuit intersection criterion. The exact volume of each simplex is absolute five-row determinant. 19,984 recursion nodes, a unique clique whose total volume equals the hull and whose faces include all34 cap triangles. Since all simplices lie in the hull and intersect properly, equal total volume proves their union is the whole hull (any omitted point would leave a positive-volume relatively open region, or lie in the closure of the covered interior; finite union closed). This is a geometric triangulation on the same eight vertices. Its 14 maximal cells:
 01246,01247,01267,01456,02467,03457,03567,04567,
 12345,12346,12356,13456,23467,34567.
All trace triangles are included, not simply contained as point sets intersecting interiors.

Independent alternate necessary enumeration uses oriented ridge closure, not clique compatibility: each original hull tetra must have exactly one incident maximal 4-simplex; each used non-hull tetra has two with opposite geometric sides. Starting from one fixed hull tetra, branch only across an open inner tetra, choosing one with fewest allowable extensions; any full geometric triangulation has connected dual and thus appears by this procedure. There are just15 nodes, one closed candidate, same14 maximal cells and same volume. This alternative is a necessary superset test (does not itself infer all pairwise proper intersections; those proved by first exact checker). All34 simple integer sphere witnesses independently distance-checked in this replay. Hence uniqueness and nonregularity have separate exact proofs.

## 5. Structural interpretation and open conjecture

A natural idea was to transfer all cap triples into a single regular triangulation, thereby using regular/convex-topological methods on their full trace hypergraph. It fails sharply even with eight actual 3D points: cap compatibility can force a noncoherent triangulation, and the height obstruction arises from a global positive linear relation among locally valid repair diagonals. A weaker independent conjecture is that for every affine-GP parabolic stock, its complete cap-triangle complex extends to some geometric triangulation on the same vertices (not necessarily regular). The example supports neither proof nor a universal claim. This is a concrete falsifiable geometric extension question; stronger asymptotic conclusions about H(16,3), and its relation to triangulation topology, would require more. We separate the conjecture from the exact counterexample theorem.
