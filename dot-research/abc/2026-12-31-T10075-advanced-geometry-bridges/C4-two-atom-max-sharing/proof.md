# Exact maximum (not sum) leading coefficient for two transverse ellipse atoms, with true full-stock selectors

## Result

There exists a fixed C-infinity strictly positively curved oval Gamma having exactly two positive-arclength conic atoms C1,C2, both distinct ellipses, each retained in ONE short open arc (up to null endpoints or isolated coincidences). For any fixed positive arclength-comparable probability mu on this constructed oval, the full free-SPD all-pair palette satisfies, writing M=n^(6/5),

    E(P_n)/M -> max(c1,c2) in probability,
    E[(E(P_n)/M)^u] -> max(c1,c2)^u   for every fixed u>0,       (1)

where c_i is the individual retained-atom renewal coefficient in its canonical circle coordinates, c_i=c_* integral[(f_i^3*f_i^3)(s)]^(1/5) ds, c_*=1/(15^(1/5) Gamma(6/5)). The same conclusion holds for any bounded arclength density comparable to arclength as in the atom decomposition.

Indeed, on this one fixed curve we prove a DETERMINISTIC stronger construction. Let P be any finite actual stock, P_i its points on the ith designated kept arc, and tau_i the minimum scalar sum-window hitting number of guarded nonadjacent interior pairs of P_i in its short conic-parameter interval. Define K(P) as the true palette cost of all pairs within either of these two designated arcs, against EVERY actual outsider of P. Then

    max(tau1,tau2) <= K(P) <= max(tau1,tau2)+3(|P1|+|P2|).      (2)

This example realizes the largest possible leading sharing of two conic atoms, rather than just the earlier strict saving relative to their sum. One may choose mu with equal positive subprobability angular densities on the two arcs, making c1=c2>0; then the full coefficient is exactly half the sum of the individual coefficients. No general exact law for arbitrary transverse atom families is claimed.

The new point is that ALL guarded pairs in each single short arc, including endpoints arbitrarily close to each other, admit selectors with any common interior SPD shape carrying their scalar index in their window. Unlike the separated two-anchor construction, a divided chord estimate with an endpoint separation cutoff is unnecessary. The quartic-contact disk, exact trigonometric root product and outward-only conic erasure control near-coalescent pairs directly.

## 1. Two unique quartic-contact disks

Start with the ellipse e(theta)=(2 cos theta,sin theta), using radians for geometry. Set a1=(-2,0), a2=(2,0), c1=(-3/2,0), c2=(3/2,0), and radius r=1/2. On this ellipse,

    |e(theta)-c1|^2 - 1/4 = 3(cos theta+1)^2,
    |e(theta)-c2|^2 - 1/4 = 3(cos theta-1)^2.

The two disks are inscribed, and have exactly one boundary contact each, at theta1=pi and theta2=0, of fourth order. (Their centers lie inside the ellipse, and the identities prove that the ellipse boundary misses disk interiors.) The normalized quadratic f_i^0(z)=(|z-c_i|^2-r^2)/2 has trace-one SPD shape Q0=I/2. Its value is strictly positive on the rest of the boundary, and its gradient at its respective contact is nonzero outward.

Choose fixed small real nonzero omega with sin(2 omega) nonzero. Let chi(theta) be a smooth cutoff equal to 1 on a short fixed neighborhood of theta2=0, zero outside a slightly larger such neighborhood not near theta1=pi, analytic in the open transition intervals and flat to the constant values at their endpoints. Replace e(theta) by

    e_tilde(theta)=c2+R_(omega chi(theta))(e(theta)-c2).

This fixed small C^2 perturbation remains a smooth embedded oval with curvature bounded strictly above zero. The second disk is still inscribed, with exactly one current contact a2'=c2+R_omega(a2-c2), by exact distance preservation and the original identity. The first disk remains inscribed with unchanged unique contact a1, because on the compact perturbation support its original distance margin is strictly positive and the perturbation is sufficiently small. Their centers stay inside by small perturbation. We use c2 for the disk center throughout. The temporary curve agrees with distinct ellipses C1 (the original) around a1, and C2=c2+R_omega(C1-c2) around a2'.

Write their parametrizations as e_i(theta)=O_i+A_i(cos theta,sin theta), with O1=0, A1=diag(2,1), O2=c2-R_omega c2, A2=R_omega diag(2,1). The contact parameters stay theta1=pi, theta2=0. The corresponding disk functions f_i^0 are still the same normalized Euclidean quadratics and have the same displayed restrictions in these charts.

## 2. The full root-product selector is continuous through pair coalescence

For a normalized trace-one SPD matrix Q near Q0, set T_i=A_i^T Q A_i. At Q0 these are both diag(2,1/2), with positive distinct eigenvalue gap Delta0=3/2. Their larger-eigenvalue axes are near the horizontal line, with angle phi_i modulo pi, and gaps Delta_i=positive. In the unit-circle coordinates the restriction of any shape-Q quadratic has degree-2 trigonometric part

    (Delta_i/2) cos(2 theta-2 phi_i);

the constant and first harmonics can be chosen arbitrarily by the affine part of the physical quadratic, because A_i is invertible. All of this depends continuously on Q near Q0.

Take four angles r1,r2,r3,r4 all near theta_i, with the exact index relation

    (r1+r2+r3+r4)/2 = 2 phi_i   (mod 2pi).

This includes multiple roots. Define the periodic trigonometric polynomial

    g(theta)=4 Delta_i product_(j=1)^4 sin((theta-r_j)/2).      (3)

Its Fourier harmonic of order two is exactly (Delta_i/2) cos(2theta-(sum r_j)/2), by expanding the four half-angle exponentials (coefficient of exp(2 i theta) is exp(-i sum r_j/2)/16 before multiplication). It has no greater harmonic. Hence there is a unique physical quadratic

    f_i(Q;r)(z)=z^T Q z + b^T z + b0

with its restriction to C_i exactly (3): first harmonics determine b via the invertible A_i, constant determines b0. The affine coefficients depend continuously on Q and the four lifted roots, including all four coalescing. This argument avoids any division by the selected chord length.

At Q0 and r1=r2=r3=r4=theta_i, the polynomial (3) is Delta0(1-cos(theta-theta_i))^2=3/2(1-cos(theta-theta_i))^2; this is exactly the restriction of f_i^0. By uniqueness of the affine adjustment, the physical quadratic f_i(Q0;theta_i,...,theta_i) equals f_i^0 itself.

Now choose small fixed open parameter neighborhoods L_i of their anchors, with closures inside the exact C_i plateaus of e_tilde. We require that for each i, the radial derivative at the conic in this chart, directed away from ellipse center O_i, of its anchor disk function is positive throughout L_i (immediate at theta_i: gradient outward along the same nonzero ellipse-radius direction, and then continuity). It is also positive for sufficiently small outward radial shifts, uniformly on a still smaller closed chart neighborhood, which we rename L_i. On the complement of L_i along e_tilde the anchor disk function is strictly positive by the unique-contact identity, with a fixed positive minimum over the closed complement. This uses L_i as open neighborhoods, and their closures in the plateaus.

By continuity of the full quadratic coefficients established above, there is a neighborhood U of Q0 and a fixed sufficiently small root-angle neighborhood D_i of theta_i with closure inside L_i such that BOTH facts hold uniformly for every f_i(Q;r) with Q in U, all lifted roots in D_i and the index relation: (a) the radial derivative in L_i is strictly positive along every sufficiently small outward shift from the C_i chart, and (b) the quadratic has strictly positive value on the complement of L_i on e_tilde, robust to sufficiently small shifts of those curve points. To justify ordering of the choices, first use strict compact minima at Q0 and the fully coalesced roots for fixed L_i and bounded radial shift interval; then choose smaller U,D_i and a global perturbation tolerance. No selected endpoint separation enters these uniform margins.

## 3. All index pairs in a product neighborhood are physically compatible

Take larger-axis index angle alpha_i=2 phi_i modulo 2pi; an open neighborhood of zero can use an ordinary real lift. Prescribing alpha_i is the linear constraint

    v_(phi_i)^T A_i^T Q A_i u_(phi_i) = 0,

where u_phi=(cos phi,sin phi), v_phi=(-sin phi,cos phi), with the strict larger-eigenvalue inequality in this neighborhood. The two equations at alpha1=alpha2=0 are independent on the two trace-one coordinates of Q. Write Q=[[1/2+x,y],[y,1/2-x]]. Their off-diagonal entries, apart from the same nonzero factor 2, are y and y cos(2 omega)-x sin(2 omega). They are independent because sin(2 omega) nonzero. Both vanish at Q0. Therefore the two linear pencil equations at any sufficiently close specified pair (alpha1,alpha2) have a unique trace-one solution Q(alpha1,alpha2) near Q0; determinant, solution and branch inequalities depend continuously on the indices.

Choose fixed tiny open intervals J1,J2 around zero so EVERY pair in J1 x J2 has this solution in U, strictly SPD, with the required larger axes. If necessary interpret angles on the circle using lifts centered at zero; in the first atom the root formula has sum near 2pi, the same modulo 2pi.

Choose a single short kept open conic arc K_i around theta_i, with closure in D_i, so ALL pair windows of guarded retained points in K_i lie in J_i modulo 2pi. This is possible because the sum of two individual Voronoi angular intervals, each within the lifted K_i, has angular values uniformly near 2theta_i (zero modulo 2pi). Choose K1 and K2 of equal tiny angular length if desired. All choices are fixed before the stock size n.

## 4. Erase other conic arcs by outward-only perturbation without losing physical coverage

The temporary e_tilde still has other exact C1 or C2 pieces. On each remaining open exact-conic parameter interval outside the closures of K_i, make a small positive radial bump with respect to the center of that interval's ellipse,

    O_i+(1+delta psi(theta))(e_i(theta)-O_i),

where psi is positive and real analytic in the open interval and flat to zero at its two endpoints. Choose all amplitudes sufficiently small in C^2 and in C^0, to keep global embedding/positive curvature, the actual two contact disks, the uniform far positivity margins in §2, and the uniform outward radial derivative in L_i. There are only finitely many such intervals in the current construction. We do not change the original rotation transition intervals, which are outside L_1 and L_2. For disk i the nearby bumped points increase its anchor disk quadratic by the radial monotonicity; far points retain strict positivity by their margin. The kept conic arc and its endpoints are unchanged.

The resulting fixed curve Gamma has exactly two genuine positive arclength conic atoms. Here is the analytic erasure argument in full. Every bumped interval is real analytic in its open interior, matches its original ellipse to all jets at a flat endpoint, but each interior point lies strictly radially outside that ellipse. If a degree-two nonzero polynomial vanished on a positive arclength subset, analytic uniqueness would make it vanish on the entire open bumped interval; its flat endpoint jets then force restriction to its analytic original ellipse to vanish to all orders, hence to be identically zero on that ellipse. A nonzero quadratic vanishing on the ellipse defines it up to a scalar (apply its affine unit circle parametrization and Fourier coefficients), impossible at any bumped interior point. For the original rotation transition intervals, their analytic open interiors match C1 to all jets at their outer endpoints. Choose the outer endpoints avoiding stationary points of distance to c2 on C1, so the tangential direction of the circle about c2 there is not tangent to C1. Such choices exist arbitrarily near the desired contact but on either side, since 3(cos theta-1)^2 has isolated stationary points. The directional derivative of the C1 defining quadratic under that rotation is then nonzero there. For points sufficiently close to the outer endpoint with nonzero but very small omega chi(theta), Taylor's formula and the nonzero derivative imply they are not on C1. Thus if any quadratic vanished identically on such a transition, its flat jets at the outer endpoint force it to define C1, contradiction. This excludes every additional positive-length conic atom on the complementary finitely many analytic pieces. The kept arcs are open pieces of their own distinct ellipses; two distinct irreducible nondegenerate conics cannot agree on an open arc (or use analytic restriction to the respective ellipse Fourier coefficients). Isolated intersections and endpoints have arclength zero. Thus the only positive-arclength atoms are C1 and C2 with retained law on their kept arcs up to null sets.

## 5. True physical selector for every guarded retained request

Fix ANY finite actual stock P on Gamma, and use its subsets P_i=P intersect K_i on the designated kept arcs (not other possible isolated coincidences of C_i outside the kept arc). Use the lifted short angular line order within K_i. A guarded pair is two nonadjacent interior sites p,q: each has a retained nearest predecessor and successor along this short order, and the two open guard intervals are disjoint. Their open angular Voronoi interval sum W_{p,q} consists exactly of half the sum of their selected angles plus their two extra root angles chosen strictly inside the respective guard intervals. This is the earlier exact circle-index criterion, and follows also immediately by the four-root product. Necessity for every physical SPD selector against P follows by restricting to P_i: selected endpoints are strict boundary zeros bracketed by strict positive retained guards; the nonround trigonometric polynomial of degree at most 2 must have four zeros counting multiplicity in the two disjoint guard intervals, and the leading harmonic phase forces exactly the index relation. A round transformed shape is unable to serve such a pair (it gives a trigonometric polynomial of degree at most 1 with insufficient zero count). Near the small arc, this is an ordinary real interval lift of the doubled-angle index condition modulo 2pi.

Conversely take ANY prescribed alpha_i inside W_{p,q} and ANY trace-one SPD Q in U having that larger-axis index in C_i's unit coordinates. Select the two extra roots strictly within their open guard intervals to realize (r1+r2+r3+r4)/2=alpha_i modulo 2pi; the two remaining roots are the two selected endpoints. All four roots lie in K_i, hence D_i. By (3), every retained outsider on K_i is strictly positive: each factor pair for the two roots in one guard interval has positive product outside the interval between those roots, and every retained outsider lies outside each such root interval. This also covers the coinciding-extra-root case, when the selected root has even multiplicity. More explicitly the common half-angle lift sign calculation is valid throughout the short arc; on the whole circle the polynomial has exactly the four roots and is positive everywhere except within the two paired-root intervals and at the roots, because the two pairs can be lifted contiguously inside the short arc. This includes other unmodified conic points immediately outside K_i.

Every ACTUAL outsider in L_i but outside the kept K_i is on either an unchanged conic endpoint or a strictly outward radial bump of a C_i point with parameter outside K_i; its virtual conic point has positive value by that same root-sign observation. The actual value is at least as large by the uniform positive radial derivative (and endpoints unchanged). Every actual outsider lying outside L_i has strictly positive value by the robust far margin in §2. Those two statements use the final parameterization associated with the original curve: inside L_i it is exactly the specified conic chart or its outward bump; outside it each point was either unchanged or moved less than the uniform perturbation tolerance.

Thus f_i(Q;r) vanishes exactly at the two selected stock sites and is strictly positive at every other actual stock site. Since Q is SPD, it describes a boundary ellipse, and subtracting any sufficiently small positive constant makes an actual strict interior selector containing the chosen sites and no outsider. The resulting ellipse's quadratic shape is the SAME Q. This argument is uniform for every pair arbitrarily close together, for every eligible index and every Q in U of that index, with no cutoff based on physical separation, sample size or other atom values.

## 6. Deterministic maximal sharing

For each i choose a minimum hitting set of cardinality tau_i of these open angular sum windows, using the ordinary lifted interval around zero modulo 2pi. Every window lies in J_i, so choose its useful hitting points in J_i. (If no such requests, the hitting set is empty.) Pad the shorter hitting list with arbitrary indices from its J_i to match the longer list, and arbitrarily pair their entries. Every resulting index pair has a common SPD matrix Q(alpha1,alpha2) in U by §3. By §5 each such matrix serves ALL its assigned guarded requests in BOTH atom families, with separate affine/center/radius parameters for each pair, against ALL original outsiders. Hence at most max(tau1,tau2) different physical shape matrices serve every guarded within-atom request.

Every remaining within-arc pair is either adjacent in the retained order or uses a first/last retained point. For m retained sites there are at most 3m such unordered requests (including small m). Every single request can be served by one genuine SPD ellipse: a thin ellipse centered at the chord midpoint, semi-major axis strictly greater than half chord length and semi-minor axis sufficiently small, since the rest of a strictly convex boundary stock has no three collinear sites and hence lies at positive distance from that line. These extra shapes cost <=3(|P1|+|P2|). Lower bound max(tau1,tau2) follows from the necessary retained windows, since any full palette must meet each family's scalar window set by its index. This proves (2). We use designated arc subsets for this deterministic statement so that incidentally sampled isolated conic intersections outside the kept arcs need not be counted as within-arc requests.

## 7. Probability and scope

For iid draws from the fixed arclength-comparable mu on Gamma, with probability one no exceptional isolated conic intersections or erased-piece endpoints are sampled, and P_i coincides with the retained C_i atom subset (a.s.). In each canonical circle chart the chosen short arc's cumulative subprobability density f_i is bounded, and tau_i/M -> c_i in probability and with all fixed positive moment powers by the previous line/circle guarded-window renewal theorem. Line interior and cyclic guarded windows here differ by at most O(n) requests. Bounds (2) and max-function continuity give the same convergence for K(P_n)/M to max(c1,c2), with the stated moments (use bounded moments of higher order for uniform integrability, or the L^u max inequality). By the previously proved physical atom decomposition, all pairs not lying on one common positive-mass conic have actual full-stock palette cost o(M) in every fixed positive moment norm, because the two atoms exhaust the positive-mass conic intersections. Adding those shapes gives E(P_n) at most K(P_n)+o(M) in the moment-norm sense and at least K(P_n). This proves (1), including all positive moments. No matching across stochastic processes, limit independence, or shared root marks is assumed: deterministic rectangular compatibility is enough.

To get c1=c2, prescribe identical positive bounded subprobability angular densities on the two equal-length kept arcs, giving each the same positive mass m<1/2. On the rest of Gamma distribute the remaining positive mass with constant arclength density. The resulting probability density is comparable to arclength everywhere (canonical speed on each fixed tiny arc is bounded above and below), so the preceding theorem applies. Indeed the two f_i differ just by translation of their angular argument, preserving the integral of their cyclic convolutions' fifth roots. Thus both coefficients equal and are positive. For this example maximal leading sharing means the total cost is half of naive addition. This does not assert half for atom families with more than two members, nor that an arbitrary pair of distinct ellipse atoms has compatible full-outside selectors (the opposite-sign hyperbola example shows the need for real compatibility even for identical retained scalar indices).

## Native arithmetic controls

The accompanying standard-library Fraction checker creates nine physical strictly convex stocks, each with seven retained sites on opposite tiny arc charts and exterior radial-bumped guard points and ten genuine far ellipse outsiders. For each of 324 product pairs of guarded demands (all nonadjacent interior combinations on both arcs), it computes the exact intersection of the two angle-axis pencil equations at their window center indices (rational tangent of the half sum), verifies SPD and both larger-axis inequalities, and independently uses the true all-outsider equal-boundary D criterion on both pairs. Replay: python check.py -> MATCH 9 108 324 648 16848 (9 strict actual stocks, 108 guarded-pair inventories, 324 shared physical matrices, 648 full-stock exact pair tests, 16848 physical outsider comparisons). This tests actual full-stock geometry; quantified continuous-shape/curve validity follows from the proof, not sampling.

Dependencies: c4_line_conic_renewal_single_atom_constant_final/proof.md (bounded subprobability guarded sum-window renewal constants); c4_conic_atom_leading_decomposition_final/proof.md (cross-atom actual palette little-o and retained scalar criteria); c4_multi_atom_strict_nonadditivity_final/proof.md (earlier partial rectangle sharing using separated double contacts; the present coalescent quartic root-product and maximal whole-arc compatibility extend it); c4_positive_curvature_oval_power_final/proof.md (exact all-outsider D criterion for native controls).
