# H55 four-cliques: both 32-edge exterior profiles excluded

Take sixteen distinct Euclidean 3-space sites with minimum strong net 12 at threshold three for bounded open balls. H is the complement of exact two-site traces. **If H has 55 edges, every H four-clique C has six double and six single exterior contacts, hence no empty exterior sites.** This packet does not decide the remaining 31-edge exterior.

The [previous reduction](../c5-h55-k4-sixth/README.md) leaves only (double,single,empty)=(6,6,0),(6,5,1),(5,7,0). In the last two cases the exterior R on 12 sites spans E=32 edges and sends 17 contacts to C. The [linking cap](../c5-h55-linking-cap/README.md) requires every 12 sites to span at most 33 edges, equivalently every four sites touch at least 22.

## Exterior reduction

Use the induced guards in [H56](../c5-h56-k4/README.md): common neighborhoods induce matchings of order at most five with at most one edge at order five, forced completions satisfy their size, independence, uniqueness and reciprocal diagonal restrictions, and double labels on any four-clique have multiplicity at most three, independent at three. For every visible four-clique we now require at most six doubles, at most one zero and cumulative contact deficit at most seven by the previous reduction. Apply the [five-site guard](../c5-h55-five-site-guard/README.md) on induced rosters. No claim that adding edges on a fixed roster preserves the guards is used.

Choose an eight-set F densest within R. Deleting a minimum degree vertex four times leaves at least 27,23,19,15 edges in succession, so h=e(F)≥15. A densest four in F has at most two neighbors per outsider: the outsider has minimum degree in the resulting five (by exchange); minimum degree three would give a complete graph minus a matching, where two vertices of a nonedge (or any two if complete) have a common neighborhood containing a two-edge path. Thus h≤6+8+6=20. Enumerate all eleven unlabeled four-site graphs on each side of F, requiring the first densest. Enumerate all binary joins with the required sum, quotienting only by automorphisms within the two fours. Impose the reverse two-contact rule only when tied. The census also emits h=14 for reuse. All graph deduplication requires an explicit adjacency-preserving bijection; degree-neighborhood keys merely index candidates.

For each of the other four vertices of R let M be its neighbors in F, d=|M|. For every x in F, d≤deg_F(x)+[x in M] by exchanging x, hence 7d≤2h. Order the four masks by decreasing cardinality and then increasing mask, allowing equality, and try both statuses to every earlier vertex. Two incoming vertices with total attachments r and mutual edge bit b must satisfy r+b≤the number of edges touching each outgoing pair within the ten sites. Check all three-for-three exchanges analogously; four-for-four is not needed. Remaining attachments cannot exceed remaining count times the current mask size; unused outside edges are bounded by six minus the number of already assigned pairs. Every four inside R touch at least 14 exterior edges since they send at most eight to C.

The exchange test handles two distinct cases for each pair of new sites. A ten-site chart may pass with their mutual edge present **but fail when it is absent**. The phase-0 search handles completions without any such pair. Phase 1 explicitly restores every such present edge and requires at least one of these pairs. Both phases test the actual induced nine-, ten-, eleven- and twelve-site rosters. The 458,245 and 18,972 resulting twelve-site representatives can overlap across phases, which is harmless.

## Attach the clique

Enumerate all 6,336 patterns of q(x)=0,1,2 contacts to C in the two profiles. Use bitsets to require touch_R(S)+q(S)≥22 on every four-set S in R; q(S) denotes the sum. A degree sum of at least 25 already gives touch_R(S)≥19, and q(S)≥3. Write D for the doubles. Sort the four C-neighborhoods in R by decreasing (size,mask), allowing equality. Their total size is 17. For any such column M, replacing x of R by that clique vertex gives

    |M| ≤ deg_R(x) + 33−E + [x in M].

The largest size is at least five, so all exterior degrees are at least E−29. Summing over x gives 11|M|≤2E+12(33−E), thus the largest size is at most six. For columns M,N the four-site touch constraints on one or two clique vertices plus S inside R read

    |M minus S| ≥ 19 − touch_R(S) − q(S)                 (|S|=3)
    |M minus S| + |N minus S| ≥ 17 − touch_R(S) − q(S)  (|S|=2).

The constants subtract the three or five clique edges touched. Store only inequalities not automatic from the column sizes. A column vertex and x have |M intersect N_R(x)|+q(x)−[x in M] common neighbors. For i,j in M, their common neighborhood gains the column vertex, so initially it has at most four members and at most one of them can be in M by the matching rule.

Adjacent doubles have identical or complementary labels (overlapping unequal labels are impossible by the H56 argument). Therefore D intersect M and D minus M each induce maximum degree at most one: adjacent doubles on the same side have identical labels and a triple of that label would have to be independent. Membership in the symmetric difference of M,N is constant across adjacent doubles. M intersect N consists of at most three doubles; likewise the doubles outside both columns have a single common label. After M,N, each double outside both must take both remaining columns. A double in exactly one or a single in neither must take exactly one of them. Enumerate every partition of these free vertices, replaying the same individual and pair guards, then the full guards and all four-site touches.

The replay splits the first exterior stream at 275,000 for scheduling. The first chunk applies an additional induced five-site and clique test already at 14 vertices; the remainder applies common-neighborhood and forcing tests there and all guards at 16. This affects work, not coverage. Zero charts survive. No general position or realizability sufficiency is assumed.

Run `sh replay.sh` with GNU C++17/libstdc++ and coreutils. Temporary graph streams are regenerated and hashed. Each extension line gives E, seed count, five recursion counts, pre-dedup and emitted counts. Each decoration line gives exterior count, patterns passing exterior touches, valid first columns, pairs before/after induced guards, full trials and survivors.
