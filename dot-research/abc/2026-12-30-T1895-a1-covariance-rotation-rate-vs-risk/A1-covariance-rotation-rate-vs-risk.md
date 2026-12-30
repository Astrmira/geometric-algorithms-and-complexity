# A1 — fixed-spectrum covariance rotation: exact rate geometry and a finite-noise optimizer shift

## 1. Model and minimax angular theorem

Fix literal Euclidean best-neighbor search in a two-dimensional true query plane, one graph, start, and nominal query q0. Assume every local winning comparison on the nominal path is strict (including the terminal site's winning self). Translate q0 to 0. The event that the entire path is maintained is exactly, up to tie boundaries, an intersection of finitely many strict affine halfspaces

C = {x : a_i dot x < b_i for i=1,...,M},   a_i != 0, b_i>0.

Indeed holding each nominal winner's comparisons forces the same successive states and terminal choice, by induction; a violation of at least one necessarily changes the complete nominal path somewhere. Constant comparisons may be removed. The comparison rows arise by cancellation of the common squared query norm. Remove duplicate physical oriented halfspaces (positive scalar multiples with same boundary). A full-rank Gaussian gives all remaining nontrivial comparison boundaries zero mass. Thus the event of any change of the complete path is the union of the halfspace violations, regardless of a later reunion. This does not assume independent site-score perturbations and does not cover a nominal path with a tied decision.

Let query perturbation have Gaussian covariance σ² Q(theta), Q(theta)=R_theta diag(lambda1,lambda2) R_theta^T, where lambda1>lambda2>0 are fixed; the orientation theta is modulo pi. Define

h_i(theta)=b_i²/(a_i^T Q(theta) a_i),
h(theta)=min_i h_i(theta),
F(theta)=1/h(theta)=max_i a_i^T Q(theta) a_i/b_i².

Each h_i is strictly positive and analytic. The small-noise Gaussian exponential failure rate is h(theta)/2, because any halfspace violation has probability upper tail normal with threshold sqrt(h_i)/σ; the maximum of those probabilities lower-bounds their union, and their sum upper-bounds it. Thus the rate-optimal rotation maximizes h, equivalently minimizes F.

Write a_i=(u_i,v_i), z=(cos(2theta),sin(2theta)). The reciprocal rate functions are linear in z:

F_i = A_i+B_i z_1+C_i z_2,
A_i=(lambda1+lambda2)(u_i²+v_i²)/(2b_i²),
B_i=(lambda1−lambda2)(u_i²−v_i²)/(2b_i²),
C_i=(lambda1−lambda2)u_i v_i/b_i².

Consequently all best values are attained among the following O(M²) algebraic circle candidates: the two stationary points of each individual nonconstant function on the circle, and the up to two circle intersections of every equality line of distinct affine functions. Identical affine functions may be grouped for this angular minimax calculation only; opposite physical halfspaces can produce identical rate functions and are still distinct Gaussian failure events. If only one distinct function is active at a minimum, the others have a strict gap and it is a stationary point of that function. Otherwise it lies at an equality intersection. All functions are nonconstant under the assumed nonzero normals and strict anisotropy, so no unhandled flat interval; if lambda1=lambda2 instead, all rotations have the same rate trivially. A constant-only instance can take any rotation.

For rational input rows and eigenvalues, the coordinates and each tested value are a+b sqrt(d) with rational coefficients and d>=0: for equality line w dot z=c, write z=c w/||w||² ± sqrt(||w||²−c²) w_perp/||w||²; stationary points similarly use ±w/sqrt(||w||²). Comparing two exact quadratic-radical values from different fields requires only rational signs and at most two squaring decisions. Compare a+b sqrt(d)+c sqrt(e) by first comparing L=a+b sqrt(d) and c sqrt(e); if signs agree the result is immediate, otherwise compare L²−c²e=(a²+b²d−c²e)+2ab sqrt(d) and restore the sign of L. A single-radical sign is determined by comparing absolute values via squaring when summands oppose. This gives O(M³) exact rational arithmetic operations for candidate enumeration and naive full evaluation (plus coefficient construction); no bit-time or arbitrary-dimension optimization assertion is made.

## 2. Why rate-optimal does not mean risk-optimal

Let p_sigma(theta) be the actual Gaussian failure probability. Assume that h has a unique global maximum at theta0 modulo pi, and that among the active rows

I = {i:h_i(theta0)=h*=h(theta0)}

there are both strictly positive and strictly negative derivatives h_i'(theta0). This is the transverse cusp case, not a smooth unique-active optimum or a flat maximum. Define

Phi(t)=sum_{i in I} exp(−h_i'(theta0) t/2).

Phi is strictly convex and coercive because nonzero derivatives of both signs occur. It has a unique minimum t*. Then every global minimizer theta_sigma of the actual finite-noise failure probability satisfies, choosing the local lift around theta0,

theta_sigma=theta0+σ² t*+o(σ²),                                     (1)

and

min_theta p_sigma(theta) ~ [σ / sqrt(2π h*)] exp(−h*/(2σ²)) Phi(t*).  (2)

In particular, the best rate angle may differ from the true probability-minimizing angle even for arbitrarily small positive noise. With exactly two active rows of slopes +a and −b, a,b>0,

t* = 2 ln(a/b)/(a+b).

If slopes are unequal then the shift is nonzero. It is not just a tie-breaking decision among different optimal rate angles.

Proof. The elementary normal Mills bounds uniformly sandwich the one-dimensional violation probabilities between positive constants times σ exp(−h_i(theta)/(2σ²)) for σ small, since all h_i are bounded above and below away from zero over the compact angle circle. The union is bounded below by the largest single violation and above by their sum. Comparing p_sigma(theta_sigma) with p_sigma(theta0) gives

h*−h(theta_sigma) <= O(σ²).

A minimizer exists by Gaussian probability continuity in theta; the above and uniqueness imply theta_sigma tends to theta0. The active positive and negative derivatives imply h(theta0+delta) <= h*−c|delta| near zero for some c>0 (use one negative derivative for delta>0 and one positive for delta<0). Thus theta_sigma−theta0=O(σ²).

For any bounded t, put theta=theta0+σ²t. Every inactive row has h_i(theta)>=h*+eta for some fixed eta>0 eventually. For two distinct active rows, their whitened unit outward normals u_i(theta),u_j(theta) cannot be identical at theta0. If they were, the original normals would be positive proportional, and equality of standardized thresholds would then make their physical halfspaces duplicates, which were removed. If the normals are opposite, the joint violations are impossible as thresholds are positive. Otherwise their sum has norm strictly less than 2, uniformly near theta0. A joint violation implies

(u_i+u_j) dot Z >= [sqrt(h_i(theta))+sqrt(h_j(theta))]/σ,

with variance ||u_i+u_j||² for standard Z. Therefore joint violations have an exponential rate strictly greater than h*/2 uniformly nearby (choose a sufficiently small fixed neighborhood so the numerator remains close to 2sqrt(h*)). A finite Bonferroni bound shows that the union probability is the sum of the active marginal tails up to an exponentially negligible error. Taylor expansion and Mills ratio uniformly on bounded t yield

p_sigma(theta0+σ² t) / { [σ/sqrt(2π h*)] exp(−h*/(2σ²)) }
 = Phi(t)+o(1).

The normalized minimizers have bounded t, already proved. Any limit point of these t must minimize Phi by uniform convergence and comparison with t*. Strict convexity gives a unique limit; equations (1) and (2) follow. No claim is made for changing stock, degenerate Gaussian covariance, smooth maxima, or multiple global rate maximizers.

## 3. A literal three-site rational example

Use nominal source s=(0,0). Its two neighbors are reflections of s across the lines a_i dot q=1 with outward normals

a1=(3/10,4/5),   a2=(5/26,−12/13).

They are the rational sites p1=(60/73,160/73), p2=(260/601,−1248/601). The source's self-stop event is exactly both comparisons <=1, by perpendicular-bisector distance algebra and the self-first tie rule. The other sites are sinks. Use lambda1=4, lambda2=1.

At theta0=0 both F_i=1, hence h*=1. For arbitrary theta,

F_i(theta)−1 =
3[(a_iy²−a_ix²) sin²(theta) + 2 a_ix a_iy sin(theta) cos(theta)].

Both coefficients a_iy²−a_ix² are positive, and the cross term coefficients have opposite signs. Whenever theta is not 0 modulo pi, choose the row with nonnegative cross term; its F_i−1 is strictly positive. Thus theta0=0 is the unique global rate optimum modulo pi. Its active squared-margin derivatives are

h_1'(0)=−36/25,  h_2'(0)=180/169.

They are strictly opposite and unequal. Taking a=180/169, b=36/25 in Section 2 gives a/b=125/169<1 and t*=2 ln(125/169)/(180/169+36/25)<0. Therefore any genuine optimizer rotates a nonzero amount of order σ² away from the unique rate optimum. This is an exact actual navigation example, not an arbitrary unrelated region.

## 4. Uniform finite-noise strict comparison for 0<σ<=1/16

The example admits a direct, rationally checkable stronger statement: for every σ in (0,1/16], the explicit orientation with tan(theta)=−σ²/4 has strictly smaller failure probability than theta=0. It is not claimed optimal at finite σ.

Let s=σ², s_max=1/256, t=tan(theta)=−s/4. Write the common positive comparison scale M_sigma=σ exp(−1/(2s))/sqrt(2π). The halfspace violation probability with reciprocal margin F obeys the upper Mills bound

p_i/M_sigma <= sqrt(F) exp((F−1)/(2sF)).

Use the exact identity F_i=1+3[(a_iy²−a_ix²)t²+2a_ix a_iy t]/(1+t²). Put D_max=1+s_max²/16 and N_i=(3/2)[ (a_iy²−a_ix²)s_max/16 − a_ix a_iy/2 ]. Then for row 1, whose xy is positive, F_1<1 and

(F_1−1)/(2s F_1) <= (F_1−1)/(2s) <= N_1/D_max <= −179/1000.

For row 2, whose xy is negative, F_2>1 and

(F_2−1)/(2s F_2) <= (F_2−1)/(2s) <= N_2 <= 67/500.

These rational endpoint inequalities are verified explicitly (N_1/D_max=−4713312/26214425, N_2=56841/425984). Also sqrt(F_1)<=1 and sqrt(F_2)<=(1+F_2)/2<=1+(67/500)s_max. Thus by the union bound the tilted risk divided by M_sigma is at most

exp(−179/1000) + [1+(67/500)s_max] exp(67/500).

For x>=0 use exp(−x)<=1−x+x²/2. For 0<=x<3 use exp(x)<=1+x+x²/[2(1−x/3)], since k!>=2·3^(k−2) for k>=2. The resulting exact rational upper bound equals

72673203791/36684800000 < 991/500 = 1.982.

At theta=0 both Gaussian margins are 1, and the whitened unit normals are (3/5,4/5) and (5/13,−12/13), with correlation −33/65. Their sum has squared norm 64/65, so a joint violation is bounded above by the single Gaussian tail at standardized threshold sqrt(65)/(4σ). Relative to M_sigma, Mills upper gives at most (4/sqrt(65)) exp(−49/(32s)) < exp(−1/s). Using exp(1/s)>=1+1/s+1/(2s²), the joint relative contribution is at most 1/(1+256+256²/2). Each marginal scaled tail is at least 1/(1+s) by the lower Mills bound. Hence the actual risk at theta=0, scaled by M_sigma, is at least

2/(1+s_max) − 1/(1+256+256²/2)
=16908543/8487425 >249/125 =1.992.

The tilted upper 1.982 is strictly below the base lower 1.992 uniformly for every 0<σ<=1/16. This uses only elementary Gaussian tail inequalities plus exact rational arithmetic, rather than numerical risk integration. It also confirms the directional asymptotic without assuming event independence.

## 5. Independent controls

The exact JS replay implements the finite quadratic-radical circle candidate search and exact sign comparison across different radicands. It checks 35 rational banks (30 deterministic random, the unequal-slope actual graph, opposite oriented halfspaces with same rate function, duplicate and dominated rows, symmetric optima, isotropic degeneracy). There are 488 algebraic candidate records, 2,551 candidate-row evaluations, and 5,670 independent rational unit-circle samples whose rates cannot beat the candidate minimum. Every generated candidate is checked for exact circle membership and any designated equality. Further controls check the literal reflected sites against the two required halfspaces on 3,721 rational query samples, the unique rate optimum on 2,002 rational projective angle samples (including theta=pi/2), both exact margin derivatives and active correlation, the uniform finite-noise inequalities above, and six exact per-scale Mills and exponential bounds at σ=1/16,1/32,1/64,1/128,1/256,1/1024. The finite samples supplement the analytical minimax and risk proofs, not replace them.

Files A1-covariance-rotation-rate-vs-risk-replay.js and A1-covariance-rotation-rate-vs-risk-data-meta.json and -data-1.json / -data-2.json (the metadata's banks count is replaced by the concatenated arrays to reconstruct replay output). Running Node produces deterministic JSON. This directly separates rate and finite-risk objectives for a true anisotropic query with fixed spectrum, and does not address choosing quantization bits, arbitrary dimension, or a graph rebuilt under noisy geometry.
