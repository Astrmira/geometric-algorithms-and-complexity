# No literal incompatibility K5 in a general signed eight-pair K17

## Result

In the actual arbitrary-signed normalized plane B5 network on eight pairs and a hypothetical clique of 17 old sites, its literal incompatibility graph F contains no K5. In particular the degree-two support graph S has maximum degree at most four (the neighbors of any S vertex are pairwise incompatible required-negative literals). This is a new necessary constraint for the remaining general K17 question, after the separately certified upper c(8)<=17. No finite enumeration is used.

We use the exact c(t)=2t for t<=7, the signed forcing-region lemma b5-conditioning-forcing-regions, and safe contractions of actual contact and matching edges. The key geometric resource is that each outside coordinate whose two signs are both compatible with a group literal cannot be visited by a conflict route issuing from it.

## Proof

Suppose five actual required-negative literals q_1,...,q_5 are pairwise incompatible. They have distinct paid coordinates (if two were opposite poles of one pair, no third individually feasible sign could be incompatible with both). Define group i as all old traces forcing q_i negative. They are disjoint. Each group has size at least three: condition on the opposite sign, eliminate the now fixed pair, and at most 14 olds can retain a nonempty trace (c(t)<=14 for t<=7). Therefore at least 17−14=3 old traces force each sign.

For the five q_i use the genuine connected matching-closed forcing regions R_i of b5-conditioning-forcing-regions Section 2. They contain disjoint sets of paid coordinates, every group old has a direct contacted literal in its own region, and every conflict path used to separate two olds inside one group can be chosen avoiding all other regions. Put t_i=|pairs(R_i)|, T=sum_i t_i; 5<=T<=8. When t_i=1, its only actual direct forcing literal is q_i itself (the opposite pole cannot imply that individually feasible sign). Thus every old in a singleton region directly contacts q_i.

If T>=7, some region is a singleton (all five cannot have size at least two), and after deleting the other four regions its internal group still forms a clique, using only its own singleton pair and the k=8−T<=1 outside pairs. Fix its group sign and delete its known pair. The at least three group olds would require at least three distinct feasible assignments on at most one remaining pair, impossible. Thus T is 5 or 6.

For every singleton region i choose two distinct outside paid coordinates as follows. Delete the other regions (retaining just the old words in group i and the surviving original hidden structure, which still has a clique by the forcing-region internal-path lemma). After fixing q_i negative, their traces depend only on outside coordinates having direct contacted poles in group i, since all others' contacts have been removed. For each original group old, choose one original feasible witness. The projections of these witnesses to the outside directly contacted coordinates must be pairwise distinct: otherwise two projected witnesses would satisfy both corresponding reduced words in the reduced bank, contradicting that retained clique. At least three different projections require at least two of those directly contacted coordinate bits to vary. Select any two such coordinates, and call this set C_i. Each has an actual direct contact from one of the group olds, and each of its two signs has a simultaneous original witness with q_i negative (because it varies among these chosen group witnesses). This is an actual compatibility property, not one merely in the artificially enlarged deletion-only bank.

We will use two physical route facts. First a genuine hidden conflict route between q_i and q_j avoids every other forcing region R_l. Indeed each endpoint is compatible with bar(q_l)-negative (each q_i negative forces q_l positive), and an intersection with any defining route of R_l, whose other endpoint is bar(q_l)-negative, would by signed concatenation imply one of those feasible pairs incompatible. Second such a route cannot visit any paid coordinate in C_i union C_j: at every coordinate it visits its endpoint negative signs force opposite specific signs of that coordinate, by following the directed signed route and its reverse complement. If either endpoint negative is compatible with both signs (as for the corresponding selected outside pair above), this is impossible.

For planar counting, contract each singleton group's old vertices onto q_i along their individual direct old--q_i contact edges. These branch sets are pairwise disjoint. When a needed coordinate is a matching pair of hidden poles, contract its actual matching edge as well, including the q_i pair and every outside match. These contractions preserve planarity in the physical graph. Keep only edges of specified distinct endpoints below, discarding other vertices and suppressing parallel duplicates. The resulting simple graph is planar. For each singleton group i, retain its two distinct edges to the outside coordinate vertices in C_i, supplied by its original actual group contacts. These are the baseline edges.

### Case T=6

There are precisely four singleton regions, and one region of size two, with just two outside pairs. Each of the four C_i is the two outside pairs. Consider any q_i,q_j of the four singleton literals. Their actual conflict route avoids all other forcing regions, plus both outside coordinates by the two route facts. Hence it visits only their two singleton endpoint coordinates. A hidden-only conflict route using only those two pairs necessarily consists of their matching edges and a direct actual comparator between their mates (the exact signed path is one implication arc; there is no intermediate coordinate). This supplies a direct q_i--q_j edge after matching contraction.

Retain the four singleton q_i vertices and the two outside vertices (six total). Their eight distinct baseline edges form K_{4,2}. The six direct conflict comparator edges form K4 between the q_i vertices. They are distinct from the baseline edges. So the simple planar graph would have at least 14 edges on six vertices, exceeding 3(6)−6=12. Contradiction.

### Case T=5

All five regions are singleton and there are three outside paid pairs. Retaining their matching contractions gives eight vertices: the five group vertices plus the three outside vertices. The five C_i provide ten different baseline edges. Classify the five group vertices by their selected two-element sets C_i, so there are at most three classes.

For two groups in different classes, C_i union C_j contains all three outside coordinates. Their conflict route avoids those and every other forcing region, so it must be direct exactly as above. Thus all cross-class group-group edges are physically present, distinct from the baseline.

For a class of size l, its groups share a selected pair subset and exclude one common outside coordinate z. A conflict path between two members can only be direct, or use z as its single intermediate paid coordinate (the other coordinates are excluded by the two route facts). In the latter case both actual comparison steps exist, giving edges from each endpoint group to z upon contraction. Such a route makes the two q-negative signs force opposite signs at z. Each individual q_i-negative is feasible, so if it forces a sign on z it forces one unique fixed sign there.

Let d be the number of class vertices participating as endpoints of these nondirect z-using conflict routes. At least d distinct additional group--z edges then exist, none among their own two baseline edges because z is their class's missing coordinate. Among the choose(l,2) group pairs, at most floor(d^2/4) can use such nondirect routes without having a direct comparator: their endpoints must lie on opposite sides of the bipartition of the d involved vertices by their forced signs at z, and the maximum number of such unordered bipartite pairs is floor(d^2/4). Every other group pair must use a direct comparator, providing a different additional group-group edge. Thus inside this class (including its missing-coordinate edges), the number of additional distinct edges is at least

    choose(l,2) − floor(d^2/4) + d.

For integer 0<=d<=l, the minima for l=1,2,3,4,5 are respectively 0,1,3,6,9. These counts do not double count any baseline, between-class comparison, or other class missing-coordinate edge: each such added edge either joins two members of its particular class, or joins one member to the uniquely excluded outside coordinate. Classes are disjoint sets of group vertices.

Sum the ten baseline edges, every direct cross-class edge, and the above per-class internal lower counts. The only partitions of five group vertices into at most three nonempty classes, up to order, give:

| Class sizes | Cross-class edges | Within-class minimum | Total lower count |
|---|---:|---:|---:|
| 5 | 0 | 9 | 19 |
| 4,1 | 4 | 6 | 20 |
| 3,2 | 6 | 4 | 20 |
| 3,1,1 | 7 | 3 | 20 |
| 2,2,1 | 8 | 2 | 20 |

Every one exceeds the planar cap 3(8)−6=18 for the retained simple graph. This contradiction also excludes T=5.

Both cases being impossible, there is no F K5. The S degree conclusion follows because any two distinct S neighbors of a pole have incompatible required negatives by the disjointness of their corresponding S words and pair consistency. This proof is fully physical and uses no graph-planarity sufficiency assumption or sign-bank search.
