# C5: every allowed common-pair star is jointly realizable by true ordinary balls on one shared SPD stock

## Precise statement

In any generic four-block Tverberg direction normal form of the C5 sixteen directions in R4, fix two labels a,b. If some allowed triple contains both, then there is one positive definite metric Q on the direction space and one excluded pole of the resulting genuine S^3 stock such that **every allowed triple {a,b,i} is simultaneously a strict ordinary three-dimensional ball trace** after stereographic projection. The metric and pole may depend on the chosen pair. A triple is allowed iff it contains no entire homogeneous positive block of size 2 or 3. Nonallowed triples cannot be strict caps for any positive radial lengths because the origin is a convex combination of that block. Thus this achieves the full possible pair star, not merely some chosen subfamily.

The direction normal form has four disjoint positive simplex blocks of sizes (4,4,4,4), (3,4,4,5), (3,3,5,5), (2,4,5,5). Every <=4 subset containing no entire small block is independent, and all <=4 minimal circuits are homogeneous positive. We use precisely this property, not arbitrary direction stocks. Existence of a common metric for each separate star does not imply a single metric realizes all pair stars, and does not resolve free H(16,3).

## 1. Anchor plane and the nonzero projected rays

Since at least one allowed triple contains a,b, the two anchor vectors u=v_a, v=v_b are independent: otherwise their minimal dependence would be a homogeneous positive two-block, forbidden in every triple containing the pair.

Let W=span(u,v). Decompose each v_i=y_i+w_i using the Euclidean orthogonal projections P_W and P_perp onto W and its complement. The latter dimension is two.

For i outside the anchors, w_i=0 iff {a,b,i} contains a complete positively dependent smaller block. In the forward direction, the three vectors are dependent, so contain one of the smaller positive circuits. It must involve i because the anchors independent; either it consists of i and one anchor, or all three. Thus v_i is the negative of a positive combination of a nonempty subset of the anchors. Conversely a complete positively dependent block contained in this triple must involve i, making w_i=0. So the allowed third labels are exactly the nonzero projected vectors.

No two distinct nonzero w_i,w_j can lie on the same positive ray. Otherwise {a,b,i,j} is dependent and must contain a smaller homogeneous positive circuit. As a,b independent and w_i,w_j nonzero, that circuit must involve both i,j; projecting its positive dependence onto W-perp forces the two projections to be oppositely directed (both coefficients positive), contradicting the same positive ray. Antiparallel projected directions are allowed and cause no issue.

## 2. Joint anisotropic metric construction

Choose g0 in W satisfying g0.v_a>||v_a|| and g0.v_b>||v_b||, possible by anchor independence. For any zero-projection outside label, g0.v_i<0 by the positive-circuit conclusion above.

For each allowed third label i, choose a vector h_i=t_i w_i in W-perp with
h_i.w_i>||w_i||,
h_i.w_j<||w_j|| for every other nonzero projected label j.
Indeed start with t=1/||w_i||, where the first is equality and each latter strict by strict Cauchy-Schwarz (not the same positive ray). Increase t slightly; finitely many inequalities remain strict.

With epsilon>0 define the single common SPD matrix
Q_e = P_perp + epsilon^2 P_W
and its positive square root M_e=P_perp+epsilon P_W. Let
s_j=||M_e v_j||=sqrt(||w_j||^2+epsilon^2||y_j||^2).
Use the cap normal in the original direction space
A_i=epsilon g0+h_i.
Then A_i.v_j-s_j is strictly positive on a,b for every epsilon>0, and strictly negative at all zero-projection outside labels. For all other labels it converges, as epsilon->0, to h_i.w_j-||w_j||, with exactly i positive. The finite strict margins remain strict simultaneously for every allowed third i when epsilon sufficiently small. Explicitly put mu_ij=|h_i.w_j-||w_j|||>0 for all nonzero projected j. The change from the limit is bounded in absolute value by
epsilon (|g0.y_j|+||y_j||)
using the triangle inequality for sqrt(||w_j||^2+epsilon^2||y_j||^2). Any positive epsilon less than the minimum of mu_ij/[2(|g0.y_j|+||y_j||)] over nonzero denominators suffices (terms with zero denominator impose no restriction).

The actual stock X_j=M_e v_j/s_j is on the genuine unit S^3. Its cap normal is N_i=g0+h_i, because M_e N_i=epsilon g0+h_i. Thus N_i.X_j>1 characterizes exactly {a,b,i}. All original direction rays are distinct (a positively proportional pair would be a mixed two-circuit), so these labelled sphere sites are distinct and each is an exposed extreme point.

## 3. A single common excluded pole and actual ordinary balls

The ideal pole p0=-g0/||g0|| is in W and satisfies N_i.p0=-||g0||<1 for every i, since h_i perpendicular to W. Take a pole sufficiently near p0 and distinct from every site: finitely many caps and sites leave such a choice, and a rational unit pole can be used when the directions are rational by density of rational spherical points. It lies strictly outside all requested caps.

Use an orthogonal map taking this pole to e4 and then ordinary stereographic projection. Every requested spherical cap with normal n and intercept 1 satisfies n_4<1, so is the ordinary open ball with center n_[1:3]/(1-n_4) and squared radius (||n||^2-1)/(1-n_4)^2. (These radii strictly positive because each cap contains its requested sphere points strictly.) This one projection works for every star trace, proving actual ordinary-ball realization on the same real three-dimensional stock.

If the original directions are rational, the projection matrices and g0 can be rational; each t_i and epsilon can be chosen rational in the strict open intervals. The normalized sphere and stereographic coordinates may have square roots and are exact real algebraic. Rational pole, orthogonal Householder, ball centers and squared radii can all be taken rational. No claim of necessarily rational site coordinates is needed.

The argument extends in ambient direction dimension d to an independent anchor set of size r with 1<=r<=d-2, whenever every minimal dependence on <=r+2 labels is homogeneous positive. The projection is onto its (d-r)-dimensional complement, each allowable one-label extension has nonzero projection, and distinct extensions cannot have the same positive projected ray by the same positive-circuit proof. The common SPD and common excluded-pole construction is identical for all allowed (r+1)-label traces. The resulting stereographic ranges are ordinary (d-1)-balls. This is a statement about the stated homogeneous-small-circuit geometry.

## 4. Exact constructive controls for all pair stars in four real direction stocks

input.json records four independent integer 16-direction stocks, one in each positive-block profile, with exact block sums zero. verify.py first confirms all 7280 rank4 conditions, including structural zeros. For every unordered anchor pair admitting an allowed triple, it computes its rational Gram projection onto W, checks each zero-projection label is exactly a forbidden extension, and constructs all h_i by increasing dyadic precision. For a rational projected squared norm q, choosing (floor(sqrt(2^(2k)/q))+1)/2^k ensures strict self selection; all remaining projection comparisons are exact rational sign/square tests. It then chooses epsilon dyadically small enough to satisfy every star literal via exact quadratic-field comparison. The resulting common SPD is M_e^2. A single rational pole outside every cap is found by exact rational comparisons from a deterministic dense spherical enumeration.

The replay independently transforms the sites via the rational Householder, computes each ordinary ball center and squared radius, and evaluates the actual ordinary ball power after multiplication by the positive stereographic denominator squared. Its sign in Q(sqrt(q_j)) is determined by rational square comparison, independently compared with the spherical cap sign. This is the same exact actual algebraic ordinary-power identity as the earlier pair-compatibility packet; no floating solver or random sampling is used in the verifier.

Every one of the 479 nonempty stars across these four stocks is checked (the missing anchor pair is the positive two-block, admitting no allowed extension). The per-profile results are:

(4,4,4,4): 120 stars, 1680 true requested triples, 26880 exact ordinary powers;
(3,4,4,5): 120 stars, 1677 true requested triples, 26832 powers, 3 zero-projection controls;
(3,3,5,5): 120 stars, 1674 true requested triples, 26784 powers, 6 zero-projection controls;
(2,4,5,5): 119 stars, 1638 true requested triples, 26208 powers, 28 zero-projection controls.

Total 6669 simultaneous-star requested triple instances, 106704 exact ordinary powers, all strict. The largest epsilon dyadic exponent used is 33, largest h precision exponent 29. These are finite specific controls, not asserted uniform quantitative bounds. The two independent native replays are byte-identical. Run python3 verify.py with assertions enabled; only the standard library is needed.

Consequently no common-pair family can be a higher-order incompatibility obstruction in the full shared-SPD model of this direction skeleton. The previously found genuine three-request incompatibilities require combining distinct pair stars, as their minimal six-label and seven-common-label examples explicitly do. The unrestricted H16 remains open.
