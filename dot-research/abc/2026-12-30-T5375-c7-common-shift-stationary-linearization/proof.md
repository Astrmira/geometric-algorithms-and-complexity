# Exact stationary linearization of common-shift retained-donor marks

## Scope and theorem

We use lower envelopes. A mark is a bounded ordinary strict run (a,b) of owner i in a cubic bank p, paired with the bounded ordinary strict run (a+h,b+h) of the same owner in the bank p+delta. Here 0<h<b-a, and all closed combined spans are pairwise disjoint. Ordinary means each endpoint is a simple switch between exactly two winners. In this note require one common positive shift h for the entire marked family, and require the entering and outgoing neighbor labels to be retained at their corresponding old/new endpoints. We do not assume one common donor at the two different endpoints. This subclass avoids the nonlinear equal-width equations completely.

Given any such family, there is a cubic bank r and scalar rates c_i, with exactly the same designated old runs and adjacent switches, such that at each designated endpoint x between its owner i and donor j,

    r_i(x)=r_j(x),        r_i'(x)+c_i=r_j'(x)+c_j.        (1)

Conversely, suppose a cubic bank r and rates c have ordinary strict designated runs (a,b) with pairwise disjoint closed spans, and satisfy (1) at both endpoints of every run. For every sufficiently small h>0 the bank

    g_i(t)=r_i'(t)+c_i,
    p_{i,h}(t)=r_i(t)-(h/2)g_i(t),
    delta_{i,h}=h c_i+(h^3/2) A_i,                    (2)

where A_i is r_i's cubic coefficient, has precisely those old marked runs and their new forward translations by h, retaining both endpoint donor identities. In particular common-shift witnesses can be found by designing one exact stationary bank, not solving nonlinear equal widths. The sign of c_j-c_i is strictly positive at any retained designated switch i->j in the lower-envelope convention.

If an initial common-shift retained-donor family exists at h=H, it can be deformed by (2) to every 0<h<=H without losing any mark or changing its designated old endpoints. This strong shrinking statement is not a generic deformation of arbitrary coefficient banks: the initial endpoints and retained donors are crucial.

## Proof

For the given bank and shift H, align the new bank to the old time coordinate by defining P_i(t)=p_i(t) and Q_i(t)=p_i(t+H)+delta_i. Define

    r_i=(P_i+Q_i)/2,             g_i=(Q_i-P_i)/H.

By Taylor's formula for a cubic, if A_i is its leading coefficient,

    g_i = p_i' + (H/2)p_i'' + H^2 A_i + delta_i/H,
    r_i'=p_i' + (H/2)p_i'' + (3H^2/2)A_i,

so g_i=r_i'+c_i with c_i=delta_i/H-(H^2/2)A_i.

On every original marked interval the owner strictly minimizes both P and Q, so it strictly minimizes r. At a corresponding shared boundary switch, P_i=P_j and Q_i=Q_j. Their average ties and their differences give g_i=g_j. Each other label is strictly above at the boundary in both banks. The derivative of the loser-minus-winner comparison has a strict common sign at the transition in both banks, hence the average switch is simple and has the same actual adjacent winners. Thus r realizes the same entire marked intervals and (1). In particular, for i->j, r_i-r_j has positive derivative at the endpoint; (1) gives c_j-c_i=r_i'-r_j'>0.

For the reverse identity, Taylor-expand the right-hand side of

    p_{i,h}(t+h)+delta_{i,h}=r_i(t)+(h/2)g_i(t).      (3)

Indeed r_i(t+h)-(h/2)r_i'(t+h)=r_i(t)+(h/2)r_i'(t)-(h^3/2)A_i, and adding the constants in (2) gives (3). At every designated endpoint the two comparison polynomials r_i-r_j and g_i-g_j vanish. Hence both r-(h/2)g and r+(h/2)g tie the original neighboring pair exactly there, for any h. Since the original switches are simple and all other comparisons are strictly separated at the endpoint, the actual ordinary adjacent winner switch persists for h sufficiently small, by continuity of the derivatives and the finitely many outsider margins. On a closed subinterval strictly away from the two endpoints, all original owner margins have a strictly positive minimum, so both perturbed banks preserve its strict owner for small h. Near either endpoint the simple comparison derivative has the correct unchanged sign, and outsiders retain positive gaps. Consequently each of the two aligned banks has exactly the entire designated maximal open interval, not a mere winner sample. Finiteness gives one common small h satisfying all these properties, and smaller than every width and every gap between successive marked closed old spans. Equation (3) produces the unaligned new windows with exact common positive shift and disjoint combined spans.

For an initial family at H, the two aligned banks at smaller h given by (2) are precisely

    r-(h/2)g = ((1+h/H)/2) P + ((1-h/H)/2) Q,
    r+(h/2)g = ((1-h/H)/2) P + ((1+h/H)/2) Q.

These convex combinations preserve every designated open strict owner interval and every shared ordinary endpoint switch for all h in (0,H]. The combined spans only shrink, so forward overlap and disjointness persist. This proves the exact deformation.

Different old/new donors at an endpoint are explicitly excluded. In that case their midpoint envelope may remain strictly inside the owner even at the old aligned endpoint, and the deformation can erase the boundary. Different shifts cannot be replaced by one h without further work.

## Linear construction program for fixed times

At prescribed exact rational designated endpoints, (1) consists of two linear equations per endpoint in the four r-coefficients per label and one rate per label. Strict outsider comparisons at endpoints, signed comparison derivatives at endpoints, and strict winner samples at rational times are linear inequalities. This is a substantially different feasibility problem from directly searching unknown equal-width shifts: one first certifies r and c, and generates all sufficiently small common shifts by the explicit rational formula (2).

To ensure full strict intervals rather than just sample labels, one can add Bernstein inequalities for each competitor-minus-owner polynomial on each marked interval or a finite subdivision. For a cubic on [a,b], its four Bernstein coefficients are linear in the unknown coefficients. Nonnegative coefficients with at least one positive imply strict positivity in the interior, since all Bernstein basis polynomials are positive there. This is a sufficient linear certificate; it does not require a fixed predetermined subdivision to be complete. In fact any polynomial strictly positive in (a,b) with nonnegative endpoint values has such a finite subdivision: on a compact interior subinterval the positive minimum dominates the difference between Bernstein coefficients and sampled values for sufficiently short cells; in cells abutting a zero endpoint, expand in a Taylor series at that endpoint, and take the cell short enough that the first nonzero Taylor term has positive Bernstein coefficients for every index at least its multiplicity, dominating all higher terms, while earlier indices vanish. The same argument applies at the right endpoint in reversed coordinates. Thus every ordinary strict marked run admits a finite linear certificate with appropriately selected subdivisions. Exact polynomial root checks are another verification option.

## Actual negative control for a forest approach

The stationary comparison graph need not be a forest, even when its three cycle edges are all genuinely used by marked boundaries in the common-shift retained-donor subclass.

Use base labels C,B,A with
    r_C=0,
    r_B=-(t+1)(t+11/10)(t-3/5),
    r_A=r_B-(t-1)(t+3/5)(t-11/10),
and rates c_C=0, c_B=-4/25, c_A=-8/25.
There are ordinary strict lower-envelope switches B->C at t=-1, A->C at t=0, A->B at t=1. The direct difference r_A-r_C is (8/25)t-2t^3, and the derivatives of the other two relevant differences at -1 and 1 are 4/25. Hence all three satisfy (1) exactly. At each tie the unused third base polynomial is strictly above both.

Let e=1/100. For each designated switch x=-1,0,1, let j be its successor label (C,C,B respectively). Add its own private guard polynomial

    r_k=r_j+(t-x-e)(t-x-2e),       c_k=c_j+e.

The guard is above its copied base label outside [x+e,x+2e], including at all other selected boundaries. At x+e it switches simply from that base owner to the guard, and the derivative/rate relation (1) holds because the difference r_k-r_j has derivative -e there. On (x,x+e) the original owner remains strictly below other base labels (verified exactly below), and all guards exceed the minimum. The three resulting strict marked intervals have disjoint closed spans. Applying (2) with h=1/1000000 gives actual rational old/new cubic banks with all three genuine equal-width ordinary marks and retained donors. Their used comparison graph contains the triangle A-B-C-A, not just an abstract stationary graph. Thus a forest bound for this graph cannot prove the desired linear marked-pair upper. This is a six-label control, not a superlinear lower bound.

## Replay

Run python check.py. It constructs the six-label triangle/guard bank using exact fractions and checks both stationary equations, outsider signs and derivative orientations at all endpoints. It computes (2) with h=1/1000000, verifies all exact coefficient identities (3), and independently converts every competitor-minus-owner polynomial on all three designated intervals in both aligned banks to Bernstein form, proving strict winner throughout each interval. It also verifies actual ordinary neighbor identity at every endpoint and disjoint forward combined spans. In addition it runs a distinct translated cubic chain family with two stationary outer bands, for several stock sizes; those controls verify entire designated owner intervals, not sampled surrogate marks.
