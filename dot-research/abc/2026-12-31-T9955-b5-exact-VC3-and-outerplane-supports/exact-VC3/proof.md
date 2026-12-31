# B5 ordinary boundary-neighborhood VC dimension is exactly three

**Status:** exact general theorem, for all feasible fixed-circular-boundary B5 demand graphs with arbitrary hidden comparisons and arbitrary paid budget. This closes the earlier independently formulated ordinary VC=3 conjecture. The previous general upper 33 (analytic 41) is superseded; the independent-ground VC=2 theorem and other conclusions of that package remain unchanged. No arbitrary geometric ball or ellipse range claim is made.

Let H be the old conflict graph induced by a no-self physically planar signed matching witness in the disk, with old vertices on the boundary, no old transit, all hidden vertices paired by disjoint physical matching edges, and comparison edges plane in the full physical graph. For A a subset of old labels, the range family is {N_H(v) ∩ A: v any old label}, where N denotes the OPEN neighborhood; a vertex is not its own neighbor. The theorem is
```
sup_H VC({N_H(v): v in V(H)}) = 3.
```
The supremum is attained. The equality holds without a restriction to bipartite, prime, acyclic, straight-chord, or other special witness classes.

## 1. Only the two-demand Jordan rule is required

The rule, from the first section of the preceding *B5 boundary-neighborhood VC and outerplane support* proof, is recalled in full. If four distinct old boundary labels a,b,c,d occur in that order and ac,bd are demanded edges, then either both ab and cd or both ad and bc must be demanded.

Indeed choose directed literal paths from a to barred c and from b to barred d. No simple productive path visits both states of any paid pair: a visit to a state and then its mate would, by adjoining the old prefix and its reversed mate, force an old self conflict. Thus the physical carriers (comparison edge followed by arrival at the short matching edge and traversal to the reached literal) are simple old-to-old arcs. There is no old transit. The alternating endpoints force the carriers to meet at a hidden paid pair. If the two reached literals there are equal, switching suffixes yields ad and bc. If they are mates, switching using the mate-reversed other path yields ab and cd. These are actual literal concatenations; the physical matching edge is not used as an additional logical transit. Therefore if one required edge in each of the two alternatives is absent, ac and bd cannot alternate. This elementary necessary rule is sufficient for every step below; no higher-order strand result and no compilation of whole physical graph realizations is needed.

We also use the independently already proved theorem that the neighborhood VC dimension on an independent old ground set is at most 2 (and is attained). For clarity, the independent theorem follows by the same two-demand rule: any would-be shattered independent triple a0,a1,a2 has three outside witnesses b_i adjacent to the other two a's, not a_i. For each i, every a_i-b_j and a_k-b_i (j,k != i) must not alternate, because either switching creates a_i-b_i or a_i-a_k. Around the circle starting at a_i and ending at b_i the other B's must all precede the other A's, and on the return arc the other A's all precede the other B's. These conditions on the six crown labels force alternating A,B and b_i opposite a_i. To see this explicitly, the circular order has at most three runs of either color from the displayed two-arc pattern. If there is just one run of each color, the middle A would need its missing B both first and last in the B run. If there are two runs of each color, apply the pattern to the first and last of a two-or-more A run: the first A's missing B must be in the following B run, simultaneously first and last there; and the last A's missing B must be in the preceding B run, simultaneously first and last there. Both B runs would be singleton, impossible for three B labels. If there are three runs, all six are singleton and the two-arc condition makes b_i opposite a_i. An all-three witness b* then cannot lie in the open gap between the other two A labels containing b_i, since otherwise a_i-b* alternates with one a_k-b_i (k != i). These three gaps cover the available circle. This proves the independent-ground bound without reliance on any finite search.

## 2. A shattered ground set can have no interior chord

Suppose A of size d>=4 is shattered, with its induced circular order. Let ij be a demanded edge between nonconsecutive A vertices. Each open arc between i and j contains an A label, say k and l respectively. Choose a witness v of the pattern exactly {k,l} on A, in particular not adjacent to i or j. It cannot be k or l because the neighborhoods are open, and cannot equal i or j because ij is demanded but the pattern excludes both i and j. The witness may be another A label; the argument does not need it outside A. Wherever v lies, it lies on one open side of ij, and v joined to the selected point on the other open side alternates with ij. In either permitted Jordan switch, v would have to be adjacent to i or j, contrary to its pattern. Thus H[A] is a subgraph of the cyclic ground polygon, with only consecutive ground adjacencies.

Every subset of a shattered set is shattered. By the independent-ground theorem, no shattered ground set contains three independent labels. In particular any hypothetical four shattered labels must, after rotation/reflection, induce one of the following three graphs, with labels 0,1,2,3 in clockwise order:
- Matching M: edges 03 and 12.
- Path P: edges 03, 12, and 01.
- Cycle C: edges 01, 12, 23, and 30.
All three have both diagonals 02 and 13 absent. This list is exhaustive: a subgraph of the four-cycle with fewer than two edges or two adjacent edges has an independent triple; two disjoint edges, three edges, and all four edges give the displayed three cyclic types. We now exclude all three. No information about other old adjacencies is assumed apart from the stated patterns.

## 3. One elementary gap-exclusion lemma

Write the four A labels as a,b,c,d in circular order and retain the two absent diagonals ac,bd. The gap (a,b) is the open boundary arc between those consecutive A labels. Let R be an outside witness adjacent to all four. Let W be another outside witness whose neighborhood on A is exactly either the endpoint pair {a,b} or the complementary pair {c,d}.

**R and W cannot both lie in gap (a,b).** The four possibilities are:
1. W is local {a,b}, R before W. The demanded arcs a-W and R-c alternate. The switch alternatives require respectively W-c or a-c, both absent.
2. W is local {a,b}, W before R. The arcs W-b and R-d alternate. The alternatives require b-d or W-d, both absent.
3. W is remote {c,d}, R before W. The arcs R-b and W-d alternate. The alternatives require b-d or W-b, both absent.
4. W is remote {c,d}, W before R. The arcs a-R and W-c alternate. The alternatives require a-W or a-c, both absent.

All endpoint orders here are literal restricted circular orders: additional points anywhere do not affect them. Note that cases 3 and 4 only use R's adjacencies to a,b. Consequently a witness of precisely the local pair {a,b} and another of precisely the remote pair {c,d} also cannot share gap (a,b). This observation will exclude the two-center coincidence in the matching and path cases.

## 4. Eliminate matching and path by three required patterns

For M and P take outside vertices U,V,R with patterns {0,1}, {2,3}, and all four (respectively U,V,R). None of these patterns is an internal ground neighborhood in either M or P; hence the witnesses are distinct and outside A, even when shattering is allowed to use A vertices.

All three witnesses can only lie in gaps (0,1) and (2,3). Here is a direct check for both forbidden gaps using only the edges 12 and 30 and the absent diagonals, and the fact that 23 is absent in M/P.
- If U lies between 1,2, the demand U-0 alternates with 1-2. One switch needs U-2, absent; the other 0-2, absent. If V lies there, V-3 alternates with 1-2; one switch needs 1-3, absent, and the other V-1, absent.
- If U lies between 3,0, the demand U-1 alternates with 3-0; one switch needs 1-3, absent, the other U-3, absent. If V lies there, V-2 alternates with 3-0; one switch needs V-0, absent, the other 2-0, absent.
- If R lies between 1,2, R-3 alternates with 1-2. The two alternatives require 3-1 or 3-2, both absent. If R lies between 3,0, R-2 alternates with 3-0, requiring 2-3 or 2-0, both absent.

These statements also cover P: the extra edge 01 is never used as an absent edge. By the last observation of section 3, U and V cannot share either of the two remaining gaps. They therefore occupy different remaining gaps. R is in one of those gaps, and shares it with either the corresponding local-pair or complementary-pair witness. Section 3 excludes both. Contradiction.

## 5. Eliminate the four-cycle by five required patterns

For C, for each i modulo 4 choose W_i with neighborhood {i,i+1} on A, and choose R with all four. These five patterns are all outside the internal ground neighborhoods of the four-cycle, so the five witnesses are distinct and outside A.

Each W_i must lie in its own gap (i,i+1). It suffices to show this for W_0, pattern {0,1}. The previous U argument excludes gaps (1,2) and (3,0), using absent diagonals and missing adjacencies to 2,3; this argument did not require 23 absent. The remaining opposite gap (2,3) is impossible because a demand W_0-0 in that gap alternates with the demanded 2-3. Both switch alternatives require W_0 adjacent to one of 2,3, absent. Rotation gives all four required placements. Now R lies in some gap (i,i+1), which contains W_i. This is the local-pair case of section 3, impossible.

Thus four labels cannot be shattered. Together with the sharp lower bound below, the exact universal ordinary boundary-neighborhood VC maximum is 3. Notice that the formal proof did not rely on the preceding weaker 33/41 upper and never requires any three-strand or higher-order obstruction.

## 6. Physical lower and independent exact control

The old lower-three stock from the preceding VC package is restated as exact coordinate, comparison and matching data in replay.js. Use K4 on a three-paid-pair chain, then attach three private old pendant leaves to three of the clique vertices, plus one isolated old. The selected three clique vertices are shattered: they themselves realize the three two-element patterns; the fourth clique vertex realizes all three; the pendant leaves realize the three singletons; the isolated vertex realizes empty. This is an actual plane signed network, eight old vertices and six paid pairs. Its listed coordinates put all old vertices on the bottom boundary line of a topological disk and all hidden poles strictly above it. A finite half-plane rectangle closed outside the stock is one valid disk; its bottom boundary order is the stated old order, including the isolated vertex. Direct exact integer segment tests exclude nonincident crossings and incident overlapping rays. Actual BFS traverses only comparison-generated literal arcs, checks no-self and all learned edges, and confirms all eight patterns. It does not use coordinate labels as a proxy for learned demands.

A separate independent finite check enumerates ALL circular orders of the three required extra witnesses for M and P, or five for C, with the four A vertices fixed clockwise. For the three-representative audit:
- Matching: 120 raw orders, 24 pass the separate single-witness/ground rule, zero pass every known two-demand Jordan rule jointly.
- Path: 120 raw, 12 individually admissible, zero jointly admissible.
- Cycle: 6720 raw, 8 individually admissible, zero jointly admissible.

These are all required-order patterns, not merely samples. The checker treats all external-witness-to-external-witness adjacencies as unknown, therefore permissible in switch alternatives; it never rejects because an unknown edge might be absent. It uses only known positive demand pairs and known negative pattern/ground pairs. This independently tests the necessary obstruction at the correct level. The analytic proof, not the enumeration, is the general result.

The exact theorem refers to open neighborhoods of the circular B5 no-self demand graph. Closed neighborhoods, external queries not represented by old vertices, and unrestricted C-line physical ball-trace set systems are separate objects. The previously archived axax-free, outerplane-support and weighted linear-net results on independent grounds are not automatically extended by this theorem to arbitrary weighted ordinary neighborhoods.
