# Unrestricted matching-plus-one lower for an apex over any forest, and exact linear-forest price

## Theorem and scope

Let F be any finite forest on old roots, and Z one additional old root demanded adjacent to every root of F. The remaining demanded old pairs are exactly its forest edges. Prescribe any circular old-site order in the actual signed-pole disk model with arbitrary hidden comparisons and no new direct old-old comparisons. Every actual realization with F nonempty has

                       t >= nu(F)+1,

where nu(F) is the maximum matching number of F. If F is empty, Z alone needs zero. If F consists entirely of isolated roots and is nonempty (nu=0), its apex-star demand has exact price one (one actual matching pair, Z contacts one pole, every other root the opposite pole, in their one contiguous boundary arc around the apex).

The lower is valid for every prescribed order and arbitrary physical hidden structure; it is not an upper or an equality statement for arbitrary trees. Feasible orders are separately classified in b5-circular-apex-forest-order-feasibility-proof.md. If F is a linear forest (disjoint union of simple paths, including singleton components) and its order is feasible, the lower is attained:

                  t_min = 1+sum_i floor(m_i/2),

where m_i is the number of roots in its ith path component. No all-caterpillar exact-price assertion is made.

## 1. Saturating the matching lower gives real direct contacts on every coordinate

For r=nu(F)>=1 choose any maximum matching of r disjoint forest edges. For each choose an actual simple signed conflict route in a productive satisfiable bank with nonempty old word traces. At every visited paid coordinate its two endpoint words force opposite negative requirements. If two matched-edge routes shared any paid coordinate, their four distinct endpoints would have signs p,q and either p,q or q,p. Thus two cross pairs of those four old endpoints conflict, either A-D and B-C or A-C and B-D. Together with the two original matched edges either cross choice is a four-cycle in F, impossible. This applies to the actual forced signs of the endpoints even if the direct requirements were elsewhere. Thus the r selected paths use disjoint nonempty sets of paid coordinates, and t>=r.

Suppose for contradiction t=r. Each selected route then uses exactly one coordinate, and the r paths exhaust the original actual paid pairs. Its two old endpoints directly contact opposite poles of that pair (the route is the two old contact edges around the actual matching edge). These are original physical contacts. No claim is made that these are their only requirements, or that unmatched forest vertices are irrelevant to other demands.

Contract the chosen matched edges in the *abstract forest F*. Retain the vertices representing matched edges and the forest edges between those vertices (omit unmatched-root vertices for this combinatorial index graph only). The result is itself a forest. Each edge of this index forest represents the unique original forest edge joining two respective matched endpoint groups. Indeed contracting edges of a forest preserves acyclicity and cannot generate parallel edges: two such original cross edges together with portions of the two matched edges would form a cycle. The unmatched roots can still be endpoints of arbitrary demanded routes in the original network; they are not private poles and never serve as internal transit, so omitting them in this index graph does not allow any new hidden comparison.

### 1a. Every actual comparator respects the index forest, with its exact polarity

Consider an actual hidden comparator between a pole u of matched pair j and a pole v of distinct matched pair k. The matched old endpoint of j directly contacting bar(u) and the matched old endpoint of k directly contacting bar(v) have a valid actual conflict route through the two matching edges and this comparator. In negative-requirement logic, bar(u) negative yields u positive, the comparator forces v negative, incompatible with the other old's bar(v) requirement. Thus the corresponding original old pair must be a forest edge.

Therefore there can be an actual comparator between matched pair groups only when their unique cross forest edge exists. Moreover if this edge is between U of group j and W of group k, and their own direct matched requirements are h_j,h_k, the only possible actual comparator between these two groups is q_j--q_k with q_j=bar(h_j), q_k=bar(h_k). Every different choice of actual poles would imply a different and prohibited cross old edge by the same direct physical route. Extra requirements at these roots do not weaken the implication. Duplicate occurrences of the same comparator are harmless, and matches of private poles themselves are the original paid edges, not arbitrary comparison routes.

No logical implication between distinct paid coordinates bypasses actual hidden comparators by passing through an old root, whether matched or unmatched: old positives can serve as sources and old negatives as terminals, but old roots cannot be internal transit in the productive hidden implication paths. Thus the combinatorial index forest contains every possible actual connection between distinct paid pairs in the entire arbitrary hidden network.

### 1b. Direct-contact arrow selection

For each matched pair index j, apex Z demands conflicts to both of its original matched old endpoints. Its word has a nonempty trace, so cannot force both opposite signs of that coordinate. Choose a matched endpoint U_j such that Z does not force the sign opposite that endpoint's own direct matched contact. Its demanded signed conflict route to Z cannot visit pair j (a visit would force Z the opposite sign of U_j, which directly requires its own sign). No direct comparison is permitted. Choose any simple conflict route starting at an actual direct old requirement of U_j. Its **first visited paid pair** is therefore some k!=j. Since this starts through the actual old contact, U_j directly contacts that pole of k. The matched old endpoint W_k of pair k requiring the opposite sign then conflicts with U_j through the single physical matching edge of k. Thus U_j--W_k is a genuine forest edge.

The conflict route's opposite endpoint Z forces W_k's matched sign on k, by the reversed-complement path suffix: on every visited coordinate the endpoints force opposite signs. We have selected an arrow j->k of the contracted forest index graph, labeled by the original edge U_j--W_k, with the **actual direct U_j old contact** at the pole opposite W_k's matched sign, and the **forced apex sign** equal to W_k's matched sign. There is at least one outgoing arrow from every matched index. This choice deliberately uses an original direct contact at the first matching step; a mere remote sign entailment would not suffice for the next physical argument.

A finite directed graph in which every vertex has an outgoing arrow has a directed cycle (successively follow outgoing arrows). Its underlying undirected adjacency here is a forest and has no loops. Thus the cycle is a two-cycle j<->k. The unique original forest edge connecting these groups must label both arrows; let it have endpoints U in group j and W in group k. Denote their own actual matched negative contact poles h_j,h_k and their mates q_j,q_k. The two arrows imply actual direct contact edges

                       U--q_k,       W--q_j,

in addition to their own matched-edge contacts U--h_j, W--h_k. They also imply that the apex Z forces both h_j and h_k. All these statements concern the original network.

### 1c. A shorter original direct-contact theta argument

The apex forces h_j and h_k. We show that it must **directly contact** both of these actual poles. The opposite sign q_j is feasible in the original bank since its designated matched old mate V directly requires q_j. By binary-clause unit entailment, some actual direct requirement ell of the apex Z implies h_j (including the case ell=h_j). Because t=r, every physical sign has exactly one designated matched old root R directly contacting that sign, one endpoint of its own identified one-pair matched route. The designated root R for ell therefore forces h_j.

Both V and the other two-cycle endpoint W directly require q_j. Consequently R must conflict with V and W. R cannot equal V or W, since its feasible word would then force both h_j and q_j. If R differs from U as well, the four distinct original forest roots R,V,U,W give a demanded four-cycle R--V--U--W--R, impossible. Hence R=U. Its designated matching sign is uniquely h_j (even if U also has arbitrary other direct requirements), so the original direct apex requirement ell has to be h_j. Therefore Z actually contacts h_j. The identical argument at pair k gives its actual direct contact h_k.

Now the following three paths are genuine original physical paths, internally vertex-disjoint, with the same two hidden endpoints:

           h_j -- Z -- h_k,
           h_j -- U -- q_k -- h_k,
           h_j -- q_j -- W -- h_k.

They form a physical theta subgraph, whose three distinct internal old roots Z,U,W lie on its three different branches. A theta is a two-connected subdivision of three parallel paths, and every face boundary consists of two of its branches. Thus no one exterior face can contain those three branch-interior old roots. Restricting the actual disk drawing to this subgraph would place all three on its common exterior face, impossible. This proves the matching lower immediately, with no need for a long implication prefix after the old apex contact. The same argument extends to any C4-free graph; see the separate b5-circular-apex-C4-free-matching-plus-one-lower-proof.md.

### 1d. Independent backup by actual separated forcing prefixes

Delete the undirected adjacency edge j-k in the index forest. The two resulting subtrees on its respective sides are disjoint. By Section 1a the only possible comparator between those sides is q_j--q_k; if it is absent there is no such comparator. Its two possible logical negative-requirement arcs are exactly h_j->q_k and h_k->q_j.

Since apex Z forces h_j and h_k, all literals reached by any implication prefix from its original direct unit requirements are compatible with those signs. In particular none of these prefixes can visit q_j or q_k, their opposite signs. Take an actual shortest forcing implication path starting at some direct requirement of Z and ending at h_j. Such a path exists by unit entailment in a satisfiable binary clause bank (h_j is forced and its opposite feasible, as directly used by the matched mate old root). A logical prefix beginning on the k-side of the index forest cut could enter the j-side only by h_k->q_j, contradicted by the already forced h_j. The same obstruction applies if it tried to leave and re-enter. If its initial pair lies in a third disconnected component of the index forest it cannot reach j-side at all, because every hidden comparator corresponds to an edge of that forest. Thus the whole prefix to h_j is within the j-side. Similarly a forcing prefix from Z to h_k stays within the other side: its disallowed crossing into k-side would end at q_k. This argument uses all actual comparisons of the arbitrary network, not just the previously selected matching paths.

Expand the two logical forcing paths into actual physical paths starting with their original old contact from Z, traversing signed matching/comparison steps, and ending at their required physical poles h_j or h_k, **before** any final matching traversal at that terminal negative sign. The paths are simple; a shortest feasible-literal path cannot repeat a literal or visit the opposite sign, and therefore cannot repeat any corresponding coordinate. In particular the prefix ending h_j never visits q_j (nor earlier h_j), and the other never visits q_k. Their respective hidden coordinate sets are within disjoint subtrees, so they share no physical hidden vertex or edge. They share only their old source Z. The reverse of the first prefix followed by the second is accordingly a simple actual h_j--...--Z--...--h_k path. It cannot use another old root internally, including every unmatched old root, by the original signed path premise.

The two direct-contact arrows also supply the explicit physical paths

                    h_j -- U -- q_k -- h_k,
                    h_j -- q_j -- W -- h_k.

The last/first matching edges q_k--h_k and h_j--q_j are actual. These two paths are internally disjoint. They are also internally disjoint from the apex path, whose prefixes stay in separate pair-subtrees, avoid q_j and q_k, and have no internal old root except Z after being joined. Thus in the original physical graph there is a theta subgraph between the two distinct hidden poles h_j,h_k with the three different old roots U,W,Z each internal to a different branch.

In every planar embedding of the theta graph (subdivision of three internally disjoint parallel paths), each facial boundary is a cycle of two of its three branch paths. It is 2-connected and has three faces; in particular its exterior face cannot contain interior vertices of all three paths. The actual disk drawing restricted to this subgraph would put U,W,Z on its common exterior face, since all three are on the prescribed original disk boundary. This is impossible. No assumption about the original hidden graph being a tree or about its faces being simple was used: the actual physical theta subgraph alone creates the contradiction.

Hence t=r is impossible. The lower nu(F)+1 follows for every nonempty forest.

## 2. Exact linear-forest price

When F is a disjoint union of paths, its feasible orders under the independent apex-forest feasibility theorem force each component to occupy one contiguous linear block after Z. Inside each component the relative order must be one of the completely classified path endpoint-swap orders from b5-circular-apex-path-arbitrary-order-feasibility-and-exact-price-proof.md, obtained by restricting to that component and Z. The small orders m_i<=4 have the explicit conventions in that theorem. Conversely all such component blocks are realizable, with the following sharp joint construction.

For each path component of m_i old roots, partition its path edges into floor(m_i/2) consecutive blocks of two edges except one single-edge block if m_i is even. Choose the single-edge block so any permissible endpoint swaps stay inside their two-edge block; use the earlier path construction exactly. An isolated root (m_i=1) has no block. Ordinary two-edge block centers are middle in the boundary block interval; swapped-end block centers may be at an extreme, and are handled by the inverted-pole version. Neighboring blocks within one original path share only a single extreme old root. Different components share no old endpoints.

Use **one common apex pair** p,q for the entire disk, with Z directly contacting p. For every star block use its one actual pair a,b, comparator q--b, opposite old contacts across each path edge, ordinary or inverted placement as previously proved. An old root that has any a requirement already forces q-negative via that pair's comparator; any path root without an a requirement directly contacts q. This includes all isolated forest roots. As before those required q contacts lie at block boundary endpoints or at isolated rim positions; draw the common q-to-boundary artificial sector separators at all block interval ends and isolated sites, retaining direct physical q contacts only where needed. Each ordinary/inverted/single-edge block fits its own sector by the proved local construction. All sectors have disjoint interiors and share only q and appropriate old endpoints; the apex p-q matching and Z-p contact lie in the complementary wrap sector.

In the q-negative fiber all block pair signs are independent. Hence two forest words conflict iff they require opposite signs of a shared block, giving precisely the edges of their own path component; distinct components are compatible. Individual root words nonempty. Apex p-negative makes q-positive and forces all b poles negative, so it conflicts with every root, including isolated roots directly requiring q. The continuous projection is exact by the sign-bank bridge. The actual paid count is

                    1+sum_i floor(m_i/2)=1+nu(F),

which attains the unrestricted general matching lower for every feasible linear-forest order.

For arbitrary caterpillar trees the independent finite center-switch construction establishes feasibility but not this exact price. The lower can be strict: a forest star whose at least three leaves form two nonempty rim runs separated by its center, with apex outside, is the earlier split tripartite demand and requires three pairs rather than its matching-plus-one lower two. We make no all-caterpillar exact-price claim.
