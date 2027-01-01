# Pointwise metric and neighbor-rank mass cliffs for a missed range

This collects direct but useful intrinsic metric consequences of the simultaneous local mass-cliff theorem 307 and the hit-diameter clearance theorem 306. They eliminate grid dependence in the geometric statement, and force the outside-stock rank explosion at EVERY hit point, not just in one large local cluster.

## 1. A simultaneous metric-neighborhood bound

Let P be N distinct physical points in fixed R^d; take any fixed 0<p<=1. There exists a single S subset P of size O_d(pN), capped at N, such that every ordinary ball or affine halfspace Q missed by S satisfies, for every x in R^d and r>0,

    h(x,r) := |Q intersect P intersect closed B(x,r)|
      < C_d p^(-1) [1+ln(1+p |P intersect closed B(x,C'_d r)|)].      (1)

Here Q itself may be open or closed, whereas the metric neighborhoods used only for local counts are closed. Both constants are fixed dimension-only. We use three shifted nested grids per coordinate on the common physical dyadic scales. In dimension one, at each dyadic side L=2^j the grid offsets modulo L are the three positions 0, L/3, 2L/3; for each chosen grid the nonzero thirds alternate with parity j, ensuring nesting between adjacent dyadic levels. Taking products gives 3^d nested grids. See packet 303 for the full nesting construction.

Given a cube-shaped coordinate bounding box of closed B(x,r), each of its coordinate intervals has length 2r. Choose L with 12r<L<=24r dyadic. At least one of the three shifted one-dimensional half-open grids at this L contains the entire closed interval in one cell: the interval length is smaller than L/6, while distinct grid boundary residues are separated by L/3. Choose this good offset independently for each coordinate. The product cell A of the corresponding nested grid contains the entire closed ball; it also contains x and lies in closed B(x,24 sqrt(d) r) by its diameter bound. Apply the local guard inequality of 307 simultaneously to these 3^d grid families. That proves (1) with C'_d=24 sqrt(d), without any assumption on the stock measure of the larger ball.

This is a true metric dilation, not a same-radius locality theorem for arbitrary stocks. If the empirical stock counting measure has a doubling bound at x, the dilation count can of course be bounded by a corresponding fixed multiple of the original count; no doubling hypothesis is needed for (1).

## 2. Every local hit cluster is accompanied by exponentially many outside labels

The proof actually controls the containing cell A, not just the enlarged radius count. If h=h(x,r)>0 and S misses Q, put h_A=|Q intersect P intersect A|, m_A=|P intersect A|. Then h_A>=h, and from 307

    m_A > p^(-1)[exp(p h_A/C_d - 1)-1].                              (2)

Hence the number of actual outside-query labels in the enlarged metric ball satisfies

    |(P minus Q) intersect closed B(x,C'_d r)|
       >= m_A-h_A
       > p^(-1)[exp(p h_A/C_d-1)-1-p h_A].                            (3)

For all y>=y0 depending only on C_d, the function exp(y/C_d-1)-1-y is increasing, positive, and at least c exp(y/C_d). This follows by elementary differentiation and exponential domination of a linear polynomial. Thus whenever p h>=y0,

    |(P minus Q) intersect closed B(x,C'_d r)|
          > c_d p^(-1) exp(p h/C_d).                                  (4)

This is an absolute outside-label count. It does not assume the enlarged ball contains only the h original inside labels, and it explicitly subtracts ALL actual query hits in its containing cube before concluding that there are many genuine nonhits.

Now take any actual hit x in H=Q intersect P and any integer 2<=m<=|H|. Let rho_m^H(x) be the distance from x to its m-th nearest label among H, including x itself and counting equal-distance ties. Distinct physical P implies rho_m^H(x)>0. Its closed neighborhood contains at least m query hits, so by (4), for p m>=y0,

    |(P minus Q) intersect closed B(x,C'_d rho_m^H(x))|
           > c_d p^(-1) exp(p m/C_d).                                 (5)

Thus at every hit point the radius needed to collect m INSIDE-query neighbors, enlarged by a fixed dimensional factor, already contains exponentially many OUTSIDE-query stock labels. Equivalently the relevant outside-point order-statistic radii are no larger than C'_d rho_m^H(x), with integer ranks rounded down to the guaranteed count. If this guaranteed count exceeds the total available nonhits, such a missed query with that m cannot exist; no infinite-radius convention is used to assert an impossible rank.

## 3. Clearance control for every local subset of query hits

Use the same guard from T12825/306, of size O_d(pN), in union with the preceding local mass guard. Section 2 of 306 in fact used only a set of hits of positive diameter D to bound |x-u| by 3D in its exact inner-tangent comparison; it never used that they were ALL hits. Therefore for every missed Q, every subset H' of its actual hits with D'=diam(H')>0 and every beta in (0,1],

    |{x in H': t_Q(x)>=beta D'}|
            < C_d p^(-1)[1+ln(1/beta)].                               (6)

Indeed repeat the exact comparison ball construction of 306 using H' and a reference x0 chosen in H'; the original query remains Q, the comparison open ball stays inside it, and the previously proved all-ball guard applies. This is a simultaneous statement over arbitrary subsets, not a new guard per subset. If one allows coincident physical labels and D'=0, for a strictly interior common location an arbitrarily small open ball around it is contained in Q, so all those labels are in its relative clearance 1 core and their count is <C_d/p. Boundary labels in a zero-diameter subset cannot be controlled by the D'-relative >=0 depth condition, so (6) retains the positive-diameter premise.

A related sharper one-point depth bound follows from the original all-level radial guard 238 without any physical comparison loss. Let x be an actual hit with t=t_Q(x)>0. The open ball B(x,t) is contained in the open version of Q, and is missed. Suppose its closed concentric radius-(1-eta)t core contains at least m labels, for 0<eta<=1. Then (3) of 306 (the original radial theorem) implies

    m < C^0_d p^(-1)[1+ln(1/eta)].

For p m sufficiently large choose eta=exp(1-pm/C^0_d), which lies strictly between 0 and 1 (or use any smaller fixed exponent constant with slack). This implies the radius rho_m^H(x) of the m-th hit neighbor obeys

    rho_m^H(x) > (1-eta)t,
    t < rho_m^H(x)/(1-eta).                                           (7)

To see the strict inequality, if rho_m^H(x)<=(1-eta)t, the m actual hit neighbors are also stock labels in that comparison core, contradicting the strict tail bound. This works for both balls and halfspaces; if x lies on an admitted closed boundary and t=0, the upper bound is immediate. All ranks include x and no nearest-neighbor tie is broken illegally. The numerator of (7) need not be an actual Euclidean clearance; the conclusion is only one-sided.

## 4. Application to hard families

For an actual full-log-hard family with tau>=c R ln R, take p=ell ln R/k for sufficiently small fixed ell>0, so the combined guards above cost at most c R ln R/4. Removing hit queries leaves a family still requiring Omega(R ln R) labels. Formulae (1)–(7) hold for EVERY remaining query and EVERY actual hit point simultaneously. Let m be any integer such that 2<=m<=k and p m tends to infinity. For example m=ceil(k/(ln R)^a), fixed 0<a<1, has p m asymptotic to ell(ln R)^(1-a), because k>=c ln R for a full-log-hard stock.

At EVERY remaining hit point the metric neighborhood of radius C'_d rho_m^H(x) contains at least

    (k/ln R) exp(Omega((ln R)^(1-a)))

actual outside-query labels, while the inward depth there is bounded above by rho_m^H(x) times a factor 1+O(exp(-c' (ln R)^(1-a))). This is a pointwise necessary geometry and can be combined with the own-boundary circle covers and thin-depth shell of 305/306, but is logically independent of any assumptions about those covers. If the kth-scale rho_m is small at a hit point, the outside-stock crowding occurs at a comparably small physical scale there, not merely at the whole query hit diameter. For a closed query all nonhit labels genuinely lie strictly outside; for an open query they may also lie on the boundary.

These bounds concern actual Euclidean ball traces, not an approximation of nearest-neighbor data structures or the shape of a conventional ANN index. In particular they do not prove a general C1 polynomial-window impossibility or a positive C2 finite-bit construction. Their utility is to make a necessary hard-range mechanism testable via local rank profiles, rather than just global geometric appearances.

## 5. Independent exact controls

The new controls verify third-grid metric containment and enlarged-neighborhood bounds on rational stocks (including exact half-open grid boundaries), true ball and halfspace local hit and outside counts, rank tie handling and the exact algebraic subtraction in the outside-label inequality. They additionally test actual comparison balls centered at hits and the literal radius/depth inequalities. The existence and constants of the guards themselves are proved in 238/306/307; the controls are not empirical timing claims.
