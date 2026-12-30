# Mechanically learning exact nonlinear recourse isolators, and a growing full-domain degree-zero retraction carrier

**Date:** 2026-12-29. **Scope:** ordinary finite bipartite matching, binary parity and the supplied three-exact-dual-cover physical inventory subclass. This composes the prior sparse ordinary cycle gain bank and nonlinear recourse with the earlier B4/C3 finite feature coefficient-span/PIT method. The new acquisition works on nonlinear actual recourse features, not only additive syndrome vectors. It is conditional on a favorable low-degree separator; no universal such degree or favorable residual is proved. The second part gives a strict connected actual short-girth carrier with a full-domain unconditional retraction and a mechanical local certificate. No new raw experiment or high-girth transfer is asserted.

## 1. Actual features and determinant access

Let there be \(N=3W\) material IDs and \(N\) actual cubic rows, partitioned into supplied exact dual covers \(L,R,U\). Use the cubic bipartite L/R graph, one edge per actual material, and its perfect matchings \(M\). Write \(x=1_M,\ s=1+A_Ux,\ C=\ker A_{LR},\ H=A_U(C)\). Every actual target is exactly an L/R perfect matching with \(s=0\).

The companion sparse-basis theorem obtains an ordinary cycle bank \(C_i\) with independent U gains spanning \(H\), maximum material overlap \(k=O(\log N)\). Every matching syndrome belongs to \(H\). Write \(\alpha_i(s)\) for its coordinate in this gain basis. We use either of the two previously verified responses:

* activation-gated: \(x'=x+\sum_i a_i(M)\alpha_i(s)1_{C_i}\) over \(\mathbb F_2\), where \(a_i\) is the sum of the two mutually exclusive complete alternating edge-set events on \(C_i\);
* unconditional: \(\widehat x=x+\sum_i\alpha_i(s)1_{C_i}\), an affine retraction to the full actual odd chart; this version corrects U parity identically but need not be a matching.

In the gated version the exact feature vector is

\[
F(M)=(t,\gamma_L),\qquad t_i=(1-a_i(M))\alpha_i(s),\quad
\gamma_v=\prod_{e\in v}x'_e,\ v\in L .
\]

In the unconditional version it is simply \(F(M)=\gamma_L\) for the retracted material vector \(\widehat x\). All features take values 0 or 1. In both versions \(F(M)=0\) implies the actual recourse word is physically exact, and every original exact target has feature zero and is unchanged. The previous legal-trim proof gives for the actual recourse output

\[
T=\sum_j w_jF_j,\qquad
D_{\text{legal}}\le T,\quad D_{\text{packing}}\le3T ,
\]

where \(w_i=\operatorname{wt}(d_i)\) for gated residual gain bits and all L count-three feature weights are 4. The legal word has weight exactly \(W\); the packing has weight at most \(W\). These bounds use actual original row parities.

For completeness about evaluation, every feature is a polynomial combination of parity characters \(\chi_\ell(s)=(-1)^{\ell(s)}\) and forced-edge monomials \(m_B(x)=\prod_{e\in B}x_e\). On the matching domain products combine by adding the character labels and taking the union of forced IDs. A conflicting forced set vanishes; otherwise deleting its competing edges enforces that set in one signed determinant. To recall the main expansion formulas,

\[
1-2x'_e=(1-2x_e)\prod_{i:e\in C_i}
  [1-(m_{A_i}+m_{B_i})(1-\chi_{\alpha_i})]
\]

in the gated version, and

\[
\widehat x_e=\tfrac12(1-\chi_{\ell_e}+2x_e\chi_{\ell_e}),\qquad
\ell_e=\sum_{i:e\in C_i}\alpha_i
\]

in the unconditional version. Thus each gated feature has \(\exp(O(k))\) terms, and each unconditional L count-three feature at most 27 terms, regardless of bank overlap. These are exact identities on the actual matching domain, not approximations. All arithmetic is valid over \(\mathbb Q\), or over a finite field of odd characteristic (where 2 is invertible). The character labels and gain coordinates remain binary; only the moment polynomial's coefficient field changes.

Let \(m\) be the number of features, \(h\ge0\), and \(\Phi_h(f)\) the vector of all squarefree evaluation monomials of feature degree at most \(h\), including the constant. Its dimension is \(B=\sum_{j=0}^h\binom mj\), interpreting \(h\ge m\) in the usual way. Each monomial can be evaluated on matchings through the stated parity/forced-edge determinant expansion. An additional actual edge-forcing condition may be inserted without changing the feature definitions or recomputing the cycle response.

## 2. Exact nonlinear nonzero-support feature-span learner

Fix the coefficient field \(\mathbb K\) as either an odd prime field or \(\mathbb Q\). For each feature coordinate \(j\in[m]\), consider the **vector polynomial** in independent actual material weights \(X_e\)

\[
V_j(X)=\sum_{M\text{ LR PM}}\operatorname{sgn}(M)
               \prod_{e\in M}X_e\ F_j(M)\Phi_h(F(M)).
\tag{1}
\]

Here the sign is the ordinary determinant permutation sign under fixed L/R row orders; parallel physical edges retain separate indeterminates. Each scalar component is a sum of signed parity/forced-edge determinants because its feature degree is at most \(h+1\). In particular one evaluation of the full family \(V_j\) is acquired in \(mB\,\exp(O(k(h+1)))\operatorname{poly}(N)\) arithmetic operations for gated recourse, and with \(\exp(O(h+1))\) in place of the overlap factor for unconditional recourse. A general specified degree-\(h\) polynomial filter can likewise be evaluated by a linear combination of the feature moments.

The decisive point is the unchanged *material monomial*. Distinct perfect matchings have distinct squarefree material monomials, so none of their coefficient vectors cancel each other in (1). Its coefficient vectors are exactly the signed \(\Phi_h(F(M))\) for those matching inputs with \(F_j(M)=1\), with zero coefficients ignored. Those signs are units in \(\mathbb K\). Taking the span of all polynomial coefficient vectors across \(j\) therefore gives exactly

\[
S_h=\operatorname{span}_{\mathbb K}
\{\Phi_h(F(M)):F(M)\ne0\}.
\tag{2}
\]

This proves an exact feature-support identity for the **nonlinear** response. It does not rely on the feature image being affine, additive, independent, or a group homomorphism.

### 2.1 Randomized mechanical acquisition without enumerating matching support

A point evaluation of (1) is a linear combination of its coefficient vectors, so the span \(S\) acquired from sampled evaluations never exceeds \(S_h\). Suppose it is currently a proper subspace. Then some linear functional \(\lambda\) vanishes on \(S\) but not on a true coefficient vector. By (2), for some index \(j\) the scalar polynomial \(\lambda(V_j(X))\) is not identically zero. It has total material degree \(W\): even after expanding nonlinear features, the resulting polynomial is the original signed matching monomial sum. The usual polynomial root bound / Schwartz–Zippel bound implies that at a point of a product grid of size \(q\ge 2W\) sampled independently and uniformly, its value is nonzero with probability at least \(1-W/q\ge1/2\).

Use one common point \(X\) per round and evaluate **all** the \(V_j\). Regardless of the unknown functional and its index, conditional on the previous history, the acquired span increases with probability at least \(1/2\) whenever it is incomplete. It suffices to perform \(B\) blocks of \(\lceil\log_2(B/\epsilon)\rceil+1\) independent rounds. If the span is incomplete at the start of a block, the probability that the entire block has no increase is at most \(2^{-\lceil\log_2(B/\epsilon)\rceil-1}\). By a union bound, with probability at least \(1-\epsilon/2\) every incomplete block increases the dimension, hence the final span is exactly (2). The \(B=1\) case obeys the same formula.

For a finite field one may choose a prime larger than \(2W\), for example by elementary search in a polynomial bounded interval using Bertrand's postulate; the rank and separator condition are then understood over that chosen prime field. A rational separator need not persist modulo every small prime, and no such implication is assumed. Alternatively one can use exact rational arithmetic and sample weights uniformly from \(\{1,\ldots,q\}\) with \(q\ge2W\). This avoids any prime-transfer assumption. Actual vector evaluation entries over \(\mathbb Q\) are integers with absolute value at most \(3^Wq^W\), by (1) and the 0/1 features. Exact determinant expansions and rational elimination use polynomial bit complexity in these dimensions and bit lengths. Features contribute only fixed powers of 2 in denominators before their exact combination; the actual sum is integral.

Consequently the full feature-span learner is randomized polynomial time for fixed \(h\), and quasipolynomial for \(h=O(\log N)\) on the acquired \(k=O(\log N)\) gated bank, or on unconditional recourse with no overlap requirement. The dimension \(B\), number of components, number of rounds and expanded term count are each \(N^{O(h+1)}\) in the logarithmic overlap regime. This does not mean that a favorable separator exists at any particular small \(h\).

### 2.2 Exact separator and extraction

If the complete span (2) does not contain \(\Phi_h(0)\), Gaussian elimination constructs a linear functional \(\lambda\) with

\[
P(0)=\lambda(\Phi_h(0))=1,\qquad
P(F(M))=\lambda(\Phi_h(F(M)))=0\ \text{whenever }F(M)\ne0 .
\]

Equivalently this is an exact degree-at-most-\(h\) feature isolator on the actual matching domain. If \(\Phi_h(0)\in S_h\), no such degree-\(h\) separator exists over this field, though a target may exist. This is a degree-specific structural test, not an exact NO target certificate.

Given the separator, evaluate its scalar signed polynomial

\[
Z_P(X)=\sum_{M}\operatorname{sgn}(M)X^M P(F(M))
\tag{3}
\]

by the same determinant moments. Every original exact physical target contributes a distinct nonzero monomial (its original feature is zero). Every nonzero term of (3), with a complete separator, has actual feature zero. Thus (3) is nonzero if a target exists. It can be tested at an independent product-grid weight point with the same root bound; repeating gives any prescribed inverse-polynomial or fixed error.

A successful nonzero value permits **fixed-weight exact extraction**: choose successive L rows, partition the current signed sum by its selected actual material edge, and compute each child with the corresponding added force condition. The sum of the children equals the parent, so some child is nonzero in the same field at the same fixed weights. Repeat until all L rows are assigned. The final matching is literal, with a nonzero value of its \(P\) coefficient. Apply the original verified recourse to this matching and inspect every original physical row and the legal weight. This yields an exact original target whenever the learned span was complete and the test succeeded.

If the span was underestimated during acquisition, a spurious separator may be produced and extraction may lead to a nonzero-feature input. The final actual physical verifier then rejects it. Thus even with unlucky sampling there is no false exact acceptance. On absence of a separator, polynomial fingerprint failure, or verifier failure, this conditional backend may return UNKNOWN; it is not a universal exact decision algorithm. On instances with the measured low-degree separator, independent amplification gives the stated randomized polynomial or quasipolynomial successful extraction guarantee for YES. This is distinct from a Mahler residual argument: the finite-field exact vanishing is learned, not an approximate small positive norm assumed available.

### 2.3 A guarded weighted near variant

The same span learner admits a paid feature subset without enumerating all high-score states. Choose a guard coordinate set \(J\) such that

\[
\sum_{j\notin J}w_j\le\tau .
\]

Only learn the vector spans \(V_j\) for \(j\in J\). Their total coefficient span is precisely the span of \(\Phi_h(F(M))\) for matching inputs violating at least one guarded bit. If \(\Phi_h(0)\) is outside that span, a separator normalized to value 1 at zero vanishes for every guard violation. The separator is permitted to vanish on some guard-zero inputs too, but every original exact target still contributes a coefficient of one.

Extraction through (3) now gives, with complete learning, a matching with every guarded bit zero. Then \(T\le\tau\), so the actual legal-word trim has \(D\le\tau\) and the actual packing trim has \(D\le3\tau\). Final verification checks these literal physical conditions. For a fixed-gap NO promise \(D\ge\delta N\) for all legal words, a verified legal output with \(\tau<\delta N\) excludes NO. As before, the candidate filter is conditional and nonexistent/failed separators do not certify NO. The guard set and its **total actual feature weights** are verified, not an assumed relation between feature Hamming weight and physical defect.

## 3. A mechanical U-clean two-edge-cut leaf retraction

We next give a constructive sufficient condition for a much stronger property: an unconditional parity section that maps **every** L/R perfect matching to an actual exact word. This will yield the strict growing carrier of Section 4.

### 3.1 Restoring U-clean two-edge cuts

Consider a connected cubic bipartite L/R graph, with its material IDs and U triples. Suppose deleting two material edges disconnects it into vertex sides \(S,T\), with both crossing edges in the cut. In a cubic bipartite graph every edge is nonbridge: if a bridge separates one side, degree balance on the two shores of that side would say \(3(|L_S|-|R_S|)=\pm1\), impossible. Thus deleting a disconnecting pair indeed yields exactly two components. More generally in the two-edge cut,

\[
3(|L_S|-|R_S|)=b_{L_S\to R_T}-b_{L_T\to R_S}\in\{-2,0,2\},
\]

so the shores are balanced and the cut is exactly one edge in each direction.

Call the split U-clean if every U row's three material IDs have their **left** endpoints all in the same side. Material IDs stay assigned to their left endpoints. Restore separate pieces by swapping the right endpoints of the two crossing edges, replacing them by one material edge wholly inside each side. This produces two cubic bipartite graphs with separate entire U triples. Each has equally many L, R, U rows (each U triple has three materials and all material IDs are assigned to left rows of degree three). Distinct IDs are retained even if a restored subgraph is a multigraph.

Every global L/R perfect matching selects both crossing material IDs or neither, since the two shores of \(S\) have equal size and the internal selected edge counts cancel in their degree balance. Every global L/R-odd binary word likewise gives equal **bits** on the two cut materials: summing all L/R parity equations on the balanced side \(S\) makes the left-hand side the XOR of exactly the two crossing bits and the right-hand side even. Restoring endpoints of two equal bits does not change any of the material counts or parities at their right-row endpoints. Thus both matchings and L/R-odd words split into corresponding local objects with the same cut bit; conversely two such local objects whose two cut bits agree glue back to the original graph.

This argument is entirely literal on physical material IDs, not a low-rank approximation. The U triples do not change at all. A deterministic recursion tries potential two-edge cuts by graph connectivity checks and tests the U-clean property directly. At each successful split there are strictly smaller nonempty pieces. There are polynomially many trials in the recursive process (for instance, enumerate edge pairs in each piece and run ordinary connectivity). Keep a record of each pair of cut material IDs. Any material used at one or several splits is thereafter protected for purposes of the local correction. No general guarantee of many available U-clean splits is made.

### 3.2 Mechanically completing local anchors

For one final piece, use compact notation \(C_0=\ker A_{LR,0}\), \(K_0=\ker A_0\subset C_0\), and \(H_0=A_{U,0}(C_0)\). Here \(K_0\) is the full binary kernel of the restored local physical row chart. Let \(S_0\) be its recorded protected cut material IDs. Write \(p_S\) for coordinate restriction to \(S\).

A necessary and sufficient condition for the local gain image to be correctable while fixing all \(S_0\) bits is

\[
p_{S_0}(K_0)=p_{S_0}(C_0).
\tag{4}
\]

Indeed, any \(c\in C_0\) can then be changed by a kernel vector \(k\in K_0\) with the same protected bits, giving \(c+k\) with zero protected bits and the same U gain. Conversely full gain correction by vectors avoiding \(S_0\) gives such a kernel adjustment for each \(c\). This is tested exactly by Gaussian elimination. All claims here use only actual restored material coordinates.

If (4) holds, enlarge \(S_0\) to an anchor set \(S\) on which the kernel projection is injective, by appending actual material coordinates whose restrictions to \(K_0\) increase the projected rank. This is always possible since every kernel vector has its actual material coordinates. The equality of projected \(K_0\) and \(C_0\) is preserved at each addition: an independent new kernel readout freely takes either value on each nonempty fiber of the previous kernel projection. Thus the enlarged kernel projection contains every extended \(C_0\) profile and the opposite inclusion was automatic. On the final \(S\),

\[
p_S|_{K_0}\text{ is injective},\qquad
p_S(K_0)=p_S(C_0).
\tag{5}
\]

The linear gain map

\[
A_{U,0}:C_0\cap\ker p_S\longrightarrow H_0
\]

is now a bijection: it is surjective by (5), and its kernel is \(K_0\cap\ker p_S=0\). Its inverse is a uniquely defined linear section avoiding all anchors. Mechanically compute a basis of the domain, which is the ordinary cycle space of the local graph with anchor edges forbidden. Splitting into simple cycles preserves the span; select independent gain representatives. Their union with other local banks is still made of actual original cycles, since each cycle avoids every cut material whose endpoint was ever switched.

The full local odd chart is nonempty (the all-one local material vector) and its dimension is \(d_0=\dim K_0\). List its \(2^{d_0}\) affine profiles, each uniquely distinguished by its anchor bits under (5). For every raw odd word \(y\) in this list, use an ordinary matching algorithm with its \(S\)-bits forced/forbidden to test whether some L/R perfect matching has that same anchor profile. Thus there are only \(2^{d_0}\) polynomial graph tests, even if the anchor set contains more than \(d_0\) labels. For every attained anchor profile the unique corrected local raw odd word is exactly \(y\), because the correction preserves all anchor bits and the raw odd chart has no second word with those bits.

If **all attained local profiles have exact \(y\)**, then the mechanically constructed section maps every local L/R matching to an actual local exact word. A supplied target is not necessary for this verification. If a profile fails, this particular full-domain certificate fails; no universal failure of exact solvability follows. If (4) fails on some leaf, this particular anchor-preserving section is unavailable.

### 3.3 Global assembly

Every original global L/R-odd word restores to local L/R-odd words by the equal-cut-bits argument. The local U syndrome images are independent because U rows are partitioned among the pieces. The original entire gain image \(H\) is therefore contained in their direct sum. Conversely every leaf gain section uses cycles avoiding all cut IDs, so each such local cycle is an actual even mask of the original graph and its gain is supported inside that piece's U rows. Hence the global gain image is exactly the direct sum of the local gain images, and the assembled independent gain bank is complete.

For every original L/R matching, apply the local sections to the restored local matches. Their cut material bits are unchanged, so the corrected local words glue all the way back through the recorded swaps, preserving the literal row counts at every restored/right endpoint. U rows remained untouched. When the local certificate in Section 3.2 passes all pieces, **every original L/R perfect matching retracts to an exact physical onehot word**. The nonlinear unconditional count-three feature vector is identically zero on the whole matching domain.

This is a deterministic polynomial acquisition and verification on a decomposition with \(d_0=O(\log N)\) in every leaf; \(d_0=O(\log^2 N)\) gives quasipolynomial verification. Runtime also includes the elementary recursive cut search and exact Gaussian operations. It is conditional on the U-clean decomposition, the local anchor equality, and the measured leaf dimensions and exact-profile tests, not a general structural theorem that those conditions hold.


### 3.4 Exact tree min-sum when some attained profiles have overloads

The same decomposition and anchor equality tests give a broader exact decision backend even if not every local profile retracts to an exact word. Retain every locally attained anchor profile and its unique raw odd word \(y\). Give the profile the nonnegative integer cost \(a(y)\), the number of count-three local L rows. A raw odd word has equal numbers of count-three L and R rows. If its L overload cost is zero, its weight is the local number of L rows, and since its entire U shore is odd with the same row count, the word is locally exact.

The recorded cut pairs form a tree on the final pieces (or a forest if the initial matching graph is disconnected and its components are already U-clean). To see this for a connected initial graph, start with one node, and each recursive split replaces one node by two adjacent nodes, distributing earlier incident cut endpoints to the children by their material IDs. Thus no cycle is introduced. Every recorded cut pair has one endpoint material in each of two different eventual leaves. Material IDs that are reused in subsequent splits still have a single bit at their final leaf and all their incident constraints refer to that same bit.

For each tree edge require equality of the two recorded connector material bits, as read from the profiles at its two endpoint leaves. On the explicit finite profile tables, an ordinary rooted tree dynamic program minimizes the sum of the local overload costs subject to these equalities: for each local profile, minimize each child table separately over the compatible connector bit, add those minima, and retain a minimizing backpointer. The work is polynomial in the total listed table sizes and the number of tree edges (quadratic per adjacent table pair suffices).

Every global LR perfect matching projects to compatible attained profiles. Conversely, given compatible attained local profiles, choose a local perfect matching witnessing each profile's attainment; their connector bits agree because the anchors include every cut material. Restoring the cuts in reverse order gives a global LR perfect matching. Its unconditional gain recourse is exactly the glued table words, since the local odd output is unique on its anchors. The glued table word is globally physically odd, and its L overload count is the sum of the local costs (L row material incidence was never changed). Therefore the tree DP computes **exactly** the minimum L overload count among the original global perfect matching domain's unconditional retraction outputs.

Every original physically exact word restores to local exact words and is fixed by the recourse, so it contributes total cost zero. Conversely any compatible cost-zero profile tuple gives an actual exact original word. Thus under the verified decomposition and anchor-projection conditions, and with small measured leaf kernel dimensions, the minimum gives exact YES iff it is zero, exact NO otherwise (not a fixed-gap NO claim). For any minimizer with cost \(a\), the global raw odd word has weight \(W+2a\); deleting two selected IDs from each overloaded L row yields a legal weight-\(W\) word of actual defect at most \(4a\). This is the previous exact physical trim. Such a positive-cost minimizer also supplies a verified near word.

This is standard finite tree min-sum on mechanically acquired local tables, not a new general tree algorithm. It solves a larger measured subclass than the all-profiles-exact certificate. If any anchor projection equality fails, this particular backend returns UNKNOWN. Exact leaf-table enumeration still has its stated \(2^{d_0}\) parameter; no universal logarithmic leaf dimension or availability of the decomposition is asserted.

## 4. Strict growing connected actual full-domain carrier

This example defeats the **unmodified additive syndrome exact-filter degree** while the actual nonlinear recourse filter is the constant one. It does not use a supplied restricted PM face.

Use one cube, the graph \(K_{4,4}\) minus one factor with left row index \(l\in\{0,1,2,3\}\), edge index \(e=3l+c\) for \(c=0,1,2\), and right row index \(r=l+c+1\bmod4\). Its four actual U rows are

\[
(0,3,6),\quad(1,4,9),\quad(2,7,10),\quad(5,8,11).
\]

The complete literal local control has proper cubic rows, nine L/R perfect matchings and exactly three physical targets with hexadecimal masks

\[
891,\quad462,\quad30c.
\]

Their disjoint union is every one of the twelve material IDs. In particular, the two actual connector IDs \(e_0,e_1\) belong to distinct exact targets and share the left row \(l=0\). The local raw binary kernel has dimension 2 with basis masks \(76e,b9d\); projection to the two connector bits is bijective (these basis vectors project to \(01,10\), respectively, in the ordinary bit-index order). All local odd words are the all-one vector plus this kernel, hence exactly one raw odd word per two-bit connector profile. Every matching's profile is one of \(10,01,00\) since these two edges compete at \(l=0\); precisely the three displayed actual exact targets occupy those profiles. The fourth profile \(11\) cannot occur for a matching.

The local LR ordinary cycle rank is 5 and the U gain rank is 3. Its subspace avoiding the two connectors has an explicit independent cycle basis \(f0,770,a28\), with independent U gains \(f,5,3\); the fixed replay checks these literal masks. This is the unique gain inverse preserving both connector bits by Section 3.2. Thus every local L/R matching retracts to a genuine actual exact target.

Make a chain of \(m\) copies of this cube. For each adjacent pair of strips, swap the right endpoints of their two material edges with connector index \(j=0\) at even-numbered interfaces and \(j=1\) at odd-numbered interfaces, counting from interface zero. These two connector edges carry the same old factor color on each interface. An internal strip uses one connector for each of its two neighboring interfaces. Both connectors are protected, including the unused one at an endpoint strip.

Every actual material retains its left and U row IDs. Each right degree remains three; the swaps produce distinct cross-strip edges and preserve the old factor property. The two connectors inside a strip have different U rows, so their moved right endpoints cannot produce repeated endpoints within a U triple; the remaining U materials have local right endpoints. The untouched cube minus these two edges is connected (its left vertex 0 retains its third edge, and the other seven vertices are connected). Thus the resulting inventory is proper cubic and connected, with \(N=12m\).

The two crossing material edges at every chain prefix form a U-clean two-edge cut, so an arbitrary global L/R perfect matching restores to local cube matchings with equal selected bits on swapped connectors. This also holds for arbitrary L/R-odd words by parity; local U images therefore directly sum to the global gain image. The local cycle corrections avoid both possible connectors and hence remain valid ordinary cycles in the actual glued graph. Apply the unique local gain inverses. Each restored local matching becomes its unique exact target with the same two connector bits, and these are still globally compatible. The result is an actual exact physical word.

Hence **every global L/R perfect matching**, without restriction to an externally selected target-mode face, maps to an exact physical target under the blockwise unconditional gain retraction. The gain rank is \(3m\), and the displayed local bank has overlap 3 independent of \(m\). The target feature \(\gamma_L\) is zero identically, so the constant filter \(P=1\), degree zero, is an exact nonlinear feature isolator on this whole matching domain. The actual mechanical split and anchor completion in Section 3 recovers the cube pieces and the same two-bit anchor charts on the fixed controls without being told the partition.

### 4.1 Original additive syndrome filter needs growing degree

Each local cube has two L/R matching masks \(30c,48c\) with both connectors unselected. The first is an exact target, the second has actual nonzero U syndrome \(a\) in hexadecimal. Choose either mask independently in each strip. All \(2^m\) such combinations are genuine global L/R perfect matchings because all swapped connector bits are zero. Their original U syndromes have disjoint local supports, and are precisely

\[
s(z)=\sum_{i=1}^m z_i\,d^{(i)},\qquad z\in\{0,1\}^m,
\]

with the nonzero fixed local gain \(d^{(i)}=a\) supported entirely in strip \(i\). Only \(z=0\) is an original exact physical target.

Suppose a polynomial on the unmodified original syndrome coordinates, over any field, is normalized to value 1 at zero and vanishes on every nonzero syndrome present on the original matching domain. Restrict it to the above flip cube. Each original syndrome coordinate is either zero or one of the individual bits \(z_i\), as the supports are disjoint. Multilinear reduction on binary inputs does not increase polynomial degree. The restricted polynomial is exactly the Boolean delta at zero, whose unique multilinear representation over every field is \(\prod_i(1-z_i)\), of degree \(m\). Indeed evaluation at all binary inputs is an invertible triangular interpolation matrix with diagonal entries one, and the highest squarefree coefficient is \((-1)^m\ne0\) even in characteristic two. Thus the original additive syndrome exact-filter degree is at least \(m\), whereas the acquired nonlinear recourse degree on the same entire matching domain is zero.

This result is not a high-girth carrier: the local short cube cycles persist. No lower bound on all algorithms, no universal section preserving all matchings, and no inference about the lifted degree are made.

## 5. Fixed independent finite control and scope of the evidence

The companion deterministic JavaScript replay uses the explicit analytic cube partitions and one earlier connected hard-pair control, not raw stock. All signed feature evaluations and linear algebra are exact modulo the fixed odd prime 101. The tested acquisition uses only explicit point evaluations, and its acquired spans are compared with **independently enumerated** actual matching feature supports in the replay. The fixed evaluation points are a reproducibility device, not a replacement for the theorem's randomized sampling guarantee.

1. On all **56** proper U partitions of the 12 cube edges, verify unmodified additive syndrome features, activation-gated augmented features, and unconditional overload features. For each, acquire the full degree-2 polynomial feature span by the signed determinant vector formula; verify the span restricted to each degree \(0,1,2\) against direct matching support. For unconditional features also run the fixed guarded-near case of leaving only the final L-count-three flag unguarded; its total unguarded weight is 4.
2. On the earlier explicit connected \(N=24\) hard-pair control, use degree 3 for the original additive syndrome and degree 2 for both nonlinear responses; same fixed one-flag guard case. These bounds are fixed before the replay, not tailored by samples. 
3. On the growing explicit cube chain above, for \(m=1,2,3,4\), independently verify all matching restorations, gain rank and overlap, actual recourse exactness, and all \(2^m\) original matching flip-cube syndromes. Verify finite-field interpolation degree exactly \(m\) on the restricted flip cube. Then independently acquire U-clean splits and local anchor profiles, using literal edge-pair connectivity, exact Gaussian projection rank, and a simple ordinary augmenting-path matching feasibility implementation for forced/forbidden anchor bits. Verify every global matching through the mechanically acquired recourse too.

The first two tests gave **57 actual banks**, **228** learned vector coefficient-span checks, **685** prefix degree checks, **158,688** evaluated vector coordinates checked against the directly signed matching monomial sum, **1,380** fixed evaluation rounds, and **253,394** individually evaluated determinant terms (with caching of repeated moment terms). Every learned span equaled the explicit true support span. The fixed-weight extraction gave **146** literal witnesses: **99** exact words and **47** paid guard words with verified legal defect at most four. A learned isolator on an exact-NO cube, of course, has no nonzero target polynomial; absent outputs were not declared YES.

The complete census of minimum exact separator degrees in the 56 cube controls, in the order (old syndrome, gated features, unconditional features), is:

| Degree triple | Number of cubes |
|---|---:|
| (2,1,0) | 2 |
| (1,2,1) | 8 |
| (2,2,1) | 28 |
| (2,1,1) | 4 |
| (1,1,1) | 10 |
| (2,2,0) | 4 |

The results include both equality and deterioration in the gated degree, not a claimed pointwise improvement. The unconditional recourse reduced the tested minimum degree in 38 of 56 cube banks; six of the cube banks have identically zero unconditional feature vector. The actual hard-pair \(N=24\) control has minimum degree 3 in the additive syndrome and 2 in both nonlinear feature sets. The complete finite tables are in the replay JSON.

For the strict full-domain carrier, the exact measured outcomes were:

| Strips \(m\) | Physical size \(N\) | Original LR PMs | Originally exact | All retracted exact | Gain rank | Bank overlap | Flip cube |
|---:|---:|---:|---:|---:|---:|---:|---:|
|1|12|9|3|9|3|3|2|
|2|24|45|5|45|6|3|4|
|3|36|216|8|216|9|3|8|
|4|48|1053|13|1053|12|3|16|

There were **1,323** complete actual matching recourse checks and **30** distinct flip-cube matching/syndrome checks. The 14 finite restricted-cube degree tests verified separator impossibility at all degrees below \(m\) and existence at \(m\). Independent mechanical split acquisition recovered exactly \(m\) leaves of size 12, the specified two-edge-cut material pairs, and three attainable two-anchor profiles per leaf, all physically exact. The separately acquired recourse again passed all 1,323 matching word checks.

As a separate fixed control for Section 3.4, the replay applied the actual U-clean cut decomposition, anchor equality test and overload tree min-sum to all 56 cube partitions, the three hard-pair chains, and the four strict cube-chain sizes. It verified the tree minimum against literal enumeration of 1,872 original LR matching recourses across the 61 successful decomposition banks. All 32 YES cubes had exact minimum zero; all 24 exact-NO cubes had minimum one with verified legal defect four (not fixed-gap NO). The hard-pair N24 case also had minimum zero. Honest failures: hard-pair N48 and N72 split into four and six leaves respectively, but fail the initial protected connector projection equality, so the anchor-based backend returns UNKNOWN there. All four strict cube chains pass with minimum zero. No unmeasured conclusion about their alternative decompositions is asserted.

The fixed controls demonstrate the new exact nonlinear coefficient-span acquisition and strict full-domain retraction mechanism. They do not establish a low-degree separator, a favorable leaf decomposition, or small anchor-chart dimension on arbitrary actual input. Combined with the companion deterministic logarithmic-overlap cycle acquisition, the exact feature-span learner removes the need to *supply* a logarithmic-degree nonlinear feature isolator when one exists, but not the central unresolved question of proving its universal existence or another sufficiently powerful target-directed structure.

**Credit:** earlier B4/C3 additive syndrome feature coefficient-span and Pfaffian fingerprint machinery; C3 overlapping cycle recourse and its unconditional affine retraction; the primary Long–Pettie–Saranurak/Knauer ordinary sparse cycle basis theorem in the separate acquisition note. Here the new part is the nonlinear actual feature-span detector and guarded variant, together with mechanically anchor-preserving U-clean leaf retraction and its strict growing full-domain carrier.
