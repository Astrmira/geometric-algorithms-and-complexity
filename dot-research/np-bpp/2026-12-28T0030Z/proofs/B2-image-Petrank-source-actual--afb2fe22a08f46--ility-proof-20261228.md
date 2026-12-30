# Actual OR3 selector chart: touched-source-forest gives full integer Boolean menu hull

2026-12-28. General exact method-obstruction lemma on a genuine signed selector affine chart of arbitrary proper signed OR3, not only 2CNF. Connects physical normal-flat rank to actual source incidence forest using independent private selector two-spaces. Credit the already audited Petrank/selector exact-one chart mother; new complete forest Boolean affine hull proof and projection argument. No generic NP solver/lower, source gap not used here.

## 1. True signed selector rows and exact integer chart

Let arbitrary proper signed OR3 source have root variables a_v and actual clauses r, each with three DISTINCT roots and specified literal truth values L_{r,i}(a) equal a_v or 1−a_v. Introduce three selector labels h_{r,i} and private slack labels s_{r,i} for each actual clause, all required Boolean. Use actual SIGNED exact-one rows

    h_{r,1}+h_{r,2}+h_{r,3}=1,
    h_{r,i}+(1−L_{r,i}(a))+s_{r,i}=1  (i=1,2,3).

Each row proper three distinct labels. Every root literal occurrence participates in its actual eligibility row; no clause selector shared with another clause. On Boolean words, onehot selector chooses exactly one i; eligibility gives s=L−h and prohibits choosing a false literal. Thus exact Boolean feasibility is equivalent to source satisfaction, with actual extension by choosing a true literal of each satisfied clause and filling slack bits.

The exact affine INTEGER chart is parameterized by all root a_v∈Z and per-clause two independent selector coordinates h_{r,1},h_{r,2}∈Z; set

    h_{r,3}=1−h_{r,1}−h_{r,2},
    s_{r,i}=L_{r,i}(a)−h_{r,i}.

Every actual row then exact integer count1. Conversely every integer solution gives exactly those formulas. No reconstruction of missing clauses or arbitrary lattice saturation. Same over reals. The fixed actual readout bank is all roots, selectors, slacks. Its normal ambient space over Q has root coordinates and disjoint two-dimensional private selector-normal spaces, one per actual clause. Every h or s readout of a clause has NONZERO projection to its own private selector two-space, and zero to all other clauses' private spaces; h3 normal is −e1−e2, slack has its negative plus root coefficient. Pure root readouts private part zero.

## 2. Touched-clause rank bound

Take any tested whole normal flat C of these actual readout normals, rank k (span rationally). Define Touched(C) as actual clauses r for which ANY h_{r,i} or s_{r,i} label belongs to the COMPLETE closure C (not just a chosen independent generating subset).

Projection of its normal span onto direct sum of all private selector spaces has rank at least |Touched(C)|: for each touched clause choose one actual readout normal in C with nonzero private projection in that clause's space; these projections occupy disjoint summands and are therefore independent. Thus

    |Touched(C)| ≤ k.

Other labels in C are actual roots. Let induced touched source subsystem consist of ALL THREE actual root occurrences of every touched clause, its full actual signed clause, and any additional isolated roots whose labels are in C. The fixed source incidence graph is bipartite root↔clause, each clause degree three, proper distinct roots. If source incidence girth G>2k, this touched subsystem is a forest: any cycle contained in the touched subsystem uses distinct clause nodes, so its incidence length is ≤2|Touched(C)|≤2k. (If source girth is stated as Berge cycle length g, equivalent condition k<g.) We do not assume touched selector variables lie in three selected roots or that only part of a clause survives; entire touched clauses are retained for this forest proof.

No bound on the number of individual labels in C required. It could include all selector/slack labels of touched clauses and arbitrarily many dependent root labels, subject only to true normal rank and the touched count.

## 3. Exact full Boolean integer hull on an arbitrary proper signed clause-incidence forest

Consider any source OR3 incidence forest, including isolated roots and independent selector pairs as above. Claim: its FULL exact satisfying Boolean selector menu, in independent parameter coordinates

    (all a_v, all h_{r,1},h_{r,2}),

has integer-affine hull the entire parameter lattice Z^{#roots+2#clauses}. Thus it is nonempty and all parameter unit differences occur between genuine two exact Boolean selector words.

First elementary extension property. In a finite clause-incidence tree, choose ANY bit at a specified root. Orient incidence tree outward from it. Every newly reached clause has one parent root already set and two child roots not assigned; since the clause is proper, choose values of child roots with at least one has its actual signed literal true (possible independent bits). Then both child-root subtrees extend recursively. Thus every fixed single root value extends to a full satisfying assignment. More generally removing a root splits incident-clause branches; removing a clause splits its three root branches. Prescribed root values at the separate branch entrance vertices extend independently. For every such satisfying root assignment choose any true literal per clause as selector, obtaining actual Boolean selector/slack word.

**Root unit toggle.** Fix a vertex v. For each actual incident clause r, choose some literal at a DIFFERENT root of r as the selected witness, and set that root to its actual truth-making bit. Set the third root of r arbitrarily. Removing v and these incident clauses leaves disjoint root subtrees (forest incidence, no alternative connecting path), so all specified other roots extend independently by the above extension property. At each nonincident clause choose a true selector. At each incident clause retain the selected witness at the other root. Now both a_v=0 and a_v=1 satisfy every incident clause with SAME actual selector (v never selected), and every other root/selector stays unchanged. Eligibility slacks of v occurrences adjust according to their actual true/false literal, so remain Boolean: selected h at v is0, s=L. Thus two genuine exact forest Boolean selector words differ by exactly one root-coordinate unit vector in independent parameter coordinates. If root isolated, toggle trivially.

**Private selector unit toggle.** For any clause r, set its three actual root literals all true. Removing r splits its three root branches into disjoint subtrees; extend those actual fixed bits independently, choose selectors on every other clause. In r, any of its three selector choices is eligible while all other roots and selectors stay fixed. Switch from choice3 (h1=h2=0) to choice1 (h1=1,h2=0), or to choice2. This gives the two private parameter unit differences, with slacks adjusting exactly and all rows Boolean. No other parameter changes.

These arguments are valid for each component; make arbitrary exact choices on disconnected components. Hence the integer direction lattice generated by all differences of actual Boolean forest menu points contains the entire standard coordinate basis. All points integer, so equality. Nonemptiness and any one integer origin prove complete affine integer hull, not merely real span or binary GF2 span. No assumed distribution of roots, literal signs or selectors.

## 4. Project full forest menu to any whole normal flat: stability

Return to original source (may be globally unsatisfiable). For a flat C of rank k with source girth G>2k, the full touched subsystem just described is an incidence forest. Every actual tested readout in C depends only on roots of touched clauses, possible additional selected isolated roots, and private selectors of touched clauses. The exact global affine integer chart is independent integer roots and clause selector pairs. Thus the true projected integer image on any independent basis labels J of C is EXACTLY the image of the touched subsystem's independent integer parameter lattice under the actual readout affine map: outside root/selector parameters can be extended arbitrarily as integers, because not constrained in the affine product chart other than prescribed signed eligibility slack formulas. No assertion outside labels extend Boolean.

By §3, the FULL Boolean menu of the entire touched forest generates its whole parameter affine integer lattice. Applying the actual affine projection to basis readouts J preserves affine integer combinations. Therefore the images of these actual forest words generate the entire true old projected basis lattice. Each forest word is Boolean on all labels in C (which are a subset of its full root/selector/slack bank) and is an actual global INTEGER extension after arbitrary unused parameters, so its projected basis tuple is in the exact menu tested by C. Hence the complete tested Boolean menu has integer-affine hull equal to the entire old projected lattice. This proves stability of EVERY whole normal flat of rank k<G/2, not merely each small label subset. We do not need explicit normal span closure classification or primitive projection assumption: even if the projected image is nonprimitive, the exact affine map of the full lattice hull is its actual image, not its saturation.

Thus repeated application of this fixed-bank low-rank hull closure cannot alter the true selector affine integer chart at any rank k<G/2, even if original source has no Boolean satisfying assignment. It is a method-specific obstruction; introducing additional certified virtual readouts can change private support accounting, not covered automatically. Ordinary LP, 2SAT-derived consequences on special cases, CG, branch/search, or other methods not ruled out. The chart itself is just an exact selector encoding of source OR3, not a polynomial solver.

## 5. Compatibility with actual complement/private force and pair-cloud lifts

If later an actual positive exact-one construction is verified to expose precisely this signed selector affine chart after target-safe private constant pins, and only signed complement copies, independent Boolean gadget factors and constants are added, the same flat stability holds at the aggregate level: signed copies do not change true Boolean menus; independent gadget normal blocks factor. The previously independently audited pair+singleton physical normal-flat lift transfers stability to actual proper cubic physical coordinate bank whenever its exact integer product chart is verified, with constant-one split fibers pinned. Larger raw chart then follows by invariant subchart lemma, which does not assume preprocessing order. This is a conditional interface statement; a specific native compiler, source fixed-gap and high-RAW-girth extension require separate proofs, not implied by this lemma alone.

No new raw computation, no NP class inclusion or arbitrary solver lower.
