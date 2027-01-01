# ES D=2 equal-cost case: canonical run components reduce to common-suffix weight-two banks

## Scope
Uniform t_i=t, D=2, N=t, original core words length L=t+2 with t≥2 (L=4+). We are counting n weighted, target 3·2^t. Original core families disjoint by established real reverse scan. This is an exact combinatorial partition and conditional allocation bound; it does not assert the actual common-suffix weight-two component bound or complete ES. It is independent of whether points have pure-axis heads. For pure singleton heads it explains exactly where a local compensating token can move.

## 1. Initial-run classes and default slots
For any mixed binary core word w (containing both 0,1), erase its first occurrence of each symbol, giving v length t. This partitions all mixed words into classes C(v). Write v=b^m T, where b∈{0,1}, m≥1 is its leading run length, and T either empty or beginning with the opposite symbol d=1-b. Its entire preimage is exactly
    w_r=b^r d b^(m+1-r) T,  r=0,...,m+1.
Indeed if w begins with b, deleting its first b and first d leaves the merged leading b run of length m, so r≥1 and the two portions have total m+1. If w begins with d and v begins b, the original leading d run must be exactly one; deleting initial d and next b gives r=0. These m+2 distinct words all satisfy the erasure rule.

Associate with class C(v) a default set of m+1 target-code slots:
- the mixed deletion label j=1 and remaining word v;
- m slots with deletion of two b bits, j=0 if b=0 and j=2 if b=1, and remaining words
    P_s=b^s d b^(m-1-s) T, s=0,...,m-1.
The words P_s contain d. For every such same-symbol slot its unique class inverse is "delete the first d from P_s and prepend b", giving v. This is also true for any length-t word containing d: its inverse starts b and belongs to the unique appropriate class. Therefore all default slots for different v are disjoint (mixed label separate); together with one pure all-zero slot j=0 and one pure all-one slot j=2, they partition all 3·2^t target slots exactly.

Any subset of at most m+1 words of C(v) can be matched into its default slots by actual two-bit deletions. All w_r admit the mixed slot. For w_r with r≥1, same-symbol deletions allow P_s precisely when max(0,r−2)≤s≤min(r,m−1). For each subset of at most m of these r's in {1,...,m+1}, let r_1<...<r_k, choose s_i=max(i−1,r_i−2). These are strictly increasing, nonnegative, ≤m−1 (since k≤m and r_i≤m+1), ≤r_i because distinct positive indices imply r_i≥i, and ≥r_i−2. So they match distinctly. If w_0 is chosen, put it in mixed slot, leaving ≤m others; otherwise use mixed slot for one word if needed. (w_0 also has some same-symbol options but unused.) Thus deficit occurs only for FULL class C(v), and is exactly one relative to its default slots.

The two extreme classes v=all b have t+2 words, exactly all words with one minority symbol. They cannot be fully occupied by distinct actual old points in the uniform D=2 table: their core paths in dominance order are the sequence moving the lone minority one adjacent position at a time. Each pair event has forced layer at its swap square, consecutive positions monotone, hence a pure cup or cap of L−1 steps by the exact swap-layer lemma. Its opposite direct chain has one step. Endpoints have identical weight, so table permits H≤L−1, but the chains give H≥L. Therefore extreme classes never overload in actual data. This uses real geometric slope ordering, not just count of slots.

## 2. Transfer graph and exact component decomposition
If v has both symbols, write T=dR. Every w_r in C(v) has the same first two occurrences of d (at movable early position and after the b run); deleting those two d's yields common word b^(m+1)R, of opposite same-symbol label (j=2 if d=1, else j=0). This target slot belongs by the class inverse to
    f(v)=d b^m R
whose leading run length is 1. Thus an overfull run class has a single canonical transfer slot into a related opposite-majority class. This does not yet guarantee that slot is free.

Define a graph on mixed v classes with directed edge v→f(v). Compute f²(v)=b d b^(m−1)R and f³(v)=f(v). Each connected component therefore consists of one central 2-cycle 01S↔10S and all its immediate preimages (leaves). When v is all zeros or all ones there is no such edge and it is an isolated extreme class. (We treat simple components ignoring edge direction for partition.)

The mixed component has an exact prefix-word description. Let central pair be 01S and10S. If S starts with zeros, write S=0^p R with R empty or beginning 1, M=p+1. All preimages feeding 10S are the classes
    v_m=0^m 1 0^(M-m) R, m=1,...,M
(including central 01S at m=1); the only preimage feeding 01S from the opposite side is 10S itself. This follows directly from the formula for f and maximal leading zero run after its first 1. If S starts with ones, interchange symbols; if S empty take M=1 and R empty, both descriptions equivalent.

For the zero-majority case set ℓ=M+3. The union of original words of that component is EXACTLY
    { prefix w of length ℓ with exactly 2 ones } concatenated with fixed R.
For class v_m its original words are 0^r1 0^(m+1-r)1 0^(M-m)R, r=0,...,m+1; the second 1 is at position m+3. The other central class 10S provides the three remaining ways to choose the two 1 positions within first three bits, namely 011,101,110 followed by 0^M R. Varying m covers every possible pair of 1 positions exactly once. Thus ℓ-bit weight-two universe is exact, not only a counting analogy. Symmetric case exactly two zeros. Size is binom(ℓ,2). The union of default slots in this component has cardinality
    2+sum_{m=1}^M(m+1) = binom(ℓ,2)-(ℓ-2)
                     = 1+(ℓ-2)+binom(ℓ-2,2).
This is the exact numerical two-column short-figure capacity at K=ℓ−1. Both word components and default slot sets partition their respective universes (plus extremes and pure words).

Hence the weighted D2 target follows if one proves that in each such component at most its capacity many distinct old-point owners can be represented after choosing a single actual core representative per original point. This is a NUMERICAL conditional reduction: even a subset of this size need not have a matching using arbitrary prefix deletions (generic weight-two deletion Hall can fail), but its anonymous slot count suffices for total n. We do not infer the stronger coefficientwise or actual deletion Hall.

## 3. Genuine remaining geometric obstacle and exact rank bound
For a component's selected old points all core words share entire suffix R and have the same horizontal/vertical counts, with prefixes length ℓ weight2 (or two zeros). Their mutual scan paths coincide from diagonal layer ℓ onward. Any pair event among them must be at incomparable points, and a point of the common suffix compares with every point of either path (prefix points all coordinatewise at most its start). Thus both are strictly before the common suffix at every pair event. In particular reverse scan X,Y at their mutual events are bounded by prefix endpoint coordinates (2,ℓ−2) or transpose. Restrict to those selected points, initialize at these prefix endpoint bounds, and replay only their own events. All mutual-event states in the original scan are at most the initialization and nonnegative. Inductively the restricted scan coordinates are at least original corresponding coordinates (removed operations only decrease, min recurrence monotone). Therefore restricted cup length at most 2 and cap length at most ℓ−2 (or exchanged). This is a genuine rank bound on the actual selected stock, no abstract relabel.

However original stretch constraints only bound between-endpoint sum by t+1=L−1=ℓ+|R|−1 (equal core weights); they do NOT automatically imply χ≤ℓ−1 for that subset. The known exact a=2 extremal theorem requires the stronger χ bound. To finish using this reduction one must exploit common-suffix geometry/saturation, or compensate component overloads across components; cannot substitute the known directional bound without the missing hypothesis. For nonempty R, a convex ℓ-point subset could exist without violating the original H limit. This is the exact open geometric obligation.

## Controls
Enumerated ALL words lengths4..13 (16,368 words), 4,092 mixed classes, 1,043 components including20 extreme classes/1,023 weight-two components. Checked every original class and component word set exact, all default slots mutually disjoint and total 12,276 across ten lengths, all component capacities exactly binom(ℓ,2)−(ℓ−2). Deterministic native combinatorial replay; no empirical assertion about actual overload exclusion.
