# Actual leaf-separated mixed cap2 source: exact minimum paid critical-row Hall acquisition and true charged batch repair

Date: 2026-12-27. C3 sequel to directed implication-tree bridge and exact no-loss Hall-deficiency obstruction. This result explicitly permits PAYING some original critical rows in the transformed formula, without changing the original root word. It is an exact minimum paid acquisition for a restricted rechart and a true loss-versus-gain backfill. The worst-case batch sufficient bound is not stronger than the earlier direct all-three Hall root theorem; measured repair success may still provide a distinct proposal. No new Q2003 run.

## 1. Leaf-separated directed gadget

Use the balanced exact5 signed source with majority literal gauged positive, original root v keeps the two minority negative occurrences. Replace its three actual positive majority occurrences by distinct positive leaves p1,p2,p3. Add a fresh internal variable q and the four actual proper width-two implications

    p1 -> q, p2 -> q, q -> v, p3 -> v.

Every positive clone is a literal-occurrence leaf, unlike the smaller p2->p1->v,p3->v bridge. q is internal only. Each leaf has one original positive occurrence and one outgoing negative implication occurrence; q has two incoming positive and one outgoing negative; v has two incoming positive and two original negative occurrences. Every polarity has at most two actual occurrences, and maximum total occurrence is 4. All original rows remain proper by disjoint gadgets; width-two rows proper. There are n'=5n variables, m'=m+4n=17n/3 rows. The gadget is a tree, so the actual incidence girth inheritance proof from the earlier bridge applies word for word (contract gadget trees in any expanded simple cycle, obtain nonempty edge-distinct closed trail of original incidences). No arbitrary source girth is created.

YES extension sets root, internal q and all three leaves equal to root. Arbitrary transformed word decodes root assignment; each original root-false but transformed-true row has a true majority leaf with false root, charge a violated implication along its path. Only p1,p2 can charge q->v, every other link serves one original clone occurrence. Thus U_src<=2U_out for arbitrary output words, and fixed input gap delta gives output gap 5delta/34. If every implication is actually satisfied, original root-false rows necessarily are transformed false (all majority clones under false root are false), so the stronger U_src<=U_out holds. The output is mixed width2/3 with a legitimate nonempty gap NO, not the impossible pure-OR3 cap2 gap target.

This variant is needed for independent paid singleton leaves; we do not claim it improves the earlier smaller bridge's gap constant.

## 2. The exact minimum paid set for full endpoint Hall

At a fixed arbitrary original root word w, let B be its actual bad rows (h=|B|) and H its actual critical rows. Each critical row has one true source literal. Partition its IDs into optional A (sole true literal is a majority-gauged positive occurrence, i.e. possessed by a root currently true) and mandatory H minus A (sole true literal a minority-gauged negative root occurrence). Let J=M union A denote the original demand row set H union B, with M=B union (H minus A) mandatory. Use the actual row-to-all-three-original-variable bipartite graph, independent of signs for adjacency but signs used in classifying rows.

The permissible paid rechart is to choose a subset P of A. In each gadget set q=v and set every positive leaf equal to v except the unique leaf of each paid actual critical row, which is set false. (A paid row's root is currently true; every paid leaf therefore has true parent q or v.) These are independent leaves even when all three positive occurrences from one original variable are paid.

Every implication row remains satisfied: canonical equal endpoints satisfy it, and each paid leaf becomes false with its immediate parent true, so that specific implication changes from critical to TWO-TRUE. No other gadget link changes truth. Each paid leaf occurs in exactly ONE actual original width-three row, where it was that row's unique true literal. Thus its original transformed row becomes bad, while no other original row's literal changes because of that paid leaf. Original roots are unchanged, so the original decoded word still has its h bad rows. Actual transformed false-row count becomes exactly h+|P|, all at original width-three row IDs. All originally multi-true original rows remain as in w.

In the critical implication forest, before paying each gadget is one tree. Each paid leaf removes just its own critical incident link (it became two-true), leaving this singleton leaf component isolated, and a root-containing tree on the remaining gadget vertices. Each singleton paid component provides one free actual endpoint slot usable by its own paid width-three row, and has no critical implication links to match. Each root component has one spare slot after matching all its critical unary rows, at any prescribed vertex, since a tree with k vars has k-1 links and can be oriented towards that vertex. All unpaid original demand row endpoints are in their respective root components (all their actual literals' clones are unchanged canonical, or are roots themselves). Original paid rows may have other root-component endpoints but can be privately matched to their own singleton leaves.

We claim that there exists such a set P yielding a FULL all-endpoint matching of every transformed bad/critical row iff the original mandatory row set M admits a matching to distinct original variables. Moreover, when so, the exact minimum number of paid original rows is

    |P|_min = |J| - nu(J) = c_full,

where nu(J) is the original maximum all-three demand matching size, and c_full its original Hall deficiency.

Necessity of mandatory matching: for any subset S of unpaid demand rows (in particular mandatory), all its transformed actual endpoints lie in root components. Add all internal critical implication row IDs of those distinct components to S's transformed row set. Each component of k variables adds k-1 rows and at most k vertices. Thus a Hall deficiency of the original unpaid rows would imply the same deficiency of these expanded physical rows, so full transformed matching is impossible unless J minus P is matched in the original graph. In particular all mandatory M must match. Also any feasible P has |J|-|P|<=nu(J), giving |P|>=c_full.

Sufficiency/minimality: first compute a matching covering M, if possible. Augment on optional A rows to a maximum J matching, preserving all previously matched mandatory row IDs. This achieves nu(J): every unmatched left node is optional, and no augmenting path remains. Let P be the optional rows it leaves unmatched, exactly |J|-nu(J) physical row IDs. Drop precisely their own independent leaves as prescribed above. Match every paid transformed row to its private singleton leaf (distinct by actual source occurrence and row). Match every unpaid transformed demand row to the corresponding actual endpoint of its original matched variable, in the root component of that gadget. Within each root component, match every internal critical implication row to the other vertices by orientation toward the one prescribed unmatched vertex (or an arbitrary vertex if no width-three row uses that slot). This is an explicit matching of ALL transformed critical and bad rows, including all actual critical implication links. No two row rewards share a physical slot. Its construction is polynomial and achieves the lower bound. If mandatory M is not matchable, no choice P within this restricted rechart attains full Hall; no general source NO follows.

This precisely repairs the no-loss Hall obstruction by paying the minimum allowed source critical rows, not by pretending extra redundant clone slack alone can reduce the original demand deficiency. We do not assert a target can always afford these paid losses.

## 3. Actual small-tree batch and charge needed for source improvement

For the transformed incumbent obtained in §2, all implications are true and actual output bad count is Hout=h+P_size. Use its full actual bad+critical all-endpoint matching. Reserve each of the Hout distinct matched bad endpoints by using the matching's critical rows alone as in the previous auxiliary pseudoforest theorem. For a proper width-two critical implication row there is exactly one false candidate; always choose its actual owner--false edge, whose endpoints include either possible matched endpoint. For a critical width-three row choose its matched false if matched false, otherwise any actual false. Orient temporarily out of matched endpoints, not as the true protection direction. Unused distinct bad endpoints belong to distinct tree components; thus there are exactly Hout marked tree components associated with the bad roots. All original selected critical protection edges internal to a flipped component keep their rows true.

For any entire marked tree component of size at most integer L<g_B (actual transformed Berge girth), flip all its actual variables. Every critical owner flipped has its chosen false partner flipped, any owner outside untouched. Originally multi-true rows may have width two or three, but at least two true literals. They are external to the critical connecting row labels. If one touched two variables in this small tree, the original actual subdivided tree path plus that row would give a Berge cycle of length <=L<g_B. It therefore touches at most one and stays satisfied. The reserved bad row becomes satisfied. All original transformed implications were initially true; the move loses none, whether they were critical or two-true.

There are at least Hout-n'/L marked components of size at most L (a conservative bound by disjoint supports; actual count is used when available). To flip several simultaneously, form the conflict graph of these small marked components, joining two if ANY actual transformed clause has occurrences in both. Each component contains at most L variables of physical degree <=D_max=4, each incident actual clause contains at most two other variables, so conflict degree <=2D_max L. A greedy independent set yields at least number_of_small/(2D_max L+1) row-disjoint small components. The moves then have additive actual clause changes (every actual row touches at most one selected support), preserve every previously true transformed row including every implication, and repair at least one distinct oldbad row per component. Actual all-row evaluation is essential. Weighted greedy by independently verified gains may improve this conservative count.

Let G be the actual number of repaired rows, counted once per physical ID. The resulting output word has exactly Hout-G false rows and still satisfies every implication. Therefore its decoded root word has

    U_src(new) <= U_out(new)=h+P_size-G.

A true strict ORIGINAL-source gain follows only if G>P_size. Repairing a paid row alone is not enough; it may only undo the rechart. The root decoding is valid because all implication rows remain true after the verified moves. An explicit conservative sufficient condition is

    (h+P_size-n'/L)/(2D_max L+1) > P_size,       L<g_B.       (1)

More generally measured batch gain greater than P_size is the relevant actual acceptance rule, even if the conservative condition fails. No source move is accepted just for achieving transformed Hall or improving its own transformed incumbent.

Important comparison: since n'=5n, D_max=4 and L<g_B, inequality (1) implies h-P_size>n/g_B. The earlier direct original-source all-three reserved-root theorem with deficiency c_full=P_size already guarantees some true strict source move in this WORST-CASE bounded regime. Thus (1) is NOT a stronger guaranteed source condition. The new content is exact minimal paid Hall acquisition/physical rechart and its actual measured batch loss accounting. It might furnish a different proposal or measured success outside the conservative bound, but no general better success theorem or preservation of all unknown targets is asserted. A direct original critical matching can also view paid rows as temporarily unprotected; inserting leaf gadgets does not magically remove their true potential loss.

## 4. Fixed analytic source control: min paid one, genuine original deficiency

Here is one explicit proper balanced exact5 source on six variables A0,A1,B0,B1,C0,C1, ten distinct signed rows, incumbent all zero. This incidence is lowgirth (some repeated unsigned supports), not an analytic logarithmic-girth family. No numerical search was used.

    r0: (not A0, B0, C0)
    r1: (not A1, B1, C1)
    r2: (not A0, B0, C1)
    r3: (A1, not B1, C0)
    r4: (A0, B1, not C0)
    r5: (A1, not B0, C1)
    r6: (not A0, not B1, not C1)
    r7: (not A1, B0, not C0)
    r8: (A0, not B0, not C1)
    r9: (A1, B1, C0)

Every row has three distinct variables. A0 has three negative occurrences and two positive; every other variable has exactly two negative and three positive. All-zero has bad r9 only, critical r0,...,r5, oldthree r6, oldtwo r7,r8. In majority gauge, A0 root is true; all other roots false. The only optional currently critical majority-owned rows are r0,r2, both owned by A0's true majority literal. Mandatory rows are r1,r3,r4,r5,r9. They have distinct actual endpoints C1,B1,C0,B0,A1 respectively. Add r0->A0; now six demand rows matched, r2 unserved. Demand count seven and original variable count six imply this matching is maximum, so original deficiency and minimum paid count both equal one. Pay r2 alone by dropping its true A0-majority leaf in the leaf-separated gadget, exactly as §2. Its transformed row becomes one additional bad row and its paid singleton supplies the private endpoint slot, yielding full actual transformed endpoint Hall. No original roots were changed.

This control is not a performance benchmark: the original source is easily satisfiable by flipping C1 and then A1 from all zero, first a harmless truth-preserving change and then repair of r9 while r1 is protected by C1. It simply confirms that the exact minimum paid acquisition can be necessary (zero paid impossible by original Hall deficiency), that mandatory rows suffice, and that the charged rechart can succeed on the precise proper balanced source sign/occurrence pattern. We neither ran the Q2003 stock nor claim this lowgirth control proves (1).

## 5. Remaining gap

The mixed leaf bridge is a genuine fixed-gap-preserving transformation and the paid acquisition is exact inside its stated current-word rechart. But the mandatory Hall condition may fail, the minimum paid count may be comparable to or exceed original defects, and actual row-disjoint batch may repair too few to exceed paid cost. No repeated small-loss theorem for arbitrary satisfiable balanced exact5, no general source approximation to arbitrary epsilon, no arbitrary highgirth reduction, and no NP inclusion follows. Independent mathematical audit requested.
