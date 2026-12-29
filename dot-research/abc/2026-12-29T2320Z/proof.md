# C5 deformation-search addendum: target-normal metric lines, projective chamber changes, and exact shallow insertion lines

This records three further experiments from the exact 22-hole or 16-hole actual stocks. They are deliberately reported as finite negative searches, not additional universal exclusions. The new fifteen-point fixed-stock insertion barrier is proved separately in abc-c5-new15-fullspace-insertion-exclusion and open-radius supplements; none of these sampled experiments alone proves that barrier.

## 1. Exact metric lines aimed at hole normals

For the 22-hole integer stock fix its physical configuration and apply the rational positive definite metric-line method in abc-c5-circuit-margin-and-affine-search. Instead of the previous diverse 180 directions through identity, choose each nonzero normal v of the plane of every triple in any of the 22 actual safe fives (137 distinct triple masks). Let L=vᵀ v and use the two strictly positive endpoints
\[
 E_+=L I+1000 vv^\top,\qquad E_-=1001 L I-1000 vv^\top .
\]
Each has eigenvalue ratio 1001 (the first stretches in the normal direction, the second in its orthogonal plane). Normalize the two endpoint traces to that of a scaled identity using integer factors, then scan the entire line segment from identity to that endpoint by BigInt circuit-gap roots. All 274 lines have strict SPD endpoints, all root groups are processed exactly and no ties occur. The exact search visited 149,100 open cells and 148,826 roots. No tested cell beats 22 safe fives or, at the same count, 205 true triples. This is a targeted finite exact affine-orbit obstruction, not a proof for the full five-dimensional SPD slice.

## 2. Projective change of chambers by passing poles

For a fixed physical point configuration p_i, choose an integer K≠0 and covector v, with every w_i=K+v·p_i nonzero. The map
\[
 y_i=p_i/w_i
\]
is the ordinary affine chart of an invertible homogeneous projective transformation (matrix determinant K). Finite distinct labels remain distinct, and affine general position of every four-site subset is preserved even if several denominators are negative, since affine independence is homogeneous matrix rank. Therefore this gives a legitimate Euclidean three-dimensional stock, not a power-diagram relaxation. Hull combinatorics and physical oriented order type may reorient when denominator signs change.

For each five-site physical affine circuit λ of the original positions, the new coefficients are
\[
 \lambda'_i=\lambda_i w_i.
\]
Indeed their sum is KΣλ+v·Σλp=0 and their physical weighted vector is Σλp=0. The new lifted moment is
\[
 \Delta'=\sum_i\frac{\lambda_i\|p_i\|^2}{w_i}.
\]
The forbidden selected side in the transformed ordinary ball system is determined by the signs of λ'_i and Δ' as before. This permits rapid circuit screening of projective motions without constructing unstable large coordinates. For exact sign calculations multiply by the product of the five w_i, correcting for its sign when there is an odd number of negative factors. Along v=t v0 and fixed K each moment has a numerator polynomial of degree at most four, while the physical sign side changes at the explicit rational poles w_i=0. If all denominators have fixed positive signs the physical oriented chamber is preserved; negative denominators reorient individual labels. At distinct finite sample points none of the denominators is zero. One may construct actual integral coordinates up to a common similarity by taking L0 a positive common multiple of the |w_i| and using L0 p_i/w_i.

Independent exact controls use four rational projective transformations of the actual 22-hole seed (one all-positive, three mixed or predominantly negative denominators). For every circuit, directly verify the transformed affine relation and the rational norm identity Δ'(product denominators)=sum of products; compare every pair/triple decision with a separate exact physical sphere catalogue on the resulting integral coordinates. The four actual controls use 137–152-digit coordinates, have hull sizes 5,9,6,10 and safe-five counts 137,285,438,355, respectively. All 17,472 affine circuit relations and 2,720 low-order trace decisions agree. These are actual controls, not good H16 candidates.

Numerical discovery search: use the target triangle normals and radial/axis/random directions, 196 total. On positive-denominator rays, sample 5,488 points throughout the radius to the first pole. On reoriented chambers (intervals between all poles and exterior intervals), sample 8,978 finite points from 490 different negative-denominator masks. Neither search found any candidate beating the original 22 holes; no reoriented sample even had ≤30 holes. These are floating-point screenings with exact arithmetic confirmation intended for any improvement; there was no improvement to confirm, so they are not exact finite exhaustive line certificates. The four independent physical controls above establish the formula and implementation, not the full numerical-negative domain.

## 3. Twenty-four exact shallow-surface insertion lines

Starting with the fixed new15 and its exact 16-safe-five augmentation, use the 227 relevant old spheres and 24 shallow old planes established in abc-c5-shallow-insertion-arrangement. On a chosen rational line z(t)=z0+t d, t∈[−1,1], each relevant plane gives an affine root and each sphere a quadratic. Square roots of integer discriminants are isolated by exact integer square-root bounds with a 100-bit dyadic denominator; sort disjoint rational root enclosures by exact cross multiplication. A line with any overlapping root enclosures or lacking a valid GP sample would be rejected, not treated as a complete sweep. In every open interval choose a rational midpoint, or another fixed rational fraction if it lies on an omitted high-order degeneracy; evaluate all exact low traces from the entire signed circuit list of the augmented stock. Constancy inside intervals follows from the previously proved reduced arrangement. This is an exact open-cell optimum along that line regardless of omitted high-order event crossings. It does not evaluate degenerate roots or claim a full 3D arrangement enumeration.

Twenty-four lines (coordinate, nearest shallow-sphere radial, and independent rational directions) gave 2,696 complete open intervals, 2,672 isolated low roots, no unresolved overlaps or degenerate samples. No interval improved on the actual 16-hole stock (nor had equal hole count with >208 triples). This numerical-independent result is not needed for the global insertion exclusion, which is separately supported by the complete compactified-space witness cover, but directly illustrates its sparse-arrangement predecessor.

## 4. Replays and inputs

* node metric-normals.js seed22.json — 274 complete exact rational lines, deterministic.
* node projective-audit.js seed22.json — four actual mixed/positive denominator independent integer geometry checks.
* node projective-positive.js seed22.json and node projective-mixed.js seed22.json — optional numerical discovery samplers with exact checks only on improvements; their reported negative results are not exact exhaustions.
* node insertion-lines.js seed16.json — 24 complete exact low-surface lines, rebuilding the shallow surface catalogue from its first fifteen points.

All sources require only standard Node.js. The exact stock coordinates for both seeds are also present in the preceding C5 proof packages. H(16,3) remains {11,12}.