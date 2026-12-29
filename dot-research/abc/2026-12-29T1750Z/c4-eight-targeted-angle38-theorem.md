# K8 exclusion through ratio 19/5 by two target classes and constant Farkas rows

**Result.** The eight-site critical two-ratio quotient now satisfies g*_8≥19/5=3.8. No full K8 exact-pair union is possible at any g≤19/5. This proof is independent of the near-threshold seven-site class-21 exclusion; it selects only two source orientation classes, using the complete necessary eight-point deletion atlas.

## 1. Targeted deck cover

The exact `c4-eight-combinatorial-atlas-theorem.md` and replay give seven necessary eight-point orientation classes. Six include seven-deletion source class 4/18, and the remaining first includes 3/17. Thus excluding seven-site full exact-pair K7 in these two source oriented classes 3 and 4, and their reflected partners, excludes all possible K8 without having to exclude any other seven class. Reflections preserve axis ratio and exact-pair geometry. Any K8 would preserve its full exact-pair witnesses on every seven-subset, so the deletion argument applies.

## 2. Exact direction model at larger G, only original linear rows

The pinned source revision `80dc46c57f45624e42d1a6f0185a42f80b76d8f61edd7e2cd0a96cb76f49648e` has original `experiments/geometry_20261224/verify_seven.py`, source section `paper/geometric-transversals/chapters/05-seven-lower.tex` (linear comparisons and the half-angle bounds). Its original `charts` row generation is used unchanged except for the displacement constants and the permitted G. No nonlinear branch, midpoint-phase improvement, angle-wave row or subsequent residual physical argument is used. In particular the later small-G sinc correction in the source is not required here.

For any actual g≤G=19/5, choose rational R=9747/5000>sqrt(G) and lower sqrt(R) by rlow=floor(10^6 sqrt(R))/10^6. Set q=(R+1/R)/2. The source derives for diagonal maps in geometric mean coordinates, before aligning verticals, tangent bounds on single displacement and sum displacement as (R−1)/(2sqrt R) and (q−1)/2. These formulas hold for all R>1 by the same elementary tangent calculation; they do not assume R near one. The replay rounds the angles toward upper bounds:
```
h = ceil(10^6 arct_upper((R−1)/(2 rlow))/pi_lower)/10^6
hpair = ceil(10^6 arct_upper((q−1)/2)/pi_lower)/10^6
```
where arct_upper(x)=sum_{k=0}^8 (−1)^k x^(2k+1)/(2k+1) for 0≤x<1, and pi_lower is the certified alternating Machin bound. Inputs are strictly between zero and one and rlow²≤R, R²>G. This gives exactly h=104321/1000000 and hpair=36633/1000000. These are valid rational outward bounds replacing the source's h57/1000 and hpair1/100 for its own smaller G.

The remaining source linear rows hold verbatim: triangle angular order with positive margin, inscribed angle winner comparisons, derivative ratio bounds [1/R,R], four Lipschitz displacement differences from the source, and all tangents of the concave map u≤(2/π)atan(G tan(π v/2)), obtained from the original exact `tangent_rows(G)` generator. The chosen eleven tangent slopes 1/2 through 2 all lie strictly between 1/G and G at G=19/5, so the source rational formulas and alternating truncations are valid. The two possible endpoint metrics, the common mean, all aligned-direction variables and the shifts, margin and constant are the same 67 nonnegative variables as in the original source. Every physical configuration under the target G must satisfy every row with sense ≤0. The exhaustive source projection transition table has two cases for class 3 and two for class 4; each case has one crossing coloring up to global exchange (mask [0]). No splitting is needed.

## 3. Exact contradiction via positive constant coordinate

The four cases have exact positive integer row-combination certificates in `c4-eight-targeted-angle38-certificates.json`. Unlike the old margin-target Farkas leaves, these combinations have **strictly positive coefficient of coordinate 66**, which is identically one, and every coordinate coefficient nonnegative. Hence even setting all margin variables to zero cannot make the combined row ≤0. This is a stronger type of direct contradiction for these cases, and uses no unverified numerical LP feasibility.

The exact data:
```
class 4 / first :  6,378 rows, 38 positive weights
class 4 / second:  6,381 rows, 36 positive weights
class 3 / first :  6,706 rows, 41 positive weights
class 3 / second:  6,709 rows, 41 positive weights
total 156 positive integer weights, all four positive constant targets.
```
The combinations were obtained with exploratory dual LP and reconstructed by exact rational elimination; however the shipped replay uses neither solver nor reconstruction. It verifies SHA-256 of the pinned source verifier and its source replay atlas/plan, changes only the G and two displacement constants in the original exact row generator, regenerates the whole seven projection atlas and all four required cases, then exactly sums the positive integer weights and verifies the stored target vector and its positive coefficient 66. It also verifies no projected case or coloring is missing. The direct checker has been run to exit zero independently of the generator.

Reproduce:
```
python3 c4-eight-targeted-angle-replay.py PINNED_REPO c4-eight-targeted-angle38-certificates.json
```
with the pinned source repository base and the exact eight-combinatorial-atlas replay. See the recorded `c4-eight-targeted-angle38-replay.txt`.

The two-class cover now proves the global no-K8 bound at G=19/5. Together with actual K8 witness at g=40 this gives 19/5≤g*_8<40. The finite H profile in the earlier deletion theorem consequently extends to 8≤N≤14 for g°<g≤19/5. The existing seven-site exact critical value is unchanged. No claim at g>19/5 is based solely on this certificate.
