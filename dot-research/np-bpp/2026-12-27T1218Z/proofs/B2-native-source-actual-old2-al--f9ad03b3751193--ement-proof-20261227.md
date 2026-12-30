# Stronger no-source-girth resource matching: any old2 endpoint

Frozen 2026-12-27. Concise extension to the actual old1/old2 true-tail functional gain theorem, with strict finite proper-degree-five difference. Pure ordinary OR3, no source girth and no balanced sign. No numerical stock run.

Mother:
 B2-native-source-actual-old1-old2-true-tail-assignment-local-deficit-functional-chunks-no-source-girth-progress-proof-20261227.md

## 1. Actual local resource graph

Let w be an arbitrary incumbent of an actual proper OR3 source of total label occurrence degree at most five. Use the same old row types, flip notation, and arbitrary region U as the mother theorem. Let G(U) be initially bad rows with their full triple in U. Potential-loss rows P_U are old1 with sole true owner in U, and old2 with both initially true labels in U. Let I_U be their fully internal subset. Rows outside P_U cannot become false under any flip subset of U.

Change only the matching used to acquire representatives:
- an actual old1 row has the single allowed resource endpoint equal to its initially true owner, as before;
- an actual old2 row has **all three** physical labels as allowed resources, including its initially false label.

Choose an ordinary maximum matching from I_U to distinct actual resource labels, of size rho_U. Set
     p^res_U = |P_U|-rho_U,     B^res_U = |G(U)|-p^res_U.
This graph contains the true-tail graph of the mother theorem, so rho_U>=nu_U and the new measured margin is no smaller. An old2 resource is bookkeeping, not an assertion that its chosen label alone must flip or that it is the actual true antecedent. Old1 cannot be given arbitrary false-head resources in this proof, since a chosen false head need not be flipped in a true comparator.

## 2. Actual comparator arcs and the bookkeeping orientation

Suppose a true original exact target exists, with unknown flip support T. Restrict to T_U=T intersect U. Every goal in G(U) has at least one actual label in T_U; mark one such label per goal. Old3 rows cannot fail under subsets of T_U, since the exact target does not flip all their labels.

For each matched internal row, add a representative edge as follows, only if its real obligation is active in T_U:
- old1: if its sole true owner (the assigned resource) is in T_U, actual target truth supplies some false head in T_U. Use their physical pair, owner and chosen head.
- old2: active means BOTH its initially true labels are in T_U. Actual target truth then supplies its originally false label in T_U because the row is fully internal and the target satisfies it. ALL three physical labels are in T_U. If the assigned resource is a true label, use its pair with the false head. If the assigned resource is the false head, use its pair with either of the two true labels. This selected physical dependency pair always includes its assigned resource.
- inactive rows cannot be lost under any subset of T_U; add no edge.

Orient each selected edge FROM its actual assigned matching resource to the other endpoint solely as bookkeeping for the partition lemma. For an old2 with false-head resource, this is the reverse of the actual repair direction. The selected physical edges and their endpoints have not changed; no fake row/variable is inserted. Distinct matched resources give outdegree<=1 in the bookkeeping orientation. Each label is incident to at most five chosen physical edges because each uses a distinct actual original row and actual endpoints of that row; hence indegree<=5. The resulting graph is a functional pseudoforest for partition purposes. It may reverse an actual implication, which is harmless for **counting cut edges**, not a new logical implication.

If a represented actual old1 row is lost by flipping a chunk S subset T_U, its oldtrue owner is in S and the chosen false head is outside. Thus its selected physical dependency pair is cut. If a represented actual old2 row is lost, BOTH actual oldtrue labels are in S while its actual false head is outside. Therefore its selected dependency pair is cut, regardless of which oldtrue endpoint was selected and regardless of the bookkeeping orientation. Such a loss can occur in at most one disjoint chunk because it requires its true antecedent(s) in that chunk. Counting cut edges at their bookkeeping sources is adequate for total losses across chunks, even when the actual lost row is charged in the opposite endpoint's chunk. Do not claim each individual chunk loses only its outgoing bookkeeping arcs; only the aggregate inequality is used.

All unrepresented actual potential rows can lose in at most one chunk (old1 true owner or old2 both true antecedents must be present). They are paid by p^res_U, without deleting any original row. Represented inactive rows have no loss; old3 never lose on subsets of T_U.

## 3. Same actual no-girth chunk progress, with improved measured margin

Apply the proved functional tree/cycle partition lemma to the bookkeeping orientation on T_U: at size parameter L, chunks connected by the actual selected physical edges, size<=6L, number of cut representative edges<=2|T_U|/L. The lemma needs outdegree<=1, indegree<=5 and counts each cut once; both hold. It does not require its orientation to coincide with an original logical rule.

Across disjoint chunk moves measured against the SAME incumbent:
       sum actual gains >= |G(U)| - p^res_U - 2|U|/L
                        = B^res_U - 2|U|/L.
If B^res_U>0 choose L=ceil(4|U|/B^res_U). The genuine sum is >=B^res_U/2, yielding an actual positive connected move of size <=6L. No source girth is used, because all possible active represented old2 dependencies are explicitly charged to crossing physical pairs, and unrepresented old2 are paid.

For mechanical enumeration build an actual undirected candidate graph for the internal rows selected by the resource matching: old1 owner to either false head; old2 its false head to each initially true label (or just the possible pairs containing its assigned resource). Every chosen dependency edge of the existential comparator belongs to this graph. Per actual source row a label has at most two of these candidate links and total incidence degree<=5, so undirected degree<=10 (the preceding conservative 15 bound also works). Enumerate actual connected label sets <=6L via bounded walks, evaluate their flips on ALL original rows, accept only actual strict gains. Time 2^{O(L)} poly(N). Weighted greedy row-disjoint true gain follows unchanged: each selected <=6L-label candidate touches <=30L physical rows and can block <=90L label-disjoint positive comparator chunks. The latter total positive gain >=B^res_U/2, so the genuine selected simultaneous gain >=B^res_U/(180L). No double-counting of a physical row because selected touched-row sets are disjoint. For U all variables and B^res=h-p^res, h<=5n/3 and L<=6n/B^res, giving at least (B^res)^2/(1080n). No fixed false head, no bad-goal distinct selected heads, no comparator given.

## 4. Strict small actual control of the measured margin (not high-girth/regular claim)

Use five distinct actual labels a,b,c1,c2,c3 and four proper positive OR3 rows
   (a OR b OR c1), (a OR b OR c2), (a OR b OR c3), (c1 OR c2 OR c3).
This is a connected source of degree at most five (not an exact-five regular source and not a high-girth source). Incumbent a=b=1,c1=c2=c3=0 has three old2 rows, one bad row, no old1, so h=1. Original exact YES: set c1=1 and leave all other bits unchanged.

For global true-tail matching the three old2 rows have only true resources a,b, so nu=2, p=1, B=0. The stronger resource matching assigns row i its distinct actual false head c_i; rho=3,p^res=0,B^res=1. Thus the stronger mechanical inequality is genuinely strict on an actual proper bounded-degree source. Its true strict move is the single flip c1; this confirms no fake dependency orientation was needed to accept. This is an elementary finite witness to the difference in certificates, not a hard-distribution control or a claim that exact-five reduction images always have this favorable margin.

## 5. Acquisition and reduction scope

Use the earlier arbitrary-region maxclosure LOWER bound based on a fixed **true-tail** assignment only. Its modular label costs charge every potential loss row at a chosen true label; the normalized row reward for a wholly internal old1/old2 representative is safe. For any U this gives F_q(U)<=|G(U)|-p^tail_U<=B^res_U. Hence after acquiring U target-independently by that mincut, use the new actual internal resource matching to improve its budget and choose the smaller L when positive. The fixed true-tail charge remains valid even on region boundaries.

Do NOT substitute false-head resource assignments into the same previous modular label cost rule without a new proof: a losing old2 row can have both true labels in U and its actual false resource outside U. Charging its potential loss only to a false resource inside U could undercount boundary obligations. The exact local P_U/I_U resource matching here counts all such potential rows and is sound. We have not derived an exact polynomial optimizer over U for the stronger objective.

The all-word cardinality bound rho_U<=|U| still applies; for a global proper exact-five formula, p^res>=q1+q2-n, so the random-word negative-margin limitation remains. Every allowable old1 resource is still its sole true owner; the separated ordinary occurrence-copy gadget sensitivity obstruction also remains. This is an actual strictly stronger conditional progress theorem, not guarantees about universal positivity or persistence under moves. It can apply to source formulas without high source girth, but no target-independent randomized reduction with universally favorable trajectory is established. No NP inclusion or lower bound.
