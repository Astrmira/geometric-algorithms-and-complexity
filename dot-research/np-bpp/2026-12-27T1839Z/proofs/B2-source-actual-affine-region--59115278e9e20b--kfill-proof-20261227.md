# Weighted paid parity-check row bank via doubled actual ports and dummy column bases

2026-12-27. This is a constructive extension of the actual affine-code region/Rado tool: even when dual information-base packing is absent, one can choose a minimum weighted set of **actual parity checks to pay** jointly with one true signed provider port per external clause, for the specific independence/full-row-rank guarantee below. Combines ordinary weighted linear/partition matroid intersection with a complementary matrix-minor argument and actual parity-gate backfill. Distinct from selecting providers under fixed full local menus (C3 confirms); standard weighted matroid intersection credited as algorithmic backend. No uniform small paid budget, unrestricted optimum or NP inclusion. Pure proof, no new experiment.

## 1. Actual source format and what is paid

Take disjoint true local regions with actual Boolean port variable IDs. Every port occurs in exactly one external actual proper OR3 clause (or nonempty proper smaller-width row); other internal variables are private to their actual owner gadgets. Each region presents a bank of actual affine parity equations on its ports,

  A_i x_i = b_i   over GF2,

with one actual check index per encoded physical parity-check gadget. Stack all actual rows without changing their original IDs, obtaining matrix A on all ports with block-diagonal region columns and R actual check rows; b its actual RHS. Rows may be linearly independent (preferred case), redundant, or even inconsistent. No hidden target. We want to select a set of rows to retain, with the true promise that their effects can be simultaneously satisfied after any chosen literal pin values on selected provider ports.

Each actual parity check is encoded by the usual proper XOR3 gate chain (support≥3; shorter checks may use verified equality/unit gadget). All prefix auxiliaries private to that one check, and all owned row sets pairwise disjoint. Every port assignment satisfying its check can be backfilled with zero false owned rows. Any port assignment violating its check can be backfilled with at most **one** false owned row: compute every prefix XOR correctly, then the final ternary parity relation fails, and its four physical forbidden-pattern clauses have exactly one false for that wrong triple. All earlier gates exact. For a binary equality/inequality, the two duplicated implication pairs with a private helper give cost exactly one when relation wrong; for a unit with four private two-helper clauses, a wrong unit has one false clause, independent of helper choice. These are actual finite gadgets, not assuming an arbitrary affine oracle can be violated cheaply. If using another gadget, require independently verified maximum private defect c_i on a wrong check. With unweighted counted rows set c_i=1 here. With nonnegative rational physical row weights, choose c_i at least the maximum weight of a possible single false row in its gadget (or a separately verified lower-cost response bound); the algorithm's charge is an upper bound, not claiming exact weighted loss for arbitrary unequal clause weights.

The external clauses can have arbitrary literal signs. Their provider choices will pin one actual port bit to its literal-true value; identities exact, no independent marginal guess. We will satisfy every external row and every retained check; only paid check gadgets may incur their genuine bounded cost. A region supplied in another parity/affine representation requires an actual physical owner mapping and these genuine backfill guarantees. In particular a row combination in a basis is not itself an owned physical check.

## 2. Restricted full-row-rank guarantee and exact matrix-minor equivalence

Let S be a selection of exactly one actual port from each external row, thus a set of distinct actual ports (unique occurrence condition). Let U be a set of actual checks to pay and R0 the complement to retain. We use the following sufficient **provider independence condition**:

  A[R0, P\S] has full row rank |R0|.

Here P is the full actual port set; all entries are actual original check coefficients. If the condition holds, assign the selected ports S ANY desired bit values (in particular the correct literal-true values), and the retained system A[R0]x=b[R0] can be satisfied using unselected ports, because their linear column map is onto GF2^{|R0|}. This remains true even if the original full affine bank was inconsistent. The condition is stronger than consistency for this one selected literal assignment; we optimize precisely this robust guarantee, not the original unrestricted optimum. If the original check rows are independent, any retained subset is independent, and full-row-rank on unused ports is equivalent to surjectivity of the selected-port projection of its affine solution space (primal independent selected readouts). If original bank has dependent rows, our condition remains sufficient but excludes some compatible redundant retained banks on purpose.

By elementary linear algebra the condition is equivalent to existence of a set J of |R0| unselected actual ports such that the square minor A[R0,J] is nonsingular. Introduce a dummy coordinate column e_i∈GF2^R for each actual check row i (one-hot on that row), and the actual matrix [A | I_R]. Then

  [ A[:,J] | {e_i : i∈U} ]

is a basis of the full R-dimensional linear matroid if and only if A[R0,J] is nonsingular. Proof reorder rows U then R0 and columns U-dummies then J, giving a block triangular matrix with identity on the dummy block, zero below it, and precisely A[R0,J] in the lower right. This is the exact correspondence between a paid check and its selected dummy column; no algebraic dummy is ever a physical variable or source material.

Conversely a basis of [A|I_R] consisting of some actual unselected-port columns J and dummy set U has |J|+|U|=R, and its same block determinant gives the full-rank retained row subset. Thus minimizing paid check weight within the robust condition is exactly a basis/provider disjointness problem on actual column IDs.

## 3. Polynomial exact weighted matroid intersection acquisition

Construct a finite artificial optimization ground set with two distinguishable copies of each actual port p:
- p^S, a provider candidate in its one actual external row;
- p^J, a candidate unused-port column of A;
and one element d_i per actual check row (dummy column e_i, with payment c_i). These are optimization labels only, not extra physical source variables.

Matroid M1 is the direct sum of:
- the partition matroid on S copies allowing at most one per actual external row;
- the linear column matroid of [A|I_R] on J copies and d_i elements, full rank R.

Matroid M2 is the partition matroid requiring at most one of the two copies p^S,p^J for each actual port, and leaving each dummy a separate singleton capacity. All independence oracles use actual row labels or exact GF2 linear algebra. We have the prior standard polynomial deterministic weighted matroid-intersection algorithm with these explicit oracles (not a claimed new matroid primitive).

Choose lexicographic weights to maximize first the number of S copies, then the size of the chosen linear independent set, then minimize total chosen dummy payments. This can be implemented with one rational weight objective. Let C_tot=Σ_i c_i and choose W2>C_tot+1 and W1>R W2+C_tot+1. Give each S copy weight W1, each J copy weight W2, and dummy d_i weight W2−c_i. These positive/large priorities guarantee the stated ordering (one extra S outranks the entire maximum possible difference in the linear part and dummy costs; one extra linear element outranks total cost difference). All weights have polynomial bit length from true actual costs.

Every external row is nonempty, and its ports unique to it, so full S size m_ext is attainable. For any full S, all R identity dummies are compatible, hence the chosen linear set can attain a full basis of size R. Thus the optimum intersection necessarily has all m_ext selected actual provider ports and a basis, not merely a maximum total size which might sacrifice a row. Its dummy set U has minimum total c_i among ALL pairs of full S and actual retained-row subsets satisfying the robust full-row-rank condition of §2: any such pair yields some unused minor J and therefore a feasible intersection with the same cost; conversely every full S+basis result gives that actual condition by the block determinant. No iteration over exponentially many port selections or check subsets.

In the uniform-cost c_i=1 case it simply minimizes #paid actual checks (equivalently maximizes independent J rank jointly with full S). The previous doubled-port version without dummies and subsequent pivot rows is the special case; dummy columns let the optimization choose the actual weighted row cut rather than arbitrary pivot choices afterward.

## 4. Actual signed truth backfill, even if the original bank inconsistent

From the selected S and linear column basis, let J be its actual unused-port elements, U its dummy IDs, R0 the actual retained rows. S∩J=empty by M2; R0 and J equally sized and A[R0,J] invertible by §2.

Set each actual port in S to the truth value that makes its selected actual external literal true (account for polarity/gauge of the original source). Set all ports outside S∪J arbitrarily, e.g. zero. Solve

  A[R0,J] x_J = b[R0] − A[R0,P\J] x_(P\J)

by GF2 elimination. Because the retained actual submatrix nonsingular, this has a unique solution for any RHS, including if the original bank A x=b was inconsistent or the selected signed providers would be impossible under it. This is true affine consistency after the stated payments, not an invented free choice of internal state.

Every actual external row is satisfied by its selected true literal. Every retained actual parity check holds. For every actual check gadget, whether retained or paid, perform its genuine prefix/auxiliary backfill: all true equations give all their actual owned rows valid; if a paid check does not hold, its verified encoding gives at most one actual false physical row (or specified c_i actual cost bound). These private owners disjoint and do not affect other external rows. Therefore the resulting actual full physical source word has

  true total defect ≤ Σ_(i∈U) c_i,

in the counted unit case an integer bound #paid, independently of the original optimum. All actual source clauses can be checked after backfill; the guarantee is not merely rank or cost relaxation. If U empty the algorithm constructs exact SAT. If measured paid cost is sufficiently small relative to a promised soundness gap after a verified native/source backfill, it gives the corresponding genuine near witness; otherwise its output may still be useful but does not imply NO. No universal small payment assumption.

For a solver preserving an already verified internal affine hard backbone, the above is not allowed to drop hard physical rows unless that scope explicitly permits paying them; otherwise set those rows unpayable (omit their dummies/force constraints) and report UNKNOWN if the robust guarantee unattainable. If actual parity check rows were provided only as an arbitrary GF2 basis of a different physical constraint system, do not attach invented one-row payment costs: the theorem needs the original actual owner indices and verified backfill for each paid row/gadget.

## 5. Relation to the prior dual-code redundancy and strict limitation

With an independent full actual check bank, if every actual affine region dual code has two disjoint information bases, the prior Rado theorem gives S with independent true primal port readouts, hence A restricted to all unused ports has full row rank. Consequently this weighted matroid intersection certifies optimum paid zero. It can also find many zero-paid instances with no such uniform packing. Conversely when code redundancy/cavity moment conditions fail, this still computes the exact least payments for the stated independence-based guarantee, so is a useful alternative rather than simply returning UNKNOWN from the stronger analytic certificate.

This is **not equal to the true SAT/MaxSAT optimum**. A particular fixed provider signed pattern may be compatible despite dependent readouts; the full-row-rank requirement deliberately guarantees every pattern and can pay rows that a different exact satisfying assignment need not violate. For a strict actual YES example, take any proper all-positive core source with m>n external clauses on n original variables, with every occurrence represented by a distinct external port. In each root block install actual binary equalities along a spanning path of its occurrence ports (each check encoded by the verified proper equality gadget). These actual check rows are independent, and the full affine solution dimension is exactly n common phases. A full independent provider set would have m elements, impossible since m>n. More quantitatively the total number of port variables is 3m and the check rank is 3m−n; any selection of m provider ports leaves only 2m columns for the retained full-row-rank system. Thus the restricted optimum pays at least m−n actual checks. Yet the true source has defect zero by setting all common root phases true and backfilling all equality gadgets. This separates the robust payment criterion from true SAT, with proper physical rows. The actual output defect can be less than its charged rows; evaluate it directly.

The full weighted parity-bank transversal is an actual polynomial structural tool for low measured paid cost, even with high global code rank and irregular signs. It is not a generic solution to the adversarial fixed-gap source, nor a new matroid intersection theorem. No raw experiment.