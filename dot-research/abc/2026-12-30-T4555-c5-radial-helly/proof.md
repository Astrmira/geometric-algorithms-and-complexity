# Ordinary ball traces from radial order: exact Helly elimination to original-space strict cone; explicit finite certificates

## 1. Scope

For every finite distinct point stock P in R^d, choose any origin and let s=||p||². Group equal squared norms and order the distinct shell values s_1<...<s_t. A shell may be a singleton; a point at the origin causes no difficulty. Thus the theorem below is **unrestricted finite Euclidean geometry**, not a generic position or surface-support assumption. It is not a claimed solution of free H(16,3). It yields an exact original-dimensional strict cone test for any fixed requested ordinary ball trace, and short algebraic certificates for its impossibility. The complete physical controls include two different radial origins for the actual main-seven 16-point stock (known 208 strict triple traces and seven safe fives), as well as three-, four-shell and degenerate samples.

## 2. General radial threshold criterion

Write a generalized sphere or affine plane score as

    u·p − gamma ||p||² + b.

For an ordinary ball inside we require gamma>0; for the outside of a sphere require gamma<0. Strict finite nontrivial signs guarantee positive squared radius by completing the square on the inside side. For gamma=0 the score is an affine halfspace; strict finite signs allow perturbing gamma slightly in either direction. Given any requested set T of selected labels, define at shell i

    L_i(u) = max_{p at shell i, p notin T} u·p,
    U_i(u) = min_{p at shell i, p in T} u·p.

Use L_i=-infinity if the excluded group is empty, U_i=+infinity if the selected group is empty. The score realizes the trace iff the affine function f(s)=gamma s−b satisfies

    L_i < f(s_i) < U_i                                  (1)

at every shell. It follows that the two-sided generalized spherical trace (inside OR outside) is feasible iff there exists u with

    (a) L_i < U_i for every i;
    (b) for every i<j<k, lambda=(s_k−s_j)/(s_k−s_i),

        L_j < lambda U_i+(1−lambda) U_k,
        U_j > lambda L_i+(1−lambda) L_k.                   (2)

All inequalities involving infinite bounds are interpreted by dropping the automatic inequality. In particular no undefined opposite-infinity sum appears: all U bounds are finite or +infinity, all L bounds finite or -infinity. Ordinary inside-ball feasibility is exactly the existence of u satisfying (a),(b) together with

    (c+) L_i < U_j for every i<j.

Outside-ball feasibility instead adds

    (c−) L_j < U_i for every i<j.

The same u must satisfy all relevant inequalities. In the two-shell case (2) is vacuous, so this gives the single-sided radius law and radius-independent two-sided criterion of the preceding two packets. For many distinct shells it remains exact, not just a necessary relaxation.

### Proof of sufficiency, including all strict boundaries

At fixed u, (1) is a finite family of open halfplanes in the two-dimensional (gamma,b) plane. By finite Helly, it is feasible exactly when every subfamily of at most three halfplanes intersects. If there are at most two distinct shell abscissas in such a subfamily, independently choose threshold values inside the respective intervals (they are nonempty by (a)); a line interpolates them. If three distinct abscissas i<j<k occur, an affine function satisfies f(s_j)=lambda f(s_i)+(1−lambda)f(s_k). There is a line crossing all three open intervals precisely when the middle interval intersects the open Minkowski interval lambda(L_i,U_i)+(1−lambda)(L_k,U_k). This is exactly the two strict comparisons (2), also for unbounded intervals. Hence every triple of halfplanes intersects and Helly proves global (1). Necessity is immediate from the affine interpolation identity.

To require gamma>0, add the open halfplane gamma>0 to the same family. Subfamilies not involving it are covered above. A subfamily involving it has at most two original constraints. For distinct s_i<s_j, two lower bounds or two upper bounds can be satisfied by a positive-slope line with appropriate intercept. An upper bound at i and lower at j can be met by a sufficiently large positive slope. A lower bound at i and upper at j are feasible for some strictly positive slope iff L_i<U_j. Constraints at a single abscissa can be met iff their interval is nonempty, with arbitrary positive slope. This is precisely (c+). The negative-slope case is symmetric, giving (c−). Thus both signed tests are exact. For an unsigned nontrivial finite trace with gamma=0, a sufficiently small perturbation of gamma to either sign preserves every strict sign at all original sites; hence unsigned feasibility is exactly the union of inside/outside feasibility. No appeal to limits of non-strict trace witnesses is made.

A trace originally expressed by an open ball can always be made strict on the finite sample by shrinking its radius slightly without removing any selected label; the selected distances have a strict inside margin. All conclusions therefore apply to the original ordinary open-ball trace definition.

## 3. Elimination to linear homogeneous rows in the original R^d

Each min/max comparison above is equivalent to **all** its literal comparison rows. In particular:

* same-shell selected p, excluded q: row p−q;
* ordinary slope, selected p at later (larger squared norm) shell, excluded q at earlier shell: row p−q;
* selected p_i,p_k at outer abscissas i<j<k, excluded q_j at middle: row lambda p_i+(1−lambda)p_k−q_j;
* excluded q_i,q_k at outer abscissas, selected p_j at middle: row p_j−lambda q_i−(1−lambda)q_k.

The outside-slope rows instead compare an earlier selected point to a later excluded point. A row is required to have strictly positive dot product with u. The interpolation rows can be multiplied by the positive s_k−s_i, giving for example

    (s_k−s_j)p_i+(s_j−s_i)p_k−(s_k−s_i)q_j.              (3)

Thus all rows use at most three actual labels, no additional center or radius variables, and rational physical coordinates give rational rows. Formula (3) is also independent of translating all three p vectors together for a fixed shell order (the coefficients sum to zero), although the squared-norm ordering and weights generally change with the chosen origin. Coincident norm shells must be combined, not treated as an interpolation with a zero denominator. For a purely radial trace with no rows, the direction condition is vacuous. Selecting a nonzero direction is then harmless because strict finite feasibility allows a small perturbation, or one may use u=0 directly.

For a nonempty finite row bank, strict positivity in some u is possible exactly when zero is not in its convex hull. One implication is immediate by summing. For the reverse, the closest point v to zero in the convex hull satisfies v·r>=||v||²>0 for every row r, so u=v works. By Caratheodory, every infeasible row bank in R^d has a positive dependence using at most d+1 rows (discard zero weights). The exceptional zero row is an immediate size-one certificate. Over rational data these weights can be chosen rational and scaled to positive integers; for a minimal bank the positive circuit is obtained by signed maximal minors of the rank-(m−1) matrix of m row vectors. Thus in physical 3-space every impossible fixed ordinary-ball trace admits a **literal at-most-four-row positive-dependence certificate in original 3D**, with rows using at most three labels each. This is an alternate geometry certificate; it is not presented as uniformly smaller in label support than all possible lifted Radon certificates.

## 4. Exact 3D cone recovery without numerical linear programming

Normalizing any nonzero feasible u by its maximum absolute coordinate puts it on one of the six faces of the coordinate cube [-1,1]^3. On each face a row is a linear inequality in two remaining coordinates. Clip the closed square successively by the weak halfplanes. This closed polygon is the exact weak feasible region for that face, including edges and isolated points. With finite integer rows, store a polygon vertex as a homogeneous integer triple [x,y,w] with w>0, reduced by gcd. For a segment of two homogeneous vertices a,b, the row evaluations Fa,Fb are integer; if they have opposite signs the exact intersection is proportional to Fb a−Fa b, then normalized to positive denominator. With ordinary polygon clipping and deduplication this reconstructs every vertex exactly; degeneracy of the polygon to a line/point is allowed.

Strict feasibility on the face is equivalent to each original row being strictly positive at some retained vertex. The sum of homogeneous vertices with positive denominators yields a positive convex combination in affine coordinates, and supplies a single integer direction with all rows strict. If the polygon is empty, or a row is zero on every retained vertex, no direction on this face is strict.

For exact infeasibility support extraction maintain the active original rows that touch the weak polygon. Rows strictly positive at every vertex can be discarded without changing the weak polygon: if removal of these rows allowed an outside point still satisfying retained rows, the segment from any old feasible point to that outside point would first meet the boundary of one discarded inequality at an old feasible point, contradicting that it was strict throughout the old polygon. This argument also holds for a lower-dimensional nonempty polygon. When a new row destroys the face's strict region, the preceding active rows together with it certify that face. Their union for all six faces is a global strictly infeasible subset. Recheck that union with the exact clip test; greedily delete rows while preserving infeasibility. The resulting inclusion-minimal subset has at most four rows by the convex-hull theorem. Verify the resulting integer positive weights by a literal zero vector sum. The algorithm does not invoke a floating solver. It is distinct from using a rank-five chirotope or enumerating physical support spheres, though the replay cross-checks those physical catalogues.

For a positive direction u and requested nontrivial T, reconstruct an actual rational ball separately: for every selected p and excluded q require

    gamma (||p||²−||q||²) < u·(p−q).

Equal-norm comparisons are already strict; positive norm difference gives an upper bound on gamma; negative difference gives a lower bound. Include gamma>0. The proved cone criterion guarantees a nonempty open interval, so pick a rational gamma between the strongest bounds (or add one if unbounded). Then choose b between the maximum excluded and minimum selected values of u·p−gamma||p||² with opposite sign. The center is u/(2gamma), squared radius ||center||²+b/gamma. Directly evaluate every actual point's squared power, requiring all signs strict. This physical witness check does not rely on the row clipping being correctly implemented.

## 5. Three-/four-shell physical tests and the genuine three-shell compatibility obstruction

The first literal stock in input.json has 5+5+6 rational unit directions at radii 1,5/3,13/4; the second has 4+4+4+4 directions at radii 1,3/2,5/2,4. Stereographic coordinates (u,v,d) mean direction (2ud,2vd,u²+v²−d²)/(u²+v²+d²). For each of the 560 requested triples we independently apply the inside, outside and unsigned original-space criterion (using exact cross-product extreme-ray cones, rather than the cube clipping) and reconstruct each entire actual physical catalogue by exact four-site sphere support enumeration on the integer-scaled stock. That physical route handles multi-contact spheres by a strict affine split among contacts, not arbitrary sign choices when contacts are dependent; because a support contains four affinely independent points its full contact set spans three dimensions. The sphere parameter arrangement is pointed since the full data span affine R³, so every true strict chamber has a vertex consisting of four independent active contacts in its closure. This proves completeness of the support enumeration for both signs.

The two generic samples give inside/outside/union triple counts respectively 135/81/153 and 142/72/158. The actual safe-five counts are 408/1540/243 and 360/1772/268. They are fixed-stock controls, not universal guarantees. All directional vs physical masks agree.

The third stock is a 16-site deliberately degenerate three-shell obstruction at radii 1,2,3. Each shell has plus/minus x-axis directions; the selected labels are +x at radius 1 and +x plus direction (3/5,4/5,0) at radius 3 (mask 3073 in the printed input order). All middle-shell labels are excluded; further excluded directions in the two extreme layers have x coordinate at most zero. Every two-shell restriction has the separate layer ordering (D) with u=(1,0,0), hence a genuine two-sided spherical trace by the preceding two-shell theorem. However the extreme layers force u_x>0; the excluded middle +x requires L_2>=2u_x, while U_1<=u_x and U_3<=3u_x. For s=(1,4,9), lambda=5/8, so (2) would require 2u_x < (5/8)u_x+(3/8)3u_x=(7/4)u_x, impossible. This is an actual exact obstruction to pairwise shell compatibility, not merely a formal interval configuration. On the integer-scaled implementation's row bank, a literal positive dependence is 1*(15,0,15)+1*(15,0,-15)+3*(-10,0,0)=0. The complete actual physical catalogue on this sample is 111/39/116 for inside/outside/union, with safe-five counts 833/2627/750. Exact sphere enumeration includes 827 rank-deficient quadruples and 66/19 relevant multi-contact spheres, confirming the treatment of degeneracy.

Across these three controls there are 1,680 target triples and 5,040 signed/unsigned strict cone decisions. Complete physical support-power sums are 28,768+29,120+8,016=65,904, with every catalogue mask agreeing. No genericity of the three-shell obstruction is asserted.

## 6. Independent full free-stock test at two origins (the actual main-seven coordinates)

The 16-point integer stock is explicitly recorded in input.json. Its known physical catalogue has 208 true triple masks and seven omitted safe five masks (2480,3220,3248,4291,17419,28992,47168). No modification of the stock is made; multiplying all finite coordinates by a common positive integer or translating the origin preserves every ball trace. The first radial origin is (0,0,0), with all 16 squared norms distinct. The original-space row generator, exact cube-face clip test, literal positive-circuit extraction and direct ball recovery classify all 560 triples: 208 yes and 352 no. The complete yes bank gives a literal integer direction per triple, from which the actual rational ordinary ball is reconstructed and all 3,328 powers directly checked. The no bank gives four normalized original-space rows, their labels/formula types, and positive integer weights for each of 352 absent triples. The union of six face-death supports had at most 18 rows before pruning; 3,425 explicit deletion checks reduce it to the final literal banks. Over all 560 targets 61,880 rows are generated and checked, with 57,273 face clips. All absent masks happened to have size-four minimal certificates; this does not assert the same for other origins/data.

For an independent choice of radial origin take the exact circumcenter of labels 0,1,2,3. Solve the three linear equations 2c·(p_i−p_0)=||p_i||²−||p_0||² by integer Cramer determinants; scale the full stock by the absolute denominator and translate by the corresponding integer numerator. There are now 13 distinct squared norm shells, with exactly the four specified labels on one shell. The same theorem and independent exact clipping recompute 208 true and 352 false triples (all masks exactly identical); another 3,328 literal sphere powers and another 352 size-four positive-dependence certificates are verified. There were 55,510 raw rows, 61,045 face clips and 3,849 certificate deletion checks. Together the two banks provide 416 positive literal directions, 704 negative four-row circuits with 2,816 positive integer weights, and 6,656 direct actual ball-power comparisons.

The compact certificate banks retain exact direction coordinates and all negative row-type/label/weight data. A separate literal checker reconstructs row formula (3) directly from physical squared norms and label order, confirms every row's requested selection/exclusion type, and verifies each positive dependence without executing the discovery clipping. For positive masks it reconstructs rational balls and compares their actual squared powers; it checks every one of the 560 masks at both origins. The full replay additionally regenerates the banks from scratch. Finally, all ordinary-positive masks match a separate direct actual support-sphere catalogue on the original integer stock (1,820 independent quadruples and 29,120 physical powers; this does not use the radial criterion). The alternate-origin circuits may use different geometric rows; neither their counts nor the seven holes are a free H(16,3) conclusion.

## 7. Reproduction and limitations

Run node replay.js in the packet. All program inputs and compact exact certificate banks are included; the driver independently rebuilds all row/ball/physical controls, checks every literal certificate, and compares to expected.json. The sample's free ball trace status and finite support exclusions are as stated; this package establishes a general exact trace decision/certificate *mechanism*, not a universal safe-five proof or a complexity claim about unrelated problems. In particular the positive-row dependence test is for a fixed finite physical request, and every original-space row depends on the chosen radial origin. No result assumes that a direction-only top-k order suffices for three or more distinct shells; the literal third sample disproves precisely that extension.
