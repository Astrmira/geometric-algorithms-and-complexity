# C7: one 135-point layout realizes 180 actual endpoint traces

The [one-opposite-port cap](../c7-one-port-routing-cap/README.md) is
141. Change the placement of an outer-layer point when its **own**
endpoint port is free: put it near the own line and use the small
coefficient of the opposite projected center to select a full interval.
Then the same outer-layer point can serve all four designated endpoint
pairs instead of just one.

The replay uses side masks 14, 21, 224, the same half-integer routing
for the 27 middle-layer points, and e=2^-60. For a layer-1 point with
a clean own left port x0, the four compatible right endpoints lie
in the same a-row, at integer positions y. Let y0 be the midpoint
of their extrema and r one fifth beyond the half-span. Place the
outer point at (x0+d,e y0,e). Choose d as a rational square-root
round down of
`e(1+x0²+y0²) - e²(1+y0²) - e r²`.
For its witness with selected right endpoint y and projected
center (X,Y)=(x0,y), the squared-distance gain over the tied endpoint
distance is e(r²-(y-y0)²), up to the square-root rounding error.
All four targets are strictly inside this interval. The layer-3
rule is the reflected version, with the same c-column on the left.
For an unclean own port, use just one compatible clean opposite
port as before. An absent witness parks that vertex far away.

All the endpoints, middle sites, and outer sites occupy the same
rational coordinate frame. The two old projection moves are 2/5
towards/away from the relevant half-integer midpoint. For each
witness the affine center height ties the selected endpoint pair,
and squared radius exceeds their common squared distance by e/100.
The exact integral-scale replay verifies that every claimed pair of
query words has exactly the three designated labels and every one
of the 135 sites has the correct strict sign, including all new/old
cross-interference. There are 24 layer-1, 108 layer-2 and 48 layer-3
traces, 24,300 strict signs, and minimum slack exactly e/100.

Combinatorially, the mixed interval/single-opposite-port rule gives
at most 72 extra witnesses across the same 174 legal masks per
slice: for each label count four if its own port is free, otherwise
one if any compatible opposite port is free. This finite score is
an upper bound on this rule only. It does not settle the remaining
144 endpoint triples or the 621-trace general realization question.

Replay: `node verify.cjs` (only integer BigInt arithmetic).
