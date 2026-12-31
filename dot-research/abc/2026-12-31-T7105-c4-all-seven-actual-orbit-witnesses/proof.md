# All seven eight-point C4 orientation order-type orbits are physically realizable

The prior exact atlas (A0192, A0697, and the independently regenerated T6595 atlas) gives seven conservative orientation order-type orbits for any actual strict complete eight-site pair cover by two coaxial ellipse shapes. A0927 supplied actual strict rational stocks for classes 2,3,4 (source commit 483c7de22a29028bc8c8ef524e428e8562fc31a35e21127013229640ed3ae3a2). The new actual stocks realize classes 0,1,5,6 as well, using the same seven canonical representatives, so all seven orientation orbits occur in ordinary strict physical geometry, with finite but potentially large metric contrast. This is not a global numerical upper improvement, not minimization in any class, and not a claim that every conservative x-sort signature necessarily arises as that precise projection order on the exhibited stock.

The exact rational stock P and two SPD coefficient ratios rho_low,rho_high are given for every class. An ellipse of metric diag(1,rho) is an ordinary ellipse with the same fixed coordinate axes. The contrast in shape axis ratios, in the book's directed coaxial convention, is sqrt(rho_high/rho_low). The new class-specific witness upper bounds are 3703,2467,485,578 for classes 0,1,5,6; retain existing class2,3,4 witnesses for comparison. The even tighter separately archived local class4 witness is untouched. No claim that the new classwise bounds are optimal.

## Independent actual ellipse validation

For any chord with endpoints a,b, let d=b−a, n=(-rho*d_y,d_x), and m=(a+b)/2. The exact equal-power centers of a,b are c=m+t n. For every outsider p, pair exclusion is equivalent to

2 (p-a)^T Q n * t < (p-a)^T Q(p-b).

Every triple is noncollinear, so each coefficient is nonzero. The rational lower/upper t bounds are exact. If the interval is nonempty, choose a rational center t in its interior, equal positive pair power R, and expand squared radius by half the smallest positive outsider slack. This is an actual open ellipse containing precisely the designated pair. The checker computes this independently for all 28 edges at both metric values and verifies the union covers all 28. It also checks 172 actual segment crossings by rational intersection parameters and crossing-energy thresholds, 392 strict orientation determinants, 1500 outsider powers and strict radius expansions.

Separately, the checker regenerates each stock's 56 orientation signs, and verifies an explicit label permutation to the associated independently enumerated canonical class code (no mirror needed in any of these seven controls). This confirms actual orbit realization rather than just agreement with a heuristic class index. Since orbit completeness/distinctness was independently established in the atlas, there are exactly seven realized orientation orbits. The numerical alternating LP only proposes integer/rational stocks; it is not part of proof. The first pilot had asymmetrical feasibility depending on the starting axis, so reverse starting axis was used for classes 0 and 5. Neither failed direction nor numerical infeasibility is a mathematical exclusion.

Reproduction: python3 replay.py (standard library only; embeds the exact same rational stock JSON). All seven controls exit0.
