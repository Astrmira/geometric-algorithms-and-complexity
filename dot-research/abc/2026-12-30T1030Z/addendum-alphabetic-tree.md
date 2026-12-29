# Addendum: optimal ordered-tree and leading-coefficient entropy bounds

The directed-gap proof in proof.md admits stronger grouping than projecting one leading class at a time. This yields a new unconditional parameter-sensitive bound on the full old cubic envelope, and hence on finite disjoint equal-width pairs, especially when the leading coefficients are concentrated in a few high-mass groups.

## 1. Binary coarsening lemma

Take any sparse word W on cubic labels satisfying the directed order-three law proved in proof.md (weak top ties allowed via the same expanded-word construction). Partition its labels into a low set A and high set B so every cubic coefficient in A is strictly less than every one in B. The sets may each include many different leading classes.

Project W onto each set and suppress equal neighbors, obtaining sparse words W_A,W_B. Every extra suppressed repeated A label encloses a nonempty contiguous gap with only B labels; any b in the gap must be at its first occurrence within W, otherwise the forbidden alternating subsequence b,a,b,a would begin with the higher-leading label. Distinct repeat gaps are disjoint, and can thus charge distinct first B-label occurrences. There are at most |B| such suppressed entries. Conversely every extra suppressed repeated B label encloses an A-only gap containing the last occurrence of any chosen A label (a higher-leading first ABAB would otherwise occur), so there are at most |A| extras in the B projection. It follows that
\[
\boxed{|W|\le |W_A|+|W_B|+|A|+|B|.}
\]
The two projected words themselves retain the pairwise directed alternation law by subsequence restriction. This permits recursion. The charging here is relative to the current word; no claim that occurrences charged across different recursion levels are distinct globally is required.

## 2. Optimal alphabetic cost theorem

Let the g distinct leading coefficient classes be indexed in increasing order, with positive sizes \(n_1,\ldots,n_g\), sum N. For any full ordered binary tree on these g leaves in the given order (each node spans a contiguous interval of leading classes), write d_j for leaf j's depth. Apply the preceding binary lemma at every internal node and the ordinary order-two bound \(2n_j-1\) at every single-class leaf. Each internal node contributes the number of labels in its interval. Thus
\[
\boxed{L_{\rm strict}\le |W|\le 2N-g+\sum_{j=1}^g n_jd_j.}
\]
Take the minimum of the weighted leaf-depth sum over all such ordered binary trees. It is computable exactly by elementary interval DP: with cost C(i,i)=0,
\[
C(i,j)=\sum_{r=i}^j n_r+\min_{i\le k<j}\big(C(i,k)+C(k+1,j)\big).
\]
This is an alphabetic tree optimization, not an arbitrary permutation of coefficient classes; the order restriction is crucial for the directed cross-gap charge.

A balanced tree gives
\[
L_{\rm strict}\le (2+\lceil\log_2 g\rceil)N-g.
\]
For two classes both depths are one, reproducing the exact \(3N-2\) result; for three classes the optimal choice gives \(4N-3-\max(n_1,n_3)\) rather than the prior uniform \(4N-3\). For g>=4 the logarithmic dependence improves on the simple individual-group sum bound.

If identical scores were merged to handle strict ties, use the remaining class sizes n'_j. The bound stated with original sizes n_j also holds because for any fixed tree every weight only increases on reverting to originals (and no leading class disappears), so the optimal weighted bound for original labels is no smaller. Classes with no strictly active labels can be omitted when counting the auxiliary weak-winner word if desired.

## 3. Entropy bound

Let \(p_j=n_j/N\), define \(F_j=\sum_{r\le j}p_r\) and \(m_j=F_{j-1}+p_j/2\). Put \(\ell_j=\lceil\log_2(1/p_j)\rceil+1\). The dyadic interval of binary precision \(\ell_j\) containing m_j has length \(2^{-\ell_j}\le p_j/2\), so is contained in the cumulative probability interval \([F_{j-1},F_j]\) (use the natural half-open convention at dyadic boundaries). These dyadic intervals have disjoint interiors and are ordered. Their binary addresses form a prefix-free alphabetic code. The binary trie of these words, with unary internal nodes contracted, is an ordered full binary tree of leaf depths at most \(\ell_j\). Consequently our optimal cost is at most
\[
\sum_jn_j\ell_j\le N\left(2+\sum_jp_j\log_2(1/p_j)\right).
\]
With \(H(p)=\sum_jp_j\log_2(1/p_j)\) the entropy in bits, this gives
\[
\boxed{L_{\rm strict}\le N(4+H(p))-g.}
\]
Combine this with the balanced-tree bound, the original individual-group sum bound, and, if useful, the unrestricted order-three sequence-length bound. The entropy bound is helpful when most labels occupy a very small number of large leading families even if many tiny coefficient classes are also present. It is not an improvement over the general order-three asymptotic bound when all leading coefficients are distinct.

For the equal-width marked-pair problem, each of these strict-run bounds U gives at most \(\lfloor(U-1)/2\rfloor\) disjoint finite paired runs (equivalently \(\lceil(U-2)/2\rceil\) for integer U), with the appropriate floor if the displayed entropy bound is nonintegral. This uses only the old list; no offset restrictions beyond the requested pair definition are added.

## 4. Exact control and limitations

The replay-tree.py control applies every recursive binary-gap charge to the actual directed weak-winner words reconstructed from the rational cubic banks of replay.py. It computes the exact interval DP and verifies the resulting stronger length bound. An independent dyadic-address check verifies containment in each rational cumulative-mass interval, prefix-freeness and alphabetic order, and the DP cost's upper bound by the sum of binary code lengths. Additional abstract positive integer weight lists test the DP against the dyadic code. The analytic tree argument establishes the bound for arbitrary real cubic banks and all g, independently of these finite controls.

The bounds do not imply an unrestricted linear equal-width pair estimate: both entropy and g can grow with N. Nor are the optimal-tree cost upper bounds claimed to be sharp for g>2; the directed two-group split has independent exact sharpness demonstrated by the two-leading cubic construction in proof.md.
