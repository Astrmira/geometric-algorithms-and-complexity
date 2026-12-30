# A1. Sharp external-query distortion from uniform site-progress margin

## Metric theorem

In any metric space with a finite distinct database stock P, suppose a graph has the following uniform margin eta in (0,1]: for every ordered different pair s,t in P, some outgoing neighbor u satisfies
```
d(u,t) <= (1-eta) d(s,t).
```
Strict-greedy navigation at an arbitrary external query q may stop at s only if d(s,q)<=d(u,q) for every outgoing neighbor. Let t be a true nearest site. If t=s the ratio is 1; otherwise choose the margin witness u for the ordered pair s,t. Two triangle inequalities give
```
d(s,q) <= d(u,q)
        <= d(u,t)+d(t,q)
        <= (1-eta)d(s,t)+d(t,q)
        <= (1-eta)d(s,q)+(2-eta)d(t,q).
```
Thus d(s,q)<= (2/eta-1)d(t,q). This holds at all starts and all terminal choices, and also if q=t (then it forces s=t). It improves the earlier Euclidean convex-cell bound 2/eta; no Euclidean or convexity hypothesis is required.

For every fixed 0<eta<1 it is sharp already in the Euclidean plane with four distinct sites. Write delta=1-eta and choose
```
s=(1,0), u=(-delta,0), t=(0,0), v=(1,delta/2).
```
Use the undirected cycle s-u-t-v-s. Adjacent target rows have exact progress 1. For the nonadjacent row s->t, u is exactly at distance delta from t while v is farther than s is, so the best normalized progress is eta. For t->s, neighbor v is at distance delta/2 of s, whose original distance is 1. For u->v, neighbor s is at distance delta/2 of v, whose original distance exceeds 1. For v->u, neighbor t is at distance delta from u, whose original distance exceeds 1. Thus every other row has progress strictly greater than eta, and the uniform margin is exactly eta. For q=(eta/2,0), the distances to s,u are both 1-eta/2, v is farther, and t is uniquely nearest at eta/2. Hence s is a legal terminal with ratio exactly 2/eta-1. At eta=1 every target must be a direct neighbor, and the exact factor is 1.

## Fixed-margin sharp supremum even among strictly plane general-position drawings

The collinear curve above is not asserted a plane drawing (t lies on segment su). However for any fixed eta in (0,1), choose eta_0 in (eta,1) approaching eta and form the four-point example for eta_0. All ordered rows then exceed the required eta strictly. All six distinct pair distances are strictly ordered at the base placement: d(s,v)=delta_0/2 < d(t,u)=delta_0 < d(s,t)=1 < d(v,t)=sqrt(1+delta_0^2/4) < d(s,u)=1+delta_0 < d(u,v). Thus small perturbations retain all unique pair distances and the required margin eta, by continuity.

Now move t upwards to (0,h), h>0 sufficiently small. It is strictly inside triangle u,s,v (the upper u-v side at x=0 has positive height). This rules out all triple collinearities; the cycle edges s-u and v-s lie on that triangle's boundary, while u-t and t-v only touch the boundary at their indicated endpoints and each other at t. Hence this is a proper plane undirected graph, with exactly one interior site. Move query rightwards to q=(eta_0/2+z,0) for a sufficiently small z>0. It is then strictly closer to s than to u and v, and t remains uniquely nearest, so no query tie is used. First letting h,z go to zero, then eta_0 decrease to eta, gives ratios approaching 2/eta-1. Combined with the universal upper bound, the supremum for each prescribed margin eta is exactly that value even with these plane, all-distinct-distance, no-three-collinear and strict-terminal-neighbor conditions. This is a supremum statement, not claiming an exact general-position maximizing drawing.

## Exact finite controls

The replay uses BigInt rationals, with every distance-margin comparison squared after checking eta in (0,1). It checks the exact four-point cycle for ten rational margins, including near 0 and 1 with denominator 2^128: all rows meet the margin, one attains it, and the observed squared ratio exactly equals (2/eta-1)^2. It also tests 20 nondegenerate perturbations at four fixed margins 1/10,1/3,1/2,9/10 and h exponents 8,16,32,64,128. For prescribed eta and exponent k it sets g=(1-eta)/2^k, eta_0=eta+g, raises t by g^2 delta_0 v_y/2 and shifts q right by this same amount. Every one meets the required margin, is a plane drawing with no three collinear and all pair distances distinct, has strict terminal inequalities and true nearest t, and has ratio below the exact bound. Across all 30 cases: 360 strict row margin comparisons, 80 orientations, 300 pair-distance distinctness checks and 40 nonincident crossing checks. The replay controls are exact, the theorem itself is analytical.

Files: A1-sharp-metric-margin-external-ratio-replay.js, A1-sharp-metric-margin-external-ratio-data.json.
