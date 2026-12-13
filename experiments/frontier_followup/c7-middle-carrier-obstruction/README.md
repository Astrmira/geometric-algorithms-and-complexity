# Carrying every middle point on an endpoint line cannot realize the whole C7 table

The [324 endpoint-three-trace construction](../c7-all-324-endpoint/README.md)
leaves open all 621. The following upper bound applies to any layout in
which the entire first layer L sits on one line and the entire last
layer R on another, with no spacing, midpoint, ordering, parallelism,
or radius restriction. If s different layer-2 sites lie on at least one
of these lines, at least s distinct required traces are impossible.
In particular the entire layer-2-on-two-lines family can realize at
most 594 of the 621 required traces, even when both other interior
layers have arbitrary coordinates.

## Proof

If a site p and every site of a finite set T lie on the same line,
a ball containing p and just one of T must use one of the nearest
T sites on the two sides of p in line order. Indeed, the
intersection of a Euclidean ball and the line is an interval. Thus
at most two distinct single-site T partners are possible for this p,
no matter where the ball center lies. All 135 sites are distinct.

For a layer-2 label u=(a,b,c), suppose its site p is on the L line.
The exact endpoint traces with this p require left partners (x,b,c)
for both x≠a (and either right partner (a,b,d) with d≠c). The
literal trace with layers (0,1,2) and all three labels u also
requires the third left partner, (a,b,c). Each trace stipulates
exactly one site from L. To see the nonendpoint trace directly, set
the query words equal at 0,1,2; set their last two positions unequal,
with B4=0 and A4≠0; choose A1=B1=a, A2=B2=b, B3=c, A3≠c.
The labels at the common cuts are all u. At least one of those three
distinct partner requirements is impossible. If p is on the R line,
use d≠c for the endpoint traces and the third partner R(u)
from the analogous literal (2,3,4) trace. Set A0=0≠B0,
A1=a≠B1 and A2=B2=b,A3=B3=c,A4=B4=0.

Each of the obstructed triples has precisely one layer-2 site, so
the losses for different labels cannot duplicate. This proves the
bound. It does not prove impossibility once the middle layer leaves
both lines, and it is consistent with all 324 endpoint traces:
within the verified construction the third requested partner is
the one blocked by an intervening native endpoint on the route line.

Replay checks the required labels/edge counts, not the elementary
interval claim: python -B check.py.
