# Arbitrary-length column-supported barrier units

This is an analytic sufficient unit of unbounded length, overcoming the fixed-length limitation exhibited by the long carry-ladder family. It extends (ordinary unflagged) singleton/pair potential blocks under structural column-support hypotheses. It is not an unconditional arbitrary-length late-barrier theorem.

## 1. Unit conditions and source-column support

In a consecutive zero-anchor block take an m-row unit starting at k, with prior activated maximal barrier B from earlier units (or absent). Put

    b=max(0,B-k),
    M=max(m-1,b,L_k-k,...,L_(k+m-1)-k),

where L_y is the maximum true A_rp over tight r and later p in row y, absent if no such edge. Artificial minimum m-1 simply accounts for the last zero anchor's absolute column; a fictitious maximum is never propagated to future rows. Require every point of the unit to have e<=k+M. Newly greatest actual barrier needed after the unit must have r native to its own row and p before the next unit's anchor, as usual; the unit may enclose arbitrarily long physical delay before that endpoint. Terminal or block-ending inactive maxima need not be activated.

For each later row y=k+j, 1<=j<m, seek real surcharge E_q>=e_q+1 for every positive offset d of an occupied complete prefix 0,...,d. The following structural support conditions are sufficient:

- e_q<=B: use the prior activated barrier.
- Otherwise, row k has a point p of the same absolute column e_p=e_q=c, preceded by a tight native point r (S_r=k,r before h_(k+1)) with actual A_rp>=y.

In the second case, p precedes q because equal e and lower lambda. Its edge p→q is type1 with A=y. The turn r,p,q cannot cup, as that would force A_pq>=A_rp+1>y. So it is cap. Since r is native, the cup path r through every zero anchor from h_(k+1) to h_y, then the actual row-y prefix through q, has y-k+d edges, and pair legality gives E_q>=k+(y-k+d)+1=e_q+1. This proof applies even if the source p itself is physically delayed for arbitrarily many rows; its equal e forces it before the particular target q. No prospective barrier activation is asserted.

In particular, if the first row's high columns beyond B form a full occupied bank with native tight immediate predecessor at the consecutive previous e slot, every such source edge has A>=e_previous+1=e_p (and upper endpoint e_p bounds it, so equality). All later target slots in the unit's column range then admit the second support. The final source bank point can lie arbitrarily far into subsequent gaps.

More generally it suffices that the actual prefix surcharge inequalities hold, however independently established; the stated structural test is a checkable sufficient condition. For terminal unit require this support also at the top zero slot if the top is not its only tight anchor, so the usual strengthened top comb applies.

## 2. The unbounded-length exponential potential

The first row k has old-barrier prefix surcharge through b, and all points are within M. Its usual envelope is

    W_k <= 1+2^(-b-1)-2^-M.

For each later row y=k+j, its maximum offset is M-j. In its occupied complete prefix, every positive contribution is surcharged to <=2^(-d-1), with zero-anchor contribution <=1/2. If a first positive slot d0 is missing, the total possible excess above nominal of subsequent slots is at most sum_{d>d0}2^(-d-1)=2^(-d0-1), covered by that vacant nominal capacity. Hence

    W_(k+j) <= 1-2^(-(M-j+1)).

Unlike the previously established two-row shared-vacancy lemma, this condition already supplies every relevant surcharge; no missing first-row vacancy is reused across many targets.

Summing the finite geometric series,

    W_unit <= m + 2^(-b-1) - 2^(m-1-M).

Let Phi(b)=1/2-2^(-b-1) and next b'=max(0,B_new-k-m), where B_new=max of actual old and unit tight-edge maxima. If M>=m this is exactly m+Phi(b')-Phi(b). When M=m-1, the bound is even stronger than m+Phi(0)-Phi(b), and no artificial maximum is carried forward.

For a terminal unit of length m>=2 the final row is the actual top regular row: its nonlast S<=lambda-1, last S<=lambda. Its supported complete prefix including zero has surcharge E>=e+1, hence nonlast weights <=2^-d-2, last <=2^-d-1. A prefix hole j gives earlier nonlast sum <=1/2-2^-j-1, ordinary remaining comb <=2^-j-1; thus effective mass <=1/2. A lone tight zero anchor also weighs <=1/2 without support. Replace last nominal 1-2^(-(M-m+2)) by 1/2 in the unit calculation; the resulting bound is

    W_unit <= m - Phi(b) - 2^(m-2-M) <= m-Phi(b),

which clears the incoming potential. Ordinary singleton top argument covers m=1. Therefore these arbitrary-length units can be freely combined with the previous ordinary (unflagged) singleton/pair units within zero blocks and sparse separators. Activation witnesses preserve the next unit's actual cap-surcharge and escape argument. This theorem does not claim arbitrary compatibility with an already active rectangle credit; that requires incorporating its extra potential explicitly.

## 3. Actual arbitrarily long delay family is covered

For the explicit l-delay family from the carry-ladder packet, source row zero contains tight complete column bank 0,...,l+1, with every consecutive source predecessor native (the final carried point c0 delayed to gap l). Choose B=l+1 and unit rows 0,...,l. All actual points in these rows have e<=B. Every later row has its zero anchor and one carried point of absolute column B; if its positive prefix is complete (in particular in the last row), the source-column support via the last native bank predecessor has A=B and is exact. Otherwise the prefix hole accounting applies. The new max B either expires or is activated after the unit, with the actual source p=c0 before h_B. For m=l+1 the bound is W_unit<=l+1. Thus this explicitly admits a family whose early activation cannot fit any bounded unit length; it is not just a finite-list enlargement.

After this unit the remaining anchors are easily repaid; repeated affine cup-shear concatenations can be partitioned into repeated long units. The verifier also admits larger single units when their support continues through terminal rows.

## 4. Independent exact controls

The program recomputes true GP/no4cap determinants, legal endpoint ranks and pair constraints, full backward states, old/native-source support, all unit conditions, and exact potential/terminal inequalities. It dynamically chooses arbitrary unit lengths using the true states (ordinary singleton allowed). It tests whether an admissible partition would be possible using lengths at most two, providing a genuine long-unit-needed distinction. The geometric support test uses actual old B or a first-row same-column source point and native tight predecessor with A>=target row; it does not simply trust the actual final t value without support.

Across 1,836 random actual GP/no4cap stocks with three legal label modes plus 66 targeted constructions including l=1,...,30 and real concatenations, 5,574 tables, 4,870 all-zero blocks, 4,869 admit the tested partitions. 65 genuinely need length greater than two in this ordinary support model. There are 1,026 chosen long units, maximum length 33, 160 actual first-row source support checks, and 31 terminal zero support checks. All admitted inequalities and weighted bounds pass exactly. No old-barrier support happened to be used by the selected paths in these particular controls; its analytic condition is independently proved by the earlier barrier lemma. The one non-admitted random table is retained in verified.json, not an original counterexample.

Remaining work is arbitrary missing source columns and their repeated surcharge losses in long units, oversized long-unit tails, and unrestricted dense missing-zero anchors. Node-compatible verify.js and verified.json accompany the proof.
