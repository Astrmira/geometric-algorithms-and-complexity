# C5: exact simultaneous-motion exclusion around a physical sixteen-site stock

**Theorem (scoped, exact).** Let P be the 16 integer 3D sites in input.json, with coordinates interpreted literally. P has 208 exact three-point ordinary Euclidean-ball traces and exactly 13 safe five-sets. For every stock P' obtained by independently moving each of the 48 integer coordinates of P by any real in [-200000,200000], P' still has at least 13 safe five-sets (and hence strong three-point transversal at most 11). All sites stay distinct. This is a full-dimensional closed coordinate box, not a single-site or single-event search. In the normalized coordinates used in search (divide every coordinate by 10^10), the box radius is 2·10^-5. The unrestricted H(16,3) remains open; the theorem excludes only this one explicit box.

The input P is a jointly perturbed descendant of the earlier 13-hole 209-triple stock, not that old point stock itself. It preserves the same 13 hole labels at its center, with one fewer true triple. We use the current literal integer stock and recompute everything from it.

## 1. Determinant signs completely determine physical strict triples in GP

Use raw orientations O_A=det of rows (p_x,p_y,p_z,1) for each ordered-increasing four-label A, and lifted determinants L_B=det of rows (p_x,p_y,p_z,||p||²,1) for each increasing five-label B. The input has every O_A and L_B nonzero, checked exactly. There are 1820 and 4368 such determinants, respectively.

For each four-site A, the unique sphere through it has a point j strictly inside iff the signs of O_A and the determinant L with row order A followed by j agree. Indeed subtract the sphere's affine function of p from the squared-norm column; expand by that column at the last row to obtain determinant = minus the power residual times O_A. Reorder the rows with the usual permutation parity. For each three-site A, the oriented physical plane through it has all other labels classified by the sign of the raw orientation with row order A followed by j. Both sides must be considered.

Enumerate the following triple sets: for each sphere's strictly inside set, add any subset of its four contacts giving size three; and for each plane's strictly positive side (both orientations), add any subset of its three contacts giving size three. This is the exact strict ordinary-ball catalogue in physical GP. To justify it without assuming arbitrary contact tie-breaking: stereographically lift the sites to the 3-sphere in R^4 and include the north pole w (the standard physical sphere model of the preceding proof). The augmented stock has every five labels affinely independent by the raw O/L general position. Finite balls are exactly the lifted strict affine caps avoiding w. The arrangement of homogeneous affine score signs in R^5 has pointed full-dimensional chambers since the homogeneous vectors span R^5. Each chamber has an extreme ray at which exactly four labels are tied, by GP. A perturbation near the ray assigns arbitrary signs to the four independent tight constraints while preserving every strict outside sign. If the ray has w strictly negative, the contacts are four original sites on a physical sphere; if w is a contact, the other three contacts yield an oriented physical plane, and choose w negative in the perturbation. If w strictly positive, its chamber cannot give a physical trace. Thus every listed finite trace is attainable and every actual strict triple is listed. The catalogue only depends on these O/L signs.

A five-set is a safe omission precisely when it contains no full exact triple. For the forward implication a selected exact triple is itself an obstacle. Conversely any ball containing at least three omitted labels and no selected label contains an exact-three subtrace after an arbitrarily small center perturbation preserving strict memberships and then shrinking the radius with all distances distinct. Closed finite traces can first be made strict by a small radius increase excluding all finite excluded sites. All these are finite witness perturbations.

The baseline direct physical catalogue is independently checked (208 triples, 13 holes) with raw integer determinants and with the augmented homogeneous cap inventory. The precise center coordinates, triple/hole counts and labels are included. The minimum pairwise L-infinity coordinate separation is 387691176, so any independent movements by at most 200000 preserve distinct sites.

## 2. Exact polynomial determinant interval (not floating linearization)

Write each raw determinant for A of size d+1 (d=3 or 4) by subtracting the first row from all others and expanding its homogeneous last column. It is (-1)^d det(M), where M is d×d with rows p_i-p_0 (and for d=4, the additional column ||p_i||²-||p_0||²). Let the original integer determinant be D_A, its full 48-coordinate integer gradient be g_A, and let the perturbation coordinates x satisfy |x_j|<=delta. For raw d=3, each matrix-entry perturbation is linear with absolute bound 2delta. For d=4 the first three columns still have that bound; the final norm-difference column splits into

    E_iq^lin = 2 p_i · x_i - 2 p_0 · x_0,
    E_iq^quad = ||x_i||²-||x_0||²,

with bounds 2delta (||p_i||_1+||p_0||_1) and 3delta². The latter uses that each squared perturbation norm lies in [0,3delta²]. The gradient is computed from the exact cofactors of M: a coordinate in the difference column has coefficient its cofactor, with the opposite coefficient on the first site, and for d=4 the norm-difference column adds 2p_{ik} times the corresponding cofactor (negative at first site). Multiply by (-1)^d.

Expand the determinant by column multilinearity. The constant term is D_A. The first-order term is g_A·x. For every remaining selected set of at least two perturbed columns use the permutation expansion and sum the absolute upper bounds of products of the fixed entries of unselected columns with the linear error bounds on chosen columns. When the norm-difference column is chosen, add its quadratic-bound term separately (one higher degree); also include its singleton quadratic term. Degree of the ordinary orientation polynomial is at most 3, that of a lifted polynomial at most 5. This produces explicitly computed nonnegative integer coefficients r_{A,k} (2<=k<=5) such that

    | D_A(P+x) - D_A - g_A·x | <= R_A(delta)
           := sum_{k=2}^5 r_{A,k} delta^k.                  (1)

More precisely each homogeneous remainder of degree k separately obeys the corresponding coefficient bound. This does not drop higher-order terms. The stronger optional row/minor expansion in the separate Taylor audit independently bounds the same terms: expand over sets of perturbed original rows, then their selected columns via generalized Laplace, multiply the exact determinant of the complementary unchanged minor by the permanent upper bound of the perturbed submatrix. Each original row has coordinate errors bounded by delta, norm error linear bound 2||p_i||_1 delta plus quadratic 3delta², and homogeneous last-column error zero. The main certificate uses the simple column version (1); no stronger unverified analytic estimates are required.

If |D_A| > delta ||g_A||_1 + R_A(delta), its sign cannot change anywhere in the closed box. At delta=200000 only 23 signs remain potentially changing: one raw orientation O and 22 lifted L, all listed in the certificate header. All other 6165 signs are uniformly fixed by (1). The box does cross genuine determinant-event neighborhoods: we permit every pattern of the 23 possible sign flips that passes necessary constraints, not just the original order type.

**Independent Taylor audit.** For five deterministic integral full-coordinate directions inside the radius box (translation, alternating extreme signs, movement of one site, and two seeded mixed directions), reconstruct each polynomial t -> D_A(P+t x) from six exact direct raw homogeneous determinant evaluations at t=0,1,...,5. A falling-factorial finite-difference interpolation with factor 5!=120 recovers all integer coefficients exactly; this is algebraically independent of the row-difference gradient/remainder implementation. Every constant and gradient coefficient matches; every higher coefficient meets both the simple column and independent row-minor remainder bounds. In total 185640 direct determinant evaluations, 185640 recovered coefficients, 30940 gradient checks and 247520 remainder inequality checks. These are controls; the deterministic derivation of (1) covers every real direction in the box.

## 3. Two exact necessary constraints on the active signs

Index active determinants as in the certificate, with a binary bit denoting reversal relative to the baseline sign. For every permitted GP point in the box the chosen signs must satisfy both types of constraints below.

### 3a. Linear necessary inequalities with exact remainder slack

For a desired nonzero sign s in {+1,-1}, let z=x/delta, so each component of z belongs to [-1,1]. Equation (1) implies the necessary (weak) inequality

    a_A · z >= b_A,  a_A = s delta g_A, b_A=-sD_A-R_A(delta).

For any collection of such rows, nonnegative integer weights w give a contradiction if

    sum_A w_A b_A > ||sum_A w_A a_A||_1.                  (2)

Indeed the weighted left side is required and its dot product with z cannot exceed the right-hand norm. Thus these are exact Farkas-style certificates of impossible sign subassignments on the whole nonlinear box, not floating linearization evidence. The certificate generation explores two-row weights chosen by cancellation of one gradient component (choose w_i=|a_j[k]|, w_j=|a_i[k]| when component signs oppose). Every retained inequality (2) is verified in integer arithmetic. Six such pair conflict clauses are found in the primary 200000-radius analysis; after removing duplicate/subsumed clauses, one is retained in the compact certificate, with its exact integer weights and strict margin.

### 3b. Oriented Grassmann-Pluecker sign relations

Augmented homogeneous sphere rows are (2p_x,2p_y,2p_z,||p||²-1,||p||²+1), and the pole row is (0,0,0,1,1). Each increasing five-row determinant without pole has the same sign as L (linear coordinate transformation positive determinant 16). With pole appended it has the opposite sign of O (inverse transformed pole is the raw vertical row, expansion at squared-norm column contributes a minus sign). Thus all augmented rank-five chirotope signs are determined by the raw signs, including the one potentially changing orientation row that contains the pole.

For any three distinct common labels S and four other distinct labels a,b,c,d, the identity

    [Sab][Scd] - [Sac][Sbd] + [Sad][Sbc] = 0

holds for ordered five-row determinants of the augmented stock. In GP all six are nonzero. Including the explicit minus sign in the middle term, the three product signs cannot all be positive or all be negative. Row-order permutation parity is handled explicitly. A sign clause listing all active bits appearing in the three products whose assignment makes these signs equal is therefore impossible, independent of numerical coefficient magnitudes and of the determinant remainder bounds. The candidate relation set is generated exhaustively from every active five-label determinant, every three-subset of those labels, and every other disjoint two-set of labels: these are exactly the relations affected by at least one active determinant. All fixed signs are the baseline raw signs.

For radius 200000, 12271 such distinct relevant relations are tested. For every relation enumerate all sign assignments of the active bits appearing in its products (at most six); retain forbidden assignments only. Union these with the exact two-row clauses and remove identical clauses and clauses implied by a stricter partial assignment: if a forbidden mask/value pair is contained with matching values in another larger-mask pair, the latter is redundant. The compact independently verifiable certificate contains 618 clauses, consisting of one exact pair-linear certificate and 617 explicit Pluecker determinant relations. Each clause has its original three common and four other labels or exact pair weights. The verifier validates every retained clause directly; it makes no reliance on whether the generator extracted every possible forbidden clause.

## 4. Finite enumeration and replay certificate

For each possible complete 23-bit pattern not excluded by the clauses, reconstruct the exact physical sphere/plane sign catalogue using Section 1. To make the calculation short, first catalogue all triples from unaffected contact planes (199 fixed true triples). Affected contact planes number 83; for each record, store its baseline side mask and the active determinant toggles of outsider bits (and for one raw orientation sign flip, a complete inside/outside complement). A plane through three sites has both orientations. For each local active bit combination explicitly generate its contact subsets and obtain all possible true triple contributions. The fixed triples already cover every five-set except 37. Encode these residual fives as a BigInt mask, and for each affected local sign combination take the OR of the residual-fives masks containing its generated triples. This identifies exactly the remaining safe fives for any tested full sign pattern. A direct baseline cross-check reproduces exactly 13 holes.

The exhaustive search uses all 23 bits with a fixed variable order. Each forbidden partial assignment is tested when its last variable has been assigned; an excluded partial assignment cannot be extended feasibly. Every other node branches both values. Thus the DFS enumerates a superset of any actual GP stock in the box (not asserted that every survivor is physically realizable). Counts in the certificate run: 5103 DFS nodes, 1408 pruned branches, 1848 complete unexcluded patterns; their safe-five histogram is

    13:2, 14:3, 15:13, 16:20, 17:44, 18:51, 19:89,
    20:88, 21:140, 22:187, 23:241, 24:316, 25:275,
    26:222, 27:118, 28:39.

No unexcluded pattern has fewer than 13 safe fives. All 618 compact clauses, the active set, DFS counts, trace inventory sizes, and histogram are independently verified with integer checks, with no numeric LP dependency. The certificate verifier also checks the row order/sign of every Pluecker relation, and the exact strict margin of the retained pair certificate. Smaller boxes of radii 10000, 30000 and 100000 were independently closed in the same manner; the largest 200000 version includes them all.

## 5. Degenerate inputs on the closed box

The proof thus far handles generic physical P' including any feasible nonzero determinant signs. For any nongeneric P' in the closed box, choose a strict ordinary-ball witness for each one of its exact-three traces (finite number, possible for closed balls by tiny expansion retaining all excluded sites). Move P' an arbitrarily small amount toward the center P of the box; this enters its interior and preserves all these strict witness signs. Then perturb by an even smaller amount within the box to avoid all finitely many coplanarity/cosphericity polynomial-zero loci. Such avoidance is possible because these polynomials are not identically zero. Every original exact triple remains present. Therefore the nongeneric P' cannot have fewer safe fives than this nearby GP stock, which has at least 13. This handles the entire closed real box, not just rational or generic perturbations.

## 6. Precisely what is not proved

The closure does not extend automatically outside radius 200000. We enumerated necessary sign patterns for larger radii (250000,300000,400000) too; one, two, and four sign assignments respectively survived the current coarse filters with predicted 12 holes. None was physically realized by the subsequent real-coordinate nonlinear constraint searches; exact candidate checks gave 17–22 holes. These are unresolved candidates, not claims of existence or nonexistence for the larger boxes. The strict theorem remains the closed radius-200000 box around the specified center.

The discovery path was a joint margin optimization on all 16 sites, with exact 13-hole physical endpoint verification. Its LP score changes, attempted triple substitutions and larger-box searches are reported separately as exploratory negative evidence. They are not ingredients in the logical proof of the radius-200000 certificate.