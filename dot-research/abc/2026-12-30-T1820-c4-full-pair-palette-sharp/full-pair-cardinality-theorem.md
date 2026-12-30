# Exact n−3 metric palette cardinality for the full complete pair family on lacunary planar radial stocks

This strengthens the preceding nonanchor-pair theorem to **all** pairs, including pairs with the anchor. For a generic finite angular bank of n nonanchor planar labels and added zero anchor at sufficiently lacunary radii, every palette covering every strict pair trace on the whole stock requires at least n−3 distinct SPD metric shapes. There are explicit rational stocks for every n>=5 attaining exactly n−3, even with all nonanchor directions in a common open hemisphere. In terms of total stock size N=n+1, this is N−4. These same stocks have O(N/r) strong nets for all unrestricted ellipse traces. This is an exact family-specific palette-cardinality phenomenon, not a statement about the varying-stock minimal contrast for two metric shapes.

## Anchor-pair angular transfer

Keep the generic direction stock, uniform exception threshold eta and maximum norm M from the earlier all-ellipsoid radial-comb theorem. Normalize Q so its largest eigenvalue is one. Its possible exceptional nonanchor label e_Q has a small projection onto the maximum eigenvector. For every other label, eta²<=d^TQd<=M².

Suppose an actual strict ellipse trace is exactly {0,p_i}, with i nonexceptional. Its power is

    F(x)=D+B dot x+x^T Q x,       D<0.

If there is no later nonexceptional label, an origin hemisphere containing d_i alone on this nonexceptional suffix is immediate. Otherwise take a later nonexceptional label h>i, which is a strict miss. Subtracting F(p_i)<0 from F(p_h)>0 gives

    rho_i² eta²-rho_h² M² < B dot (rho_h d_h-rho_i d_i).

For sufficiently small lambda=s², rho_h/rho_i<=lambda and lambda² M²<=eta²/2. Thus B is nonzero and

    ||B|| >= rho_i eta²/(4M),       rho_i/||B|| <= C1=4M/eta².

Let g=B/||B||. The strict miss h also gives

    -D < rho_h ||B|| M + rho_h² M².

Dividing the positive hit inequality for i by rho_i||B|| therefore yields

    g dot d_i < -D/(rho_i||B||) <= lambda M + lambda² C1 M².

For every later nonexceptional missed label j, its power divided by rho_j||B|| gives

    g dot d_j > -D/(rho_j||B||) - rho_j d_j^TQ d_j/||B||
              >= -lambda C1 M²,

because -D is strictly positive. Thus on the suffix from i onward with the one exceptional label removed, take signed directions d_i for the sole target hit and -d_j for the misses. Every signed dot product is at most lambda C2 with C2=M+C1 M². The same generic finite signed-mask separation used earlier (weak strictification, then positive minimum support over all nonrepresentable masks) rules out nonrepresentability for sufficiently small lambda. Hence there is a strict origin hemisphere whose trace on this nonexceptional suffix is exactly the singleton i.

This proof covers ellipses **containing** the anchor, the different sign of D being essential. It does not assume the anchor-free forward argument applies directly. The common sufficiently small lambda may be chosen to satisfy both the nonanchor-pair transfer and this anchor-pair transfer.

## Angular maximum with pair and singleton-suffix requirements is exactly three

Given a finite angular order, require every pair to be an ordered hemisphere trace on its minimal interval, and in addition every singleton i to be a hemisphere trace on its suffix [i,n]. The reduced sign/chamber enumeration from the preceding theorem has only 3!*2^3=48 cases for n=4, and none satisfies both requirements. The independent replay explicitly checks all of them. For n=3 there are eight reduced cases, four successful; for example the common-half stock of increasing direction slopes in the index order [1,3,2] satisfies both requirements. The three pair requirements can use lower-ray witnesses, and the singleton suffixes use respectively lower ray, upper ray, and any ray containing the last label. A larger successful sequence would restrict to a four-label subsequence with both properties, impossible. Thus the maximum is exactly three.

Now if m fixed metrics cover all pairs on the actual radial stock, delete the at most m exceptions, one possible label for each metric. For any two remaining nonanchor labels, their actual pair witness misses anchor and gives the earlier ordered-hemisphere pair trace after deletion. For any remaining nonanchor label i, its actual pair witness with anchor uses a metric where i is nonexceptional, and the just-proved anchor-pair transfer gives singleton i on its remaining suffix. Thus the remaining angular stock has both properties and length at most three. Therefore m>=n-3.

## Actual matching full-pair construction using exactly the n−3 early shapes

For n>=5 reserve the last three angular labels with positive first coordinate and slope order [1,3,2], i.e. (1,1),(1,3),(1,2). Their three nonanchor pair witnesses on minimal intervals may be chosen as lower rays g=(-4,1) for adjacent pairs and g=(-5/2,1) for first-last. Their singleton suffix witnesses are respectively

    (-3/2,1), (5/2,-1), (-3,1).

All these finitely many strict normals have nonzero second coordinate. Let k=n-3>=2 early directions. Choose the first two as (delta,1),(delta,-1) with positive rational delta sufficiently small that the two dot products with each chosen witness have opposite strict signs. Both directions have positive first coordinate, as do the remaining early directions; choose all distinct projective lines. Thus every witness has positive dot product with at least one of the first two early exceptions.

Use exactly the k early metrics Q_i with eigenvalue epsilon=s^(4n+4) along early direction d_i and one perpendicular to it. As previously proved:
- Every nonanchor pair involving an early label is covered by its own early shape, taking the earlier index's metric and the singleton-later radial power with the tiny early exception.
- Every pair {0,p_i} for an early i is covered by its own early shape, with center p_i/2 and radius slightly above its two endpoint distances; all other directions are nonparallel, so their perpendicular powers dominate the tiny endpoint radius.
- Every pair among the reserved suffix labels uses one of Q_1,Q_2 whose exception has positive dot product with its chosen lower-ray witness. The ordinary interval reverse-transfer B,D power preserves the strict interval signs, excludes that positive-linear early exception and excludes all other early labels by large quadratic terms.

Finally for a reserved suffix label j and its singleton-suffix witness g, choose one of Q_1,Q_2 with g dot d_i>0 at its early exception. Set

    B=s^(2j-1) g,       D=-s^(4n+4).

The anchor is now a strict hit. At p_h divide by s^(2j-1+2h). The D term has negative magnitude s^(4n+5-2j-2h), at most s^5 for every h<=n. At h=j the linear term is strictly negative and the quadratic term O(s), giving the desired strict hit. Every later label has strictly positive g dot d_h, hence is missed despite the tiny negative constant. Every earlier nonexceptional label has a positive quadratic coefficient independent of epsilon, which dominates the bounded linear term; the earlier exceptional label i has positive linear sign and is also missed. The radius is positive since Q_i is positive definite and D<0. This gives every anchor pair of the suffix with no additional metric.

Choose one sufficiently small rational s for all finite directions and witnesses, also ensuring both lower-bound transfers. The full stock therefore has every pair as a strict exact ellipse trace using exactly k=n−3 metric shapes, and the lower matches. Increasing aspect ratio is allowed; the construction uses tiny positive eigenvalues, not degenerate ellipses.

For the very small n outside this construction, the n−3 formula may require separate exceptions (e.g. N=5 cannot have a single fixed metric cover K5, by planar Delaunay graphs). No such claim is made here.

## Quantitative rational control

For rational directions let delta0 be the positive minimum absolute pair determinant and M a rational upper bound on all norms. Taking eta=delta0/(4M) works for the single exception. Every supporting edge of a nonrepresentable signed hull containing zero in its interior is at distance at least delta0/(2M); this follows by the literal determinant of its two signed edge points divided by their distance. Choose lambda small so lambda² M²<=eta²/2 and lambda times both earlier constants C and C2 is below that separation. The replay makes this choice explicitly for each stock and verifies every actual strict pair power (including all anchor pairs), with actual positive-definite rational metric matrices and positive squared radii. The reduced angular enumeration is independently exhaustive. No empirical inference is used for the lower bound.
