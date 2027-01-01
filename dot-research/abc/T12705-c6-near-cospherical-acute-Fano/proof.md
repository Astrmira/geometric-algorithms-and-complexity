# C6 — near-cospherical regular lift and uniformly acute degree-three Fano block

## General theorem

Let U be a finite stock of distinct points on the unit sphere S² in R³, with arbitrary real heights h_i. Suppose a selected triangle system T consists of noncollinear triples each of which admits a strict affine lower support in the lifted stock: for every triangle e, there exist c_e∈R³,b_e∈R with
    h_i−2 c_e·u_i=b_e for i∈e,
    h_i−2 c_e·u_i>b_e for i∉e.
If T is linear and each site belongs to at most three triangles, then its 4-uniform private-contact expansion (one additional unique label per triangle) is uniformly acute-realizable by actual strict empty-sphere tetrahedra. In fact, as the angular bound tends to zero, the selected sphere centers can all converge to 0 and their radii to the common value 1. This is asymptotic equality of radii, not exact equality.

The same radial-lift mechanism directly applies to any selected nondegenerate tetrahedron system with strict lower supports on a spherical 3D weighted stock: no degree restriction is needed for that direct (already four contacts) construction. The degree-three and linearity restrictions in the triangle theorem are used in the private-patch step.

The Fano Steiner triple system admits such a spherical weighted strict-triangle stock (exact coordinates and weights below). Consequently there is a genuine non-articulation **degree-three Fano tetrahedral block with simultaneous arbitrarily acute incident normals**, unlike the previous certificate of ordinary, not necessarily acute, Fano realization. By the one-site wedge closure lemma it can be attached anywhere in the uniformly acute block class. This is a concrete finite positive and general conditional route, not universal degree-three closure or exact common-radius Fano.

## Radial perturbation converts strict weighted supports into actual almost-congruent spheres

For epsilon>0 set
    p_i(epsilon)=(1+epsilon h_i/2)u_i,
    H_i(epsilon)=(||p_i(epsilon)||²−1)/epsilon
                =h_i+epsilon h_i²/4.
The normalized lifted stock (p_i,H_i) tends to (u_i,h_i). For each selected triangle choose a strict support at epsilon=0. Because the three u_i are affinely independent, the two equality constraints in the slope c can be solved continuously for all small epsilon, keeping its normal-line parameter in a bounded open interval around the original support. In detail, for e={i,j,k} put a=p_j−p_i,b=p_k−p_i,n=a×b and
    v=( (H_j−H_i)(b×n)+(H_k−H_i)(n×a) )/(2||n||²),
    c=v+t n,
    b_e=H_i−2 c·p_i.
The equality holds exactly at the three p labels, and all other H_l−2c·p_l−b_e remain strictly positive for all sufficiently small epsilon and t in a bounded open neighborhood of the chosen strict parameter. Finite supports are handled simultaneously.

For a tetrahedron e, use its three independent differences and solve the three linear slope equations; the unique solution varies continuously, so its strict supports persist too.

Set the physical center C_e(epsilon)=epsilon c and radius squared R_e²=||C_e−p_i||². A direct expansion gives
    ||p_l−C_e||²−R_e²
     =epsilon [H_l−2c·p_l−b_e].
Thus all designated tetrahedra (if four labels) are actual strict Delaunay tetrahedra with all centers→0, all radii→1. At every shared site, the inward vectors C_e−p_i converge to −u_i (or after normalization), implying every incident pair angle→0. This is a real geometric consequence of the normalized lifted-height perturbation, not a claim about arbitrary non-spherical weighted stock.

For triangle systems choose parameters t from the bounded feasible intervals to additionally ensure independent incident center vectors, allowing private completion as in ../T12655-c6-delaunay-triangle-private-Fano/proof.md. Here this generic choice must hold along the radial limit. First make the unit base points generic within their unit-sphere manifold and, if desired, rational by the standard stereographic parametrization; also make weights and original feasible support parameters rational. These may be arbitrarily small perturbations because strict weighted supports are open in the spherical coordinates and heights by the explicit slope formula. At a unit base point p of a triangle through p, the relative center-line plane for actual spheres has orthogonal vector
    M_e=||b||² a−||a||² b.
For spherical triples this vector lies in p^perp, since p·a=−||a||²/2 and p·b=−||b||²/2. It is nonzero and its direction is not constrained to a single line: rotating the two other unit-sphere sites about p rotates M_e freely in p^perp. For any two different incident triangles the other label sets are disjoint by linearity, so the two M directions are generically nonparallel in the spherical coordinate manifold. Equivalently the pair-plane condition is a nontrivial analytic (indeed rational in local stereographic charts) zero condition; using finite independent site perturbations avoid it at every shared site. Hence all their two-dimensional relative-center spans are distinct at epsilon=0, and remain distinct for all small positive epsilon. Any two center-line spans give full R³; using the multilinear/Rado argument, for each fixed epsilon the bounded open choice intervals contain a selection of parameters making all incident vectors independent (degrees ≤3). They can be rational for rational epsilon and rational base data. All physical centers still converge uniformly to 0 because these parameter neighborhoods were bounded.

For each chosen triangle sphere, its shared p normal vectors are independent and at most three incident spheres. Its tangent plane at p therefore has a direction h pointing strictly outside each other incident sphere, as in the previous private expansion theorem. The rational sphere chord formula generates a private point on a nonempty exposed patch outside every other selected sphere and off its triangle's plane. The private-point insertion does not change any chosen sphere. Thus the arbitrary acute angles at old shared sites are unaffected; private sites have degree1. Finish by arbitrarily small rational general-position perturbation preserving all strict signs, nonzero tetra volumes, and the desired angle tolerance, if needed. This proves uniform acute realizability and the common radius limit.

## Exact Fano spherical weighted bank

Use seven rational unit vectors obtained by inverse stereographic coordinates
    u_i=(2a_i,2b_i,1−a_i²−b_i²)/(1+a_i²+b_i²)
where (a_i,b_i) are the following integer pairs divided by 1000:
    (-905,1248), (1182,-1114), (431,-627),
    (217,1005), (886,547), (1178,-1978), (-363,-251).
Heights (divided by 1000):
    -907,-153,-189,-578,537,500,180.
The seven triples and t parameters for the strict weighted support formula above:
    016 : 2/5
    023 : 1/20
    045 : 7/2
    124 : -2
    135 : -25/4
    256 : -2
    346 : -4.
Their 21 label pairs are all distinct, giving the Fano Steiner triple system. The standalone checker verifies seven exact unit norms and all 49 weighted support signs, with equality at the three intended labels and strict positive elsewhere.

At epsilon=1/1000 and 1/10000, retain precisely the same rational t parameters in the normalized lifted formula (no numeric optimization). Check all 49 original sphere powers, seven triple normal determinants, 21 incident angle inequalities (positive dot and sin²<1000 epsilon²), and insert seven rational private contacts by solving tangent direction h and sphere chord perturbations. Independently recompute the seven circumcenters from the final four labels by Gaussian equations and check all 98 final sphere powers. Both banks have 14 genuine sites and 7 actual tetrahedra. Their maximum squared sine of an incident angle is bounded by the exact scaled floors in control.json: about 1.20669519e−4 at epsilon=1e−3 and 1.201170e−6 at epsilon=1e−4. The finite controls illustrate, rather than substitute for, the arbitrary-epsilon analytic theorem.

Scope: selected actual tetrahedral facets after stereographic lifting, not exactly the full Delaunay triangulation, no universal claim for arbitrary linear degree-three incidence or exact common radius at finite epsilon.
