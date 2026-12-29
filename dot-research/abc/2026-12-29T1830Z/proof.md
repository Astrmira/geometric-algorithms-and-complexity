# Conditional balance, disjoint forcing regions, and degree-three S cap in an eight-pair K18

## Results

The following are rigorous necessary conditions in the actual arbitrary-signed B5 plane network, no pure assumption. They use the exact c(t)=2t for t<=7, already independently certified. A hypothetical clique of 18 olds on eight paid pairs must satisfy:
- every feasible literal sign is forced throughout at least **four** old traces;
- any literal incompatibility clique has size at most four, so deg_S<=4 initially;
- in fact **deg_S<=3** for this particular K18 hypothesis, by the forcing-region and saturated incidence argument below.

The last improvement excludes a four-neighbor degree-two support star, not every possible K4 of the abstract literal conflict graph. The proof of the degree-four exclusion uses the common star center. This result narrows the remaining eight-pair low-matching support configurations, but does **not** exclude all arbitrary-signed K18s.

There is also a general forcing-region construction for any literal clique of size at least three: all actual direct literals whose required signs force a particular member of that clique have a physically connected collection of exact routes, and the collections for distinct members are coordinate-disjoint. This supplies a separate geometric resource inequality for old groups.

## 1. Conditioning forces sign balance

Let a feasible partial hidden sign assignment be fixed in the actual B5 instance. Keep every old word whose positive trace intersects that fixed sign fiber, and delete all hidden matching pairs whose signs are now globally fixed in the conditional bank, together with their incident wires. The remaining graph is a planar subgraph. The conditional feasible bank on the free pairs is precisely the bank represented by the surviving internal comparisons: a comparison to a fixed pole either imposes no restriction on a free sign or would force it as well, contrary to freeness. All retained old requirements on deleted pairs agree with their fixed signs. Thus retained old traces in the new bank are exactly the projections of their fiber intersections under the natural bijection, still nonempty and pairwise disjoint.

For a hypothetical n=18,t=8 old clique, fixing any feasible sign leaves at most seven pairs, hence at most 14 retained old words by the exact small-budget theorem (a zero-pair bank has at most one old). At least four old words have empty intersection with the chosen sign fiber, meaning their full original traces force the opposite sign. Since every individual sign is feasible after the usual normalization, this is true of each literal sign and its opposite. More generally fixing signs that force k pairs, with 1<=k<8, discards at least

    n−2(t−k) = 2k+2

old words; if all eight pairs are fixed, at most one old survives.

For n=17 the same argument supplies at least three old words forcing each individual sign. None of these balance inequalities presumes the old word directly contacts the forced pole.

For any pairwise incompatible literal set L, the old groups whose traces force the negative requirements of its members are pairwise disjoint, since no nonempty feasible trace can imply two incompatible requirements. In the K18 case each such group has size at least four, so |L|<=floor(18/4)=4. A support star's neighbor literals are pairwise incompatible, giving deg_S<=4.

This also sharpens b5-star-degree-cap's unbalanced resource bound at t8,n18. For a star of degree d>=3 with neighbors q_i, any qualified leaf-unbalanced high-old pair contains the requirements {p,bar(q_i),x_i} and {p,bar(q_i),y_i}; their third requirements are incompatible with every q_j for j!=i. Thus both of these old traces make *all* q_j positive (the ith via bar(q_i), the other ones via conflict with the third literal). They belong to none of the d groups forcing q_j negative. Those groups contain at least 4d olds, so

    2u_p <= 18−4d.

In particular a degree-four star has at most one such unbalanced edge. A normalized K18 has all remaining olds degree three by the universal face theorem; combining with d<=2+l_p+u_p gives l_p>=1 at a degree-four star. We will improve further by excluding the degree-four star outright.

## 2. Disjoint physical forcing regions for a literal clique

This section applies to arbitrary t and arbitrary signed normalized hidden banks with every individual sign feasible. Let q_1,...,q_d (d>=3) be pairwise incompatible actual required-negative literals. Each has a distinct paid coordinate: opposite matched poles cannot both be in this literal clique together with an individually feasible third member.

Define P_i to be the set of all individually feasible actual literals r such that the negative requirement of r forces q_i negative. Equivalently r is incompatible with bar(q_i), the opposite-pole negative requirement. In particular q_i belongs to P_i. For every r in P_i choose an actual simple hidden-only conflict route between r and bar(q_i) using the exact signed implication criterion; for r=q_i use its direct matching edge. The union of these routes is a connected physical subgraph R_i containing q_i's match and all designated r poles. Let t_i count its distinct paid coordinates (each route traverses both actual poles of every visited coordinate).

**Forcing regions are coordinate-disjoint across different i.** Suppose a route for r_i--bar(q_i) intersected a route for r_j--bar(q_j) at a physical coordinate. Signed concatenation/reverse-complementation yields one of the two cross incompatible pairings. In one, bar(q_i) and bar(q_j) would be incompatible. But any individual witness to a third q_k negative makes both q_i,q_j positive, hence the two bar requirements simultaneously feasible. In the other pairing, r_i would be incompatible with bar(q_j); this says r_i forces q_j negative, already forces q_i negative and is individually feasible, an impossibility. Thus no intersection occurs. In particular sum_i t_i<=t.

**Every old in group i has a direct forcing requirement.** If a feasible old word's full trace forces q_i negative, then adjoining bar(q_i) negative to its requirements makes them infeasible. All pairs within its word are compatible and bar(q_i) individually feasible. Pair consistency of W therefore gives some directly contacted r incompatible with bar(q_i), exactly r in P_i. (If it contacts q_i itself this is the direct matching case.) This old has a physical spoke to R_i. A sign cannot individually force two different q_i, and the two polarities of one variable cannot force even the same q_i, because that would make q_i globally forced, excluded by normalization.

**Internal group conflict paths avoid every other forcing region.** Let two old words both force q_i negative, and choose any incompatible pair r,s of their direct requirements. For j!=i, each of r,s is compatible with bar(q_j): their respective old feasible traces force q_i negative, hence q_j positive. The exact r--s conflict route therefore cannot intersect any route with endpoint bar(q_j), since either possible cross pairing would make that endpoint incompatible with r or s. Thus it avoids every coordinate of R_j.

Let a_i count old vertices whose traces force q_i negative. If a_i>=2, keep the group's old vertices and their contacts outside the other forcing regions, delete all paid pairs of those other regions, and retain original comparisons on surviving pairs. For each old pair, some actual conflict route survives by the preceding argument, with both directly contacted endpoints surviving; thus the group still forms a clique, by the exact implication criterion. Individual nonempty witnesses project to feasible states of this subgraph, so no singleton trace is lost. Planarity is preserved by deletion. Consequently

    a_i <= c(t−sum_{j!=i} t_j)

(with the one-state interpretation for zero pairs). We may further condition on q_i negative here, as every original group witness has that sign, or delete other pairs if all retained chosen group-internal conflict paths avoid them. These conditional operations preserve the required group clique, even if the deletion-only graph has gained additional sign states.

## 3. Force a size-four literal clique's region budget down to five at t=8

In a hypothetical K18 on eight pairs, let q_1,q_2,q_3,q_4 be any four mutually incompatible literals. Then each a_i>=4 by balance, regions R_i are disjoint, and put T_R=sum t_i.

We prove **T_R<=5**.

If T_R=8, each t_i must be at least two: otherwise the internal-group resource bound leaves just one pair for four olds. Hence all four t_i equal two. Each R_i with two actual pairs has at least one nontrivial actual comparison within its two-pair region, since it includes a forcing route from a literal outside the q_i coordinate to bar(q_i) (the direct q_i matching route alone uses only one pair). Deleting the other three regions leaves just those two paid pairs and their real comparison edge. Their feasible bank has at most three states, so it cannot host the four group olds. Contradiction.

If T_R=6 or 7, some t_i=1. Every old of this group must directly contact q_i itself: its word has a literal r in P_i, and P_i's coordinate is confined to this single match, with only one polarity able to force q_i. Delete the other R_j regions; the group remains a clique using its q_i coordinate plus k=8−T_R outside pairs (k=1 or 2). All its words contain the q_i requirement. Condition on this required sign and delete the q_i pair, preserving all a_i words. If k=1 there are at most two states, contradiction. If k=2, a_i>=4 means that the conditional bank has all four states of the two free coordinates, and a_i=4 with four singleton traces; no further forced pair is possible. Each of the four surviving old words must directly specify both outside variable signs, since a word missing either variable in a full two-bit bank has at least two states. Before conditioning, each also directly contacted the common actual pole q_i. Contract the two outside matching edges in the actual group drawing. Its incidence subgraph on these two variable vertices, the q_i pole, and the four olds is K_{3,4}, nonplanar. This gives the contradiction also for k=2.

Thus T_R<=5, as asserted.

## 4. No degree-four S star: reduce to a saturated incidence graph

Assume for contradiction that the K18 has an S star of degree four at actual pole p. Its four distinct neighbors q_i are pairwise incompatible, and the four corresponding S old words are {p,q_i}. All lie in the respective disjoint groups i because their words directly contain q_i. Let U_i denote that particular S old. Every other old trace in group i forces p positive (bar(p) negative), because it forces q_i negative and is disjoint from U_i. There are at least a_i−1>=3 such internal-to-group old vertices per i.

Both signs of p have witnesses with every group sign q_i negative: U_i provides p negative, and any one of its other group olds provides p positive. Consequently neither sign of p can force q_i negative for any i (choose a different group's witness with that p sign). By Section 3, T_R<=5, so at most one forcing region has more than one pair, and that region would have just two. If the p coordinate lay in such a size-two R_i, its second coordinate would have to be occupied by some forcing literal r in P_i (otherwise its only selected route is the direct q_i match, with no second pair). This cannot be the p coordinate, neither of whose signs forces q_i. The p coordinate is also not any q_i coordinate. Thus p is outside all R_i.

### Case T_R=5

The region sizes are 2,1,1,1 in some order. Consider the three singleton groups. Every old in each such group directly contacts its q_i as above. All other regions can be deleted while keeping its internal clique, and the original traces of its a_i−1>=3 non-S olds force q_i negative and p positive. They also force every other q_j positive, and may originally contact pairs inside the other regions; those other contacts are immaterial to internal conflict witnesses by Section 2.

There are only k=8−T_R=3 outside pairs, one of which is p. Delete the other regions, then condition on q_i negative and p positive, leaving only the two outside pairs different from p. The internal group clique of at least three olds survives. It must use both remaining paid variables in its direct contacts, because if one variable is uncontacted by every retained old, the positive traces depend on at most one bit and there can be at most two disjoint nonempty traces. Equivalently this follows by projecting the feasible states onto the one variable used. Thus for each of the three singleton groups, across its old contact spokes there are contacts to q_i, to p (the original S old U_i), and to both of the outside pairs different from p.

In the original actual plane graph, contract every old in each of these three groups onto its own directly contacted q_i pole by contracting that individual old--q_i contact spoke. The three disjoint star branch sets make these contractions safe. Also contract the other three outside matching pairs (including p). Keep the edges from the three group vertices to the three outside vertices just identified. This is a K_{3,3} subgraph, contradiction. Hence T_R=5 is impossible.

### Case T_R=4

All four forcing regions are singleton pairs, so every old in every group directly contacts its q_i. The four outside variables consist of p and three other variables x,y,z. The same internal clique argument says each group's non-S olds must collectively directly contact at least two of x,y,z: after deleting other q regions and conditioning on q_i negative,p positive, these are the only three free coordinates, and if they used at most one coordinate their three or more disjoint traces would be impossible.

Contract every group old onto its own q_i, and contract the original eight matching edges. Distinct old groups are disjoint (nonempty traces cannot force incompatible q_i's), so these are legitimate disjoint branch-set contractions, and the resulting graph is plane. Ignore the at most two leftover olds not in a group. Keep the simple bipartite subgraph on the four q_i vertices and the four outside vertices p,x,y,z, including p--q_i for each S_i and all group-to-outside contact edges. Every q_i has degree at least three, hence there are at least 12 such edges. Planar simple bipartite Euler on eight vertices permits at most 12, so there are exactly 12, each q_i is adjacent to p and exactly two of x,y,z, and **no further q_i-to-outside-variable edge is possible in the full contracted plane graph**. In particular, the group has no direct contact to its missing outside variable, and no actual original comparator from either pole of q_i to either pole of that missing variable can exist: either would add a thirteenth distinct cross edge in the same plane bipartite subgraph.

For each i, its a_i−1>=3 non-S old traces all force q_i negative, p positive, and the other q_j positive. Their direct contacts on x,y,z involve only their two available variables (not the missing one), by the just-proved adjacency equality. Therefore these traces must have at least three distinct projections on those two available variables: all other possibly contacted variable signs are fixed throughout that group, so if two traces shared the same available-variable sign assignment, a witness of one would satisfy every direct requirement of both. In particular q_i negative cannot globally force either sign of either available variable; otherwise there would be at most two such projections even before fixing p positive. Nor can q_i negative force either sign of p, as already observed.

This forbids every original comparator from **bar(q_i)** to a pole of either of its available outside variables or p: q_i negative makes bar(q_i) positive, and any such comparator would thereby force a sign of that outside variable. A comparator from bar(q_i) to its missing outside variable was already excluded by plane bipartite saturation. Consequently a conflict route from q_i to q_j cannot go through any of the four outside variables, because its first comparator starts at the positive bar(q_i). It also cannot use another q_k coordinate as an intermediate since q_k is incompatible with both endpoints (the exclusive-neighbor lemma), and cannot use its own coordinate repeatedly. The only possible actual conflict route is therefore the direct comparator bar(q_i)--bar(q_j) with endpoint matching edges. This is true of every pair i,j.

After contracting the q_i matching edges, these required direct comparators give a complete graph on the four q_i vertices. The original S star supplies p joined to all four (contract its old degree-two vertices or suppress them). This is K5 in a plane graph, contradiction.

Both total-region cases impossible. Hence no degree-four S star exists in an arbitrary-signed K18 with t=8. Together with the F clique size bound, any still-possible K18 has deg_S<=3. The argument does not exclude an abstract four-literal F clique without the common p--q_i degree-two star.

## 5. Exact controls and remaining scope

The replay samples 2,160 arbitrary signed binary constraint banks, including 1,543 satisfiable individually unforced ones, and checks the signed implication criterion by exact state enumeration. It constructs 140 cliques of at least three mutually incompatible literals (420 clique pole incidences), 594 exact force paths, and all 420 pairwise region separations (636 region-coordinate checks). It tests 7,801 conflict routes whose endpoints are compatible with the designated opposite literal, checking 15,817 actual route-coordinate avoidances with no intersection violation. It also generates 6,172 independent old words and checks their 27,307 fully forced signs, each arising from an individually forcing direct requirement. Additional arithmetic controls cover conditioning, refined unbalanced budget, region size compositions and the saturated four-by-four incidence counts. These are local exact controls, not a finite-certified exclusion of every eight-pair network.

**Remaining frontier.** The arbitrary signed t8 K18 candidates must simultaneously satisfy the previously proved physical face bound (m>=8 and tight Euler budget), nu(S)<=6 by the signed matching VC theorem, the support forbidden bundles and normalized short-distance restrictions, and now maximum S degree three. This still permits support paths, smaller stars and other sparse low-matching configurations; no full K18 exclusion is claimed.
