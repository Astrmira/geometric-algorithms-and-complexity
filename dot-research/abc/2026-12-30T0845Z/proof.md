
# Seven equations: an unbinned corrected-cubic first-moment terminal regime

This removes the entire linear residual-bin factor from the main chapter 11 corrected-cubic terminal model. Instead of separately binning its signed residual into \(O(E)\) classes on a pointwise error layer, enlarge the key tiles to length proportional to \(E\sqrt\gamma\). The two divided-difference alternation arguments still work, and each enlarged tile has strong nets at a logarithmic rather than linear cost by the main spherical diameter theorem. Tracking the ordered counting argument gives \(O(R(1+\alpha(R))\ln(2+E))\) on a pointwise layer, and hence the bare first-moment \(O(R(1+\alpha(R)))\) bound for this corrected-cubic model. This is not an assertion that all branches of the seven-equation covering theorem have now been closed at their mean endpoint.

## 1. Precise model

Write \(h=\sqrt\gamma\) and use the same bounded stereographic chart and notation as the main chapter 11 seven-equation corrected cubic:
\[
            Y=(y,z),\quad L=t^2+\|Y\|^2,\quad
              x=\frac{(2t,2Y,1-L)}{1+L}.
\]
Let \(A_2(t)\) be a quadratic of bounded coefficients, \(P(t)\) an affine two-vector of bounded coefficients, not identically zero, \(d\) a bounded scalar with \(|d|\ge c_0>0\), and \(G\) a \(C^3\) function on the key interval. Assume that each label satisfies
\[
\begin{split}
       \|Y_i\|&\le\epsilon h,\qquad
        |G'|\le\epsilon h^2,\qquad |G'''|\le\epsilon,\\
 |A_2(t_i)+dt_i^3+P(t_i)\cdot Y_i+G(t_i)|
                 &\le C_0 e_i h^3+\epsilon h^2\|P(t_i)\|,          \tag{1}
\end{split}
\]
where \(e_i\ge1\) have a bounded first moment. The small constant \(\epsilon\) and bound constants depend on the fixed model in the same manner as in the original corrected-cubic proof.

All original affine spherical tests use spatial normal norm at most one and have absolute margin \(\gamma=h^2\). Constant traces cost one label. For a mixed test its affine offset is bounded by one. Clear the stereographic denominator, then omit the \(\|Y\|^2\) term in the affine quadratic numerator, as in the original theorem. Its omission costs \(O(\epsilon^2 h^2)\) and preserves all signs with margin at least \(c h^2\) for an absolute \(c>0\) when \(\epsilon\) is sufficiently small. The resulting scores have the form
\[
                      S_i(t,Y)=a_i+b_it+c_it^2+v_i\cdot Y.        \tag{2}
\]
Their coefficients are uniformly bounded. Use the negative sign convention for hits in this section. Choose one witness per distinct original trace and perturb its \(v_i\) within the available margin so every two directions are independent and the zero determinants with \(P(t)\) occur only at zeros of \(P\) on the stock. This is possible for the finite family and stock as in the main argument. We continue to use the exact original labels and original tests for tile nets; the simplified scores are for the order-alternation proof only.

## 2. Enlarged tiles avoid all residual binning

First restrict to a layer \(e_i\le E\), \(E\ge1\), and put
\[
                         \ell=L_0 E h,                             \tag{3}
\]
where \(L_0\) is a sufficiently large fixed constant chosen below. Divide the key interval into half-open consecutive tiles of width \(\ell\); work separately on even and odd tiles. Distinct tiles of the same parity have key gaps at least \(\ell\). This does not divide the residual into bins at all. The score residual in (1) is allowed the full \(C_0 E h^3\) at every label.

As in the original corrected-cubic argument, the affine function \(\det(v_i,P(t))\) changes sign at most once. Its possible zero labels occupy at most one tile, unless the entire part is at a single zero key (which is just one tile and can be paid separately). In a counting layer, paying tile nets at a small fixed fraction of its threshold and every fixed-fraction-threshold-th ordered row as guards leaves, for every missed heavy trace, a marked interval of genuine hits of size at least a fixed positive fraction of the counted threshold, with a single determinant sign and flanking guards of that sign. This is exactly the original guard/mark construction, using the enlarged tiles: each missed tile has fewer than the paid threshold hits, the zero tile is small, and the two partial guard gaps per sign cost at most two guard intervals. If the threshold is below the fixed guard-spacing constant, choosing all labels gives the same claimed order. Color by determinant sign. The enlarged tile width does not enter the number or spacing in the row-index guards.

Consider a private alternation \(ijiji\) of two same-color marked traces on five distinct increasing same-parity enlarged tiles. Apply the same endpoint guard replacements as the original argument, if the other determinant signs at the first and last endpoints disagree: replace the first by a preceding flanking guard of \(i\) and the last by a following such guard when necessary. The replacements are genuine misses of the selected-net survivors, preserve the required opposite affine determinant sign at the replacement, and move endpoints outward, so all consecutive key gaps remain at least \(\ell\).

Write \(P=R_i v_i+R_j v_j\), with affine real functions \(R_i,R_j\), and put
\[
\begin{split}
 M(t)&=|R_i(t)|+|R_j(t)|,\qquad
 V(t,Y)=-R_i(t) S_i(t,Y)-R_j(t) S_j(t,Y),\\
 D(t)&=A_2(t)+dt^3
                 -\sum_{l=i,j} R_l(t)(a_l+b_l t+c_l t^2).
\end{split}
\]
Exactly as in the original proof, at the five chosen nodes \(V\) alternates with
\[
              |V|\ge c h^2 M,\qquad M>0 .
\]
At a private node the two \(R\)'s have opposite signs and the two scores have opposite signs; at a replacement their two scores are positive and the one specified determinant sign has flipped, giving the required same alternating sign property. The identity obtained by eliminating \(Y\) and using (1) is now
\[
                   |D+G-V|\le C_0 E h^3+C_2\epsilon h^2 M .       \tag{4}
\]
This is precisely where the original \(O(E)\) bins were used: we will instead exploit the larger inter-tile spacing.

Choose a small fixed \(\theta>0\) so that \(U=|R_i'|+|R_j'|<\theta\) implies \(|[t^3]D-d|\le c_0/4\), possible by the uniform score coefficient bound.

* If \(U<\theta\), the third derivative of \(D+G\) has the sign of \(d\) and absolute magnitude at least \(3c_0\). Among the two consecutive four-node windows choose the one whose third divided-difference weights, multiplied by \(\operatorname{sign}(d)\), have signs opposite to \(V\). Their magnitudes are at most \(\ell^{-3}\) because every consecutive gap is at least \(\ell\). Absorb the last term of (4) by the lower bound on \(|V|\). The signed divided difference of \(D+G\) is at most
\[
                4C_0 E h^3/\ell^3
                         =4C_0/(L_0^3E^2).
\]
For large fixed \(L_0\) this is smaller than \(c_0/2\), contradicting the mean-value formula.

* If \(U\ge\theta\), choose one \(R_l\) with slope of magnitude at least \(\theta/2\) and let \(t_0\) be its root projected to the closed node span. Then
\[
 |G(t)-G(t_0)|\le(2\epsilon/\theta)h^2 |R_l(t)|
\]
at every node, by the first derivative bound and the projection property. Replace \(G\) by this constant. The fourth divided difference is now zero because \(D\) has degree at most three. Let \(w_j\) be the absolute weights of the fourth divided difference and \(W=\sum w_j\); their signs alternate, and each \(w_j\le W/2\) since the signed weights sum to zero. Multiplying by the alternating sign and using (4), absorb the \(\epsilon\)-terms into \(|V|\) to obtain
\[
                        \sum_j w_j M(t_j)\le C_3 E h W .          \tag{5}
\]
Choose a node \(t_k\) minimizing \(M\). For \(j\ne k\) the triangle inequality for the two affine functions gives
\[
       2M(t_j)\ge M(t_j)+M(t_k)\ge
             U |t_j-t_k|\ge U\ell .
\]
The other nodes carry at least half the total weight, so the left side of (5) is at least \(U\ell W/4\). By (3) and \(U\ge\theta\), choosing \(L_0>4C_3/\theta\) contradicts (5).

Both cases are uniform in \(E\); in particular the linear widening \(E h\), not just a cubic-root widening, is used in the second case. Thus the same forbidden five private alternations on distinct tiles needed by the main ordered counting lemma hold without any residual-bin partition.

## 3. The enlarged tile cost is logarithmic

Every actual stock point in a tile has \(\|Y\|\le\epsilon h\) and its key lies in an interval of length \(\ell\). The inverse sphere stereographic map is Lipschitz on the chart with a fixed constant, so the physical chord diameter of every tile is at most \(C_4\ell\), or at most two when \(\ell\) is large. The main chapter 11 paired-projection spherical diameter theorem gives, on any such tile of \(n'\) labels (including an arbitrary multiset of copies), a net at any absolute threshold \(k'>0\) of size
\[
          O\left((n'/k')\ln(2+D_{\rm tile}^2/\gamma)\right)
              =O\left((n'/k')\ln(2+E)\right).                      \tag{6}
\]
The diameter estimate applies to the original separated physical affine tests; their simplified signs agree. The important quantity is the logarithm in (6). Using a tangent slab rounding cost \(O(E^2)\) instead would destroy the improvement. Empty thresholds and thresholds below one have the usual trivial treatments.

Denote \(K_E=C_5\ln(2+E)\ge1\). We next verify that replacing the original ordered lemma's constant-cost tile-net hypothesis by per-tile coefficient \(K_E\) multiplies its full cost by only \(O(K_E)\), not by changing the Davenport--Schinzel parameter or the layer weights.

## 4. Explicit cost tracking through the ordered counting argument

We use the original ordered counting argument of chapter 11 seven-equation endpoint, its two-per-tile row estimate, and the integer reweighting principle in chapter 5, all with the same universal combinatorial constants. Here is the precise accounting needed to apply them to (6).

The reweighting principle remains valid when at each count layer of inverse fraction \(r=n/k'\) one first buys a net of at most \(P_0 r\) points to remove some columns, then constructs guards of size \(L_g\) per remaining column. Its contradiction hypothesis need only hold for the survivors. Indeed after first recursing on counts at least \(2k'\), prepay the indicated points on the residual layer and discard the hit columns. The maximal separated-family argument is unchanged on the remaining columns and the original row multiset. Its selected guards cost at most \(2A L_g r\), and its two recursive ratios are at most \(r/2,r/8\). Therefore induction gives total cost \(O((P_0+A L_g)r)\). This explicitly permits a tile-payment multiplier and uses no extra recursion-depth factor.

Fix an outer inverse fraction bound \(R_0\ge2\) throughout these recursions. As in the original seven-equation ordered lemma choose \(\xi\) a sufficiently small constant multiple of \(1/(1+\alpha(R_0))\), with the fixed marking fraction \(\eta\) and all color constants retained. In each outer count layer:
* the tile payments at threshold \(\xi k'\) cost \(O(K_E r/\xi)\) by (6) summed over tile populations. They ensure every surviving counted trace has fewer than \(\xi k'\) actual hits on any single tile. The initial guard/mark construction's fixed-fraction tile payments cost \(O(K_E r)\), and the row strides cost \(O(r)\);
* the fixed-fraction full-intersection VC repairs cost \(O(1)\) per guard;
* the ordered reference guard's first/last marks and stride every \(\xi k'\)-th counted position cost \(O(1/\xi)\) per column.

For the remaining local end repair, the original proof restricts to a suffix-count problem of sets \(R_F\) on the reference marked stock \(B_E\), with absolute count threshold \(\lceil\xi k'\rceil\). The forbidden four-term private alternation on different tiles for these suffix counts, and its proof using the pairwise actual-intersection bound, are purely combinatorial and unchanged. At an inner count layer of inverse fraction \(r'\), its original fixed-\(\xi'\) tile prepayment now costs \(O(K_E r')\) by (6) on the current copies of that tile's labels. The two VC guards per inner column (a full actual-intersection repair on the original stock and a suffix-count intersection repair on its current copies) remain constant-size. The two-per-tile estimate with the order-two word bound uses \(\xi'\) sufficiently small as a **fixed absolute constant**, independent of \(K_E\): the cost of prepayment has no role in the surviving pair-intersection and tile-hit inequalities. The same reweighting recurrence just proved therefore costs \(O(K_E r')\) in the entire inner repair. At its initial reference size this is \(O(K_E|B_E|/\lceil\xi k'\rceil)=O(K_E/\xi)\). Thus each complete outer guard costs \(O(K_E/\xi)\).

Finally, in the outer contradiction the two-per-tile estimate uses the same forbidden order-three word, the same bound on marked pair intersections \(\xi k'\) ensured by these guards, and the same bound on tile hits \(\xi k'\) ensured by the prepayment. Its upper row count \(O(\xi n[1+\alpha(R_0)])\) is unchanged: no tile-net cost occurs in that combinatorial argument. Thus the original choice of \(\xi\) is valid with no dependence on \(K_E\). Apply the outer reweighting recurrence with per-layer prepayment \(O(K_E r/\xi)\) and guards \(O(K_E/\xi)\). This proves the layer upper bound
\[
 \boxed{\displaystyle
    \tau_{\rm layer}(n,k')\le
          O\left(\frac{n}{k'}[1+\alpha(\max(2,n/k'))]\ln(2+E)\right).} \tag{7}
\]
Here we choose \(R_0=\max(2,n/k')\) at the initial layer. All inner suffixes, copies, parities and fixed color splits have the same bounded VC and two-per-tile properties as in the original lemma. This argument changes only the cost of explicit tile-net payments, not the row-order or private-mark combinatorics.

## 5. Bare first-moment allocation

Partition \(e_i\ge1\) into dyadic layers ending at \(E_j=2^j\). Write \(p_j=n_j/N\); their first moment gives \(\sum p_j2^j=O(1)\). From (7) a layer costs, up to its inverse Ackermann factor, \((n_j/k_j)(1+j)\). Distribute \(k=N/R\) by
\[
        A=\sum_j\sqrt{p_j(1+j)},\qquad
        k_j=k\sqrt{p_j(1+j)}/A .
\]
Then \(A^2=O(1)\) by weighted Cauchy--Schwarz, and \(R_j=n_j/k_j\le A R=O(R)\), so \(1+\alpha(\max(2,R_j))=O(1+\alpha(R))\). Summing (7) yields
\[
            \boxed{\tau\le O(R(1+\alpha(R)))}                     \tag{8}
\]
under the first-moment model (1), with all original test directions allowed. A heavy query is heavy relative to at least one assigned layer threshold. This is a genuine first-order summation without the previous \(\ln\ln R\) loss, for the corrected-cubic tube itself.

The main seven-equation uniform covering proof includes also general slabs, variable-jet pieces and projected ruled-surface branches. This proof addresses the corrected-cubic tube branch; it does not automatically improve the other branches' \(O(E)\) offset-bin cost. Nor does it assert that the entire mean-residual stock has a common corrected-cubic model. The unrestricted seven-equation bare first-moment endpoint is therefore still open after (8).

## 6. Exact physical wide-tile controls

The replay constructs three actual rational \(S^3\) stocks in the model (1), with \(h=2^{-80}\), \(E=1,64,4096\), fixed chart polynomial \(dt^3=t^3\), and exact signed residuals varying at scale \(E h^3\). It uses two distinct affine \(P\)'s, one with extremely small slope and one with ordinary slope, and a nonzero linear correction \(G\) satisfying the derivative bounds. The 108 actual labels occupy 12 enlarged tiles in each bank, with width \(2^{20} E h\). Every physical spherical equation and corrected numerator relation is checked exactly.

It constructs actual rational separated affine physical tests, and verifies their simplified scores by exact equality after clearing the stereographic denominator, their original and simplified margins, and their full sign correspondence. For every independent pair of transverse score directions it computes the exact affine coefficients \(R_i,R_j\) and the slope sum \(U\). Among private marks with both determinant signs equal, it independently checks absence of five-term private alternations on distinct increasing enlarged same-parity tiles. There are 325 physical tests, 11,700 physical/simplified score identity, margin and sign checks each, 16,398 independent pairs (10,567 small-slope pairs at reference threshold \(1/100\) and 5,831 large-slope pairs), and 65,592 exact parity/sign alternation scans. The replay tests the literal corrected tube and private alternation mechanism; it does not assert every possible witness pair or simulate the full combinatorial reweighting algorithm.

A separate sharp method control uses five actual sphere points at keys \(t_j=(2j+1/2)h\), \(P=(h,0)\), \(G=0\), \(A_2=0\), \(d=1\), \(Y_1=(-1)^{j+1}3h^2\), \(Y_2=0\), \(E=1024\). They satisfy the corrected tube bound and have genuine separated physical tests with transverse directions \((1,1)\) and \((-1,1)\) of the same determinant sign, alternating privately on five distinct old even tiles of length \(h\). All ten physical margins are exact. This confirms that simply removing the old bins while retaining their narrow tiles would be false as an alternation argument. All five points occupy one widened tile under (3), where the logarithmic local-diameter net handles them.

The analytic inequalities and reweighting cost accounting, rather than the finite replay, prove (7) and (8).
