# A5: Exact shared-site radius-spread feasibility threshold for all N>=3 (odd gap closed)

## Statement
At one source 0, prescribe the radii r_i>0 of N non-source sites that serve simultaneously as candidates and targets, and prescribe all off-diagonal ordered improvement/worsening comparisons strictly. Each site is one physical vector, not a separately adjustable candidate copy and target copy. Assume pairwise local compatibility as in A5-shared-site-radius-spread.md: at equal radii the two signs agree; if unequal and exactly one improves it is the smaller-radius candidate; if both improve, ratio <2.

Put R=max r_i/min r_i and
  R_N^*=sqrt((1+1/floor(N/2))(1+1/ceil(N/2)))
       =sqrt(1+(N+1)/floor(N²/4)).
For EVERY N>=3:
- If R<R_N^*, all such locally compatible strict tables are realizable in R^N.
- At R=R_N^* there is a locally compatible table impossible in every dimension.
Thus this is the exact universal feasibility threshold, including odd orders (the earlier cut-majorization bound was exact only for even N). At N=2 local compatibility alone already fully decides realizability; the formula R_2^*=2 gives a sufficient spread but no locally compatible obstruction at equality. This model remains a single-source same-site sign table, not a full all-source navigation graph or prescribed intersite-distance problem.

The obstruction is robust under making every prescribed radius distinct if the allowed spread is strictly above R_N^* (and choose actual obstruction spread <2). Rational radii on the feasible side admit rational coordinates in the same dimension.

## 1. Boundary Gram model
Normalize min r_i=1, max r_i=R. For each unordered pair let
  K_ij=min(r_i,r_j)/max(r_i,r_j),
  L_ij=K_ij/2, H_ij=1/(2K_ij).
If candidate i uses unit direction u_i and physical point p_i=r_i u_i, the strict threshold toward target j is u_i dot u_j>r_i/(2r_j). Thus a suitable BOUNDARY Gram G has diagonal 1 and off-diagonal entries:
  neither improves -> L; smaller-only -> 1/2; both improve -> H.
Once a boundary G is known positive definite, a tiny decrease/increase at entries for neither/both respectively makes every required sign strict; smaller-only is already strict since its radii differ.

We prove the stronger assertion: EVERY symmetric G with diagonal 1 and G_ij in the entire closed interval [L_ij,H_ij] is positive definite when R<R_N^*. When R=1 every boundary entry is exactly 1/2, giving G=(I+J)/2 positive definite. Assume 1<R<R_N^* below.

## 2. Separate the signs of a test vector
Fix nonzero real vector x and put y_i=|x_i|. If all its nonzero entries have the same sign, x^T G x>0 directly from the positive diagonal and positive off-diagonal lower bound. Otherwise let P={i:x_i>0}, M={i:x_i<0}, sizes m,n>=1, ignoring zero coordinates. Define
  A=sum_(i in P) r_i y_i, A'=sum_(i in P) y_i/r_i,
  B=sum_(i in M) r_i y_i, B'=sum_(i in M) y_i/r_i.
The worst boundary entry in the quadratic form is L on same-sign pairs, H on opposite-sign pairs. Using K_ij+1/K_ij=r_i/r_j+r_j/r_i, direct expansion gives
  2 x^T G x >= ||y||² + y^T K y - 2(AB'+A'B).          (1)
This inequality retains the sign information lost in the earlier symmetric cut-norm bound.

## 3. Project the exponential kernel to the two extreme-radius directions
The positive kernel K has unit Gram vectors g(r) via the elementary finite recursion: sorted distinct levels r_1<...<r_h, g(r_i)=(r_(i-1)/r_i)g(r_(i-1))+sqrt(1-(r_(i-1)/r_i)^2)e_i. Include endpoints 1 and R; here both are actual prescribed levels.

Project g(r), r in [1,R], orthogonally onto span{g(1),g(R)}. Its coefficients relative to these two nonorthogonal unit vectors are
  alpha(r)=(R²/r-r)/(R²-1),
  beta(r)=R(r-1/r)/(R²-1).
Indeed alpha+beta/R=1/r and alpha/R+beta=r/R, which are the two needed inner products. The coefficients are nonnegative and
  alpha+beta=(r+R/r)/(R+1)<=1
by (r-1)(r-R)<=0.

Let u,v be the alpha,beta mass sums weighted by y in P, and u',v' the corresponding sums in M. The two endpoint moment equations give A=u+Rv, A'=u+v/R and B=u'+Rv', B'=u'+v'/R. The squared norm of the projected sum gives
  y^T K y >= (u+u')²+(v+v')²+2(u+u')(v+v')/R.
By alpha+beta<=1 and Cauchy-Schwarz within each sign group,
  ||y||² >= (u+v)²/m+(u'+v')²/n.
Substitute in (1) and expand:
  2 x^T G x >=
    (u+v)²/m+(u'+v')²/n
    +(u-u')²+(v-v')²+2(uv+u'v')/R-2R(uv'+vu').         (2)
This has reduced arbitrary intermediate radii to four nonnegative endpoint mass variables, with no estimate based on N-dependent operator norm.

## 4. Exact four-mass minimization
Set S=u+v, T=u'+v', a=u-v, b=u'-v'. Then |a|<=S, |b|<=T. Since alpha+beta>0 for all r and both sign groups are nonempty with positive y mass, S,T>0. (The hypothetical S=0 or T=0 is the already handled single-sign case.) The right side of (2) becomes
  C_S S² + C_T T² -(1+R)ST + f(a,b),
  C_S=1/m+(1+1/R)/2, C_T=1/n+(1+1/R)/2,
  f(a,b)=(R-1)[(a²+b²)/(2R)+ab].

For fixed S,T minimize f over its rectangle. The signs of a,b may be chosen opposite, thus reduce to nonnegative X=|a|<=S, Y=|b|<=T, minimizing (R-1)[(X²+Y²)/(2R)-XY]. The minimum is:
- X=S,Y=T when S<=RT and T<=RS;
- X=RT,Y=T when S>RT;
- X=S,Y=RS when T>RS.
For the first region, a negative value exists at X=Y=min(S,T)>0; an interior stationary point would satisfy X=RY,Y=RX and hence only the zero point, so a minimizer lies on a boundary. Conditional minimization on either upper side gives the indicated saturated corner. The zero lower sides cannot furnish a negative minimum. For S>RT, at each Y<=T the X-unconstrained minimizer X=RY is allowed; its negative value decreases strictly with Y², so Y=T. The reflected case is identical.

In the balanced-mass-ratio case S/T in [1/R,R], substitute the saturated corner:
  lower=(1+1/m)S²+(1+1/n)T²-2R ST.                   (3)
This is strictly positive for any nonzero (S,T) whenever
  R²<(1+1/m)(1+1/n).
In the case S>RT, the minimum f depends only on T (its X=RT). For fixed T>0, regard the resulting lower divided by T² as a function of s=S/T>=R. Its derivative is
  2 C_S s-(1+R) >= 2 C_S R-(1+R)=2R/m>0.
Thus it is at least its value at S=RT; that equals (3) at the boundary and is positive. In the case T>RS the symmetric derivative is 2R/n. This proves strict positivity throughout the rectangle.

For all sign group sizes m,n>=1 with m+n<=N, the smallest product (1+1/m)(1+1/n) is attained by filling total N and taking the two sizes as balanced as possible: increasing a size decreases the product, and for fixed sum it equals 1+(N+1)/(mn). Our assumed R<R_N^* gives the strict condition used in (3) for EVERY test-vector sign partition. Hence G is positive definite.

## 5. Restore strict signs, attainability, and the hard example
For fixed prescribed radii, the set of all symmetric diagonal-one matrices with G_ij in [L_ij,H_ij] is compact. The preceding positivity proof gives every matrix in this compact set a strictly positive smallest eigenvalue, so by continuity the minimum lambda_min over the whole set is a positive uniform margin gamma. Choose a common epsilon>0 small enough that (N-1)epsilon<gamma. Choose each boundary entry as described in Section 1, subtract epsilon on neither-positive pairs and add epsilon on both-positive pairs. The perturbation is symmetric diagonal-zero with maximum absolute row sum <=(N-1)epsilon, so PD persists and every comparison is strict. Its unit-vector Gram factor in R^N has all distinct physical sites (g_ij<1 by positive definiteness); rational sphere retraction when prescribed lengths are rational preserves strictness and exact lengths by independent sufficiently close rational unit direction approximations.

For the hard example take m=floor(N/2), n=ceil(N/2) sites with prescribed radii 1 and R_N^* respectively. Require neither improvement within each group and both improvements across. For N>=3 the threshold is strictly below 2, so every unordered pair passes local feasibility. Group means A_mean,B_mean obey
  ||A_mean||² <= (m+1)/(2m), ||B_mean||² <= (n+1)/(2n),
with strict inequality for each group of size >=2. At least one group is nonsingleton since N>=3. Every cross dot>R_N^*/2, hence A_mean dot B_mean>R_N^*/2. This contradicts Cauchy-Schwarz since the product of the two norm caps is exactly (R_N^*/2)^2. The same proof works for larger spread below 2 and for slight independent distinct-radius perturbations maintaining min(high)/max(low)>R_N^*. Thus the universal threshold is exact.

For N=2, local compatibility supplies a nonempty allowed open interval for g in (-1,1): neither can take a smaller cosine, smaller-only can choose between its distinct thresholds and below 1, and both require H<1 by hypothesis. One physical pair of unit directions in R² realizes the table even if the overall radius spread exceeds 2 for the neither/smaller-only cases. So N=2 is explicitly not a sharp universal obstruction statement.

## 6. Independent exact controls IN THE PREVIOUS ODD GAP
Companion -replay.js/-data.json constructs rational spreads STRICTLY ABOVE the earlier cut-norm universal threshold 1+1/sqrt(floor(N²/4)) but strictly below R_N^*, verified by exact squared inequalities. The new universal theorem is checked there by:
- Seven odd-order radius banks N=3,3,5,7,9,11,15. Exhaust both N=3 banks and ALL 59,049 locally compatible tables of one distinct-radius N=5 bank; sample larger ones. Total 59,953 boundary Gram matrices, all positive definite by exact integer common-denominator Bareiss elimination (303,857 positive pivots). In a 24-table subset per bank, add/subtract rational epsilon, halve only if PD check fails, and verify 11,184 strict ordered signs.
- Independently verify every projection formula, endpoint moment equation, worst-boundary quadratic identity (1), projected inequality (2), four-variable algebra, actual box minimum and region-specific positivity using exact rational arithmetic for 1,050 signed test vectors. The test bank explicitly contains 92 balanced mass-ratio cases, 487 cases S>RT and 471 reflected cases T>RS. Thus all three branches of the analytic proof are exercised; no numerical eigenvalue estimate supplies the theorem.
- The even/odd hard examples and rational physical coordinate replay are in the preceding shared-site-radius-spread package. Odd hard thresholds can be irrational; the theorem uses real prescribed lengths exactly, and rational hard controls just above them use exact squared mean bounds.

This closes the universal same-site feasibility threshold for every N>=3. The earlier instance-specific sorted-cut sufficient condition remains available for highly nonuniform gap inventories; exact minimum realization dimension in the feasible region, bounds adapted to a particular sign table/radius inventory, and additional source rows remain separate.
