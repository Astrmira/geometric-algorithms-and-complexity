# C2: near-linear low-overlap counting across arbitrary flatness when good neighbor scales are trace-comparable

This extends the preceding centered-disk parameter grouping beyond macroscopically dispersed spherical shells. It is valid even if the entire good hit set has arbitrarily small angular diameter relative to the ball radius. The added assumption is geometric rather than numeric: a large good hit subset has nearest-stock separation scales not too far below its own diameter. The exact centered planar neighborhood condition remains.

## 1. Statement

Use the stock, fixed M-nearest banks, rho_p, and fixed centered planar disk witnesses r_p, alpha_p, E_p from `c2_centered_disk_parameter_group_and_spherical_dispersion`. The stock is free in R³ with no coordinate precision bound. A good hit p is uncharged (the actual ball misses all bank labels) and has its centered planar disk witness with

  r_p/(alpha_p rho_p) <= xi.

Fix c>0 and a desired counting excess epsilon0>0. There exist positive constants eta,zeta and small exponents delta_s,delta',delta, with delta_s<delta', delta>3delta', and k0 (all independent of N or coordinate bits), for which the following holds with

  xi=N^-delta,    omega=N^-delta',    k>=k0.

Consider distinct actual k-uniform ball traces with pairwise intersection <=zeta k. Suppose in every trace A there is a chosen good subset G_A of at least ck labels such that for its diameter D_A=diam(G_A)>0,

  rho_p >= D_A N^-delta_s   for every p in G_A.         (1)

Then the number of such traces is O(N^(1+epsilon0)). The same count with factor 1+binom(k,2)lambda holds for a k-uniform family of pair-codegree <=lambda, if k>=1/zeta, by greedily extracting pairwise-overlap-small traces as before.

This does not require R_A and D_A comparable: R_A/D_A may grow arbitrarily fast. For C2's k~ln N, lambda=N^{o(1)}, a polynomial-degree counterexample cannot have a positive proportion of traces with property (1) and the stipulated supply of centered-disk good marks.

## 2. Local-size codes are inexpensive

Since distinct good hits of a trace lie outside each other's nearest banks, all their mutual distances are >=max of their respective rho values. In particular rho_p<=D_A for every p in G_A. Together with (1) this says

  rho_p <= D_A <= rho_p N^delta_s.

Choose a dyadic grid length D=2^j with D<=D_A<2D, and choose for each trace a common lattice origin x0 equal to the lower grid corner of a cube containing some good label. All its good labels then have normalized coordinates u=(p-x0)/D in one fixed bounded box (say [-4,4]^3).

For any fixed stock mark p participating in such a group, the exponent j has at most O(1+delta_s ln N) possibilities, and for each j the x0 lattice code has at most a fixed constant number of possibilities because x0 lies within O(D) of p. Thus (j,x0) is an inexpensive *per-mark* code, independent of the absolute coordinate magnitudes or diameter spread.

Divide traces into a macrospherical regime R_A<=100 D_A and a flat regime R_A>100 D_A. For the macrospherical regime the preceding spherical-dispersion theorem applies directly: distinct good labels have separation >=D_A N^-delta_s, which is larger than omega R_A for all sufficiently large N since delta_s<delta'. Independent two draws are too close only when the same label is repeated, probability 1/|G_A|<=1/(ck). Choose k0 large enough for the preceding theorem's constant-error condition. Hence this part contributes O(N^(1+epsilon0)) using that theorem, without needing any local-size codes. The hard case addressed here is the arbitrarily flat regime.

## 3. Query curvature and slope codes at arbitrarily large R/D

For a flat-regime trace, using its local-size group (j,x0), write the normalized actual center as c'=(c_A-x0)/D, radius R'=R_A/D. The margin bounds from the centered-disk theorem give L=||c_A-p|| close to R_A and R_A>100D_A; because p is in the fixed bounded box, ||c'|| is much larger than one. Permute axes and reflect one sign so that z is a maximum absolute center coordinate and c'_z>0. There are only six such choices; include this in the code. The ball test in u=(x,y,z) is

  f_A(u)= z - alpha_A x - beta_A y - lambda_A ||u||² - tau_A > 0,

where

  lambda_A=1/(2 c'_z)>0,
  alpha_A=-c'_x/c'_z,    beta_A=-c'_y/c'_z,
  tau_A=(||c'||²-(R')²)/(2 c'_z).

We have |alpha_A|,|beta_A|<=1 and lambda_A bounded by an absolute small constant. For closed balls use >=; the later exact exclusive separator property remains valid either way.

Fix one stock mark p, the same local-size group, the same axis choice, and one normal sign of its fixed centered disk. Let A,B be two queries in which p is good. From the refined centered-disk radius proof,

  L_B/L_A = 1+O(xi).

Their inward-direction tangential projection bounds are r_p/(2 alpha_p L_A) and r_p/(2 alpha_p L_B). Both normals have the same sign, so their difference is O(r_p/(alpha_p min(L_A,L_B))). Consequently, with q=L_B/L_A,

  (c_B-p) - q(c_A-p) = O(r_p/alpha_p) = O(xi rho_p) = O(xi D).

The last step uses rho_p<=D_A<2D. Since p is in our fixed bounded box,

  c'_B = q c'_A + e,      ||e||=O(xi).

These are absolute vector bounds in normalized local coordinates, even if c'_A itself is arbitrarily large. With the same chosen z axis and ratio q=1+O(xi), elementary ratio subtraction gives

  lambda_B/lambda_A = 1+O(xi),
  |alpha_B-alpha_A| + |beta_B-beta_A| = O(xi lambda_A).

For example the slope difference is a numerator e_x c'_A,z-e_z c'_A,x over a denominator of order (c'_A,z)^2, yielding O(xi/c'_A,z). This avoids a crude O(xi) slope error that would overwhelm curvature in the flat regime.

The actual normalized graph margin at the good mark p is

  0 <= f_A(u_p)=lambda_A g_A(p)/D²
       <= lambda_A r_p²/D² <= 4 xi² lambda_A,

because the centered disk gives g_A(p)<=r_p² and r_p<=xi rho_p<=2xi D. Express tau_A using this identity at the fixed p and subtract the analogous identity for B; using bounded u_p and the preceding slope and curvature differences gives

  |tau_B-tau_A|=O(xi lambda_A).

Thus each fixed p, in a fixed local-size group and normal sign and axis choice, has a cluster of possible graph parameters at a **relative curvature** scale O(xi lambda).

To form common query codes, take a dyadic lambda0<=lambda_A<2lambda0, and quantize lambda_A,alpha_A,beta_A,tau_A each to a grid of mesh xi lambda0. The chosen p can be incident in that fixed local-size/axis/sign group to only a constant number of these codes: lambda varies by relative O(xi), and the slopes/offset vary by O(xi lambda), independently of how tiny lambda is. The two normal signs cost a factor two, even though sign need not be part of the actual shared query code (we can include it in the counting of possibilities at p). The six axis options cost a fixed factor.

Combining this with the O(ln N) local-size choices from section 2, each stock label belongs as a good mark to at most C(1+ln N) combined normalized query groups J. If P_J is the union of good labels across a group,

  sum_J |P_J| <= C N(1+ln N).                        (2)

This is a genuine bit-free counterpart of the deep radius/slope grouping in main note 103 for this local geometric regime.

## 4. Curvature-rescaled affine coordinates

For one group J let its grid approximations be alpha_hat,beta_hat,lambda_hat,tau_hat, with lambda_hat>0 and comparable to lambda0. The mesh is small relative to lambda0, so these approximations inherit the bounded slopes and bounded lambda values. For any good mark u=(x,y,z) in this group, the actual graph margin is bounded by 4xi²lambda and the proxy graph differs in value by O(xi lambda) on the bounded box. Therefore the affine coordinate

  V=(z-alpha_hat x-beta_hat y-tau_hat)/lambda_hat

obeys

  V = ||u||² + O(xi),                               (3)

uniformly for all good marks in the group. Use the common invertible affine map u -> Y=(x,y,V). The Y sites are in a fixed bounded region since u is bounded and (3) holds. Its inverse u=(x,y,alpha_hat x+beta_hat y+tau_hat+lambda_hat V) is uniformly Lipschitz in differences because the slopes and lambda_hat are bounded. In addition for two good sites,

  ||Y_i-Y_j|| <= C ||u_i-u_j|| + O(xi),

by (3) and the bounded norms of u. These two metric comparisons concern only the marked stock; the whole affine inverse is globally well defined.

Every pair of distinct good labels is separated in u by at least N^-delta_s, hence in Y by >=c_1 N^-delta_s. For large N and delta_s<delta', this is >=omega up to any desired fixed constants. We will use omega as a weaker separation lower bound.

## 5. Quantitative triangle area from the quadratic variance

We claim every triple of distinct transformed good marks Y_i has area >=c_2 omega³, with an absolute c_2, provided xi=o(omega²). This is valid even when the original xy projections are nearly collinear.

Choose the longest transformed edge Y_1Y_3, of length l>=c_1 omega. Orthogonally project Y_2 onto its supporting line. Because this edge is longest, the projection lies in the segment: if its affine coefficient s were outside [0,1], the distance to one endpoint would exceed l. Write Y_*=(1-s)Y_1+sY_3 and h=||Y_2-Y_*||.

If h is at least a sufficiently small constant times omega, the claimed area follows at once from l h/2 and omega<=1. Otherwise, the separation of Y_2 from both endpoints and the Pythagorean identity give s l >=c_3 omega and (1-s)l>=c_3 omega. The forward metric bound from section 4 also gives ||u_1-u_3||>=c_4 l for large N, because xi=o(omega) and l>=c_1 omega.

The common inverse affine map takes Y_* to u_*=(1-s)u_1+s u_3 and gives ||u_2-u_*||<=C h. Write V_i=||u_i||²+e_i with |e_i|<=C xi. The third coordinate of Y_* satisfies the exact quadratic variance identity

  (1-s)V_1+s V_3 - V_2
    = s(1-s)||u_1-u_3||² + ||u_*||²-||u_2||²
      +(1-s)e_1+s e_3-e_2.

Its left side has magnitude <=h. The absolute difference of squared norms on the right is O(h), since the u sites and interpolation are bounded. Thus

  s(1-s)||u_1-u_3||² <= C h + C xi.

But the left side is at least c_4² s(1-s)l²>=c_5 omega² by the two endpoint separation bounds. Therefore h>=c_6 omega² for large N, giving area l h/2>=c_2 omega³. This is an explicit curvature argument, not an assumption of robust projected noncollinearity in the original tangent plane.

## 6. Fixed projections, entropy, and exponents

A random uniform triple from G_A has all labels distinct except probability <=3/|G_A|, which we make <=3mu by k0 large. Apply the finite-list projection belt argument from the preceding spherical-dispersion proof to the above area bound on the transformed Y marks. It uses only bounded mark positions and the area lower on most triples, not their exact spherical geometry. For a finite direction list depending on a small fixed mu, some orthogonal projection of Y for this trace has no radius-h strip containing eta/4 of the good labels, where h is a fixed positive constant times omega³ and 5mu<(eta/4)^3. The direction may be chosen per trace from this same finite list; combined with group J it gives a common *affine* projection of original 3D stock.

Sample K=K(eta) colored marks from G_A via constant-error VC approximation to other ball traces and strips; choose zeta<=c eta/4. Quantize their bounded projected positions to grid step h/100 and record ordered color centers. Apply the earlier bit-free rank-order lemma `c2_projected_order_without_bit_depth` within each common group/choice of projection/ordered color centers. Its strict separation assumption holds for actual ball traces even after the invertible affine transformations used here. Write a=1/(1-h_2(20eta)) and choose eta small enough that a<=1+epsilon0/4.

There are O(h^-2K)=O(omega^-6K) ordered color codes per fixed query group/projection. By (2), summing the per-code order bound over all groups gives

  M_flat <= C omega^(-6K) sum_J |P_J|^a
         <= C N^(a+6K delta') (1+ln N)^a.

Choose delta'>0 so 6K delta'<=epsilon0/4, take delta_s=delta'/2 and delta=4delta'. Thus xi=o(omega³) (needed for the macrospherical part) and xi=o(omega²) (for the flat triangle lemma). The logarithmic factor is absorbed in the remaining exponent allowance for large N. This proves O(N^(1+epsilon0)) flat-regime traces, and with section 2 the full conditional theorem. The greedy extraction for a k-uniform pair-codegree family is the same as in the preceding proof.

## 7. Scope and next obstruction

The main new point is that common local curvature codes can have tiny scale lambda while still admitting only O(1) choices per relevant stock mark after the inexpensive local-size code. The affine curvature lift makes even an arbitrarily narrow angular patch quantitatively two-dimensional for triple projection whenever the good hits themselves are separated at the trace's own local scale. We removed a macro-angular spread assumption, not the local geometric prerequisites.

The theorem leaves open the case where no large good subset has its nearest-bank separation scales bounded below by its own diameter times N^-delta_s (e.g. good hits selected one per many extremely tight, far-separated neighbor clouds). It also leaves good incidences without actual centered local disks, including displaced curved stock, untreated. These are genuine regimes and not claimed away by choosing another local normalization. This is a restricted exact geometric counting result, not an unrestricted C2 proof.

The independent companion replay exercises the small-curvature graph parameter identities on actual huge-radius balls, the tight per-mark code differences despite varying enormous absolute radius, the affine curvature-coordinate approximation and quadratic variance identity, and a control of near-collinear original local stock directions becoming dispersed after curvature lift. Finite computation checks these new ingredients; the prior entropy lemma establishes the asymptotic counting implication.

An independent true-sphere control uses a radius-2^100 ball and six hit labels with nearly straight original tangent coordinates: every hit has an actual nearest-eight bank consisting of four tiny tangent-plane disk witnesses and four farther tangent-plane misses, with rho_p exactly 1/2. All original normalized triangle areas squared are below 2^-180; the common affine curvature-coordinate transform makes all twenty triangle areas squared exceed 2^-20, with exact quadratic variance checks. In the original xy projection one strip of the tested tiny width contains all six labels, while in the curvature (x,V) projection no such strip contains more than two. A separate four-distinct-equal-cardinality actual trace family at center scale 2^120 supplies a single marked label's four graph codes and curvature-relative parameter comparisons. These are true near-flat geometry ingredient controls, not a claim that the finite six-site sample meets every asymptotic counting constant.
