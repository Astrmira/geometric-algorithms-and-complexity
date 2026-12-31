# B5 quadratic paid-pair cap preserving ANY fixed old embedding; sharper disk coefficient

This transfers the main monograph's free-placement compression method (chapters/19-free-pairs.tex, R19FP) to the actual fixed-embedding problem, with old-vertex positions AND fixed old edges/rotations preserved. It also sharpens the circular disk Euler accounting. It is complementary to the universal single-crossing pseudochord cap and proves the order of the worst finite minimum in the original fixed circular model, rather than in a freely re-embedded model.

## Statement

Given any feasible exact signed comparison extension on n old scalar poles, with any fixed old embedded obstacle graph/partial chosen old rotations, it has another solution preserving that SAME old embedding with added paid-pair count bounded as follows. For each connected productive added comparison carrier after compression let l be its number of distinct old labels:
  - l=0,1: no productive paid pairs;
  - l=2: one pair suffices;
  - l≥3: at most floor(3(l−2)(l−1)/2) paid pairs.
If all old terminals lie on one prescribed simple circular boundary and new geometry lies inside it, sharpen last bound to floor((4l−6)(l−1)/4). Components are disjoint in physical old labels, so sums are bounded by the corresponding function evaluated at n (define f(0)=f(1)=0, f(2)=1; both integer sequences have nondecreasing successive differences hence superadditivity). In particular global O(n²), uniform in face count, number of repeated corner occurrences, and input hidden depth. The proof works even if fixed obstacle skeleton disconnected, provided input is an actual embedding; no assumption that every complement face is a single-boundary disk is necessary.

This strictly improves the earlier generic O(D²) demand-dependent pseudochord bound for dense demands. For the connected skeleton setting both caps remain valid, take minimum. The old pseudochord representation remains a different structural exact representation, not falsely claimed to have optimal cost.

The fixed circular worst finite optimum is Θ(n²), because the already independently proved complete ordered two-side monotone interval price has n=3m old terminals, rows [i,m+i], and exact min m(m−1)/2+2 for m≥2. It forces C=m(m−1)/2 distinct physical intersections of left representative and right representative paths. Each family disjoint since switching produces forbidden off-interval conflict. All these are genuine crossings in this prescribed circular order A1,…,Am,B_(2m),…,B1, not an abstract free-placement lower bound. Padding isolates gives quadratic order for all n asymptotically.

## 1. Fixed old graph and exact literal semantics

One comparison between physical poles a,b gives directed literal arcs a→bar b,b→bar a. Paid pair has two opposite literals on matching edge. Old positive literals pure sources, formal negative literals pure sinks, no old transit. All old scalar values lie in a common nontrivial symmetric interval. Main monograph exact interval projection lemma means precisely the old source-to-negative-sink reach constraints are imposed, including excluded self-conflicts. Consider only the NEW comparison network for compression. It has its actual realized H' (H_new⊆H'⊆H). If prescribed old edges also carry baseline comparisons, H_base remains unchanged, so preserving H' exactly preserves H_base∪H'=H. Fixed old structural edges are never removed, contracted, re-routed, or used as auxiliary comparison edges. They are obstacles when taking neighborhoods. Only ignore them in Euler counting below.

Contract physical matching edges in the original actual plane drawing temporarily, retaining sign at each incidence; a hidden matched pair becomes one spatial vertex with two literal signs. This contraction is inside one open old face. Vertices/edges of the prescribed old skeleton are untouched. Keep productive literal arcs (on some old source→old sink path), which is complementary in pairs: if arc is productive so is reversed complement. Delete other comparison wires and any unused hidden spatial sites. No productive literal can reach its own opposite: prepend a source reaching it and append the complement-reversed prefix from opposite back to that old source's negative sink, yielding forbidden self-conflict.

## 2. Paired SCC contraction and exact DAG reductions

The productive literal graph has complementary strong components; each has a physically connected carrier because paths within the SCC use actual comparison arcs and vertices. Two distinct SCC mate-orbits cannot share a hidden physical site: its two literals belong to precisely one complementary pair of components. An SCC cannot contain an old source or sink except as singleton (purity), nor contain both signs of one hidden site (no productive self-reach). Thus contract every productive SCC pair to one actual spatial vertex, by contracting a connected set of its internal physical comparison arcs and aligning signs. The resulting arbitrary rotation of +/− labels is temporary. Exact old reach is retained since any entry/exit of a component can be connected in original SCC, including mate component. All these contractions remain inside old open faces; do not identify distinct old labels. Delete tautological loops/identical parallels. The carrier literal graph becomes a DAG.

The following reductions, performed to exhaustion, are the monograph method with explicit frozen-boundary justification:

**Redundant comparison.** For arc p→q admitting an alternate directed path, remove its physical comparison and complementary arc bar q→bar p simultaneously. The alternate path cannot use bar q→bar p, else a productive p reaches bar p along its prefix, contradiction. Complement-reversed alternate path likewise avoids original arc, so paired deletion retains every old reach and acyclicity. All affected arcs stay in their existing plane corridors.

Write A(p) for distinct old sources reaching p and B(p) for distinct old target labels whose negative sink is reachable from p. On productive signs both nonempty; A(p)∩B(p)=empty by no old self-reach. A(bar p)=B(p) with old labels identified via complementation. Along any arc p→q, A(p)⊆A(q), B(q)⊆B(p).

**Hidden arc contraction.** After all redundant arcs removed, if hidden p→q has A(p)=A(q) or B(p)=B(q), contract its physical comparison and align p/q as same literal, bar p/bar q opposite. Equivalently add reverse q→p and complement reverse bar p→bar q then contract their two SCCs. No productive path can connect either sign in {p,q} to either sign in {bar p,bar q} or conversely: adjoining p→q or bar q→bar p as needed would connect some productive literal to its opposite. Hence a newly added reverse arc cannot interact in a route with its added mate reverse arc. For equal A every old prefix reaching q could already reach p; equal B on mate gives every exit from bar q also available from bar p. Any new old reach using one reverse can therefore replace the prefix or suffix by an original path. Equal B case symmetric. There are no extra cycles outside identified endpoints, since any alternate p→q path would have made that arc redundant, and no path between the complementary two branches. The physical contraction is along the existing interior arc, preserving embedding except local contraction, entirely disjoint from old skeleton.

**Degree-one hidden literal.** Unique incoming arc or unique outgoing arc of hidden sign gives equal A or B when other endpoint hidden. If unique incoming arc is from old source a, contract the actual hidden site along this one arc into old a, keeping old a's original physical position and its formal negative mate. The chosen hidden positive sign p has no other incoming, and its negative mate no other outgoing. After contraction old a remains a pure source, its formal negative pure sink. Exact old projections preserved: all old prefixes reaching hidden p entered via a, complementary statement for bar p; no newly available transit through old a is created. Unique outgoing arc to old sink is the complementary same operation. This is the new frozen-boundary point: use a thin regular corridor along that one actual comparison, and a small old-vertex sector around its incidence. Moving only the hidden site into old a embeds every reattached wire in that same sector. All other fixed old edges and their cyclic rotations are left in place. No two old coordinates merge. If old a lies on the fixed circle, use its interior half-disk; it stays exactly on the original boundary and in original order. An old structural edge incident to a stays in its existing rotation, not contracted. In a different face multiple other new incidences remain untouched.

Repeat deletion/pruning/SCC contraction when applicable and exact hidden-edge contractions until no change. Each operation strictly decreases number of comparison wires or hidden vertices. Remove loops/duplicate comparisons throughout. Productive same-sign physical loop would give self-reach; opposite loop is tautology. If parallel comparisons use differing signs at exactly one endpoint, two directed arcs concatenated give a sign reaching its opposite. If both endpoint signs differ they force paired SCC identification. Thus final ordinary physical carrier is simple. Every remaining hidden literal has both degrees≥2, since otherwise productive degree one reducible. Each hidden-hidden arc has strictly growing A and strictly decreasing B. Any new direct old-old comparison generated during compression may remain temporarily; final conversion below replaces it by a true paid pair in its own thin corridor.

## 3. General planar counting and sharper circular counting

Work on one connected component of the NEW reduced physical carrier, ignoring fixed S just for counting. It has h hidden sites, l old sites, V=h+l, E edges and F faces. Components with no productive old demand are discarded; tiny 2-vertex old component is handled separately. For V≥3 use ordinary plane/sphere Euler V−E+F=2, valid also with bridges.

At a facial corner call it a break if consecutive physical wires use SAME endpoint sign; otherwise their two arcs can follow consecutively in a single literal direction. Let s(f) count breaks on the facial walk, and a(v) the even number of sign changes in cyclic rotation at a hidden vertex. Each eligible hidden v has both signs and a(v)≥2. All old corners are breaks. Every face has ≥2 breaks: with zero, following around gives directed closed walk in the DAG; with one, traversal from that unique break returns at opposite literal, forbidden. A triangular face (necessarily three distinct vertices in this simple graph) with exactly two breaks has a redundant edge between its break corners, by the directed route through its one sign-change corner. Thus every triangle has three breaks. Define S_extra=Σ_hidden(a(v)−2)≥0. Counting corners gives
     Σ_f(s(f)−2)+S_extra=2E−2F−2h=2l−4.
If T counts triangular faces, T≤2l−4−S_extra. All other faces have length≥4; count bridges twice on their walks. Then
     2E ≥ 4F−T, giving X:=2E−4h ≤ 4l−8+T ≤6l−12−S_extra.
This is valid for any fixed old embedding because counting only the added network doesn't change its plane embedding.

**Circular strengthening.** In prescribed single-circle disk, every old terminal of this component belongs to its exterior face f0. At least l different old terminal corners occur there, hence s(f0)≥l and boundary walk length≥l. Only count INTERIOR triangular faces T_in; their bound improves to
    T_in ≤2l−4−S_extra−(s(f0)−2) ≤ l−2−S_extra.
Use the exterior face length itself rather than count it as triangle:
    2E ≥ 4(F−1)−T_in+l.
Consequently
    X=2E−4h ≤4l−4+T_in−l ≤4l−6−S_extra.
No old convex-position assumption beyond all old points lying on one boundary, and no need to bound actual old degree separately.

## 4. Count literal paths, charge ring/direct replacement exactly

Greedily pair incoming and outgoing arcs one-to-one at every hidden sign, as many as possible. Acyclicity partitions all literal arcs into paths, no leftover directed cycles. Number of path starts is Σ_old degree plus Σ_hidden |deg_out(p)−deg_in(p)| over one representative p per hidden complementary site (sum of positive imbalances across both signs). At each hidden site both numbers ≥2, so imbalance ≤physical degree−4. Hence ≤X paths total. Along hidden arcs A strictly grows through nonempty subsets and B nonempty disjoint from A, so one path contains ≤l−1 hidden literals. Each hidden physical site is counted at least FOUR times across paths: at least two matched incoming→outgoing passages at each sign. If e0 is count of direct old-old edges in reduced carrier, each contributes two complete paths of length one arc and ZERO hidden signs. Thus these do not use the hidden-incidence bound:
                   4h ≤ (X−2e0)(l−1).
Split signs back to physical matched pairs. If a hidden site has 2j sign changes, create j pairs placed cyclically in its original small disk, opposite poles for each successive plus/minus block. Comparison wires between successive pairs enforce cyclic scalar inequalities, forcing all copies equal, hence exact original literal projection; pair + their adjacent cyclic wire ring is planar. For j=1 exactly one pair with no ring wire. Total additional pairs beyond h exactly S_extra/2. Replace each e0 actual old-old comparison by one genuine paid pair in its own thin corridor (old endpoint wires to opposite poles). It projects to exact original old sum inequality; feasible by choosing scalar between appropriate endpoints in symmetric interval. No original old skeleton edge is modified. Both operations preserve fixed old rotation sectors. Therefore paid count t=h+S_extra/2+e0.

For l≥3:
General plane:
  t ≤ [(6l−12−S_extra−2e0)(l−1)]/4+S_extra/2+e0
    = (6l−12)(l−1)/4 +(3−l)S_extra/4 +(3−l)e0/2
    ≤ 3(l−2)(l−1)/2.
Single fixed circle:
  same calculation with 4l−6 replacing 6l−12, giving t≤(4l−6)(l−1)/4.
Take integer floor. l=2 with hidden site in a nonsmall reduced component is impossible by general Euler X≤0 but positive old degree, so remaining realization only direct comparison (or none). Can replace direct edge by one pair preserving corridor and old rotations. l<2 no productive conflict. Summing proves theorem.

Note distinction: This is existence of a bounded-size preserving fixed embedding, not an algorithmic minimality claim for arbitrary H or all possible rotations. The theorem supplies genuine finite size bound and exact search range to the original B5 old-obstacle extension problem; it does not require moving old sites freely.

## 5. Independent native geometric reduction controls

Exact signed rotation replay on 1,109 concrete initial ordinary disk networks:
- 449 true generic convex chord stocks sampled deterministically every 139-th canonical prime in complete n10 generator, with exact accepted crossing signs; all have physical initial split as in ten-port theorem. 
- 480 independent signed tree carriers (arbitrary multiblock signs), random boundary leaf fans, and 180 cyclic triangulated fan carriers.
- 26,939 initial contracted hidden sites and 69,957 comparison wires.
- Actual productive SCC contractions 10, productive pruning 1,442 wires, redundant pair deletions 21,942, equal-A 2,109, equal-B 590 contractions, unique-degree old terminal contractions 5,564, hidden degree contractions 13,438, duplicate/tautological deletions 8.
- 46,227 intermediate actual rotation/old-reach checks covering 8,418,030 darts; all preserve exactly the initial old conflicts and boundary order. Every intermediate step verified by native literal BFS, edge-id rotation facial traversal, sphere Euler with original subdivided boundary scaffold; SCCs explicitly contracted, including actual chord cases with productive cycles. No floating rotation estimates.
- Final 4,582 hidden sites and 293 extra equality-ring copies (161 stocks with ring copies), plus 5,076 direct-old replacements; total 9,951 true paid pairs.
- Actual re-expanded pole rotations and matching edges: 154,338 darts, 47,923 requested unordered reaches; all exact old conflicts retained with no self. Stock up to 48 old labels, initial 112 contracted hidden sites, max final 26 paid pairs. This sample does not assert sharp coefficient, and is not all n10 stocks.
The general obstacle-preservation theorem above is analytic; empirical controls are single-boundary disk stocks, not arbitrary nested old obstacles. The lower bound family is independently proved in previous two-side exact price package.

Replay from previous complete ten-prime inventory:
  node compression-replay.js ten-primes.json > compression-native-rebuilt.json
where ten-primes.json is produced by the exact ten-port generator. Input P is the canonical prime list. Native source includes rational convex crossing and sign search and separately actual rotation/semantic compression. Expect identical compression-native.json. 
