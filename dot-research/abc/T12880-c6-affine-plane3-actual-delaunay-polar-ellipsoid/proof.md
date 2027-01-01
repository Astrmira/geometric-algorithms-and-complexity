# C6 — AG(2,3) saturated degree-three actual Delaunay realization via polar ellipsoid

## Major finite theorem

The smallest fully saturated linear 4-uniform degree-three tetrahedral system is realized by **actual strict empty-circumsphere tetrahedra in R³**, not merely proper straight or weighted-regular geometry. This is the dual incidence of the affine plane AG(2,3): 9 owners, 12 site labels (every label belongs to exactly 3 tetrahedra, no private labels), each owner contains 4 labels, every two owners intersect in exactly one label. Its owner graph is complete K9. The explicit rational stock below has all 9 selected tetrahedra nondegenerate, all 108 sphere power signs exact (36 intended zeros, 72 strict nonincident positives), and full global general position (495 affine four-determinants and 792 lifted five-determinants nonzero).

This is a genuinely fully degree-three and no-private/non-articulation positive, unlike the earlier private-expanded Fano and mixed degree-two/three ledger constructions. It resolves the specific minimal saturated AG(2,3) test case. It does **not** prove all linear 4-uniform max-degree-three families, the sparse coherence conjecture, arbitrary Hales–Jewett constructions, or simultaneous arbitrary acute/common-radius geometry for this AG3 case. The old proper bank with eight-row Farkas noncoherence remains valid at its different fixed coordinates; the new proof re-realizes the same abstract incidence in a completely different metric stock.

## 1. General polar-ellipsoid-to-Delaunay transfer

Let P be a full-dimensional convex 4-polytope with owner vertices p_i, translate a fixed strict interior point p0 to origin, and write v_i=p_i−p0. In the normalized inward dual chart let
    K={y∈R⁴: 1+y·v_i >=0 for every owner i}.
This is the negative polar of P−p0 under the inward sign convention, a compact convex 4-polytope with 0 strictly inside. Each facet F of P has inward affine support l_F, positive at nonfacet vertices, and produces exactly the vertex
    y_F=(spatial normal of l_F)/l_F(p0)
of this polar chart. Its inequalities vanish exactly on original owner facet labels. In particular a selected triangular ridge of a simplicial 4-polytope (a genuine 2-face) belongs to two distinct tetrahedral facets F,G and corresponds to their dual edge [y_F,y_G]. At a strict interior point of that segment, the owner equalities are exactly the three labels of their intersection, because the normalized inward supports are nonnegative and the convex combination uses both with positive weights.

More generally suppose each desired site a is assigned a distinct point y_a of K at which exactly its prescribed incident owner inequalities vanish. Assume all these y_a lie on a nondegenerate ellipsoid
    ||M(y−c)||²=L>0
with invertible real 4×4 matrix M, center c. Also assume there is another ellipsoid point y_infty in the strict interior of K (where every owner inequality is strictly positive). Map the ellipsoid affinely to the unit 3-sphere by
    u(y)=M(y−c)/sqrt(L) ∈ S³.
Owner i's normalized inequality on the sphere becomes
    l_i(u)=b_i+a_i·u >=0,
    b_i=1+c·v_i,
    a_i=sqrt(L) M^(−T) v_i.
It vanishes at the intended site directions u_a precisely and is strictly positive at all other selected directions. The direction u_inf=u(y_infty) satisfies l_i(u_inf)>0 for every owner. It differs from every selected contact direction, since those lie on at least one owner boundary.

Stereographically project from u_inf into its tangent-orthogonal 3-space (identified isometrically with R³):
    X(u)=(u−(u·u_inf)u_inf)/(1−u·u_inf).
The denominator is strictly positive for all selected directions. Conversely
    u=(2X+(||X||²−1)u_inf)/(1+||X||²).
Write a_i^perp=a_i−(a_i·u_inf)u_inf and d_i=b_i+a_i·u_inf>0. Substitution gives the exact identity
    (1+||X||²) l_i(u)/d_i
      = ||X||² + 2(a_i^perp/d_i)·X +(b_i−a_i·u_inf)/d_i.
The right side is a sphere power, with center C_i=−a_i^perp/d_i and squared radius
    R_i²=||C_i||²−(b_i−a_i·u_inf)/d_i.
It vanishes at every intended contact and strictly positive at every nonincident contact because all factors divided/multiplied are positive. Each intended owner with ≥2 distinct contacts has positive squared radius, as a sphere of zero or negative radius cannot contain them. If the selected four contact coordinates of each owner are affine independent, this is its unique circum-sphere and all the desired tetrahedra are actual strict Delaunay. The nondegeneracy is an additional checked condition, not automatically inferred from ellipsoid crossing.

This proof is an explicit stereographic realization of the Lorentz/projective transfer: in the original dual homogeneous coordinates the ellipsoid quadratic form has signature (4,1), and its interior polar point supplies the positive projection pole. It avoids any assumption that all ridge dual edges lie in the same 3D weighted-slope chart or that an ordinary 3D sphere can stab those segments.

A simple sufficient way to find y_infty is available when an ellipsoid crosses a polar edge with both strict signs. Pick points y_−,y_+ on that edge with negative and positive ellipsoid power. Shrink both toward 0 by the same sufficiently small amount. Then every owner inequality becomes strictly positive at both points because
    1+(1−delta)y·v_i = delta+(1−delta)(1+y·v_i)>0.
The strict ellipsoid signs persist under sufficiently small shrink. The segment between these shrunken points lies entirely in the strict interior of K and has an ellipsoid point by continuity, which serves as y_infty.

## 2. Exact polar ellipsoid certificate for AG(2,3)

Use catalog type index 14 of the primary rational inscribed 9-vertex neighborly 4-polytope bank of Moritz Firsching, cited and independently classified for this incidence in ../T12855-c6-affine-plane3-dual-neighborly-catalog/proof.md. Source coordinate data: https://raw.githubusercontent.com/mo271/polytope-data/main/inscribe/neighborly/neighborly9_4inscribed.txt ; GitHub blob SHA be0a680cb1535d534515dcaeb10564420fff2075. The checker embeds precisely the rational nine-point row and its 27 exact facets, uses p0 equal to the centroid of all nine original vertices, and computes every inward normalized polar facet vertex via independent exact integer homogeneous minors. All 27×9=243 polar signs are checked: precisely four incident zeros and strictly positive for every other owner, each normalized inward covector.

The twelve selected dual triangles in this labeling (site order) are
    [0,1,6], [0,2,3], [0,4,5], [0,7,8],
    [1,2,4], [1,3,7], [1,5,8], [2,5,7],
    [2,6,8], [3,4,8], [3,5,6], [4,6,7].
They are a labeling of the AG(2,3) line system. Every pair of owners occurs in exactly one triple and each owner occurs four times. The checker verifies each is incident to exactly two of the catalog tetrahedral facets, giving 12 genuine dual edges. The following ellipsoid parameters are all rational integers divided by 10^8:
    M =
      [ 24442356,         0,        0,        0 ]
      [-22613438,  25714170,        0,        0 ]
      [ -2529224,   4490990, 45552427,        0 ]
      [ -6193304, -16015947, 59414215, 15331764 ]
    c = (-178652382,-454036609,-199378401,-363207044)
    L = 551380351.
M is invertible (lower triangular with strictly positive diagonal); L>0.

For each of the twelve open polar edges parameterized y=p+t q with 0<t<1, its ellipsoid power is
    A t²+B t+C,
    A=||M q||²>0,
    B=2 M(p−c)·M q,
    C=||M(p−c)||²−L.
All coefficients are exact rational. The checker verifies its minimum on [0,1] strictly negative and its maximum strictly positive, then moves endpoints into the open parameter interval preserving signs and bisects an opposite-sign bracket 210 times using rational arithmetic. This produces a certified real algebraic root in the open edge (the actual equation root is used, not the approximate midpoint; rational brackets enclose it). These brackets are sufficiently narrow to verify all intended-dual strict missing-owner support signs with 70-digit outward-rounded BigInt rational interval arithmetic. The chosen root is transverse because a strictly negative and positive bracket gives a simple crossing root of this strictly convex quadratic.

The interior pole is constructed exactly by the shrink step in §1 on the first selected edge: rational inside/outside bracket points, a sufficiently small common rational shrink toward 0 preserving power signs, all 18 owner inequalities at the two shrunken endpoints strictly positive. Rational bisection encloses an ellipsoid intersection inside their segment. It has every owner inequality strictly positive, as independently interval-verified. For all twelve selected u_a, the stereographic denominator 1−u_a·u_inf is explicitly certified strictly positive, so no selected covector equals the pole.

Using the formulas of §1, the checker computes all nine true algebraic sphere powers in the u_inf-perpendicular tangent space, verifies 9 positive pole coefficients, 9 positive squared radii, 72 strictly positive missing-site sphere signs, 36 analytically intended exact zero power enclosures, and 9 strictly positive Gram determinants of the three independent tetrahedron differences (true nonzero affine tetra volumes). This is an independently certified real algebraic AG3 actual Delaunay stock, not a near solution.

## 3. Explicit rational actual tetrahedral bank, independently exact from coordinates

For an especially simple final certificate independent of the polytope and ellipsoid derivation, take a real orthonormal basis of u_inf^perp obtained by projecting coordinate axes and Gram–Schmidt, compute the above true algebraic contact coordinates in that basis with outward-rounded intervals, then rationalize to common denominator 10^12. The resulting twelve points (integer numerators, site indices 0,...,11) are:
    (303784310543215, 31118781384549, 395546157384379)
    (422736348397,-116234394084,741720427883)
    (-2681418820052,-3359275947015,-6190224569816)
    (-121554072127,549369344919,1000611000060)
    (-179384834151,191755214534,-495280662705)
    (-1134875192163,1220060180230,401705069558)
    (1443721000437,405185562506,2040326064196)
    (-109705645294,-158212189453,-653071631937)
    (1033932560919,325361133841,1379474281630)
    (-1809621810144,1824229703576,821953849700)
    (-122373165467,-163470670773,-677471987078)
    (-200923320096,108284264891,-594451209435).
The nine selected tetrahedra, ordered by owner, are
    [0,1,2,3], [0,4,5,6], [1,4,7,8],
    [1,5,9,10], [2,4,9,11], [2,6,7,10],
    [0,8,10,11], [3,5,7,11], [3,6,8,9].
They are the dual line incidence of AG(2,3); owner permutations from the catalog mapping in the previous packet identify them with the earlier same abstract saturated system.

The rational checker independently recomputes every actual circumsphere sign from these twelve integer-coordinate points by integer Cramer coordinates, without relying on any rounded original sphere parameters or on the analytic transfer. For ordered four contacts p_0,p_1,p_2,p_3 put a=p_1−p_0,b=p_2−p_0,c=p_3−p_0, d=2 det(a,b,c) and
    N=||a||²(b×c)+||b||²(c×a)+||c||²(a×b).
Then actual center minus p_0 is N/d, and for any point p_0+z, its power sign is the sign of
    d||z||²−2N·z
after orienting d>0 (negate N together with d if needed). This verifies all 108 signs exactly; all 9 d are nonzero. The full stock's 495 four-point affine determinants and 792 five-point lifted sphere determinants are also nonzero. Thus one may independently use only this finite integer bank and Cramer sign test to validate the final AG3 Delaunay theorem.

Inverse stereographic lifting of this rational general-position stock gives twelve vertices in an actual inscribed simplicial convex 4-polytope containing precisely these nine designated tetrahedral facets among its selected family; extra actual facets are allowed. This is the fully saturated finite degree-three positive. We make no universal degree-three or global acute/constant-radius claim from it.
