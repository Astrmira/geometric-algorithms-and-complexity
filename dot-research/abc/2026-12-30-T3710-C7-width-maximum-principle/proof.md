# C7: nonlinear maximum principle for marked width equations and a coupled two-boundary realization

## 1. Exact local owner mean

Fix an old cubic bank, and a finite family of ordinary forward equal-width marked pairs. For one mark with owner i, fixed old endpoints a<b, and distinct or identical new entering/exiting donors H,R, put

    F(h)=p_H(a+h)-p_i(a+h),
    G(h)=p_R(b+h)-p_i(b+h).

The new ordinary switches at a+h and b+h imply F'(h)>0 and G'(h)<0 at the actual sample (lower-envelope convention). Select an open connected shift interval I containing the sample on which both strict derivative inequalities hold; for fully internal genuine three-root colors this is the common interval of the respective middle monotonic branches. The overlap condition 0<h<b-a may be imposed as well.

The two new endpoint equalities and preserved width read

    d_i = d_H+F(h) = d_R+G(h).

Thus h=(F-G)^(-1)(d_R-d_H) is uniquely determined on that branch by its two donor offsets. The inverse exists on the interval (F-G)(I) because F-G has strictly positive derivative. Define the nonlinear mean

    Phi(d_H,d_R)=d_H+F((F-G)^(-1)(d_R-d_H)).

Its domain is an open convex strip in the two donor offsets. It is translation equivariant, real analytic, and has

    partial_H Phi = -G'/(F'-G') >0,
    partial_R Phi = F'/(F'-G') >0,
    partial_H Phi + partial_R Phi = 1.

If H=R these combine to derivative 1 in that one offset. This is an exact elimination of the shift on a prescribed ordinary branch, not a generic polynomial-root argument.

## 2. Maximum principle and boundary parameterization

Choose one marked pair for each distinct owner i and hold fixed all selected branches and donor identities. The equations are d_i=Phi_i(d_H,d_R). In the actual reference forward solution every selected new entering donor satisfies d_H<d_i, by strict comparisons at a time just before the new entry and inside the old run. Thus the directed graph i->{H,R} has a descending-H path from each owner to a nonowner: repeatedly follow the selected H, decreasing reference offsets strictly; finiteness and the impossibility for an offset minimum to be an owner ensure termination. This is a fixed graph property of the chosen marked structure.

Compare any two solutions d,d' of the selected equations whose donor pairs lie on the same chosen branch strips. Write w_i=d'_i-d_i. Convexity of each strip permits integration of partial derivatives on the segment joining the two donor offset vectors. Consequently each owner difference is a strictly positive weighted average of its two donor differences (or equals its single donor difference for H=R), with weights summing to one.

If a maximum w_i exceeded the maximum nonowner difference, its maximum would be at an owner and the average identity would force both donors to share that same maximum. Following the descending-H path reaches a nonowner, contradiction. The symmetric minimum argument yields

    min_{nonowner j} w_j <= w_i <= max_{nonowner j} w_j.

This proves global uniqueness of solutions of the chosen equations on the prescribed strips given the nonowner offsets, and moreover order-preservation and sup-norm nonexpansiveness with respect to those boundary offsets. It does not assert existence for every arbitrary boundary vector. The chosen branch graph remains fixed across this comparison; the reference descending offset order is enough to supply the paths.

The same maximum principle proves that the Jacobian of the chosen equations in the owner variables is invertible: a vector in its kernel with zero nonowner components obeys the infinitesimal weighted-average identities, and its maximum/minimum must be zero. By the analytic implicit function theorem the actual reference solution therefore lies on a locally unique analytic graph of the nonowner offsets. The remaining mark equalities are compatibility conditions on these boundary variables only (each shift reconstructed on its selected branch); actual donor/strict winner inequalities persist on a sufficiently small neighborhood when the ordinary/disjoint strict conditions have positive margins.

There are always at least two nonowners (the two offset extrema). If exactly two exist, modulo adding a common offset the local chosen-equation graph has a single scalar boundary parameter. Additional marks can still impose arbitrarily overdetermined special compatibility at individual values; this theorem is a structural reduction even for exceptional coefficient stocks, not a linear bound on their total mark count.

## 3. Actual coupled cubic chain with genuinely nonlinear means and two boundary labels

For N>=3 set h0=1/[10N], x_j=j h0, m_j=2+x_j/10 for j=1,...,N-1. Let

    g_j(t)=t(t-m_j)(t-4),
    p_0=0, p_j-p_{j-1}=-g_j(t-x_j).

The coefficients are rational. For each owner j=1,...,N-2 choose one mark in the upward band r_j=0 if j odd, 4 if j even. Define positive exact offset increments Delta_j=d_j-d_{j-1} recursively, starting with rational Delta_1=h0/[100*4^N].

Given Delta_j, let h_j be the unique small positive solution of

    g_j(r_j+h_j)=Delta_j,

and put Delta_{j+1}=g_{j+1}(r_j+h_j). Set d_0=0 and d_j=sum_{l=1}^j Delta_l. The recursive values are real algebraic, uniquely specified by the positive local branches. The derivatives of all g_j near either upward root, for 0<=h<=h0/4, lie strictly between 4 and 16, as follows from their quadratic derivative. Hence Delta_{j+1}<=4 Delta_j, all increments remain <h0/100, and h_j<h0/400. Offsets are distinct.

The old and new literal whole-axis words are both 0,1,...,N-1,0,1,...,N-1. Proof as in the translate-chain stock: in each common upward-root neighborhood near 0 and 4 the adjacent difference signs are a negative prefix followed by positive suffix, with distinct ordered crossing times x_j+r and their small new positive translations. In the middle-root neighborhood the crossings x_j+m_j are strictly increasing and the new shifts small negative; the adjacent difference signs are a positive prefix followed by a negative suffix. There only the two endpoints can minimize, and their difference strictly increases through one simple switch from N-1 to 0. Elsewhere all increments have the same strict sign and the corresponding endpoint wins. The derivative signs hold throughout the common neighborhoods (e.g. t-x_j in [r-7/20,r+1/4], r=0,2,4; increasing at 0/4, decreasing at 2). All adjacent switches in the upward bands are genuine and simple with no third-label tie.

Owner j in its selected band has old endpoints x_j+r_j,x_{j+1}+r_j. By the recurrence both new endpoints translate by exactly h_j. Its width is exactly h0 in both banks, 0<h_j<h0. Selected owners in each band alternate by parity; their closed spans are disjoint because an unselected old interval of length h0 lies between and shifts are <h0/400. The two bands are separated. Thus N-2 actual forward equal-width marks involve every interior label as owner, with just the two boundary labels 0 and N-1 unmarked.

The chosen equations have H=j-1,R=j+1, with F(h)=g_j(r_j+h), G(h)=-g_{j+1}(r_j+h). The donor means are genuinely nonlinear: the ratio g_j(r_j+h)/g_{j+1}(r_j+h) is respectively (h-m_j)/(h-m_{j+1}) or (4+h-m_j)/(4+h-m_{j+1}), nonconstant because m_j differ. Hence Phi_j is not affine in the donor difference. The graph is a coupled bidirectional chain, not independent one-owner stars. Each successive Delta_j is a strictly increasing analytic function of Delta_1 on the allowed branch; the final boundary offset is strictly increasing, agreeing with the maximum-principle uniqueness.

## 4. Exact replay

Run python check.py. For seven stocks N3,4,6,9,16,32,64 it checks the actual polynomial derivative bounds, strictly monotone root brackets at every recursively assigned edge, and exact rational outward enclosures of the algebraic offset increments. It uses bisection and outward dyadic rounding at each stage to bound bit growth without losing rigor. It verifies strict increment sign chains at rational winner samples in both outer bands, middle crossing root brackets, disjoint marked indices, and a genuine variation of every donor derivative ratio at two rational h values.

Total 120 actual marks, 120 nonlinear donor means, 2,639 root/derivative bounds, 10,768 strict increment signs; SHA-256 4d98a31cc19700515e7a8245eb486340e32342ccbadfcbdffcfddbeaec4ad6aa. Exact equal widths in the algebraic stock follow by recursive defining equations, not by rounding the roots visible in the interval check.
