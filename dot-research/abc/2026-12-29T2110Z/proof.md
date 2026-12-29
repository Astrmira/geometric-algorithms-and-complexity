
# Precision-independent sparse-incidence obstruction for interval-switch tables

## Statement and scope

The exact construction in main's [note 108](../../notes/108_interval_switches.md), §§1, 5–6, is a sharp single-threshold strong-net lower-bound mechanism. Its geometric implementation allows arbitrary digit radices and coordinate precision. Nevertheless it cannot produce the low pair-codegree / polynomial average-degree witness proposed in the C2 sparse-incidence question. This restriction does not use a bound on coordinate bits.

Let \(\mathcal P\) be one interval-switch table with \(n=\prod_{i=1}^d m_i\) labels, \(m_i\ge2\), with independent choices on every layer line of identity or one suffix switch as in note 108. A query is a pair of words \((a,t)\) and has the **entire actual trace**, not merely a designated subset of its hits. Fix \(c>0\). Let \(\mathcal Q\) be any finite query family (multiplicity allowed) in which every query contains at least \(k=\max\{2,\lceil c\ln n\rceil\}\) labels and every unordered pair of distinct labels is contained in at most \(\Lambda\) queries. Then
\[
             |\mathcal Q|\le C_c\,\Lambda n.                         \tag{1}
\]
In fact, with \(K_Q=|Q\cap\mathcal P|\), the same counting below gives
\[
             \sum_{Q\in\mathcal Q} K_Q\le C'_c\,\Lambda n\ln n.       \tag{2}
\]
Constants are not optimized and may be exponential in \(1/c\).

This applies unchanged to the literal open unit-ball realization of one table in \(\mathbb R^3\) (and its literal double-tangent ellipse realization), including arbitrary variable radix and arbitrary numerical precision. It concerns the realized canonical query family, not other balls intersecting the same stock; not arbitrary deleted subsets of the trace; not every unit-ball stock. In particular it does not settle C2 for unrestricted three-dimensional balls. It is a new restriction on the log-leading-constant mechanism present in note 108, alongside the fundamentally different bounded-bit free-ball result in note 103.

For a constant number of simultaneous tables in note 108 and for its disjoint copies, the same conclusion holds with the total number \(N\) of labels instead of \(n\), and constants depending also on the number of simultaneous tables. For the latter the copy selector in §6 is required: its queries select a specified copy, rather than arbitrary geometric balls.

## 1. Adjacent hits

Use low-to-high layer order and the mixed address notation of note 108:
\[
 (h_{\ge i},v_{<i})\to(h_{>i},v_{\le i}).
\]
At every interface the map from original labels \(h\) to mixed addresses is a bijection, because each layer applies a permutation independently within every line.

At layer \(i\), a query sees line \((a_{>i},t_{<i})\), with entrance \(z=h_i\), \(\alpha=a_i\) and \(y=t_i\). It hits exactly the entrances
\[
 z>\alpha,\qquad \pi(z)=y\ \text{or}\ \min(\pi(z),y)\ge z.
\]
For identity the selected entrances form \((\alpha,y]\). For the suffix switch at \(j\), the selected entrances with \(z\le j\) form \((\alpha,\min(j,y)]\); with \(z>j\) they consist of at most the singleton \(z=y+1\), since \(\pi(z)=z-1\). Empty intervals are allowed, and the singleton may touch the interval.

Write \(h_i(Q)\) for the number of hits on this line, and \(A_i(Q)\) for the number of adjacent pairs of entrance integers with both labels hit. A set of \(h_i\) integers in at most two contiguous runs has
\[
                 h_i(Q)\le A_i(Q)+2.                                \tag{3}
\]
Every hit belongs to just one layer, since \(i\) is the highest differing input digit. Thus \(K_Q=\sum_i h_i(Q)\). Put \(A(Q)=\sum_i A_i(Q)\). There are fewer than \(n\) adjacent pairs per layer across its \(n/m_i\) lines. A pair occurring in more than one layer may be counted as separate layer-indexed inventory; its occurrences in each such inventory are still bounded by \(\Lambda\). Consequently
\[
                 \sum_Q A(Q)\le\Lambda nd
                      \le \Lambda n\ln n/\ln2.                       \tag{4}
\]
Let the adjacency-heavy queries be those satisfying \(A(Q)\ge K_Q/4\). For them (4) gives both (1) and (2), since \(K_Q\ge c\ln n\).

## 2. Consecutive small-radix blocks

For the remaining queries \(A(Q)<K_Q/4\), fix \(J=\max\{1,32/c\}\). Call a layer large when \(\ln m_i>J\); there are at most \(\ln n/J\) such layers.

Run through each maximal consecutive run of other layers. Starting a fresh block, keep adding layers until the sum of their log radices reaches \(J\) or until the run ends. Every block product \(p_B=\prod_{i\in B}m_i\) is at most \(e^{2J}\). The completed blocks consume at least \(J\) log mass each, and there is at most one incomplete tail per small-radix run. Thus the number \(b\) of blocks is at most \(2\ln n/J+1\).

Use (3) to bound all hits on large layers:
\[
 \sum_{i\ {\rm large}}h_i(Q)\le A(Q)+2\ln n/J
                    < K_Q/4+K_Q/16 < 3K_Q/8.                       \tag{5}
\]
Hence at least \(5K_Q/8\) hits are on small-radix blocks. For sufficiently large \(n\), \(b\le K_Q/4\) (indeed \(b\le K_Q/16+1\), and \(K_Q\to\infty\)). With \(h_B(Q)=\sum_{i\in B}h_i(Q)\), the integer inequality \(\binom h2\ge h-1\) holds also for \(h=0\). Therefore
\[
                \sum_B\binom{h_B(Q)}2
                  \ge 5K_Q/8-b\ge 3K_Q/8\ge K_Q/4.                 \tag{6}
\]

## 3. Actual label-pair inventories, without geometry or precision assumptions

Consider a consecutive block \(B=[p,q]\). Every hit from the query at any layer \(i\in[p,q]\) has
\[
                  h_{>q}=a_{>q},\qquad v_{<p}=t_{<p}.                \tag{7}
\]
Indeed the input agrees beyond the highest differing digit \(i\), and the already-processed output agrees below \(i\). At the interface entering layer \(p\), the mixed-address bijection shows there are exactly \(p_B\) labels for each fixed outer address \((h_{>q},v_{<p})\). No assumption about the switches inside or outside the block is needed. A pair of hits from the same block must therefore lie in one of these fibers. Its entire block-indexed candidate inventory has size
\[
 \frac n{p_B}\binom{p_B}{2}
         = n(p_B-1)/2\le ne^{2J}/2.                                 \tag{8}
\]
The fibers are defined globally by the stock, not separately for each query. Thus summing (6) over the adjacency-light queries and charging actual unordered label pairs in these fixed fibers gives
\[
       \frac14\sum_{Q\ {\rm light}}K_Q
           \le \Lambda \sum_B\frac n{p_B}\binom{p_B}2
           \le \Lambda bne^{2J}/2
           \le O_c(\Lambda n\ln n).                                  \tag{9}
\]
The same actual pair might belong to two block inventories, but this is harmless: each separately has query-incidence multiplicity at most \(\Lambda\). Within one query no label occurs at two layers and so there are no repeated hits. Together (4) and (9) establish (2), and division by \(c\ln n\) gives (1).

For the finitely many smaller \(n\) depending on \(c\), use \(\sum_Q\binom{K_Q}2\le\Lambda\binom n2\) and \(K_Q\ge2\). This also covers every exceptional roundoff and empty-block case. The \(n=1\) case has no eligible query.

## 4. Consequences for stock variants

If a geometric query uses at most \(b_0\) simultaneous tables with total \(N\) labels and has \(K_Q\ge c\ln N\), assign it to a table containing at least \(K_Q/b_0\) hits. For large \(N\), this is at least two, and is at least \((c/b_0)\ln n_\ell\) for the chosen table size \(n_\ell\). The restricted query family still has pair codegree at most \(\Lambda\) within that table. Applying (2) or (1) to the assigned queries and summing proves the corresponding total-\(N\) statements (for (2) multiply by \(b_0\)). The disjoint-copy selection in note 108 §6 adds no extra factor, since each canonical query asks a single copy; sum over all copies.

More generally, if each layer line's genuine hit entries form at most a fixed \(s\) runs, (3) becomes \(h_i\le A_i+s\), and choosing \(J\ge16s/c\) in addition to \(32/c\) proves the same result. This also shows why merely using more variable radix scales or expanding coordinate precision is insufficient. One must create query hits with many separated entrance runs, or escape the common fixed block-address fibers entirely.

As a fixed-threshold corollary, if \(M/(\Lambda N)\to\infty\) for canonical queries of pair-codegree at most \(\Lambda\), their mean cardinality is \(o(\ln N)\). To see this, for every fixed \(c>0\) split queries at \(\max\{2,\lceil c\ln N\rceil\}\); the small queries contribute at most \(M(c\ln N+2)\), while (2) bounds the others by \(O_c(\Lambda N\ln N)\). Divide by \(M\ln N\), then let \(c\downarrow0\). This is stronger than just excluding \(N^{1+\delta}\) many logarithmically rich traces with bounded codegree within this mechanism.

## 5. Independent exact replay

\`replay.js\` constructs eight complete mixed-radix tables with deterministic, genuinely varying allowed switches on different lines. It checks each mixed interface is a permutation, the full canonical query trace in two independently computed ways (local line predicate versus highest input / lowest output differing digit), every adjacency inequality, block outer-address fiber cardinality, actual hit outer address, and large-layer and block-pair charges. Finite block thresholds include examples with large layers, multiple blocks, and actual adjacency-light queries satisfying the sufficient block-pair hypothesis. The replay chooses independent greedy subfamilies with pair-codegree caps 1, 2 and 3 and checks literal pair multiplicities, not just abstract inventory sizes.

For every table it also checks note 108's integer exponent criterion \(3E>2(H_h-H_a)\), treating output identity and \(H_h\le H_a\) separately. For two small banks it constructs the actual rational coordinates \(w_h\), \(v_*(T(v(h)))\), unit-ball center \(A,\rho v_*(T(t))\) as in note 108 §5, with \(C=256\). It independently computes **all three Euclidean coordinate differences**, squares them, subtracts radius squared, and tests the literal strict BigInt sign after denominator clearing. No floating point is used in these geometric comparisons. Larger banks have enormous exponents, so their geometric check is the integer exponent test, not materialized coordinates.

Counts from the frozen \`results.json\`: 8 banks; 20,168 complete queries; 33,162 hits; 1,714 mixed-address checks; 1,379,792 exact integer exponent tests; 280 literal 3D ball-power signs, 31 hits; 898 block fiber checks; 84,793 hit-address checks; 24 low-codegree subfamilies with 10,219 actual pair incidences. A binary six-layer bank with a single block produces 154 strict adjacency-light queries satisfying the finite sufficient hypothesis and 1,005 charged block pair incidences. This tests the previously unexercised branch of the incidence argument. These are regression controls for the structural proof, not asymptotic evidence replacing it.
