# A single rational R(3,4,3) layout realizes 513 of its 621 three-traces

The [complete endpoint construction](../c7-all-324-endpoint/README.md)
covered 324 traces. Expand each central own-line selector to the
whole middle coordinate group (22 through 30) using center 26 and
halfwidth 4.5 with the same infinitesimal/signed bump. Use mask 78
at each middle digit. This still realizes **all 324 endpoint
traces** and adds 189 nonendpoint traces, on the same 135 rational
sites.

## Use the tied endpoints as guides, then remove one or both

Write ε=2^(-60), and choose the virtual endpoint pair and projected
center coordinates by the rules below. Let Z be the height at which
the two endpoints tie. To exclude a right endpoint, lower Z by ε/40
and set radius squared to the distance to the left endpoint plus
ε/100. The right endpoint has squared distance larger by 2(ε/40),
so is outside. When excluding the left endpoint, raise Z and reference
the right endpoint instead. If the projected coordinate on the omitted
line is its selected midpoint, both adjacent line points tie and are
removed together. These microscopic changes preserve the desired
interior points in the following explicit cases.

- **013 and 134, 54 each:** pick a left and right pair with the same
  first and third digits and different middle digit. Keep both
  projections at their integers. Both chosen outer-interior points
  contain their opposite projection in the same major group by the
  widened selector. Remove R for 013 or L for 134.
- **023 and 124, 30 + 24:** when the middle point is routed left
  (respectively right), use its usual 2/5 toward projection and
  the opposite endpoint's exact integer. The desired outer point
  lives near the opposite integer. Its widened selector safely
  includes even the shifted other projection. Remove R (respectively L).
- **012 and 234, 12 + 15:** when the middle point is routed right
  (respectively left), project exactly at its half-integer on that
  line. The two adjacent endpoints there are tied and both excluded.
  On the opposite line use an integer for the retained endpoint
  and its own nearby outer-interior point.

The independent verifier enumerates all 621 literal three-traces;
each of the 513 declared witnesses is checked against all 135 sites.
There are 69,255 strict squared-distance signs with minimum ε/100.
The 108 unverified target traces are: 54 opposite-routing 023/124,
27 opposite-routing diagonal 012/234 and 27 instances of 123. We
do not claim all those 108 are impossible on these coordinates.
[At least 27](../c7-middle-carrier-obstruction/README.md) are
unavoidable misses when all layer-2 sites lie on the endpoint lines.
The full question remains open; there is no certified unrestricted
impossibility or automatic four-trace extension.

Replay: `node verify.cjs | diff - CHECK.txt`.
