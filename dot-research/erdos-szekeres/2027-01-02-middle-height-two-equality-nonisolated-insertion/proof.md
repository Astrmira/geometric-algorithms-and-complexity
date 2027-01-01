# Full insertion saturation of old middle-height-two no-isolation budget-two equality: nonisolated branch

This supplement completes the insertion-saturation class begun in middle-height-two-equality-isolated-insertion. Let old GP stock above anchors a,b have nonempty middle poset M of height at most two, no isolated vertex, G=2 and exact positive interior price mass 2. Let S be its source antichain, T its sink antichain. Our earlier packet proved saturation when the inserted p is above chord and compatible with every old label. B-worker's prior compatible/mixed-side G2 mass theorem excludes an insertion on the opposite chord side that keeps G=2. Here we prove the entire remaining **new above-chord p nonisolated** branch, including cases introducing three-element M chains. Consequently the old equality stock is insertion-saturated under arbitrary GP insertion between anchors. This still does not prove mass<=2 for arbitrary old nonnested G2 stocks.

Definitions: in original x order, an interior pair i<j has slope m and anchor slopes l_i=y_i/x_i>0, q_i=-y_i/(1-x_i)<0. Type R has m<q_i,q_j, type L has m>l_i,l_j, and type M has q_i,q_j<m<l_i,l_j. These are exactly the three possibilities from the B-worker middle-poset result. Type M is r_i<r_j,s_i>s_j in r=x/y,s=(1-x)/y. Compatible pairs are R or L. In projective views A=(u,v)=(y/x,(1-x)/x), B=(z,w)=(y/(1-x),x/(1-x))=(u/v,1/v), R gives positive A / negative B slopes (common view-horizontal order reversed from original); L gives negative A / positive B (common horizontal order same as original); M gives both positive with A horizontal order reversed and B same as original. Relative slopes at every endpoint obey the pole relation m_B=-m_A/(v-u m_A); M slopes exceed the compatible positive slopes in either view at an incident vertex. All rank definitions and two-phase scans as in the previous two supplements.

## 1. Saturated old prices and mandatory heads

Assume for contradiction p unselectable keeps G=2. All old h_i=alpha_i+beta_i remain exactly unchanged by singleton score 1+h_i-t_i; old equality was t_i=h_i−1=h_i^S for S and h_i^T for T from the B no-isolation theorem. All four component ranks are therefore unchanged individually. Old groups still internally compatible. Including all augmented M events in both positive descending scans, every label with outgoing M starts V in phase1 (B+), every one with incoming M starts H in phase2 (A+). Explanation: all its M events precede every compatible event in these positive scans by the strict pole inequalities at this label. The first outgoing-M B+ update receives X/Y from nonnegative coordinates and hence raises its Y by at least one if it has not yet risen; before any compatible updates only M events affect the word and only its Y can increase in phase1. In phase2 symmetrically only X can increase during M events. This establishes mandatory *first* letters regardless of any later updates. One may also see that M-only outgoing positive cup has rank at most one: any original triple in an M chain must be a strict cup, or with both anchors it would form a cap of five points, contradicting H_ab<=4 forced by empty pinned budget. In B and reversed A this is a cap, not a positive cup. The following proof needs only the first-letter property.

As in the isolated-insertion packet, remove the first V of every old S's phase1 word and the first H of every old T's phase2 word. Within each group the common removed bit preserves incompatible-prefix separation at all their compatible pair events; each modified rectangle area is 2^(-(h'_i-1))=2^-t_i, and each group's total is one by old equality. Therefore both sheets tile fully:

    any virtual pair with first-coordinate initial V has exactly one old S label;
    any virtual pair with second-coordinate initial H has exactly one old T label.

Words are actual augmented-scan prefixes, with common extension lengths sufficient for all labels and p.

## 2. The new nonisolated point must occupy the overlapping corner

If p has both incoming/outgoing M, its actual first word begins V and second begins H already. If it has only outgoing M, its first word begins V. Suppose second word empty or starts V; choose a virtual extension starting V and an extension of first word. The S sheet gives an actual old S label q with both prefixes compatible with p. Thus it cannot be a compatible pair (each compatible pair has an incomparable event in one phase); as p has no incoming M, the pair must be p M q. Then q itself has incoming M in augmented graph and its second word begins H, a contradiction to its chosen V virtual extension. So p second begins H. Only incoming M is the symmetric argument: if first empty/H, using T sheet and q M p forces q first V; impossible. In all nonisolated cases p has actual phase prefixes V,H.

Choose any virtual extension for p, (V w_1,H w_2), and the four old labels

    s = S-label(V w_1,V w_2),    l_S = S-label(V w_1,H w_2),
    t = T-label(H w_1,H w_2),    l_T = T-label(V w_1,H w_2).

The three actual points p,l_S,l_T have pairwise common virtual prefixes (Vw_1,Hw_2). Every pair is therefore discordant M, because a compatible pair would have a separating event. Since old l_S M l_T, they form a strict M chain of three with one of orders

    p<l_S<l_T,     l_S<p<l_T,     l_S<l_T<p (original x).

Under the unraised empty pinned budget H_ab<=4, this triple in original x order is a strict cup: if it were a cap, the M slopes between l and q anchor slopes permit prepend a and append b to produce a five-vertex strict cap, impossible. Full GP excludes zero turn. In particular the two real M edges along this triple have strictly increasing slopes, each between the respective R and L edge bounds at its endpoints.

## 3. A real cup between old paid endpoints through the three M vertices

As before use the slice-chain rule: natural Vw→Hw virtual cup transformations have all internal words beginning H and strictly increasing difference intervals; natural cap transformations have all internal words beginning V and strictly decreasing difference intervals. For compatible real labels with shared virtual word in the other phase, their event must lie in this varying phase, and the difference-interval argument yields the proper strict order of actual slopes and original x dominance. Variable-depth repeats are removed exactly as in complete-prefix proof. With original x order increasing, phase1 cap transformation gives B+ outgoing positive cup (original L cap), phase2 cup transformation gives A+ outgoing positive cup in reverse (original R cap); phase2 cap transformation gives B− incoming negative cup in reverse (original R cup), phase1 cup transformation gives A− incoming negative cup (original L cup). These are the same four directions used in previous packet.

Within S sheet fix first Vw_1 and vary second Vw_2→Hw_2 by natural cap. It gives full B^-_s edges, a B negative cup from l_S to s; in original coordinates reverse the order and project back to obtain an R cup from s to l_S. Within T sheet fix second Hw_2 and vary first Vw_1→Hw_1 by natural cup. It yields full A^-_t edges, an L cup from l_T to t in original. These two legs may have length zero when corresponding labels coincide.

If p is between l_S,l_T, use those two old legs, and the strict M cup l_S→p→l_T in between.

If p is before l_S, instead use the phase2 natural cap from old s's virtual pair (Vw_1,Vw_2) to p's virtual pair (Vw_1,Hw_2). All internal words in the varying second coordinate start V, hence represented by S labels. These labels are compatible with p: if q in S discordant with p, it must be p M q (otherwise q M p M l_S violates old S-antichain transitivity); then q has M incoming and second word starts H, impossible for a V internal word. Both endpoints and actual transitions therefore satisfy the slice rule, giving B^-_s edges as a negative B cup from p to s, i.e. an original R cup s→p. In this case join M edges p→l_S→l_T and the unchanged L cup l_T→t. In particular s<p original.

If p is after l_T, keep old R cup s→l_S and use the symmetric phase1 natural cup from p at (Vw_1,Hw_2) to t at (Hw_1,Hw_2), internal first H words represented by T. Any discordant q in T must satisfy q M p (otherwise l_T M p M q violates the old T antichain), hence has outgoing M and first word V, impossible for the H intermediates. This is an actual A^-_t L cup from p to t. Join the M cup l_S→l_T→p before it.

In all three cases the R leg (if nonempty) ends below q at the first M vertex, while the first M edge is above that q; the final M edge is below l at the last M vertex, while L leg (if nonempty) begins above that l. Thus the concatenation is a genuine strict original cup from old s to old t, with p internal, of step count

    B^-_s + A^-_t + 2.                                    (1)

All written vertices strictly increase in original x along it.

## 4. A real cap with the same old endpoints, using the *tails* of the two sheets

We next construct full restricted L cap from s in S, full restricted R cap to t in T, and a connecting real pair. Their lengths are the phase positive cup rank **minus one mandatory head increment** in each group.

For S s at full virtual (Vw_1,Vw_2), examine its first tail w_1 after mandatory initial V. If this tail contains any relevant V (within actual old prefix length), choose the earliest V position a>=2 in the full word, and flip that one bit to H to obtain V w'_1. Use the natural cap chain on the suffix starting at position a, fixing every earlier bit and the second virtual word Vw_2. It moves the extra H left through all V positions in that suffix, with decreasing disjoint difference intervals all contained in [a,K_1]. Every virtual intermediate has mandatory first V, so is represented by the S sheet. The natural chain gives full Y count **in the tail** of s, i.e. B^+_s−1 edges, since there are no other V bits of its actual first word before a besides its mandatory head. Positive B cup translates to original L cap from s to the endpoint j=S-label(Vw'_1,Vw_2). If no relevant V, take empty leg j=s, w'_1=w_1; its length B^+_s−1 is zero. A padded-tail flip beyond the actual prefix is unnecessary. For a nonempty leg every actual event step index on j (in this phase1 scan) is at least a.

For T t at (Hw_1,Hw_2), examine second tail w_2 after mandatory H. If it has any relevant H, choose earliest such position b>=2 and flip H→V there to obtain H w'_2. Use natural cup chain on the suffix starting at b, fixing earlier bits and first virtual word Hw_1, from k=T-label(Hw_1,Hw'_2) to t. Internal words all second head H, in T sheet. Increasing disjoint intervals all after b realize full tail X count of t, A^+_t−1 edges. In original order this is an R cap k→t (reverse A cup). If no relevant H, take empty leg k=t, w'_2=w_2. For a nonempty leg all phase2 event indices on k are at least b.

### Join j to k; either compatible phase works

The actual old labels j in S and k in T have the virtual pairs
    j: (V w'_1,V w_2),
    k: (H w_1,H w'_2).

In the first coordinate, k's H-prefix count dominates j's: their head difference is +1 at k up to, but not including, position a if the S flip exists, and zero thereafter. If no flip, difference +1 throughout (S leg empty). In the second coordinate the same dominance holds up to b then equality, or +1 throughout without T flip. If j,k are compatible, their separating real event is in one of these two phases and the dominance rule forces original j<k. If they are M, their old source/sink membership already gives j<k. Distinct group labels cannot coincide.

If j→k is M, its slope is below l_j of the preceding L leg and above q_k of the following R leg (where these legs exist), giving a strict cap join.

If j→k is compatible L, its real event is in phase1. When the S leg is nonempty, the difference intervals of j's and k's first virtual words lie strictly before a, because they share all grid positions from a onward. True post-event incomparable vertex indices must lie before a. In contrast the last real event of the S restricted cap leg at j has step index >=a. This connector event occurs strictly **earlier** in the descending B scan (larger B slope) than that final S event. Thus, as both are compatible L edges, the B positive cup from s ending j extends through k; projecting back reverses orientation and gives the required original decreasing cap slope comparison. If the S leg empty no comparison needed. The following R leg has negative original slopes, below an L slope, so no further difficulty.

If j→k is compatible R, the symmetric argument uses phase2. For a nonempty T leg its first original edge event on k has index >=b, whereas the connector incomparable event indices lie before b in the second coordinate. The earlier descending A connector event has greater A slope, so the reversed A positive cup from t through k extends to j, giving the strict original R cap comparison upon reversing order. If T leg empty none needed. Any preceding L slope is positive and larger than the R slope.

In all cases concatenate the two restricted legs with the real connector j→k into a strict original cap from s to t. Step count is

    (B^+_s-1) + 1 + (A^+_t-1) = B^+_s+A^+_t-1.           (2)

All original labels along it strictly increase, so an accidental repeat or hidden prior endpoint cannot occur.

## 5. Contradiction and full old-class saturation

The actual original cup and cap (1),(2) share endpoints s,t, their internal vertices are disjoint because they lie strictly below and above the endpoint chord, and thus give H'_st at least their summed step counts

    H'_st >= alpha_t+beta_s+1.

The old paid pair (s,t), with p forbidden as written label, has pinned score

    1+(h_s-t_s)+(h_t-t_t)+(H'_st-1-beta_s-alpha_t) >=3,

because each old singleton equality h_i-t_i=1 persists. This contradicts G^-=2. One insertion raises any old written path at most one, so G^-=3 exactly.

Combining this nonisolated branch with middle-height-two-equality-isolated-insertion gives arbitrary insertion saturation of the old no-isolation height-two equality class. In a mixed-side augmented stock with unchanged G2 the already known mixed-side mass bound gives contradiction by assigning the new label a sufficiently high paid price. For nonisolated above-chord insertion the preceding proof actually covers any assigned new role; if a triple M chain is incompatible with presumed unchanged baseline, contradiction even earlier. No claim is made about old equality stocks having isolated vertices or middle height greater than two.

## Native controls

The independent exact replay extends the physical no-isolation equality bank with random compatible or discordant p. It checks the actual component ranks, mandatory heads and two complete virtual sheets whenever old h stay unchanged; it constructs the cup through the three M vertices and the restricted cap tail transformations plus connector, checking exact A/B event-relevant inequalities, actual original strict chains, endpoints and pair score for all represented insertion roles. It includes variable-depth prices and cases where either tail leg is empty.


## Exact native replay (2027-01-01)
`python3 verify.py` exited 0. The independent geometry controls used 43 random equality stocks and 42 constructed complete-group stocks, 20,317 nonisolated insertion trials, and 5,712 hard insertions (4,896 with nonuniform original prices). Across all tie resolutions of the two pivots, 41,616 explicit convex witnesses comprising 218,416 vertices were checked, including 55,080 empty tail legs. These surviving hard examples have p in the middle of the selected M triple and an M connector; the proof also handles the extreme-p and compatible-connector roles, which this particular replay does not exercise. The exact counts are in results.json.
