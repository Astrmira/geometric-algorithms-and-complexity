# Literal incompatibility K4 is impossible in an eight-pair K18

## Statement

In the actual arbitrary-signed B5 plane polar network with eight paid pairs and no direct old-old wires, a hypothetical clique of 18 old vertices has a literal incompatibility graph containing **no K4**. This strengthens the earlier no-degree-four-S-star result, because no shared S star center is assumed. It does not exclude an F triangle, or prove that the hypothetical old K18 itself cannot exist.

We use the exact finite c(t)=2t for t<=7, the conditional forced-sign balance and physical forcing-region lemmas of b5-conditioning-forcing-regions, and actual plane incidence contractions. Every geometric step is on an authorized B5 physical graph; no unproved literal-group contraction is used.

## 1. Four forced-sign groups and their coordinate budget

Suppose q_1,q_2,q_3,q_4 are pairwise incompatible required-negative actual poles in the hypothesized K18. They use four distinct paid pairs. For each i let group G_i consist of the old vertices whose *entire* positive trace implies q_i negative. The groups are disjoint, and each has size a_i>=4: fixing the opposite sign and deleting all fixed pairs would leave at most fourteen nonempty disjoint traces on no more than seven pairs, so at least four original traces imply q_i negative.

For each i take the physically connected forcing region R_i consisting of the exact routes r--bar(q_i) for every individually feasible actual negative literal r implying q_i negative, using the direct matching edge for r=q_i. The preceding forcing-region lemma proves:
- R_i have pairwise disjoint paid-coordinate sets;
- every old in G_i directly contacts at least one r in its own R_i;
- each internal old-pair conflict of G_i has a physical route avoiding all other R_j, so after deleting those regions and their contact requirements, G_i still gives a clique of nonempty disjoint traces.

Let t_i count paid coordinates in R_i and T_R=sum_i t_i. That lemma also establishes T_R<=5 for these four groups of size at least four. For recall, T_R=8 would require all four t_i=2 (one remaining coordinate cannot host four olds) and each nontrivial two-pair forcing region contains a real comparator, leaving at most three feasible states after deleting the other regions. For T_R=6/7 there is a size-one region whose old group directly contacts q_i itself. Deleting the other regions leaves q_i and at most two additional pairs; conditioning q_i negative gives at most two free pairs. To host four old traces with exactly two free pairs their conditional bank must have all four states and each old directly specifies both outside variable signs. Reinsert q_i's direct spokes and contract those two matching edges, giving K3,4, impossible. (Fewer remaining pairs already cannot host four traces.) This proves the claimed budget.

Since there are four nonempty disjoint regions, T_R is either four or five.

If t_i=1, the only actual literal implying q_i negative is q_i itself: the region would otherwise contain another paid coordinate, and its mate cannot imply q_i negative because that polarity is individually feasible. Every old of that group therefore **directly contacts the same physical pole q_i**. This observation is used throughout the two remaining cases.

A useful elementary consequence is that if a size-one region's group has at least four olds, collectively they must directly contact at least three *outside* paid variables (outside all R_j). To prove this, delete all other R_j, using the internal-group preserved clique theorem, and keep the surviving old words (which all still directly contact q_i). Condition on q_i negative and delete its pair. If the group has direct contacts on at most two remaining variables, its disjoint nonempty traces depend on at most two variable bits; with at least four such traces they require all four projections and each word must directly specify both variable signs. To see this even when there are unused additional hidden variables, each trace's nonempty witness projects to its specified bit tuple. Two old words having compatible requirements on these used variables could share one of the four actual projections, hence would have a shared full witness; so all four projections must belong to different old words and each word fixes both coordinates. Before conditioning, all four olds also directly contact q_i; contract the two used outside-variable matching edges to obtain K3,4, impossible in the actual plane drawing. For fewer than two used variables even four disjoint projections are impossible. Thus at least three outside variables are directly contacted collectively. This statement concerns original direct contact edges, not an induced virtual sign requirement.

## 2. T_R=5 is impossible: K3,3

There are three singleton forcing regions and one two-coordinate region. The outside-coordinate set has size three. Each singleton group directly contacts its common pole q_i, and by the preceding argument its old vertices collectively must contact all three outside variables.

In the actual physical graph, contract each old vertex of each of the three singleton groups onto its own q_i using its existing direct contact edge. These three branch sets are disjoint: each old belongs to at most one group, and q_i are distinct poles. Contract the matching edges of the three outside variables as well. The resulting graph is planar by edge contraction. Between the three group vertices and the three outside variable vertices, all nine edges now exist, since each group had a corresponding actual old contact to every outside variable. Delete any unneeded extra edges; this is K3,3, a contradiction. No contraction of a logical implication component is assumed here.

## 3. T_R=4: a saturated plane bipartite graph

All four regions are singleton pairs. Every old in group i directly contacts q_i. There are exactly four outside paid variables, call them z_1,...,z_4. Each group collectively directly contacts at least three of these, by Section 1.

Perform the actual contraction of every group old onto its directly contacted q_i, then contract all physical matching edges of the eight variables. Distinct group old stars and the matching pairs are disjoint in the required sense; contraction can be performed in sequence preserving planarity, with loops and duplicates erased as appropriate. Ignore any old not in a group (at most two). Keep only the simple bipartite edges between the four q-variable vertices and the four outside-variable vertices that are created by group old contacts.

There are at least twelve such edges because every group touches at least three outside variables. A simple planar bipartite graph on eight vertices has at most twelve edges. Consequently:
- exactly twelve edges occur;
- each group has exactly three distinct directly contacted outside variables;
- its fourth outside variable is missing from its contact neighborhood;
- **no actual original comparator edge can exist between either pole of a q_i coordinate and either pole of its missing outside coordinate.** Such an edge, after the same physical contractions, would be a thirteenth cross edge in the same simple planar bipartite graph, impossible.

The absence of any missing-cross comparison is a consequence of actual plane Euler saturation, not a sparsity assumption about the original constraints.

## 4. All six q_i incompatibilities must be direct comparators

For a fixed group i, denote its three directly used outside variables by x,y,z. Every old in the group has q_i negative throughout its trace, hence the other three q_j are positive throughout. Its direct word can only use those fixed q-variable signs and some of these three available outside variables (it cannot use the fourth, which the contact neighborhood lacks).

We claim that q_i negative cannot force any particular sign of x,y or z in the original bank. If it did, suppose x were fixed. The at-least-four nonempty disjoint old traces of group i now distinguish only the two free signs of y,z among their directly contacted coordinates (q signs and x are fixed in this fiber, and the missing fourth outside variable is not contacted by any group old). A joint y,z projection appearing in two old traces would give a full witness of one satisfying all requirements of the other, so their projection sets are disjoint. At least four nonempty projections require all four possible y,z bit patterns, each assigned singly. Every one of these old words must therefore directly specify both y and z signs: if a word missed one, the witness for the other old with the other value of that sign and the same specified coordinates would satisfy it. Together with the actual q_i contact, the four group olds have all incidences to q_i,y,z. Contract the two paid matching edges of y and z in their actual plane graph, giving K3,4. Contradiction. This proves the claim.

Thus no original actual comparator wire can join bar(q_i) to either pole of any of its three used outside variables: q_i required negative makes bar(q_i) positive, and such a wire would force the opposite pole of that outside variable negative (fixing its bit), contrary to the claim. No such comparator to its missing variable exists by Section 3's saturated plane bipartite bound.

For the incompatibility of any q_i,q_j, take its simple actual hidden conflict route. It starts at q_i via the matching edge to bar(q_i), then must use a comparison wire to enter another coordinate unless the pair is already a direct match (the four incompatible literals occupy distinct coordinates). It cannot enter any outside variable, by the preceding impossibility of all those comparator wires from bar(q_i). It cannot visit another q_k coordinate as an intermediate, because q_k is incompatible with both endpoints of the conflict and the exclusive-neighbor route criterion excludes it. It cannot repeat its starting coordinate. Thus it must go directly to bar(q_j) by a comparator, then the final matching edge to q_j. In particular **all six actual direct comparators between the four mates bar(q_i) are present**.

## 5. The K4 faces each contain exactly one outside variable

Contract the eight physical matching edges, but at first retain every old vertex and its contact spokes. The six forced direct comparators of Section 4 give an embedded ordinary K4 on the four q-variable vertices, with its four open triangular disk faces on the sphere. All four outside-variable vertices lie in the open faces of this K4 (none is a K4 vertex or lies on one of its edges).

If a group-i old has a direct contact with an outside variable z, then the two-contact path q_i--old--z in this contracted graph lies in the closure of **one K4 face** with z in its interior. It cannot meet a K4 vertex or edge internally, because these are actual comparator edges and hidden vertices in the plane embedding. Consequently q_i is one of the three boundary vertices of the K4 face containing z. Thus each outside variable has contact adjacency to at most three group vertices. Section 3 supplies exactly twelve such adjacency edges in total, so each outside variable is adjacent (via group old contacts) to exactly the three boundary vertices of its K4 face.

Two different outside variables cannot occupy the same face. To prove this without assuming contact paths are independent, perform the permitted actual contraction of every group old onto its q_i again, within the K4 face where that old lies. An old--q_i contact edge goes from the open face interior to the boundary vertex q_i of that same face, so its contraction does not move another outside vertex across a K4 edge. The K4 comparison edges and all outside vertices are kept in this deformation. If two outside vertices had lain in the same triangular face, their induced direct cross edges to all three boundary q_i vertices would now give two interior star centers each linked to all three distinct triangle boundary vertices. This is impossible in a disk: the three spokes of the first center divide the disk into three sectors, each having only two of those boundary vertices, while the other center in one sector cannot reach the third without a crossing. This is the familiar planar impossibility of placing the two apices of the triangular bipyramid on the same side of its triangle. Thus each of the four K4 faces contains exactly one outside variable.

Now return to the graph in which **only the physical matching edges have been contracted and all old vertices are still present**. Each old site lies within a single open K4 face (it is not a K4 vertex, edge or part of a comparator). Its actual direct contact edges to outside variables cannot leave that face: any attempt to reach an outside vertex in another face would cross a K4 edge or pass through a nonincident K4 vertex. Since each face contains only one outside variable, each individual old can directly contact **at most one** outside paid variable. This conclusion is about original old contact incidence, not about the merged star geometry used for the earlier adjacency count.

## 6. A singleton group's words cannot then reach four distinct traces

Within the fiber q_i negative, all other q_j signs are fixed (positive). Every old of group i directly contacts q_i and any of its other q_j-coordinate contacts agree with those fixed signs (its trace is nonempty). By the physical face conclusion, its remaining direct requirements involve at most one outside variable. It cannot require both signs of that variable (nonempty word). If it contacts no outside variable, its trace is the whole q_i-negative fiber, intersecting every other old in the group; impossible since a_i>=4.

Thus every group-i old trace is exactly the subset of this fiber specifying one sign of one of its three available outside variables. No issue arises if the original comparison bank further restricts this fiber: two such words specifying the same sign of the same variable still have identical nonempty traces; two words specifying opposite signs of one variable cover the entire q_i-negative fiber, leaving no third nonempty disjoint trace. Therefore in a family of at least three pairwise disjoint words there can be at most one such word per available outside variable. There are only three available, so a_i<=3, contradiction.

This excludes T_R=4 as well as T_R=5. Therefore no four pairwise incompatible actual negative literals exist in a hypothetical eight-pair K18, independent of any S star center. Since S-neighbor literals of every common S pole are pairwise incompatible, this includes the previous degree-three cap.

## 7. Scope and controls

The independent replay b5-conditioning-forcing-regions checks the exact signed forcing-path disjointness and internal avoiding routes on 2,160 sampled binary sign banks, the forced-word sign property by state enumeration, the 70 region-size compositions, 30 singleton-residual cases and 81 saturated group adjacency patterns. The remaining unbounded steps here are the explicit contractions, elementary bipartite Euler, retaining the *actual* K4 comparator graph, the triangular face star obstruction, and the last single-literal trace count; no finite support enumeration is needed for this F K4 exclusion.

This theorem is a necessary condition for a hypothesized arbitrary-signed K18; it does not assert that an F triangle is impossible, or that the remaining low-S-matching support graphs can be embedded. Literal K4s can occur in smaller cliques, and the 18-old conditional balance is essential.
