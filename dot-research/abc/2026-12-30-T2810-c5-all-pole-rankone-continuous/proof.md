# All-pole rank-one metric walls: an exact continuous-family obstruction for the literal thirteen-safe-five seed

## Statement

Let P be the fixed rational GP sixteen-site seed in meta.json (the literal integer stock with thirteen actual safe fives). Embed it into S^3 by inverse stereographic projection and add its north pole, giving seventeen labeled sites. Choose ANY of these seventeen data points as initial stereographic pole. In that chart choose any of the thirteen unoriented directions u in {-1,0,1}^3 minus {0} (first nonzero coordinate positive). Apply an arbitrary rank-one positive definite metric
  Q(lambda)=I+lambda uu^T,     lambda > -1/(u·u)
by the actual linear positive-definite square root of Q. Map back to S^3 with the same north pole, then choose ANY of the seventeen resulting data-point poles as final chart. Over this union of 221 entire continuous families, the exact minimum number of physical sixteen-stock safe five-sets is thirteen. The best value is attained by the original stock. In particular this larger family of global relocations cannot give tau_3=12, and cannot even reduce the number of safe fives below thirteen.

This is scoped to the specified fixed original stock and thirteen initial directions, not an arbitrary rank-one direction, arbitrary SPD matrix, composition of arbitrarily many such moves, arbitrary free pole, or unrestricted H(16,3). Every chart change and transformation describes actual ordinary 3D balls, not weighted or abstract ball-trace tables.

## 1. Common cap catalogue across poles

For seventeen rational S^3 points in affine general position, the exact cap triple catalogue is exhaustive by all four-support hyperplanes and boundary perturbations. To recall: for a strict cap trace, its full-dimensional pointed sign cone in affine coefficient space R^5 has a nonzero extreme ray with four independent active site constraints; all other site signs equal the rank-five determinant signs. Conversely any subset of the four zero entries can be made strictly selected by a sufficiently small perturbation because the four homogeneous site equations are independent and all other signs are strict. Therefore all cap triples are obtained by, for each increasing four-set F, taking each strict sign side, adding any subset of F to make exactly three labels. A 3-cap excluding a data point p becomes an ordinary bounded ball after choosing p as stereographic pole: in the chart q=(2z,||z||²−1)/(1+||z||²), the selected side a·q>b has bounded-ball inequality (b−a_4)||z||²−2a_{1:3}·z+b+a_4<0, since the pole is strictly excluded and b−a_4>0. Conversely every bounded ball maps to such a cap.

If K is the set of safe five-sets on the entire seventeen-label cap hypergraph, then the number of actual safe fives in final pole p is |K|−number of members of K containing p. Thus the minimum over all seventeen downstream pole charts is exactly min_p of these counts. No chart needs to be sampled separately, and the pole itself is removed as a data point.

An initial change of data-point pole is represented rationally. For a finite old pole p, express all other finite sites as (x−p)/||x−p||², and the old north pole as the origin; this is stereographic projection from the new pole up to a similarity. For original north pole use the original finite stock. Homogeneous chart coordinates (d,x), d>0, represent x/d; the chosen pole has dedicated row [0,0,0,0,1]. Chart similarities do not change ordinary balls. The coordinate axes in this rational chosen chart fix precisely the intended thirteen directions (no claim of all axes under arbitrary rotation).

## 2. Every decisive determinant is affine in lambda

Let a rational finite chart point have homogeneous coordinate (d,x). Let A(lambda) be the positive definite linear map with A^T A=I+lambda uu^T, well defined for lambda>−1/U, U=u·u>0. The inverse stereographic homogeneous sphere row of the transformed point is proportional, by an invertible fixed column transformation with positive determinant, to
    [d², d A x, ||A x||²].
The pole row is [0,0,0,0,1]. Factoring A out of the middle three columns changes each rank-five minor by the common positive factor det A. The remaining last column is ||x||²+lambda (u·x)²; a pole row's last coordinate is 1 independently of lambda. Hence the minor is exactly sign(a_I+lambda b_I), with integer coefficients a_I,b_I obtained by the cofactors of the fixed first four columns. In particular a five-minor including the pole has b_I=0. Normalized rational wall roots are -a_I/b_I, when b_I is nonzero, restricted strictly to lambda>−1/U. The original seed is GP, so all a_I are nonzero in each chart. Transformations are invertible on this whole open parameter half-line and preserve distinctness.

Between two consecutive wall values (including the first open interval from −1/U and the last extending to +infinity) all nonzero determinant signs are constant, so the entire rank-five cap catalogue and all downstream safe-five counts are constant. At an interior wall, possibly degenerate, every strict cap triple present there remains present in both sufficiently close open intervals by continuity of the actual points and strict separation; the degenerate stock cannot have a lower safe-five count than both neighbors. Thus optimizing all the open intervals also optimizes the full half-line, with all coincident roots grouped. No assumption that a wall itself is GP is made.

## 3. Complete exact incremental arrangement replay

For n=17 enumerate all 6188 increasing five-sets I once per chart. Record the four-column cofactors and a_I. For every direction compute b_I as their inner product with the new squared projection column. Sort every rational root using exact cross multiplication and include only roots strictly above −1/U. Initial right-limit sign is sign(a_I U−b_I), or sign(b_I) when that value is zero; this handles roots exactly at the excluded singular endpoint.

For every four-support F, the side signs on other labels are the sorted five-minor sign multiplied by the permutation parity of appending the other label to F. Each four-support produces the exact triple masks it can witness. Maintain the total multiplicity of each triple over all supports. At a root, the affected supports are precisely the four-subsets of the changed five-sets. Remove their old contributions, flip ALL simultaneous five-minor signs, then add all new contributions. A triple enters/exits the cap catalogue iff its support multiplicity crosses zero. For each triple, precompute all five-supersets. In each five-set maintain the actual number of active cap triples, and count its safety exactly when that number is zero. Maintain both |K| and each pole-incidence count. This checks every constant open interval once, and never records an intermediate score inside a simultaneous-wall update. The algorithm uses exact integer and rational signs only; no numerical roots, tolerance tests or random samples appear in the interval optimization.

For the fixed seed all 221 families have the same independently verified baseline pole vector
(157,163,184,159,162,153,178,174,161,148,193,157,159,148,173,170,13).
The 17-label cap catalogue has 219 triples; it contains 221 safe fives, of which the original pole excludes 208, leaving thirteen real physical safe fives in the original chart. The complete scans give:

- 17 initial pole charts, 13 unoriented directions each, 221 exact continuous families;
- 295565 wall events, 295786 open states, none of the tested wall roots simultaneous;
- 1477825 affected-support updates, 20296 intermediate triple births, 22320 intermediate triple deaths (multiplicity crossings within grouped updates, not independent final wall count);
- minimum safe fives over each full continuous family is exactly thirteen; all best 17-label totals are 221.

Nine families' earliest chosen best interval does not contain lambda=0, but independent exact rational physical reconstruction of all nine shows the FULL cap-triple masks are identical to the original 219-mask catalogue, with 207 ordinary ball triples and thirteen safe fives in the chosen final chart. These are not nine new improved stocks.

## 4. Independent full physical replay

For an open lambda interval choose an actual rational scale q>0 along u such that lambda=(q²−1)/U lies strictly in the interval. This is constructively possible by dyadic search using exact integer square roots of the scaled lower endpoint and exact rational comparisons against the upper endpoint. Let A=I+(q−1)uu^T/U. Its square metric is exactly I+lambda uu^T, and transformed finite points are rational. Compute their sphere coordinates homogeneously from these actual rational positions. Recompute every cap triple directly by all four-support rank-five determinant signs, without using the incremental sweep state. For each selected final pole invert independently in the actual rational chart, then clear denominators using their positive LCM. Recompute all strict ordinary ball triples by the independent true three-dimensional circumsphere power catalogue and compare their complete masks to the restriction of the independently rebuilt cap catalogue (not just cardinalities). This checks actual rational charts, not selected abstract sign models.

Controls:
- eight small true stock families with n=7 or n=9 check every one of their 63 open states against the independent direct cap catalogue and exact actual ball catalogue; all complete masks, all pole scores and chosen actual-pole masks agree;
- three full n=17 families sample 13 open states, including the extreme first and final open states, with entirely recomputed true cap masks and all pole scores as well as actual chart ball masks (378560 actual sphere powers);
- all nine best nonzero-interval families above have independently reconstructed actual rational ball charts (262080 powers) with the same full original cap catalogue.
The controls corroborate the exact finite support-multiplicity algorithm; the continuous exclusion itself follows from exhaustively evaluating all rational determinant intervals. The source and replay produce all 221 summaries, full control rows, and the complete aggregate ledger.

This method turns a nonlinear global relocation in the original physical chart (stereographic/inversion chart change, rank-one anisotropy, and chart change back or to another pole) into an exact one-parameter sign arrangement. It is a broader fixed-stock obstruction than moving one or two coordinates, but provides no new universal restriction on the unrestricted H(16,3) problem.
