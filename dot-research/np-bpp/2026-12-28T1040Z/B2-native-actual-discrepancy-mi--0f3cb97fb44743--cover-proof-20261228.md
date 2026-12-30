# Partial coordinate-span reattachment on the actual discrepancy face: weighted legal gap control

2026-12-28 C7. Integrates the immediately previous exact exposed-minimal-face/coordinate-reattachment proof with original owner payment and hard-menu signed selected-incidence legality. Important improvement: small rank of the WHOLE discrepancy face no longer needed for a gap-facing output if high-payment coordinates lie in small selected span. No generic small cover or favorable rank.

## 1. Acquired actual face, selected coordinate closure

Keep verified actual factor ownership (disjoint or exact fractional overlapping copies), necessary class literals preserving all true exact targets, complete hard local exact-one menus and true private backfill, retained factor-incidence graph of width w with deleted edge set E'. As in the previous exact discrepancy proof, attainable full relaxed discrepancies d=global−local copy on E' form actual finite D, exact target iff some d=0. Use exact convex origin separation and support-vector acquisition: if 0∉conv(D), sound original exact NO. Otherwise acquire rational supporting mu*>=0 on D (meaning mu*·d>=0 for all d), actual face D_F={d∈D:mu*·d=0}, and its linear affine hull V=aff(D_F), with 0∈conv(D_F). These are previous exact verified steps; no outer hull substituted. Even if dim V large, we know a rational basis from true attainable face witness min/max acquisitions.

For each e∈E' let f_e:V→Q be e-th coordinate restriction. Given ANY chosen reattachment set J⊆E' (possibly empty, far smaller than rank V), form measured linear closure

    Cl(J)={e∈E': f_e lies in span{f_j:j∈J}}.

Include identically zero coordinate functionals (in Cl(empty)). Compute by exact Gaussian elimination on restriction rows evaluated in acquired V basis. In every actual face state with d_j=0 for j∈J, each f_e in this span vanishes on d∈V, so d_e=0 for ALL e∈Cl(J). This does not require any target bit choices or reattaching all those implied incidences.

Actually reattach only J (or any chosen sufficient coordinate basis) as original consistency edges. New feasible states are OLD relaxed states with d_J=0. Adding only selected Boolean shared class endpoints to all retained decomposition bags covers these edges; no added factor vertices, at most number of distinct selected shared endpoints extra Boolean variables per bag. Thus old factor domain K and factor count <=w+1 remain, DP bound 2^O(number selected shared classes) K^O(w+1) poly(input). New aggregate deleted folds omit restored edges; explicit menu states unchanged.

## 2. Actual owner residual payment and legal lexicographic objective

For actual incidence e=(B,c), let w_e be exact original row-touch count in B (or fractional owner sum as prior) and S_e(v) its selected-incidence count function on that shared class phase, including actual signed literal multiplicity, same as previous hard legality identity. Define coefficient a_e=S_e(1)−S_e(0). Since v binary,

    S_e(global)−S_e(copy)=a_e*d_e.

For ANY old relaxed state (all local original owner copies exactly count1), true global physical backfill after replacing local copies satisfies exactly

    3W_actual−N = Delta = sum_e a_e*d_e.                           (1)

Proof as prior: sum all local weighted selected incidences=N, each original row's owner fractions total1, only deleted mismatched phase contributes change; final weighted sum equals true original selected incidences=3W. No virtual bits counted as physical materials. Thus Delta<=0 iff legal.

On new reattached graph optimize lexicographic PAIR

    ( mu*·d, Delta ).

Both components are linear actual deleted discrepancies, separable at shared and factor forget; reattached coordinates contribute zero. Prior exact lex pair DP and min-cost aggregate deleted fold apply (ordinary small monoid or explicit complete state, no arbitrary high-rank weighted oracle). Return actual attaining state. If empty, or first minimum >0, exact original NO. If first=0 but second (within first-zero) minimum >0, exact original NO too: any original exact target survives reattachment with d=0 and hence both costs0. Negative first impossible because subset of old states. These NO conclusions are from EXACT feasibility/min optimum, not from payment/width/rank cap failure.

Otherwise returned d∈D_F⊆V, d_J=0, and Delta<=0, so it gives an actual LEGAL original physical word by (1), without trim. All incidences in Cl(J) agree globally despite many not reattached. Actual failed row count Q can be charged ONLY to residual mismatched deleted incidences, as before in the exact owner-copy argument. Thus

    D_actual <= Q_actual <= P(J)=sum_{e∉Cl(J)} w_e.                 (2)

D counts actual even rows. For overlapping original row copies, a bad original row must have been spoiled within every exact local copy; summing its nonnegative owner fractions=1 still gives Q<=the charged residual weight. Each owner row repeated class occurrences counted once for w, whereas S_e in (1) counts all actual positions.

If J empty, 0∈conv(D_F) implies min Delta on this face <=0, since Delta linear and zero at origin; hence legal output with payment only coordinates not identically zero on V. Nonempty J may cut away convex origin mixture, but if it does so severely that feasible minimum costs certify no exact, this is sound. For arbitrary fixed J, (2) only a measured upper bound; actual observed mismatch/defect may be much smaller.

For measured fixedgap threshold epsilon, if P(J)<epsilon N and selected endpoint count O(log N) with fixed old w, K polynomial and complete response data polynomial, this yields deterministic polynomial exact-YES vs unrestricted legal D>=epsilon N promise solver: exact NO from certified empty/positive optimum, else actual legal D<epsilon N excludes promised gap NO. Outside promise legal near output only unless original rows exact. If rank/payment/width/runtime trigger not met, no efficient or NO claim. Full injective coordinate set recovers previous exact solver with P(J)=0; no bound on full face rank presumed here.

## 3. Measured heavy-coordinate rank cover

For any threshold choose high-payment incidence subset H⊆E' (e.g. w_e>=threshold). Compute T=span{f_e:e∈H}⊆V*, dimension r_H. Pick actual independent coordinate basis J⊆H for T by pivots. Then H⊆Cl(J), residual payment at most sum_{e∉H} w_e, often smaller because other coordinates in same span also killed. Cost at most r_H distinct Boolean endpoints. Enumerate sorted thresholds, recompute actual ranks/closures/payment, and choose measured tradeoff. No guarantee small r_H or small residual payment.

A related deterministic grouped acquisition improves endpoint count when many useful coordinate functionals meet one shared class vertex. For fixed desired span T, make one eligible group per shared class c consisting of the actual deleted coordinate functionals f_e with endpoint c which lie in T (in particular all heavy coordinates there; optional additional in-T coordinates allowed). All groups collectively span T because H included. Rank of their union is monotone submodular (dimension of span). Greedily select class group with largest marginal rank gain until rank r_H. If optimum s* eligible groups suffice, at residual rank deficiency q their s* groups together fill q; submodularity implies some has gain >=q/s*, so greedy deficiency shrinks by factor <=(1−1/s*) while positive. Standard integer rank-cover analysis (or charge each gain by reciprocal current deficiency) gives at most s*(1+ln r_H) groups for r_H>=1. More explicitly each step gain g>=q/s*, charge group cost1 uniformly over g newly covered rank units, each charge<=s*/q; assigning them successive remaining deficiency levels q,q−1,...,q−g+1 gives total cost <=s* sum_{j=1}^{r_H}1/j. Rank zero requires no groups. This is ordinary set/submodular rank cover credited, no general approximation to arbitrary choices of outside-T vectors whose joint span might contain T.

From selected groups take any independent actual coordinate basis J spanning T, or reattach all eligible actual incidences of chosen classes. In either case the number of DISTINCT extra Boolean endpoints at most number selected classes, potentially far below raw edge count or rank. Compute actual closure again and actual residual owner payment. Thus acquisition can exploit degree/multiplicity structure without assuming generic rank or approximation of minimum overall paid width.

No generic small rank, no arbitrary class/factor acquisition, no solver lower, no new physical stock. This is a measured legal near-to-exact continuum coalescing previous independently verified face, incidence ownership and legal discrepancy identities.
