# C7: 294 endpoint traces on the same 135 sites

The [previous construction](../c7-180-multiport/README.md) obtained
180 endpoint traces by assigning an outer point to its own line when
that endpoint port had no adjacent midpoint. This restriction can be
bypassed for the two extreme coordinate groups. Keep the same half-grid
layer-2 geometry, with each triple group of three blocks at integer
positions (20g+2,…,20g+10) along each line. The gaps between groups
are deliberate. Use the layer-2 routing masks (170,170,341).

Let the left and right skew lines be `(x,0,0)` and `(0,y,1)`. The
endpoint-equidistance center with projections (X,Y) has height
(Z=(1+2xX-x^2-2yY+y^2)/2). For a layer-1 point whose own left endpoint
is (x), put the point at `(x,eu,e)` (no displacement along the
left line). The gain in its squared distance relative to the tied
distance is

```text
e * (1 + x^2 + 2x(X-x) + 2uY - y^2 - 2y(Y-y)) - e^2 * (1+u^2).
```

For a witness using integer projections, choose
(u=(t^2-1-x^2)/(2t)). The leading gain is
(e(t-y)(y+(1+x^2)/t)). Therefore with (e>0,t=16) this is a low-end
selector, and (e<0,t=36) produces a high-end selector. The same
signed-height move about the right line is used for layer 3. The scale
is (|e|=2^{-60}); steps along the coordinate on the point's own
line no longer move the outer point by order (sqrt(|e|)), so
nearby layer-2 projected shifts need not be disabled. Exact tests
also cover the prior witnesses whose projections move by 2/5.

For a central label, use the previous own-interval construction when
its own port is free (four targets); otherwise use one opposite free
port when available. The original labels for each actual target
are independently reconstructed from the two query words. The 135
distinct site coordinates are rational and all squared-distance sign
computations are BigInt at one integral scale. Same witnesses for all
three layers are checked against **all** sites: 92 layer-1, 108 layer-2,
94 layer-3, for 39,690 strict tests, with minimum (2^{-60}/100).
The companion enumerator checks 893,200 legal unordered combinations
of the three masks; 186 extra is maximal **for this finite selection
rule**, not an upper bound on any different layout or general C7.

This leaves 30 of the 324 designated endpoint traces not realized in
this layout. The separate all-621-trace realization question remains
open. The counts concern exactly the selected witnesses, not an upper
bound on other triples which this arrangement might realize.

Replay: `node verify.cjs && node optimize.cjs`.
