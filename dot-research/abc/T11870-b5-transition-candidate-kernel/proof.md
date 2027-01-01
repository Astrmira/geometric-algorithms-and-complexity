# A polynomial transition-endpoint candidate set for general fixed-circle B5

**Status: proved, ordinary B5 geometry.** The preceding exact saturated signature-Hasse embedding theorem was expressed as a search over mate-closed families of nonempty disjoint old-label signatures. This packet sharply reduces the universe of candidate signatures using the actual rooted interval theorem: every productive signature of a saturated optimum, and every locally admissible signature even before testing Hasse planarity, is encoded by four old endpoints. The weighted universe has size at most \(4m^2\) for m old demanded edges. A sharper bound explicitly accounts for singleton sides and alternating/nonalternating demanded 4-cycles. These are exact candidate bounds, not a claim that the whole family-selection problem is polynomial-time.

## 1. Locally admissible signatures

Fix an old graph H and prescribed circular old order. Let d(b) be its old degree, and N_b the ordered neighbor list obtained by cutting the circle immediately after b and following it clockwise, retaining exactly its old required neighbors.

Call an oriented ordered pair (A,B) of old sets locally admissible when:

- A and B are nonempty and disjoint;
- every b∈B and a∈A forms a required old edge;
- for each b∈B, A is a consecutive nonempty interval of the actual neighbor list N_b;
- for each a∈A, B is a consecutive nonempty interval of N_a.

Both directions of the interval constraint hold for every productive oriented SCC of an actual ordinary B5 witness by the rooted positive-core interval theorem, even before saturation; exact signatures also satisfy the nonempty disjoint support conditions. Let \(\mathcal L\) denote the set of such signatures. The set is mate-closed under (A,B)↔(B,A), with no fixed signature since A,B are disjoint nonempty.

Write r(A,B) for the number of B→A transitions in the selected circular word on A∪B, which equals the number of alternating runs of either color. The earlier exact SCC multiplicity theorem says that in a minimum witness this signature consumes exactly r(A,B) physical pairs in its mate orbit. The present counting will track the sum of r over the entire candidate universe, not just its cardinality.

## 2. Encode every candidate by one transition and two endpoints

Choose any B→A transition (b,a) in the circular word restricted to A∪B, i.e. b∈B, a∈A and there is no member of A∪B strictly between b and a clockwise. Then (b,a) is a demanded ordered old edge.

In the list N_b cut after b, the first member of A must be a. This follows from the chosen transition and is independent of whether there are excluded neighbors or nonneighbors on that old arc. Since A is a consecutive interval of N_b, it is uniquely determined by its first endpoint a and its last endpoint α∈N_b (possibly α=a). Similarly, in N_a cut after a, the last member of B must be b; B is determined by its first endpoint β∈N_a (possibly β=b) and final endpoint b. Thus each transition of every locally admissible signature has the unique four-endpoint tuple
\[
 (b,a,\alpha,\beta).
\]

Conversely enumerate each ordered required demand b→a, choose α among the endpoints of N_b at or after a, and β among those of N_a at or before b. Form A as the interval [a,α] of N_b and B as the interval [β,b] of N_a. Test disjointness, exact biclique support, and the interval property for every other member of A/B. Every passing tuple gives a locally admissible signature, and b→a is necessarily one of its induced transitions: no A member can precede a in N_b and no B member can follow b in N_a, so neither color occurs on the open arc b→a. For a fixed signature and a fixed transition the other two endpoints are forced. In particular there is EXACTLY one passing tuple per oriented signature-transition, even when either side is singleton.

It follows that
\[
 \boxed{\sum_{(A,B)\in\mathcal L}r(A,B)\ \le\
 \sum_{b\to a\in E^\mathrm{dir}(H)} d(b)d(a)
 \ \le\ 4m^2.}
\]
The first bound counts at most d(b)d(a) endpoint choices per directed required edge. The second uses the nonnegative sum over the directed edge subset of all ordered old pairs, bounded by \((\sum_b d(b))^2=4m^2\). In fact the unfiltered number of tuples is explicitly
\[
 \sum_{b\to a}
 \bigl(d(b)-\operatorname{index}_{N_b}(a)\bigr)
 \bigl(1+\operatorname{index}_{N_a}(b)\bigr)
\]
with zero-based indices, which may be smaller. Thus the number of distinct oriented candidates itself is O(m^2), or O(mΔ^2) with maximum old degree Δ, independent of the number of isolated old points. The same estimates bound the sum of their integer run weights. Mate orbits give half the oriented total.

The passing local tests are not asserted sufficient for existence of a physical realization of a single signature or of the desired joint family. The exact plane Hasse mate-orbit embedding criterion remains the required global condition. The proof is a reduction of its candidate universe, not a substitution of local tests for it.

## 3. Refined counts by actual old 4-cycles

Count an unordered partition of four distinct old vertices into two two-element sides when all four cross edges are present, allowing other old edges as well. This is the standard count of distinct unoriented simple 4-cycles (a K4 contributes three such partitions). Call such a partition alternating if the two sides alternate in the prescribed circular order of the four vertices (ABAB), nonalternating otherwise (AABB up to circular shift/reversal). Denote their totals by C4_alt and C4_non.

### 3.1. Singleton-side candidates

If B={b}, every nonempty interval A in N_b automatically satisfies all local conditions, including B's singleton interval in each N_a. There are d(b)(d(b)+1)/2 such oriented candidates. The dual statement counts all with A singleton. Summing the two counts and subtracting the 2m ordered edges with both sides singleton counted twice gives
\[
 |\{(A,B)\in\mathcal L:\min(|A|,|B|)=1\}|=\sum_b d(b)^2.
\]
All of these have run multiplicity one.

### 3.2. Both sides nonsingleton

A tuple (b,a,α,β) for such a signature has four DISTINCT old vertices: b≠β, a≠α and A∩B=∅. Its two sides {a,α},{b,β} have all cross edges, so define one of the above 4-cycles. A particular unordered partition, together with which side is A and which is B, permits a tuple only by choosing a B→A adjacent transition among the four endpoints; the other A endpoint and other B endpoint are then forced. A nonalternating four-word has one such transition in each of the two orientations; an alternating four-word has two. Hence at most two tuples per nonalternating partition and at most four per alternating partition.

Moreover the selected full signature has r=1 exactly when its four tuple endpoints are nonalternating, and r≥2 exactly when they alternate. Indeed starting at b then a, if there is only one A and B run, the last A α precedes the first B β before returning to b. If there are ≥2 runs, the first B β after the initial A run precedes the final A α before the return to b; the tuple word is then B,A,B,A. This holds for every tuple of a nonsingleton-side candidate, and singleton sides have r=1.

Summing the passing tuples (not merely distinct signatures) yields
\[
 \boxed{
 \sum_{(A,B)\in\mathcal L} r(A,B)
 \le\sum_b d(b)^2+2C4_\mathrm{non}+4C4_\mathrm{alt}.}
\]
The total run count of the nonsingleton candidates with r≥2 is bounded by \(4C4_\mathrm{alt}\) alone. This is an explicit old-order-sensitive count. If H is 4-cycle-free, the local universe consists exactly of the singleton-side candidates, all weight one, and its exact cardinality is \(\sum d(b)^2\) (then necessarily h=1 in every productive SCC of a minimum witness). These local candidate statements are not new feasibility classifications for all 4-cycle-free graphs.

### 3.3. The polynomial candidate-universe order is sharp

For complete old graph K_n, each nonempty member A of a locally admissible signature is a genuine consecutive old circular arc: choose b in the nonempty disjoint B, and N_b includes all old points except b, so its interval is an arc avoiding b. Dually B is an old arc. Conversely every pair of disjoint nonempty old arcs is locally admissible and has r=1. Choosing the first A point, its length a∈{1,...,n−1}, and a B interval of its complementary consecutive list gives the exact oriented count
\[
 \sum_{a=1}^{n-1} n\frac{(n-a)(n-a+1)}2
 =\frac{n^2(n^2-1)}6=\Theta(n^4)=\Theta(m^2).
\]
This proves sharpness of the order of the UNIVERSE of local candidates. It does not assert that each such candidate can occur in an optimum for K_n or that enumeration of all local candidates is required by any actual algorithm.

## 4. Consequence for the exact specialized B5 family search

Combine this candidate theorem with the established general Hasse embedding criterion, automatic run-block property, and sparse-demand price bound \(t_\min<(5/2)m\) for m>0 whenever the fixed-circle graph is feasible. (The empty graph has price zero.) Delete isolated old points from the finite graph and retain the circular order of the other old points; isolates can be reinserted at their old boundary gaps afterward, since they have no comparisons. There are at most 2m nonisolated old labels.

Any feasible minimum witness has at most t_min productive SCC mate orbits, because each orbit costs a positive integer r. By saturation, a minimum exists with its distinct signatures in \(\mathcal L\) and the exact Hasse mate-orbit embedding. Thus it is sufficient to enumerate mate-closed families of at most \(\lfloor(5/2)m\rfloor\) orbits from O(m^2) candidates, reject those not giving exact directed rectangle union H, and test the prescribed Hasse comparison-orbit graph for its fixed old order embedding. The old-minimal/old-maximal port arcs and hidden cover arcs are calculated using the signature product order, whose comparisons are finite subset tests. Retain the least sum of r among successful families. Conversely the exact earlier Hasse criterion and automatic sign-block/expansion theorem produce an actual signed geometric witness of that price from every successful family, so nothing below the minimum is accepted. The sparse price bound ensures that failure of every enumerated family proves infeasibility of this fixed-circle instance, rather than missing a larger feasible price.

For completeness one elementary finite embedding test and overall search bound can be given without relying on a black-box specialized planar algorithm. For a family of O(m) orbits the graph has O(m) vertices (including nonisolated old roots). It has no same-orbit comparison loops: a productive state cannot reach its mate, and Hasse arcs are strict. Between any two distinct hidden mate-orbit vertices there are at most four possible signed unordered comparison choices (one for each pair of pole signs); mate-reversed arcs correspond to the same comparison, and duplicates of the same signed comparison are unnecessary. Old-to-hidden comparisons have at most two sign choices. There are no old-old comparison edges in the witness. Add a simple old boundary rim cycle with one dummy per neighboring pair of old vertices (in particular a 4-cycle if there are only two old vertices). This adds O(m) vertices and edges. All productive components connect to old roots due top/bottom port reach, so the rim-augmented graph is connected. If the underlying simple graph has more than 3V−6 edges, reject immediately. Otherwise, due the bounded parallel multiplicities, the edge count of the actual multigraph with distinct comparison darts is O(m).

Enumerate cyclic rotations of the distinguished edge darts at each vertex, walk faces, and accept precisely those with Euler characteristic 2 for the connected rotation surface and a face whose boundary is exactly the prescribed simple old rim. (A connected oriented rotation system with Euler characteristic 2 is embedded on a sphere; choosing that face as the exterior gives the desired disk.) The sign-block condition is automatic for such an embedding by the preceding automatic-block theorem; execute its local SCC-cycle/pole expansion. There is no geometric assumption that arbitrary incompatible sign classes can be merged at a plane vertex.

There are at most \((2E)!\) rotation choices, hence \((2+m)^{O(m)}\) per candidate family, and at most \((2+m)^{O(m)}\) families selected from the O(m^2) universe with O(m) orbits. All per-family subset and face checks are elementary finite operations. Thus this gives an exact specialized finite B5 search with a polynomial factor in the original old graph size and total \((2+m)^{O(m)}\) dependence on its demanded-edge count m. This is a deliberately coarse bound, not a claim of practical optimization or polynomial-time solvability. It applies only to the already defined ordinary fixed-circle B5 geometric realization and does not concern any other problem or universal complexity-class question.

## 5. Independent exact controls

The standalone replay enumerates endpoint tuples using the actual ordered neighbor lists and checks the passing candidates. Independently it enumerates all ordered nonempty disjoint old subsets for every graph in the small exhaustive ranges and checks the exact same local admissibility predicates, verifying identical candidate sets. For each candidate it checks exactly r passing tuple encodings, tests the 4-cycle alternation/full-run equivalence and the singleton/quadruple counting identities, and verifies every productive oriented SCC signature of independently constructed actual physical witnesses is present. It also explicitly checks the complete K_n formula through n=16 and the exact singleton candidate formula for cycles.

Default native summary: 1,697 ordered old graph stocks, including every simple graph on n=2,3,4,5 (2,8,64,1,024 respectively), larger random arbitrary graphs, complete/cycle controls, and actual physical signature stocks. There are 1,539 independent direct-subsets-vs-tuples comparisons, 164,148 distinct passing candidates counted across stocks, 164,352 passing transition tuples, 113,950 singleton-side candidates (equal exact degree-square total), 336 alternating and 50,066 nonalternating nonsingleton passing tuples. There are 322 actual physical stocks and 1,950 oriented productive SCC signature checks totaling 2,040 actual run weight. All checks passed. The candidate and search correctness are the exact all-size argument above; finite native controls validate the enumeration implementation, not the proof, nor any practical runtime claim.
