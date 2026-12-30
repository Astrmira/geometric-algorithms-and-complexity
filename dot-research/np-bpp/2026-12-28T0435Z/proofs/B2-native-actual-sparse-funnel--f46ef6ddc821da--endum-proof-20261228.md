# Uniform actual hard-real semantic-center tube and rank-dependent certified envelope: mode coarea + shared medians + Auerbach determinant geometry

This is an addendum to the actual sparse-seed fourfold funnel global hard-real interval LP proof (2026-12-28). It addresses a precise gap in that proof: total L1 error of one optimizer does not bound the union of independently attainable alternate roles. We prove a UNIFORM tube containing EVERY vector feasible in that same global hard-real LP, even with noisy observed exterior pins, by actual guard conic recovery and equality-mode coarea. Then exact Auerbach/maximal determinant geometry gives a rank-dependent union-of-intervals bound. The affine dimension and the mechanically measured determinant basis are an EXTRA condition, not asserted generically small. All actual type labels below are used only in the analysis, not in the LP or determinant acquisition. This does not solve the residual noisy coupling or arbitrary source problem.

## 1. Setup and actual measured/analytical quantities

Use exactly the prior true connected proper square cubic POSITIVE source image, with k source variables and k source rows, three occurrence modes per variable. Per mode physical interior X count 6L and Y count 5L; boundary equality attaches each of 3L shared material IDs of its true source variable once at that occurrence. Each actual equality row has one X or shared, one Y, and its own actual original exterior guard pad. Every original exterior guard pad is incident to exactly one such row. True mode interior equality graph (with row-nodes subdividing each equality edge if using the incidence convention) has uniform measured/proved edge expansion h>0: every vertex cut of size at most half has at least h times its size crossing incidence edges. This follows from the prior actual mode-expander premise; equivalently a verified unnormalized combinatorial Laplace spectral gap a implies h>=a/2 by applying its Rayleigh inequality to the centered indicator. If using a normalized spectral gap, first use the relevant weighted-volume form and actual bounded degrees to obtain such an unweighted h. We require the actual mode expansion, not a generic graph.

As in the mother proof, z* is a true globally hard-real vector (guard pads 0, guard owners 1, X/shared 1/3, Y 2/3), existing for ANY actual positive source including exact NO. Known numeric Phi* = sum_i |z*_i-1/3| from compiled material type counts, not hidden labels. Observed proposed original exterior pads P_hat and explicit valid upper U on their false inclusions. Define actual blind polytope

 P = { x in [0,1]^N : A x=1 on every actual raw row,
          sum_{i in P_hat} x_i<=U,
          Phi(x):=sum_i |x_i-1/3|<=Phi* }.

As proved in the mother, P contains z*, and all operations below use only its explicit rational constraints. Let M_miss be an independently valid upper on true exterior pads missing from P_hat; this is an ANALYTICAL count and may be supplied by prior raw parser error bound. Define B_p=U+M_miss. For EVERY x in P, total true original exterior pad mass is at most B_p: the observed intersection is a subset of the nonnegative pin sum, and each missed pad is at most1. False positive labels do not invalidate this bound. Actual hard row residual is identically zero.

The prior normalized true guard conic recovery theorem gives, for the entire actual early and terminal guard material set,

 H_g := sum_{true guard i} |x_i-z*_i| <= C_g (P_f/S0) B_p,

where P_f is terminal input count per primitive, S0 its initial seed count, and C_g is the depth-uniform analytic constant in that theorem. Summation across all actual primitives is valid since their true guard material sets disjoint; all true exterior incidences counted once. The factor P_f/S0 is retained, not handwaved. This is applied to EVERY x in P, not only a minimizer of any residual objective.

## 2. Equality-mode coarea with actual shared fiber coupling

Fix any x in P. For each true occurrence mode M, define phase values on the actual interior material graph: X material value x_i, Y material value 1-x_i. An actual internal equality row X_i+Y_j+p=1 then gives absolute phase difference p, a nonnegative actual exterior guard pad value. If the graph uses explicit equality row-nodes, assign its node the arithmetic mean of its two incident phase endpoints. The sum of the two actual incidence edge differences is exactly that same p. Nothing depends on unobserved source solutions.

For any finite graph with edge expansion h as above, any real vertex values f and median a, the layer-cake/coarea identity proves

 sum_v |f_v-a| <= h^{-1} sum_{edges uv}|f_u-f_v|.

Indeed both superlevel sets of f-a>0 and a-f>0 have cardinality at most half (except null-measure thresholds at ties), so integrate the edge-expansion inequalities. Each crossing contributes exactly its absolute value difference in the combined integrals. Thus choosing a_M any median of the actual interior mode node values yields

 e_M := sum_{interior materials i of M}|phase_i-a_M| <= h^{-1} P_M,

where P_M is the sum of its actual internal equality pad masses. All a_M in [0,1]. If there are explicit equality row-nodes the left hand side is only a SUBSUM of the coarea vertex sum, so still bounded.

At boundary equality, actual shared material s and Y endpoint j satisfy x_s+Y_j+p=1, hence |x_s-a_M|<=|1-Y_j-a_M|+p. The three occurrence modes for a true variable v each attach EVERY ONE of its 3L distinct actual shared material IDs exactly once. A boundary endpoint material occurs at most three times since actual degree3 (one suffices in the standard subdivision layout, but use safe3). Consequently

 E_M := sum_{s in actual shared fiber of v}|x_s-a_M| <= 3 e_M + P'_M,

where P'_M is the sum of that mode's actual boundary equality pad masses. All P_M and P'_M count disjoint original exterior pad incidences across all actual modes, so their total <=B_p.

Take one of the three modes M1,M2,M3 of each true variable as its reference, and put a_v=a_{M1}. The TRUE shared fiber equality of IDs (not just count or statistical relation) gives

 3L |a_Mj-a_v| <= E_Mj+E_M1, j=2,3.

Now define an analytical comparison vector z(a): true guard canonical, actual X/shared values a_v, actual Y values 1-a_v, according to their true variable. It need NOT itself satisfy source rows; only its material labels, counts, and deviation objective matter. For each mode interior, distance from z(a) is <= e_M + 11L|a_M-a_v| by triangle; for the shared fiber it is E_M1. Thus per variable nonguard distance <= sum_M e_M + (11/3)(E_M2+E_M3+2E_M1)+E_M1 <= sum_M e_M+9 sum_M E_M. Summing all modes and using the exterior bound,

 H_ng := sum_{nonguard}|x_i-z(a)_i|
   <= 28 sum_M e_M + 9 sum_M P'_M
   <= (28/h+9) B_p.

Here each actual shared label counted only once in H_ng, while it occurs in each of three E_M and is used legitimately in the median comparison. Combined distance

 H := ||x-z(a)||_1 <= [C_g (P_f/S0)+28/h+9] B_p.

This proof uses real box and hard actual row equations; no actual Boolean target. Note in particular the equality-mode term does NOT multiply B_p by the large guard volume.

## 3. Numeric objective forces a uniform global tube

The actual nonguard phase counts are 21L copies of a_v (18L private X +3L shared, once each) and 15L of 1-a_v per true variable. Therefore

 Phi(z(a)) >= Phi* + 6L sum_v |a_v-1/3|,

using 21L|a-1/3|+15L|2/3-a| >= 5L+6L|a-1/3|. The guard contribution is exactly canonical in z(a).

Phi is 1-Lipschitz in L1 on all real vectors by coordinate triangle inequality. Since x in P, Phi(x)<=Phi*. Hence 6L sum_v |a_v-1/3|<=Phi(z(a))-Phi*<=H. On actual coordinates, ||z(a)-z*||_1 = 36L sum_v |a_v-1/3|<=6H. Thus the promised uniform tube is

 EVERY x in P satisfies ||x-z*||_1 <= B,
 B := 7 [C_g(P_f/S0)+28/h+9] B_p.                         (T)

This also controls diameter_1(P)<=2B. When B_p=0 it recovers exact singleton, as in the mother. But if B>0, the absolute guard volume ratio remains. In particular neither (T) nor its relative-to-N version alone implies small coordinate ambiguity. A general convex hull of 0 and the scaled unit coordinate vectors has all feasible points within a fixed L1 tube around0 yet arbitrarily many coordinate intervals of fixed positive width.

## 4. Auerbach/max-det rank inequality and measured exact acquisition

General finite-dimensional lemma. For ANY nonempty compact convex polytope P in R^N, let W=span_R(P-P), d=dim W, D=P-P (compact symmetric), and coordinate widths omega_i=max_P x_i-min_P x_i. If d=0 all widths zero. Otherwise identify W with R^d by a linear isomorphism. Pick v_1,...,v_d in D with maximum absolute determinant (exists by compactness and positive rank). For every v in D write v=sum_j c_j v_j. Swapping column j with v multiplies determinant by c_j, hence |c_j|<=1. Consequently

 omega_i=max_{v in D} v_i <= sum_j |v_{j,i}|;
 sum_i omega_i <= sum_j ||v_j||_1 <= d diameter_1(P).      (A)

The bound does not assume D is a Euclidean ball or that individual optimizing differences share their signs. It follows from actual coordinate expansion in a spanning basis.

For the actual rational explicitly described P of section1, we can acquire a factor2 variant in polynomial bit/time, no need solve global maximum-volume basis selection. Details:

(a) Compute a rational feasible point x0 and a basis of W from actual feasible differences, via rational LP. Start a span W0={0}; for a rational basis of its annihilator in ambient coordinates, separately optimize each normal on P (min and max). If all widths zero, W⊂W0 by annihilator orthogonality, so equal. Otherwise a true optimizing difference enlarges W0. At most N enlargements, each with polynomial many LPs and exact rational elimination. Retain independent difference columns in D. Use actual LP optimum points coming from vertices of the bounded rational extended polytope (absolute auxiliaries have bounded sum, choose exact optimum vertex by standard lexicographic perturbation or sequential coordinate extrema). Every such chosen coordinate vector has polynomial bit length by Cramer's determinant bound in the input. Thus all acquired difference entries have the uniform same polynomial bit bound.

(b) Select actual coordinate subset J of size d where the current basis matrix has nonsingular d×d minor, by exact elimination. Coordinate projection pi_J is an isomorphism on W regardless future basis replacements. For each column j, its unique dual coefficient normal on R^J is the j-th row of the inverse projected basis. Maximize and minimize this exact linear form on P. Their difference is max over D (and also max absolute by symmetry). If >2, replace v_j by the corresponding optimizing difference. Determinant absolute strictly more than doubles and rank persists. Restart checks. If none exceeds2, every v in D has all basis coordinates bounded2.

(c) Each replacement uses actual extreme-point differences with the same polynomial bit bound. On the fixed coordinates J, every nonzero determinant of such entries has absolute at least 2^{-poly(input size)} (common denominator product of at most d² polynomial-bit entries; determinant numerator nonzero integer). Upper bound d^{d/2} by Hadamard since each entry lies in [-1,1]. Thus at most polynomial many strict doublings. LP objective coefficients from inverse matrices also polynomial-bit by exact determinant formula. All tests, replacements, rank and bounds are exactly rational, polynomial bit/time. One may make an independently verifiable certificate of the final |c_j|<=2 inequalities by ordinary exact LP dual optimum certificates.

We obtain explicit actual vectors v_j∈D and measured inequality

 sum_i omega_i <= 2 sum_j ||v_j||_1 <= 2 d diameter_1(P).   (A2)

The measured sum of actual widths (from original N coordinate LPs) is sharper if already computed; (A2) is useful structural control/certificate, and (A) gives the analytical exact bound. No hidden type knowledge in this acquisition.

Apply to (T) and the four-value semantic domains from the mother. Any ambiguous coordinate role interval containing ≥2 values from {0,1/3,2/3,1} has width≥1/3. The actual cubic incidence gives at most 7 material labels in the union of that ambiguous ID and all its incident row endpoint neighborhoods. Thus using the mother's simple valid all-endpoint quarantine envelope Q,

 |Q| <= 21 sum_i omega_i <= 42 d B                         (Q-rank)
and the acquired determinant basis gives directly
 |Q| <= 42 sum_j ||v_j||_1 <= 84 d B.                     (Q-cert)

Both are upper bounds, possibly exceeding N; the exact measured role-domain Q may be smaller, as may the exact coordinate-width sum. d is dimension of the actual LP projection variables x (not artificially introduced absolute auxiliaries). Its value is mechanically verified, bounded by actual real kernel dimension but not asserted small. These bounds say exactly what additional measured dimension × total-error scale would suffice to use chip quarantine. There is no general guarantee that dB is small, even when a single solution is very accurate or all feasible vectors are within a relative tube. We have not closed the previously identified noisy port-scale coupling; in particular P_f/S0 remains in (T). This is a rigorous bridge from physical noisy error to ALL feasible vectors and from their diameter to certified interval ambiguity under a rank condition, not general SAT/SOS/LP sufficiency.

No new raw sample or solver claim.
