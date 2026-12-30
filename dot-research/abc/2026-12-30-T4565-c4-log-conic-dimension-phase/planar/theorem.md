# Directionally separated logarithmic stocks: a linear strong net for all conics

## 1. Exact model and theorem

A stock is a finite set P of actual points in R^2; put n=|P|, R=1/epsilon, 0<epsilon<=1. All nets are **strong**: their labels are actual P labels, and the ranges are actual polynomial sign traces, not tropical approximations. A single fixed invertible affine coordinate chart x,y is allowed before stating the hypothesis; the coordinate chart must not vary with a range. Points on coordinate axes will be treated separately.

For each open quadrant form its log-coordinate stock Z={(ln|x|,ln|y|): (x,y) in that quadrant}. Fix integer degree d, E_d={(j,k) in Z_nonneg^2:j+k<=d}, A_d=max(2,|E_d|-1). Suppose for every nonzero e-f, e,f in E_d, every interval of length 2 ln A_d contains at most M **distinct values** of (e-f)·z, z in Z, in each quadrant. This is a separation/finite width-density assumption on the *directional levels*, not on the number of labels lying on one level. M>=1 may depend on the stock; fixed M produces uniform asymptotics. Distances, coordinates, coefficients, number of layers and ratios of extreme scales can otherwise be arbitrary.

**Theorem.**
(i) For d=2 the ranges of all real polynomial inequalities F(x,y)<0 or <=0 (including all real translated/rotated ellipses, their complementary signs, indefinite, affine, and degenerate conics) admit one simultaneous strong epsilon-net of size O(MR), with numerical constant independent of coordinates and coefficients.
(ii) For each fixed d, arbitrary total-degree <=d real polynomial inequalities under the same hypothesis have strong nets of size O_d(MR log log(4+MR)). The O_d(MR) bound holds whenever each permitted negative coefficient monomial of each F lies on the boundary of the Newton convex hull of F's support. Here boundary is in the ambient plane, so lower-dimensional Newton hulls are allowed. In all cases one may use the ordinary VC bound if smaller.
(iii) In particular, each nonzero |x|,|y| may be an integer power of a common fixed L>1, times fixed coordinate-specific multiplicative constants, with arbitrary omissions/correlations and any signs. The degree d directional hypothesis then has
    M <= 1+floor(2 ln A_d / ln L).
For conics A_2=5; L>25 gives M=1. Thus all conics have O_L(R) nets on arbitrary such stocks, independent of their enormous range of scales. For these stocks the worst-case order is Theta_L(R), including when restricted to actual strict disks. No finite ordinate Vandermonde separation is required.

This theorem is a separate, stronger-in-a-different-direction specialization of the earlier lacunary-one-coordinate result: enormous x/y levels can be highly correlated. It is not the full C4 arbitrary-stock zero-margin theorem, does not apply to arbitrary near-power perturbations without checking the directional level condition, and says nothing about per-range log-coordinate transformations.

## 2. Exact disjunctive sign decomposition

Work first in one open quadrant, absorbing its signs into coefficients of F; after taking logarithms write
    F(z)=sum_{e in E} c_e exp(e·z),   E subset E_d, c_e nonzero.
Identically zero F is handled as the full stock for <=0 and the empty stock for <0; a one-term polynomial has constant sign here. All other cases below use m=|E|>=2 and A=A_d>=m-1, A>=2. Let T_e(z)=|c_e| exp(e·z)>0.

A dominant monomial e means
    T_e(z)>A T_f(z) for every f != e.                  (1)
Then T_e(z)> sum_{f != e}T_f(z): indeed each of the m-1 other terms is <T_e/A and (m-1)/A<=1. The sign of F is strictly sign(c_e). Let D_e denote (1), the intersection of the fixed-direction open affine halfplanes
    (e-f)·z > ln(A |c_f/c_e|).
Different dominant cells are disjoint. In finite label traces strict/open inequalities are allowed equally well.

If no e satisfies (1), choose one of maximal magnitude and its second maximum. Their ratio is between 1 and A, so there is at least one unordered pair e,f with
    1/A <= T_e(z)/T_f(z) <= A.                          (2)
The logarithmic condition is an interval of width 2 ln A on the value (e-f)·z. By assumption it is carried by at most M distinct parallel lines on Z. This is an exact argument including comparison ties; it does not approximate the original F. For each pair include **all** stock labels lying on each of these particular level lines, but keep only the labels of the true sign F<0 (respectively <=0).

Consequently a true sign trace is exactly the finite union of these two kinds of subtrace:
- D_e cap Z for each e with c_e<0;
- the actual sign trace on each of at most M lines for each monomial pair.
Every piece is a subset of the original trace. Coverage follows because any label either has a dominant monomial or satisfies a pair near-tie. It is harmless for actual pieces to overlap.

The common-base hypothesis follows immediately: z=(a+p ln L,b+q ln L) for fixed constants a,b and integers p,q. Every integer exponent difference has a fixed offset plus integral multiples of ln L. Thus a width-2 ln A_d interval meets at most the stated M values, including endpoints. The small base case has several parallel levels, not an approximation.

## 3. Cancellation on a level line is univariate and exact

For a fixed e-f direction, choose a nonzero perpendicular line direction v. Parameterize a relevant level line as z=z0+t v. Restrict the actual exponential polynomial to it:
    G(t)=sum_e c_e exp(e·z0) exp((e·v)t).
Equal exponents are grouped; vanishing grouped coefficients are removed. If the result is identically zero the trace is all/none as appropriate. Otherwise a nonzero sum of a distinct real exponentials has at most a-1 distinct real zeros, a<=m. Proof by induction: divide by the term exp(lambda_min t), which is positive everywhere; its derivative is a nonzero sum with a-1 distinct exponential rates for a>=2, while a one-term nonzero exponential has no zeros. Any ordered finite batch of s distinct real zeros produces at least s-1 distinct derivative zeros by Rolle. This proves the bound on all of R, including multiplicities, without needing integer exponents.

Between consecutive zeros signs are constant. At a zero, <=0 includes the point and <0 excludes it. The true labels on any fixed line can therefore be written as the union of at most 2m-1 consecutive intervals in their t-order; even isolated zero labels and all-exact cancellation are covered. With repeated t labels one can use any stable tie order, since membership does not split ties.

For each possible fixed direction, consider *all* its level classes in Z. A single rank interval net at absolute threshold r>0 is obtained by choosing every r-th label on each class (integer r>=1). Every consecutive interval of at least r labels is pierced. Total selected labels <= n_quad/r across all parallel classes. There are O_d(1) directions independent from the polynomial. Thus even when query-specific near-tie lines carry many labels, their exact sign pieces have a **linear** common strong net. No global line arrangement is sampled, no weak external labels are used.

## 4. Boundary Newton cells reduce to three-sided rectangles

Take any particular support E and e on the boundary of conv(E) in R^2. There is a nonzero vector v0 such that (e-f)·v0>=0 for every f in E. If E lies on a line one can take v0 perpendicular to that line. Choose w independent of v0 and write z=u w+v v0. All the dominant comparisons take the form
    alpha_f u+beta_f v> h_f,   beta_f>=0.
Comparisons with beta=0 constrain u to an interval (possibly open, half-open, empty or all of R). The others are
    v > l_f(u),  l_f(u) affine.
There are at most m-1 affine functions. Choose an extremal lower function l_i. Its winner set in u, defined by l_i(u)>=l_j(u) for each j, is an interval. Ties can be kept in both pieces; all true inequalities remain strict. Intersect with the first u interval. Above that interval the dominant cell is exactly
    u in I, v > s_i u+b_i.
Thus D_e is a union of <=max(1,m-1) pieces, each a three-sided rectangle after the fixed linear shear (u,v)->(u,v-s_i u). If no beta>0 comparisons occur the whole vertical line is allowed and one may choose s_i=0 with lower bound -infty.

For each fixed support E and e, choose (w,v0) once, independent of coefficients. All slopes s_i depend only on the exponent differences and this fixed basis, not on F's coefficients. Since E_d is finite the union of all such maps for all support subsets is finite depending only on d. A single net in each transformed stock therefore serves all queries, including open thresholds. In particular for d=2, six possible exponents are (0,0),(1,0),(2,0),(0,1),(1,1),(0,2). They all lie on the boundary of the triangle conv(E_2), so each is still a boundary point in any support containing it. One can use (w,v0)=((1,0),(0,-1)) on bottom edge, ((0,1),(-1,0)) on left edge, and ((1,-1),(1,1)) for (1,1). This covers **all** sign patterns of all conics, not only positive definite coefficients.

For completeness, an elementary linear absolute-threshold net for 3-sided ranges u in I, t>b on a finite planar stock is constructed by sorting all labels by u (ties arbitrary), dividing into consecutive blocks of h=floor((r-1)/3) labels when r>=4, and taking one maximal t label from each nonempty block. Any u-interval can lose at most two partial boundary blocks, with <2h<r labels total; if the interval has >=r selected-above-threshold labels, some completely included block contains one above-threshold label, and its maximal t label also belongs to the true range. This argument includes a closed t inequality. For r<=3 select all labels. Size O(n_quad/r). It is important that we choose true extremes on transformed stock, not auxiliary geometric points.

If every negative coefficient monomial is boundary, only these boundary dominant cells are needed; positive dominant cells contain no true label even for the weak inequality. This proves the boundary Newton part for arbitrary fixed d.

## 5. Interior Newton cells: only three coordinates, hence loglog

Without the boundary assumption choose any fixed linear invertible coordinate frame (u,v). Comparisons with zero v coefficient restrict u to an interval; positive coefficients supply lower affine lines l_i(u) and negative coefficients supply upper affine lines g_j(u). Choose an extremal lower max and upper min (with absent bound represented by infinity). Their winner restrictions are each intersections of linear inequalities on u and hence intervals; intersect all with the horizontal conditions. There are O(m^2) possible choices. A piece is
    u in I, v >=/ > s_low u+b_low (if present),
             v <=/ < s_high u+b_high (if present).
Both slopes depend only on exponent differences, hence are chosen from a fixed finite palette. Map labels to three coordinates
    (u, v-s_low u, v-s_high u).
All actual pieces are axis-parallel box traces in R^3: the first coordinate has both bounds, the second lower bound, and third upper bound, with unbounded coordinates capped beyond the finite stock. Absent slope can be set to zero; the map is always injective because it includes u and one affine copy of v. On a finite stock open coordinate thresholds can be replaced by shifted closed thresholds without changing the trace.

Use the proven strong epsilon-net theorem for axis-parallel boxes in R^3 of Aronov, Ezra and Sharir, *Small-Size epsilon-Nets for Axis-Parallel Rectangles and Boxes*, SIAM J. Comput. 39(7), 3248-3282 (2010), DOI 10.1137/090762968, primary article PDF https://www.math.tau.ac.il/~michas/epsrect.pdf; the order is O((1/epsilon) log log(4+1/epsilon)). This step really uses **three**, not four or higher, Euclidean coordinates. A generic orientation-to-many-dimensions lift would not justify a strong loglog bound.

## 6. Union count, budgets, axes, and sharp linear worst-case

For each quadrant the number of pieces is bounded by
    K_d(M) = |E_d| max(1,|E_d|^2) + C(|E_d|,2) M (2|E_d|-1)
           = O_d(M).
For all boundary Newton cells one can use the smaller first term |E_d| max(1,|E_d|-1), not needed asymptotically. Choose integer absolute threshold r=max(1,ceil(epsilon n / [4 K_d(M)+4])). On each quadrant construct the rank nets of §§3–4 for all finite direction/shear maps. Include for the general mixed case the 3D-box net for each fixed map with relative threshold min(1,r/n_quad) (skip if n_quad<r), whose size is O((n_quad/r) log log(4+n_quad/r)). For the axis points x=0 or y=0, restrict F to the corresponding true affine line. It is an ordinary univariate polynomial of degree <=d, with at most d distinct real zeros unless identically zero, so its sign trace is at most 2d+1 intervals; choose rank nets at threshold modified by a fixed d factor, or include all if r small. The origin is a single label. Absorb this finite number of additional true pieces into the denominator constant depending on d. For a true trace of size >=epsilon n, at least one actual piece has at least the resulting r labels (pigeonhole). The net for that piece lies in it and thus belongs to the original true range. Summing gives O_d(MR) or O_d(MR log log(4+MR)) as claimed. For epsilon n below the fixed decomposition constant, all labels already satisfy that budget.

For a matching lower on common-base stocks, take any integer r0>=2 and positive k, and physical points (L^i,1), i=0,...,r0 k-1. Partition them into r0 consecutive groups of k labels. Each group is exactly the trace of a strict Euclidean disk centered on y=1: choose its horizontal interval to contain the first/last group x coordinates strictly and no neighboring coordinate. Positive finite spacing guarantees this even for L close to 1. Each group is 1/r0-heavy, so a strong net must choose at least one label per group. Taking r0=floor(R) gives Omega(R) in the usual asymptotic regime. The witnesses are ordinary circles, not only conics. This shows the log-grid conclusion is genuinely tight rather than a finite approximation whose net loses a scale factor.

## 7. Independent replay control and limits

The attached Python file uses exact Fraction arithmetic, computes genuine polynomial values at the physical points (L^p,L^q), builds dominant inequality thresholds via integer floorlog comparisons (no float/log), independently compares dominance vs exact individual term magnitudes, verifies each decomposition as an exact union equal to every original strict/closed trace, checks individual strong linear nets on heavy three-sided/line subtraces. It includes multiple L=2,3,8,64 banks with rectangles and highly correlated q=p and q=-2p point clouds, actual SPD ellipses with translated centers and off-axis cross terms, and forced equality/cancellation lines. For degree3/4 it separately recomputes the exact two-bound pieces; it does not replay the general published 3D-box theorem. Rank-net checks use an explicit r per piece, not an optimized global net, and the universal finite map family in the proof is independent of the query. Disjoint heavy actual disks furnish a separate lower control.

None of this resolves the generic arbitrary-stock C4 zero-margin case. E.g. tiny uncontrolled perturbations of a common-base stock can split the exact log-lines into many distinct directional levels and may make M grow with n. One must either prove a new stability lemma or retain the finite width-density hypothesis. Near ties in the original physical polynomial are never discarded, even when cancellation is exact and sign is weak.
