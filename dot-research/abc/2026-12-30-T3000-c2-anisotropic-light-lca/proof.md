# Pointwise dyadic scale codes and arbitrarily anisotropic two-coordinate dispersion for real ball traces

This improves the earlier smaller-side first-separated-pair accounting from an amortized sum to a bound **for each individual label**, and consequently makes independent anisotropic normalizations cheap. The important geometric application is a genuinely thin line-like configuration with arbitrary numerical aspect ratio along specified axes: no lower bound on curvature, local nearest-bank radius, or coordinate scale.

## 1. Pointwise pair-scale coding on a line

Let X be N stock labels assigned arbitrary real scalar coordinates, repetitions allowed. For each shift τ∈{0,1/3,2/3} consider the nested dyadic interval grid
\[
 [2^j(n+(-1)^j\tau),\ 2^j(n+1+(-1)^j\tau))
\]
with consistent assignment at boundaries. Nestedness follows because the fine and coarse shifts differ by an integer multiple of the fine length (3τ is integer). At each fixed scale their boundary residues are spaced one third of the side length. Form each finite occupied-stock tree over sufficiently many scales to include the full finite stock and separate all distinct coordinates. An artificial root joins any separate top cells. Multiple coincident coordinates can be split into terminal singleton leaves with identical coordinates. Compress unary occupied chains; this affects no branching LCA. Every occupied node is weighted by its number of stock labels. Take one largest-weight child to be heavy, others light. Every root-to-label path has at most floor(log₂ N) light edges, since every light child has at most half its parent's weight.

For every pair of labels p,q with positive scalar distance l choose a grid and a common grid interval of length L with 4l<L≤8l containing both coordinates. Such a grid exists by the one-third boundary spacing (the pair's bounding interval has length l<L/3); it can be chosen so neither point is at its interval boundary. In this grid their least common ancestor is an actual occupied branching interval with length L0 satisfying l≤L0≤L≤8l. Its occupied children containing p,q are distinct, and at least one is light. Orient the pair from one such light-child endpoint toward the other endpoint, using a deterministic tie rule if both are light. Associate the oriented endpoint with this grid and this LCA.

For any single label p, the number of different possible associated grid/LCA codes of its outgoing pairs is at most 3 floor(log₂ N), independent of numerical spread, because each such code uses a light edge of p's path in its recorded grid. This remains true if a label has arbitrarily many different partners in the same code. Only the LCA scale, not the partner identity, will be needed below.

Consequently, fix any 0<w<1. For a collection of query mark sets G with scalar diameter D>0, call a mark chargeable if some other mark at scalar distance ≥wD gives an outgoing pair from it. For each chargeable mark that pair has an associated LCA scale between wD and 8D. Write D0=2^j with D0≤D<2D0; the possible exponent j is then in an interval of O(1+ln(1/w)) integers given the recorded LCA exponent. For common origin x0= D0 floor(min X(G)/D0), all normalized marks of G lie in [0,3]. Given chargeable p and D0, this origin is among a constant number of multiples of D0 within distance 3D0 of p. Thus the number of possible usable (D0,x0) codes for **each p** is
\[
                  O((1+\ln N)(1+\ln(1/w))).                  \tag{1}
\]
The same proof in d dimensions uses 3^d grids, occupied branches, and bounded coordinate ratios. This is an alternative to the earlier min-side WSPD proof; unlike that earlier amortized proof, (1) can be multiplied across independent axes.

## 2. Main anisotropic theorem

Choose two fixed linearly independent real affine scalar functionals X,Y on physical R³. Fix epsilon0>0 and c>0. There are fixed small constants zeta,mu>0 and delta>0 with the following property. Put omega=N^-delta. Let M true ball traces (open or closed) have exactly k≥k0 labels, with pairwise overlap at most zeta k. Suppose each query has a chosen subset G of at least ck hits with positive two coordinate ranges D_X,D_Y. Its individually normalized projected marks
\[
         u_p=((X(p)-\min X(G))/D_X,\ (Y(p)-\min Y(G))/D_Y)
\]
satisfy
\[
 \Pr_{p,q,r\sim{\rm Unif}(G)}
       ({\rm area}(u_p,u_q,u_r)<\omega^3)\le\mu.             \tag{2}
\]
Draws are independent with replacement. No assumption is made on D_X/D_Y, on either absolute range, on the third coordinate, on ball centers or radii, or on the stock's numerical precision.

Then M=O(N^{1+epsilon0}). It also holds for any family of traces whose pair-exclusive labels are strictly affine separable, with a fixed VC bound for sampling; actual true balls satisfy both. For overlap one, take any chosen subset of sufficiently large fixed cardinality instead of requiring size ck.

### 2a. Retaining common chargeable marks needs no separate pair-dispersion assumption

Use Section 1 independently on each scalar projection; orient every positive-distance pair once per projection by its selected grid. Set w=omega³/10. In a given G the labels unchargeable on X have no pair among themselves at distance ≥wD_X, because every such pair would have had one outgoing endpoint. Thus their normalized X-span is at most w, and their Y-span at most one. Any triangle among them has area at most w<omega³ (it is contained in that width-w rectangle). If this set has fraction f of G, the bad-area event has probability at least f³. Therefore f≤mu^{1/3}. The same applies to unchargeable Y labels. Retain G' chargeable in both, with |G'|≥(1−2mu^{1/3})|G|≥|G|/2. The bad triple probability on G' is at most 8mu. No assumption of pair dispersion in each coordinate had to be added to (2).

For each query choose the two (D0,origin) codes described above, where each dyadic range is within factor two of that query's actual range. Complete X,Y by any third independent affine coordinate Z. In any common group J by the two normalization codes, all retained marks lie in the same bounded projected box, and each individual normalization is an invertible common affine coordinate change of actual 3D space (we do not constrain the magnitude of Z). The area condition after this dyadic normalization is at least as good as (2) because D_X/D_X0 and D_Y/D_Y0 are each ≥1. By (1) each individual stock label participates in at most O((1+ln N)^4) usable paired groups (for omega=N^-delta). Consequently, for the actual eligible retained stock P_J,
\[
                     \sum_J|P_J|=O(N(1+\ln N)^4).            \tag{3}
\]
A Cartesian product of two amortized average costs would not justify (3). The pointwise light-LCA bound is why the product is valid.

### 2b. The remaining count is the bit-free projected rank order

In each normalized common projected box take a strip radius rho a small fixed multiple of omega³. Every triple in such a strip has area <omega³. Since the retained triple bad probability is ≤8mu, no radius-rho strip contains more than (8mu)^{1/3} fraction of the retained marks. Fix eta from the earlier projected rank entropy lemma, and choose mu so this fraction <eta/4. Select K=K(eta) marked samples (repetitions permitted) from G' by the constant-error VC approximation to actual ball traces and planar strips, with the sampling guarantee simultaneous over these range families. The pair-exclusion sampling assumption follows from pair overlap ≤zeta k and |G'|≥ck/2 by choosing zeta small enough. With overlap one it follows directly from a sufficiently large fixed number of distinct retained labels. This is the same sampling step as in our prior raw-dispersion theorem.

Quantize the 2D common projected box at mesh rho/100 for the K sampled colors. The number of possible ordered codes is O(omega^{-6K}); these color boxes meet the common-center strip condition of the bit-free projected-order lemma by construction (reduce the strip and mesh constants if necessary). Exclusive affine separation survives the common invertible affine transformation even though neither the transformed stock nor the balls need remain Euclidean. The projected-order lemma uses only pair-exclusive affine separability and the marked projected boxes, with **no bound whatsoever on the third coordinate**. It bounds each common code group by O(|P_J|^a), a=1/(1−h_2(20eta)). Hence
\[
         M\le O(\omega^{-6K})\sum_J|P_J|^a
           \le O(N^{a+6K\delta}(1+\ln N)^{4a}).
\]
Take eta small enough that a≤1+epsilon0/4 and then delta small enough that 6K delta≤epsilon0/4. This proves the claim. The same argument applies to a fixed finite library of independent pairs of affine functionals, assigning one pair per query. A library growing as N^theta can also be paid by that factor (choose theta below the desired slack); none of the constants depend on numerical condition numbers of the individual independent coordinate changes.

At critical k=Theta(ln N) and point-pair codegree lambda=N^{o(1)}, color into O((1+lambda)k²) classes of query overlap at most one, as in earlier packets. Thus the same N^{1+epsilon0+o(1)} exclusion applies to those columns possessing any such sufficiently large constant-size marked subset after anisotropic normalization.

## 3. Interpretation and sharp remaining limitation

The earlier raw-area theorem in actual Euclidean coordinates does not detect a very thin almost-line configuration even if its transverse deviations exhibit an ordinary parabola, because its physical triangle area divided by diameter squared can be arbitrarily tiny. The present theorem can normalize a fixed longitudinal and a fixed transverse axis independently, with **no** loss proportional to their aspect ratio or its logarithm. A parabolic arc with tiny but nonzero transverse amplitude can therefore be dispersed in the new sense, even when the scale is much smaller than the nearest-bank distance, or vice versa. This does not require any sphere-shell curvature transform.

Conversely if a hypothetical polynomial-degree free-ball family violates the near-linear bound, almost all its queries have no such normalized dispersed subset for any fixed finite library of coordinate pairs, not merely no raw Euclidean dispersed subset. The residual is stronger: normalized projected points must themselves concentrate in a tiny affine strip or shrinking cluster, after separate coordinate scaling. This remains a condition only for the specified axes. An arbitrary query-dependent line orientation can have transverse amplitude much smaller than every allowed directional approximation; then the actual trend has to be removed by a query-dependent shear. Purely coordinate-wise normalization does not remove that trend, and (1) does not give cheap codes for arbitrary slopes. Affine independence of the coordinate pair alone does not establish (2). Nor have we excluded arbitrarily lacunary marked stocks with no large dispersed subset. Those are genuine remaining cases.

## 4. Replay scope

The companion exact replay tests all pairs in finite banks with repeated projected coordinates, both signs, and numeric spreads of hundreds of bits, checking padded common intervals, LCA-to-distance comparisons, distinct-child assignments and the pointwise light-code budget. It also independently tests true two-family saddle traces at extreme aspect ratios. Each chosen row or column is an actual strictly isolated class trace and has a normalized parabola under one of two fixed coordinate pairs. The exact minimum nonzero normalized triangle area is independent of the tiny transverse scale, whereas the physical area-to-diameter-squared ratio goes to zero. The pointwise combined scale-code bound is checked on these actual marks. These finite tests audit the geometry and coding, not an attempt to realize the very large asymptotic sample sizes required by the entropy constants.

The exact replay confirms 166,322 padded pair/true light-LCA checks, 1,042 per-label code budgets, 24,192 true physical power signs, 7,968 area transformations, 672 canonical normalized mark identities and 1,248 actual origin-scale witnesses. The three m=8 banks with extra shrinkages 2^-60, 2^-180, 2^-300 all have the very same minimum normalized nonzero area 1/8183, while their actual area/diameter² collapses. A fourth m=12 bank independently changes the finite stock size. The worst observed pointwise code count is eight, below its permitted 24 even at those spreads.
