# True metric palette Helly rank is sharp in every dimension: a physical pair-trace slab gadget

## 1. Theorems

A metric is a positive definite d-by-d form Q up to positive scaling, identified with trace-one SPD shapes. A physical strict pair trace of a finite stock is a designated two-label set strictly selected by a translated/scaled Q-ellipsoid and with every other stock label strictly outside. Several requests use one metric if each admits its own center and radius with that Q. The shape space has affine dimension
    D=d(d+1)/2-1.

**A. Local physical slab realization.** Let d>=2, p a unit physical direction, t perpendicular to p with t!=0, h0 real. Define the symmetric homogeneous form
    H = h0 pp^T + p t^T + t p^T.
For all sufficiently small delta>0 (it suffices delta h0^2<4||t||^2), the pair +/-p together with d+1 additional guards admits exactly the following metrics:
    |tr(H Q)| < delta tr(Q).
This is one single actual pair request, with d-1 shared "lower" guards and two "upper" guards. The crossed symmetric shape slab is not an arbitrary abstract halfspace system. Its realization uses an elementary positive-dependence Farkas argument and one scalar IVT root. Guards can be real; a strict finite witness and uniform widened-slab exclusion are stable under arbitrary tiny rational perturbations, as proved below.

**B. Sharp physical Helly obstruction in all dimensions.** For every fixed d>=2 and integer m>=D+1 there is a rational point stock in affine general position (every d+1 labels affinely independent), of exactly m(d+3) labels, and m specified disjoint physical pair requests, such that:
- Any D of the requests admit one common SPD metric (all query ellipses are actual strict selecting ellipsoids). These witnesses can be chosen in an arbitrarily small neighborhood of the round trace-one metric I/d.
- No D+1 requests admit a common SPD metric, anywhere in the trace-one SPD shape space.
- The exact minimum number of metrics in a palette realizing these m requests is ceil(m/D).

This shows that Helly's rank D+1=d(d+1)/2 for the fixed-stock metric trace feasibility problem is necessary already for actual physical pair traces, not just abstract convex sets of shapes. In particular pairwise compatibility (and even every D-wise compatibility) does not bound palette size independently of m. In d=2 it gives the earlier two-compatible/three-forbidden lower (there a simpler ideal-anchor polygon gadget also works). In d=3 it gives true stocks on which every five specified requests share a metric but no six do. We discuss only these specified requests, not every one of the full stock's pair traces. The upper Helly rank follows independently from the fixed affine-GP circuit convexity theorem of our C5 work; the present proof provides sharp physical lower examples.

## 2. Exact strict pair feasibility in arbitrary dimension

For any fixed SPD metric, a strict ellipsoid selecting only a physical pair can be replaced by an ellipsoid of the same metric through both pair points excluding every other label strictly. Shrink radius around the center until one selected point is on its boundary, then contract about that point by homothety until the other reaches boundary. Such a contraction of a convex set around one of its points is inside it, and boundary continuity gives the second contact before total collapse. Conversely a finite strict exclusion margin for an ellipsoid through both allows a slight radius increase for strict pair inclusion. This is the same geometric argument as in the planar pair gadget, not a special dimensional assumption.

Use coordinates with intended pair at +/-e_1. Normalize Q by its positive a_11 entry to
    Qn = [[1, b^T],[b,C]], C-bb^T positive definite.
A through-pair ellipse has score
    F(u,v)=u^2+2u b·v+v^T C v+ell·v-1
where u is longitudinal, v in R^r with r=d-1, and ell arbitrary transverse linear coefficient. This follows from the two score equations at +/-e_1. Conversely Qn SPD and this constant through-pair score gives a genuine compact ellipsoid of positive squared radius after completing the square. A guard at (u_j,v_j) is strictly excluded iff
    ell·v_j > g_j=1-u_j^2-2u_j b·v_j-v_j^T C v_j.       (1)

Take r lower transverse vectors v_1,...,v_r linearly independent, plus two upper guards with identical transverse vector v. Suppose v+sum_{j=1}^r w_j v_j=0 with all w_j>0. The values ell·v_j for the r independent lower vectors can be chosen independently. Because ell·v=-sum w_j ell·v_j, (1) for all guards is feasible iff for each of the two upper guards separately
    g_up + sum_j w_j g_j <0.
Necessity is strict positive-weight addition; sufficiency choose all lower values g_j+epsilon with a common small positive epsilon so both upper strict gaps persist, then solve for ell. This argument precludes any additional hidden combination constraints.

For one of the upper guards, weight it by 1 and every lower guard by its w_j. Denote all these weights lambda. Define
    S=sum lambda_j v_j v_j^T,
    t_g=sum lambda_j u_j v_j,
    h_g=sum lambda_j (1-u_j^2).
Then the exact inequality is
    tr(S C)+2 t_g·b>h_g.
For an unnormalized original pair chart Q'=[[a,b_raw^T],[b_raw,C_raw]], a>0, this is the strict homogeneous linear condition
    tr(S C_raw)+2 t_g·b_raw-h_g a>0.                 (2)
Equivalently it is tr(MQ')>0 where M=[[-h_g,t_g^T],[t_g,S]]. These are exact through-pair necessary and sufficient metric constraints, with actual physical guards.

## 3. Realize a shape slab with two upper guards and shared lower simplex

Write the specified physical pair axis p as the first basis vector. In its transverse R^r coordinate system the given t is still nonzero, H has matrix [[h0,t^T],[t,0]]. Let e=t/||t||, choose positive alpha,beta so
    alpha(alpha+beta)=delta.
For r>=2 choose r unit vectors w_j in the (r-1)-dimensional orthogonal complement of e forming a regular centered simplex. Thus sum w_j=0, and sum w_j w_j^T=(r/(r-1)) I on that perpendicular space. Put
    gamma^2 = delta beta (r-1)/alpha,
    v_j = -beta e+gamma w_j  (j=1,...,r),
    v=alpha e,
    weight W=alpha/(r beta).
These lower vectors are linearly independent: their perpendicular parts have the unique relation with all equal coefficients, and that relation's e component is nonzero. Also v+W sum v_j=0. For r=1 use the one lower vector -beta e, no perpendicular part; the same weight and all resulting equations hold without gamma. With upper weight 1, shared lower weight W, the total transverse covariance is exactly
    vv^T+W sum v_j v_j^T = alpha(alpha+beta) ee^T
                              +alpha gamma^2/(beta(r-1)) I_perp
                           = delta I_r
(the perpendicular summand is absent for r=1). Total weight is Lambda=1+rW=1+alpha/beta.

Set kappa=||t||/alpha. Give every lower guard the same longitudinal coordinate u0, and the two upper guards longitudinal u_+=u0+kappa, u_-=u0-kappa. Then the longitudinal-transverse weighted sums are exactly t_g,+=t and t_g,-=-t. The corresponding scalar h_g values are
    h_g,± = Lambda(1-u0^2)-kappa^2 ∓ 2u0 kappa.
We want (2) to become
    delta tr(C_raw) ±2t·b_raw +(delta±h0)a>0,
which is exactly delta tr Q' ± tr(H Q')>0. Thus choose u0=h0/(2 kappa) and solve
    Lambda(1-u0^2)-kappa^2=-delta.
Put s=alpha^2 in (0,delta), beta=(delta-s)/alpha. Then the left equation is
    delta/(delta-s) (1-h0^2 s/(4||t||^2)) - ||t||^2/s +delta = 0.     (3)
As s downarrow 0 its left side tends to -infinity. As s uparrow delta it tends to +infinity provided delta h0^2<4||t||^2. By IVT at least one real s in (0,delta) solves (3). (After multiplying by s(delta-s), this is an ordinary quadratic.) Hence alpha,beta,gamma>0 exist with all properties. The two upper guards are distinct because kappa>0. The two constraints are precisely the desired slab and no others, by §2. This proves local exact Theorem A. In particular all shape forms whose trace against H vanishes are feasible if SPD. At least one such trace-one SPD form exists because H on span(p,t) is indefinite (rank-two determinant -||t||^2) and zero on its orthogonal complement.

The local construction uses genuine physical pairs and finite guards, not only abstract feasibility of a system of metric inequalities.

## 4. Create a D-wise intersection / no-(D+1) slab inventory near round shape

In the trace-one symmetric shape space put Q=I/d+Z where Z is trace zero symmetric, an affine parameter space of dimension D. Choose H_i^0=p_i t_i^T+t_i p_i^T with p_i,t_i orthonormal unit vectors. These rank-two trace-free matrices span the entire trace-free symmetric space: off-diagonal basis E_ab+E_ba from p=e_a,t=e_b, and diagonal differences E_aa-E_dd from p=(e_a+e_d)/sqrt(2),t=(e_a-e_d)/sqrt(2) (with signs/orthogonal orientation adjusted if needed). All these forms are in the rotation orbit of a fixed such H up to sign.

For every finite m we can choose m such normals with every D of their functionals on Z linearly independent. Inductively avoid the finitely many proper subspaces spanned by fewer than D previous normals. The rotation orbit cannot be entirely contained in one of those subspaces because it spans the trace-free space. More rigorously composition of an annihilating linear functional with rotation on connected SO(d) is real analytic; if not identically zero its zero set has empty interior. Finite unions of such proper zero sets cannot cover the rotation manifold. Thus generic choices yield all desired independence, and rational orthogonal choices are dense (rational Cayley matrices dense away from the removable -1-eigenvalue chart boundary) so can arrange rational p_i,t_i and all normals. For d=2 the SO(2) trace-free orbit likewise spans, and same argument holds.

Now tiny scalar offsets h_i give H_i=H_i^0+h_i p_i p_i^T of precisely the local form in Theorem A. The central hyperplane becomes
    tr(H_i Q)=tr(H_i Z)+h_i/d=0.
For h_i all small, any D such normals on Z remain independent, and their unique intersection is arbitrarily near Z=0 by continuity of finite invertible linear systems. Thus the D-wise witness Q is genuine SPD, trace one, arbitrarily near the round Q=I/d.

Choose these small offsets generically so no D+1 central hyperplanes are concurrent on the trace-one affine space. Indeed the augmented affine determinant for any D+1 rows is a polynomial in those offsets; it is not identically zero: set D of the h's to zero and the remaining h_j nonzero (small). The first D independent hyperplanes force Z=0, and the remaining row has nonzero h_j/d. Thus there is no common intersection and augmented determinant nonzero. Avoiding finitely many such zero sets in any open box of small offsets is possible, including by rational choices.

For each D+1 index set there is a nonzero real vector of affine-normal dependence omega (unique up to scale), such that sum omega_i tr(H_i Z)=0 on trace-zero Z, while c=sum omega_i h_i/d !=0 by the augmented determinant. Consequently for any trace-one symmetric Q,
    sum omega_i tr(H_i Q)=c.
Choose common delta>0 so for every such tuple
    2 delta sum |omega_i| < |c|
and also delta h_i^2<4||t_i||^2. This is possible by finiteness. Then even the **widened slabs** |tr(H_i Q)|<2delta have no simultaneous intersection for any D+1 requests, on the entire trace-one affine plane (stronger than SPD only). All D-wise intersections of central hyperplanes do lie inside their original strict delta slabs and are SPD. Any smaller subset can extend to D because m>=D. If rational normals and offsets, solve dependencies and choose delta rational with exact positive bound.

This gives the desired abstract shape slab incidence, with special *rank-two symmetric* normals needed for the actual pair guard lemma. Arbitrary hyperplane normals are not assumed realizable as two physical guard constraints.

## 5. One global real stock and exact minimum metric palette

For each i construct one local pair gadget with d+1 guards from §§2–3, using its own rational/real orthonormal chart p_i,e_i,etc. For every D-subset I choose the round-near actual Q_I above. At respective gadgets i in I, its strict slab inequalities give a genuine empty selecting ellipsoid through the pair by §2. Expand radius slightly to make pair strictly interior with all guards strictly outside. These are finitely many actual local selecting witnesses, each one a physical ellipse/ellipsoid with proper SPD metric, not a combinatorial score table.

Translate all gadgets far apart so every such local witness stays inside a separated bounded physical cluster and strictly excludes every other cluster's labels. This is possible because all local witnesses and guards are finite, compact, with finite Euclidean extent. For example the minimum eigenvalue of a query Q is bounded away from zero for each witness, so complete-square center/radius yields an ordinary finite Euclidean size bound. Choose translation separation greater than the sum of all required local radii and guard distances, plus strict perturbation allowance. Then for every D-subset one common metric Q_I realizes all those requests on the same global stock, with different centers/radii allowed as required.

In the other direction, any metric realizing a global requested pair must realize it ignoring all other clusters, hence must satisfy that pair's exact necessary two slab inequalities. No D+1 requests can share a metric anywhere. Partition m requests into groups of size <=D and use one verified Q_I for each group (extend each group to size D when needed); gives ceil(m/D) metrics. No one metric serves more than D, so this is sharp.

Each gadget has 2+d-1+2=d+3 labels, total m(d+3).

## 6. Rational affine GP perturbations preserve both directions, globally

The initial geometric gadget parameters from IVT and simplex may be real, not rational. All constructed local weights w_j are positive, lower transverse vectors independent, each upper vector is in their strictly negative cone. These are open conditions. Under sufficiently small perturbation of *all* physical labels (including chosen pair endpoints), use a continuously varying invertible pair chart: midpoint translated to 0, first column the pair half-difference, other d-1 columns kept from previous chart. The pair is again at +/-e_1. Its two upper guards may now have slightly different transverse vectors, each expressed as a strictly negative combination of the independent lower transverse vectors with its own positive weights. The same §2 argument then gives exactly two inequalities: for each upper, add the corresponding weighted lower constraints; both strict gaps permit simultaneous small increase of all lower ell values above their individual minima. No new assumption of a common perturbed upper vector needed.

The homogeneous linear form (2) is continuous in guard coordinates, positive dependence weights, and the pair chart. To write it in global trace-one shape variables after a fixed affine pair chart with column matrix B, put Q'=B^T Q B; then tr(M Q')=tr(B M B^T Q). Thus each originally exact necessary slab row delta I ± H_i changes by a uniformly small coefficient matrix E. Because every entry of a trace-one PSD matrix (including the closed boundary) has absolute value <=1, coefficient entrywise l1 distortion <delta/2 ensures |tr(E Q)|<delta/2 globally. If both perturbed metric inequalities are satisfied, then both original slab inequalities exceed -delta/2, hence |tr(H_i Q)|<3delta/2<2delta. Any D+1 global co-realizations are still impossible by the widened-slab certificate. This uniform control is across the *entire* SPD disk, including approaching singular forms, rather than a finite sampling argument.

There are finitely many strict actual selecting ellipsoids for all D-subsets, and finite positive margins to all physical labels, so those exact same witnesses remain valid under sufficiently small global label perturbations. Whether an ellipsoid with the same Q and center selects the pair strictly is an open finite inequality condition, including guards of other clusters. Hence all lower-compatibility witnesses survive.

Finally sufficiently small rational perturbations put all physical points in affine GP: choose each successively from its open neighborhood avoiding proper affine spans of all at most d previously selected labels. The finite union of forbidden lower-dimensional affine spaces cannot cover an open neighborhood, and rational points dense. All open weighted-cone/score/coefficient margins above can be met simultaneously. This proves B in actual rational GP, with exact same minimal palette. General position is not needed for the local theoretical realization, only imposed for the final physical rank lower.

## 7. Exact reproducible d=3 controls

The accompanying script uses rational SO(3) Cayley rotations to pick trace-free rank-two normals with every five independent, rational small offsets to make every five intersection SPD near round and every six inconsistent, and exact rational nullspace inequalities to select the common widened-slab delta. For local guards it approximates the scalar root of (3) by rational bisection of its equivalent quadratic and uses rational square-root floors; all resulting physical guard inequalities are then explicitly checked against delta I +/- H with entrywise error <delta/16. It generates actual rational ellipsoid centers and squared radii using small strict lower linear-value advances, and all requested selecting scores are verified. The final stock perturbation recomputes actual lower positive weights and actual global homogeneous constraint coefficients after perturbing even pair endpoints, verifies error <delta/2 on whole trace-one closed PSD by entrywise bound, and checks every physical selecting ellipsoid against every final GP label. GP is certified by exact homogeneous integer determinants of every quadruple. The six-way incompatibility is separately checked by exact affine dependence weights and widened-strip inequality. No numerical sign guesses, projections of nonexistent ellipsoids, or approximate intersection decisions enter the certificate.

The script runs actual m=6 and m=8 request inventories in dimension 3 (shape dimension D=5). The analytic construction covers all d>=2 and arbitrary m>=D+1; no exhaustive computation in higher dimensions is asserted. Palette color count follows from the verified all-D strict physical witness incidence and analytic no-(D+1) inequality, not a solver heuristic.
