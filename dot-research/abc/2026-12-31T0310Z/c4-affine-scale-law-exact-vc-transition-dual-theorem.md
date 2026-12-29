# C4 exact dual VC dimension: the same inner/outer phase transition

For the actual axis-parallel affine one-scale ellipse law
    a_s=exp((1+lambda)s+c), b_s=exp((lambda-1)s+c)
with arbitrary translations and fixed real lambda,c, the dual ground elements are ellipses; each physical point selects exactly the ground ellipses containing it. The same ordinary open or closed convention is used for all ellipses.

**Theorem.** For every nonempty allowed parameter set the dual VC dimension is at most four, and at most three if |lambda|>=3. If the allowed set contains a nonempty open scale interval, however narrow, these bounds are sharp:
    dual VC dimension = 4 for |lambda|<3, and 3 for |lambda|>=3.
Indeed for the inner lower it suffices to have a permitted open neighborhood of one scale and one additional distinct permitted scale. All finite witnesses have strict physical memberships, so both boundary conventions work. This exactly matches the primal VC transition proved in the separate accompanying primal theorem.

The uniform dual upper four actually applies to ALL axis-parallel ellipses with freely chosen two semiaxes, independent scale and aspect ratio. It distinguishes them from freely rotated ellipses (where the elementary curve arrangement bound permits five). No historical priority claim is made. The sharp dual VC value alone is not an improvement of the asymptotic C4 dual net bounds.

## 1. A one-coordinate quadratic positivity argument gives dual VC at most four

Each of any five distinct actual axis-parallel ellipses has normalized residual
    F_i(x,y)=r_i x^2+y^2+C_i x+D_i y+E_i, r_i>0,
and contains a point precisely according to the sign of F_i (ordinary strict or nonstrict inequality). The five coefficient vectors (r_i,C_i,D_i,E_i) in R^4 have a nontrivial dependence:
    sum_i w_i (r_i,C_i,D_i,E_i) = 0.
Consequently the exact linear combination of residuals is
    sum_i w_i F_i(x,y) = (sum_i w_i) y^2.
The right side has a constant weak sign throughout the physical plane. If sum_i w_i>=0, choose a sign pattern for which every term w_i F_i is strictly negative whenever w_i!=0 (the other signs can be arbitrary). If sum_i w_i<0 choose the opposite signs. Each choice would force the wrong strict sign for the sum. Thus at least one of the 32 STRICT physical sign patterns is impossible; this uses positivity of y^2 rather than merely counting coefficients or arrangement cells.

To pass from strict signs to ordinary open or closed shattering, suppose all 32 ordinary patterns have finite physical witness points. For the actual affine law, shift c slightly upwards for all five ellipses in the closed convention, or slightly downwards in the open convention. This uniformly increases or decreases both physical axes about the already fixed centers, making every equality at a witness point into the required strict interior or strict exterior respectively, and preserving every already strict sign by finite continuity. The resulting bank is still in a family of axis-parallel ellipses (in fact the same affine slope with shifted intercept). The strict-sign argument applies to this shifted bank without any assumption about the changed c or the allowed parameter set. Contradiction. The same dilation argument works for five independently scaled arbitrary axis-parallel ellipses. Hence even ordinary boundary witnesses cannot defeat the dual upper four.

## 2. Outer slopes give upper three; any single shape attains three

The accompanying primal theorem proves that when |lambda|>=3, any two different actual ellipses from the same fixed law have at most two common boundary points, including after any common shift of c. It uses the physical transformed circumradius identity for a noncollinear triangle, divided by an appropriate power of r: the strictly monotone function cannot have two positive roots at two different scales. Identical scales reduce to congruent circles.

If four outer-slope actual ellipses shattered a dual four-element stock with ordinary conventions, first strictify all finite witness signs by a common tiny change of c as in §1. The resulting boundaries still meet pairwise at most twice. Coincident ellipses cannot be distinguished and so cannot be shattered. For four distinct such Jordan curves the arrangement has at most
    2+2(1+2+3)=14
open regions. Directly, the first boundary creates two regions. Adding the i-th circle-like closed boundary, i>=2, has at most 2(i-1) distinct intersections with the existing union; the intervening boundary arcs can each split at most one existing open region. If it is disjoint it contributes only one additional region, still within the same bound. Tangencies and concurrent crossings cannot increase this count. Equivalently a sufficiently small generic translation of each of the finitely many ellipses preserves all strict witness signs, removes tangencies and triple crossing degeneracies, and gives the same standard planar bound. Each strict sign vector lies in an open region, so 16 distinct vectors are impossible. Thus the dual VC dimension is at most three for outer slopes.

For any allowed scale, normalize its ellipse to the unit circle. Put three disk centers at C1=(0,0), C2=(d,0), C3=(0,d), d=1/64. The rational point witnesses in §3 of the companion primal VC theorem realize all 8 subsets of these three disks: use precisely those primal witness centers as dual query points. Indeed membership of q in the unit disk centered at c equals membership of c in the unit disk centered at q, both defined by |q-c|^2<1. The 24 signs are verified strictly in this packet independently. Hence all nonempty shape palettes have dual VC dimension at least three.

## 3. Inner slopes: use two four-crossing shapes and one nearby copy of each

The following construction uses the four transverse intersections of two prescribed shapes given explicitly in the companion primal theorem. After an axis swap and parameter reflection if necessary, normalize to 0<=lambda<3 and first shape E1 the unit circle. At the other chosen scale E2 has residual
    E1(x,y)=x^2+y^2-1,
    E2(x,y)=r(x-h)^2+y^2-W,
where 0<r<1, W=r^p, p=(1-lambda)/2, and choose h precisely as in primal §4. Their four boundary intersection points are
    P_1=(x_1,y_1), P_2=(x_1,-y_1),
    P_3=(x_2,y_2), P_4=(x_2,-y_2),
with x_1<x_2 in (-1,1) and y_i=sqrt(1-x_i^2)>0. All are transverse. The allowed set includes an open scale neighborhood of at least one of the two ellipses; by symmetry of the following pair construction we may choose that ellipse to be the one with shape changing for its additional copy.

At the four points the row evaluation matrix (x_i^2,x_i,y_i,1) has rank three and its left null vector can be chosen exactly
    omega=(1,-1,-y_1/y_2,y_1/y_2).
The derivative of the actual physical shape-center residual vector at E1 or at E2 has image precisely omega^perp. These assertions were proved in primal §5: every three points noncollinear, and their physical scale root equation has the two distinct, therefore simple, positive roots of our two ellipses. Thus the three-parameter derivative has rank three.

Choose a physical shape-center perturbation direction for the copy of E1 whose derivative residual column at P_1,...,P_4 is
    v_1=(1,1,-1,-1).
This vector belongs exactly to omega^perp, so the direction exists, and the local scale is allowed because of the open neighborhood. For the copy of E2, simply translate its vertical center upward at unit infinitesimal speed, leaving its actual scale fixed. Its derivative residual column is
    v_2=(-2y_1,2y_1,-2y_2,2y_2).
Thus at the four transverse intersections, the four ordered sign pairs (sign(v_1i),sign(v_2i)) are all four possibilities. If E2 rather than E1 has the open scale neighborhood, make the first perturbation on E2 and the vertical center-only perturbation on E1; the pair labels are then exchanged with no effect. This does not require two open neighborhoods.

Let E1_eps,E2_eps denote these two physical perturbed copies, with a common small positive step epsilon. The four ground ellipses for dual shattering are E1,E1_eps,E2,E2_eps. They are distinct: each pair has a nonzero derivative at every intersection, and the two base scales differ; take epsilon sufficiently small.

## 4. Why the four exact crossings yield all sixteen joint labels

Fix any desired four strict signs (s1,s1',s2,s2') in {-1,+1}^4 for the four ground ellipses, where the minus sign means inside. We will produce a physical point near one of the four original intersections, not perturb the ellipse stock separately for each sign pattern.

Choose intersection P_i satisfying the following condition: for pair j whose two desired signs differ, sign(v_ji)=s_j'. For a pair whose signs agree there is no condition. This is possible because the four pairs of derivative-offset signs exhaust all four possibilities.

For each j choose a real number a_j for the first-order residual of the unperturbed ellipse:
* if s_j=s_j', take a_j=s_j(|v_ji|+1);
* otherwise take a_j=-v_ji/2.
Then the pair (a_j,a_j+v_ji) has exactly the required strict two signs. Since the original E1 and E2 meet transversely at P_i, their two spatial gradients are independent. There is therefore a spatial direction d solving
    grad E_j(P_i) dot d = a_j, j=1,2.
At the physical query point q_eps=P_i+epsilon d, the unperturbed residuals are
    E_j(q_eps)=epsilon a_j+o(epsilon),
and the perturbed-copy residuals are
    E_j_eps(q_eps)=epsilon (a_j+v_ji)+o(epsilon).
All four desired signs are strict for sufficiently small positive epsilon. There are only sixteen desired patterns, so choose a single sufficiently small epsilon that works simultaneously for each of their chosen query points and for the allowed shape neighborhoods. The same four actual ellipses then realize all sixteen dual patterns. This gives dual VC at least four and closes the exact dual transition together with §1.

No freely rotated ellipse, independent ad hoc scaling, or replacement of a physical stock ellipse for different dual traces was used. The essential mechanism is the four true transverse intersections plus the complementary offset signs of two permitted perturbations.

## 5. Exact physical replay

The standard-library Fraction replay repeats the seven rational inner slopes (0 through 29/10) and two relative scale separations from the primal VC packet. It constructs the exact two base ellipses, approximate rational intersection reference sites (by integer square-root bounds and exact polynomial bisections), and solves an exact rational shape-parameter derivative for the first copy. It uses an actual vertical translation for the second copy. For each of the sixteen desired sign patterns, it selects the required offset-sign pair and solves the exact two-gradient linear system. A SINGLE rational perturbation step produces all sixteen rational physical query points and the same four actual rational stock ellipses. Each sign is verified by the full exact quadratic law, so the initial reference approximations do not weaken the final witnesses. Swapping axes also provides exact negative-slope controls. The independent fixed-shape three-disk dual witness is checked separately.

Together with the companion primal result, the exact VC pair for an arbitrarily narrow open scale interval is (3,3) for |lambda|>=3 and (4,4) for |lambda|<3. The statement remains a finite-dimensional structural result, not an assertion that the unknown inner primal net asymptotic is solved.

Replay exit 0: 14 four-ellipse stocks plus reflected negative-slope versions, all sixteen dual patterns for every bank, 1,792 strict actual residual signs and 24 strict fixed-shape dual signs. Maximum query coordinate bit length 1,465; maximum common perturbation denominator exponent 56.
