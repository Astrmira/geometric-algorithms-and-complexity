# Dynamic neutral reserves remove the earlier offset restrictions

## Statement

Consider an actual finite GP no-four-cap legal two-bit weak-anchor stock with saturated tail, all regular e<=D (or valid full-tail padding). Assume every exact has an admissible genuine tight weak expiry: for row y, nominal c=e, a true cup to some weak h_r of length r-y, with y+2<=r<=c+1. Assume additionally every regular positive-offset S-free/E-gap neutral w has such a genuine tight weak expiry, and its immediate next native offset is genuinely vacant. A sufficient geometric hypothesis for the latter neutral condition is an intact same-column continuation to h_e, extended one genuine edge to h_(e+1).

Then W<=D+1, for **arbitrary mixed exact offsets (including peaks), arbitrary exact multiplicity, and arbitrary integral fees**. This strengthens ../es-no4cap-lock-routing-neutral-extension/proof.md, which required larger offsets to pay both neutral and hole directly. It also strengthens the mixed Hall theorem by permitting these actual neutral vertices. No general existence of every exact's admissible expiry, or of every neutral's next vacancy, is claimed.

## 1. Base obligations

Use the exact-tail partition from the mixed Hall theorem. Each exact creates surplus beta_d=2^(-d-1). Allocate its later vacant slots directly, each occupied native slot as unit-baseline witnessed debt, and the next exact endpoint, if any, as a twice-baseline witnessed debt instead of the rest of the tail. All these source intervals are disjoint. Each immutable actual witness occurs at most once at this stage.

A source anchor q (exact initially) with a genuine tight weak expiry h_R has S_q=lambda_q and A_qx>=e_q+1>=R for its later nonincreasing-lambda witness x; its actual lock implies x lies after h_R. Its same geometric reflection/rerouting mechanism from ../es-no4cap-lock-routing-mixed-hall/proof.md and ../es-no4cap-general-tight-weak-lock/proof.md works whether the source q has E_q=e_q or E_q=e_q+1, since it only uses S_q=lambda_q and the real tight cup to h_R. Hence neutral saturated anchors may also generate witnessed debts.

Process rows in increasing order. All original base debts can be queued beforehand; at each row, reroute debts through any local exact in their filled initial prefix exactly as before. Such reroutes strictly increase the scheduled row. Terminal debts at the current row have no local exact in their own scanned prefix. A neutral encountered in this prefix is not used as an exact reroute anchor in this step.

## 2. Formal interval Hall with a possible neutral sink, and actual reserve conversion

At row r, let v>=1 be its first missing offset. For each terminal debt, use exactly its contiguous interval of occupied prefix slots after its actual witness through its absolute e, plus virtual slots starting at v if needed. All actual occupied eligible sinks are E-gap by the previously proved real cap detour and saturated tight cup. As before assign every eligible sink the nominal capacity beta_j/2; virtual j>=v have total <=beta_v.

Ordinarily an eligible E-gap is a true double, paying its real beta_j/2 credit. The only possible exception is a positive-offset S-free/E-gap neutral w. By hypothesis its immediately following slot is absent, so if w lies in the occupied initial prefix it must be at j=v-1. Thus there is at most one exceptional neutral in the prefix. If any terminal flow reaches this w or any virtual offset j>=v, and w is present in that prefix, then there is no local exact before w: otherwise every such debt would have been rerouted upon meeting that exact. In particular w is strictly before every local exact (if any). No earlier occupied eligibility sink can be this type of neutral, for that would force an earlier vacancy.

The weighted Hall proof remains valid for these nominal capacities (proved in section 4 below). If it sends mass to the neutral w and/or to the virtual suffix, do NOT treat these as independent real credits. The combined mass M is at most

    beta_(v-1)/2 + sum_{j>=v} beta_j/2
       = beta_(v-1)/2 + beta_v
       = beta_(v-1).

At a row with no exceptional neutral in the initial prefix, pay virtual suffix and all occupied double targets exactly as previously, using the single real first vacancy and true double credits.

At a row where the exceptional neutral w is present, if M=0 nothing else is needed. If M>0, create **one neutral-tail reserve of size beta_(v-1)**, using the actual S-free anchor w as follows. The entire baseline tail of slots strictly after w sums to this reserve. If there is a first actual exact p after w, partition this reserve into slots strictly between w,p (vacancies genuinely pay their beta, occupied natives create beta witnessed debts) and one debt of mass 2 beta_d(p) at p representing all remaining tail. If there is no exact, use the complete infinite tail after w (vacancies pay, occupied natives create unit-baseline debts). These allocations/debts sum exactly to the chosen reserve; this is algebraically identical to an exact anchor's initial base allocation, though here the reserve funds M rather than any surplus of w itself. Overreserving up to beta is conservative and will be accounted for.

The neutral reserve's source intervals are disjoint from every base allocation in that row: w occurs before its first actual exact; the reserve stops just before that exact with the endpoint debt at it, whereas that exact's own tail allocation begins strictly after it. If no local exact, there are no base intervals. There is only one reserve in the row. It generates no duplicate actual native witness; in particular the first exact p was not previously a base witness (there is no earlier actual exact in its row). The immediate first missing slot v is included among its genuine vacancy payments, never counted independently as a virtual suffix credit. No true double credit is spent in the reserve base stage.

Since w has a genuine admissible tight weak lock, every newly created witness is later in the same row and hence after w's genuine expiry, with original y=r and new scheduled row R>=r+2, strictly later than current processing row. These debts enter the same forward routing queue. Existing exact-base debts of this row also have future expiry, but their different witness identities and disjoint source intervals remain intact.

## 3. Termination and immutable witness discipline

All reroutings strictly advance scheduled row while preserving a fixed immutable original witness and e. All reserve-generated new debts also advance from their creation row by at least two. Every active debt is scheduled at R<e_witness<=D. Process rows in increasing order; once the row's terminal flow and potential neutral reserve have been processed, no subsequent row can generate a new debt scheduled at that earlier row. Finite rows and finite actual witnesses imply complete termination. The infinite vacancy tails are geometric sums, not infinite jobs.

Every actual native witness occurs in at most one debt globally: exact-base intervals were disjoint and neutral reserve is at most one extra prefix interval per row, ending at the first exact (or entire tail when none). Every mass-2 witness is an actual exact: it is either the next exact in an exact-base allocation or the first exact after the neutral reserve. In either case any later native witness's preceding source anchor is that exact or a later exact, never the earlier neutral. (No second neutral reserve exists in its origin row.)

## 4. Why full mixed Hall still applies at every row

Use the same nominal interval capacities as before, which are allowed even for the exceptional neutral since its nominal payment is being converted to a reserve. The only geometric facts needed for the pure Hall table were:

(A) At a fixed terminal row R, after a mass-2 cell of an original origin row, further higher-absolute-e cells of that origin row are absent from this terminal debt table. By section 3 the mass-2 witness x is a real exact and every later debt in its original row has preceding exact anchor p at or after x. Since x occurs strictly after h_R, every such p has its genuine expiry after h_R; its initial scheduling row is >R, and subsequent rerouting only increases. Thus (A), and its preservation under a Hall interval subtable, remain valid for the combined base and reserve-generated jobs.

(B) For a Hall interval [a,z], if a selected mass-2 witness is in its origin-row initial filled prefix a,...,k, every lower origin selected debt at k is absent. The proof from the mixed Hall theorem uses that the lower-origin debt's current source anchor q' is saturated, with genuine tight cup to h_R and A_q'x'>=R for its own witness x'. These are valid for neutral reserve anchors too. The witness x in the mass-2 cell is a real E-free exact. The same real cup through h_R and low prefix and actual same-origin native witnesses, and the cap via the lower-origin equal-e witness x', contradict E_x=e_x. Nothing about that proof required E_q'=e_q' or that debts were initially generated rather than reserve-generated.

The actual terminal witnesses of every origin y still satisfy y<=R-2. Therefore the same table lemma and weighted interval Hall apply simultaneously to all terminal base and reserve-generated debts at row R, with p_max<=1/4, nominal credit beta_j/2. Real occupied eligibility intervals and virtual suffix construction were proved geometrically exactly as before because their saturated anchors may be neutral but have the same tight cup and A inequality. All nominal payments have now been assigned either true credit or a genuine neutral reserve.

## 5. Global accounting without double spending or circular credit

Let B be the total mass of original exact bonuses, V_0 the base-assigned actual vacancy credit, J_0 the generated base job mass. By the exact-tail identity B=V_0+J_0.

Let J_1 be all extra job mass generated by neutral reserves, V_1 their direct actual vacancy payments, and M the sum of combined terminal demands sent to neutral reserves. Each activated reserve is at least its incoming demand, and its new payments and debts sum to its size. Hence M<=V_1+J_1. Let C be total true double and genuine first-vacancy payments in terminal allocations not converted to a neutral reserve; ordinary virtual suffixes count only as the single actual hole. Every original and newly generated debt is finally either paid at such a true sink or assigned to a neutral reserve, so by termination J_0+J_1=C+M. Consequently

    B=V_0+J_0
     =V_0+C+M-J_1
     <=V_0+C+V_1.

Here V_0,V_1,C use actual credits without overlap. Base intervals and neutral reserve intervals in each row are disjoint. Ordinary terminal first vacancy payments lie strictly before all local actual exacts and, when a neutral prefix w is present, were converted to its reserve instead; hence no clash with either tail allocation. A neutral reserve's first missing slot v cannot also be directly paid from a terminal virtual suffix because those payments were part of its combined M. True double credits are not used by any base or reserve tail allocation. Distinct rows have distinct physical credits. Therefore the total exact surplus B is at most the sum of all genuine vacancy and double credits; the two-bit row identity gives W_regular<=D and the saturated tail adds1.

This is a finite forward debt-resolution argument, not an assumption that neutral sites are independent physical credit sources. It permits arbitrary mixtures of small and large exact offsets and arbitrary exact multiplicity. Remaining gaps are actual exact anchors without any admissible tight weak expiry, and actual S-free/E-gap neutrals without the required lock/next-slot vacancy.
