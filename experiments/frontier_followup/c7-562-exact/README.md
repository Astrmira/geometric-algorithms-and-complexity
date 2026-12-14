# C7: 562 simultaneous strict prescribed triples

A paired transverse motion adds (28,55,82), (10,55,82) and (19,55,82)
without losing any of the 559. Relative to that layout move site 55 by
(0.0306,−0.125,−0.0018) and site 82 by (0,0.000000040,0).
The second, microscopic move puts 82 on the other side of 109 in
the transverse order, allowing witnesses just below y=2.5 instead
of below 2. Meanwhile the first move contributes an approximately
quadratic power advantage as x varies along the skew carrier:
for centers with 2z≈x²−y²+1, the x-dependent part is
0.0612x−0.0018x², maximized at 17. This targets the three requests
locally without stealing the adjacent groups. Only the search uses
this approximation; the complete integer inequalities are checked.

The 559 baseline is itself compiled into the replay as follows.
Take the 550 sites (sites.json, integer triples over D), plus (8,12,2)/100 on 30 and
(1438,651,71)/10000 on 33 as in the 554 layout. Then ADD these increments
in units of 10^-9:

    3   820502433   3877922    310201
    30 -172361351   3146538  -1006811
    57 -269522009   3244007   1013638
    6   633429488   8422019    596891
    33 -191042376   6190624  -1561096
    60 -251339231   3366306    238885
    10 -529393389  44356635   2063865
    37 -166578968  25203175   1376736
    64   50388766  18655765   1043724

Each group of three moves preserves its 012 trace: (3,30,57), (6,33,60),
(10,37,64), respectively. All 550 labels are kept.
The baseline nine beyond 550 are (30,57,k) for k in {84,112,113}, (33,60,k)
for k in {87,115,116}, (37,64,k) for k in {91,117,119}.
This is a simultaneous lower bound, not an optimality claim.

Search idea: jointly linearize squared-distance gaps in moving sites and relevant
ball centers, optimizing minimum slack of moving comparisons in a trust region.
Re-fit centers independently in rational arithmetic after rounding. No floating
point search assumption is needed. In POS.jsonl each [T,[x,y,z,n]] has center
(x,y,z)/n in units of 1/(10^9 D); use the midpoint of maximum inner and minimum
outer squared distances for the squared radius. Direct replay and regeneration:

    python3 -B verify.py ../c7-550-full-both/FAST.jsonl
    node check.cjs sites.json ../c7-550-full-both/FAST.jsonl | diff - POS.jsonl

The old file supplies labels only. The Python verifier independently computes
all 75,870 squared-distance signs and the roster identity.
