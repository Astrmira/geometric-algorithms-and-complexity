# C2: bit-free local-sphere grouping and counting macroscopically dispersed centered-disk traces

This combines the local neighbor/radius-band lemma with the earlier rank-order projected-ball entropy lemma. It removes the numerical grouping cost for a class of genuinely arbitrary-precision true balls, and gives a precise alternative: if many low-codegree traces use locally centered planar disks, their good hits must largely concentrate in a shrinking angular patch. It does not remove the concentrated-patch alternative or the need for local centered disks.

## 1. Setup and statement

Fix a stock P of N distinct points in R³ and a nearest-bank size M_0<N. Use the fixed bank N_M0(p) and rho_p as in `c2_local_neighbor_exposure_and_radius_band_compression`. For some stock labels p, fix one stock-dependent centered planar-disk witness: the convex hull of other labels in distance r_p from p contains a disk of radius alpha_p r_p in a plane E_p containing p, 0<alpha_p<=1. No choice of this witness depends on the query. Write

  tau_p=r_p/(alpha_p rho_p).

We consider a finite family of distinct true ball traces A, each of exactly k>=2 hits. A hit p is called good if (i) it hits no other label in its nearest bank (that incidence is uncharged), (ii) the stated centered disk witness exists with tau_p<=xi, and (iii) it is counted among that trace's chosen good hit set. The proof allows arbitrary subsets of such good incidences, so one may simply take all of them. Here xi<=1/16 will tend to zero.

For each actual trace use one witnessing actual ball B_A with center c_A and radius R_A. Fix a constant c>0. Assume every trace under consideration has a good hit set G_A of size at least c k. Call it **angularly dispersed at omega** if for two independent uniform draws p,q from G_A,

  Pr(||p-q|| < omega R_A) <= mu,                     (1)

where mu>0 is a sufficiently small constant specified below. Failure of (1) implies, by averaging over p, that a ball of radius omega R_A centered at some good hit contains a mu fraction of the good hits.

For any desired epsilon0>0 and fixed c>0, one can choose small constants eta,zeta,mu>0 and exponents delta,delta'>0 (all independent of N or numeric precision), with delta>3delta', such that for

  xi=N^-delta,    omega=N^-delta',

the number of angularly dispersed traces in any family as above with pairwise intersection <=zeta k is O(N^(1+epsilon0)). For a k-uniform family of pair-codegree <=lambda and k>=1/zeta it is at most O(lambda k² N^(1+epsilon0)) by a greedy extraction. Thus under k~ln N, lambda=N^{o(1)}, and polynomially large average degree, these angularly dispersed good traces cannot carry more than a vanishing fraction of the family if epsilon0 is sufficiently small relative to its degree exponent. This is a partial structural obstruction, not a proof of general C2.

## 2. Quantitatively narrow ball-parameter groups at a fixed good label

The previous local disk proof gives, for every uncharged incidence at p with inward center direction n, L=||c-p||, and b=g(p)/(2L),

  L>=rho_p/4,   b<=r_p²/(2L),
  ||proj_Ep n||<=r_p/(2 alpha_p L).

The normal direction is in one of two caps around the two normals to E_p. For two uncharged balls A,B in the same normal sign, with L_B>=L_A, their normal distance is at most 2r_p/(alpha_p L_A). The exact normalized power comparison from the preceding proof shows A's trace is contained in B whenever, for every other hit distance t>=rho_p,

  (1-L_A/L_B) t/2 > 2r_p/alpha_p + r_p²/(2t).

If 1-L_A/L_B>=5 tau_p and tau_p<=1/16, this inequality is strict. The first term on the right is 2r_p/alpha_p, the remaining term is at most r_p²/(2rho_p), while the left at t=rho_p is at least (5/2)r_p/alpha_p. Distinct k-uniform traces cannot be nested. Therefore for each fixed p and each occupied normal sign all actual L values of its good incidences obey

  L_max < L_min/(1-5 tau_p) <= (1+8 tau_p) L_min.       (2)

The last estimate uses tau_p<=1/16. This refines the earlier factor-two band.

Every such ball satisfies L<=R<=sqrt(L²+r_p²) because p's margin g(p)<=r_p². Its center displacement tangential to E_p has norm <=r_p/(2alpha_p), and the normal displacement's magnitude differs from L by at most (r_p/(2alpha_p))²/L. As rho_p<=4 L_min, these observations and (2) imply that, within each normal sign, all actual center-radius parameter pairs lie in a four-dimensional set of diameter at most C_1 tau_p R_* about any one reference pair (c_*,R_*) in that sign. C_1 is an absolute constant. Thus with tau_p<=xi their cluster diameter is O(xi R_*), even when all these radii and centers have arbitrary spread or precision across different p.

Build a fixed query-parameter code J for every ball as follows: record its dyadic radius exponent j (2^j<=R<2^(j+1)), then quantize each of the three center coordinates and the radius itself to a cubic mesh of side xi 2^j. Use a consistent floor or center convention. A code fixes a common proxy center c_J and positive proxy radius R_J, with

  ||c_A-c_J|| + |R_A-R_J| <= C_2 xi R_A

for every query in that code; R_J is comparable to R_A. For N large so xi is small, the parameter cluster diameter bound shows that each fixed p belongs as a good incidence to at most an absolute constant C_3 such codes (bounded dyadic j choices, bounded number of mesh cubes at each, and two normal signs). No absolute center-coordinate bound or global radius spread is needed. Let P_J be the union of all stock labels occurring as good marks in any trace in group J. Consequently

  sum_J |P_J| <= C_3 N.                              (3)

This remains true when a new subfamily of the original distinct k-uniform traces is selected. It is the genuine bit-free parameter grouping ingredient.

## 3. Normalizing a group to a common near-sphere

Within group J use the single affine normalization y=(p-c_J)/R_J. For every good hit p of an actual ball in this group, r_p<=alpha_p xi rho_p<=2 xi R_A because the ball contains p and another uncharged-separated hit. Its actual radial distance satisfies ||p-c_A||²=R_A²-g(p), with 0<=g(p)<=r_p². Therefore

  1-C_4 xi <= ||y|| <= 1+C_4 xi.

In particular all good marked sites in the group lie in a fixed bounded global shell, and their radial projections z=y/||y|| to the common unit sphere obey ||y-z||<=C_4 xi. This is a feature of the good stock marks only; other stock points need not be near that sphere.

By (1), a random triple from G_A has all three pairwise original distances at least omega R_A with probability at least 1-3mu. After normalization, these distances are >=omega/2 for all large N. Its radially projected points on the true unit sphere are pairwise separated by >=omega/3 when xi=o(omega). Three distinct points on that sphere are noncollinear (a line meets it in at most two points), and their planar circumradius is at most one (circle intersection of their plane with the sphere). Hence their triangle area is product of the three side lengths divided by four times that circumradius, at least omega³/108. Returning from the radial projections to the actual normalized marks changes a triangle's area by at most C_5 xi because the points lie in a fixed bounded region. With xi=o(omega³), the actual normalized triangle has area >=c_5 omega³ for every separated triple and for large N. This is the only scale relation used below.

## 4. A finite list of projections suffices for strip dispersion

For an actual 3D triangle of area D and unit normal m, its orthogonal projection onto the plane perpendicular to a unit direction v has signed area magnitude D |m·v|. Uniform random v on the unit sphere satisfies Pr(|m·v|<=mu)=mu. Choose once a finite list of directions V, depending only on mu, whose uniform empirical distribution gives at most 2mu to every such belt. Such a list exists by the finite constant-error VC approximation theorem applied to the belt family on the sphere (each belt is an intersection of two halfspaces, with bounded VC dimension), or by a sufficiently fine deterministic area partition of the sphere.

For any given trace under consideration, averaging over v in this fixed list and over its random good triple, the probability that its projected triangle area is at most mu c_5 omega³ is at most 5mu: at most 3mu for nonseparated triples, and at most 2mu for all remaining triangles by the belt bound. Thus some v in the list has this property on its projection.

Fix

  h = mu c_5 omega³ / C_6,

where C_6 is an absolute sufficiently large constant. All projected marks lie in a fixed bounded planar region. A triple of points within distance h of one affine line in this region has area at most C_6 h (use width times bounded diameter or the cross-product formula). If some such strip contained eta/4 of the trace's good marks, drawing three independent marks there would give probability at least (eta/4)^3 of that small projected triangle. Choose mu so 5mu<(eta/4)^3. Contradiction. Consequently each angularly dispersed trace admits one direction v from the *same finite list* for which every projected radius-h strip contains less than eta/4 of its good labels. The actual sphere proxy group and v determine the affine projection axes; no trace-specific coordinate precision is needed.

## 5. Completing the bit-free order count

Use the previous theorem `c2_projected_order_without_bit_depth`, the rank-balanced version of main note 102. Choose eta small enough that

  a=1/(1-h_2(20eta)) <= 1+epsilon0/3,

where h_2 is binary entropy. Choose zeta<=c eta/4 (strictly smaller if desired). For a trace select the projection v just proved good. Sample K marked labels from its good set with replacement using a constant-error VC approximation, preserving all original ball ranges and all projected radius-h strips to within eta/4. Their VC dimensions are absolute constants, so K=K(eta) is independent of N, k and precision. Because other traces share at most zeta k labels and the chosen good set has >=ck labels, another trace contains at most eta K marked colors. Similarly every projected h-strip meets at most eta K marked colors. (The stronger eta/2 bound follows from these constants.)

Quantize each projected marked position in its bounded region to a fixed grid of step h/100. Record its grid point as the color center. Then each actual projection is within h/50 of its color center, and a line with centers at distance <=h/2 has their actual projections in the radius-h strip. Thus each ordered list of color-center codes satisfies the metric-free order lemma's assumptions, with rho=h/2 and epsilon=h/50. For fixed J and v there are at most (C h^-2)^K such codes. For each same-code family the order lemma bounds the number of traces by C_eta |P_J|^a.

Sum first over v in the fixed finite list, then over parameter groups J. By (3),

  M_disp <= C_(a,eta,mu) h^(-2K) sum_J |P_J|^a
          <= C_(a,eta,mu) h^(-2K) (C_3 N)^a.

Here h is a fixed positive constant times omega³. Thus M_disp <= C N^(a+6K delta'). Choose delta'>0 sufficiently small so 6K delta'<=epsilon0/3, and take delta=4delta'. For all large N the claimed O(N^(1+epsilon0)) follows. This proves the count without using any coordinates' bit lengths or numerical height gaps. A greedy extraction from a pair-codegree-lambda k-uniform family loses at most 1+binom(k,2)lambda, as in the preceding projected-cell argument, giving the asserted extension.

One also obtains a corresponding small probability mass statement for an expensive trace law with main note 112's exponential intersection tail, by the same greedy low-overlap deletion used in `c2_projected_partition_concentration_bitfree`: each selected trace deletes mass at most N^-1 polylog(N) exp(-lambda_0 zeta k), and the number selected is as above. Choose epsilon0 sufficiently small relative to lambda_0 zeta and k/ln N. This is conditional on the same good-incidence and angular-dispersion hypotheses; no claim that an arbitrary expensive law possesses such incidences is made.

## 6. What it isolates

The exact centered planar disk plus the near-neighbor exclusion yields a very strong per-mark parameter-code bound even when coordinate scales and radii are unbounded. Combined with a nonconcentrated angular shell, the remaining projection-order count is now completely bit-free. Any extremely dense low-overlap family in this restricted local geometry must instead have many traces with a constant fraction of their good hits in one shrinking angular patch of size omega times the actual radius, or fail the prerequisite supply of good centered disks.

The unresolved geometry is important: a trace's actual good hits may all lie in a tiny patch relative to its sphere radius, so their angular triangle areas need not dominate the common shell errors; a generic curved neighboring stock may offer only a displaced disk, not an exact centered disk; and many labels may have insufficient locally planar spread. This proof makes no claim about those regimes or about the unrestricted C2 problem.

The companion replay tests parameter grouping on actual true balls at unbounded precision, the improved near-nesting ratio on exact local disks, normalized sphere-triple area and finite projection belt counting with rational directions, and the literal grid strip bounds on geometrically dispersed stock controls. This verifies the new ingredients independently; the previously frozen rank-order theorem supplies the final count, rather than any finite experiment pretending to prove asymptotic complexity.

Exact controls at reference center length 2^80 exhibit four distinct equal-cardinality traces hitting the origin, each satisfying its fixed centered-disk/missed-bank assumptions, and only four literal quantized parameter codes at xi=1/1024; all sixteen relative parameter comparisons pass. Ninety additional real two-ball comparisons exercise the improved near-nesting threshold. The independent shell/projection control has 32 points on a rational great circle with radial perturbations of size 2^-80: 4,032 separated triples satisfy exact circle area identities and perturbed-shell lower bounds, 100,800 projected triangle tests across 25 rational projection frames. The exact maximum-width-strip count is two marks in the projection normal to the circle plane and all 32 marks in an edge-on projection. These are ingredient controls, not a finite realization purporting to verify the asymptotic low-overlap counting hypothesis; the rank-order proof supplies that implication.
