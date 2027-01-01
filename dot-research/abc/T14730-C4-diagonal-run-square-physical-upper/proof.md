# Diagonal-run square packing: sharper universal bounds for the worst conic palette constant

**Theorem 1 (arbitrary contiguous interval partitions).** Let a_0<...<a_m, b_0<...<b_n be real breakpoints of two interval partitions, with m,n≥1. For cells 0≤i<m, 0≤j<n put W_ij=(a_i+b_j,a_{i+1}+b_{j+1}). Any pairwise-disjoint subfamily of these open intervals has cardinality B satisfying
4B ≤ (m+1)(n+1).
For odd m,n this is exact in the unrestricted partition class. In particular, it is a stronger upper than the earlier triangular-grid 1/3-density bound.

**Theorem 2 (physical consecutive-gap partitions).** In addition, suppose successive interval widths A_i=a_{i+1}−a_i and B_j=b_{j+1}−b_j satisfy the strict inequalities
A_{i+1}<A_i+A_{i+2},  B_{j+1}<B_j+B_{j+2}
whenever all three widths are defined. Then any disjoint subfamily has packing size B_* satisfying
4B_* ≤ (m+1)(n+1) − (m−1)(n−1)/25.                    (1)
This includes every actual interior half-neighbor stock partition, because each width equals the sum of two consecutive positive parameter gaps. The result is deterministic and does not require generic lengths.

Consequently our universal compact/noncompact conic worst quadratic coefficient C satisfies the improved rigorous interval
11/162 ≤ C ≤ 3/25 = 0.12.
This is not a determination of C. The earlier 1/6 upper is superseded; even the intermediate unrestricted interval-partition upper 1/8 is not sharp for physical guard widths.

## 1. Exact run-square injection

Identify a packing with its selected grid cells. Join selected cells (i,j) and (i+1,j+1), and decompose into maximal consecutive diagonal runs. A run R of length ℓ starting at (p,q) has selected intervals whose upper endpoint exactly equals the lower endpoint of the next selected interval. Its union is the complete real open hull (a_p+b_q,a_{p+ℓ}+b_{q+ℓ}) with only ℓ−1 interior points removed. Associate to R the closed index square
S_R=[p,p+ℓ]×[q,q+ℓ].

Different selected runs have hulls with disjoint *interiors*: a nonempty interval of overlap would contain a point avoiding both finite deleted endpoint sets, contradicting original disjointness. If two run squares intersect, their integer-coordinate upper corner is componentwise at least the other lower corner, in both directions. By strict increase of the breakpoints, the two real hulls overlap in interior, except when one run's upper corner equals the other's lower corner in both coordinates. In this exceptional case the end selected cell and the next start selected cell are successive diagonal neighbors, hence belong to the same maximal run. Thus different closed index squares are disjoint.

Because their coordinate bounds are integers, disjoint closed index squares are separated by a gap at least 1 along at least one coordinate. Enlarge each by 1/2 on all four sides, forming squares of side ℓ+1 with pairwise-disjoint interiors. All fit in the index rectangle [−1/2,m+1/2]×[−1/2,n+1/2], of area U=(m+1)(n+1). These are ordinary grid-unit squares after a common translation by (1/2,1/2). Therefore
U ≥ Σ_R (ℓ_R+1)² ≥ Σ_R 4ℓ_R=4B.
The second inequality is the identity (ℓ+1)²−4ℓ=(ℓ−1)². It proves Theorem 1.

Sharpness for m=2r−1,n=2s−1: take widths 1 on all odd-positioned intervals, with intervening A-widths 9 and intervening B-widths 10r−1. Selected narrow intervals start at 10i (i=0,...,r−1) and 10rj (j=0,...,s−1); the r·s sum windows have distinct starts spaced by at least 10 and width 2, so achieve (m+1)(n+1)/4. These arbitrary widths need not be realizable as physical neighbor guards.

## 2. Three forbidden four-cell configurations from the physical widths

Use any two rows of selected cells with respective indices i and i+2; suppose each has two selected columns separated by 2, with starting column offsets −1,0,+1. All three configurations are impossible. Translation of breakpoint coordinates and indices lets us write row widths as positive a_0,a_1,a_2, satisfying a_1<a_0+a_2, and the relevant column widths as b_t. Here lowercase a,b denote widths only, not the breakpoints of the theorem.

First, if the two rows use identical columns 0,2, same-row disjointness forces b_1≥a_0,a_2, and same-column disjointness forces a_1≥b_0,b_2. The two opposed corner windows can be disjoint only if either a_1≥b_0+b_1+b_2 or b_1≥a_0+a_1+a_2. The first contradicts a_1<a_0+a_2≤2b_1<b_0+b_1+b_2, using b_1<b_0+b_2, and the other is symmetric.

Second, if the first row uses columns 0,2 and the next uses 1,3, same-row disjointness gives a_0≤b_1 and a_2≤b_2. The windows for (0,2) and (2,1) must have (0,2) before (2,1): the other order would require a_0+a_1+a_2+b_0+b_1≤b_0+b_1, impossible. The required first order gives a_0+b_0+b_1+b_2≤a_0+a_1+b_0, that is a_1≥b_1+b_2, contrary to a_1<a_0+a_2≤b_1+b_2.

Third, if the first row uses columns 1,3 and the next uses 0,2, same-row constraints give a_0≤b_2 and a_2≤b_1. Comparing (0,1) with (2,0) and (0,3) with (2,2) forces each first-row window before the corresponding second-row window (reverse upper exceeds first lower by positive row span), hence a_1≥b_0+b_1 and a_1≥b_2+b_3. Now compare (0,3) and (2,0): the first-before-second order requires a_1≥b_0+b_1+b_2+b_3, impossible since a_1<a_0+a_2≤b_1+b_2. The other order requires a_0+a_1+a_2≤b_1+b_2, impossible since a_0+a_1+a_2>2a_1≥b_0+b_1+b_2+b_3. Therefore no configuration is feasible.

Transposing the variables gives the same three exclusions for two columns separated by 2. These exclusions are invariant under reflections of the index grid (in particular, reflecting one axis interchanges the two stagger signs, while reflecting the axis of rows exchanges the two rows). This uses both stagger exclusions, not an assumption of independently reversing physical parameters.

## 3. A local defect must occur in every 3-by-3 index-unit-cell square

Use the enlarged disjoint run squares of §1, translating their grid by a common half unit to integral boundaries. Call a unit cell good if it belongs to an expanded square of side 2, i.e. a run with exactly one selected cell. Its square's lower integer corner is directly the selected cell index after the common translation. Other unit cells are uncovered or belong to a long-run expanded square of side at least 3.

Suppose all nine cells of a 3-by-3 unit-cell block were good. The middle unit cell belongs to a 2-by-2 tile. By grid reflection, its lower corner may be taken to be (0,0) in block coordinates 0,1,2. Consider its top side and right side: the neighboring cells of those two sides inside the block require 2-by-2 tiles that may extend outside the block. Along a side each adjacent tile must begin exactly at the side line (else interiors overlap the middle tile). The two adjacent cells of either side are covered either by one aligned tile or by two staggered tiles. If both sides are staggered, the two tiles extending toward the top-right corner overlap in the top-right unit cell, impossible. At least one of those two sides has an aligned neighbor tile.

By transposition assume the middle tile has an aligned right neighbor with lower corner (0,2), with axes labeled so row is first coordinate. Across the side of the aligned pair, the three cells in row 2, columns 0,1,2 are all good. Their covering tiles must start in row 2 because each lies above a cell of the aligned pair. The three columns are covered by either two tiles with lower columns 0,2 or two with lower columns −1,1: all 2-wide contiguous interval patterns covering three successive column cells have one of these pairs. Combined with the original aligned pair (0,0),(0,2), this is exactly an aligned or a staggered forbidden configuration of §2. Contradiction.

The proof works even if surrounding tiles extend outside the local 3-by-3 block; only their overlap and actual cell indices are used. The finite unit-grid controls also enumerate all 12 complete possible coverings of a 3-by-3 block, independently detecting a forbidden four-tile pattern in each.

## 4. Charging the local defects to exact area slack

Let U=(m+1)(n+1), and let H be the number of uncovered unit cells in the enlarged index rectangle. The exact area identity is
S=U−4B_*= H+Σ_R (ℓ_R−1)².

There are (m−1)(n−1) three-by-three unit-cell blocks wholly inside the index rectangle (zero if m=1 or n=1). Every block meets either an uncovered unit cell or a long-run square by §3. A particular uncovered cell can meet at most 9 such blocks. A long-run square of side ℓ+1 has at most (ℓ+3)² intersecting three-by-three blocks: in each dimension the three-unit start positions meeting at least one of its unit cells number at most (ℓ+1)+2. For integer ℓ≥2,
(ℓ+3)²≤25(ℓ−1)²,
with equality only at ℓ=2.

Counting block incidences, with overcount harmless, gives
(m−1)(n−1) ≤ 9H+Σ_{ℓ≥2}(ℓ+3)²
                ≤25[H+Σ_R(ℓ−1)²]=25S.
Substituting S proves (1).

## 5. Transfer to the actual conic coefficient

For each k-site pattern U from the prior finite-block theorem, its m=k−2 guard intervals have successive widths equal to sums of two positive gaps. The same is true of any second pattern V. Thus for every b(U,V),
4b(U,V) ≤ (k−1)²−(k−3)²/25.
Take the mixture expectation and divide by 2k², obtaining
C_k ≤ [(k−1)²−(k−3)²/25]/(8k²).
As k→∞, the already-proved finite-block law gives C=lim C_k≤(1−1/25)/8=3/25. The lower 11/162 remains the explicit rational mixed motif from that theorem. The circle universality theorem identifies exactly this same C for the full circle, every affine ellipse, parabola, and single hyperbola branch; the upper therefore applies equally to them. References inside this project:
- c4_noncompact_conic_worst_palette_finite_block_variational_v2_final, SHA 77540f331ba2178b1becbb5416538491d214c399dc26e9c0f73908b60faca5e0.
- c4_circle_noncompact_worst_palette_universality_final, SHA 4337d8125e81f82db12761851175885ef513c86c03e4b38e9604c164800bf154.

## 6. Independent exact controls

The standard-library checker constructs 300 arbitrary-width and 300 physical consecutive-gap partitions, with strictly positive rational lengths, forms all actual open sum intervals, obtains their exact earliest-finishing maximum pack, and reconstructs all diagonal runs. It verifies no expanded run-unit-cell overlaps, area injection, the three forbidden motif exclusions and every local three-by-three defect for physical cases, and the final exact integer slack bound. It also tests four sharp arbitrary partition instances and enumerates complete local square tilings for 3-by-3 and 5-by-5 blocks, allowing external tile extensions. No floating arithmetic is used. Results are reproducibility controls for the analytic theorem, not a proof by random sampling.

No external priority claim. These are deterministic window-packing statements for physical consecutive-gap conic coordinates, not unrestricted arbitrary oval trace results.
