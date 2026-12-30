# Free 3D low-overlap balls: raw near-line concentration independent of precision or local bank assumptions

This is a direct new use of the min-side dyadic scale-code lemma. In contrast to the previous centered/virtual disk extension, **there is no local bank, disk, radial margin, curvature or center grouping assumption at all**.

**Theorem.** For every epsilon0>0 and fixed c>0 choose small constants zeta,mu>0 and exponent delta'>0. Set omega=N^{-delta'}. Consider arbitrary true ball traces in free R^3, each of exactly k>=k0 labels and pairwise overlap <=zeta k. Suppose each has a chosen subset G_I of >=ck hits, diameter D_I>0, for which
\[
  \Pr_{p,q,r\sim{\rm Uniform}(G_I)}
       ({\rm area}(p,q,r)<\omega^3 D_I^2)\le\mu .        \tag{1}
\]
Sample draws are independent, with replacement, and repetitions give area zero. Then M=O(N^{1+epsilon0}), with no numerical coordinate/ball bound. The same theorem applies to any range family whose pair-exclusive sets are strictly affine separable in R^3 and has a fixed VC bound, not necessarily balls. Ball traces meet both conditions. After point-pair-codegree-one thinning, G_I may instead have just a sufficiently large fixed constant number of hits (the absolute overlap one is then small enough relative to this fixed number). The main use is the critical k=Theta(ln N).

## 1. Cheap diameter normalization from a raw triple condition

For any p,q,r in the chosen subset G, area(p,q,r)<=||p-q||D/2. Thus (1) implies
\[
 \Pr_{p,q}(\|p-q\|<2\omega^3D)\le\mu.
\]
Use the oriented dyadic first-separated pair cover of the entire original stock from \`c2_dyadic_min_side_scale_codes\`. Its smaller-side total weight is O(N ln N), all cross distances in a pair are bounded above and below by fixed constants times its recorded dyadic scale, and every label pair belongs to exactly one biclique. Define a far pair at this stage by distance >=omega^3 D; orientation goes from the smaller cardinality side. A chosen label p is chargeable if it is at the smaller-side endpoint of some such far pair to another mark. The nonchargeable labels have no far pair among themselves. Their mass fraction is therefore <=sqrt(mu), by the above close-pair bound. Retain at least half of G as G' of chargeable marks. The bad triple probability on G' rises by at most factor eight.

For each original query choose dyadic D0 with D0<=D<2D0 and a common grid origin x0 with all its G marks in bounded normalized box after u=(p-x0)/D0. Within each retained p, a witnessing far pair to a mark q determines its possible D0 exponents up to O(1+ln(1/omega)) options, because the actual pair distance is between omega^3 D and D. At each such exponent only a constant number of possible origin corners are within O(D0) of p. The sum over all p of their usable small-side pair memberships is O(N ln N). Thus for the query groups J by (D0,x0) and their chargeable marked stock P_J,
\[
                      \sum_J |P_J|=O(N\ln^2 N).       \tag{2}
\]
This bit-free diameter normalization requires neither a nearest-bank radius estimate, common sphere scale nor any absolute precision.

## 2. Project the original coordinates, no curvature transform

In one group use its actual normalized physical coordinates u. By (1) and the restriction to >=half of G, every random triple except probability <=8mu has area >=omega^3 in these coordinates. The stock positions are in a fixed bounded box. We do not require that they lie near any common sphere or that their actual signed ball-power margins be shallow.

Choose a finite list of projection directions independent of stock and N, such that for every unit normal m of a triangle, the empirical fraction of directions v with |m dot v|<=mu is at most 2mu. A constant-error VC sample of normal belts on the sphere gives such a list (used in our earlier projection packets). Averaging over directions and random triples, for at least one selected direction the fraction of projected triangles of area <=mu omega^3 is <=10mu. Take h a small fixed positive multiple of mu omega^3. Any strip of radius h containing three projected marks in the bounded box gives projected triangle area at most mu omega^3. Thus choosing 10mu<(\eta/4)^3 for a small fixed eta ensures that every radius-h strip contains less than eta/4 of the retained marks for this projected query.

The chosen direction is one of the same fixed finite list. On each trace sample K=K(eta) marks from G' by constant-error VC approximation to all true ball traces and projected strips. The relative overlap with other traces is <=2zeta/c (choose zeta sufficiently small); in an overlap-one class a sufficiently large constant |G| similarly makes this relative overlap tiny. Therefore the sample meets the needed <=eta K mark overlap and line-strip dispersion. Quantize the bounded projected points at mesh h/100 to common ordered color bins; there are O(h^{-2K})=O(omega^{-6K}) possible choices. Affine exclusive separation holds for actual original ball traces after every invertible affine coordinate transform (including completing the selected projection with its orthogonal height).

Apply the earlier bit-free rank-balanced projected-order lemma inside each common group+projection+color code. With a=1/[1-h_2(20eta)] choose eta small enough that a<=1+epsilon0/4. That lemma bounds each group count by O(|P_J|^a). By (2),
\[
 M\le O(\omega^{-6K})\sum_J O(|P_J|^a)
     \le O(N^{a+6K\delta'}(1+\ln N)^{2a}) .
\]
Choose delta' sufficiently small that 6K delta'<=epsilon0/4. This proves the claim. The small constants can be chosen in order eta, then mu and K, then delta', overlap allowance and k0. No observation of the ball's center, radius, curvature, depth, or local excluded neighbors entered either grouping or projection dispersion.

For point-pair codegree <=lambda, color into O((1+lambda)k^2) overlap-one classes. At critical k=Theta(ln N), lambda=N^{o(1)}, this gives the same N^{1+epsilon0+o(1)} bound, adjusting epsilon0. The constant-size G version uses actual original traces and marks from a sufficiently large fixed-size subset, no reconstructed query.

## 3. A genuine Euclidean concentration alternative

Fix c and the constants above; consider any hypothetical family with M>=N^{1+Delta} and pair codegree N^{o(1)} at critical k. Choose epsilon0<Delta. The theorem bounds the number of columns possessing **any** eligible subset G of size >=ck with (1): for each such column choose one witnessing subset and apply the same proof. Thus outside N^{1+epsilon0+o(1)} columns, **every** such chosen G fails (1), not merely the choices of one fixed global selection. The conclusion also applies to the sufficiently large constant-size subsets after overlap-one coloring.

For each such failing G, either
\[
 \Pr_{p,q}(\|p-q\|<\omega D)\ge\mu/2,
\]
in which case some ball of radius omega D centered at one of its marks contains at least a mu/2 fraction of G, or that pair probability is <mu/2. In the latter case the bad-area event (area <omega^3 D²) with first edge length >=omega D has probability >mu/2. By averaging over the first two vector marks, some actual far pair p,q has at least a mu/2 fraction of all third marks at distance <2 omega² D from the **actual affine line through p,q**, since area is half the edge length times perpendicular distance. Thus there is a true Euclidean line tube of radius 2 omega² D containing that fraction of G. This is a geometric-scale localization, not a chosen simplicial-cell zone. The scale D is the subset's own diameter, and the tube or small ball varies with the query and subset.

This does not exclude repeatedly shrinking clusters, very thin line-tube subconfigurations, or lacunary chains with no large dispersed subset. It gives a geometric target to combine with the centered/virtual disk curvature-rescaled count: in the admissible disk case that affine rescaling converts ordinary pair dispersion to raw triple dispersion even if the physical shape is extremely thin. Without such local geometric information, the thin-line alternative remains genuine.

## 4. Exact controls

The companion exact rational replay uses three actual balls whose chosen sets are tiny scaled planar parabolas at scales 2^-60,2^-180,2^-300, with every chosen mark deliberately having a still tinier **other hit** near it (so the uncharged-nearest-bank premise from the prior theorems fails). It checks 220 triangle areas per bank, the invariant minimum area squared divided by D^4, and all strict ball memberships. All distinct chosen triples are good at the tested scaled area threshold. No actual shell approximation or local disks are used.

A second true ball contains a thin-line stock with transverse amplitudes 2^-200. Exact triangle-area and cross-product distance tests verify the real line-tube alternative. A third contains lacunary points at exponentially varying radial distances; 15 of 16 hits lie in the certified small ball about the first. These negative controls show why raw dispersion is an actual extra condition and why simply deleting the old bit assumption does not close C2. There are 111 exact ball-power comparisons, 1,800 triangle-area checks and 72 distance checks. The essential min-side dyadic pair and projection-order ingredients independently have their stronger physical controls in the preceding packets.
