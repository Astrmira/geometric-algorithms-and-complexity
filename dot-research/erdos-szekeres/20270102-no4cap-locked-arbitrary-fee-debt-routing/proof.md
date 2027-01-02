# A terminating geometric debt routing theorem for a natural arbitrary-fee subfamily

## Exact scope

Let an actual finite GP no-four-cap stock be in the legal two-bit normal form, with weak fee-one zero h_r in each regular row r=0,...,D-1, and saturated tail h_D,f (E=e=lambda equal to D,D+1). Write beta_d=2^(-d-1), baseline for regular offset d=e-lambda. Assume:

1. Every regular row contains at most one exact point (both bits zero).
2. For each such exact point q at row y, absolute e=c, every intermediate regular slot (row i, absolute e=c), y<i<c, is occupied, with weak endpoint h_c. Thus c<=D and its full-column extended lock is genuine. In addition every regular vertex has e<=D. The argument works without this last bound if the full-tail padding theorem is first applied until all old e<=D and condition 2 holds in the padded stock.
3. There is no regular positive-offset S-free/E-gap neutral vertex (bits S-gap=0, E-gap=1). In particular every positive-offset vertex with E-gap is double (both bits one). Weak zero anchors themselves are E-free.

Then the original weighted inequality W<=D+1 holds, with no upper bound on positive integer fees. This is only the stated subfamily. The theorem is not the full arbitrary-fee conjecture.

## 1. Base allocations generate only baseline-sized witnessed debts

Fix each row y with its unique exact q of offset d=c-y>=1. Its surplus over baseline is beta_d. The entire tail of slots strictly after its own slot has baseline sum exactly beta_d. Allocate that surplus as follows: every absent tail slot consumes its own vacancy credit beta_j; every occupied tail slot j generates one outstanding debt beta_j with the actual native vertex x in that slot as witness. Rows without an exact generate no such allocations. No vacancy is used twice and no double credit is used in this stage.

Each occupied witness x is later than q in actual order (same-row positive offsets are strictly ordered). The full same-column path from q to h_c uses genuine equal-e type1 edges and is tight. Extend it one edge to h_(c+1), still a true cup, since the last edge into h_c is genuine type1. Put r=c+1. The actual lock implies that x is strictly after h_r: otherwise q→x is a type2 with A>=c+1=e_h_r, so q,x,h_r is cap, contradicting the tight cup margin of the saturated source q. In addition, h_r→x is type2 since lambda_x=y<r, giving e_x>=r+1. Thus the first debt is scheduled at row r, with source anchor q, witness x, and original mass beta_(e_x-y). We have y<=r-2. The case r>D cannot arise because then e_x> D.

Every exact bonus is exactly the sum of these direct vacancy allocations and generated debts. Since each row has at most one exact, there is at most one original debt of any pair (y,e_x). No synthetic witness or duplicate debit has been introduced.

## 2. Routing invariant and exact processing

Process any scheduled debt at row r. Its immutable original witness x has lambda_x=y and e_x=b. It is strictly later than h_r, with y<=r-2 and r<b. An actual saturated anchor q at some earlier row s<r has a genuine cup of length r-s to h_r (S_q=s,E_h_r=r); x comes strictly after this weak anchor, and lambda_x<s or =s. In particular q→x is true type2 and A_qx>=e_q+1=r because r=e_q+1 for every anchor used here.

Consider the row-r slots from offset0 through k=b-r. Let a be its first missing offset if there is one (a>=1 because h_r is present). If there is no missing slot, denote by w the offset-k point. Every fully occupied initial segment through any point z gives an actual cup from q through h_r and that row-r prefix to z, of length e_z-s. The incoming edge into h_r may or may not be type1, but the next edge from h_r within its row is genuine type2, so the junction cups: true type2's definition/absence of four-cap forces all predecessor turns into that edge to be cups. Every subsequent same-row edge is genuine type2 for the same reason. Therefore the cup envelope is tight.

If the unique local exact p of row r belongs to that fully occupied initial segment, it must precede x strictly. Indeed, if x precedes p, then e_x=b>=e_p, making x→p actual type1 and A_xp=lambda_p=r. Since q→x is actual type2 and A_qx>=r, the turn q,x,p cannot cup. It is a real cap, in contradiction to the tight saturated-source cup margin E_p-S_q=e_p-s with E_p=e_p. Equality x=p is impossible because y<r.

In this case use p as the new saturated anchor. By its full-column extended lock, whose endpoint is h_(e_p+1), the later lower-row witness x must occur strictly after that endpoint; thus e_x>=e_p+2 by actual type2 from this weak zero. Reschedule the same unchanged debt at r'=e_p+1. Then r'>r, r'<b, and y<=r'-2; all routing invariants hold. This routing is allowed even though x is not native to the new anchor's row: it has strictly smaller lambda, exactly the condition of the real lock proof.

If no local exact occurs in the fully occupied initial segment, pay as follows.

* When there is a first missing slot a, pay into that vacancy. This slot is strictly before the local exact if there is one: the exact cannot itself be missing, and none precedes a. Thus this vacancy was not consumed by the base allocations of its own row. 
* When all slots through k exist, w lies strictly after x: equal e=b and smaller lambda of x imply x precedes w (reverse order would be type2 by nonincreasing lambda yet not strictly increasing e). The edge x→w is type1 with A_xw=r. So q,x,w is a real cap by A_qx>=r. The tight cup from q to w and saturated S_q force E_w>=e_w+1. The positive offset k>=1 and assumption 3 therefore make w a true double. Pay into its actual double credit beta_k/2.

No debt is split, duplicated or enlarged. All rescheduling strictly increases integer r while r<b. Hence every debt must terminate at one of the indicated payable physical sinks. In particular no debt remains stranded at h_D or the tail.

## 3. Simultaneous credit capacity (no reuse)

Consider any terminal target in row r. Every incoming debt retains one distinct original (y,b) witness with y<=r-2. For a fixed original b=r+k their total mass, regardless of previous reroutings, is at most

    sum_{y<=r-2} beta_(b-y)
      <= beta_k * sum_{m>=2} 2^(-m)
      = beta_k/2.

Thus if the sink is a double at offset k, its full incoming demand is at most its available credit beta_k/2. Double credits have not been used in the base allocation.

If the sink is the first missing offset a, its incoming witnesses can have different b, but necessarily k=b-r>=a. Summing the last bound over all k>=a gives

    sum_{k>=a} beta_k/2 = beta_a.

This is exactly the available vacancy credit. Such a paid vacancy was strictly before any local exact, as noted in section 2, so there is no overlap with the initial own-row vacancy payments in section 1. Distinct sinks use distinct actual credits. These estimates hold even if every possible debt is generated and many are routed through the same anchor, because the original witness identity, not the anchor, is counted.

It follows that all exact excesses are bounded by the total physical vacant and double credits. The regular mass identity gives W_regular<=D; the saturated tail contributes exactly1, proving W<=D+1.

## Boundary and next problem

The full-column condition is only used to produce the actual extended tight lock for each exact. It can be replaced by any other genuine tight cup to h_(e_q+1) giving the same lock. The E-gap restriction makes terminal occupied targets payable doubles, and the single-exact restriction makes the original local tail allocation nonoverlapping. Neither is claimed necessary for W. Extension to arbitrary exact multiplicity and saturated E-gap neutrals would need a genuinely enlarged routing/capacity argument. No external solver or finite-case empirical inference enters this proof.

## 4. Arbitrary many exacts per row if none is a fee-one peak

Replace assumption 1 by the different condition that all exact points have d>=2. Assumptions 2 and 3 remain as before. There is no bound on how many exacts occur in each row; the same theorem W<=D+1 holds.

For each row, partition ordered offsets by consecutive exacts. If q at offset d has next exact p at offset d'>d, allocate q's bonus beta_d to the slots d+1,...,d'-1 (absent slots pay their own beta, occupied slots create beta witnessed debt), together with **one additional witnessed debt of mass 2 beta_d' at p**. This exactly exhausts its bonus, because sum_{j>=d'} beta_j=2 beta_d'. The last exact allocates its infinite tail as in section 1. These initial allocation intervals are disjoint. Each actual witness (y,b) occurs in at most one debt, because each positive native slot belongs either to one open interval between consecutive exacts, to the next-exact endpoint of exactly one such interval, or to the last exact's tail. The initial anchor of that debt is its preceding exact q; its extended lock and the actual order of the witness apply as before. Every generated debt has mass at most 2 beta_(b-y).

The crucial gain is now that every initial expiry is r=e_q+1>=y+3, by d>=2. Routing as in section 2 generalizes by choosing the first local exact in the fully occupied initial prefix, if any. Its inevitable order before the witness and the new lock follow without alteration. If there is no such local exact and a vacancy is the sink, that vacancy is before **all** exacts in its row, so has not been consumed by any initial allocation. Likewise no double credit has been consumed initially. Each reroute strictly increases r, so the invariant y<=r-3 is preserved.

For terminal fixed e=b=r+k, the mass of all incoming debts is bounded by

    sum_{y<=r-3} 2 beta_(b-y)
      <= 2 beta_k sum_{m>=3} 2^(-m)
      = beta_k/2.

This is exactly normal double capacity; for a first vacancy offset a, summing over k>=a again gives beta_a. The same termination and global credit argument proves the theorem. The two proved subfamilies are separate: allowing arbitrary mixtures of unique offset-one exact rows with multiple offset-at-least-two exact rows would yield the weaker combined bound 3 beta_k/4, which does not suffice. No such mixed theorem is asserted.