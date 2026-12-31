# Arbitrarily near-proportional positive-definite pair theorem and small common-radius local obstruction

**Theorem 1 (strict planar quadratic traces).** Let A,B be real positive-definite symmetric 2×2 matrices, not proportional, with ratio r of the larger to smaller generalized eigenvalues of (B,A). If
  1 < r ≤ 1001000361/1000000000,
then there exists a ten-point planar stock P at which every five-subset contains a triple cut strictly by either q_A(u)+affine(u)<0 or q_B(u)+affine(u)<0, the other seven labels being strictly outside. Both quadratic matrices are held fixed throughout their respective branch. In particular this holds for arbitrary sufficiently near-proportional distinct PD forms; no positive threshold on metric contrast is necessary. We do not yet prove the statement for every contrast above this explicit near-one interval.

**Theorem 2 (fixed physical common radius on every nonumbilic patch).** At every C² nonumbilic surface point of R³, there is R0>0 such that for each fixed R∈(0,R0] and every neighborhood one can construct a ten-point surface stock with no safe five witnessed by strict ordinary balls **all of radius exactly R**. The stock is allowed to depend on R. This does not contradict the earlier theorem constructing a different fixed local shape which admits a safe five for every common R simultaneously while unrestricted radii cover all its fives.

## 1. Exact polynomial family

Let epsilon>0. The ten explicit rational polynomial planar points of degree ≤2 from input.json define P(epsilon). They have cluster centers A=(-1,0) (labels 2,3,7), B=(1,0) (labels1,6,8), with label3 splitting at second order, and four outer labels 0,5 and4,9 on two different circles through A,B at epsilon=0. The circles at leading order have centers (0,2687/1000) and (0,-151/50). At first order the A7 and B8 perturbations are tangent to the upper circle at their respective cluster centers, while the difference of B6 and B8 perturbation vectors is tangent to the lower circle at B. This multi-scale, two-circle geometry produces the critical shared sign changes; the proof uses the exact polynomial coefficients without relying on an asymptotic approximation.

Take w=(151/200,82/125). The forms are q_0(u)=||u||² and q_1(u)=||u||²+epsilon (w dot u)². They are both positive definite for every epsilon≥0 and their generalized eigenvalues are 1,1+epsilon||w||². Here ||w||²=1000361/1000000. For each branch use ten homogeneous rows (1,x_i(epsilon),y_i(epsilon),q_j(p_i(epsilon))) and an eleventh row e=(0,0,0,1). All coordinates are rational polynomials.

For any desired triple T, give sign sigma_i=-1 at i in T, +1 otherwise (including e). A strict affine witness is equivalent to existence of v such that every sigma_i row_i·v>0. Indeed e·v>0 allows normalization by the last coefficient, after which the leading form equals q_j and the other three coefficients are free affine coordinates.

## 2. Uniform exact polynomial signs

For each branch, compute the 330 augmented four-minor determinants by the ordinary permutation expansion of polynomial matrices. All 660 are nonzero polynomials; the leading order histogram per branch is {0:137, 1:115, 2:65, 3:13}. For p(epsilon)=epsilon^k(c0+c1 epsilon+...+cd epsilon^d), c0≠0, take
  b(p)=min(1, |c0|/(2 sum_{i>0}|ci|))
if the tail is nonzero, and b(p)=1 if it is zero. For 0<epsilon≤b(p), every higher-order term together has absolute value at most |c0|/2, so sign(p)=sign(c0). Exact Fraction arithmetic gives uniform lower dominance margin parameter over all minors and all final witness sums
  b_* = 389248449539637/343366835977954069 > 1/1000.
Thus epsilon0=1/1000 is a rigorous common interval for every sign below.

## 3. Explicit strict witnesses, not just combinatorial cap candidates

For each triple and branch, consider all 3-row subsets J of the eleven rows. Define the 4-component polynomial vector v_J by cofactors, whose kth component is (-1)^k times the determinant of the 3×3 matrix obtained by deleting column k from the rows of J. It vanishes in dot product on J; on each other row its dot product is a nonzero four-minor up to sign. For either orientation s=±1, call s v_J admissible if all 11 signed dot products are nonnegative on the common epsilon interval, determined exactly by polynomial leading signs. Each admissible ray carries a list of positive inequalities. If a set of admissible rays has all 11 inequalities positive somewhere in its union, summing those oriented polynomial vectors gives a strict witness simultaneously for the whole interval. This is an explicit positive polynomial construction. One may also check that the nonnegative cone is pointed because the rows span four dimensions; if a strict witness exists the cone is full-dimensional, its extreme rays occur at intersections of three independent rows, and their positive support covers all inequalities. Hence the admissible-ray test gives exactly the strict trace family. For proving our theorem only the positive witnesses matter, not this converse.

verify.py independently recomputes all 660 polynomials and all signed cross products. It obtains 28 feasible cap triples per branch. The reduced witness certificate contains 27 branch/triple entries, each with explicitly listed signed 3-row ray subsets (78 total). On every ray, each of the 11 signed polynomial values is either identically zero or has positive leading coefficient, and the explicit sum has all 11 strictly positive, with exact bound b_* as above. witness-basis.json records these 27 supports and the leading order/coefficient of all 297 positive witness powers. A direct subset check establishes that each of the 252 five-subsets contains at least one of the 27 triples. Thus all witnesses are genuine strict affine cuts for every epsilon∈(0,1/1000], no reliance on numerical search or on a finite epsilon sample.

## 4. Congruence to arbitrary sufficiently close positive-definite pair

The eigenvalues of A^(-1/2) B A^(-1/2) are lambda_min≤lambda_max with ratio r>1. Independently scaling the second form by 1/lambda_min preserves strict trace families (scale its affine part similarly). Choose an invertible linear map L with L^T A L=I; by an orthogonal change of coordinates, arrange L^T(B/lambda_min)L=I+epsilon w w^T, where epsilon=(r−1)/||w||². Such an orientation is always possible because both matrices have eigenvalues 1,r. If r≤1+(1/1000)||w||²=1001000361/1000000000 then epsilon∈(0,1/1000]. Under u→Lu the exact same trace signs transfer, using the corresponding affine terms and positive scaling. This establishes Theorem 1 with the claimed eigenvalue ordering and arbitrary fixed matrices.

## 5. Physical ordinary balls on arbitrary nonumbilic surface

In orthonormal principal tangent axes let k1>k2 and graph z=f(x,y) with f(0)=0,Df(0)=0, Hessian diag(k1,k2), C². For fixed R choose Qplus=I-R K and Qminus=I+R K. For all sufficiently small R both are PD. Their ordered generalized eigenvalue ratio equals
  r(R) = [(1+Rk1)(1−Rk2)]/[(1−Rk1)(1+Rk2)] > 1,
and tends to 1 as R↓0 because k1-k2>0. The function is continuous at R=0, so choose R0 small enough that both PD and r(R)≤1001000361/1000000000 for 0<R≤R0. By Theorem1 obtain a planar stock and strict leading affine witnesses for these exact Qplus,Qminus. For physical stock p_i(h)=(h u_i,f(h u_i)), branch sign sigma=±1 and leading affine term ell dot u+gamma choose tangential center h a where a=−ell/2, normal center sigma[R+h²(gamma-||a||²)/(2R)]. The actual ordinary ball has radius exactly R, regardless of center norm. Its normalized power (||p_i-c||²−R²)/h² tends to (I−sigma R K)[u_i]+ell dot u_i+gamma because f(h u_i)/h²→(u_i^T K u_i)/2. All finite witness inequalities are strict, hence remain strict for sufficiently small h>0. This proves the true physical local theorem with arbitrary neighborhood. Radius R is fixed before h and chosen below R0; neither uniform stock nor uniform scale over R is asserted.

## 6. Actual rational ordinary-ball control from the polynomial family

physical.py independently evaluates the polynomial family at epsilon=20001/50018050≤1/1000, uses rational basis w and its perpendicular and multiplies both forms by ||w||², yielding diagonal directions Q0'=(1,1),Q1'=(50020001/50000000,1). Choose tangent scales s1=10001/10000,s2=1, physical K=(20001/100020001,0), so Q0'=s²(1−K), Q1'=s²(1+K) exactly. Evaluate all 27 signed cross-product sums at epsilon, normalize by last coefficient, and transform affine terms into that basis. With h=10^-16 on the quadratic graph, the 27 ordinary R=1 balls have rational centers and every one of their actual distance power sign inequalities passes exact Fraction arithmetic. All252 five masks covered; 120 planar,210 spatial and252 spherical-lift minors nonzero. The minimum normalized actual power margin is approximately 2.1433034563e−12 (exact rational value printed). This is an additional control, not necessary for the analytic curve proof.

## Scope and significance

The earlier finite near-proportional PD stock showed contrast<1.00315; this exact rational polynomial family now eliminates any positive contrast gap near proportionality and proves a new **every nonumbilic patch, every sufficiently small common R** theorem. It does not establish all possible PD contrasts, every common radius outside the given regime, or any free global H(16,3) closure.
