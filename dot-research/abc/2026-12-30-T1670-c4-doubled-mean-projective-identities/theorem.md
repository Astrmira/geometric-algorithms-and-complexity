# Exact doubled-angle projective identity for reciprocal mean angular frames

This is a stronger structural explanation of the sharp mean-gap theorem. In middle principal coordinates let F_r(phi) be the continuous real angle lift of (cos phi,r sin phi), normalized F_r(0)=0. Let q=(r+1/r)/2. The elementary complex product is exact:

    (cos phi+i r sin phi)(cos phi+i sin phi/r)
        = cos(2 phi)+i q sin(2 phi).

Both sides are nonzero, so their continuous arguments, equal at zero, give the real lifted identity

    F_r(phi)+F_{1/r}(phi)=F_q(2 phi).                        (1)

No conventional atan branch choice or modulo ambiguity remains in the continuous lift.

For a common cut at principal angle phi0, let a_i,b_i,c_i be the aligned normalized middle, plus and minus projective angles. Then put

    S_i=b_i+c_i,
    f(t)=[F_q(2 phi0+pi*t)-F_q(2 phi0)]/pi.

Equation (1) yields

    S_i=f(2 a_i),    f(0)=0, f(t+1)=f(t)+1.

Thus the folded middle direction 2a_i mod 1 and folded mean endpoint direction S_i mod 1 are related by one actual orientation-preserving cut-fixed projective linear map of condition q. In matrix terms this map is diag(1,q) between two aligned rotated frames on doubled directions. The displacement H_i=S_i-2a_i is exactly the period-one displacement h(t)=f(t)-t on the doubled projective circle. In particular H has half-period in original direction angle.

## Consequences (exact, with no separate phase enumeration)

1. Any original equal or orthogonal projective directions fold to the same doubled direction, so their H values are equal, and their mean endpoint folded directions are equal. More generally, for any forward original gap A in [0,1], the sum of endpoint gaps B+C is the lifted doubled-map image of 2A starting at the doubled starting direction. It belongs to the same integer subinterval as 2A. Applying ordinary sharp projective angular distortion to the folded fractional gap gives exactly the sharp mean envelope in the earlier theorem.

2. The displacement h(t) is either constant zero or each level set has at most two distinct folded projective directions. Indeed if a displacement equals a fixed value, that source projective direction is an eigenline of the appropriate rotation times the 2x2 map; a nonscalar map has at most two eigenlines. If it is scalar, the original map is a similarity and its cut-fixed displacement is identically zero. Consequently alternating strict signs of h along the known folded linear order cannot have two changes (the cut is itself a zero eigenline), and four cyclic folded directions cannot alternate strictly high-low-high-low values.

A particularly cheap new branch avoids choosing the absolute folds. Suppose four distinct directions i,j,k,l have known increasing original angles and satisfy a_l-a_i<1/2. Their doubled cyclic order is the same, since the doubled lifted arc length is <1. A strictly alternating H pattern is impossible. For s=+1 or -1 the following five-way affine prefix disjunction covers every actual geometry:

    1/2-(a_l-a_i)<=0
    OR s(H_i-H_j)<=0 OR s(H_i-H_l)<=0
    OR s(H_k-H_j)<=0 OR s(H_k-H_l)<=0.

This uses only angle coordinates and known original order. Equality in the span or any comparison is included by the nonstrict rows. More generally one may choose a cyclic anchor and fold each directed original gap by its integer bit k∈{0,1}; if a claimed folded cyclic order is not actually true, one of the associated affine bit/order inequalities fails, so adjoining those alternatives to the ordinary four-way alternation disjunction gives valid mixed-half branches. This extension does not assume the original and folded cyclic orders always agree.

3. The literal four-direction projective matching product identity also holds across the doubled middle and folded mean frames. For any four labeled original directions and two perfect matchings M,N, put

    X_ij=|sin(2 pi (a_j-a_i))|,
    Y_ij=|sin(pi (S_j-S_i))|.

Then

    product_{ij in M} X_ij * product_{ij in N} Y_ij
      = product_{ij in N} X_ij * product_{ij in M} Y_ij.

This follows immediately from the actual common doubled linear map and the usual normalized determinant product cancellation. Zero factors at original orthogonal/equal directions cause no division and no exception. This nonlinear identity couples the whole set of mean angular directions, not just their individual mean-gap bounds. It can be used with ordinary sine-product disjunctions after certifying the folded interval positions; those interval positions cannot be inferred solely from the original order.

These are new exact geometric necessary conditions; a global eight-site contrast improvement still requires full exact exclusion of the relevant atlas charts. The simple equality (1) is independent of the previously proved lower bound 10 and holds for every r>0 (replace r by 1/r if necessary).

## Independent physical controls

The replay uses actual rational principal stretches and rational oriented direction vectors v=(x,y). Their literal complex product vector is

    (x,r y)*(x,y/r) = (x²-y²,(r+1/r)xy)
                    = diag(1,q)*(x²-y²,2xy).

Thus the doubled shape identity is checked on actual arithmetic vectors, independently of angles. For rational cuts and all actual directions the literal directed angle sum is enclosed by rational atan intervals and compared to the doubled projective image with its exact integer wrap. All cross-matching identities are checked by literal integer/rational squared normalized determinants, with orthogonal/parallel zero products represented. An independent nonreciprocal pair of actual slope maps p=2m,q_s=3m passes the individual projective order and simple midpoint sum sign tests, but maps the two original orthogonal directions m=1,-1 to mean doubled directions (-5,5),(-5,-5), which are not parallel, so no common doubled projective map can exist.
