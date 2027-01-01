# C6 — isotropic quadratic envelope bridge to near-common-sphere Delaunay geometry

## Bridge theorem

Let H be a finite linear 4-uniform hypergraph with site degrees ≤3. Give every owner E a real isotropic quadratic function on R²,
    q_E(x,y)=A_E(x²+y²)+B_E x+C_E y+D_E.
Suppose for every site a with nonempty incident owner set I_a there is a point t_a∈R² where precisely those owners attain the minimum, all others strictly larger, and the |I_a|−1 gradient differences of their functions relative to one of them are linearly independent at t_a. (Degree1 has no gradient condition.) This is an open transverse encounter condition, not merely equality of scores.

Then H has an actual strict empty-sphere tetrahedral realization with every sphere center tending to a single common point (taken 0) and every radius tending to the common value 1, along a family with arbitrarily small simultaneous incident normal angles. In particular this is a sufficient purely planar quadratic-envelope formulation of uniformly acute Delaunay realization. The same theorem can be stated directly for affine functions on S² rather than planar quadratics. It is not claimed necessary for all uniformly acute realizations; a first-order normalized common-sphere limit could degenerate.

## Planar-to-spherical equivalence of envelope models

Use the rational inverse stereographic map
    u(x,y)=(2x,2y,1−x²−y²)/(1+x²+y²).
Then q_E/(1+x²+y²) is precisely an affine function of u:
    L_E(u)=b_E−2 c_E·u,
    b_E=(A_E+D_E)/2,
    c_E=(-B_E/4,-C_E/4,(A_E−D_E)/4).
The positive common denominator preserves strict minimizer and equality signs; at an equality point the rank of gradient differences is unchanged by that denominator and the stereographic local diffeomorphism. Conversely any affine L_E on S² is obtained from an isotropic quadratic after multiplication by this denominator. One may use any stereographic pole not among the finitely many designated transverse directions.

Thus we start with spherical directions u_a on S² where exactly I_a minimize, and the s−1 differences have rank s−1 on tangent space T_(u_a)S², s=|I_a|≤3.

## Generic independence of all owner direction quadruples

Work in a sufficiently small open neighborhood of all affine function coefficients. At each of the finitely many site encounters, the strict margin and transversal rank persist; the implicit function theorem supplies a local real-analytic parametrization of the encounter set on S² by these coefficients and 3−s additional local parameters. At degree1 these parameters vary the point in an open patch, at degree2 on a local arc, at degree3 no additional parameter is needed (the isolated local triple point continues analytically). Choose local product charts.

For any fixed owner E, its four site variables can have their direction quadruple made generically affine independent. Fix coefficients of L_E and all spatial slopes c. For one of E's labels a, we may prescribe any nearby sphere point v_a and adjust the constant b_F of each other owner F∈I_a\{E} to
    b_F' = L_E(v_a)+2 c_F·v_a.
This gives equality at v_a exactly. The other-owner sets for the four labels of E are disjoint, because two different owners sharing two sites would contradict linearity. Therefore these small adjustments are independent across E's four labels; for private labels simply vary their local point parameter. The coefficient modifications are arbitrarily small for nearby v_a; all retained local charts/transverse strict encounters, including those not incident to E, continue to exist. Each prescribed v_a lies on the corresponding local solution branch. Hence the four directions can be varied independently over four small spherical patches; one can choose them affine independent (a spherical open patch spans all of R³ affinely).

The determinant for E is therefore a nonidentically-zero real-analytic function on the common coefficient/encounter parameter chart. Avoid all finitely many such determinant zero sets simultaneously. Distinct label incidences guarantee noncoincident directions except repeated private labels at one owner, which can be independently chosen distinct. This proves that without losing strict transverse encounters we can choose one affine-independent direction quadruple at every owner. This generic argument covers isolated degree-three triple contacts, not just circle arcs.

## Passage to actual spheres, preserving strictness and all angles

For a small common epsilon>0 use physical sphere center
    C_E=epsilon c_E,
    R_E²=1−epsilon b_E+epsilon²||c_E||².
All squared radii are positive for sufficiently small epsilon. The exact power is
    P_E(X)=||X||²−1+epsilon L_E(X).
For site a, solve s−1 affine equalities L_E−L_F=0 (independent tangent gradients at u_a) and the one sphere equation P_E(X)=0. At epsilon=0 the equality locus crosses S² transversely: the s−1 affine gradients of differences together with the spherical normal 2u_a have rank s. The implicit function theorem gives an actual nearby common contact X_a(epsilon)→u_a (choose local branch and hold its spare parameters fixed). All selected incidence sphere powers are exactly zero; all others are epsilon times the strict positive L_F−L_E difference and remain strictly positive. For each owner the four directions at the limit were affine independent, so all four actual contacts remain independent for small epsilon. The designated sphere is thus its unique tetra circumsphere. Every selected simplex is actual strict Delaunay.

Every incident inward vector epsilon c_E−X_a tends to −u_a, so all pair angles tend to zero uniformly over finite selected encounters. All centers tend to 0, all radii to 1. This is asymptotic common-radius geometry; exact radius equality at any finite epsilon is a different condition. A final tiny rational general-position perturbation at each epsilon preserves all strict signs and volume/angle bounds, and can be chosen so the same radius/center limits persist (relative to epsilon going to zero).

## Universal degree-two envelope realization (and thus stronger near-cospherical version of the previous theorem)

For H with linear site degree≤2, its simple owner graph G has maximum degree≤4; Matsumoto's vertex linear arboricity theorem partitions any connected component except K5 into two induced path forests (DOI https://doi.org/10.1002/jgt.3190140113). Order each path forest by concatenating its paths.

For a two-forest component with r red and b blue owners, choose red values a_i in the strictly increasing small interval (.99,.995), equally spaced; choose blue values y_j=j. Give functions
    red_i(x,y)=a_i²−2a_i x,
    blue_j(x,y)=x²+(y−j)²−2.
Their pointwise minima within each color are attained by the nearest respective x=a_i or y=j, respectively (common quadratic terms cancel within the color).

- Consecutive red pair: at x=(a_i+a_(i+1))/2 and sufficiently large y beyond all blue centers, both red owners tie strictly below all others. Difference gradient nonzero. Red private patch at x=a_i and such y.
- Consecutive blue pair: at x=0,y=j+1/2, blue min=.25−2=−1.75, all red scores=a_i²>0, all other blues strictly greater. Difference gradient nonzero. Blue private at x=0,y=j.
- Every cross pair i,j: choose x=a_i, y=j+sqrt(2(1−a_i²)). The offset is positive and <.2<.5. The red score equals −a_i², the blue score also equals −a_i² by expansion; each is strictly nearest in its color. Their difference gradient has nonzero y component. Thus this is a transverse strict cross encounter.

This covers all specified owner graph edges, even though all cross pairs are exposed; use only sites corresponding to the specified ones. Extra profiles for private labels choose independent private patch points. Since all pair encounters have rank1 and private rank0, the bridge theorem yields a finite strict family with all centers→0 and all radii→1.

### K5 in the leading affine envelope

Use four affine functions on S², L_0=0 and L_j=z−2 v_j·(x,y), j=1,2,3, where v_j are the three planar equally spaced unit vectors, and u=(x,y,z)∈S². They are a linear support envelope of four affine-independent owner centers (0 and vectors proportional to (v_j,−1/2)). Every pair exposed on the spherical normal directions to a tetrahedron edge gives a genuine transverse pair encounter with other inequalities strict; private directions likewise exist.

On the latitude z_0=4/5, planar radius 3/5, L_0=L_j iff v_j·(x,y)=2/5. The two crossings are transverse because this value is strictly between radius/2 and radius; the other two L_k strictly positive there. The same latitude has a private L_0 arc (choose direction midway between two v_j). Split the 0 owner by adding L_4=delta(z_0−z) for small positive delta. It ties L_0 on that strict private arc; each former 0/j exposed great-circle arc crosses this latitude, so its part below remains 0/j while the transverse part above has nearby 4/j strict encounters by continuity/implicit function, with L_0 strictly larger. All j/k pairs originally strict against 0 persist because L_4→0. Every pair among the five now has rank1 exposed encounter, and all private patches persist. This is the clean leading-envelope variant of the already-proved finite sphere split. Use only actual K5 pairs or desired subgraph pairs and private labels. Thus K5 also obeys the common-center limit.

Disconnected components can all be localized in disjoint bounded plane disks before the spherical transformation. Rotate stereographic pole away from finite selected K5 encounters and convert to quadratics. Rescale/translate the plane independently in each component by similarities, placing its finite encounter points in a small disk about a distinct center. Add to every function of one component the same large coefficient times squared distance to that disk's center. Within-component comparisons are unchanged; at any designated point in one component, its own center distance is uniformly smaller than distance to every other center. Large enough common coefficient therefore makes other-component functions strictly larger at every designated point, since the pre-existing values at these finitely many points are finite. Transversality within components is unchanged. This constructs one global planar envelope satisfying all encounters, not just separated sphere systems. Isolated sites can later be placed near a generic direction outside all selected balls, or far away if no all-sites-to-S² limit is claimed.

Consequently **every linear 4-uniform degree-at-most-two H** has a single near-cospherical near-congruent strict Delaunay family with all centers converging to the same 0, radii to1, and all shared normals arbitrarily acute. This is stronger geometrically than the prior two separate existence theorems in its common-center/common-radius limit, but does not prove exact common radius plus arbitrary acute jointly.

## New conjecture: sparse planar quadratic-envelope universality

Every linear 4-uniform hypergraph with maximum site degree three has a transverse strict isotropic-quadratic envelope of the form used above.

This is a clearly conjectural universal statement, not an inference from the degree-two proof or finite Fano construction. It says every such sparse tetrahedral incidence can be encoded by planar degree-2 scalar function minima, with strict triple junctions and no arbitrary 3D topology. The bridge would imply universal near-cospherical Delaunay realizability at degree3, and show one can make all spheres converge to the same center and radius while preserving the entire incidence. A true impossibility of such a planar quadratic envelope (not a failed numerical optimization or a forbidden fixed set of centers) would expose an intrinsic geometric obstruction, potentially tied to disconnected cells, circle arrangements, or dual regularity. The previously proved near-cospherical Fano via spherical regular lifts already supplies a non-2-colorable degree3 example; the conjecture extends far beyond that finite positive. No proof or counterexample currently.
