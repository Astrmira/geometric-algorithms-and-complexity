# Multi-block scaled-even star query via external ordinary/even net ranks and parity branching

A nonlocal conditional extension of the single-root low-rank fixed-blossom theorem. Multiple large star blocks can be solved together without forcing a common global hub or enumerating every crossing edge count. The integer interface is the **net divergence image** of external ordinary and even directions, with a parity branch only on the ordinary net coordinates. Actual block conservation is retained exactly. No universal favorable partition or low rank is promised.

## 1. Actual block decomposition and two external image lattices

Require an exact verified old Boolean affine-bank count query, after complete-coin grouping and all signed lower-bound shifts, in actual integer graph divergence coordinates. Each direction is either ordinary incidence b_j or twice incidence 2b_j, each with independent integral box [0,S_j]. All affine offsets and old-menu dependency coordinates must be included in this verified representation. Zero directions can be independently backfilled. Restore omitted vertex divergence by zero-total conservation on each full graph component; if independently supplied total inconsistent, reject.

Supply a partition of actual graph vertices into disjoint blocks B_1,…,B_s, each with designated root. Retain internally only:
- ordinary directions whose endpoints both lie in the same block;
- doubled directions incident to that block's root (aggregate signed parallel intervals into their exact star group; absent star edge means fixed count zero).
All crossing directions of either type, plus all remaining internal nonstar doubled directions, are designated EXTERNAL. Retained block systems now have only star-even cores. The blocks need not be connected on their ordinary graph, nor have any actual star direction at a leaf; the earlier exact degree elimination with width-zero star interval covers this.

Let B_1^ext denote the unscaled incidence matrix of all external ordinary directions, with actual count vector f_1∈[0,U]_Z. Let B_2^ext denote unscaled incidence of all external doubled directions, q_2∈[0,C]_Z. Write their images as

    h_1=B_1^ext f_1,    h_2=B_2^ext q_2.

For each external graph, choose its actual spanning forest incidence basis K_i of rank r_i. These columns form a primitive integer basis of its componentwise zero-sum divergence lattice, because any actual edge incidence is the signed sum along its forest path. Thus every integral external count vector has unique integer net coordinates z_i with h_i=K_i z_i. Conversely if h_i=K_i z_i at integer coordinate z_i and the corresponding real external flow box is feasible, integral bounded flow exists by TU incidence. This allows us to postpone individual external counts to final backfill; no generic factorization of the bounded image into a primitive box is assumed. Empty external graph has rank zero and vacuous variables.

## 2. Ordinary-net parity branch and exact per-block target

Enumerate the 2^{r_1} binary residues σ∈{0,1}^{r_1} of the integer ordinary-net coordinates. Write

    z_1=σ+2y_1,    z_2=y_2,

where y_1,y_2 are intended integer with arbitrary signs, not tied to raw individual arc residues. For a fixed branch the residual target on vertex set of each block is the restriction of

    b(y)=d−K_1 σ−2K_1 y_1−2K_2 y_2.

The full actual residual target must have zero total within each block, since every retained block direction is internal. Impose explicitly the linear equations Σ_{v∈B_l} b_v(y)=0 for every block. These are essential: overall graph total zero is insufficient when ordinary or even directions cross blocks. No root equation is dropped without this exact per-block conservation.

At each nonroot vertex of a block, eliminate its sole retained doubled star count as in the previous theorem. Its ordinary retained divergence must lie in the actual parity interval determined by b_v(y) and its signed star capacity. Translate to token degree by adding incoming retained ordinary capacities. The upper and lower degree requirements differ by a fixed even number, twice the star capacity; use the un-clipped affine endpoints (physical token degree nonnegative and bounded inherently). At INTEGER y the parity of every degree is fixed by d−K_1σ, independent of y. The root token parity is determined by total tokens of the retained ordinary arcs in that block minus the nonroot prescribed parities; it too is constant across integer y. Its interval is the actual fixed root token incidence range clipped to that parity. If a block has no vertices other than its root, its residual conservation and trivial token constraints are handled exactly. A missing star direction simply gives a parity interval of width zero.

Construct a compact capacitated b-matching graph for each block: one ordinary arc token vertex of exact degree its actual capacity, edges to tail/head with that same capacity, each leaf exact affine upper degree and constant triangle absorber of unused parity quota, root fixed token degree/absorber. This is the exact prior star token construction. At any fixed integer y satisfying block conservation, feasibility of each graph is equivalent to original retained counts on its block, with exact backfill. Degree right-hand sides in each gadget shift by even integer linear functions of y. Therefore every capacitated blossom parity index equals the branch's fixed base parity, irrespective of integer y. Negative degree upper requirements imply infeasibility; no data-dependent clipping that changes linear formulas is needed.

## 3. One lifted rational polytope per parity branch

For a fixed σ, build one bounded rational system in real y=(y_1,y_2), external real count vectors f_1,q_2, and real capacitated matching multiplicities x_l for each block. Include:
- actual external boxes and linear image equations B_1^ext f_1=K_1(σ+2y_1), B_2^ext q_2=K_2 y_2;
- explicit per-block conservation above;
- each block's matching capacities, affine exact degree equations, and all blossom inequalities from its fixed branch parity index family.

At fractional y, this is just a rational relaxation with fixed blossom indices: we do not assert matching integrality for fractional degrees. Strong separation is exact polynomial: first explicit equations and bounds, then each independent block's fixed-parity split-graph blossom separator proved earlier. The latter uses the actual x and capacities as half-edge weights and actual fixed parity of the branch, not presumed parity of fractional degrees. A violation in any block is a genuine separating inequality of the combined system. If a block's fixed total required degree parity is odd, no integer y can solve that branch; reject it. For other branches the split graph odd-vertex set is even.

The projected body on y has dimension at most r=r_1+r_2, and polynomial vertex/inequality bit bounds as earlier: external q,f and matching multiplicities are bounded in their explicit boxes; independent K_1,K_2 then bound y rationally via polynomial-bit inverses. The number of blocks at most the number of actual vertices. All LP separation and exact linear optimization cost polynomial in explicit input bits, with no per-capacity-unit expansion. If affine dimension smaller, exact hull equations and integer affine lattice reduction apply as in the DPV addendum.

**Exact integer equivalence.** If original complete-coin query has a valid integer answer, its actual external ordinary net coordinates have one enumerated parity branch; putting half-shifted y_1 and y_2 integral, and its actual external counts and block matchings, makes the corresponding system feasible. Conversely suppose that system has an integral y. Both external image targets are then integral. Their separate ordinary incidence-box real systems admit integral count solutions by TU. Per-block residual target depends only on these net coordinates, not which external count witnesses chosen. Each block's actual matching prescribed degrees are integral with the correct fixed parity; all true capacitated blossom constraints satisfied. Hence choose an integral block b-matching, recover ordinary retained counts, then each star count by its parity interval. All these choices can be made independently at the fixed net. Combining gives a genuine integer solution of every original actual vertex equation and original count box, with no duplicate crossing-edge use (each external direction has one global count). Restore signed parallel aggregation and exact complete-coin old Boolean bits, verify full original query and all offsets/dependency equations. This proves equivalence of the original integer query to the union of lattice points in these 2^{r_1} projections.

For any fixed r, the previous exact fixed-dimensional linear-optimization-oracle theorem (Lenstra §2(d), §5) gives polynomial decision/backfill on each branch. More generally the primary Dadush–Peikert–Vempala Theorem4.7 strong-separation lattice feasibility algorithm, after exact lower-dimensional affine lattice reduction as previously established, gives exact expected time

    2^{r_1} · 2^{O(r log(r+2))} · poly(input bits).

This is just 2^{O(r log(r+2))} polynomial bit, since r_1≤r. Sum expected times across all branches bounds expected completion; cap total at four times a valid upper bound for one-sided randomized decision, accepting only verified original witness. Timeout is UNKNOWN for exact proof mode, or rejection for one-sided decision. If every branch finishes lattice-infeasible, original query exact NO follows. Conditional quasipolynomial time when r=O(log² explicit input bits/loglog input bits), no universal small-r claim. If only fixed-rank theorem needed, no randomized machinery necessary.

## 4. Mechanical partition acquisition and strict rank advantage

A simple actual candidate partition not requiring source labels: take the connected components of the graph of doubled directions (all vertices, including isolates). In each component choose the root minimizing rank of remaining nonroot doubled edges, via the previous actual root enumeration. Retain its star, classify nonstar doubled as external, and all ordinary directions crossing these components as external. Then r_2 is the sum of extra image ranks across components and r_1 the incidence rank of the ordinary crossing graph. Both computed from actual components and spanning forests. This candidate can be compared with the single-global-root partition, or any other verified supplied partition, by their measured r; no optimal partition or universal improvement claimed. If the full complete direction graph has disconnected components, one can solve those separately.

For strict parameter separation, take two disjoint stars with n≥3 leaves each. All star edges doubled, root→leaf, count capacity one. Within each leaf set optionally add an ordinary directed cycle (capacity one each). Add one ordinary directed bridge between a leaf of the first star and a leaf of the second (capacity one); no doubled edge joins stars. The actual union graph is connected. Use the supplied explicit simplex chart with one coordinate per direction, potential map with one global root pinned, injective by union connectivity. Request zero-offset target obtained by taking all doubled star counts one, ordinary internal cycle counts zero, bridge count one. This is a genuine integer query witness (not a hard case). All directions retain their actual distinct endpoints and complete singleton groups.

Any single global candidate root leaves one entire doubled star as nonroot extra edges, hence extra rank at least n. Choosing a root at one star center attains n (the other star's rank), so the previous global root modulator grows linearly. The even-component partition instead retains both stars, r_2=0, and only the ordinary bridge external with rank r_1=1. The per-block conservation equations force its actual flow to one for this target; the parity branch is correspondingly determined, and exact internal token systems solve. This illustrates strict measured parameter advantage, not an arbitrary runtime lower or hard-instance challenge. More than one crossing edge may be included if their net image rank remains small; nothing depends on the numerical edge count capacities except their binary bit size.

The known classical hard parity-flow graph with even components themselves disjoint stars may have many ordinary crossings and does not guarantee low r_1. Thus this composition does not incorrectly solve arbitrary parity flows by independent star blocks: all crossing ordinary counts are globally coordinated through their actual net coordinates and block sum equations.

## 5. Scope

The theorem is an exact algorithm on a supplied verified graph-direction integer bank with a chosen block-star partition and measured low total external image rank. Old-menu evaluation completeness, all affine offsets, actual graph orientation signs, actual capacity translations, and the final binary backfill remain essential. No universal partition acquisition bound, good root/extra rank for arbitrary source formula, physical native compiler, fixed-gap inference, or arbitrary NP inclusion is asserted.
