# Free sixteen-site ordinary-ball exact 62-safe-five stock

## Scope and result
This is a new, independently generated physical stock of sixteen distinct integer sites in R^3, obtained by all-coordinate numerical exploration followed by exact integer reconstruction. It has exactly 186 strict ordinary-ball traces of size three and exactly 62 five-subsets containing none of those traces. Thus it improves the separately located T10795 71-safe-five physical control (181 traces), but it does NOT resolve unrestricted H(16,3), nor claim to supersede any historical physical 13-hole file not presently located. The integer coordinates themselves are authoritative; the common scale 10^12 may be divided out without changing traces. No abstract hypergraph labels substitute for physical points.

## Complete trace census proof
For distinct sites p_i and a three-set T, a strict ball realizes T exactly iff some center c satisfies
    ||p_i-c||^2 < ||p_j-c||^2  for all i in T and j not in T.
Then a squared radius between the maximal selected distance and the minimal unselected distance gives the ball. A closed-ball exact trace gives the same strict statement because finitely many excluded points have positive distance slack and the radius may be increased slightly.

Cancel ||c||^2 to obtain strict affine inequalities in c. Replace < by <= to form a nonempty full-dimensional polyhedron whenever T is a trace. Its lineality is the common nullspace of all cross differences p_j-p_i. These differences span every site difference (subtract comparisons with the same site on the opposite side), hence R^3. A line-free nonempty polyhedron has a vertex. At a vertex at least three independent comparisons are active; every active pair has the same squared distance, equal to the maximum selected and minimum unselected distance. Thus at least four sites are tied. By general position (all four affinely independent and no five cospherical), exactly four are tied. There are j=0,1,2 strictly nearer sites, all selected; the selected tie subset has size 3-j. Conversely, at any four-site circumsphere with j<=2 nearer sites, every selection of 3-j of the four tied labels is a true triple: four affinely independent sites permit any prescribed differences of their four scores by a small move of the center, while the other sites retain their strict ordering relative to the ties. This gives a complete enumeration by the 1,820 quadruples; it is not only a Delaunay-face enumeration.

## Integer arithmetic and explicit ordinary sphere
For a quadruple with base p_a, let r_1,r_2,r_3 be the three differences and
    C_1=r_2×r_3, C_2=r_3×r_1, C_3=r_1×r_2,
    d_0=r_1·C_1, D=|d_0|,
    N=sign(d_0) Σ_i ||r_i||^2 C_i.
Twice the circumcenter offset is N/D. Every other site's exact sphere power sign is that of R_q=D||q-p_a||^2-N·(q-p_a).
For a selected subset of ties let u_i=1 for selected, 0 otherwise, where i=0 denotes the base. Let
    V=sign(d_0) Σ_{i=1}^3 (u_i-u_0) C_i.
Then V·r_i=D(u_i-u_0). Choose integer M strictly greater than each (|V·(q-p_a)|+D)/|R_q| for q outside the tie set. The explicit positive-leading sphere expression
    G(q)=2MD ||q-p_a||^2 -2(MN+V)·(q-p_a) - D(2u_0-1)
is negative exactly on the desired three labels. Indeed the tied signs are ±D, and the M bound preserves every other site's sign. Positive leading coefficient and at least one strict negative physical point imply a real positive-radius sphere. Each listed witness is independently checkable directly from its four integer coefficients; no numerical center/radius is trusted.

The full exact result includes 1,820 nonzero affine determinants and 21,840 nonzero off-quadruple power tests (fivefold repetitions of the 4,368 five-label cosphere tests), all triangle witnesses, and the complete 62 safe-five list. The standalone JavaScript verifier reconstructs the result entirely using BigInt. All big coefficients are strings in JSON. The T10795 transferred rational coordinates were separately scaled by their common denominator (326 digits), and the same census without witness materialization exactly reproduced 181 ordinary triples and 71 safe-five sets.

No claim is made about the unrestricted lower bound or the prior 13-hole stock.
