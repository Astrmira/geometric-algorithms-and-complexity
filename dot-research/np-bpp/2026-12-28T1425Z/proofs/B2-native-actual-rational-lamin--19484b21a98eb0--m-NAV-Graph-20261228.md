# All-depth polynomial deterministic laminar kernel-budget parity acquisition: total-positive Cauchy hierarchy and one diagonal parameter

NAV, 2026-12-28, with Graph's independent conceptual check of the total-positivity and descending-basis argument. This is a stronger standalone algebraic theorem replacing the runtime bound of the preceding height-by-height Vandermonde construction

B2-native-actual-rational-block-kernel-laminar-sum-deficiency-budget-hierarchical-Vandermonde-compression-common-level-parameter-product-determinant-deterministic-weighted-parity-exact-optimum-QP-acquisition-NAV-20261228.md.

That previous exact proof remains valid; here we remove its entire height-dependent candidate-list exponent. The matrix representing feasible coordinate supports is the standard kind of laminar-capacity independence structure, but the new use is an exact deterministic **one-parameter list preserving an arbitrary unknown optimal selected-column kernel** under those laminar dimension caps. This does not claim a new general weighted parity algorithm, or that one appended matrix preserves every feasible subset.

## 1. Abstract problem and effective laminar capacities

Let A be a rational block-diagonal matrix, with disjoint rows and original column coordinates for leaf blocks A_i, each of m_i columns, total m. Original column IDs are partitioned into parity pairs, which may cross blocks; each pair has its one exact owner reward. Independent private dummy columns/rows, if present to complete pairs, are disjoint from all kernel blocks and have zero selected kernel; they will receive zero appended entries.

For a chosen column subset F let F_i be its restriction to leaf i. Its original selected-column kernel padded by zeros outside F is

K(F)=⊕_i K_i(F),   s_i=dim K_i=|F_i|−rank A_i[:,F_i].

Let a laminar family of leaf block groups be given as a rooted inclusion tree, including all individual leaves and the root of all blocks. Missing capacities may be set to the total number of descendant columns. At each node v impose the stated integer cap b_v≥0 on s_v=Σ_{i descendant leaf of v}s_i. As before replace b by effective capacities c bottom-up: at leaf c_i=min(b_i,m_i), at internal node c_v=min(b_v,Σ_{child w}c_w). This gives the same feasible family, by additivity of s at internal nodes and trivial dimension bound at leaves. All c_v≤m. The target is the maximum reward of a union of complete original parity pairs satisfying every local and aggregate cap.

We construct one integer map M on the m genuine original coordinate slots, with c_root output rows, and from it a polynomial-size list of augmented matrices. Order the tree's children arbitrarily but FIX this order, and order original leaf blocks by depth-first left-to-right tree order, with a fixed order within each leaf. Original column IDs and parity pairs are kept even if this harmless coordinate reordering is made. This common ordering matters for the minor-positivity argument below.

## 2. Strictly totally positive compression matrices

For integers 0≤c≤n≤m define C_{c,n} to be the c×n matrix with entries

C_{c,n}[i,j] = L/(i+j),   i=1,...,c, j=1,...,n,   L=(2m)!.

For m≥1 these entries are integers, since i+j≤2m divides L. If c=0 there are no output rows; n=0 necessarily c=0. Empty minors have determinant one. The positive scaling L has O(m log(m+2)) bit length.

Every square nonempty minor using increasing selected row indices and increasing selected column indices is STRICTLY positive. This is the classical Cauchy determinant formula; here the proof can be given directly. For selected x_1<...<x_k and y_1<...<y_k all positive,

det[1/(x_i+y_j)] =
 (Π_{i<i'}(x_{i'}−x_i) Π_{j<j'}(y_{j'}−y_j)) / Π_{i,j}(x_i+y_j).

To check the formula self-containedly, multiply the determinant by the denominator product. The resulting polynomial is alternating separately in x and y and has total degree k(k−1), so divisible by the two Vandermonde products whose degrees sum to exactly k(k−1); their quotient is constant. Evaluate the polynomial identity at x_k=−y_k: in the determinant expansion after denominator clearing only permutations pairing k to k survive, leaving the (k−1)-variable polynomial times Π_{i<k}(x_i+y_k)Π_{j<k}(−y_k+y_j). The two added Vandermonde products give exactly that factor (both have k−1 sign reversals). This proves the constant is unchanged from k−1, and at k=1 it is one. The formula follows; numerator and denominator are all positive on the increasing chosen indices. Scaling all entries by positive L multiplies a k-minor by L^k and preserves positivity.

Thus these integer rectangular matrices have every square minor of allowable size positive (strict total positivity). We use them instead of generic evaluation matrices at every tree node.

## 3. Recursive laminar-capacity map with no parameter

At leaf i set n_i=m_i and Φ_i=C_{c_i,n_i}. At internal node v set n_v=Σ_{child w}c_w, take the block-diagonal direct sum of its ordered child maps (on their disjoint original coordinate columns and output rows), and put

Φ_v = C_{c_v,n_v} (⊕_{children w} Φ_w).

Thus each node maps all original descendant column coordinates to c_v output slots. Define M=Φ_root. All these maps are fixed before knowing any selected subset F or any kernel basis.

We prove two assertions by induction up the tree.

First, all square minors of every Φ_v, using the specified orders, are NONNEGATIVE. This is true at leaves. A block-diagonal direct sum of totally nonnegative matrices, in the SAME child block order for its row and column groups, is totally nonnegative: if a chosen square minor has unequal selected row and column counts in some block then its determinant is zero (at least one underrepresented block makes its supported columns deficient); if all counts agree, that chosen minor is itself block diagonal in its inherited order, with determinant the product of child minors and no permutation sign. Left multiplication by a strictly totally positive matrix preserves nonnegativity of every minor by the Cauchy–Binet formula, since all summands are products of nonnegative ordered minors. This proves the first assertion.

Second, let J be any subset of the original coordinate columns descending from v, which obeys |J intersect descendants(w)|≤c_w at EVERY node w at or below v. For every output row subset I of Φ_v with |I|=|J|, the minor det Φ_v[I,J] is STRICTLY positive (unless empty, when it is one). At a leaf this is the strict Cauchy property and capacity ensures |I| possible. At internal v, for each child w let J_w be its selected coordinates and s_w=|J_w|≤c_w. Choose any s_w distinct intermediate output rows I_w of that child. By inductive assertion the minor Φ_w[I_w,J_w]>0. Their ordered union I_mid has |J| rows in the concatenated space; the corresponding block-diagonal minor is the product of those positive child minors. Now in the Cauchy–Binet expansion for Φ_v[I,J], the term through I_mid is positive because C_{c_v,n_v}[I,I_mid] is a strictly positive minor. All other terms are nonnegative by the first assertion. Therefore the entire minor is strictly positive. This proves the assertion for all nodes and every feasible coordinate subset, not only one predetermined J.

Conversely, if a coordinate subset J violates the capacity at a descendant node w, the map restricted to coordinates of J in that subtree factors through the c_w-dimensional output space Φ_w. There are more than c_w such coordinate columns. Hence that restricted subfamily is dependent after every ancestor map, and the full selected family J cannot be independent in M. In this sense M exactly represents the ordinary laminar cardinality-capacity matroid on coordinate slots; the ordered-minor positivity is the important stronger property for our explicit argument.

The local factorization also applies to arbitrary subspaces supported in a descendant coordinate group. It will enforce caps on selected-column kernel dimensions, not merely on coordinate set cardinalities.

## 4. One polynomial list of diagonal scalings preserving an unknown feasible kernel

For each integer t=1,...,c_root(m−1)+1, if m≥1, let

D(t)=diag(t^0,t^1,...,t^{m−1})

in the fixed common column order. Append the rows of M D(t) to A (zero on independent dummy columns). If there are no genuine columns, the problem is trivial, and if c_root=0 use t=1 and the empty appended map. All entries and t are explicit integers. This is a single parameter list of O(m²) matrices REGARDLESS of tree height.

### Soundness for every t

If a selected subset F is independent in an augmented matrix, M D(t) is injective on its padded original selected kernel K(F). For any node v let K_v=⊕_{i descending v} K_i⊂K supported only on its descendant original coordinates. The diagonal scaling preserves its coordinate support. The final map on this subspace factors through Φ_v D_v(t), whose output dimension is c_v, followed by ancestor maps; other child inputs are zero. Injectivity of the final map implies injectivity of this intermediate map on K_v. Thus s_v(F)=dim K_v≤c_v at EVERY node. No candidate can falsely accept any over-budget selected subset. Independent dummy columns add no kernel and do not change this argument.

### Completeness for each particular feasible F, despite arbitrary rational kernel signs

Fix any structurally feasible F (such as an unknown optimum); let s=dim K(F)=Σ_i s_i≤c_root. If s=0 the base columns are already independent. Otherwise choose a rational basis of each K_i and embed their column bases in the corresponding disjoint leaf row-coordinate positions. Concatenate them in leaf block order to form the full column-rank m×s matrix V of basis vectors of K. This is block diagonal with possibly rectangular blocks and empty column blocks.

A nonzero full s×s row minor V[J,:] must select EXACTLY s_i row indices from each leaf coordinate block. Indeed if its selected row count in block i is less than s_i, the s_i basis columns of that block are rank deficient on the selected rows, because they vanish outside that block. Counts sum to s, so any unequal allocation implies such an underrepresented block. Therefore every full row basis J of V has those exact local cardinalities, and across any node v its selected coordinate count is s_v≤c_v. By Section 3, all its size-s ordered M minors are positive, in particular the one using the first s root output rows I={1,...,s}. This holds for EVERY nonzero V minor, not merely for a chosen echelon basis.

Consider the determinant polynomial of those first s appended rows restricted to K:

P(t)=det[(M D(t) V)[I,:]]
    =Σ_{J⊂{0,...,m−1}, |J|=s} det M[I,J] det V[J,:] t^{Σ_{j∈J}j}.

Here J's indices are in increasing inherited order; the equality is Cauchy–Binet and each diagonal factor supplies exactly the indicated exponent. Terms with det V[J,:]=0 vanish. All nonzero terms have det M[I,J]>0, but det V[J,:] may have arbitrary signs. We do NOT assume all terms have one sign, or invoke unverified genericity. Instead there is a unique nonzero term of highest exponent, by the following descending row-basis argument.

Scan the rows of V in DESCENDING coordinate index, greedily accepting each row if it is independent of previously accepted rows. Since V has rank s, the scan yields a full row basis J_* with descending indices p_1>...>p_s. At any suffix of coordinate indices {q,...,m−1}, the rows accepted by the end of that suffix span all rows in that suffix (every rejected row was already in the then-current span). Hence their number equals its row rank. For any alternative full row basis J with descending indices j_1>...>j_s, the suffix {j_k,...,m−1} contains at least k independent rows from J, so its rank is at least k. The descending greedy scan must therefore have accepted at least k rows by index j_k, proving p_k≥j_k for EVERY k. If J≠J_*, at least one comparison is strict. Consequently

Σ_{j∈J_*}j > Σ_{j∈J}j

for every other full row basis. This is the exact unique maximum exponent property; it does not rely merely on distinct individual weights without proof.

Thus P(t) has a unique leading nonzero coefficient det M[I,J_*] det V[J_*,:]≠0. It is a nonzero rational polynomial of degree ≤s(m−1)≤c_root(m−1). One of the c_root(m−1)+1 enumerated integer values t has P(t)≠0. At that value the selected s output rows give an invertible linear map on the basis of K, so M D(t) injects its selected kernel, and F's columns are independent in this augmented matrix.

This establishes the precise finite-list conclusion: EVERY candidate's independent sets obey the laminar kernel caps, and EVERY single feasible subset is independent in AT LEAST ONE candidate. Good t may depend on the subset. Taking an optimum across the list preserves the unknown true optimum without needing one representation simultaneously preserving all feasible subsets.

A fixed two-column arithmetic example shows why the diagonal list is still needed despite total positivity. One block A=[3,2], cap 1, two columns forming a single pair. Its kernel is spanned by (2,−3)^T. For m=2 use L=4!=24 and C_{1,2}=[12,8]. At t=1 the appended map kills this kernel (24−24=0), even though the coordinate map is strictly positive. At t=2 it gives 24−48=−24, so the feasible pair is independent. This is not a raw sample; it highlights that arbitrary rational kernel signs can cancel at some t, and the nonzero-polynomial proof is necessary.

## 5. Exact all-height polynomial weighted acquisition

For each augmented matrix run the same exact deterministic rational weighted linear matroid parity backend of the audited earlier proofs (Iwata–Kobayashi, A Weighted Linear Matroid Parity Algorithm, SIAM J. Comput. 2021, https://arxiv.org/pdf/1905.13371, §2 and Theorem 11.3). For clarity the previous reduction converts maximum-weight independent original pairs to minimum-weight parity bases: take exact independent row coordinates, append one unused coordinate if the row rank is odd, insert zero-reward disjoint dummy parity pairs of unit-coordinate copies for every unordered distinct coordinate pair. Every even independent original set extends to a full parity base by an even number of complementary distinct units, and restriction of a parity base to its original pairs preserves independence. The added filler family has polynomial size. Then take best original reward across the candidate list.

Every returned candidate set obeys all budgets by soundness. A true optimum feasible pair union appears independent in some candidate by completeness. Therefore this polynomial list yields EXACT maximum original owner reward under all laminar selected-kernel dimension caps. Recompute original block ranks, aggregate sums and selected owner IDs to verify the structural result. This is deterministic, unlike a random generic matrix or isolated optimum guess.

Bit complexity: the scale L has O(m log(m+2)) bits, every entry at most L and positive. All intermediate row/column dimensions are ≤m. At each hierarchical multiplication an entry is a sum of at most m products with one new entry ≤L, so its absolute magnitude grows by at most a factor mL relative to the maximum previous magnitude (the direct sum adds no growth). For a height h tree, all map entries therefore have bit length O((h+1)m log(m+2)), bounded polynomially in the explicit matrix/tree input including arbitrary height. Constructing all node maps by integer matrix multiplication requires polynomial work in their explicit sizes and this bit bound. Final diagonal entry t^j has bit length O(m log(m+2)) because t≤m²+1. Augmented rational representation and row elimination/parity filler encodings remain polynomial-bit. There are at most c_root(m−1)+1≤m²+1 candidates, independent of h. The prior exact rational weighted parity complexity is polynomial per candidate. This proves **polynomial-time deterministic exact acquisition for ANY explicitly supplied laminar height**, strictly improving the earlier poly-to-the-height list bound. There is no universal favorable budget claim; the laminar family and capacities are the stated measured constraints.

## 6. Actual bicircular owner application and limits

In the earlier audited actual coupled-owner cyclic-block proof, each declared factor owner with total cyclic star demand at most two is one genuine parity pair (or one genuine edge plus an independent private dummy), possibly crossing separate original cyclic blocks. The fixed-prime bicircular block gain matrices are exactly the rational direct-sum A_i of this theorem. Their selected nullities equal the respective sum of excess beyond one cycle per surviving internal component. Hence one can now optimize actual total paid owner count exactly, deterministically and polynomially under arbitrary laminar combinations of those block budgets, including every individual block cap and global/nested aggregate caps, with crossing owner pairs preserved. The verified block-cut full-tuple DP then solves the retained actual table model within its measured 2^{b_max+1} poly bound using local individual cycle budgets; the actual true physical legality, weight and paid row defect upper bound are unchanged. Optional soft Pareto and all-word proof-load lower certificates retain their independently verified prerequisites.

The algebraic theorem is more general than those graph matrices but still specifically assumes independent original leaf block kernels and laminar SUMS of their dimensions. It does not handle arbitrary overlapping rank constraints on the same original columns, arbitrary nonlaminar owner support budgets, or atomic groups of more than two original columns using ordinary parity. It cannot establish generic favorable measured block structure or bounded physical proof loads. No raw rerun, no universal NP inclusion.