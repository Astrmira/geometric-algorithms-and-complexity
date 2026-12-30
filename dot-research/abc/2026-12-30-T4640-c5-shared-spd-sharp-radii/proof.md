# Exact shared SPD trace cones, actual all-seven-old-hole deformation, and seven sharp metric robustness thresholds

## 1. Common-metric trace-cone theorem (arbitrary dimension)

Fix distinct physical coordinates P⊂R^d in affine general position (every d+1 labels affinely independent). Let a common symmetric positive definite matrix Q define the squared-distance metric, so the selected sign of an ellipsoid has score u·p + b − pᵀQp. A global nonsingular linear coordinate map A corresponds precisely to Q=AᵀA; every SPD Q has such a real map. Translation is irrelevant, and positive common rescaling of Q preserves attainable trace labels.

For a (d+2)-substock K use its unique all-nonzero physical affine relation lambda, satisfying sum lambda_i p_i=0 and sum lambda_i=0. Unlike the isotropic GP circuit packet, **no assumption of metric-lift general position for Q is needed**. Define the symmetric moment matrix M_K=sum lambda_i p_i p_iᵀ and W_K(Q)=<M_K,Q>=sum lambda_i p_iᵀQp_i. The metric score vector on K ranges over precisely the affine hyperplane sum lambda_i z_i=−W_K(Q). As before, if the requested labels T∩K match the positive-lambda side, feasibility requires W_K(Q)<0; if they match the negative-lambda side, it requires W_K(Q)>0. If neither sign partition matches, the terms lambda_i z_i have both signs and can attain any real sum using positive magnitudes; there is no restriction. At W_K(Q)=0 both matching sign sides are forbidden. By finite Helly for the affine (u,b) inequalities, a metric trace on the entire stock is feasible exactly when every such (d+2)-substock restriction is feasible. Under affine GP all smaller subsets are feasible for arbitrary Q. For nontrivial metric traces positive definite Q ensures the usual real ellipsoid interpretation of the score, and strictness gives positive squared radius.

Thus the set of SPD shapes permitting each requested trace is a convex open cone given by **strict homogeneous linear inequalities in Q**, even at degenerate lifted metric configurations. The joint metric-feasibility set of any prescribed family is the intersection of these open cones. This does not mean the metric realizing one trace uses the same center/radius as another: each trace has independent u,b, as required.

Put m=d(d+1)/2. Normalizing tr(Q)=d or one leaves an open convex SPD subset in an affine space of dimension m−1. Finite Helly implies any family of trace requests that cannot share a metric already has an incompatible subfamily of at most m requests (d=2: three; d=3: six). This is a useful fixed-stock bridge to C4 metric palettes: form the finite incompatibility hypergraph on requested traces, with minimal infeasible families as hyperedges of size at most m. The minimum size of a shared metric palette is exactly its proper chromatic number, since assign each request one realizing metric for one direction, and any proper color class has no infeasible subfamily and hence a common SPD shape for the other. A singleton infeasibility means no finite palette. This characterization uses affine GP and ordinary ellipsoids; no claim is made that all possible trace regions attain the Helly rank.

## 2. Fixed physical main-seven stock and literal metric witnesses

All results below fix one actual integer 16-point stock P (input.json; original inside pair/triple catalogue 85/208 and seven safe five masks 2480,3220,3248,4291,17419,28992,47168). A safe five is a five-label set containing no complete exact ordinary three-point trace. Its seven masks at the identity are not presumed invariant under a shape change.

Use six independent entries q=(Q_xx,Q_yy,Q_zz,Q_xy,Q_xz,Q_yz). For each affine circuit choose its sign so W_K(I)>0 (the seed has no five cospherical points). The SDP linear row in q is sum lambda_i (x_i²,y_i²,z_i²,2x_i y_i,2x_i z_i,2y_i z_i), divided by a positive gcd to give an exact integer primitive row. There are 4,368 such circuit rows, each from actual physical affine determinants; the code checks positive seed orientation. For each of the 61 distinct desired triples among the seven old safe fives, build the entire signed row cone as in section 1.

The input includes a literal strict SPD shape for each of these 61 requests individually. Replay tests the three Sylvester leading minors and every signed circuit inequality exactly. These are not asserted near-optimal. Discovery used numeric min-norm cone search, exact positive row certificates, and valid rational PSD cuts vᵀQv>0 when a candidate shape violated positive definiteness. Every claim in the replay instead uses the resulting exact literal matrices and identities. In a simultaneous feasibility search a finite set of 16 rejected combinations (2 pairs, 9 triples, 5 four-request groups) has a literal positive dependence of the required trace rows and/or valid PSD directional rows. The certificate verification checks all rows are indeed required by one listed trace or by positive definiteness, weights are strictly positive, and their weighted six-vector sum is exactly zero. These are **partial exact incompatibility controls**, not a proof that all seven holes are unchangeable.

In fact the search found the following single joint feasible SPD matrix:

    q = (4650742,2863640,10000000,832277,-5875475,1503472).

Its leading minors are 4650742, 12625365816151, 2180658319889518472, all strictly positive integers. It simultaneously realizes the exact triple masks

    416, 1033, 38912, 16704, 3200, 193.

Each original five-mask contains at least one of these six triples (one request covers two holes). The verifier checks every strict circuit inequality for every requested triple and reconstructs the **entire** ordinary metric catalogue using the local circuit rule. All 4,368 weighted moments are nonzero. Under this common shape there are 70 ordinary pairs and 168 ordinary triples; the original seven safe five masks are all destroyed. However there are **327 other safe five masks**; the old 208-trace catalogue loses 88 and gains 48, 701 local five-circuit orientations change, and the true global optimum has not improved. This is a genuine counterexample to any claim that some *original* safe five necessarily survives every common SPD metric, not a counterexample to the free safe-five conjecture or a solution of unrestricted H(16,3).

### Physical (not just abstract metric) realization

For q above form the exact rational LDLᵀ factorization of Q divided by max absolute entry. All diagonal D values are strictly positive. A real factor A=√D Lᵀ would implement the common metric. Replace each square root by the rational floor at denominator 2^100, calculated by exact integer square root, and form a rational upper triangular map B. Its positive determinant and common-denominator integer coordinate image are checked explicitly. Because all weighted local moments of the exact Q are nonzero, sufficiently fine approximation must preserve their signs; the stated finite approximation is directly checked by the full actual primitive circuit catalogue, with no reliance on an unquantified perturbation assumption. The actual rational 3D image has exactly the same 70 pair and 168 triple masks.

Independently enumerate physical sphere supports on this rational affine image, using all 1,820 actual four-point supports for pairs and again for triples; direct 2×29,120 integer power comparisons reproduce every ordinary and two-sided true mask. (The transformed two-sided catalogue has 70 pairs and 169 triples.) Thus the successful destruction of the old masks is geometric and exactly physically realized.

## 3. Seven sharp individual metric robustness radii (global SPD quantifier on fixed stock)

Here use the six-coordinate unweighted Euclidean norm of q (off-diagonal entries counted once, not the Frobenius convention). Normalize tr(Q)=3, so the seed is I=(1,1,1,0,0,0). For an original safe five H define

    rho_H = inf { ||q−I|| : Q SPD, tr Q=3,
                           some exact triple T⊂H is a metric trace }.

We compute every rho_H **exactly** as a rational squared algebraic value, with strict endpoint behavior. This is the radius of guaranteed safety of that old mask under arbitrary normalized SPD deformation, not a claim about all metric shapes above the radius.

For a desired triple T absent at I, every matching circuit that forbids T at I must reverse its moment sign. For its seed-positive primitive row r, let w=r·I>0 and n=(1,1,1,0,0,0). Any q=I+x with n·x=0 realizing T has r·(I+x)<0, hence

    ||x||² > w² / || r − (w/3)n ||²
           = 3 w² / (3||r||²−w²).                       (4)

If the projected denominator were zero, that reversal would be impossible on the trace-three hyperplane; all literal rows used here have positive denominators. The strict lower bound for T is the maximum over its seed-blocking rows. For each H take the minimum over its ten triples. These are global necessary distance lower bounds, evaluated only with rational cross products and squared norms.

For five of the seven masks, the minimizing candidate T's farthest wall lower bound (4) is sharp. Indeed its orthogonal projection onto the wall has integer representative

    N I − w(3r−w n),     N = 3||r||²−w²,

with trace 3N and r-moment zero. The literal replay verifies its SPD principal minors and **all weak signed circuit constraints** for T. Since we have a strict SPD witness for T from section 2, mixing this trace-normalized projection with that witness gives actual strict-metric T witnesses arbitrarily close to the projection (both SPD and convex linear inequalities are preserved). Therefore the infimum equals the stated wall distance. At that distance T is not actually realized because the blocking inequality is still strict; an arbitrarily small positive mix moves past it.

For each of the other two minimizing T, a single farthest-wall projection fails additional trace constraints. The replay instead provides an exact rational KKT certificate for the nearest point of the whole weak linear trace cone at trace three. Write every signed trace row as r with constraint r·q>0, and set w=r·I, a=3r−w n, b=−3w. In trace-zero coordinates x=q−I the weak constraints are a·x>=b. Choose the certified two active rows a_i with positive multipliers mu_i. Solve their Gram system

    (a_i·a_j) mu_j = b_i

by exact rational Cramer determinants and set x*=sum mu_i a_i. Check the two active equalities and **every** target weak inequality at x*, as well as SPD of I+x*. Then for any weak feasible x,
    x*·(x−x*) = sum mu_i(a_i·x−b_i)>=0,
so ||x||²>=||x*||²; for every strictly feasible x the bound is strict. This is a sufficient exact global optimality certificate, regardless of how the active set was discovered. Mixing with the known strict SPD witness again approaches the optimizer from within the strict trace cone. The two actual active pairs are main mask 4161, circuit masks 4216 and 4185 with the seed-positive moment requiring reversal, and target 12544, circuit masks 12562 and 37138 likewise requiring reversal.

Finally, for **each** of all seven H check that the exact lower bounds (4) of each of its nine other triples are at least the selected candidate's exact achieved limiting distance². This handles all competing traces, not just the one chosen by a numerical solver. Therefore each old mask is safe for **every** SPD q with norm distance <=rho_H; for any epsilon>0 some strict SPD q within rho_H+epsilon makes it unsafe. No claim is made that all q farther away make it unsafe.

In the input ordering of old masks, the minimizing triples, exact method and approximate radii are:

    H=2480:   T=416,   one wall, rho=0.00007850601484445478
    H=3220:   T=3076,  one wall, rho=0.2671412803899558
    H=3248:   T=1168,  one wall, rho=0.31432461475340084
    H=4291:   T=4161,  two active rows, rho=0.2405690704055469
    H=17419:  T=1034,  one wall, rho=0.2687463305277074
    H=28992:  T=12544, two active rows, rho=0.5874661197041986
    H=47168:  T=38912, one wall, rho=0.1027885470027423

All underlying values are exact rational squared distances and literal rational limiting SPD matrices in the verifier. Every competitor comparison is exact. In particular any SPD trace-three metric simultaneously destroying all seven original masks must have distance strictly larger than rho_28992≈0.5874661197. The actual joint witness of section 2 has distance about 1.381529 and suffices; the exact joint infimum is not claimed. This is a global shape-space quantitative result on fixed physical coordinates and does not apply to arbitrary independent point relocations.

## 4. Exact finite metric-line sweeps (negative exploration, sharply scoped)

For two literal SPD shape endpoints Q_a,Q_b, trace-normalize and sweep the complete closed line segment. Every local weighted circuit moment is affine-linear in the segment interpolation t. For endpoints with all moments nonzero, each opposite-sign circuit has exactly one internal rational zero, same signs have none. Sort all zeros by exact reduced rational comparisons, grouping exact coincidences. On an open interval the entire trace catalogue is constant. At each circuit zero update the pair/triple blocker contributions from its old forbidden partition to the complementary forbidden partition. Track blockers per requested triple and covers per five-mask incrementally; endpoint reconstruction is independently compared to direct blocker enumeration. At an internal wall, the zero-moment circuit forbids **both** matching patterns, so the actual true catalogue is the intersection of the adjacent open catalogues (grouped coincident crossings obey the same fact). Hence safe count at that wall is no smaller than in either adjacent interval. The endpoints in these tests are all nondegenerate. Exact open-interval minima therefore suffice for the *closed* segments.

First use the 63 literal SPD endpoints consisting of I, the 61 independent target witnesses, and the joint witness in section 2. Across every one of their 1,953 pairwise segments there are 1,591,228 internal wall events, all distinct per segment, and 1,593,181 open intervals. The minimum safe-five count is seven. This is an exact finite family result, not an arrangement search over the entire five-dimensional SPD shape space.

Separately exploratory numerical nearest-shape projections produced 61 further exact rational verified strict SPD target witnesses close in some cases to I (not claims of numerical QP exactness). The archive records these literal matrices, checks every SPD leading minor and target inequality, then sweeps each of their 61 segments from I exactly. This gives 31,934 distinct internal walls and 31,995 open intervals, with the same minimum seven. The nearest-by-one-target endpoint for mask416 is about 7.9039e-5 from I and has nine safe five masks, so even this tiny target destruction creates new holes. These lines too are finite exact controls, not all metrics, and no better physical H(16,3) configuration is asserted. The exact individual old-mask thresholds in section 3 are independent of this exploratory sampling.

## 5. Reproduction

Run node replay.js. It reconstructs the metric circuit inequalities from actual integer physical coordinates, directly verifies all 61 literal individual SPD witnesses, the 16 partial incompatibility certificates and the successful six-request joint metric, the true 3D rational affine image including full physical sphere powers, and all seven exact individual-hole threshold certificates and competitor inequalities. It also repeats both full exact metric segment sweeps with endpoint checks. No floating optimization is needed for any asserted theorem or finite result; numerical discovery is deliberately separated from the exact literal verifiers. The input includes rational near-target endpoints as finite controls, not a claim about their projection optimality. All exact outputs are compared against expected.json. The common-trace convex-cone theorem gives a bridge to fixed-stock C4 metric palette compatibility; the specific quantitative and physical results concern only the given main-seven stock, not unrestricted C5.
