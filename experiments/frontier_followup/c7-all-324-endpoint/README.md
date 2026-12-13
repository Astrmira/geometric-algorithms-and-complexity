# All 324 C7 endpoint triples on 135 distinct sites in R³

This closes the endpoint-three-trace subproblem of the R(3,4,3)
table. It realizes **every** one of the 324 balls containing just
the stipulated three sites when a pair of query words agrees at
both endpoints and exactly one interior coordinate. All witnesses
use a single rational 135-site placement. It does not claim the
other 297 three-traces, or the full family, are realized.

## Reduce fixed-point interference

Keep two skew endpoint lines at (x,0,0) and (0,y,1), with widely
spaced three-block groups as in the [294 construction](../c7-294-extreme-groups/README.md).
Use mask 70 for each fixed middle digit. For each layer-2 witness,
move the projection on the **routing line** exactly 2/5 towards its
chosen midpoint. On the other line **leave the projection at the
chosen integer**. Every half-integer midpoint there is at least
1/2 away from that projection; its squared distance exceeds the
tied endpoint's by at least 1/4, far larger than the radius slack.
The earlier away move was unnecessary.

All extreme-group outer vertices use the earlier signed-height
selector. For the central group, a layer-1 vertex uses the near-own
point (x+d,e u,e) with e=2^(-60). Let u be the midpoint of the
extreme y coordinates of its four targets, let r exceed their
half-span by 1/5, and choose the magnitude of d by rounding down
the square root of

```text
e * (1 + x^2 + u^2 - r^2) - e^2 * (1 + u^2).
```

At unshifted projections its gain over its own tied endpoint is
then e * (r² − (y−u)²), up to the square-root rounding bound. The
mirrored formula applies to layer 3. Rows/columns of mask 70 ensure
that every central own endpoint has **at most one adjacent routed
midpoint**. If it is present, take d in the opposite direction.
Whenever a layer-2 witness with the same own endpoint shifts that
projection, it shifts towards that midpoint, so the extra gain
term 2d(X−x) is nonpositive. When the other line routes the old
witness, this term is zero by the new no-shift rule. This resolves
the interaction that previously limited the central interval
construction to entirely midpoint-free own ports. Existing layer-2
points and all outer points share the same coordinate frame.

## Exact certificate

The verifier derives the 324 target endpoint pairs independently
by inspecting equality of the three interior letters, and removes
each once after reconstructing all three literal query labels.
Rational coordinates and witness centers are represented on a
common integer scale, with squared radius tied to the two endpoints
plus e/100. It verifies **43,740 strict signed squared distances**
(324 balls × 135 sites), including all cross-layer competitors, and
checks that the minimum slack is exactly e/100. No floating-point
grid or post hoc tolerance appears in the verdict.

Replay: `node verify.cjs | diff - CHECK.txt`.

The 297 other traces need balls that do not contain both designated
outer layers and may require different auxiliary placement. The
complete 621-trace realization and the four-trace family remain open.
