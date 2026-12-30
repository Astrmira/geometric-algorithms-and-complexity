# Smallest branching multipartite region tree: exact six-paid price by a pure noncrossing contact-code obstruction

## Result and scope

Take nine distinct old terminals in cyclic order

  A, X, A, B, Y, B, C, Z, C,

where A,B,C,X,Y,Z are six distinct colors. The exact demand graph is complete six-partite, with A,B,C each occurring twice and all other colors singleton. Use the original signed polar model in a disk, all old terminals on its one marked rim, actual hidden pairs and arbitrary hidden comparators, and no new direct old-old comparisons. Then

  t_min = 6.

The previously established regional upper bound gives six: the compressed region dual tree has three leaf regions each containing one singleton color, attached to a central region of degree three, so k−1+sum(d_R−2)_+ = 5+1=6. The accompanying explicit true positive stock has exactly six paid matching pairs and actual hidden comparator/old-contact rotation, with a bank of seven feasible hidden states and six disjoint color witnesses. No realization with only five pairs exists. The obstruction below holds in a much more relaxed combinatorial contact-code model; it does not need any particular hidden comparator graph, any cap on the number of direct contacts, any split-vertex minimum-degree lemma, any opposite-sign-star alternation test, or the cofacial K2,3 condition. Five pairs is the only candidate smaller budget, since the standard circular clique bound forces t≥k−1=5.

## 1. A necessary abstract contact-code model

In a satisfiable hidden Boolean bank every old root's direct requirements are a set of literals, each imposed by one physical comparator contact. Every old trace is nonempty. For every color, all words of that color are pairwise compatible. Unit pair consistency in a satisfiable binary-clause bank implies that the whole union of those words is feasible: each direct unit is feasible, every two such units are jointly feasible by pairwise word compatibility, their combined implication closure cannot contain opposing literals, and a consistent closed unit set extends to a model. Choose one common feasible witness for every color. Distinct colors have distinct witnesses because every cross-color word pair is incompatible; moreover no old word of a color can be satisfied by the chosen witness of any other color. This uses the established signed Boolean bridge; if there is any unproductive incompatible bank portion, first perform the permitted productive reduction. It cannot reduce the budget below five by the circular clique bound.

For t=5, write these six distinct common witnesses as ordered binary rows r_0,...,r_5 of length five, one bit per paid pair. For an old root x of color c let J_x⊆{0,...,4} be the set of actual paid coordinates to which it directly contacts. It directly requires the sign of r_c on each, because that witness satisfies its word, and cannot contact both opposite signs of a pair. Thus

  for every d≠c there exists j∈J_x with r_c[j]≠r_d[j].       (D)

In other words the row of color c restricted to the contacted coordinates uniquely identifies it among the six witnesses. This is only a necessary condition: no hidden 2-clause feasibility restrictions are imposed in the abstract search.

For each coordinate j let S_j be the set of old positions contacting either actual pole of that pair. Contract every physical matching edge, retaining only actual old contacts and discarding hidden-hidden comparisons. This yields actual disjoint hidden-coordinate stars, with their original leaves on the disk rim. If two distinct star supports S_j,S_k contain four **distinct** alternating old positions a,b,c,d, with a,c in S_j and b,d in S_k, their two paths through the two different hidden-coordinate vertices are physically internally disjoint. The Jordan disk rule forbids this. In bit-mask terms, for every four old positions i<j<k<l in the linear indexing of the circular order,

   if A=J_i∩J_k and B=J_j∩J_l are both nonempty,
   then |A∪B|=1.                                           (P)

The condition is also equivalent to saying the contact supports of any two distinct coordinates do not have alternating representatives. The proof of (P) does not impose any restrictions on overlaps at the other old roots or on possible comparators between the original poles: the actual two chosen length-two paths after matching contraction have distinct endpoint labels and distinct internal coordinate vertices, and therefore are disjoint. All coordinates remain in the open disk and all old positions on its rim after the matching contractions. This is the only geometric test used.

It follows that an actual t=5 physical stock supplies a relaxed abstract encoding satisfying (D),(P).

## 2. Lossless normalization and minimal words

We may normalize each coordinate independently by complementing its bit on all six rows so that r_0=0, because this is merely switching its pole sign names. Permute the five coordinate labels so that their 5-bit columns (rows 1–5) are nondecreasing integers in [0,31]. Both transformations preserve (D),(P). All possible ordered color witnesses up to these coordinate symmetries are contained in the multisets of five columns from 32 possible values. There are exactly C(36,5)=376,992 such column multisets. Columns that are constant or repeated are fully retained. Discard precisely the multisets whose six row words are not distinct; no other witness-bank restriction is used. The distinct count is 200,676.

For each color c and each normalized witness bank, form the full set of inclusion-minimal coordinate subsets J satisfying (D). For all other colors d the mask J must intersect r_c XOR r_d. A subset is inclusion-minimal iff deleting any one of its coordinates fails to hit at least one such difference set. Because (D) is upward closed, every valid original word contains one such minimal subset. Replacing each J_x independently by an inclusion-minimal subset retains (D); it also retains (P), since removing incidences cannot introduce an alternating pair of coordinate supports. Hence restricting to all minimal words is lossless for the relaxed impossibility test. No lower or upper contact-size requirement is added; a one-coordinate mask is allowed for every root (including split colors). The only cap parameter of the replay is 9×5=45, which is the trivial maximum possible number of contacts and does not prune any word assignment. No real planar contact cap is used in the main result.

The abstract problem is now completely finite.

## 3. Two independent exact replays

The first replay enumerates the five nondecreasing column codes directly. For each, it constructs all six rows, checks row distinctness, enumerates each color's all 31 nonempty masks, retains exactly those satisfying (D) and inclusion minimality, then performs an exhaustive backtrack over nine old positions' permitted masks. The old positions are processed in increasing number of their color's available words (ties by original position). Maintain each coordinate's actual contact-support subset of the nine positions. A precomputed table marks two subsets incompatible iff they have four distinct alternating representatives. When a position's mask is chosen, add that position to its contacted coordinate supports and compare every changed coordinate with every other coordinate. Reject only if an alternating pair already exists. This is a necessary permanent obstruction: adding more contacts cannot remove it. The recursion exhausts every choice of a minimal word for every actual old position; same-color duplicate roots may choose different words. It never compares signs within a coordinate and never applies any K2,3 test.

Native output:
- 376,992 nondecreasing column banks;
- 200,676 banks with all six witnesses distinct;
- 5,223,969 total root-word-list cardinalities across those banks;
- 8,619,573 visited backtrack states;
- 23,361,388 rejected partial assignments for the alternating-support test;
- 0 complete assignments on all nine old positions.

The independent second replay generates the same class of normalized banks in a different way, directly as rows. Process rows from the highest-significance column bit downwards (color 5, then 4,...,1). At each stage the five column positions are partitioned into groups with equal already-assigned prefixes. Inside each group a sorted next row must have a zero prefix and a one suffix; enumerate every possible split point in each group, splitting the groups for the next row. Reject a row only if it equals zero (r_0) or a previously assigned row. At completion every normalized distinct-row bank occurs once. This construction generates no invalid duplicate-row bank and does not rely on enumeration of the 32 column codes. For each bank, independent code tests a mask by directly comparing each other row's restriction to the candidate root row, and tests minimality by recomputing the number of matching rows after deleting each included coordinate. It uses the **fixed original old cyclic order** to enumerate the nine root words. For each chosen final position l of a four-tuple i<j<k<l it computes directly A=J_i∩J_k, B=J_j∩J_l and rejects iff A,B are nonempty with at least two distinct coordinates in their union. This uses no precomputed star-support table. Native output:
- 200,676 normalized distinct-row banks (all visited);
- the same 5,223,969 root-word list cardinalities;
- 24,257,626 visited backtrack states;
- 84,955,200 candidate choices, of which 60,898,250 directly rejected by (P);
- 0 complete old-position assignments.

The two methods establish the identical relaxed impossibility with no real contact cap and no further exclusions. The original hidden bank may have more than six states; only its six chosen color witnesses enter the search. A particular bank might admit many choices of common witnesses; no choice is excluded by normalization.

As an additional control, change only the rim word to A,B,C,X,C,B,A,Y,Z, with the same six colors, nine roots and five bits but a nested **path** region tree instead of the three-arm branching tree. The first solver, stopped on the first success (not an exclusion run), found the explicit normalized rows [0,4,6,7,24,16] and old coordinate masks [20,6,3,1,3,6,20,8,24] in bit-mask encoding, with supports [28,54,99,384,321]. They satisfy (D),(P). Thus the negative is not a generic inability to encode six witnesses on five bits or to represent repeated colors: it detects a real geometric difference of their cyclic order. The path case's independent actual physical t=5 positive construction follows from the full region-tree theorem.

## 4. True upper control and precise conclusion

The attached separate full geometry replay specializes the region-tree construction to the three-arm branching word and shows an actual six-pair signed realization, with no hidden geometry wishful thinking. Its three central split-color diamonds each cost two paid pairs; the three leaf region edge stocks and central region triangle clique can be absorbed by the proved seam and endpoint contractions. The final physical stock has 9 old vertices, 6 actual matched pairs, a marked 18-edge rim, comparator incidences and full single-disk rotation. Its exact Boolean hidden bank has seven feasible states [5,17,20,21,22,25,37] (bit convention in source) and one common witness per color [20,17,5,22,25,37]. The final twelve required A/B/C same-color contact signs and three singleton Y/X/Z signs have exact old complement-force projection of the complete six-partite graph. All actual old pairs, no-unary and physical Euler rotations are checked. The file contains the full edge and rotation data and deterministic output.

Consequently the upper six and relaxed lower excluding five prove t_min=6 for this precise nine-root word. Larger multiplicities for any of these nine runs and additional colors are not automatically excluded at budget k−1 by this finite six-color result. No claim that every branching region tree has the corresponding additive lower is made; that remains open in the general arbitrary-order multipartite pricing theorem.

A historically useful separate structural observation (not used in either replay): in a *saturated* t=k−1 physical complete multipartite stock with a split color and noncrossing color partition, no representative of either run may have only one direct contact. Otherwise its force trace is one literal p, every root of another color must force the mate q. If the other A-run root were compatible with q, remove the paid pair and the first A root and take one representative of every color including that other root. All are compatible with q, so all their conflict paths avoid the pair; this would realize K_k on at most k−2 pairs, contradicting circular clique capacity. Thus the other A-run root forces p. Its actual implication path to p (from one direct unit by pair consistency) concatenated with the first root's single contact forms an A–A crosscut. Two roots of other distinct colors in opposite gaps both force q, so their actual conflict route is disjoint from the forcing path to p: if it shared a paid coordinate whose sign on the forcing path implies p, one of those two other endpoints would force p as well as q. The distinct endpoints and Jordan separation forbid the two disjoint paths. This observation motivated the computation, but the main negative was proved even with all such one-contact roots allowed.
