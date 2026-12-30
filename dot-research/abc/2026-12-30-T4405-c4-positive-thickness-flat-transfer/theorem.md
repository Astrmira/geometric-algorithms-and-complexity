# Exact affine-flat arrangement transfer to positive-thickness spherical oblate AND prolate ellipsoids

## Main theorem and negative finite bound

For every d>=3 and every constant C there is a finite n-label rational stock on the unit sphere S^(d-1), an integer k, and **one prescribed oblate ellipsoid** with half-axes

    (a,...,a,b), a=1/4, 0<b<=1/4,

such that the family of all its rigid copies has weak heavy-range net size greater than C n/k. In fact the same conclusion holds for the opposite **prolate** shape (a,b,...,b), with only one long axis and all remaining widths equal: see section 6. Every range in the actual lower witness is a congruent copy with center on a stock label, contains at least k strictly interior labels, and the stock can be in affine general position (no d+1 coplanar). Thus there is no uniform O_d(R) upper, R=n/k, for finite spherical weak nets of arbitrarily thin congruent ellipsoids, even in d=3 and with fixed major-axis size. This is a negative answer to the missing O(R) part of the preceding pure piercing laws, not a refutation of the proved O_d(X) pure upper. The thin-axis parameter b can and will depend on the instance; no unbounded multiplier for one fixed positive b is claimed.

The geometric reason is a more general exact transfer theorem:

Given a finite rational planar stock and a finite family of rational lines, each with at least one stock point, a similarity followed by stereographic embedding produces a rational sphere stock and a corresponding family of actual congruent **positive-thickness** ellipsoids with (a,a,b) above, such that

* every line-stock incidence and nonincidence is exactly preserved, with strict interior or strict outside;
* every subfamily intersection pattern is exactly preserved (nonempty iff the corresponding lines are concurrent, and if nonempty the physical ellipsoids have a common strict interior point);
* the ordinary integral and fractional weak piercing numbers agree exactly with those of the original lines.

This is a transfer of the full finite nerve and traced incidences, not merely a limiting analogy. There is an explicit rational positive b after coordinate scaling. The same transfer works for finite arrangements of arbitrary fixed-dimensional rational affine flats in R^m, using congruent ellipsoids in R^(m+1) of long-axis multiplicity flat-dimension-plus-one, as detailed below.

## 1. Shrink a line arrangement, preserve all its feasible concurrency points

Let P be a finite rational planar stock, and L its chosen finite rational line family; every line contains some label of P. Choose as candidate points all labels of P and all intersection points of nonparallel line pairs (rational). Every nonempty common intersection of a nonempty subfamily has a candidate representative: if at least two nonparallel lines meet, the intersection is their unique pair point; if no independent pair exists, nonempty intersection means all lines coincide and a label suffices. Any weak line piercing set may therefore be replaced by candidate positions without increasing size, and the same holds for weights on weak points.

Scale and translate the entire finite candidate set so it lies in the closed planar disk of radius eta=1/64 about 0. For a rational input the similarity can be chosen rational, and preserves all incidence/concurrency. Use scaled line equations

    alpha_i x + beta_i y = gamma_i,

with integer coefficients by clearing denominators, not both alpha_i,beta_i zero. Let B>=1 bound the absolute values of all these integer coefficients and Q>=1 be a common integer denominator of the scaled stock coordinates.

## 2. Stereographic embedding and actual rigid ellipsoids

Write sphere north N=(0,0,1), south S=(0,0,-1). Use

    J(x,y)=(2x/(1+r²),2y/(1+r²),(r²-1)/(1+r²)), r²=x²+y²,
    pi(X)=(X_x/(1-X_z),X_y/(1-X_z)), X_z<1.

Then J maps the plane into the unit sphere exactly and pi(J(x,y))=(x,y). For the line i put n_i=(alpha_i,beta_i,gamma_i). Its lift lies in plane

    n_i dot X = gamma_i,

passing through N. Choose any stock label p_i on line i and center C_i=J(p_i). This is an actual unit-sphere stock label in that plane. Every candidate lift satisfies ||J(p)-S||=2||p||/sqrt(1+||p||²)<=2 eta. For any candidate on line i, its in-plane distance to C_i is <=4 eta=1/16<a. It therefore belongs strictly to the actual ellipsoid

    E_i={X:(||X-C_i||²-N_i)/a²+N_i/b² <=1},
    N_i=((X-C_i) dot n_i)²/||n_i||²,
    a=1/4,  b=1/(100 B³ Q).

This quadratic ellipsoid has the same prescribed axes (a,a,b) for every i: two axes in the line's lifted plane and the thin one in the normal direction. All parameters are rational in the displayed quadratic score, even though a normalized normal need not have rational coordinates.

Because b<=a, any point X of E_i lies within distance a of C_i, hence within distance a+2 eta<1/2 of S, so X_z<-1/2 and pi is always defined. In particular no weak point at the common north pole works. Membership implies

    |n_i dot X-gamma_i| <= ||n_i|| b,
    |alpha_i pi(X)_1+beta_i pi(X)_2-gamma_i|
       = |n_i dot X-gamma_i|/(1-X_z) <= 2B b.                 (R)

This is the decisive positive-thickness residual bound, valid for arbitrary weak points anywhere in actual 3-space, not only on the sphere. Since any nonincident scaled stock coordinate has exact integer-multiple-of-1/Q residual of magnitude >=1/Q>2Bb, the trace is exact as claimed. All intended hits are strict by the in-plane distance argument.

## 3. Inconsistent planar line system cannot be approximately hit together

For any subfamily of these line equations that has no common solution, there is an inconsistent pair or triple with integer dependency coefficients lambda:

    sum lambda_j (alpha_j,beta_j)=0,
    |sum lambda_j gamma_j|>=1,
    sum |lambda_j| <= 6 B².                                     (I)

If two parallel equations conflict, take their cancelling coefficients from a common nonzero component, of magnitudes <=B. This is already a pair witness with nonzero integer right-hand difference. Otherwise normals have rank two and choose two independent equations. If the family is inconsistent, some third equation fails at their intersection. Use the three signed 2x2 minors of the normals for lambda. Each magnitude is <=2B²; the right-hand sum is the nonzero integer determinant of the three augmented rows. This proves (I) for every inconsistent family, including purely parallel systems. Equations of repeated identical lines cause no problem.

If all chosen ellipsoids contained one point X, apply (R) to every equation in its subfamily. The weighted residual sum for the inconsistent certificate would have magnitude >=1 but at most

    2B b * 6B² = 12 B³ b <1,

contradiction. Hence every actual ellipsoid subfamily with a common point corresponds to genuinely consistent planar lines. Conversely every nonempty planar common intersection has a chosen candidate point p in the small disk; J(p) lies in the strict interior of every corresponding ellipsoid. This proves exact nerve equality, with strict physical witnesses for all positive faces. All equations (including near-parallel distinct ones) are handled; no genericity assumption on the starting arrangement.

Any weak piercing point's set of hit bodies can thus be replaced by one planar point common to their lines (ignore unused points). Conversely a weak line hitting position can first be replaced by a candidate as in section 1, then lifted to a simultaneous strict ellipsoid hit. Therefore weak hitting numbers agree exactly. Transferring arbitrary nonnegative fractional mass on points by these replacements gives the same equality for fractional hitting; no change in total mass is needed. Since the traced stock incidences are also identical, every fixed line-heavy threshold selects the same family after transfer.

## 4. Consequence: genuinely superlinear-in-R weak sphere nets, dimension 3 and above

The needed existing lower bound is explicitly **weak**, not strong: Noga Alon, *A Non-linear Lower Bound for Planar Epsilon-nets*, Discrete Comput. Geom. 47 (2012), 235–244, Theorem 1.3 and Section 3, DOI https://doi.org/10.1007/s00454-010-9323-7 (publisher PDF https://link.springer.com/content/pdf/10.1007/s00454-010-9323-7.pdf). For every C it supplies a finite planar point set whose weak line net exceeds C/epsilon. In its proof choose integer alphabet k>4C and sufficiently high dimensional [k]^m under generic projection to the plane; n=k^m; designated combinatorial lines have exactly k labels. The density Hales–Jewett theorem forces their strong transversal to exceed n/2. The extra weak argument (Section 3) shows planar off-stock points meet at most two designated lines under generic projection, so weak transversal exceeds n/4>(C n/k).

One may choose the rational planar version of this construction: the original points/lines are integer, and its finite generic projection requirements are noncollision, distinct prescribed line images, no unintended incidence, and no new triple concurrency outside the stock. These are the finite polynomial avoidances of Alon's generic construction (inherently parallel line images remain parallel and distinct; avoid accidental coincidences). A good generic matrix has a neighborhood preserving the required nonvanishing conditions, containing a rational matrix. Hence rational stock and rational special line coefficients, to which the quantitative transfer above applies.

Use those designated k-point lines and transfer them. The corresponding actual closed/strict ellipsoid ranges are all k-heavy and their weak piercing number exceeds Cn/k. Thus even the full family of all rigid copies needs at least that many weak points, proving the claimed absence of a uniform linear finite upper. This relies on Alon's slow nonlinearity; **we do not claim** a logarithmic factor here. In particular the newer optimal strong-net line lower is not being misused as a weak lower.

For d>3 embed the 3-dimensional coordinates and its S² as a great subsphere of S^(d-1). Extend the ellipsoid's tangent coordinate space by the additional d-3 orthogonal world coordinates, every new half-axis a, with the same thin normal n_i=(alpha_i,beta_i,gamma_i,0,...,0). Orthogonal projection back to the original 3-space can only decrease every quadratic score. All candidate simultaneous hits remain actual sphere points. Alternatively equation (R) still holds directly. Nerve, incidences and weak piercing exact equality survive, with genuinely oblate axes (a,...,a,b).

### Affine general position and centers on actual labels

If desired perturb all labels by arbitrarily small amounts **on the full sphere** to achieve affine general position while keeping them rational and distinct. Choose sequentially in each open neighborhood, avoiding the finite collection of proper affine spans of subsets of earlier labels; their complements are open dense on the sphere, and rational chart points are dense. Translate each ellipsoid center by the same displacement as its chosen center label, preserving its axes and orientation. The new center is still one of the actual spherical labels.

All strict label/ellipsoid signs are stable under sufficiently small displacements because the finite instance has nonzero margins. Take displacement delta<=b/100, and as small as required for these signs. Every formerly feasible subfamily has its candidate lift at tangential distance <=4 eta and normal distance 0 from its original centers. After translation its distance components are bounded by 4 eta+delta and delta, so the normalized squared score is still strictly <1. On the negative side the residual proof uses 2B(b+delta) instead of 2Bb, which still satisfies 12B³(b+delta)<1, and bodies remain in the region X_z<-1/2. Thus the entire nerve remains unchanged, not only finitely sampled pair intersections. The affine general-position perturbation neither turns the range family into an approximation nor changes its exact hitting number.

## 5. General rational affine-flat transfer in arbitrary fixed dimension

Let a rational stock in R^m and a finite family of affine flats of the same dimension ell<m, every flat meeting the stock, be given. Represent each flat by independent affine equations A_i u=c_i. Choose rational representatives of every nonempty intersection among the finitely many subfamilies, as well as stock points (rationality follows by solving consistent rational systems). Scale all those chosen points into radius eta planar/higher-dimensional ball. Clear denominators in each row so every integer coefficient of all equations has magnitude <=B; stock coordinates have common denominator Q. The same stereographic map to S^m uses north/south points and J(u)=(2u/(1+||u||²),(||u||²-1)/(1+||u||²)).

The inverse projective flat is given by the affine equations

    A_i X + c_i z = c_i

in R^(m+1) and has dimension ell+1 (it contains north). Center an ellipsoid at the lift of a label on flat i; axes a=1/4 along this affine flat and b on its orthogonal complement, all shapes therefore congruent. The same candidate-distance bound gives strict intended incidences and strict common witnesses. Orthogonal projections onto its normal space can be computed rationally from the independent rational rows, giving rational quadratic scores.

For any point belonging to a physical ellipsoid and any row (alpha,gamma) of that flat's integer equations, the residual of the projected point is at most sqrt(m+1) B b since denominator 1-z>1 and the row is a normal to the lifted flat. If the combined original affine equations of a subfamily are inconsistent, select a maximal independent set of r<=m original normal rows and one extra row inconsistent with their right-hand values. Choose a nonsingular r-by-r coordinate minor. Cramer's rule after multiplying by its determinant yields a nonzero integer relation among these r+1 rows with coefficients of magnitude <=r! B^r, and nonzero integer augmented right-hand sum. Thus at most m+1 rows certify inconsistency with coefficient sum <=(m+1)m! B^m. Taking for example

    b=1/[100 (m+1)! (m+1) B^(m+1) Q]

makes every inconsistent subfamily impossible for a physical common point, while nonincident stock residuals at least 1/Q cannot be included. It works for all consistent traces and nerve subfamilies with the same strict lifts as before. This extends exact transfer of integral and fractional hitting and traces to any such finite flat arrangement, with fixed dimension and identical positive physical axes for the family. It does not imply larger weak lower bounds absent suitable source flat arrangements.

## 6. Stronger transfer with only one long axis (prolate), and the optimal strong-order gap

It is possible to reduce the number of long axes by one, using the sphere's local curvature rather than a full lifted-plane disk. This specifically handles the one-major/equal-minor palette of the preceding theorem.

Keep the finite initial stock and all concurrency representatives of section 1 in their **original** rational coordinates. Let B0 bound absolute integer line coefficients, Q0 be a common stock denominator, and M>=1 be an integer bounding the norm of all candidates. Instead of clearing the equations of the scaled lines, retain the original integer coefficients and choose the similarity factor

    lambda=1/(100000 B0³ Q0 M²),  eta=lambda M,
    a=1/4, b=64 eta².

The scaled line alpha u+beta v=lambda gamma lifts to the plane with normal n=(alpha,beta,lambda gamma) and equation n dot X=lambda gamma. All labels and candidates lift from the small scaled ball of radius eta. As before choose center C_i to be one actual label on each line, now use the **tangent line** to the circle given by the sphere/plane intersection at C_i as its single long axis. An unnormalized rational direction is n_i cross C_i, nonzero because this circle has positive radius. All other axes have radius b, including the original normal to the whole lifted plane. This is the actual prolate shape with half-axes (a,b,b).

To check strict positive membership, let O_i be the projection of the sphere origin onto plane i, and rho_i the radius of its circular sphere-section. The plane contains N and C_i, with ||C_i-S||<=2eta, hence ||O_i||<=||(N+C_i)/2||<=eta and rho_i=sqrt(1-||O_i||²)>1/2. Every intended candidate lift Y in the plane is at distance at most 4eta from C_i. Its distance to the tangent line at C_i is

    |(Y-C_i) dot (C_i-O_i)|/rho_i = ||Y-C_i||²/(2rho_i)
                                  <=16 eta².

The equality is the elementary equal-radius chord identity; Y-C_i lies in that plane and its orthogonal component to the tangent is radial within the plane. Normal to that plane it has zero component. Thus the elliptical normalized squared score is at most (4eta/a)²+(16eta²/b)² <1. This applies to every desired stock incidence and every concurrency candidate.

For the reverse implication, any point of the prolate ellipsoid is within distance b of the lifted plane (long direction parallel to that plane, all perpendicular directions thin). Also it remains within distance a+2eta<1/2 of S. Project to the scaled plane and divide by lambda to recover the original unscaled coordinates. The **original** line residual satisfies

    |alpha pi(X)_1/lambda + beta pi(X)_2/lambda - gamma|
         <= 2 B0 b/lambda.

Indeed ||n_i||<=2B0 because lambda<=1 and no coefficient denominators from scaling are cleared. The original integer residual margins now matter:

    2 B0 b/lambda = 128 B0 lambda M² < 1/Q0,
    (2 B0 b/lambda) 6B0² <1.

The latter contradicts every inconsistent original pair/triple certificate (I). This proves precisely the same exact trace and full nerve as the oblate transfer. Note the dimensional-scale distinction: the sphere curvature requires only O(lambda²) thin width for strict intended membership, whereas the original affine-incidence residual allows width of order lambda. This is why one can use a single long axis, despite the curved sphere arc. Clearing the scaled coefficients' denominators and using their crude cubic bound would lose this useful separation.

Again both fractional/integral weak hitting numbers equal the source arrangement's exactly. Centers are actual sphere stock labels; affine-general-position perturbed rational labels and corresponding center shifts preserve the nerve and traces by the same reasoning as section 4. Choose displacement <=b/100; formerly concurrent candidate scores retain strict margin because the normalized thin distance was <=1/4 and tangential small. Original residual bound becomes 2B0(b+delta)/lambda, still well below both circuit thresholds. Extend into any d>=3 by placing the same long axis in the original three coordinates and all d-1 remaining axes at width b; projection onto the original 3D subspace only decreases the score. This proves the negative uniform finite O(R) bound also for **one-long/equal-minor congruent ellipsoids in every d>=3**, so it is not a peculiarity of oblate discs.

The same curvature improvement applies to the arbitrary affine-flat transfer of section 5. Keep original integer normal equations and rational stock denominator prior to scaling, let M bound all candidate norms, and now take

    lambda=1/[100000 (m+1)! (m+1) B0^(m+1) Q0 M²],
    eta=lambda M, b=64 eta².

The lifted affine (ell+1)-flat has distance <=eta from sphere origin because it contains both north and a chosen label close to south. Its sphere section is an ell-dimensional sphere of radius >1/2. Use **ell long axes** in this section's tangent space at the center; all remaining axes thin b. All its candidate lifts have tangent-space distance <=16eta² by the same equal-radius chord identity, and length <=4eta. For a general point of the ellipsoid the distance to the lifted affine flat is <=b, so each original affine row residual after projection and division by lambda is at most sqrt(m+1)B0 b/lambda. The original inconsistency circuit from section 5 and stock-denominator margin then exclude unintended intersections/incidences. Thus there is a second congruent transfer with long-axis multiplicity ell rather than ell+1. If ell=0 this is simply a small ball per flat point (the tangent space has dimension zero). Again exact common witnesses, traces, and hitting numbers follow. All normal/tangent projections for rational data are rational matrices.

### Strong-net optimality along arbitrarily large instances, even prolate

The trace-preserving transfer can import **strong** line lower bounds independently of the weak theorem. Ilay Hoshen and Wojciech Samotij, *Optimal lower bounds for epsilon-nets for lines in the plane*, arXiv:2608.11457 (Aug 2026 preprint), Theorem 1.1 and Section 4, https://arxiv.org/abs/2608.11457, prove for arbitrarily small epsilon a planar stock requiring Omega(epsilon^(-1) log(1/epsilon)) strong line-net labels. Their construction uses a subset of an integer grid and a finite designated family of rich lines, so rational. Apply the exact same finite trace transfer (oblate or prolate) to those rich line queries. With k=ceil(epsilon n), R=n/k, the resulting spherical stock requires Omega(R log R) strong labels along arbitrarily large such instances. The upper O_d(R log(2+R)) holds for arbitrary ellipsoids by the bounded VC-dimension theorem: the inequalities are affine halfspace tests after lifting the fixed stock into its finite quadratic coordinate monomials. Thus in every d>=3 the uniform strong-net upper for congruent ellipsoids cannot asymptotically improve on R log R, even for the one-long/equal-minor family and affine-general-position spherical stocks, along an infinite sequence. This is a source-dependent strong result and **not** a stronger logarithmic weak lower: the weak result above uses the separate Alon 2012 theorem. For any given fixed physical b the pure weak bound still limits the weak count; these worst-case lower instances vary b.

## 7. Exact independent geometric controls

The companion replay constructs actual rational generic projections of small combinatorial line banks, scales every pairwise intersection candidate, and computes exact quadratic ellipsoid scores for the resulting rational sphere labels and every candidate lift. It verifies every designated line trace, each pair/triple nerve condition, the integer inconsistent-system certificates and explicit positive b separation. A small exact finite cover control recomputes the piercing numbers from concurrence masks. Additional arbitrary near-sphere weak points are scored against the actual ellipsoids, projected, and their hit masks checked for exact planar consistency. One stock is perturbed rationally on the sphere into affine general position, keeps actual centers as its labels, and verifies the same strict incidences and all originally consistent candidate witnesses while the negative integer circuits retain slack.

In addition to the planar oblate tests, independently solved 3-dimensional rational hyperplane and line arrangements are transferred to S³, with every nonempty subfamily tested at its lift representative and every inconsistent system at an exact integer-row circuit. For the prolate/tangent variant the replay uses the separate original-coefficient scaling, tests rational circle tangent direction and all actual quadratic scores, verifies strict lifted candidates, and tests the full finite nerve, general-position trace, and weak point projections. The general tangent-flat transfer is also checked on both R³ arrangements. These geometrical finite banks verify the positive-thickness transfer; the asymptotic weak and strong lower statements use their respective cited line-net theorems, not extrapolation from small banks.
