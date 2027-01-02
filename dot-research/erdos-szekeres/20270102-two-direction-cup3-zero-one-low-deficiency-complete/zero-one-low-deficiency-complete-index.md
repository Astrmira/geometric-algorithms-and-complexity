# Complete zero-or-one ordinary low-grid deficiency theorem (a=2,b,d1)

This is the consolidated scope and proof index through the last internal Q_t/full-row bypass. It does **not** claim unrestricted arbitrary-b closure when two or more ordinary low ideal types are absent.

## The theorem

Let P be an actual plane point set in strict general position, with distinct x and y projections. Write B for positive-slope edges in increasing x-order and C for negative-slope edges. Assume:
- ordinary cup length <=2;
- cup length in rotated observation (-y,x) <=b, equivalently B-cap length <=b together with the actual rotated mixed constraints;
- C-only cup length <=1;
- every convex-position subset has size <=K, where b>=2 and K>=b+2.

For each point p, let c(p) be its largest actual ordinary cap cardinality ending at p. Define S={p:c(p)<=b+1}. The ordinary (both-sign) outgoing rank ideal census on S injects into the [2]x[b] Ferrers lattice, whose M=binomial(b+2,2) ideals are represented by column heights (j,k), 0<=k<=j<=b.

If the ordinary low-grid deficiency satisfies

    delta=M-|S| in {0,1},

then

    |P| <= M+b(K-b-2).

The bound is sharp already at delta=0 by explicit rational negative-clone constructions of a saturated positive parent grid, independently verified for 20 small parameter pairs. For delta=1 the statement is a sharp sector upper bound for each possible one-hole type; it does not assert that equality is realized by every individual one-hole pattern.

## Proof coverage for delta=0

- saturated-low-sharp.md: all M ordinary ideals occur. Incoming/outgoing complementary duality at full occupancy gives all low one-column labels L_h actual B type(h,0); U=L_b is the unique non-wide height-b point and before/below all high labels. For each complete high column h<b, a genuine low b-edge prefix from A_max(h,1) avoids U, with controlled first-edge Bcap to U. The column extends this to a K cap, and U is a strict additional lower-cup vertex. Thus all b high-height columns miss a slot.
- saturated-low-sharp-construction.md: independent exact rational realization for all b,s=K-b-2, with n=M+bs, low=M, max cap=K-1, max convex size K. saturated-low-control.js and saturated-low-control.json are exact deterministic BigInt replay/output (20 cases). The analytic proof is not based on the controls.

## Exhaustive proof coverage for delta=1

Since j,k are column heights and 0<=k<=j<=b, the unique absent ordinary type is exactly one of the following disjoint families.

### Type (t,0), 0<=t<=b (b+1 possibilities)

- one-column-low-hole-sharp.md proves all t<b.
  - All Q_d=(d,1) are present, and each Q_d->L_d prescribed cap rank1 forces L_d B-related to every smaller present one-column type. The b present one-column labels have b-edge ordinary low cap prefixes and all belong to R={c=b+1}.
  - If a non-wide actual height-b anchor exists, it is either the full low-row anchor or a high extra label. Direct lower-cup insertion excludes all matched good complete height columns; if high extra exists all columns are excluded. Otherwise the single absent low-row height is the only possible complete column.
  - If no non-wide height-b anchor exists, the b low-row heights exactly cover 0,...,b-1 and the paired complete-column conflict lemma excludes any two complete columns. The only possible source collision d=0,e=1 is resolved by the actual alternate A2 cap path.
- paired-complete-column-conflict.md section 3 proves t=b (also one-low-Pb-hole-anchor-sharp.md supplies the anchor cases). Same count from the low row and actual pair conflict, including the formerly unresolved no-fullheight-anchor case.

### Internal positive-column type (j,k), 2<=k<=j<=b-1

- one-internal-low-hole-sharp.md. All Q_d, L_d, A_l exist. The naive cap paths for target d can fail at the missing type only when d=k (vertical column) or d=j (horizontal row). If d=k<j, the real alternate from A_{d+1} down column d+1 then double-removal to(d,d), then horizontal, avoids it and has the needed b edges. Thus every target except possibly j has an actual cap prefix. Their actual B heights are >=d, their low cap rank is b+1, and they are distinct. Fullheight U supplies lower cup for all their matched complete columns. At least b-1 high slots are vacant.

### Full-first-column source type (b,t), 2<=t<=b

- one-fullheight-source-hole-sharp.md. This includes the full ordinary rectangle (b,b). The missing source is bypassed by the A_{d+1} prefix whenever d=t; exact incoming source-chain loss is one edge. The five proof branches cover U=L_b non-wide, U wide with high fullheight V, U wide with no non-wide fullheight label, and U wide with low fullheight W (including the subtle missing actual low height g).
- In the last branch, if both height0 and missing g>=1 columns were complete, use U=A0 as wide lower source and a real low C predecessor of the first high g label. Such a predecessor can be chosen with ordinary firstheight d<=g: if an existing C predecessor has d>g, L_g lies later/higher in the low B row and cannot be after the high g label (a B edge from high g to low actual g+1 is impossible). The chosen higher-source cap then satisfies the precise paired conflict budgets.

### Second-column-one type Q_t=(t,1), 1<=t<=b

- one-column1-hole-deficient-row-sharp.md proves all t=b (the A1 source vacancy) and the branch |R|=b for every t<b.
  - In particular when t>=2, even the missing Q_t triangle does not break the low B ladder: L_t->L_{t-1} cannot be C because the next edge L_{t-1}->L_{t-2} is genuinely B and L_t's ordinary cup maximum is1.
  - punctured-low-grid-P0-prefix.md is the exact shared transport lemma: with delta=1 and |R|=b, the deletion of all row/high labels yields a saturated smaller N grid, whose incoming ideals are fixed. Its actual B ladder has prescribed-last-edge ranks (2,b-1) and extends to P0 by a forced cap turn. This gives a b-edge prefix to P0 from A0 or A1 avoiding all other row labels; if A0 is in R the source must be A1; if A1 is missing it must be A0. This resolves the previous lower-source obstacle.
- one-column1-hole-full-row-sharp.md proves the final branch t<b, |R|=b+1. All low heights are exactly d, and fullheight U anchor excludes every complete column other than possibly 0 and t. The new actual bypass supplies a positive-source b-edge cap to at least one of L_t,L_0: if a Q_j with j<t is before L_t, its edge into L_t has exact ordinary cup rank2 and so any real b-1-cap into Q_j extends; otherwise all these Q_j are after L_t. Then examine X=Q_{t+1}->L_t: if its cup rank2, extend the real prefix from A_{t+1}; if rank1, insert L_t in the A1 column path in place of missing Q_t, followed by the actual ordered Q_{t-1}...Q1,L0 path (or L0 directly if t=1). All turns of this bypass have prescribed cup rank1 and its edge count is exactly b. Thus at least one remaining column is excluded by U. This closes the final one-hole branch.

There are no other ideal types; these disjoint classes cover every (j,k) with 0<=k<=j<=b. The special source A1 has deliberately been treated in the Q_t family, not silently included in the t>=2 source proof.

## Shared sublemmas and how to audit them

- sharp-proof.md: original complete arbitrary-K direct geometry theorem for b=2; independent of external ETV.
- arbitrary-b-core-sharp.md, arbitrary-b-nonwide-min-sharp.md, single-wide-min-sharp.md, and initial-bank-full-first-column-sharp.md: other actual sharp subfamilies.
- sharp-cap-census.md, saturated-low-anchor.md, saturated-low-top-exclusion.md: ordinary cap-rank low/high decomposition, exact ordinary saturated complementary rank duality, unique non-wide fullheight B anchor, low rank identities.
- joint-low-deficiency-transport.md: joint original missing actual-height and surviving-row cap-loss bound under one simultaneous deletion of anchors plus any nonlow labels. This is the common deficiency budget that gives the smaller saturated N proof; arbitrary geometric lower-cup selection remains open.
- paired-complete-column-conflict.md section 2: genuine pair of complete columns excluded by exact incoming source-chain cap budget, forced specified-edge Bcup rank1, and real lower cup with smaller source as extra vertex. No rank path is treated as a virtual realization.
- one-internal-low-hole-sharp.md and internal-low-hole-bound.md: alternate source bypass accounts for internal holes; the latter states a genuine many-hole bound n<=desired+|Bad|-delta without claiming |Bad|<=delta universally.
- aligned-row-hole-switch.md and crossed-hole-geometry.md: exact local path switches and physical crossing classification, with honest remaining crossed-spine obstruction; these are useful context but not required for the complete one-hole theorem.

## Final scope

The single-hole theorem above is a union of fully explicit actual-geometric cases. No computational enumeration, external ETV result, or asymptotic estimate replaces a proof branch. The remaining general task is ordinary low deficiency delta>=2 with arbitrary hole patterns. Strong transport and some many-hole families are established, but a simultaneous actual-geometric insertion/alternative cap-path matching has not yet been proved for every such pattern.
