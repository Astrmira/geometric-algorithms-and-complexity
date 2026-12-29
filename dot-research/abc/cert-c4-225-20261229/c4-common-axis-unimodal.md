# Common-axis sign-halfcycle unimodality branch for the seven-site angle proof

This exact geometric condition complements the earlier phase ratio and common-axis constraints. It introduces no extra axis variable and does not require numerical trigonometric evaluation in the checker. It is motivated by specific unresolved 2.225 angle-relaxation leaves, not claimed yet as a complete higher global bound.

Use the existing three normalized direction charts x_i, y_i, z_i (coordinates i,21+i,42+i in the checker), with endpoint alignment constants s=x_63 and t=x_64. Restore the actual mean-to-endpoint angular displacements

    u_i=y_i−x_i+1−s,   v_i=z_i−x_i+1−t,
    D_i=u_i−v_i=y_i−z_i+t−s.

As in the previously proved common-axis displacement identity, for a *single shared pair of metrics* and one principal direction phi, there is a common k=(sqrt(g)−1/sqrt(g))/2>0 such that

    D_i = ± atan(k sin(2 pi(x_i−phi/pi)))/pi,

where the overall plus/minus sign depends only on which normalized endpoint is first, never on the individual chord. The restored angle factors are continuous, so no direction-dependent multiple of pi is allowed. Fixed normalization at g=1 would simply make every D zero.

## 1. Concavity on each sign halfcycle

For any sigma∈{1,−1}, the strictly positive portions of F(x)=sigma D(x) are disjoint open halfcycles of normalized width 1/2, separated by closed nonpositive halfcycles of width 1/2. On any one such positive halfcycle F is a translated/rescaled copy of f(theta)=atan(k sin theta), theta in (0,pi), divided by pi. Its exact second derivative is

    f''(theta) = −k sin(theta)/(1+k² sin²(theta))
                 −2k³ sin(theta) cos²(theta)/(1+k² sin²(theta))² <=0.

Hence if three chord labels a,b,c satisfy

    x_a < x_b < x_c,
    x_c−x_a < 1/2,
    sigma D_a>0, sigma D_c>0,

then the endpoints belong to the same positive halfcycle. Concavity gives

    sigma D_b >= min(sigma D_a,sigma D_c).

This is a useful common-axis condition even when no actual phase value or principal axis has been recovered. It rules out a positive-sign displacement difference that drops far below two surrounding values on an arc shorter than 1/2. It needs no assumptions about the crossing owners or convexity of the chosen chord triple.

## 2. Exact finite seven-way branch

For any three distinct chord identifiers (a,b,c), not assuming their order is predetermined by the direction atlas, and sigma=±1, the real geometric chart must satisfy **at least one** of these seven linear weak inequalities:

    x_b−x_a <= 0;
    x_c−x_b <= 0;
    1/2+x_a−x_c <=0;
    sigma D_a <=0;
    sigma D_c <=0;
    sigma(D_a−D_b)<=0;
    sigma(D_c−D_b)<=0.

The first three branches cover wrong ordering or large angular span, the next two cover nonpositive endpoint sign, and the last two cover the concavity conclusion. Equality endpoints and angular span exactly 1/2 are included in the preceding weak branches. Thus no strictness or boundary geometry has been discarded. The rows are all directly integer-scalable linear forms in the existing 67 checker variables with its constant coordinate 1.

The checker `c4-seven-phase-unimodal-check.py` extends the prior standard-library phase checker with only this new branch type. In a manifest with format `c4-phase-unimodal-atlas-v1`, the branch entry ["unimodal",[a,b,c],sigma,0] yields the seven explicitly reconstructed children with suffixes u0,...,u6. All earlier ratio and phase branch proof checks, source hashes, atlas and positive integer Farkas leaf verification are unchanged. There is no external numerical optimizer in this replay.

## 3. Concrete rejected angle point, not a physical configuration

A reproduced 2.225 discovery search with the previous phase-only chart hit the preset depth 40 at class 29 switch 29-0-0, owner mask (0,0,0), path

    29-0-0(0, 0, 0)/00000ccccccaaaabababaaaaccaaaaaacaaaaacaa.

The approximate LP point had positive common chart margin 5.619e-5. Its chords with labels 1,20,13 have approximate normalized mean directions 0.5422123,0.6992732,0.8775432, while the corresponding D values are +0.0746109,+0.0074392,+0.0937141. The positive twice-endpoint interval is shorter than 1/2, yet its middle D is much smaller than either endpoint. This violates the exact halfcycle concavity instead of merely requiring another tiny phase ratio split. The seven-way branch consequently cuts this relaxation point with macroscopic margins. The other phase-only 2.225 discovery also reached a bounded depth limit at switch 29-0-1, not a physical counterexample. No interior-angle tangent constraint of the earlier absolute-phase concavity model cut this particular point, highlighting the value of this genuinely common-axis relation.

Whether this stronger branch suffices for a complete G=2.225 certificate requires all remaining leaf checks. This note and checker prove the branch itself, not any higher global ratio.
