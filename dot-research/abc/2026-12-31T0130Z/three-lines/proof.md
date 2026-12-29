# Exact sixteen-site threshold-three hitting extremum on three concurrent full lines: 10

Define H_line3(N,r) as the worst strong hitting-set size over N distinct ordinary 3D Euclidean sites lying on at most three complete lines through a common point (which may itself be a site). We prove
\[
\boxed{H_{\rm line3}(16,3)=10.}
\]
This covers up to six concurrent half-rays with the antipodal pairing of full lines and is stronger than the general six-ray upper 11. It neither settles unrestricted H(16,3) nor assumes general position.

## 1. Analytic safe six-set from the two largest lines

Translate the common point to the origin. Write the monic ball score on a unit ray as t²−2a t+b, where b=||c||²−R² is independent of the ray. Strictify any closed finite ball trace by small outward enlargement retaining all exclusions.

Select points only from the two full lines with the most positive-distance sites. On each of their at most four half-rays, keep one alternating parity of the distance-sorted labels, so there are never any adjacent selected labels. Arrange that at most two first half-ray labels are selected; leave the origin unselected if present.

A ball trace entirely within this subset has at most one site per half-ray (intersection with the ray is contiguous, and between any two nonadjacent selected labels lies an unselected one). If b>0 the ball avoids the origin and cannot touch both antipodal rays of a single line, because the connecting segment would contain the origin. Thus it hits labels from at most two chosen full lines and contains at most two selected labels. If b<=0 any nonempty included half-ray trace is a prefix, and if monochromatic to our subset it can only contain its first label; at most two such first labels were selected. If the origin is a site then b<=0 is automatically impossible for a trace entirely in the subset. Therefore this is a safe selection.

The two largest lines contain together m positive-distance labels. If the origin is not a site, m>=ceil(32/3)=11. For four half-ray sizes m_i (some may be zero), start with the even parity of each, giving sum floor(m_i/2) and no first labels. Let o be the number of odd m_i. For up to two odd sizes switch to odd parity, gaining min(2,o) while selecting at most two first labels. The total is (m−o)/2+min(2,o). Because o<=4 and o has parity m, this is at least six for all m>=11. If the origin is a site, the other 15 labels give m>=10. When m>=11 the same argument applies; if m=10, all three lines must have exactly five positive-distance sites. Each selected five-point full line splits into one odd and one even half-ray count (possibly zero), so across the two chosen lines o=2, and the selection count is (10−2)/2+2=6. This proves the universal upper tau_3<=10 in this subfamily.

## 2. Exact true Euclidean lower stock on the three axes

Take the six half-ray directions +e_x,−e_x,+e_y,−e_y,+e_z,−e_z. On these take the following positive integer distances, with labels by ray then ascending t:
- +x: 131056717, 157455076, 261812916;
- −x: 114667907, 135227722;
- +y: 155953859, 190806569, 238970517;
- −y: 108476134, 112736156;
- +z: 117975879, 132856578, 167196570;
- −z: 104316567, 109816434, 168848217.

These are actual distinct integer coordinates on the three axes. The origin is not a site. We derive a complete criterion including both b>0 and b<0 regimes.

Write F_t(b)=t/2+b/(2t). On the positive half of axis i a point is strictly selected iff c_i>F_t(b); on the negative half iff −c_i>F_t(b).

For b>0, no exact trace contains both halves of one line. On an occupied half-ray its selected labels form a contiguous block j..l, and strict selection of precisely this block is possible iff
\[
t_{j-1}t_l<b<t_jt_{l+1}
\]
where missing lower and upper endpoints mean zero and infinity. Comparing thresholds F_t(b) at the selected endpoints and nearest excluded points proves the criterion, just as in the previous tetrahedral-ray analysis. All selected ray thresholds are positive. The three axis components c_i are independent: choose signed c_i strictly between the maximum included and minimum excluded thresholds on its occupied half-ray, or zero for an unoccupied line. Then every opposite half-ray is excluded. Thus the common intersection of those open b-intervals is both necessary and sufficient for the positive-b regime.

For b<0, F_t(b) is strictly increasing in t and the selected labels on each half-ray must be a prefix. Let prefix lengths be p on the positive axis radii a_1<...<a_m, q on the negative radii d_1<...<d_l. Then c_i must lie simultaneously in the intervals
\[
(F_{a_p}(b),F_{a_{p+1}}(b)),\quad
(-F_{d_{q+1}}(b),-F_{d_q}(b)),
\]
using the appropriate negative/positive infinite bounds at empty or full prefix. Each individual interval is nonempty; the two cross bounds are exactly F_{a_p}+F_{d_q}<0 when both selected endpoints exist, and F_{a_{p+1}}+F_{d_{q+1}}>0 when both excluded next labels exist. Since
\[
F_s(b)+F_t(b)=\tfrac{s+t}{2}(1+b/(s t)),
\]
with u=−b>0 the complete condition on this line is
\[
a_p d_q<u<a_{p+1}d_{q+1}.
\]
An absent lower endpoint means zero, absent upper infinity. Taking the common open interval across the three orthogonal axes is necessary and sufficient, and rational component values c_i can be chosen in the corresponding intersected intervals independently.

Any strictly realized trace at b=0 can preserve all powers by a sufficiently small beta perturbation of either sign, so the two cases cover every actual triple on this origin-free stock. For any rational permissible b and c, the squared radius R²=||c||²−b is strictly positive since some actual selected point has strictly negative monic power.

## 3. Independent exact catalogues and actual rational spheres

The standalone replay evaluates the complete criterion on all 560 triples: exactly 138 are true; 96 only in the positive regime, 6 only in the negative regime, and 36 in both. It constructs **132 positive-b and 42 negative-b rational Euclidean spheres**, giving both witnesses wherever both regimes work; all 2,784 literal physical squared-distance-minus-radius signs are verified strictly. This includes origin-crossing balls in the negative regime even though the origin is not a site.

An independent enumeration samples all between-product open cells: 15 cells of positive b, formed from within-ray pair products, and 22 cells of positive u=−b, formed from cross-products of opposite half-ray labels on each axis. For positive b, sort the thresholds on each half-ray and enumerate either empty or initial threshold-order selections from one half per axis; for negative b, enumerate every pair of prefix lengths per axis whose direct center intervals overlap. Combine axis allocations totaling three sites. The 540 positive allocations and 121 negative allocations produce exactly the same respective trace inventories.

Finally enumerate all C(16,6)=8,008 and C(16,7)=11,440 subsets against the exact 138 triples. There are exactly 137 safe six-sets and zero safe seven-sets. Hence maximum omission is exactly six, attaining the analytic upper hitting value 10. Every actual ball trace of at least three labels includes an exact true triple: first strictify, perturb the center slightly to make the finite distances distinct while preserving inclusion/exclusion, and shrink to the three nearest labels. Thus the computed maximum omission concerns the genuine strong-net problem, not a changed exact-order objective.

The actual lower stock, masks, covering histograms, exact tests and split rational witness files accompany this proof.
