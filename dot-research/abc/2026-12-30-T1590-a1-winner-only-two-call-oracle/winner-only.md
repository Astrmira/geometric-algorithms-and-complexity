# A1. Winner-only separated planar oracle: two exact calls up to kappa=41/25

## Statement

For the hidden-query relative-distance oracle in chapter 15, with exact geometry, an h-separated planar stock covering the query region to h, and no additive error, a hard cap of two exact calls suffices whenever
```
kappa=((1+epsilon)/(1-epsilon))^2 <=41/25,
that is 0<epsilon<=(sqrt(41)-5)/(sqrt(41)+5) = 0.12304735...
```
This improves the earlier threshold epsilon<=7-4sqrt(3) by solving only the required nearest-label problem, rather than attempting to recover the hidden query uniquely. It does not close the gap to the independent three-call lower for epsilon>1/3. As before, read all sites once relatively; the theorem concerns the exact-call hard cap, not the total noisy calls. The existing equilateral one-call lower proves worst-case exactness of cap two in this regime.

## Algorithm and basic notation

Retain all sites with relative lower bound at most the minimum relative upper bound. All true nearest sites survive. Every survivor is at true distance <=rho^2 r_* (rho=(1+epsilon)/(1-epsilon), r_* the actual nearest distance). Handle r_*=0 by its zero report, and at most two survivors by reading both exactly. For more survivors choose a closest pair a,b and read their distances exactly.

These two distances determine the true q up to a mirror reflection across the line ab. Check compatibility of the two candidates with every available relative report. If only one is compatible, it is q and all survivor distances can be computed. If both are compatible, we will prove every true nearest site is one of a,b; then choose the nearer endpoint, using the prescribed tie rule. The alternative reflection need not itself lie in the query region. The actual query's coverage is enough. If both exact-distance candidates coincide, there is no ambiguity.

In the analysis normalize D=||a-b|| to one, so a=(0,0), b=(1,0), and ||q-nearest||=r<=h/D<=1. Swap a,b if needed so q=(x,y) has x<=1/2, i.e. a is no farther from q than b. Set the upper constant K=41/25 (not necessarily the actual kappa). For contradiction suppose some actual nearest site c=(u,z) is not a,b and the reflected q'=(x,-y) remains compatible with the same relative report at c. Its distance ratio to q,q' is at most rho, so their squared-distance difference satisfies
```
4|yz| <= (rho^2-1) r^2 <= K-1.
```
This holds also when q' is the closer one (the bound by the larger of the possible relative difference with q as reference still follows). Write p=(K-1)/4=4/25. Since c is nearest, both distances to a,b are >=r. The closest-pair choice moreover gives u^2+z^2>=1 and (u-1)^2+z^2>=1, hence u^2+z^2>=2u. Comparing the squared q distances to c and a yields
```
2(ux+zy)>=u^2+z^2>=1,
ux>=1/2-p=(3-K)/4=:c0=17/50.
```

If x>=0, the positive last bound implies u>0 and x>0, and x<=1/2 gives u>=2c0. The second endpoint separation gives ux+zy>=u, hence zy>=u(1-x)>=u/2>=c0>p, contradiction. It remains only x<0.

Put X=-x>0. Let R=||q-a||, B=||q-b||. The filter gives B<=K r, with r<=min(R,1). Subtracting their squared distances:
```
1+2X=B^2-R^2 <= (K^2-1) r^2 <= K^2-1,
and 1+2X <= (K^2-1)R^2.
```
Thus 0<X<=W=K^2/2-1=431/1250, and
```
y^2 >= Y(X):=(1+2X)/(K^2-1)-X^2.
```
For all X in [0,W], Y is strictly increasing (W<1/(K^2-1)) and Y(0)>p. The distance from c to q has squared vertical term at least
```
|y-z|^2 >= (|y|-|z|)^2 >= (sqrt(Y)-p/sqrt(Y))^2=(Y-p)^2/Y,
```
because |z|<=p/|y| and |y|^2>=Y>p. Its squared horizontal term is therefore at most H(X)=1-(Y(X)-p)^2/Y(X), using r<=1. If H is negative this is already impossible. Otherwise u is negative by ux>0, and |u|<=X+sqrt(H(X)), whence
```
ux <= X (X+sqrt(H(X))).
```
H is decreasing where Y>p, by expanding H=1-Y+2p-p^2/Y. We give an exact finite rational enclosure certifying the last product is <c0 on all of [0,W].

## 256-cell exact rational certificate

For j=0,...,255 let l=jW/256, b=(j+1)W/256. The following are all exact rational inequalities in j and the displayed constants:
```
c0/b-b > 0,
H(l) < (c0/b-b)^2.
```
The companion replay verifies all 256 strictly using BigInt rationals (the exact positive differences are serialized in the certificate data). By H monotonicity, if H(X)>=0 and X is in [l,b], then
```
X(X+sqrt(H(X))) <= b(b+sqrt(H(l))) < c0.
```
When H(l)<0 that whole interval is impossible instead. This covers every X, including the boundaries and W; it is a complete deterministic interval certificate, not a floating optimization or point sampling. It contradicts ux>=c0 and completes the proof. All uses of K are upper-bound inequalities, so it applies to all smaller positive epsilon and includes the K=41/25 endpoint.

In particular whenever both reflections are compatible, there cannot be even a tied true nearest site outside the closest pair; all nearest labels are realized among its two endpoints and their exact distances select the fixed preferred label. This is why unique recovery of q is unnecessary.

## Exact controls

The replay has the 256 complete rational interval inequalities and 465 rational survivor-stock controls at q=0; every stock has nearest-normalized pair separation >=1 and survivor distances in [1,K]. It independently selects the actual closest pair, reflects q in its line via rational projection and checks every site's squared distance ratio. It finds 61 compatible reflected queries; in all 61 every actual nearest site lies in the chosen pair. Among the full stock bank, 183 have a true nearest label outside that pair, but none permits a compatible reflection. There are 949 third-site controls. The 63 symmetric stress stocks and named integer bank (1000,0),(918,-997),(918,997) explicitly have a compatible, distinct mirror query for the larger-K regime, showing the difference from the unique-query method. A further named integer stock (1000000,0),(-140521,-1633968),(499999,-866026) has a nearest site outside the pair and squared mirror-distance ratio slightly above K; it is a deliberately close rejection, not an impossibility threshold for the full oracle problem. The controls are exact comparisons, while the proof and finite interval enclosure establish the universal statement.

Files: A1-plane-relative-oracle-winner-only-upper-replay.js. Its complete output is archived as the scalar parameter metadata file, two 128-cell certificate array files, and five consecutive case arrays (the first four have 100 cases and the last 65). Under the same prefix use `-data-meta.json`, `-certificate-1.json`, `-certificate-2.json`, `-cases-1.json` through `-cases-5.json`. Join the respective arrays under the metadata object's "certificate" and "cases" properties and compare parsed Node output.
