# A3 padding the convex residual price to every stock size n>=9

## 1. Statement

The exact nine-site finite result in A3-convex-nine-site-admissible-crossing-premium gives a strictly convex stock with residual length ratio >1.4213, and all-pair-distance-distinct integer variants with ratio >1.284. This note proves that both thresholds are available at **every n>=9**, not only at one finite stock size. The construction uses forced-neighbor convex microchains and a two-way cost-preserving contraction. It does not extrapolate the numerical value as a sharp global constant.

Use the strongest stock's coordinates
 0=(22000,27000), 1=(-34011,48912), 2=(-87822,36348),
 3=(-87825,36347), 4=(-114004,-23265), 5=(-117144,-34872),
 6=(-53000,-46000), 7=(21000,-47000), 8=(81474,-2103).
For the generic version replace site 7 by (21001,-47000). The exact finite certificate of the earlier nine-site package proves the tied residual optima U0={24,36}, C0={26,34,46}, and the generic optima add edge 67 to both. None of these residual witnesses uses site 5. In both stocks all rows at source 5 are paid by its forced neighbors 4 and 6. The only repeated distance in the tied base is |07|=|67|, which does not involve 5; all pair distances in the generic base are distinct.

For any fixed n>=9, set m=n-8 and replace site 5 by a small ordered convex chain of m sites converging to it. If the displacement tends to zero, the new unrestricted and plane residual optima converge separately to the original residual optima. Thus in each size the strict thresholds follow by taking a sufficiently small physical chain, and they also hold on a sequence of increasing sizes.

## 2. Explicit convex microchain and all forced edges

Let p denote old site 5, v=(1,-1), w=(1,1), and t_j=j(j+1)/2 for j=0,...,m-1. Define new successive sites
              z_j = p + delta t_j v + delta^2 t_j^2 w,
with delta>0 arbitrarily small for each fixed m. These are inserted in the cyclic order between old sites 4 and 6. All other old sites remain fixed.

For every other old site q, det(v,q-p)=(q_x-p_x)+(q_y-p_y)>0, checked directly on the coordinates. Thus the oriented line in direction v is a strict support direction at old site 5. Every triple with one new site and two other old sites retains its original positive orientation as delta->0. Every triple with two new sites and one old site has positive leading determinant delta(t_j-t_i)det(v,q-p) after cyclic ordering. Every triple contained entirely in the chain has determinant
      delta^3 det(v,w)(t_j-t_i)(t_k-t_i)(t_k-t_j)>0
for i<j<k. Hence for sufficiently small positive delta the full new stock is strictly convex.

The adjacent chain gap lengths to leading order are sqrt(2) delta j for gap j, strictly increasing. For fixed m and small delta, each chain site other than the first has the preceding chain site as its unique nearest neighbor (nonadjacent gaps have strictly larger leading lengths, and all old-site distances stay positive). The first has its next chain site nearest if m>1. So every adjacent chain edge is forced.

The old nearest choices at all sites other than 4,6 and the replaced 5 are unchanged; no such old site had 5 nearest. In the tied stock, the nearest tie at 7 is preserved because both old endpoints 0,6 stay fixed. Old sites 4,6 had 5 as unique nearest, and their nearest new clone is respectively z_0 and z_{m-1}: the leading variation of squared distance to z_j is -2 delta t_j (q-p) dot v, strictly increasing for q=4 and decreasing for q=6. Thus exactly the old forced edges not involving 5, the two new attachments 4 z_0 and z_{m-1} 6, and all adjacent chain edges constitute the new forced union F'. For m=1 this is simply the original stock. Under the contraction z_j -> 5, F' maps onto the original forced union F (chain edges become loops).

## 3. All old and new rows paid by the lifted witnesses

For clarity, the exact scalar projections (q-p) dot v and a corresponding strict improving old forced neighbor at source 5 are:
 q=0: 77272, helper 6;
 q=1: -651, helper 4;
 q=2: -41898, helper 4;
 q=3: -41900, helper 4;
 q=4: -8467, helper 4;
 q=6: 75272, helper 6;
 q=7: 150272, helper 6 (150273 for the generic variant);
 q=8: 165849, helper 6.
Every listed comparison is strict on the given integer stock, and the signs mean that a target with negative projection is improved by old neighbor 4, and a target with positive projection by 6.

Lift both exact original optimum witnesses by keeping their residual edges unchanged and taking F' in place of F. For an original source other than 5 and any original target, its former strict progress comparison either is unchanged or uses old helper 5 (only through a forced attachment at source 4 or 6), in which case the corresponding new forced attachment preserves the strict improvement for small delta. For a target replaced by any clone, the former strict improvement to 5 similarly persists, uniformly over this fixed finite chain.

For a clone source z_j and any old target q, the squared-distance change when moving one step along the increasing chain is -2 delta (t_{j+1}-t_j)(q-p) dot v+O(delta^2). A clone therefore strictly improves toward the chain direction given by the nonzero projection sign. At the extreme clone in that direction, it uses the new forced attachment to old site 4 or 6, whose strict old comparison was listed above and persists by continuity. For a target that is another clone, adjacent steps toward that target strictly decrease the distance by the leading delta|t_j-t_k| term. This handles every ordered row involving new sites. Since all new forced chain edges and attachments are consecutive hull edges, the lifted plane witness remains plane. (Every other old chord is unchanged.) Accordingly
            U'-W0' <= U-W0,       C'-W0' <= C-W0.

## 4. Lower bound by genuine contraction, including planarity

Consider any expanded feasible graph G'. Identify all clones with old site 5, retain other labels, discard loops and merge duplicate pairs. Call the projected graph G. It contains F by Section 2.

For every original source s other than 5 and original target t, choose its actual representative target t' (if t=5, any clone). Some neighbor in G' strictly improves this row. The neighbor projects to a label different from s because s is not cloned. If that comparison uses no clone, it is unchanged. If it uses a clone, the limit is a strict original comparison unless old distances involving 5 are equal. Those equalities do not occur in either base stock; in the case the helper and target both project to 5, the target distance is zero and is strictly improving. Thus every possible actual improvement at such a source projects to a genuine strict original improvement for sufficiently small delta. This can be made uniform over all possible edges and targets at the fixed expansion size, regardless of which G' was bought. Every row from the remaining original source 5 is already paid by original F, present in G. Hence G navigates.

If G' is plane, then G is also plane: a proper crossing between two distinct old chords with disjoint endpoints would survive for every sufficiently close choice of representatives of any cloned endpoint (strict orientation signs). This contradicts planarity of G'. No assertion is needed about chords that now share old endpoint 5, since common endpoints are allowed.

Let eta=max_j ||z_j-p||, or any upper bound on it. Each distinct residual edge of G has a preimage bought residual edge in G', because F' maps only to old forced edges or loops. Choose one such preimage per old residual edge; they are distinct. Edges not incident to old 5 have the same lengths as their preimages; each edge incident to old 5 differs by at most eta. There are at most eight distinct old edges incident to 5, so, with nonnegative residual costs,
                 cost(G'\F') >= cost(G\F) - 8 eta.
The contraction just established yields
       U-W0-8 eta <= U'-W0' <= U-W0,
       C-W0-8 eta <= C'-W0' <= C-W0.
In particular the new residual ratio is bounded below by (C-W0-8 eta)/(U-W0), which tends to the strictly certified old ratio. The microscopic forced edge price itself does not need to be subtracted approximately; the lower argument accounts for the actual forced union exactly.

For the all-pair-distance-distinct version, choose the generic base and, if necessary, an arbitrarily smaller independent rational perturbation of the m clone sites. All finite strict comparisons, convex orientations, nearest choices, strict gaps and lifting/contraction conditions persist. No equality involving a clone is unavoidable: the equality of squared lengths of two distinct pairs is a nonzero polynomial in the independent clone coordinates unless both pairs are unmodified old pairs, whose distances are already distinct. Avoid their finite union of zero sets. This yields strict all-pair-distance distinctness and unique nearest choices on every expanded stock.

## 5. Exact physical replay

The standalone integer replay uses chain parameters delta=1/(10000 m^2), scales to exact integer coordinates, and uses still smaller deterministic perturbations for the all-pair-distance-distinct banks. It tests both base types at m=1,2,3,5,10,20,40,80 (n up to 88). It verifies the forced union exactly rather than assuming preservation of nearest ties. Every complete lifted U and C row is checked, every possible improved comparison at an un-cloned old source is checked after mapping, and every old proper crossing is checked against all choices of expanded representatives. The sum of length errors is bounded by eight times the maximal rational L1 displacement, which bounds Euclidean displacement; original optimum lengths are enclosed by exact integer square roots.

All 16 actual expanded stocks pass: 450 sites, 263,558 strictly positive triple determinants, 468 nearest-row checks, 426 forced edges, 292 strict chain-gap checks, 5,701 exact distinct pair-distance controls on the generic stocks, 45,608 full lifted rows, 156,622 exact projected improvement checks, 19,152 proper-crossing persistence checks, and 32 length controls. Every tied bank's exact lower ratio exceeds 1.4213 and every generic bank's exact lower ratio exceeds 1.284. These finite replay sizes do not replace the arbitrary-m small-delta proof.
