# C5 — All two-flip rank-four patterns are realizable for n≥9

This closes the realizability question left open by the preceding twoflip-plucker sign classification. It is a result about actual real homogeneous point determinants, **not about which triples are Euclidean ball traces**.

## Statement

For n≥9 ordered distinct points in affine R^3 with all increasing four-row spatial determinants nonzero, suppose exactly two determinant signs oppose the common sign. By the preceding rank-four Grassmann–Plücker theorem, their two four-label masks must be either (i) two cyclic four-windows with nonadjacent start labels, or (ii) a cyclic four-window together with its near-window obtained by replacing the first label by the preceding label or the last label by the following label.

**Every one of these n(n+1)/2 patterns is physically realizable by explicit rational affine points.** At n=13 all 91 patterns have been constructed and their 715 four-row determinant signs per stock independently verified by exact integer arithmetic. This upgrades the preceding sign-level necessary classification to an actual realizability characterization for this two-flip orientation class (for n≥9). It does not assert any particular actual ball trace inventory from the orientation alone.

## 1. Effect of height shifts along a cubic moment curve

Begin with positive strictly increasing rational parameters t_0,...,t_{n−1} and points p_i=(t_i,t_i²,t_i³). The increasing four-label determinant of homogeneous rows (1,t,t²,z) is their positive Vandermonde factor times the third divided difference of z. For z=t³ that divided difference is 1.

If height z_i is shifted by δ_i while the first two physical coordinates stay fixed, the four-label determinant divided by its original positive Vandermonde factor becomes
```
1 + sum_{i in F} δ_i / ∏_{j in F, j≠i}(t_i−t_j).
```
This is the leading coefficient of the cubic Lagrange interpolant on F; it is also immediate by expansion of the determinant's last column. Thus orientation flips can be controlled exactly by the small signed scalar terms. All templates below use integer parameters and shifts.

## 2. A window plus its near-window (two shifts in a single height line)

First consider a linear (not wrapping) consecutive block of five labels. Give those five consecutive parameters successive gaps 1; outside the block take all successive parameter gaps 10. Move the first point of the five-block in +z by 9.

For any quadruple containing that first point with its other three labels inside the block, the three parameter differences from it are selected from −1,−2,−3,−4. The absolute products, in sorted order, are 6,8,12,24. Thus precisely the first two residuals have opposite sign after adding +9; the four-label sets are the first four labels of the block and the first three plus the fifth. If a quadruple through the moved point includes an outside-block label, at least one absolute difference is ≥10, and the two other absolute differences have product at least 2 (the nearest labels have distances 1 and 2, with the nearest other-side label at distance ≥10). Hence the absolute denominator is ≥20, and the +9 movement cannot flip it. Quadruples avoiding the moved point stay unchanged.

For the other near-window type, move the last point of the five-block in −z by 9. The same calculation in reversed order flips precisely the last four labels and the first plus last three. These two constructions realize every nonwrapping near-window pair.

## 3. Two nonadjacent windows

We first consider a linear order in which both windows are nonwrapping, with starts s<t and t−s≥2. There are three cases.

### Disjoint windows (t−s≥4)

For each four-window let its internal parameter gaps be 1; every other successive parameter gap is 10, including the gap between the two clusters. Move the first point of each four-window in +z by 7. On each target window its other three differences are −1,−2,−3; the denominator −6 becomes a negative determinant factor 1−7/6<0. Each target quadruple contains only its own moved point.

On any nontarget quadruple containing at least one moved point, the other labels include an outsider to that point's cluster, and its absolute denominator is at least 20 as in Section 2. Thus each moved-point contribution has absolute magnitude at most 7/20. Even if both moved points occur the absolute sum is at most 14/20<1, so this is not an unintended flip.

### Overlap of two labels (t−s=2) or one label (t−s=3)

The union is a linear cluster of six or seven consecutive parameters, respectively; make its internal gaps 1 and all other gaps 10. Translate the local parameter coordinate so the union endpoints are at 0 and L, with L=5 or 6. Move the first endpoint by +7 in z and the last by −7 in z. The target windows (first four, last four) flip via their denominators −6 or +6. A quadruple containing only one moved endpoint but not its target window has denominator magnitude at least 8 if inside the cluster (next product of three distinct positive integer differences), or at least 20 if an outsider occurs. Thus no other single-endpoint quadruple flips.

It remains to bound a quadruple containing both endpoints. If the other two parameters a,b lie strictly inside the cluster, they are distinct integers between 1 and L−1. The absolute sum of the two height contributions is
```
(7/L) ( 1/(ab) + 1/((L−a)(L−b)) ).
```
For L=5 this has maximum 49/60<1 over the six unordered choices, attained at {1,2} and {3,4}. For L=6 it has maximum 77/120<1 over the ten unordered choices, attained at {1,2} and {4,5}. These are direct exact rational comparisons. If at least one of a,b is an outsider of the entire cluster, it has absolute distance at least 10 from both endpoints, and the other parameter has distance at least 1 from both. Then the absolute sum is at most (7/L)(1/10+1/10)<1 as well. No extra flip occurs. This completes all overlap cases.

## 4. Real affine realizability of circularly wrapping patterns by projective recut

For n≥9, a pair of four-windows has union at most eight labels and any near-window pair has union five, so there is at least one label outside that union. Choose the linear cut immediately before such an outside label: both target quadruples are now ordinary nonwrapping linear windows/near-windows. Apply the corresponding construction above in that cut order.

It remains to realize the original cyclic label order without losing the two sign flips. Suppose the desired recut moves the first k constructed labels to the end. For k≠0 choose rational α strictly between t_{k−1} and t_k. The invertible projective coordinate change on homogeneous points is
```
(1,x,y,z)  ->  (x−α, 1, y, z).
```
All chosen points remain affine because x=t_i≠α. Interpret the transformed vector as the rational affine point (1/(t_i−α), y/(t_i−α), z/(t_i−α)). This applies equally well to the moved heights, because their x coordinate is unchanged. The projective linear transformation has one common determinant factor −1 for all four-volumes. Normalizing each point by t_i−α contributes one negative sign precisely for labels among the first k. Reordering these k labels from the start to the end gives parity (-1)^{m(4−m)} on any four labels with m among those k. Because m(4−m)≡m mod 2, the sign change of the ordering cancels the (-1)^m normalizing signs. Thus every sorted homogeneous determinant's relative sign (which is what identifies the two outliers) is preserved under cyclic recut, with at most a global sign reversal. A full reversal of label order also preserves relative signs (four-label reversal has six inversions).

Consequently all cyclicly wrapping patterns classified in the earlier Plücker theorem are obtained by these explicit projective recuts of real rational constructions. The argument concerns **orientation signs**, not invariance of Euclidean ball traces under projective transformations; no such invariance is asserted or used.

## 5. Complete independent real-coordinate replay at n=13

The generated coordinate stock for each of the 91 classified pairs is included in coordinates.json. Each rational point is written as a homogeneous integer row (D,X,Y,Z) with D>0, denoting the actual affine coordinates (X/D,Y/D,Z/D), so signs of four-row integer determinants agree with signs of affine normalized determinants. For recuts with half-integer α, use the explicitly integral row (2t_i−t_{k−1}−t_k,2,2y,2z) and multiply it by −1 if its first entry is negative.

realize.js constructs all coordinates from pairs.json using the cluster templates and rational recuts, and checks signs by direct Laplace determinants. verify.js independently reads the complete archived coordinate rows, constructs the expected window pair list from the classification, and uses fraction-free Bareiss determinant elimination instead of Laplace expansion. It checks all 65,065 actual increasing four-volume determinants of all 91 stocks (1,183 rational sites total) with every sign strict and exactly the specified two flips. It also checks every classified pair occurs exactly once. Results: 13 near-right, 13 near-left, 13 overlap-two, 13 overlap-one, 39 disjoint-window patterns. All checks pass. This is actual rational orientation realizability, not an assertion inferred from abstract Plücker feasibility.

**Scope:** all classified two-flip sign patterns are realizable as real affine configurations for n≥9; the n=13 audit covers every one. The earlier GP sign classification for n=7,8 is not promoted to a full realization claim here (the recut argument used an outside label to the window union). Neither point orientation nor projective equivalence determines ball traces; any subsequent safe-five conclusion needs a valid additional geometric or finite necessary-conflict argument. No unrestricted H16 result is claimed.
