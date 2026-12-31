# Greatest physical boundary matching completion by capacity amplification

**Main theorem (ordinary unrestricted B5).** Let H be any genuinely feasible fixed circular signed-pair demand stock, with no old self, no old transit and no comparison wire directly between old endpoints. Let
  M(H) = { even old subsets S such that H[S] has an ordinary perfect matching }.
There exists a single actual physical plane witness F^+ of precisely the same H, still without self, for which its boundary perfect-matching family satisfies
  Delta(F^+) = M(H).
Here Delta(F) is the family of S for which the subgraph consisting of all hidden physical poles and exactly S has an ordinary perfect matching. Thus there is a unique **greatest physically realizable full matching-support completion** determined solely by H. This is an existence theorem with finite expanded price, not a statement about the optimum paid price and not a least-completion theorem.

Consequences:
1. The full noncrossing cube-exchange property of planar matchings is now a necessary condition on M(H) computable from H alone, without choosing a physical witness.
2. In the ordinary bipartite case the analogue is a unique greatest positroid completion whose bases are exactly the supported ordinary matching exchanges. This has a separate direct matrix proof below, valid whenever the local bipartite crossing theorem applies.
3. Principal-Pfaffian positivity and ordinary delta-matroid legality of M(H) alone are weaker: on n=6 and n=7 there are H satisfying elementary local crossing closure for which M(H) violates noncrossing cube exchange. The current small examples are old forbidden shapes from the previous geometric tests, not claimed as newly discovered infeasible H. The distinction is a new general necessary-mechanism proof.

## 1. A full-rank two-sided local gadget

For m left-side ports and l right-side ports in two contiguous blocks of a disk boundary, construct an ordinary rectangular grid with m rows and l columns. Direct horizontal routes east and vertical routes north. At each grid point split into an input and output pole of one hidden matching pair: west/south incoming directions meet the input pole and east/north outgoing directions meet output, a legitimate contiguous split of the four-arm cyclic rotation. Source ports on the left connect to the first grid input in their row; sink ports on top connect from the last (top) grid output of their column. All comparison edges follow the directed grid segments in the matching-state description; the physical system retains their complementary reverse literal arcs as always.

All left-to-right port reaches exist using an east-then-north grid path, and no same-side reach exists because the whole gadget is bipartite with source/target role separated. More strongly, any s selected distinct left ports and s selected distinct right ports admit a family of pairwise disjoint directed paths within the gadget. Sort the selected rows from top to bottom and selected columns from left to right, and pair them in that order. For each matched row-column pair travel along that row east to its selected column and then north. For two such paths the upper row uses a smaller column; its horizontal segment ends before the lower path's vertical column, and its vertical segment lies above the lower path's horizontal row. Thus they are physically vertex-disjoint even after splitting each grid point. The order along the boundary is two consecutive blocks, so the gadget can be placed in any disk with prescribed contiguous fan orders by an order-preserving boundary homeomorphism.

The gadget uses ml paid matching pairs. Nothing requires it to be minimum paid, since we deliberately want the largest possible matching capacity, not just complete pairwise reach.

## 2. Amplification of an arbitrary actual witness F

Remove all unused hidden pairs first (productive trimming preserves exact H). Every remaining hidden pole has at least one incident comparison: usage of its matching pair along an old-to-old productive path enters one physical pole and exits its mate. Let N be the number of old labels, and choose r=max(1,floor(N/2)). Each actual comparison corridor in the original plane drawing is replicated into r parallel disjoint lanes. At an old label these lanes attach to the same old terminal, preserving the original fan order; near its other endpoint the order is reversed as appropriate for the two ends of an untwisted ribbon. Old endpoints remain single pure sources/formal sinks, not transit nodes.

Each original hidden matching edge p—bar p has a disjoint small disk neighborhood containing the two pole fans. After contracting the matching edge just for describing this disk's boundary, the incident lane endpoints appear in two consecutive blocks (one per original pole). Let the sizes of these blocks be m=r d_p and l=r d_bar_p, where d counts original comparison incidences, not the matching edge. Replace the disk by the rectangular gadget of section1 with exactly these ports in their cyclic order.

Individual ports of a gadget must not be additional unpaired old vertices in the global physical graph. Accordingly split each local port into a new matched pair: its outer pole has just the one corresponding exterior lane comparison; its inner pole carries the former gadget port comparison fan. The port's matched edge joins these two poles. A path arriving from outside traverses the comparison to the outer pole, matching to the inner pole, and now enters the gadget exactly as an original source-type port. A path leaving the gadget via the inner pole traverses the matched edge to its outer pole and then the only possible exterior lane. This realizes the attachment using actual hidden pairs and comparisons throughout. If an exterior corridor joins two gadgets it is a comparison between their corresponding outer port poles. If it meets an old label it is between that old label and the outer port pole. There are still no old-old comparison wires. Each replacement takes place in the original disjoint disk or ribbon; the construction is plane and does not change old cyclic order.

The native rotation representation uses the grid input fan (south,west,matching mate), output fan (north,east,matching mate), omitting absent internal directions and replacing border directions by port attachments. The left port rows follow the reverse first-block order (bottom-to-top around the perimeter), and the top ports follow second-block order (left-to-right). Each exterior lane strip uses opposite orders at two original endpoints. This is also an exact combinatorial planar rotation independent of any metric coordinates.

### Exact H and no-self are preserved

Every directed old-to-old walk in the new network decomposes into exterior comparison steps and local gadget transits between distinct opposite-block ports. The port pairs ensure there is no other way to enter/exit or to perform an interior-to-exterior shortcut. A gadget alone has no reach between ports on the same block, nor self. Replacing each transit by the old matching-pair traversal, and each exterior lane by its original comparison, projects the whole walk to a legitimate original literal walk. In particular it does not introduce old transit or use a matching edge as a free implication. Hence no unwanted old demand or self is introduced by duplication, even if a projected walk revisits an old hidden pair.

Conversely, any original productive literal path can be lifted by selecting one lane on each used comparison and using the gadget's complete cross-side reach at each original hidden pair. Thus the exact old graph is still H.

### Every old matchable subset becomes physically matchable

Let S be any even old subset that has a perfect matching in H[S]. It has s≤r unordered demand edges. Choose one original directed literal path for each demand and remove repeated literal states. In a no-self witness such a path cannot visit both states of an original paid pair: a prefix reaching one state, then a path segment reaching its mate, then the complement reverse of that prefix would give old self. Consequently each chosen simple path uses each original hidden pair at most once; in particular each original comparison corridor has at most s uses over the chosen paths. Each actual path also uses one incidence on each physical pole of every intermediate pair. Thus assign all these corridor traversal occurrences to distinct exterior copies of that corridor.

At each original hidden pair, consider its selected actual port lane endpoints belonging to the chosen paths. There are equally many on the two sides, at most s≤r, with no repeated port. Route these selected left/right ports in its local grid by the disjoint-family construction of section1, not necessarily preserving which original full old path each occurrence belonged to. Select also the exterior comparison lanes assigned to the chosen occurrences. After assembling, every used internal physical pole has exactly one selected comparison edge incidence, together with the matching edge to its mate. Both poles of each used matched pair are used; unused pairs are untouched. Every old label in S has exactly one selected comparison incidence, since the initially chosen H-matching had distinct endpoints. Other old labels have none.

The assembled comparison/matching graph therefore consists of disjoint alternating paths with endpoints exactly S, and possibly alternating cycles. It does not matter if the old pairing has changed; those local switches are allowed by the actual projected old reach. Flipping the baseline matching along these paths (and ignoring cycles or flipping them too) yields an ordinary perfect matching covering all hidden poles and exactly the old labels S. Equivalently remove the used baseline matching edges and keep all the selected comparison edges; the degrees at every required vertex are exactly one. This direct certificate avoids relying on a fractional approximation or on a specific crossing choice of the originally selected old matching.

Finally, any boundary PM in any true F (expanded or not) decomposes against its hidden baseline into alternating paths giving a matching of H[S], as proved in the earlier unrestricted physical matching packet. Hence always Delta(F)⊆M(H). The reconstruction above gives equality for one F^+, proving the greatest-completion theorem.

An explicit finite amplification bound from this direct construction is
  t(F^+) = sum_{old original paid pair p} [r² d_p d_bar_p + r(d_p+d_bar_p)].
Empty/no-demand graphs are handled by the empty witness. The expression is about expanding any productive input witness, not a bound in N alone nor an optimal reconstruction.

## 3. General noncrossing cube exchange: a new H-level necessary condition

For any actual planar matching graph with hidden PM, take S,T in its boundary matching family and respective perfect matchings. Their symmetric difference consists of alternating cycles and vertex-disjoint alternating paths pairing exactly the old labels of S symmetric-difference T. The old labels are on the disk boundary. Disjoint embedded paths with distinct old endpoints cannot have interleaving pairs (Jordan); touching an old common vertex along a path does not alter this noncrossing conclusion. Thus these paths form a noncrossing perfect matching tau of the even set S symmetric-difference T.

Flip the alternating paths in any subset P of tau in either original matching. Every flip keeps all hidden poles matched and toggles just the two endpoint old labels of each selected path. Therefore
  { S symmetric-difference union(P) : P subset tau } ⊆ Delta(F).
This is a full noncrossing cube exchange property, stronger than one strong symmetric exchange relation. It is invariant under cyclic re-labeling. By the greatest-completion theorem it necessarily holds with Delta(F) replaced by M(H) computed from H alone. One no longer has to guess a smaller completion: failure for M(H) itself certifies ordinary B5 infeasibility.

The earlier rank-hull propagation on least independent cuts can likewise enforce any mandatory sets arising from intersection of all allowed noncrossing cubes, even without the expansion. The real n8 example of the preceding packet, whose independent-cut hull missed 46 and 67 in the cut C=23, gains five universally forced PM subsets by this cube-intersection propagation (integer masks 71,92,119,222,246). In particular old set 2346 (mask92) is forced, placing basis 46 into the cut. This removes the earlier rank-two inconsistency while not necessarily giving a full matching family: its cube closure alone can still lack a compatible cube because it only retains forced intersections. The present theorem uses the entire M(H), a stronger test not obscured by such minimum-support ambiguity.

### Explicit example of strictness over one-switch and ordinary matching delta properties

Take circular old 0..5 and demands
  01,02,03,05,13,14,15,23,24,25,34.
This passes the elementary one-switch crossing condition. Its induced perfect-matching family M(H) contains X=03 and Y=1245. Their symmetric difference is all six labels. The five possible noncrossing pairings and examples of cube subsets not matchable in H are:
  tau = 01,23,45 : forbidden subset 12;
  tau = 01,25,34 : forbidden subset 04;
  tau = 03,12,45 : forbidden subsets 12,45;
  tau = 05,12,34 : forbidden subsets 35,04,45;
  tau = 05,14,23 : forbidden subset 35.
All the displayed forbidden subsets are missing old graph edges (no PM on two vertices). Consequently no required cube exists. By the new greatest-physical theorem this H cannot have a true B5 witness. The violation is not visible from ordinary matching delta-matroid legality or positive principal Pfaffian support; those automatically hold for M(H) under the local crossing rule. This particular shape is also excluded by a previously archived geometric obstruction, so no claim of discovery priority for the small graph is made.

Exhaustive local-crossing enumeration on n=6 finds 12 failing M(H) (of 7,195 local-positive graphs). The full n=7 run finds 763 failing graphs (of 111,409). All these failures are already covered by the previously coded geometric forbidden-pattern sieve; the result here is the distinct general capacity/cube necessity, not a new small exclusion count. At n≤5 no failure was found. Ordinary cube feasibility with an arbitrary smaller support, instead of the forced greatest family, misses these examples, which is why the amplifier theorem is essential.

## 4. Unique greatest positroid completion for any feasible bipartite H (direct algebraic proof)

The preceding theorem combined with the independent-cut bridge already proves this for actual binary-color H. There is a useful independent construction from local crossing closure and a direct sign calculation.

For reference A, set B=complement and use the chart with columns of A the identity in their sorted order. Let Y be skew-symmetric with positive upper entry on H edges, zero otherwise; entries only across A,B. For a∈A and b∈B, set the chart entry
  X_ab = (−1)^{number of A labels strictly between a and b} * |Y_ab|.
For J any k-subset, let R=A minus J, C=J minus A, r=|R|=|C| and S=R union C. Then the ordered Plücker minor on J equals exactly Pf(Y[S]).

For the sign: let p_A(i)=#{a∈A:a<i}, p_J similarly. The identity-column cofactor sign is (−1) to the exponent sum_{a∈R}(p_A(a)+1)+sum_{b∈C}(p_J(b)+1). Each X_ab equals (−1)^{p_A(a)+p_A(b)+1}Y_ab; extracting these row/column signs adds r+sum_{i∈S}p_A(i). Using p_J(b)=p_A(b)−#{a∈R:a<b}+#{c∈C:c<b}, the resulting total sign modulo2 is #{(a,b)∈R×C:b<a}+r(r−1)/2. This is exactly the sign of reordering S into sorted R then sorted C, followed by the standard block-skew Pfaffian formula Pf([0,Y_RC;−Y_RC^T,0])=(−1)^{r(r−1)/2}det(Y_RC). Hence the claimed equality.

Our previous TNNP support theorem gives a single Y with every principal Pf(Y[S])>0 iff H[S] has PM and zero otherwise, by dominating weights on shortest uncrossed chord matchings: choose chord length d(N−d) and sufficiently large exponential ratio. In bipartite H the crossing switch is always between the two sources and sinks, since same-color demands are absent. Therefore local crossing closure suffices for this Y. The chart above is a totally nonnegative Grassmannian point and its bases are exactly those J for which H[A symmetric-difference J] has a perfect matching. Conversely the determinant of any chart with fundamental graph H can be nonzero only if there is a supported matching on the removed rows and inserted columns. Thus every completion is contained in this family, proving the unique greatest completion P_max. This is not the least positroid completion; the two can differ by many bases. It is also not a claim that any positive orthogonal Grassmannian structure is universal.

For unrestricted H satisfying one-switch closure but not known feasible, every independent-cut restriction of M(H) still gives this greatest ordinary positroid automatically. Moreover M(H) is the ordinary matching delta-matroid of H. Thus independent-cut positroid consistency, ordinary strong exchange and principal-Pfaffian positivity alone cannot characterize full B5. The actual capacity amplifier is what transfers the stricter noncrossing cube condition to the given H.

## 5. Exact replay and controls

The standalone replay implements the actual plane expansions with complete rotation systems, confirms the full old literal reach matrices before and after amplification, and constructs a concrete perfect-matching certificate for **every** even S matchable in H. For each S it computes one H-matching, explicitly finds old literal paths in F, assigns copied corridor lanes, routes through disjoint grid L-paths and checks that all new physical matching poles occur in opposite-pole pairs of equal used degree≤1 while precisely S old vertices have used degree1. This is an actual constructive PM check at arbitrarily large expanded size, not an existential enumeration of symbolic signatures.

- --exact: the two previously frozen true nonbipartite n6,n8 counterexamples, with 4 and 11 old paid pairs, expand to 126 and 488 paid pairs, 106 matchable even subsets verified, 1,974 total flipped pair uses and 100 old reach checks.
- --random: 60 independently chosen actual signed-chord true plane stocks n4..8. Original 232 paid pairs, expand to 6,385, exactly preserve 2,280 old reach entries. All 928 H-matchable even subsets certified by explicit disjoint local routing and 19,433 total flipped pair uses.
- --census: complete n6/7 local-positive support enumeration using precomputed noncrossing pairings and fast exact PM subset tables; all failure counts as above, all previously coded prior-forbidden.
- --chart: 512 integer matrix stocks n2..9, arbitrary nonzero-pattern weights across chosen A/B, 13,318 exact ordered determinant versus corresponding principal Pf comparisons. This tests the sign identity independently of feasibility assumptions.

The main amplification proof is constructive for arbitrary true physical F, including nonbipartite H, cycles, arbitrary signed hidden-to-hidden connections and all old cyclic orders. It relies on no protected or new original clique-capacity claim. It poses the further genuine geometric question of whether the greatest signature with all its noncrossing cube constraints can be achieved directly from H without an already-known witness; that remains open. No B2/NP/Q2/Q7 work.
