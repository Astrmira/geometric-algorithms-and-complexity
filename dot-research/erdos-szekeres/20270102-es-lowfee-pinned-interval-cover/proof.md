# Structural pinned-interval cover certificate for arbitrary low-fee deficiency

This composes proved actual pinned bounds into a uniform sufficient condition for arbitrary high fees, not a general resolution of the weighted ES inequality. A fixed numerical table's mass is of course trivial to sum; the point of the certificate is to bound *all legal assignments of high fees* using only the true geometry and fixed low labels, and to identify structural regions still lacking a proof.

Let L denote the nonempty set of low points (fees zero/one), with E,S from a full legal actual table, and δ=D+1−W_L. The N=1 coefficient defect bins satisfy total deficit 2δ. Partition high points into their nonempty actual x-gaps between consecutive low points and before/after all low points. List occupied gaps 0,...,g−1. All intervals below have low points as finite boundaries, so they contain entire occupied gaps and no partial ones.

## 1. Upper bounds for true anchored intervals

For any two low anchors a<b, consider the complete actual stock of points strictly between them; write M=E_b−S_a. The pinned true path budget G_ab≤M−1 follows by summing all original pair inequalities for the paid path between a and b. The anchor costs are not paid in this definition. Include any of the following certified bounds U_I on total interior weight:
* M=2: G≤1, and the proved nested projective Kraft bound G1 gives U=1.
* M≥2 and H_ab=3: the earlier product-prefix rectangle bound says sum 2^{−h_p}≤1 with h_p=H_ap+H_pb−4. The singleton pinned constraint gives 1+h_p−t_p≤M−1, hence t_p≥h_p−(M−2) and U=2^(M−2). This includes nested G2 at M=3.
* M=3 and actual points on both sides of the anchor chord: apply the established mixed-side G2 pinned theorem to give U=2. We do not use it for same-side nonnested H_ab=4.
* For initial interval before low b with E_b=1, or terminal after low a with F_a=1, the proved one-sided budget-one result gives U=1, by summing the legal rank inequalities along any selected path. Zero endpoint budget implies no actual nonempty interval. If D=0, the whole ordinary stock already satisfies total ≤1 by main path_dual.md's ordinary Kraft theorem; include the whole interval with U=1.

All imported scopes are precisely the earlier G1/compatible/mixed-side G2 and one-sided G1 theorems. For an actual fully legal stock every U dominates the full weight inside that interval, including low labels. Subtract the known low mass strictly inside I, writing c_I=U_I−W_low(I)≥0. Then its high mass is ≤c_I. This bound is independent of the detailed higher fees.

## 2. Weighted and integral covering certificate

Each interval I with at least one occupied gap has a consecutive range of such gap indices [l_I,r_I]. If nonnegative numbers λ_I cover every occupied gap, i.e. sum_{I:l_I≤k≤r_I} λ_I≥1 for each k, then
  W_high ≤ sum_I λ_I W_high(I) ≤ sum_I λ_I c_I.
Thus if the last sum≤δ, the full weighted inequality holds uniformly for these geometry and low labels.

The optimum linear cover admits an integral solution: its incidence matrix has consecutive ones in each column. For any subset of rows, assign alternating signs in row order; every consecutive interval intersects a consecutive sublist, so each signed column sum belongs to {−1,0,1}. The usual total-unimodularity criterion gives TU, also after adding individual lower/upper bound rows. Since costs are nonnegative, coefficients can be restricted to 0≤λ≤1 without weakening any covering constraint. The integral RHS and bounded polytope give an integral optimum whenever feasible.

No LP software is required. Let dp[k] be the minimum cost of a sequence of chosen intervals whose union covers the prefix of occupied gaps [0,k−1]. Initialize dp[0]=0; for every interval containing k (l≤k≤r), update dp[r+1] by dp[k]+c. This is a DAG (r+1>k). Each transition extends covered prefix. Conversely in any integral cover, choose an interval containing the leftmost still uncovered gap and repeat until all gaps covered; selected intervals are a subset of the cover, and nonnegative costs guarantee no worse cost. Hence dp[g] is exactly the optimal cover value.

## 3. General isolated-defect family

If every nonzero defect is one unit and no two defective bins are adjacent, every occupied gap has the local half-mass certificate described in es-one-low-defect-single-pocket-weighted:
* Jump between successive low levels by one has at least one defective endpoint; exactly one is defective and the other saturated, permitting an expanded G1 pin containing an additional fee-zero/one point (or the stated one-sided boundary variant).
* A larger jump has every strict intermediate bin defective, so isolation forces jump exactly two. A deficit-one empty intermediate bin forces the preceding low fee zero; the following bin is nondefective and supplies the second low point, or a budget-one terminal anchor.
* Exterior gap has defect at the corresponding edge bin, necessarily deficit one, and neighboring bin saturated, so the two-anchor one-sided proof applies.

These enlarged intervals contain their own high gap; any extra actual high points would only strengthen the local upper. The proofs are local and do not require that other high gaps be empty. In particular every occupied gap has mass≤1/2. If the number of occupied gaps is at most the number of defective bins (e.g. each isolated defect is used by at most one gap), then W_high≤|B|/2=δ. This establishes the original weighted inequality for arbitrarily many defects, arbitrary D and arbitrary higher fees in this geometric family. The cover certificate can also succeed with some adjacent defects or multiple gaps per defect, but no claim of universal success is made.

A real same-side G2 double-pocket with only one defect may not be certified: separate nested G1 intervals can leave combined residual one rather than the necessary half, and its expanded H_ab=4 pin is outside our imported G2 scope. This is the existing joint-coupling obstruction, not a weighted counterexample.

## 4. Exact replay

4,172 true integer GP full legal stocks with both low/high labels, n=3..12 and random costs in 0..7. The script recomputes minimal D and actual ranks, evaluates each available known interval bound, verifies its true interior mass does not exceed it, and checks the DP against a separate mask-cover DP for at most six occupied gaps. The 5,589 available charged intervals and 8,969 occupied gaps all verified. Exactly 564 complete covers attained the defect budget; 71 isolated-family cases (5 having multiple defects) all certified. 3,301 cases had no available complete cover; these are method noncoverage, not weighted violations. Remaining finite covers may exceed the permitted budget and are not claimed proofs. Seed 123→4036217756.
