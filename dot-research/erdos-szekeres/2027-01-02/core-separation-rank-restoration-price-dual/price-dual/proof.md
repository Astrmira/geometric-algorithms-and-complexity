# Exact singleton price characterization of the one-isolated-side parent pin

This is a direct path-dual reduction, not a new mass bound. It removes the arbitrary positive-cost interaction from the hard one-side-isolated subfamily and reduces its half-mass target to a geometric rank-sum inequality.

## Setting

Use the true parent a,b pin with all interior in one side, low p,q,r and two high pockets, p source/q middle/r sink, right high pocket all isolated and left has at least one nonisolated high. Previous proven structure ensures **the whole actual stock before r is compatible in the a,r chart**, H_ar=3, while H_ab≤4 and r is last interior, fee t_r=1, H_rb=2. The result below in fact uses only these geometric statements, not detailed middle graph. Keep all actual geometry fixed. Local anchors are a,r, with every original point strictly between retained (including p,q and all highs).

For i<r let alpha_i=H_ai−2 (identical full and local because original x-interval unchanged); define beta_i^loc=H_ir−2 and beta_i^g=H_ib−2. Let h_i^loc=alpha_i+beta_i^loc, h_i^g=alpha_i+beta_i^g, Delta_i=beta_i^g−beta_i^loc. All H_ij with i,j<r are identical in the local and parent stock. Fees of all i<r can be arbitrary nonnegative integers (positive high/low in this application), and t_r=1.

## Theorem

The true parent paid path budget G_ab≤2 if and only if, for every interior i<r,
   t_i ≥ max(h_i^loc−1,h_i^g−1).                         (1)
This does not assert that a particular fixed collection of chosen low E/S labels extends to each price vector; it is an exact characterization of the actual pinned G≤2 condition, independent of labels. In our application the preexisting low pair margins are geometric and continue to hold; (1) gives an exact relaxed feasible set for all such pinned high fees.

## Necessity

Parent singleton selected path (i) has score 1+h_i^g−t_i, so t_i≥h_i^g−1. Every local paid path a,J,r can be transformed to parent a,J,r,b by paying r and appending its last connector H_rb−1=1. This exactly cancels its fee1, and all other connectors unchanged, so their scores are equal. Consequently G_ar≤G_ab≤2; applying its singleton path bound gives t_i≥h_i^loc−1.

## Sufficiency

By local compatibility, the established hull-chain inequality for all original i<j<r gives H_ij≤beta_i^loc+alpha_j. For any nonempty local written path J=(i1,...,ik), its exact paid score equals
  1 + sum_(i in J)(h_i^loc−t_i)
    + sum_(consecutive i,j)(H_ij−1−beta_i^loc−alpha_j).
Each pair summand ≤−1. By (1) each first summand h_i^loc−t_i≤1. Hence local nonempty score≤1+k−(k−1)=2; empty local score H_ar−2=1. Thus every parent path that pays r also has score≤2 by cancellation above. (For J empty before r, the same cancellation applies.)

For a parent nonempty written path that does not pay r, still list J=(i1,...,ik), all before r. Its only difference from the local path is the terminal connector to b instead of r, adding Delta_last. Therefore it has score at most
  2 + sum_(i in J)(h_i^loc−t_i−1) + Delta_last.
All terms in the sum are nonpositive, and the last one plus Delta_last is h_last^g−t_last−1≤0, again by (1). Hence score≤2. Empty parent score H_ab−2≤2 by the assumed geometry. This proves sufficiency.

## Consequence for the original geometric extremal target

Under fixed geometric role structure and fixed low fees t_p=t_q=1, assuming the original table exists, they already satisfy (1). Reduce each high price to
  m_i=max(2,h_i^loc−1,h_i^g−1).
The entire parent budget remains ≤2 by sufficiency and all high weight weakly increases. In fact every componentwise minimal feasible pinned high price vector with threshold 2 is exactly m. No optimization of pair costs, path couplings or introduction of more expensive high prices is required for the extremal case.

Therefore a sufficient and necessary true pinned mass statement over this geometry family is
  sum_(high i) 2^(−max(2,h_i^loc−1,h_i^g−1)) ≤ 1/2.
The current known 5/8 theorem bounds that same geometric rank-price sum. Right rank extension gives h_i^g≥h_i^loc+1 for every right high. Left high may legitimately have both ranks below t+1 in a way not repaired by a single pair price restriction. This characterization explains the genuine negative pair-overlap controls. The desired 1/2 geometric inequality remains open in general.

The statement is also a reusable exact dual reduction for any parent whose last paid optional boundary point has fee equal to its outgoing connector and whose preceding stock retains the stated compatible H-chain inequality.

## Exact replay

Independent native script starts from 48 supplied actual eight-point seed pins and performs strict physical high clones through sizes 9,10,11,12, retaining true role/low margins and an actual local R cross pair. Final 2,000 stocks. For all 18,000 interior rank-price comparisons the explicit componentwise minimum fees were jointly feasible (actual full parent paid-path DP); among them 13,734 high fees above two each failed when lowered by one alone. An independent arbitrary greedy coordinate order exactly recovered the vector in all 2,000 stocks. Maximum observed high mass at these true price minima was 1/2, not a general proof. This native replay reproduces the stocks from the fixed seeds without external files.

Replay reproducibility note: the final verifier uses a deterministic explicit Fisher–Yates permutation rather than an invalid random comparator passed to sort. The exploratory old comparator generated different physical clone branches in different engines (old counts 13,825/13,973). The updated fixed-seed replay yields 13,734 one-fee-lowering failures; all stock counts, comparisons, exact-equality outcomes and maximum measured mass are unchanged. This is a sampling implementation correction, not a mathematical theorem correction.
