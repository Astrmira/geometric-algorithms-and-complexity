# An elementary uniform-toggle proof for concurrent-ray safety, all k and r, plus grouped antipodal rays

The preceding finite-state C5 interval-selection certificates for three through six concurrent rays (and the exact four-ray and three-ray physical leading coefficients) used dominance normalization and integer potentials. A simpler analytic argument gives their universal omission lower bounds directly and extends them to arbitrary k,r. It also improves general- N bounds for concurrent full lines. The old finite certificates still independently verify finite horizon sharpenings and cycles optimal for the stated sufficient selection condition.

## 1. Uniform involutions

Let k nonempty rays share an origin, N distinct sites and threshold r>=2. Write s=r−1 and
\[
D=\sum_{j=0}^{s}\binom{k}{j},\quad
A=\sum_{j=0}^{s-1}\binom{k-1}{j},\quad
B=\sum_{j=0}^{s-1}\binom{k}{j},
\]
with binomial coefficients zero outside their natural range. Then every such site stock has a safe subset of size at least
\[
\boxed{\left\lceil {AN\over D}\right\rceil}
\quad\text{or}\quad
\boxed{\left\lceil {A(N-1)+B\over D}\right\rceil\ \text{if the origin is a site}.}
\]
Here safe means no ordinary ball trace of size >=r is contained in the selected subset. Directions and distances are arbitrary, with no general-position assumption.

Recall the prior ray interval geometry: at positive monic offset b, a ray with exactly one strictly included site j requires b inside the open interval I_j=(t_{j−1}t_j,t_jt_{j+1}), using zero/infinity at endpoints. Two chosen positive sites on a ray cannot belong to a trace contained in the chosen set if all adjacent labels have opposite chosen/unselected status in the sense that no adjacent pair is chosen. At b<=0, any contained ray trace must start with its first label.

Sweep the intervals from b=0 to infinity. Maintain an active selected-ray mask M of size at most s, starting with a uniformly random allowed mask among all D masks. Initially select the first label on each ray in M. When a breakpoint of ray i replaces its old interval by the next interval, apply the following deterministic toggle:
- if i belongs to M, remove it (do not select the next label);
- if i is absent and adding it stays within capacity s, add it (select the next label);
- otherwise leave the mask unchanged.

On the allowed mask space this toggle is an **involution**: every admitted addition is undone by the matching removal, and blocked masks are fixed. In particular it is a permutation, so the active mask remains uniformly distributed after every event of any prescribed order. Same-ray adjacent labels are never both selected, and every positive-offset position has active count at most s. Tied events may be processed in any sequence; a strictly singleton trace cannot have its threshold at a tied adjacent breakpoint, and any nonempty strict interval survives the order refinement. The chosen positive labels are safe for b>0; for b<=0 only their initially selected first labels can belong to a monochromatic trace, and at most s were chosen. If the origin is selectable, also select it exactly when the initial mask size is <=s−1, preserving the initial-origin cap.

For each individual positive-distance label, its initial or post-toggle selection probability is precisely A/D, the fraction of allowed masks containing its ray. The origin-selection probability is B/D. All realized outputs are safe, so at least one achieves the ceiling of the displayed expectation. This is also a deterministic finite construction: run all D initial masks through the same fixed toggles and keep the largest result; no independence or statistical approximation is assumed.

For r=3, D=1+k(k+1)/2 and A=k, B=k+1. The no-origin bound is ceil(kN/D); with origin ceil((kN+1)/D). In particular k=3,4,5,6 recover exactly 3/7, 4/11, 5/16, 3/11 as omission coefficients of the previous exact max-plus certificates. The origin formula for k=6 is slightly stronger than the earlier reduced 3/11 potential arithmetic at multiples of 11. The exact finite 16-point sharpenings (5 rays safe six; 6 rays safe five), and the actual three-/four-ray leading coefficient attainments (4/7 and 7/11), are unchanged.

## 2. General downward-closed mask extension

The toggle is actually a permutation on any downward-closed family F of masks: define i-toggle to remove i if present, add if F still contains the union, and otherwise leave the mask unchanged. The same involution proof gives uniform marginal selection probability p_i=|{M in F:i in M}|/|F| at every occurrence on ray i. If every mask in F rules out a possible threshold-r distinct-ray hit for b>0, the same interval construction yields positive-offset-safe selections. To also ensure b<=0 safety, delete surplus initially selected first labels to cap them at s (or select the origin while capping total initial labels at s). This changes only O(k) labels and cannot destroy safety: using ghost initial choices in the evolution is permissible because the actually retained set is a subset of the original selections. If q is the number of initially selected real rays, the exact correction to positive-label expectation is E[min(q+o,s)−q], with o=1 if origin site and 0 otherwise. For o=1 choose origin whenever this increases the retained count.

For example, on L complete concurrent lines each has two opposite half-rays, not necessarily both used. A ball with b>0 cannot hit both antipodal rays of any line (it would contain the origin). Thus use masks occupying at most s distinct line groups, each group of capacity two half-ray labels. Include both half-rays in the mask universe even when a ray has no positive sites; these are harmless ghost choices. Uniformity still holds at every actual ray event. The mask count and per-ray marginal are
\[
D_{\rm lines}=\sum_{j=0}^{s}\binom{L}{j}3^j,\qquad
p_{\rm lines}={2\sum_{j=0}^{s-1}\binom{L-1}{j}3^j\over D_{\rm lines}}.
\]
Indeed a nonempty group has three possible subsets, and if a specific one of its two rays is included, there are two possibilities for its own group. Therefore N-H_lineL(N,r)>=p_lines N−O_L(1) for complete concurrent lines in physical geometry. We make no general leading-coefficient attainment claim here.

At r=3 and L=3, D=37, marginal p=14/37. The complete masks' cardinality distribution for sizes 0..4 is (1,6,15,12,3), so deleting surplus first labels over two loses expected 18/37 without origin; the origin adjustment is -11/37 (count 0/1 contributes +1, count 2 zero, count 3/4 losses). Using ghost rays can only improve the correction as it reduces actual initial count. Hence
\[
N-H_{\mathrm{line3}}(N,3)\ge
\left\lceil(14N-18)/37\right\rceil
\]
without origin, or ceil((14N−25)/37) with origin. In particular safe >=6 at N=16, an independent analytic confirmation of the previously exact three-full-line extremum H=10. The new asymptotic upper hitting coefficient for three full lines is 23/37, not shown sharp.

## 3. Another analytic recovery of the exact four-half-ray/three-line H16=9

If there are three occupied full lines but at most four occupied positive half-rays, the only case not handled by one/two full lines or the three-ray theorem is group sizes (2,1,1). Use masks occupying at most two groups. Their count is 13; each of the two rays in the two-ray group has marginal 6/13, either single-sided ray has marginal 5/13. The size distribution is (1,4,6,2), so after retaining at most two first labels the without-origin correction is -2/13, and with origin the correction is +3/13. At least two positive-distance labels belong to the two-ray group. At N=16 without origin the expected safe count is at least (5·16+2−2)/13=80/13; with origin at least (5·15+2+3)/13=80/13. Thus there is a safe seven-set even without the earlier finite max-plus grouped DP. Combined with the prior actual integer half-ray/three-axis lower stock it recovers the exact hitting value 9 for this restricted family.

All these are ordinary Euclidean ball consequences; the group-mask extension relies only on the actual antipodal segment containing the common origin, not on independent center coordinates or on any fake weighted ray geometry.
