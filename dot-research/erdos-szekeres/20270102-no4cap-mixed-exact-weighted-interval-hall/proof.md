# Full mixed-exact lock-routing theorem by weighted interval Hall

## Scope

Consider a finite actual GP no-four-cap stock in legal two-bit normal form, with a weak fee-one zero h_r in every regular row r=0,...,D-1, saturated weak tail h_D,f, and e<=D for all regular vertices (or use the established full tail padding when these hypotheses are preserved). Assume every exact regular vertex q=(y,c), where lambda_q=S_q=y and e_q=E_q=c>y, has its full same-column continuation occupied in each row y+1,...,c-1 up to h_c. Assume no positive-offset S-free/E-gap neutral vertex. Unlike the two independent theorems in ../es-no4cap-single-exact-lock-routing/proof.md, **arbitrary mixed exact offsets (including fee-one peaks) and arbitrarily many exacts per row are permitted simultaneously**.

Then W<=D+1 for this subfamily. This is a new uniform arbitrary-fee theorem under the stated full-column and no-Egap-neutral hypotheses only.

The following proof uses the same initial debt decomposition and real geometric routing as the preceding work, but the final assignment is a finite weighted interval Hall problem, not the previously insufficient pointwise capacity.

## 1. Base assignment and routing

Write beta_d=2^(-d-1). In each row, partition offsets by successive exacts. An exact at d contributes surplus beta_d. If the next exact is at d'>d, assign every intermediate vacancy its own beta, generate one debt of mass beta_j at every intermediate occupied native witness of offset j, and create a debt of mass 2 beta_d' at the next exact itself. These costs sum to beta_d. The last exact uses its complete infinite tail, assigning each vacancy its beta and each occupied slot one beta debt. All these intervals of actual slots are disjoint across source exacts in each row; each immutable actual native witness x, indexed by original (y,b)=(lambda_x,e_x), generates at most one debt, either beta_(b-y), or 2 beta_(b-y) only when x is an exact.

Each debt initially uses its preceding exact anchor q at row y, absolute e=c. The actual full-column equal-e path into h_c is tight and ends with genuine type1, so one can append h_(c+1), giving a true cup of length c+1-y. Put r=c+1. Its lock gives x strictly after h_r, hence b>=r+1, and y<=r-2 since c>=y+1.

At any row r to which this debt is scheduled, retain the invariant: its anchor q is an exact in a row s>=y, with e_q=r-1 and an actual tight extended column cup to h_r; its witness x satisfies x>h_r, lambda_x=y<=s, r<b=e_x. Therefore q→x is actual type2, A_qx>=r.

Inspect row r's occupied initial prefix from offset0 up through k=b-r, stopping at its first missing slot. If any exact p of this row is encountered, use the first one. The true cup from q through h_r and the occupied row prefix to p has length e_p-s: every incoming junction to a true type2 edge cups (no four-cap). If x precedes p, x→p has nonincreasing e and is actual type1 with A=lambda_p=r; thus q,x,p caps. This contradicts E_p=e_p and the saturated-source pair margin. So p must precede x. Its own extended same-column lock implies x>h_(e_p+1), since y<r=lambda_p. Reschedule unchanged debt with anchor p at r'=e_p+1 strictly larger than r and strictly less than b. This procedure terminates since r is an increasing integer below fixed b. No mass, original witness, or multiplicity is changed.

All debts not so rerouted at row r have their inspected prefix free of exacts. They will be paid simultaneously at this row using the next sections. We retain y<=r-2 for all of them regardless of rerouting.

## 2. A real interval of admissible credit sinks for each terminal debt

Let v be the first missing offset of row r (finite since stock finite; v>=1). Write w_j for its occupied prefix 0<=j<v, so w_0=h_r and their actual x order increases with j.

For one terminal debt with witness x and k=b-r, let ell be the first j>=1 with j<v, j<=k and w_j>x if one exists; if none exists and k>=v, set ell=v. If k<v, the equal-e slot w_k has greater lambda than x and MUST follow x (the reverse would be nonincreasing lambda, genuine type2 but equal e). Thus ell always exists, ell<=min(k,v). For each real occupied prefix slot ell<=j<=min(k,v-1), x→w_j has nonincreasing e, hence true type1 with A=r. As q→x has A>=r, the actual turn q,x,w_j caps. The real saturated cup q to h_r followed by row prefix to w_j is tight of length e_wj-s. Consequently E_wj>=e_wj+1. The target is a positive-offset E-gap and by hypothesis is a true double; it provides actual credit beta_j/2.

If k>=v, the vacancy at v is also admissible, with actual credit beta_v. For allocation purposes replace this one vacancy by finitely many virtual sinks of offsets j>=v through the largest k of any debt at this row, each capacity beta_j/2. Their aggregate capacity is <=beta_v. For an individual debt with k>=v permit every virtual offset v,...,k. For k<v no virtual sink is permitted. This creates one contiguous interval [ell,k] of eligible sinks in all cases, each with capacity beta_j/2. Occupied eligible sinks have just been proved actual doubles. Any irrelevant nondouble occupied index, never included in any eligibility interval, can be omitted or given its unused formal capacity (it will never be selected). No virtual capacity is claimed independent of the single real vacancy.

All real sinks are before the row's first exact, if one exists: each debt inspects through k or first vacancy, and would have rerouted upon meeting such an exact. In particular the real vacancy is strictly before any exact, so its credit was not touched by the own-row base allocation. No double credit has been touched by that allocation either.

## 3. Exact local necessary conditions for the witness table of any Hall interval

Fix an interval [a,z] of sink indices. Consider only debts whose complete eligibility intervals lie within it, so each has ell>=a and k<=z. If a>v there are none, since ell<=v. Otherwise a<=v and w_(a-1) is a true occupied prefix vertex. The release condition ell>=a means every selected witness occurs strictly AFTER w_(a-1) in actual x order. (Equality impossible by different lambda.) For each original origin y<=r-2 and offset k in [a,z], write m_yk=0 if no selected debt, 1 if its mass is beta_(r+k-y), or 2 if twice that. In the latter case the witness itself is an exact. The table satisfies both:

(A) Every 2 is followed by 0 in its same origin row, unless at the last column. Indeed an actual exact witness of absolute e=b has the full-column extended lock, forcing its immediate next native offset absent from the entire stock, not merely this table.

(B) If a cell 2 at (y,k) is preceded by occupied cells in every column a,...,k-1 of that same origin row (empty preceding set when k=a), every lower origin y'<y has cell 0 in column k.

Proof of (B): suppose a lower-origin debt at same k has witness x' and current saturated anchor q' (row s'). The equal-e ordering gives x'<x, where x is the exact witness of the cell2. The incoming anchor edge q'→x' is true type2 with A>=r. The edge x'→x has equal e, actual type1 A=lambda_x=y<r. Thus q',x',x is a true cap. On the other hand follow q' to h_r by its tight extended cup, then the occupied row-r prefix through w_(a-1). From w_(a-1) append the same-origin witnesses at successive columns a,...,k (ending x). All are after w_(a-1), in strictly increasing x order (native row order by increasing e), and the edge from w_(a-1) into the first has smaller destination lambda, hence actual type2; every subsequent native same-row edge is also actual type2. All junctions therefore are true cups. This path has length

    (r-s') + (a-1) + (k-a+1) = r+k-s' = e_x-s'.

The saturated source q' and E_x=e_x cannot permit both this full tight cup and the real two-edge cap. Contradiction. This proves (B) for actual selected debts irrespective of additional nonselected natives or rerouting histories.

## 4. Pure weighted table lemma

For any finite ordered set of origin indices y with dyadic weights p_y=2^(y-r), and finite consecutive columns [a,z] with beta_k=2^(-k-1), suppose entries m_yk in {0,1,2} satisfy (A),(B). If nonempty let p be the largest row weight. Then

    sum_y sum_{k=a}^z p_y beta_k m_yk <= 2 p sum_{k=a}^z beta_k.

Proof by induction on number of rows. The zero-row case is immediate. The weights of all strictly lower rows sum to at most p (strict for finite rows). The induction assertion is valid for any truncation to fewer rows and a shortened terminal column, as long as the same starting column a is retained, because both (A) and (B) then persist.

Consider highest row. If no 2 occurs before its first 0 (including no 0/no 2 at all), that row's mass is at most its baseline p sum beta: all previous entries are1, the first missing slot m saves p beta_m, and regardless of the tail every later 2 contributes extra at most p sum_{k>m} beta_k<=p beta_m. The lower rows by induction contribute at most 2 p_lower sum beta<=p sum beta (as p_lower<=p/2), proving the result.

Otherwise let k be the first highest-row 2 preceding any 0. Before it the highest row is all1, and on [a,k-1] induction applies unchanged to the lower rows, so prefix total<=2p sum_{j=a}^{k-1} beta_j. At k every lower row is zero by (B); highest row is 2 and next column is zero by (A). On the whole remaining tail [k,z], ignore (B) entirely.

For one row with only (A), the maximum weighted mass on a finite consecutive tail beginning at l is obtained by 2,0,2,0,... starting at l. This can be proved by backward DP: write F_l for the maximum of sum beta_j m_j over j>=l through z. The choices are 0 or1 then F_(l+1), or 2 then forced zero and F_(l+2); thus F_l=max(beta_l+F_(l+1),2 beta_l+F_(l+2)). Since F_(l+1)-F_(l+2)<=2 beta_(l+1)=beta_l (restrict an optimal first slot to its suffix), the second term always wins or ties. This remains valid at z with F_(z+1)=F_(z+2)=0. Hence highest row contributes at most 2p sum of beta on the even-relative indices k,k+2,...; lower rows, forced zero at k, at most 2 sum_lower p_y times the sum on k+1,k+3,..., which is <=2p times that odd-relative sum. The two tails interleave to exactly 2p sum_{j=k}^z beta_j. Combining prefix and tail proves the induction.

## 5. Hall closure and global W

For the selected terminal debts of interval [a,z], their actual masses are p_y beta_k m_yk and their largest possible p is 2^(-2)=1/4 because y<=r-2. The table lemma therefore gives total demand <=(1/2) sum_{k=a}^z beta_k, precisely the capacity of that interval. This holds for every sink interval, including intervals that contain virtual offsets past the first missing slot.

For a finite weighted interval assignment, these inequalities imply full Hall: take any subset of jobs, decompose the union of their eligible intervals into disjoint maximal consecutive intervals. Every job in the subset lies entirely in one component; its component's demand cannot exceed the demand of all jobs contained there, bounded by the proved interval inequality. Summing establishes weighted Hall for every subset. The finite bipartite source-job-sink network with capacities equal to demands and sink credits therefore has a saturating flow by max-flow/min-cut (all masses dyadic rationals, so integer scaling is possible). This supplies a simultaneous fractional payment of every terminal debt, without reusing credit. Virtual payments are mapped to the single genuine vacancy, whose aggregate bound was proved in section 2. Actual occupied paid sinks are true doubles. Routing advances finitely, so all original debts terminate and can be grouped by their terminal row.

Initial own-row vacancy payments used disjoint slots after exacts; no terminal vacancy or double sink overlaps such payments. Each exact bonus is exactly base allocations plus generated debt; no debt duplicated by routing. Consequently total exact surplus is at most total double and vacant credits, which proves W_regular<=D, and the saturated tail contributes1. This completes the arbitrary mixed-exact theorem under the full-column and no positive-offset S-free/E-gap hypotheses.

## Explicit remaining gaps

The proof does not establish a universal full-column continuation for exacts, nor a general payment for S-free/E-gap terminals. No closure of the unrestricted arbitrary-fee conjecture is claimed. The new feature is the weighted interval assignment: the previously insufficient one-slot bounds for arbitrary mixtures have been replaced by a valid Hall inequality using the genuinely geometric tight cup/cap obstruction (B).
