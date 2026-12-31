# Interval-star selection: a nonmetric full-facet obstruction to independently projectivized all-pair banks

This is distinct from the earlier metric mass-doubling argument. It permits independently shifted poles at each macro, including the genuine complete single-distance-band endpoint inventories of the companion narrow-band construction. The key resource is not distance, but the order of possible higher endpoints of nonadjacent local pairs.

## 1. Abstract interval-star lemma

There are m macros in one fixed linear order, macro i carrying k_i distinct local labels with their own local orders. For a chosen local label h at i let its assigned set of possible partner macros be a union of at most r discrete intervals in the global macro order. For each fixed i, the overlap multiplicity of all these component intervals, counted over all h and components, is at most κ. An interval can contain i itself. Empty intervals are omitted. Assume every specified two-plus-two hyperedge has, at each endpoint macro i, either a pair consecutive in the local order, or a pair whose higher label h has the opposite macro j in an assigned interval. Variants may use any bounded-color local graph in place of consecutive pairs, provided the remaining pairs obey the same rule. Other local constraints can be removed separately as below. The assignments need not be symmetric between i and j, and the interval endpoints are completely arbitrary and may depend independently on i.

For \(m\ge2\) write \(B=1+\lceil\log_2m\rceil\). There exists a choice of a macro subset I and local label sets S_i at its macros such that every nonconsecutive pair with both labels in S_i has its higher label h **safe**, in fact all selected labels are safe unless a single label is selected at that macro. Safe means that no assigned interval of h contains any macro j in \(I\setminus\{i\}\). The expected total weight argument below gives
\[
                    \sum_{i\in I}|S_i|
              =\Omega_{r,\kappa}\!\left(\frac{\sum_i k_i}{B^r}\right),
                                                               \tag{8}
\]
even after discarding a constant fraction to avoid any fixed bounded-color local graph. Consequently the chosen union avoids all the prescribed two-plus-two constraints. More importantly the construction retains its guarantee after subsequent hereditary local independent-set thinning at each macro.

### Good and bad intervals

Fix i. A component J has length \(w=|J|\ge1\) in the integer macro order and distance \(d(i,J)=\min_{j\in J}|j-i|\). Call J good if \(d(i,J)\ge16w\), bad otherwise. There are at most κ intervals containing i. For bad intervals entirely to its right, group their positive distances in shells \([2^s,2^{s+1})\), \(s\ge0\). Such an interval has length \(w>d/16\ge2^s/16\). Truncate it to its first \(\min(w,\lceil2^s/16\rceil)\) integer positions. These lie in the common integer range from \(i+2^s\) to \(i+2^{s+1}+\lceil2^s/16\rceil\), containing at most \(4\cdot2^s\) positions, and each truncated interval contains at least \(2^s/16\) positions. Their overlap multiplicity remains at most κ. Therefore there are at most \(64\kappa\) such intervals per shell. The same applies by reflection on the left. With at most B shells the total number of bad component intervals, and hence the number of labels h carrying any bad component, is at most
\[
                       K=129\kappa B.                        \tag{9}
\]
This needs only bounded overlap, not pairwise disjointness, and includes exact endpoint coincidences.

### One random macro layer

Choose a dyadic block length L uniformly from \(1,2,4,\dots,2^{\lceil\log_2m\rceil}\). Choose an independent uniform integer shift modulo L. Partition the entire integer line into consecutive length-L blocks with that shift, and independently retain each block with probability 1/2 (only finitely many blocks meet the macro order). For a good J choose the *particular* scale which is the smallest power of two at least 4w. Then \(4w\le L<8w\le d(i,J)/2\), and it is among the B permitted scales. For that scale J stays in one block with probability \(1-(w-1)/L\ge3/4\) under the uniform shift. That block is different from the block containing i since their distance is at least 2L. Their independent retain/delete bits therefore select i and exclude the entire J with probability at least 1/4. Unconditionally a single layer gives the joint event
\[
                 \Pr(i\text{ retained},\,J\text{ excluded})
                                      \ge p_0:=3/(16B).        \tag{10}
\]
There is no independence assumption between different macros or overlapping good intervals.

### Multiple components and local choices

Use r independent random macro layers as above, and take their intersection I. For one label h with all component intervals good, of which there are l≤r, assign its components injectively to l of these layers just for the probability argument. In those layers require the joint event (10); in the remaining layers only require i retained. The layers really are mutually independent. The probability that all these events hold is at least
\[
                       p_0^l 2^{-(r-l)} \ge p_0^r.
\]
On this event i belongs to I and h is safe for I, since each component was excluded from at least one layer. In particular this also treats labels with no intervals. For each i∈I select safe labels and then suppress a consecutive pair by a local proper coloring of its path, retaining a largest class. A cycle order works with three colors. If there are no safe labels, select a single label. Any chosen single label participates in no pair at its macro, so does not compromise the cross constraints. More generally after the bounded-color choice suppose each retained subset can be thinned by a factor g≥1 to avoid other local constraints. The expected contribution from a macro with \(k_i\ge2K\) is at least \(k_i p_0^r/(2c g)\), where c is the number of colors. If \(k_i<2K\), use one label when i∈I, an event of probability \(2^{-r}\), giving the same type of lower bound with a larger universal constant. For example
\[
       \mathbb E\sum_{i\in I}|S_i|
           \ge \frac{\sum_i k_i}{C_{r,\kappa,c} B^r g},
       \quad
       C_{r,\kappa,c}=\max(2c(16/3)^r,\ 258\kappa 2^r).
                                                               \tag{11}
\]
Here the expectation uses only linearity, not row independence; thus one joint choice realizes this size. At any retained macro with at least two chosen labels, *all* chosen labels remain safe and the locally forbidden consecutive edges are absent. Every two-plus-two hyperedge would at that macro require either a forbidden consecutive pair or an unsafe selected higher label. Either is impossible. This proves the abstract lemma.

The conclusion remains valid on restriction to any set of macros (intersect each interval with the induced ordering) and any subset of local labels for which the original higher-endpoint rule remains true. This hereditary feature is useful for genuine geometry.

## 2. Projective selector intervals

For each i use an arbitrary integer \(k_i\ge2\), \(A_i=16k_i^2\), \(M_i\ge k_i+2\), \(Q_{ib}=\sigma_b M_i^{12(k_i-b)}\) with independently chosen signs. For a moment suppress i. At an arbitrary real parameter T use weak lower supports of
\[
                       f_b(T)=b^2-A T/Q_b+(T/Q_b)^2 .
\]
The following exclusion uses a strictly lower outsider, so is valid even at exact support ties. If the higher endpoint h is early, \(|T/Q_h|\le1/(16A)\), all lower labels b≤h are early and their deviations from b² have absolute value <1/8. Any skipped intermediate label in a nonconsecutive candidate is below its chord (the quadratic chord residual is at most −1, and the interpolation error <1/4). If the predecessor h−1 is late, \(|T/Q_{h-1}|\ge16Ak\), then all height magnitudes at b≤h−1 are <\(2r^2\), \(r=|T/Q_{h-1}|\), while
\(f_h>\tfrac12 R^2r^2\), \(R=M^{12}\). The interpolating chord of any a≤h−2 and h at h−1 puts weight at least 1/2 on f_h, giving a value greater than \(2r^2>f_{h-1}\). Thus a nonconsecutive weak pair of higher endpoint h≥3 requires
\[
          |Q_h|/(16A)< |T| <16Ak |Q_{h-1}|.                 \tag{12}
\]
The absolute-T intervals (12) for h adjacent may overlap, but those whose h differ by at least two are disjoint, since \(R>256A^2k\) for \(M\ge k+2,k\ge2\). This last inequality follows from \((k+2)^{12}/k^5\) increasing for k≥2 and already \(524288>65536\) at k=2. Thus the overlap of the intervals in |T| is at most two.

Now independently at each macro choose any nonzero real a_i and any real d_i, using the physical projective bank \(h_b(p)=b^2+pL_b+p^2C_b\) of (1) in the companion proof with \(T=a_i p/(1-d_i p)\), separately by macro. The global macro parameters are distinct positive s_j and, at i, p=2(s_i+s_j)>0 is strictly monotone in the **single common order** of the s_j. On each side of the possible pole \(p=1/d_i>0\), |T| is strictly monotone. Thus the preimage of each absolute interval (12) is at most two intervals in the macro order, with total overlap ≤2 across all labels and their components. At the pole itself, the exact transformed height is \(a_i^2p^2/Q_b^2\), strictly convex as a function of the integer b, so only consecutive pairs can be weak lower supports. (There is no positive p with T=0 since a_i≠0.) If k_i≤2 there are no nonconsecutive pairs. We can therefore apply §1 with r=κ=2. This includes arbitrary row-dependent poles and scales and does **not** require any metric-band control; in fact the companion physical construction makes the literal union of one band all \(\binom{k_i}{2}\) possibilities.

## 3. Genuine inscribed four-dimensional interpretation and all facet patterns

We use the ordinary sites (6) in the companion proof with any fixed finite distinct \(s_i>0\) and these arbitrary independently transformed signed banks \(L_b,C_b,B_{ib}\), then one sufficiently small λ>0 and stereography. Full-dimensionality is assumed, and we count the actual tetrahedral facets. If a generic perturbation to obtain a simplicial hull is desired, choose the ordinary perturbations \(o(\lambda^2)\) in the normalized (X,Z) coordinates, sufficiently small also to preserve the following finite local base determinant signs. The scope is this precise fixed-data architecture, not unrestricted 4D polytopes.

Every support of the inscribed hull pulls back, up to a positive factor at each ordinary site, to an affine score in the homogeneous coordinates \((1,X,Z_1,Z_2,X^2+\lambda^4\|\mathbf Z\|^2)\). Normalize the five real coefficients to length one and orient the score nonnegative at the stock. Along any sequence λ→0 of purported violating tetrahedra, fix its literal contact pattern by a subsequence. Limit scores on the macro curve are a nonzero polynomial in the independent basis \(1,s,s^2,s^3,s^4\), with a zero at every contacted macro. At a repeated macro the difference of two contact rows divided by λ times their label difference implies a zero derivative with respect to x, equivalently derivative with respect to s because s>0. These conclusions also hold under the specified negligible perturbations. The polynomial is nonnegative at all original macro sites.

*Four distinct macros and two-plus-one-plus-one.* Four distinct zeros force degree four and four simple roots, so the sign alternates on the interior root gaps. At least one of these gaps is strictly negative, hence a pair of its endpoint macros are consecutive in the full linear order. In a two-plus-one-plus-one pattern we have a double root at the repeated macro and two simple roots at the remaining macros. If the leading coefficient is positive then the open interval between the two simple roots is negative except possibly the one intervening double root. It contains no other macro. If the leading coefficient is negative then both exterior intervals outside the simple roots are negative except possibly the double root. In the full cyclic order (joining first and last macro), the two singleton macros then have cyclic distance at most two. In either case selecting one of five proper colors of the square of the full cyclic order excludes such an entire tetrahedron. For fewer than five macros the complete-coloring convention is fine. Choose a heaviest color so at least 1/5 of original labels survive.

*Two-plus-two.* If at least three macros are present in the original stock, the limit polynomial is a nonzero scalar multiple of the quartic (2), with scalar positive by its value at any distinct third macro. In particular the coefficient of the squared-norm lift is positive and can be normalized to one. The limiting p,q are exactly (2). Subtracting interpolation through the two repeated contact labels and dividing by λ² gives the weak support of \(b^2-pB_1-qB_2=h_b(p)\), as in the companion physical proof. Thus (12) and §2 supply the required higher-endpoint interval assignment for all nonconsecutive pairs of any actual two-plus-two facet, not merely the designated reciprocal facets. If the original stock has fewer than three macros, our heaviest macro color retains just one macro, so no cross pattern needs to be considered in the independent set.

*Three-plus-one.* A limit support at repeated macro u and another macro v≠u has some nonzero coefficient on Z_1 or Z_2. Otherwise the macro polynomial is \(a s^4+b s^2+c\), with double root u>0, forcing it to be a scalar multiple of \((s^2-u^2)^2\). It could not vanish at distinct positive v unless the whole polynomial were zero. Local interpolation and division by λ² now give a proper weak exposing support containing the three repeated labels in the four-dimensional ordinary local stock \((b,b^2,B_{ib,1},B_{ib,2})\). Restrict to one sign class of Q in this macro. Because a_i≠0, the triangular transformation (1),(4) on these four features is invertible to \((b,b^2,1/Q_b,1/Q_b^2)\). Within a common sign class these are samples, up to invertible scaling, of \((b,b^2,e^{\nu b},e^{2\nu b})\), \(\nu=12\ln M>0\). Every ascending five-row affine determinant has the same nonzero sign: a nontrivial combination of \(1,x,x^2,e^{\nu x},e^{2\nu x}\) cannot have five distinct zeros because three derivatives and Rolle would force a nonzero sum of two distinct exponentials to have two distinct zeros. If the exponential coefficients vanish, the polynomial degree≤2 is immediate. Sign constancy follows by continuity on strictly ordered five-tuples. The same holds for every subsequence.

Thus for a sign-class stock of at least five labels the local order type is cyclic-four. Every proper exposed triple lies in a true tetrahedral facet. Those tetrahedral facets consist of two cyclically consecutive pairs: insert any outsider into the four labels in their order; the common ascending determinant sign alternates with insertion gap, so a supporting side forces empty alternating gaps, precisely the required two adjacencies (including first-last in cyclic order). Every exposed triple therefore contains a cyclic consecutive pair. The exposing support above is proper because its coefficient vector on B_1,B_2 is not both zero and the cyclic-four stock affinely spans dimension four. If there are at most four labels, simply select at most one from this local class. The same cyclic argument applies to any further retained sign-class subsequence of at least five labels, not just the full sign class. We will use a three-coloring of its cyclic adjacency graph.

*Pure local tetrahedra.* We next give a uniform graph cover for pure facets that allows arbitrary independently chosen poles, including negative d and signs.

## 4. Pure local cyclic-three partition, even after projective compression

Fix i and a sign class. In the physical coordinates (6), the affine base projection within this macro is equivalent to \((b,B_1,B_2)\), hence to \((b,L_b,C_b)\) by (4). This latter invertible transformation needs only s_i>0. Let \(e(x)=\sigma M^{-12k} e^{\nu x}\), so that e(b)=1/Q_b. Omitting i, view the continuous functions
\[
  L(x)=-2dx^2-Aae(x),\qquad
  C(x)=d^2x^2+Aad\,e(x)+a^2e(x)^2 .
\]
The prefix Wronskians for \(1,x\) are one. The next is \(L''=-4d-Aa\nu^2 e\), having at most one real zero because a≠0 and e is nonzero and strictly monotone. The last Wronskian is \(L''C'''-L'''C''\). Expanding multilinearly in \(x^2,e,e^2\) gives
\[
 \begin{split}
 W(1,x,L,C)=&
 -Aa d^2\, W(1,x,x^2,e)\\
 &-2d a^2\, W(1,x,x^2,e^2)
             -Aa^3\, W(1,x,e,e^2).
 \end{split}
\]
The three right Wronskians are respectively \(2\nu^3 e\), \(16\nu^3 e^2\), and \(4\nu^5 e^3\). Hence the last Wronskian is e times a quadratic polynomial in e with nonzero highest coefficient; it has at most two real zeros. This is valid for either sign class and all d, including zero.

Partition the real x line at the at most three zeros of the last two Wronskians. There are at most four open intervals and three isolated boundary singletons. On each open interval every ascending four-row affine determinant of \(1,x,L,C\) is nonzero: otherwise a nonzero combination would have four distinct zeros, hence two zeros in its second derivative. Divide the second derivative by the nonvanishing L''; the ratio is an affine function of \(C''/L''\), whose derivative is \(W/(L'')^2\) with a strict constant sign on the interval. Thus it cannot have two zeros unless both second-derivative coefficients vanish, leaving an affine function with four zeros, also impossible. Determinant signs are therefore constant by continuity on ordered four-tuples. Any subsequence remains cyclic-three in this base projection.

Choose the larger sign class, and within it the largest one of these at most seven groups. This retains at least \(1/14\) of each macro's labels. If it is a boundary singleton or has fewer than five labels, retaining one later is enough. The local cyclic-four statement of §3 applies unchanged to these retained sign subsequences. For pure tetrahedra the base projection is cyclic-three. We recall its hereditary graph cover for an **arbitrary scalar height** over that base. It avoids needing a special form of the actual sphere lift height.

For a cyclic-three base order, every ordered five-label affine dependence has alternating strictly nonzero signs. Two distinct projected tetrahedral cells of a common lower scalar hull cannot have five distinct ordered labels alternating between them: their corresponding positive Radon convex combinations would meet in the projections at a point not in their common face. Indeed at least one of the five labels is outside the common face, and positive coefficients in that simplex force this. The projected lower hull is a single-valued graph over the base convex hull, so its cells meet only in their common faces, a contradiction. The same holds for the upper hull. A tetrahedron cannot project vertically because any four base labels are independent.

For either lower or upper family use a balanced dyadic split of the retained order. Tetrahedra confined to one half recurse there. For each crossing tetrahedron choose a half containing at least two of its labels (choose either in a tie), and choose any pair of its retained labels in that half. Two such pairs in the same half cannot have alternating ends: appending or prepending one outside-half label from the appropriate original crossing tetrahedron gives five alternating labels, already forbidden. Thus these chosen pair edges form an outerplanar graph in that half, with at most twice its vertex count. Across all recursion levels the lower family is covered by at most \(2n\lceil\log_2n\rceil\) graph edges on n retained local labels; the upper family similarly. Taking the union and the elementary greedy/Cauchy–Schwarz graph independence bound gives a pure-facet independent subset of size at least
\[
                        \frac{n}{1+8\lceil\log_2 n\rceil}.
                                                               \tag{13}
\]
The cover applies anew to **any retained subset of local labels** by the same argument; an original true tetrahedral facet whose labels all survive is still an exposed true tetrahedron in the restricted stock. Thus (13) is a genuinely hereditary local thinning, not an estimate on the average degrees before the interval selection.

## 5. Final all-facet bound

Apply the macro five-color filter of §3 and the two local filters of §4, retaining total size at least N/70 where \(N=\sum_i k_i\) is the size of the full actual stock. All remaining macros are in the original common s order, and the component intervals (12) can be intersected with this induced order without increasing their overlap or number of components. Their local labels may be subsequences of the original orders. Any originally consecutive pair still retained is consecutive in the retained order; a nonconsecutive original pair has its original higher h and the same interval property. Apply §1 with r=κ=2 and c=3 (local cyclic adjacency). Small local groups can instead use one label, as in the probability proof: for a group of at most four labels this changes no uniform asymptotics and trivially avoids any three-plus-one facet. Then apply the hereditary pure thinning (13) to each chosen local safe subset, after the cyclic adjacency filter. Thus \(g=1+8\lceil\log_2k_{\max}\rceil\) suffices in (11), with a bounded adjustment if necessary for tiny groups. No selected tetrahedron is possible: the macro color excludes four-distinct and two-plus-one-plus-one, the interval-star probability excludes every two-plus-two, local cyclic adjacency/singletons exclude three-plus-one, and (13) excludes pure facets. All necessary limiting support classifications hold simultaneously for sufficiently small λ for each fixed finite data stock, by the finite-pattern subsequence argument at the start of §3.

The resulting all-facet independent set has size
\[
       \boxed{\quad
       \Omega\!\left(
        \frac{N}{(1+\log m)^2(1+\log k_{\max})}
                    \right)=\Omega\!\left(\frac{N}{(1+\log N)^3}\right).
              \quad}                                           \tag{14}
\]
For a single retained macro use just the local filters and (13). The square-log loss in m is due to the at most two preimage intervals per endpoint across the pole, not to a metric assumption. The bound handles independent a_i,d_i including arbitrary pole positions and the complete per-band endpoint unions in the companion positive packet. It applies to all actual tetrahedral facets of these fixed-data physical simplicial hulls, not all possible independently changing local banks or all inscribed four-polytopes. It does not conflict with the original monograph lower examples, which are larger than this lower bound.

## 6. Control

The companion exact control checks the integer block probabilities directly on small order intervals by enumerating every scale, shift, and possible independent retain/delete bits for the two relevant blocks; the good-interval lower probability is checked as a rational number including endpoints. It also tests the bounded-overlap bad interval count, independent multiple-layer probability multiplication, discrete projective preimages (including a literal pole), and actual rational ordinary-point stocks under independently positive/negative projective parameters and coefficient signs. The literal full tetrahedral facet controls use homogeneous integer cofactors, then verify the exact classifications into macro-root adjacency, weak local selected pairs satisfying (12), repeated triples covered by the sign-class cyclic order, and the pure local cyclic-three scalar cover after explicit finite sign-group selection. The actual all-facet independent sets are checked against every enumerated literal facet. These are controls for the stated architecture; the proof of (14) is analytic and is not statistical.
