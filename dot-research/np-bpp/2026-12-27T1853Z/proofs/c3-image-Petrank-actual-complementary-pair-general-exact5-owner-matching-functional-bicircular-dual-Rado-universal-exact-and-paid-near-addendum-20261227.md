# Stronger universal complementary-pair source solver: actual owner matching and dual bicircular transversals

2026-12-27. This strengthens the preceding immutable proof on complementary NAE-pair sources. The earlier fixed-M phase triples remain a valid optional affine chart, but **distinct phase IDs in each external row are not necessary even for their Hall backfill**, since physical occurrence multiplicities suffice. More importantly, an actual matching of NAE/external factors to variable owners avoids all perfect-matching and girth assumptions on the NAE graph itself. It solves EVERY source of the fully paired class by a true nonaffine leaf/cycle backfill. On arbitrary proper exact-five sources, mechanical extraction of the actually available complementary pairs gives a universal explicit paid bound in terms of the pair count, without any YES premise. This is a scoped positive structural mechanism, not a generic small-pair-deficiency claim.

## 1. Correction/strengthening of the earlier three-variable phase chart

The preceding immutable file
c3-image-Petrank-actual-complementary-NAE-pair-balanced-exact5-cubic-matching-three-variable-phase-Hall-exact-near-graph-girth-2CNF-acquisition-proof-20261227.md
proved a disjoint triple phase chart from a matching of the actual NAE graph H and Hall SDR of one nonmatching edge per matched NAE vertex. It required distinct phase IDs in every remaining external row to describe the residual formula as proper width3.

For satisfaction via Hall that requirement is unnecessary. The actual external incidence between original external rows and phase IDs is a bipartite MULTIGRAPH: every physical external row has exactly3 original literal positions, and every phase has at most3 positions over the entire external inventory, because its block contains at most3 actual variables each occurring externally once. For any set S of rows, count the original positions INCLUDING multiplicities, to obtain

  3|S| <= 3|N(S)|.

Here N(S) is the set of distinct adjacent phase IDs. The inequality holds even if one row has two or three positions in a single phase. Thus the ordinary simple support graph also satisfies Hall. Match each external row to a distinct phase ID, choose any actual occurrence of that ID in its row and set the phase bit to make that signed readout true. If the row has both opposite signs of the phase, it may be automatically true; that does not impede the construction. All other matched-row providers have different phases, so no conflicting assignment is made.

Consequently the earlier maximum NAE-graph matching bound B<=|U|<=floor(h/g_H) works without the compressed incidence girth/no-repeat hypothesis. Its fixed-M 2SAT acquisition remains valid if one specifically wants a proper residual phase formula rather than only a satisfying word. The older stronger no-repeat hypotheses were sufficient, not necessary. The new solver below completely supersedes even the remaining matching-deficiency/girth restrictions for the full paired class.

## 2. Arbitrary actual proper exact-five source, mechanical complementary pairing

Start with any actual proper OR3 formula on n variables, each occurring exactly five times. No sign-balance or satisfiability hypothesis is needed. Group the actual rows by unsigned root triple and by their signed pattern. Pair opposite sign patterns on the identical actual triple, using disjoint physical row IDs; for duplicate rows use any one-to-one pairing between occurrences of complementary patterns, until one pattern's copies are exhausted. This finds the maximum number of disjoint such complementary pairs (each row has only its one complementary pattern). On proper distinct-row sources the pairing is simply unambiguous where the complement exists.

Let p be the count of actual paired NAE relations. Treat each paired relation as one factor node and every remaining physical row as one external OR3 factor. These factors OWN disjoint physical row IDs and together represent every source row. Each NAE factor's two physical rows are mutual complements, so both true is exactly the NAE condition on its three actual signed literals, and at most one of its owned physical rows can be false. An external factor owns its one physical row.

For every actual variable v let k_v be the number of NAE factors containing it. Each such factor consumes two of its five physical occurrences, so 0<=k_v<=2. The factor inventory consists of

  p NAE factors,  m-2p external factors,  m_c=m-p total factors,

where m=5n/3 is the original physical row count. Each factor is proper and contains three distinct actual variables. On the compressed bipartite factor-variable incidence graph, the degree of each variable is

  d_v=k_v+(5-2k_v)=5-k_v>=3.

Variable v occurs in at most two NAE factors, regardless of its other external occurrences. This is the critical actual local functional structure; no high-girth premise.

## 3. Exact owner acquisition by two Hall counts and ordinary matching

First match every actual NAE factor to a distinct incident actual variable (its owner). This is always possible: for any set R of NAE factors, its 3|R| actual incidences touch distinct variables each with at most TWO NAE incidences, hence 3|R|<=2|N(R)| and in particular Hall. Empty paired bank is allowed.

Starting from this matching, augment in the full compressed factor-variable graph until maximum cardinality. Every augmenting path preserves matched status of all previously matched factor vertices, including all NAE factors. The final matching saturates ALL variables: for any variable subset W, total incidences >=3|W|, every factor holds at most3 of these, hence |N(W)|>=|W|. Hall on the variable shore gives maximum cardinality n. The augmenting algorithm maintains the required NAE saturation without any need to force their initial owner labels permanently.

Thus every actual variable is matched to exactly one factor, every NAE factor has exactly one distinct owner variable, and exactly n-p external rows have distinct provider variables. If external factors have importance weights, the same constraint can be realized by ordinary weighted matching, giving overwhelming lexicographic priority to saturating all NAE factors, then desired nonnegative external coverage weights, and then cardinality (or enforce both saturations first if required). The unweighted guaranteed deficiency below uses maximum cardinality; no guarantee of a universal small weighted loss.

Set the provider variable of each matched external row to the signed Boolean value making that actual row's selected literal true. These provider variables are all distinct and none is an NAE owner. Every actual variable not an NAE owner is one of these providers in the exact-five maximum-cardinality construction; in a general measured matching it is harmless to set any remaining nonowner variables arbitrarily. Do NOT change these fixed nonowner values during NAE backfill. Hence all matched external rows are protected throughout.

## 4. Functional owner graph and exact nonaffine NAE backfill

Each NAE factor r has one distinct actual owner variable x_r. It occurs in r and at most one OTHER NAE factor because k_{x_r}<=2. Form a directed graph on the actual NAE factors. If x_r occurs also in NAE factor s, put the actual arc r->s labeled x_r. Otherwise its owner is a private NAE root, represented as an outdegree-zero node (its variable still exists and will be set when processing that factor). There are no loops because the two paired factor IDs are distinct; arcs can form a two-cycle with distinct owner variables. Every factor has outdegree at most one, so each weak component has either:
- one outdegree-zero terminal together with directed in-trees, or
- one directed cycle, with directed in-trees feeding its vertices.

This follows by following the outgoing successor from each vertex, or by edge counting. An incoming arc s->r is precisely an actual other factor's owner variable appearing in r, and the owner x_r is distinct from all incoming variables. Any nonowner variables already fixed, and there can be at most two incoming owner variables at r because r has three distinct roots.

Process all directed tree vertices from leaves toward their sink/cycle, equivalently repeatedly process vertices whose incoming owners have all been assigned. At a processed vertex r, its two other actual root values are fixed: they are either external/nonowner values or incoming already assigned owner values. The remaining owner bit can ALWAYS be set to satisfy the actual NAE, regardless of those signed values. If the two known NAE literals agree, choose the owner literal opposite; if they differ, either bit works. This assigns each owner exactly once. Any downstream NAE constraints are not yet enforced, so no protected prior factor is damaged. At an outdegree-zero sink the same procedure applies last, using its genuine private owner variable.

On a remaining directed cycle, each factor has exactly one unassigned owner of its own (outgoing arc) and exactly one unassigned other owner from its cycle predecessor (incoming arc); properness and distinct owner IDs ensure these are two distinct physical variables. The third actual root is already fixed (external/nonowner or incoming tree). Each cycle factor now has one definite signed literal, and it suffices to make either of the two cycle literals opposite it. Set each factor's OWN outgoing owner variable to that opposite signed value at this factor. All such owner variables are distinct and each factor thereby independently has two opposite actual literal truths, irrespective of its predecessor's assignment. The simultaneous choices satisfy every cycle NAE relation, including length-two cycles and arbitrary local signs at different endpoints. All tree factors previously enforced remain true since no cycle owner occurs at a processed tree factor (it occurs in its own factor and its cycle successor). This is an exact finite actual backfill, not a relaxation or a globally consistent sign-gauge assumption.

All p NAE relations are now true, hence all 2p original physical paired rows true. All n-p matched external physical rows have their chosen protected literal true. Only the remaining external rows can be false, exactly

  (m-2p)-(n-p)=m-n-p=2n/3-p

unmatched external IDs. Verify every actual original row after backfill. Thus deterministic polynomial work constructs an actual Boolean word with

  B <= 2n/3-p,       B/m <= (2/5)(1-3p/(2n)).

The right side is nonnegative since each variable belongs to at most two NAE factors, so 3p=sum k_v<=2n. This counting includes all original rows, no deletion of a true paired constraint. It holds for EVERY actual exact-five input after mechanical extraction of its available complementary pairs; it is useful when their number is large enough. If p=0 the result is the ordinary maximum matching witness baseline with defect at most2n/3; it is not an arbitrary small-gap approximation on all sources.

When p=2n/3, every root has precisely two NAE incidences and one external occurrence, the prior fully paired balanced sign class. Then m_c=n, the compressed factor graph is 3-regular bipartite on n+n vertices, a perfect matching immediately supplies all owners/providers, and B=0. **EVERY formula of this verified class is SAT, independent of the NAE multigraph's perfect-matching status, connectedness, girth, or signs.** In particular this class has no fixed positive-gap NO at all. No fixed-gap preserving reduction from arbitrary fixed-gap YES/NO into this full class is possible by any ordinary promise-preserving interpretation, for the elementary reason that the NO side is empty. For p=2n/3-o(n), the general defect bound likewise precludes fixed-gap NO along that subclass. These are structural conclusions, not an NP complexity separation.

More generally for a proper OR3 source of other degrees, the same exact functional backfill applies whenever a verified disjoint complementary-pair partition gives k_v<=2 for all variables and a matching saturates every NAE factor. Such saturation follows from the first Hall count without an exact-five premise. Augmenting to maximum supplies a measured additional external-row deficiency (#external - #external matched). The universal numeric exact-five formula above uses precisely the d_v>=3 Hall on the variable shore.

## 5. Dual bicircular rank explanation and generalized provider choices

For the fully paired class the exact owner-matching theorem has a useful independent matroid interpretation. The actual loopless cubic NAE graph H has h=p vertices, n=3h/2 edges, with actual variables as edges. External rows partition these edge IDs into triples. The bicircular matroid M on E(H) declares a set independent if every connected component of its edge subgraph has at most one cycle (trees and unicyclic components, including isolated vertices and two parallel edges as a 2-cycle). This is an ordinary matroid:
- heredity immediate;
- exchange: for independent F,G with |F|<|G|, suppose no edge of G\F can be added to F. Every unaddable edge has both endpoints in unicyclic components of F (either the same saturated component or two such components), because an edge incident to a tree component always keeps at most one cycle. Let W be the union of vertices in saturated components of F. All G\F edges lie inside W. F has exactly |W| edges within W, while independent G has at most |W| there, and outside W G is a subset of F. Contradiction to |G|>|F|.

The rank of A subset E is

  r_M(A)=h-t(A),

where t(A) is number of tree components of the spanning graph (V(H),A), counting isolated vertices. Indeed in a tree component its full edge set has rank |C|-1, while in a connected component with a cycle a spanning tree plus one non-tree edge has rank |C|, the maximum permitted in that component. Every cubic H component has a cycle, so r_M(E)=h, rank of the dual is n-h=h/2=m_ext.

For an actual set T of variables, dual rank is

  r_{M*}(T)=|T|+r_M(E\T)-r_M(E)=|T|-t(E\T).

Take T to be the entire incident-variable union of any subset R of external rows, so |T|=3|R| since each variable has exactly one external occurrence. Each tree component C of H[E\T] must use |C|+2>=3 incident half-edges removed into T: original cubic degree sum 3|C| minus twice its retained |C|-1 edges. This includes deleted edges whose two endpoints happen within C; charging each deleted edge at most twice over all tree components is still correct. Therefore 3t(E\T)<=2|T|, giving

  r_{M*}(T)>=|T|/3=|R|.

The classical Rado/partition-matroid intersection criterion now guarantees a dual-independent transversal choosing one actual provider edge from every external row. It has size m_ext=r_{M*}(E), hence is a dual basis S. Its complement J=E\S is a bicircular basis, so every component of H[J] is exactly unicyclic (no isolated/tree component, since total rank h). Its actual signed pin values may be ARBITRARY. Orient its one cycle cyclically and attached trees toward it; each NAE vertex then owns one unique outgoing edge. This is precisely the actual nonaffine backfill of §4. For externally matched providers choose their true literal pin values. All physical rows satisfied.

Conversely, a provider set S of size m_ext can be extended to such an owner matching of every NAE factor if and only if its complement J is a bicircular basis: ownership injectively assigns one incident edge per vertex, and each component of J then has at least as many edges as vertices; since |J|=h this is equality throughout, hence unicyclic. A unicyclic graph has the outgoing-edge ownership just described. Thus the matroid formulation precisely characterizes this stronger arbitrary-provider-pin guarantee, not all possible satisfying source words. It also permits weighted selection of providers in a verified restricted bank via ordinary weighted dual-bicircular/partition intersection if the needed allowed choices remain feasible. The unweighted full incidence perfect matching of §§3–4 is the simpler implementation of the universally feasible base class; no costly matroid routine necessary there.

## 6. Independent actual controls and scope

Root independently tested all 262144 actual literal signing patterns on a fixed cubic K4 NAE graph with external rows, and a separate set of 256 fixed signing patterns on an actual cubic multigraph with h=10 NAE vertices and n=15 root edges whose central vertex deletion yields three odd components and therefore NO perfect matching of H. Every true physical formula was solved by the compressed factor owner matching + actual nonaffine backfill. These are independent finite controls of arbitrary signs and the genuine absence of an H perfect matching; their full raw generation/replay is root's separate evidence, not needed as proof. The mathematical theorem above is deterministic and universal within the precise paired format. The high-width torus carrier of the previous proof remains a valid exact physical control, and no actual source girth is claimed.

No arbitrary hard source is presumed to have numerous complementary pairs. The actual paired count is easily checked and useful even at high physical width, but the principal fixed-gap NP-line bottleneck remains when this and other local-pair structures are sparse. No universal NP inclusion follows.
