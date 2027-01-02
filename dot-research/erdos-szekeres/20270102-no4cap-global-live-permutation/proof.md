# One global active permutation for weak-anchor stocks, and exact live-interval truncation

## Definition: genuine live intervals

Let every regular row have its actual weak fee-one zero h_r (E=e=lambda=r), optionally a fee-one peak, and let tail h_D,f be saturated. All other regular points have positive offset (including peaks); call this set Q. The weak zeros are in increasing x, and every regular point i follows h_λ_i and precedes h_D (the latter's F=1 forbids later regular by type2). Let g_i in {0,...,D-1} be the actual gap index: h_g<i<h_(g+1). Then λ_i<=g_i and e_i>=g_i+1: a vertex with lambda>=g+1 before h_(g+1) would force type2 into e=g+1 despite e>=lambda, impossible; and h_g→i has type2, forcing e_i>e_h_g=g. Thus the nonempty integer interval

    I_i = [lambda_i,g_i]

is well-defined. It is smaller than the earlier absolute-e interval [lambda_i,min(e_i-1,D-1)]. At level r, exactly the active vertices Q_r={i: r in I_i} are the positive-offset points after h_r whose lambda<=r, possibly far into later gaps. Optional fee-one peaks are included throughout.

## Exact active radial comparisons, globally compatible

For each r, consider slope alpha_r(i)=slope(h_r,i) for i in Q_r. It is a strict total order because any three actual points are GP. If x<z in Q_r, type2 x→z implies the actual predecessor turn h_r,x,z cups, hence alpha_r(x)<alpha_r(z). If type1, lambda_x<lambda_z<=r, and h_r→x has nonincreasing lambda and hence type2 A>=r+1. A_xz=lambda_z<=r, incompatible with cup h_r,x,z. Thus alpha_r(x)>alpha_r(z). In particular the orientation of every pair whose live intervals overlap is independent of which common r is chosen: it is exactly its actual geometric type. For triples in any active set, type2 followed by type1 forces cap (the first A>=e_x+1>=r+2, the second A<=r); every other type pattern cups. Thus actual cup paths within an active set follow decreasing-then-increasing radial subsequences (valleys), and cap triples exactly strict radial peaks.

There is a single strict total order alpha on the entire Q, satisfying every such local comparison. Form the intersection graph of integer intervals I_i, and orient each edge according to its true radial order on any common level. Every clique has a common integer level by interval Helly (maximum left endpoint <= minimum right endpoint), so its orientation is transitive (no directed triangle). The interval graph is chordal: for any induced cycle of length>=4, choose its interval with smallest right endpoint r0; both its cycle neighbors intersect it and have right endpoint>=r0, with left endpoint<=r0, so both contain r0 and are adjacent, a forbidden chord. A shortest directed cycle in the oriented graph, if length>=4, has a chord in its underlying undirected cycle; either direction of that chord forms a shorter directed cycle, contradiction. A directed triangle is already excluded. The orientation is therefore acyclic, and any topological order is the required global alpha order. No comparison is asserted for disjoint live intervals; their relative positions in a chosen total extension may be arbitrary. On every active set Q_r, its restriction is exactly the original strict radial order about h_r.

This converts the changing radial comparisons across consecutive weak-zero gaps into a single globally consistent permutation on overlapping live jobs. It does not say every global pair (whose intervals are disjoint) has a common physical radial source.

## Exact live-deadline interval truncation

For any integers 0<=a<=b<D retain all original vertices strictly before h_(b+1) whose lambda>=a, together with actual h_(b+1),h_(b+2), where for b=D-1 the latter is original final f. In particular retain weak h_a,...,h_b, every original optional peak in rows a,...,b (p_y lies before equal-e h_(y+1)), and exactly the positive-offset jobs whose live interval I_i is contained in [a,b]. All other retained regular points have lambda<=b because they precede h_(b+1): otherwise nonincreasing lambda into e=b+1 is impossible. Points of lambda>=a lie at/after h_a by the same actual edge argument as rectangle truncation. The two new tail vertices are penultimate/final.

Use shifted budget and labels

    D'=b+1-a, E'_i=E_i-a, S'_i=S_i-a, F'_i=b+1-S_i, t'_i=t_i.

Every old pair margin unchanged and actual induced ranks cannot increase. Incoming u'_j legal because every actual cup path in the retained substock starts at a source with lambda_i>=a and has length<=U_ij<=e_j-lambda_i<=E_j-a. For outgoing cap ranks, if S_i<=b-1 then F'>=2. If a retained regular point has S_i=b, it necessarily has lambda_i=b and lies after weak h_b (the zero itself S=b-1), hence lies in gap b. Any later retained regular q before h_(b+1) has lambda<=b, so i→q type2 A>=e_i+1>=b+2, forcing cap i,q,h_(b+1) and contradicting original pair margin E_h_(b+1)-S_i=1. Thus there is no such q: i is the last retained regular point, e_i>=b+1, and its edge to h_(b+1) nonincreasing e/type1 gives a cup through the subsequent retained weak zero h_(b+2). New v'_i<=1=F'. New tail F'=1,0 legal. These exhaust all cases, including b=D-1 with saturated original tail. Positive fees untouched.

By exact cup-only formula and deletion, lambda'_i>=lambda_i-a. Every retained weak zero h_y has E'_h_y=y-a, so lambda'=e'=y-a. The original optional peak p_y before h_(y+1) has E'=y+1-a and lambda'>=y-a; if lambda'>=y+1-a, the edge to that next weak zero would demand strict e increase despite e'>=e_hnext, impossible. Thus peak lambda'=y-a,e'=y+1-a (equal-e uniqueness with weak zero). All other retained regular points precede new h_(b+1), so their lambda'<b+1-a by type2 argument. New final h_(b+2) has lambda'=e'=E'=D'+1; penultimate weak h_(b+1) has D'. Original fees unchanged, so the new weak-anchor family and saturated tail are exactly preserved. Crucially there was NO upper bound imposed on the original e of a retained high; live deadline g, not absolute e, determines actual cutoff, and any e'>D' is allowed.

## Conditional Hall for proper live intervals

Under an induction hypothesis W<=D'+1 for all weak-anchor stocks of budget D'<D, every proper integer interval [a,b] (length L=b+1-a<D) admits the actual smaller stock above. Its L+2 retained weak-zero/tail fee-one vertices have total mass (L+2)/2. Subtracting gives

    sum_{i in Q: I_i subset [a,b]} 2^{-t_i} <= L/2

for every proper interval. This is stronger than rectangle Hall using absolute-e deadlines, because it charges every carry by its actual physical arrival gap g. At the right boundary b=D-1 it retains all e>D carry consistent with lambda cutoff. The ordinary fractional interval Hall theorem therefore leaves only the whole-domain [0,D-1] cut potentially deficient in a minimal-D counterexample. The single common active permutation provides extra compatible order data for those waiting jobs; it does not by itself prove that final cut. No full weighted closure is claimed.
