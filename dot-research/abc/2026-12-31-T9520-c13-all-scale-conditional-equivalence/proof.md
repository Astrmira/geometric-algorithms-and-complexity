# From a hypothetical finite polynomial window to all mass scales, all prefixes, and one rational sequence

This is a further **conditional quantifier equivalence** for ordinary free-position/free-radius 3D balls. It does not construct a first finite window-hard stock. Main docs/advances/samples.md already records A0603's equivalence among constant-many stocks, one stock at each large size for a polynomial threshold window, and a bounded rational sequence preserving that *window*. It explicitly leaves the fixed compact law and all-threshold quantifiers to be rechecked. Main notes 66/93 give related concrete all-threshold constructions in five/four dimensions. Here the hypotheses are only a hypothetical ordinary 3D finite polynomial window, and the conclusion reaches the stronger fixed-law and all-threshold sequence versions.

## 1. Statement

Fix constants \(0<a<b<1\). For an N-label stock let \(\tau_k\) denote its ordinary open-ball strong k-net cost, \(R=N/k\). Assume the following **all-sufficiently-large-size** property:

(A) There is \(\gamma>0\) such that for every sufficiently large integer n there exists one n-point ordinary 3D stock satisfying simultaneously
\[
 \tau_k\ge\gamma(n/k)\ln(n/k)
 \qquad(\lceil n^a\rceil\le k\le\lfloor n^b\rfloor).
 \tag{1}
\]
No bit bound, common radius, common point or common support constraint is imposed.

Then all of the following hold:

(B) One compact atomless probability μ in ordinary R³ satisfies \(H(\mu,R)\ge c R(1+\ln R)\) for every real \(R\ge1\), with one fixed \(c>0\).

(C) That law can be chosen so that its iid sequence almost surely has, for every sufficiently large prefix N and simultaneously every integer \(1\le k\le N\),
\[
 \tau_k(P_N)\ge c\min\{N,(N/k)(1+\ln(N/k))\}.
 \tag{2}
\]

(D) There is a single bounded sequence of distinct rational 3D points whose every sufficiently large prefix satisfies (2), with no restriction on the bit lengths under the original assumption. If the stocks in (A) may additionally always be chosen with \(O(\ln n)\) coordinate bits, then the rational sequence in (D) can be chosen with the i-th point's coordinate bit length \(O(\ln(i+2))\); the real witnesses used at every prefix likewise have \(O(\ln N)\) rational center/squared-radius bits.

In particular (A) implies a single stock at **every sufficiently large N** simultaneously attaining the correct order for all integer thresholds, rather than just its given polynomial window. Conversely either (B), (C), or (D) implies (A) for every fixed polynomial interval as above. Combined with the already proved main finite equivalences, this connects the constant-many-stock free C3 question, the finite same-stock C1 polynomial window, the existence of a fixed compact law with uniform full-log measure lower, and all-threshold iid / rational sequence existence. This is a conditional equivalence of existence assertions, not a proof that any of them hold in free spatial 3D.

The all-large-size hypothesis in (A) matters: an infinitely sparse sequence of successful sizes would not necessarily supply the geometrically spaced sizes used below. Likewise the additional short-bit statement assumes short bits **for the simultaneous window stocks**, not merely a single critical threshold C2 construction.

## 2. Interleaving independent trees to cover every logarithmic inverse mass

Write \(c_0=1-b,\ d_0=1-a\), so \(0<c_0<d_0<1\). Local window (1) uses all integer thresholds in a range whose log inverse-mass endpoints are \(c_0\ln n+o(1)\) and \(d_0\ln n+o(1)\), since rounding their large endpoints costs o(1) in logs.

Choose a fixed number \(\lambda>1\) sufficiently close to 1 that \(\lambda c_0<d_0\). Choose a fixed positive integer T so large that, writing \(\theta=1/(\lambda^T-1)\),
\[
 \lambda(c_0+\theta)<d_0+\theta .
 \tag{3}
\]
Take T separated compact root cubes of small equal half side in a fixed bounded region, with root probability 1/T. At global stage \(j=0,1,2,\ldots\) act on tree with index \(j\bmod T\). Use a finite stock from (A) of size
\[
 n_j=\lfloor e^{M_j}\rfloor,\qquad M_j=M_0\lambda^j ,
\]
with M₀ sufficiently large to start above the all-large threshold. Set \(\ell_j=\ln n_j=M_j+o(1)\). In the active tree let P_j be the number of its current parent cubes, all of equal mass \(1/(T P_j)\). Its pre-branch log count is
\[
 S_j=\ln P_j=\sum_{m\ge1,\ j-mT\ge0}\ell_{j-mT},\qquad
 S_j/M_j\longrightarrow\theta .
 \tag{4}
\]
This follows from the geometric series and the vanishing rounding errors divided by M_j.

For each local stock choose a real genuine witnessing ball for each nonempty ball trace (there are only finitely many). Strictify its signs outside as well by shrinking its radius slightly while preserving every originally included site. If necessary approximate the finite sites and all chosen ball centers and squared radii by rationals with the simultaneous strict signs retained; keep sites distinct. A hitting lower for those old finite traces is preserved under this approximation. In particular we may choose the stock rational, mark one site as label zero, and translate its entire normalized table so that label zero lies at the origin.

By a sufficiently small rational homothety and a rational translation, place an identical whole copy of the finite stock and its entire finite family of true witness balls strictly inside every active parent cube, with site zero at the parent center. Choose equally sized sufficiently small closed rational child cubes around its n_j sites. They are disjoint, strictly inside the parent, and each finite witness retains its constant strict sign throughout every original child cube. All old ancestor signs are retained. Each new true witness ball is physically confined inside its own parent cube and thus misses every other active parent and other tree. Shrinking the new cubes further ensures radii tend to zero in every tree. The child with label zero remains exactly concentric with the parent. The local labels have equal conditional mass \(1/n_j\).

The nested address construction defines one compact atomless law μ: choose a root uniformly and each successive active-tree child digit uniformly. Gaps imply unique addresses, and continuous nested placement as the cubes shrink gives the compact image and the equal cell masses. All descendants of each local child are included or excluded from each selected actual witness exactly as that original finite site.

At stage j, if local threshold k is from its specified window, put
\[
 L_j(k)=TP_j n_j/k .
\]
Every selected original witness of at least k sites has final μ-mass at least \(1/L_j(k)\). A support-point net hitting these designated true balls must project within each parent to a local k-net for the original finite stock. Thus for these global ratios,
\[
 H(\mu,L_j(k))\ge P_j\tau_k
 \ge(\gamma/T)L_j(k)\ln(n_j/k).
 \tag{5}
\]
The possible log ratios span a discrete window with endpoints
\[
 A_j=(c_0+\theta+o(1))M_j,\qquad
 B_j=(d_0+\theta+o(1))M_j
\]
by (4) (the extra constant ln T has no leading effect). Endpoints here mean the **actual** smallest and largest log \(L_j(k)\) at the rounded integer k limits. Consecutive real bounding intervals [A_j,B_j] eventually overlap with positive proportional slack by (3) and both endpoints tend to infinity; their union covers every sufficiently large real logarithmic mass scale. Adjacent realized local ratios have multiplicative ratio \(1+1/k+o(1/k)\), uniformly tending to one since the local smallest k grows as a positive power of n_j.

Hence for any sufficiently large real global R, use a stage whose bounding interval contains \(\ln(R/2)\). Choose an actual local integer k so that \(L_j(k)\le R/2\) and \(L_j(k)\ge(1-o(1))R/2\); take the nearest realized ratio below the target, available since the interval endpoints themselves are realized. Along the selected stages the uniform discrete spacing bound applies. Then every designated local k-heavy witness has μ-mass at least 2/R, and (5) forces Ω(R ln R) support points, because \(\ln(n_j/k)\ge(c_0-o(1))M_j\) while \(\ln L_j(k)\le(d_0+\theta+o(1))M_j\). The latter ratio is bounded below by a strictly positive absolute-for-this-construction constant. For bounded R use one ordinary ball containing the whole support, decreasing the final positive constant to cover that range. This establishes (B).

We emphasize the use of multiple trees in (3): one tree alone would have unavoidable gaps between its parent's branching log count and its next local inverse-mass window. The finite number of separately isolated trees bridges these gaps without losing a positive mass fraction. No new 3D simultaneous finite lower table is constructed by this argument.

## 3. Independent actual labels: every prefix and every threshold

The selected witness family per local stock has at most \(C n_j^5\) nonempty actual traces by bounded-dimensional strict power arrangement (any larger fixed polynomial would suffice). At stage j there are P_j parents in its active tree, each with its own true copy of those witnesses. At a prefix size N and integer threshold k, let R=N/k. If R is above the fixed lower cutoff, choose the deterministic stage j and its local threshold as just in Section 2 for R/2. All its relevant designated witnesses have μ-mass at least 2/R, so on an iid N-prefix their expected label counts are at least 2k. A binomial lower Chernoff bound makes the failure that any particular witness has fewer than k actual labels at most \(\exp(-c_1 k)\).

Whenever a stage can be selected for R≤N, its actual minimum global log ratio \(A_j\) is at most ln N; for all sufficiently large j this implies \(M_j=O(\ln N)\), hence \(\ln n_j,\ln P_j=O(\ln N)\) by (4). The finitely many early stages are harmless. Thus the number of witnesses in any one selected family is bounded by \(C N^{C_1}\) with a fixed exponent independent of N,k. Union-bound over these actual copies and over all k≥\(K\ln N\) (at most N integers). Taking the fixed K sufficiently large gives total failure at most \(C N^{C_1+1-c_1 K}\), summable over N. No independence between different prefixes or thresholds is assumed in this union and Borel–Cantelli argument.

Consequently almost surely eventually every requested k≥K ln N with R above the cutoff has **all** its selected physical witnesses k-heavy. Any actual-label net can be projected inside each relevant parent to a local net, just as (5), now counting the hit labels after observing their precise slots. A slot need not receive a label at all: the heavy-witness event already assures the required original witness is hit by a selected actual label in some correct slot, which is all the projection uses. We get \(\tau_k(P_N)\ge c R(1+\ln R)\) in this regime. For bounded R the whole-support ball gives the bounded target. For the remaining small k, monotonicity in the threshold gives
\[
 \tau_k(P_N)\ge\tau_{\lceil K\ln N\rceil}(P_N)=\Omega(N)
 \quad(k<\lceil K\ln N\rceil)
\]
for large N, since the right side is \(\Omega((N/\ln N)\ln(N/\ln N))\). This implies the stated lower capped by N. The same probability-one event controls every sufficiently long prefix and every integer threshold. The argument uses only actual balls and original sampled labels; no projection of an iid point onto a virtual proxy is counted as an allowed net point.

## 4. A bounded distinct rational sequence with all prefix thresholds

Keep the nested rational layout just constructed. Its uniform address law is unchanged by permuting the mapping of child digit labels to physical local slots. In each tree, enumerate addresses using the mixed-radix expansion of nonnegative integers, whose successive radices are its branch sizes \(n_j\) (over its own active stages). Read the digits starting with the least significant, and pad by infinitely many zero digits. Overall sequence index \(i=s+Tq\), \(0\le s<T\), uses tree s and integer q. At every parent fix digit zero to the zero child at the same rational center, and choose a uniformly random permutation of the other \(n_j-1\) digits into its remaining physical child labels. These permutations can be chosen independently over the countable collection of parents. They do not change the compact support or uniform measure from Section 2.

After the last nonzero digit of q, all raw digits zero map to concentric zero children. Thus the eventual address point is exactly the rational center reached at that stage. Different nonnegative q have distinct mixed-radix sequences padded by zero, so the first differing digit goes to different separated children of the same parent; their final points are distinct. Different roots are separated also. All points are bounded by the root region.

For a prefix of N of this deterministic-index sequence (at this point the permutations are random), tree s has \(N_s=\lfloor N/T\rfloor\) or its ceiling labels, with q=0,...,N_s−1. Any pre-stage parent corresponds to a unique residue modulo \(P_j\) of these q integers, because its previously read mixed-radix prefix is a bijection unaffected by the digit permutations. Its number \(m\) of present labels is therefore floor or ceiling of \(N_s/P_j\). For this residue class the remaining quotient runs through consecutive integers from 0 to m−1. Its next digit is obtained by complete cycles of \(n_j\) followed by a residual prefix of length \(b=m\bmod n_j\).

Fix a designated local witness of w≥k_local slots in this parent. The complete cycles contribute precisely \(\lfloor m/n_j\rfloor w\) labels. If b=0 there is no other contribution. Otherwise the residual prefix includes digit zero and \(b-1\) uniformly chosen distinct nonzero physical labels, by that parent's random permutation. Let \(I_0\in\{0,1\}\) indicate whether the zero slot belongs to the witness. The remaining contribution is \(I_0\) plus a hypergeometric random count from a population of \(n_j-1\) labels with \(w-I_0\) successful ones. Its mean differs from \(b w/n_j\) by
\[
 \frac{n_j-b}{n_j-1}(I_0-w/n_j),
\]
of absolute value at most one. Thus the total mean count of this actual witness, conditional on the earlier parent-address choices, is at least
\[
 m w/n_j-1\ \ge\ Nw/(TP_j n_j)-3
 \ \ge\ N/L_j(k_{\rm local})-3 .
\]
Previous permutations only change the parent residue, whose occupancy already has this deterministic discrepancy bound. Subsequent permutations affect no membership in the actual witness because child signs are inherited.

For a requested threshold k≥K ln N choose the deterministic stage and local threshold for R/2 as before. The mean count just displayed is ≥2k−3. The random part is hypergeometric plus a deterministic term. If the deterministic term already ensures k there is no failure; otherwise the lower Chernoff bound gives \(\Pr(\text{count}<k)\le e^{-c_2k}\) for large k. Indeed the deviation below total mean is at least a fixed fraction of that mean, and the hypergeometric part has mean no greater than total mean; if its required cutoff is negative the event is impossible. These bounds hold uniformly conditional on the earlier permutations and so also unconditionally. No independence between different witness failures is needed. Use exactly the polynomial witness universe and union over N,k of Section 3, increasing K if necessary. Borel–Cantelli on this product of finite permutation choices gives eventual simultaneous success for every large prefix and threshold, with the small thresholds again handled by monotonicity. Select one fixed permutation outcome in this probability-one event. Its sequence is a deterministic bounded rational sequence satisfying (2). This proof is stronger than hoping that uniform address counts alone would make every local witness evenly distributed: the hypergeometric random permutation handles the nonuniform local trace order.

For the optional short-bit statement assume every sufficiently large simultaneous-window stock in (A) has rational coordinates of bit length \(O(\ln n_j)\) with one uniform constant. The real strict witness rational completion of main 11-random-blocks or 81 Section 2 then gives the same O(\ln n_j) bit bound on all chosen witness centers and squared radii, uniformly over traces. Their pairwise separations and strict power margins are bounded below by inverse polynomials in n_j, and their whole geometry lies in a polynomial box. One may therefore choose the local similarity and child half-side scaling as dyadic powers with exponents \(O(\ln n_j)\) after translating site zero to the origin: choose common sufficiently small factors to fit the full bank and witnesses inside the parent and preserve every finite strict sign. This does not change the address or hypergeometric argument.

For an index i=s+Tq with q>0, let j be its last active tree stage with a nonzero digit. Then \(q\ge P_j\), because the mixed-radix quotient after the earlier prefix was nonzero. By (4), for all except a fixed finite number of first tree visits, \(\ln P_j\ge(\theta/2)M_j\). Thus \(M_j=O(\ln(q+1))\); the finitely many initial M_j are constants. Earlier M values of this tree form a geometric sequence, so their total through j is \(O(M_j)\). The accumulated dyadic scaling exponents and the local rational denominators per coordinate add at most \(O(\sum \ell_j)=O(\ln(i+2))\) bits along the path. More explicitly the denominator of a sum of the translated scaled local coordinates can be bounded by a product of their local denominators times the maximal common power of two; the log of this product is bounded by that sum, and bounded ambient coordinates bound the numerator by a constant times the denominator. Eventual zero digits cause no further displacement or denominator cost. The q=0 root-center case is constant. This proves the individual coordinate bit bound. The actual witnesses used at a relevant prefix in Sections 3–4 have \(M_j=O(\ln N)\) by the witness-universe estimate, with the same bound on their preceding tree scales and rational transformations, so their center and squared-radius bit lengths are also O(ln N). No efficient algorithm for finding the successful local stocks or permutations is asserted.

## 5. Converses

(D) or (C) immediately supplies the required finite stocks at every sufficiently large N, even for the whole threshold set. Fixing any one successful iid path in (C) gives distinct actual sites almost surely by atomlessness. A finite rational approximation preserving all finite strict traces if needed works as above. Thus (A) holds for any fixed polynomial window.

For (B) alone, draw a sufficiently large N iid sample from its compact law. For a fixed polynomial window \(N^a\le k\le N^b\), put R=N/k. Every μ-ball of mass at least 2/R has expected count at least 2k; the usual relative VC lower approximation, at smallest tested mass \(N^{a-1}\), yields with probability tending to one that **all** such mass-heavy balls have at least \(N\mu(B)/2\) actual sample labels. This is the standard relative VC bound from the double-sampling proof in 81/98: \(N\cdot N^{a-1}=N^a\) dominates its logarithmic sample-trace count factor, so it applies uniformly to every mass above that threshold. Thus for each k in the window a sample k-net is also a support-point net for all original μ-balls of mass at least 2/R. Its size is at least \(H(\mu,R/2)=\Omega(R\ln R)\). Since R≥\(N^{1-b}\to\infty\), this gives (1) simultaneously throughout that window on some actual N-sample. Atomlessness guarantees distinct sites. Even if (B) were originally given without atomlessness, preserving finitely many actual open-ball traces of a multiset by tiny distinct perturbations transfers this lower to a distinct finite stock.

These converses and Sections 2–4 give the asserted conditional equivalences. In conjunction with main A0603's already established constant-many-stock C3 equivalence, constant-many versus one finite stock, one all-large-scale fixed compact mass law, iid all-prefix/all-threshold hardness, and one bounded rational point sequence all stand or fall together under the free-position/free-radius ordinary 3D formulation. None of this bypasses the original need to prove or disprove (A).
