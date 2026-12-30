# Donor-only transition bound at one exact offset level, sharp singleton cases

## 1. General group reduction

Use lower envelopes, ordinary forward marks with old (a,b), new (c,d), a<c<b<d and pairwise disjoint closed combined spans. Let i be the owner, B its new entering donor at c, A its old outgoing donor at b, and delta the offsets. Strict old/new comparisons give delta_B<delta_i<delta_A.

Fix two disjoint donor label sets L,H such that a chosen subfamily of marks always has B in L and A in H, with every selected owner outside L union H. No restrictions on the other labels or their offsets are imposed. Put

    F(t)=min_{j in L}(p_j(t)+delta_j) - min_{j in H}p_j(t).

At c, the first minimum is p_i(c)+delta_i because exactly i,B tie in the new bank and B is in L. No L label has a smaller new score. The second minimum is strictly above p_i(c), since i is the old strict owner. Thus F(c)<delta_i. At b, the second minimum is p_i(b) because exactly i,A tie in the old bank; the first minimum is strictly above p_i(b)+delta_i because i is the new strict owner. Therefore

    F(c) < delta_i < F(b).                              (1)

The function F is continuous piecewise cubic. Merge identical polynomials within each donor bank when describing its value envelope; isolated nonwinning equality points do not split a value piece. If the two value envelopes have L_L and L_H maximal pieces, their breakpoints divide the time axis into at most L_L+L_H-1 open cells, each with one polynomial F. Subdivide each nonconstant piece at its at most two interior derivative zeros. The resulting partition has O(L_L+L_H) breakpoints and monotone open pieces (constant pieces do not contain a complete overlap satisfying (1)). Disjoint overlaps (c,b) contain any given breakpoint in their interior at most once. Apart from these O(L_L+L_H) exceptional overlaps, all marks lie within increasing pieces, allowing piece endpoints. Within each such piece, their owner offsets are strictly increasing in chronological order, by (1). This simultaneously extends the fixed-ordered-pair law to whole donor groups.

## 2. A sharper exact level bound

Now fix one offset value theta, and consider all marks whose owners have delta_i=theta. Let O={j:delta_j=theta}, L={j:delta_j<theta}, H={j:delta_j>theta}. Denote their sizes o,l,h. If either donor group is empty there are no marks.

Delete O and consider the single donor-only bank

    q_j(t)=p_j(t)+delta_j   for j in L,
    q_j(t)=p_j(t)+theta     for j in H.

At c of each mark the unique strict minimizer in this bank is B in L: it ties the omitted owner in the actual new bank, all other low labels are strictly worse there, and every high label is strictly worse by the actual old strict owner condition after adding theta. At b the unique strict minimizer is A in H, by the symmetric argument. These are genuine comparisons at exact times, not merely root-level approximations.

Thus for m such disjoint marks there are 2m strictly time-ordered donor-only samples with alternating group L,H,L,H,...,L,H. Consecutive labels differ and any two-label projection has at most four runs (otherwise their degree-three difference would have four distinct real roots). This immediately proves

    M_theta <= floor(lambda_3(l+h)/2).

Also every selected L sample is in a distinct strict L winner run of the donor-only bank (a strict H sample intervenes), and each selected H sample is in a distinct strict H run. If L^0 and H^0 are the numbers of strict runs in the two donor groups separately, the owner-subbank compression theorem gives the stronger alternative

    M_theta <= min(L^0+2h, H^0+2l).                      (2)

Here the low-only bank really uses p_j+delta_j and the high-only bank p_j+theta, and L^0,H^0 count strict winner runs even with isolated equality gaps; no implicit distinctness assumption is needed. In particular a superlinear one-offset-level family requires not only a superlinear owner-only envelope (by the previously proved owner compression bound), but also intrinsically superlinear low and high donor-only subbanks. If any one of these three subbanks has at most C times its label count strict runs for a fixed C, the marked count is linear in the entire stock.

## 3. Exact bound when one side is a singleton

If h=1, write A for the sole high donor, and consider U={t:min_L q_j(t)<q_A(t)}, a union over l sets of the form {f_j(t)<0} for polynomials of degree <=3. A single such set has at most one bounded connected component, along with possible unbounded components. This follows by listing the sign intervals between distinct roots, also allowing isolated even-multiplicity zeros: a bounded negative component has two finite boundary points, and two distinct bounded negative components require at least four roots counted with multiplicity. A negative set identically equal to the whole axis, or empty, causes no difficulty.

The union U has at most l bounded components plus at most one left-unbounded component; to justify this count, each bounded component contains a bounded component of at least one contributing set, and these can be selected injectively. A right-unbounded component has no finite right endpoint. Every marked overlap starts in U at c and ends at b where q_A is strictly smaller than all low scores, so each disjoint overlap contains a distinct finite right endpoint of U. Consequently

    M_theta <= l+1                 when h=1.

When l=1, exchange the two groups and count finite left endpoints of the analogous union of high-donor strict negative sets, obtaining M_theta<=h+1. These are exact best possible size-dependent bounds, as follows.

## 4. Sharp physical equal-width family for h=1

For every integer m>=1 construct l=m low donors, h=1 high donor, and o=m+1 owners, all offsets theta=0. Total N=2m+2, exactly m+1 designated forward equal-width marks. All coefficients and offsets can be taken real algebraic (most are rational).

Set fixed r=1/10, h0=1/100, T=-100(m+1), and define

    P(u)=u^2-r^2, S(u)=(u-h0)^2-r^2,
    e=(P(T)/S(T)-1/2)/(-T),
    Q(u)=P(u)-(1/2-e u) S(u).

Because T is large negative, 1/2<P(T)/S(T)<1, hence 0<e<1/(2|T|). Q is a cubic with positive leading coefficient e, and Q(T)=0. Moreover

    Q(-2r)>0, Q(-r+h0)=P(-r+h0)<0, Q(r)>0.

The first and last strict inequalities follow directly from 1/2-eu close to 1/2 at these fixed small u; for example at -2r the subtraction is less than 0.501*((.21)^2-.01)<.018<.03=P(-2r), and at r the subtracted factor times S(r)<0. These signs give two additional distinct roots in (-2r,-r+h0) and (-r+h0,r). Along with T they exhaust the degree-three roots, so T is a simple upward crossing, and Q is strictly positive throughout the interval from T to its first finite-well root.

Use high donor A(t)=0 with offset +1. For each j=1,...,m, put regular owner P_j(t)=P(t-j) with offset 0, and low donor B_j(t)=Q(t-j)+C with offset -C. Choose C>0 sufficiently large that all old B_j scores exceed 1 throughout the compact interval [T+m-1,m+1] containing all intended marked spans; this is possible by finite polynomials and can be rational. The actual new B_j score is Q(t-j).

Each regular owner has its old window (j-r,j+r), and its new window (j+h0-r,j+h0+r). The old unique neighbor at either boundary is A, the new unique neighbor is B_j. Indeed P_j has precisely the two old roots, strict negative inside, and P_j-(B_j-C)=(1/2-e(t-j))S(t-j) has precisely the required shifted roots within the local well neighborhood, positive comparison factor and the strict negative interior. A new score is 1, safely above the owner near its new window. Other regular owners and other new low donor wells are uniformly separated there. Explicitly, on a marked neighborhood |t-j|<=.12, any other center k differs by |t-k|>=.88, <=m+1, and

    .495 < 1/2-e(t-k) < .505,
    Q(u)=(1-(1/2-eu))u^2+2(1/2-eu)h0 u
         -(1/2-eu)h0^2-(1-(1/2-eu))r^2
        >= .495 u^2-.011|u|-.0052 > .25.

Other regular owners exceed .7 there; the current owner is at most .005. The old low donors were raised by C. Thus all m regular marks are actual ordinary strict runs, with common shift h0, equal width 2r and disjoint spans.

There is one further mark near the latest far-left tail exit T_m=T+m of the low donor Q(t-m). At t=T_m the other translated Q(t-j), j<m, are strictly positive because T<T+m-j<-2r. All regular owners also have strictly positive (indeed huge) scores there. Let q(t)=Q(t-m); q(T_m)=0 and q'(T_m)>0.

Choose a sufficiently small rational tau>0. Define the equation in z

    q(z)+(tau^2/2)q''(z) - (tau/2)(q'(z)+e tau^2)=0.   (3)

Its signs at T_m and T_m+tau are strictly negative and positive, respectively, for all sufficiently small tau, by expansion at the simple upward root. Its derivative is strictly positive throughout this interval, tending uniformly to q'(T_m)>0 as tau->0. It has a unique real algebraic root z in that open bracket. Put

    kappa=(q'(z)+e tau^2)/(2 tau)>0,
    x=z-tau,
    P_0(t)=kappa ((t-x)^2-tau^2),       delta_0=0.

This additional owner has old roots x+-tau. Equation (3) and the exact cubic identity

    [q(z+tau)-q(z-tau)]/(2 tau)=q'(z)+e tau^2=2 kappa tau

show that its comparison with q has exact zeros at z+-tau: the average q endpoint value is kappa tau^2, matching the two P_0 endpoint values -kappa tau^2 and 3 kappa tau^2. Its second derivative minus q'' is strictly positive on this tiny interval and its neighborhood because kappa tends to infinity. Therefore the two new roots are simple with the desired strict interior well and exterior signs.

On the combined span [x-tau,z+tau] all P_0 values tend uniformly to zero, since their magnitude is O(kappa tau^2)=O(tau). All other new low donors (if any), the regular owners and the new high donor have fixed strictly positive margins near T_m. All old low donors exceed 1 by C, while the old high donor equals zero. Thus P_0 has the asserted actual ordinary strict old and new runs, with width 2tau and common positive shift tau less than its width. At any fixed regular marked neighborhood P_0 tends uniformly to positive infinity (distance from T_m is bounded away from zero and kappa tends to infinity), so no prior mark is disturbed. For small tau the additional combined span is disjoint from every regular one.

These m+1 actual strict marks all have owner offset 0, with exactly m low donors and one high donor. This attains the proved bound m+1. To achieve the symmetric l=1 case, interchange the old/new banks and reflect time t->-t simultaneously: offsets become their negatives, old interval becomes (-d,-c), new (-b,-a), and exact equal positive shift and disjoint spans remain. The low/high donor counts swap.

## 5. Exact independent rational replay

Run python check.py. For m=1,2,4,8,16,32,64, it computes Q's exact rational coefficients and T root, all regular-window comparison polynomials and ordinary endpoint slopes. Bernstein coefficients verify all regular full old/new winner intervals, strict outsider margins and all inequalities (1). It chooses an explicit rational tau=1/(10^12(m+1)^3) and exact rational C from Bernstein bounds on the specified compact interval. In the tail construction it verifies rational endpoint signs of (3), the strict derivative sign on the entire z bracket, outward rational bounds for kappa, uniform curvature and outsider inequalities throughout the tail combined-span enclosure, and noninterference of P_0 with all regular spans. The existence of z is certified by these exact rational IVT inequalities, not by numerical approximations to z. The two tail comparison equalities are the exact analytic identities above.
