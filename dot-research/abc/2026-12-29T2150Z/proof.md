
# Arbitrary deletion counterpart of the interval-switch sparse-incidence obstruction

This strengthens the complete-table result in the preceding package. The number of points in the theorem is now the number **retained**, not the (possibly astronomically larger) ambient digit product. In particular the argument is fully insensitive to ambient layer count and numerical precision.

## Theorem

Start with any interval-switch table of note 108, §§1 and 5: arbitrary radices \(m_i\ge2\), arbitrary allowed identity/suffix switches on every line, no bound on \(d\) or the total product. Retain an arbitrary subset \(\mathcal S\) of \(N\ge1\) labels. Keep each canonical geometric query's entire induced trace on \(\mathcal S\). For any fixed \(c>0\), any query family \(\mathcal Q\) (possibly with multiplicity) satisfying
\[
 |Q\cap\mathcal S|=k_Q\ge \max\{2,\lceil c\ln N\rceil\},
 \qquad \#\{Q:p,q\in Q\cap\mathcal S\}\le\Lambda
\]
for every two distinct retained labels \(p,q\), obeys
\[
 |\mathcal Q|=O_c(\Lambda N),\qquad
 \sum_{Q\in\mathcal Q} k_Q=O_c(\Lambda N\ln N).                       \tag{1}
\]
The same statement holds for a bounded number of simultaneous tables and for the note 108 selector's disjoint copies, with \(N\) denoting total retained labels. Thus the main sharp strong-net leading-constant mechanism cannot obtain C2's low-pair-codegree / polynomial-average-degree witness even after arbitrary thinning of its extremely precise real 3D ball stock.

Important scope: only the canonical query family of note 108, not all additional geometric balls on that stock. The same proof works for any fixed layer permutation family in which (i) the true selected entrance set has at most \(s_0=O(1)\) consecutive runs, and (ii) for a fixed entrance and fixed query input digit, the allowed output words form at most \(t_0=O(1)\) lexicographic intervals. (The proof uses \(s_0=2,t_0=1\) for the actual suffix switches.) These are mathematical conditions on entire traces, not on freely selected subsets of each trace.

## 1. Survivor-adjacency inventory independent of ambient depth

Use the input-word trie ordered from high digits to low digits. Its leaves are the distinct retained labels. At a node \(u\) let the mass \(m(u)\) be the number of retained labels below it; let one largest child be heavy, with arbitrary fixed tie breaking. Every other child is light and has mass at most \(m(u)/2\). A retained label has at most \(\log_2 N\) light ancestors.

Fix a layer \(i\). Each line \((h_{>i},v_{<i})\) has at most one retained label per entrance digit \(z=h_i\). This follows from the ambient mixed-address bijection; restricting to survivors leaves an injection. Arrange survivors in that line by **entrance order among survivors**, not the possibly much longer complete line. Every consecutive pair in this order has distinct digits \(z\), so at the corresponding input-prefix trie node the pair has at least one endpoint in a light child. Charge the pair to such an endpoint and that ancestor. Each retained label can be charged at most twice at this ancestor, since it lies on just one line of this layer and has at most two neighbors on that line. Therefore the total layer-indexed adjacent-pair inventory is bounded by
\[
               \#\mathcal A\le 2N\log_2 N.                           \tag{2}
\]
This does not depend on the number or radix of the layers.

A true query \((a,t)\) at layer \(i\) sees the line \((a_{>i},t_{<i})\). As in note 108, its entrance marks before deletion form
\[
 (\alpha,y]\quad\hbox{or}\quad
 (\alpha,\min(j,y)]\ \cup\ \{y+1\ \hbox{if eligible}\},
 \qquad \alpha=a_i,\quad y=t_i.
\]
The interval or singleton may be empty. Intersecting with survivors leaves at most two runs in their ordered line. With \(h_i(Q)\) retained hits and \(A_i(Q)\) adjacent pairs having both endpoints hit in that line,
\[
                 h_i(Q)\le A_i(Q)+2.
\]
Write \(A(Q)=\sum_i A_i(Q)\). Each label hit by \(Q\) is assigned uniquely to its highest differing input digit, so \(k_Q=\sum_i h_i(Q)\). Using global pair codegree on the fixed inventory (2),
\[
                \sum_Q A(Q)\le 2\Lambda N\log_2 N.                   \tag{3}
\]
A repeated pair in different inventory slots can be counted separately, so no extra assumption about cross-layer reuse is needed.

The adjacency-heavy family with \(A(Q)\ge k_Q/4\) is thus already bounded as in (1). Consider the other queries.

## 2. Recursive mass bands of the retained input trie

Choose an integer \(K\ge2\), depending only on \(c\), with
\[
                         \ln K\ge32/c.
\]
For a band root \(u\) of mass \(s\), take the finite connected skeleton \(\mathcal T_u\) of all descendant nodes with mass strictly greater than \(s/K\), including \(u\). Its maximal root-to-leaf paths are at most \(K\) in number: the terminal skeleton nodes have disjoint descendant sets, each of mass \(>s/K\). Unary trie nodes cause no difficulty (the paths may be arbitrarily long).

Recursively start new bands at all nonempty children of skeleton nodes which are not in the skeleton. Such children's masses are at most \(s/K\). At each recursive band depth the roots have disjoint descendant sets, hence summed mass at most \(N\). Every query input word follows a single path through the trie. It visits at most
\[
                   L=1+\lfloor\log_K N\rfloor                       \tag{4}
\]
bands, until it chooses a child absent from the retained trie or reaches a terminal label. The same bound holds for the depth of the band forest.

In any visited band, the query follows a path in the skeleton until either it reaches a physical input leaf or at one skeleton node chooses a child outside the skeleton (possibly absent). Call this last node the **exit layer** when the query actually chooses such a child. A physical leaf has no digit left, and therefore no exit-layer hits. All earlier nodes in the band are traversed along one of the at most \(K\) maximal skeleton paths. Fix any deterministic extension to a maximal skeleton path through the last visited skeleton node. The exit layer itself is not included in the earlier nodes, even when an extension takes one of its children.

## 3. A fixed skeleton path becomes interval stabbing plus a prefix

Consider one maximal skeleton path, fixed independently of any query, from band root \(u\) to a terminal skeleton node. Order the nodes from high input digits to low input digits, i.e. from the root downwards. Along this path the chosen input digit at every nonterminal node is fixed. Each retained label under \(u\) that diverges from the path has precisely one first off-path digit, say at layer \(i\). It cannot be hit at any other traversed layer. If \(h_i\) is not greater than the fixed chosen input digit, ignore this label for this path.

For every other such label \(h\), all possible output words \(t\) that make it hit at its divergence layer form one consecutive interval in the global lexicographic order **from low output digits to high output digits**. Indeed the required output prefix is \(t_{<i}=v(h)_{<i}\). At digit \(i\), with \(z=h_i,\ p=v_i(h)=\pi(z)\), the allowed values are
\[
 \begin{cases}
       [z,m_i-1]\cap\mathbb Z,&p\ge z,\\
       \{p\},&p<z.
 \end{cases}
\]
The remaining higher output digits are arbitrary. To verify the first case, \(\min(p,t_i)\ge z\) is equivalent to \(t_i\ge z\) and already includes \(p\); in the second case this inequality is impossible, leaving exactly equality to \(p\). No regularity or bound on the switches is used beyond the two-run condition in part 1. This verifies the interval property for arbitrary permutations as well.

Thus a path has at most \(s=m(u)\) intervals, each labeled by one retained point. Arrange the label slots by first divergence depth, from the band root downwards, and fix arbitrary ties on the same layer. For any query following this path up to its exit node, the actual hits at the earlier nodes are exactly:
1. the intervals containing the query's output word, and
2. among them, the prefix of labels whose divergence depth is strictly before the exit node.

In particular the hits are a prefix of the active intervals in this fixed slot order. The entire layer is included or excluded, so the arbitrary tie order causes no problems. Queries ending at a physical leaf take the whole path and all active intervals. Labels remaining on the path without diverging never hit along its earlier nodes, as their input digit agrees at each traversed node.

Sweep the finite ordered output-word domain. Active interval labels are kept in the fixed slot order. Each interval enters once and leaves at most once, including intervals extending through an endpoint of the domain. An insertion creates at most two new consecutive-label pairs; a deletion creates at most one. Process simultaneous endpoints by taking deletions and additions in order; every actual active set occurs after the appropriate simultaneous updates. The total inventory of distinct adjacent unordered label pairs over the sweep is at most \(3s\). This remains valid if intervals share endpoints, are singletons, or occur at repeated divergence depths. With \(t_0\) intervals per label the bound is \(3t_0s\).

If a query contains \(x\) path-internal hits, then the \(x-1\) consecutive pairs in the active prefix are actual global-active adjacent pairs in this inventory. For \(x=0\) use zero pairs. Therefore for a query with many path-internal hits the actual selected pairs can be charged to a fixed path's sweep inventory. This is not an abstract pair promise and does not use output positions that the query fails to hit.

Each band has at most \(K\) fixed paths. Sum over all band roots, whose total mass per recursion depth is at most \(N\), and use (4). The complete band-and-path-indexed pair inventory has size
\[
                   \#\mathcal B\le 3KNL.                             \tag{5}
\]
A given unordered pair may appear on several paths; treating these as separate inventory slots is valid because each slot is still charged by at most \(\Lambda\) queries. Within one query each path of a band is used at most once. Distinct hit layers contain distinct labels, so all charges in that query are literal unordered pairs of distinct retained labels.

## 4. Combining exit and path-internal charges

For an adjacency-light query \(A(Q)<k_Q/4\), each exit layer has at most \(A_i(Q)+2\) hits. There is at most one exit layer per visited band and visits at most \(L\), so
\[
           \#\{\text{exit hits}\}\le A(Q)+2L.
\]
For sufficiently large \(N\) depending only on \(c\), (4) and \(\ln K\ge32/c\) imply \(L\le k_Q/16\). For example \(L\le k_Q/32+1\), so \(k_Q\ge32\) suffices. The exit hits then number at most \(3k_Q/8\); at least \(5k_Q/8\) hits are path-internal. On the at most \(L\) visited paths, the consecutive pairs of part 3 contribute at least
\[
                         5k_Q/8-L\ge k_Q/4
\]
actual pairs, counted with their path slots. Applying pair codegree to (5) gives
\[
             \frac14\sum_{Q\ {\rm light}}k_Q
                       \le 3\Lambda KNL
                       = O_c(\Lambda N\ln N).
\]
Combine with (3) and divide by \(c\ln N\) to obtain (1). For small \(N\) depending on \(c\), all eligible queries contain a pair, hence \(\sum_Q\binom{k_Q}{2}\le\Lambda\binom N2\) handles every finite exception. The \(N=1\) case has no eligible query. For at most \(s_0\) runs per line replace 2 by \(s_0\) in the exit bound and make \(\ln K\) sufficiently large depending also on \(s_0\).

Multiple simultaneous tables: assign each query to one table with at least a \(1/b_0\) fraction of its hits, where \(b_0\) is the constant number of tables. For large \(N\) this is at least two and at least \((c/b_0)\ln N_\ell\) for the table's retained count \(N_\ell\). Only this table's induced trace is used in its local proof, and pair codegree is still at most \(\Lambda\). Sum the bounds, with factor \(b_0\) for total incidences. Disjoint selector copies similarly add without loss, since canonical queries hit a single copy. Consequently arbitrary deleted points and variable ambient copy sizes do not change the conclusion.

## 5. Frozen exact replay

The replay constructs six survivor stocks. Three small banks enumerate *all* ambient query pairs after deleting about one third of labels. In three larger examples it never materializes the full digit product: switches are determined by a fixed explicit hash of the line address, exactly the same for any ambient label on that line, which defines legitimate switches throughout the (conceptual) full table. It computes only the retained labels' outputs. Two comb banks have genuine \(2^{24}\) and \(2^{80}\) ambient input words but only 48 and 100 retained points, respectively; their canonical traces include 24 and 80 retained hits at once. The third sparse 35-layer mixed-radix switched bank has 70 retained points. This tests the distinction between ambient layer count and actual retained count.

The replay independently checks each mixed interface remains injective; each retained line has one point per entrance; survivor adjacency charges to nonheavy input ancestors obey the claimed constant; the two first-difference/line formulas give identical full traces; band terminal masses and depth accounting; exact interval sweep inventories with duplicate endpoint handling; every query's band-internal hits match exactly the active-prefix representation; exit-layer charge; whole hit partition; literal globally generated sweep adjacent pair; and actual pair-codegree charging for greedily chosen cap-1 / cap-2 families. The comb banks exercise thousands of adjacency-light queries satisfying the sufficient finite path-charge hypothesis, not only abstract inventory bounds.

Geometry is exact via note 108 strict sphere realization, which is unchanged under deletion. The preceding complete-table package materializes independent literal rational Euclidean sphere-power signs in 3D. For \(2^{80}\) ambient words, the position exponents cannot be materialized feasibly, so here the check is the exact integer-word trace proof controlling that same actual geometric realization; it is not a claim of direct numerical sphere-power computation in the giant bank.

Frozen counts: 6 banks; 7,973 queries; 95,251 hits; 542,012 first-difference checks; 376,294 survivor-line checks; 12,084 mixed-interface checks; 8,055 actual trie nodes; 187 survivor adjacency inventory slots; 1,019 maximal skeleton paths across tested band constants; 1,095 interval slots; 302 sweep pair inventory slots; 248,219 literal charged pair checks; 7,847 strict-light cases and 235,778 charged pairs; 12 actual pair-codegree families, 10,531 pair incidences. The counts over queries and paths may include repetitions due to testing multiple band constants; the actual codegree packs enforce the stated bound separately.

This result rules out strengthening the sharp interval-switch strong-net lower bound merely by aggressive thinning, choosing extremely deep sparse digit profiles, or varying radices. C2's unrestricted-ball low-codegree question remains open.
