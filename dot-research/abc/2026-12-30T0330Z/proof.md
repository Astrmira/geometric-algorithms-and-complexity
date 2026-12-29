
# Two more weighted-anchor collapse shapes with uniform linear cost

This follows the single-coalescing-pair theorem and the normalized noncollinear-triple theorem. It eliminates two important multiscale degenerations: two close pairs with transverse pair directions, and three close anchors forming a shape-regular small triangle, with the fourth transversely separated from that triangle's plane. Both results allow the smaller cluster diameter to tend to zero arbitrarily faster than the overall anchor diameter or the margin.

Throughout, use the fixed weighted actual-anchor representation for the ten-equation first-moment problem. For any product of two unit affine factors vanishing on the four anchors, its value at \(x_i\) is \(O(e_i\gamma)\), where the mean of \(e_i\) is bounded. Let \(D\) be the four-anchor diameter and \(\Psi(x)\) the maximum of the three disjoint pair-line distance products, as in the previous package. Thus \(\Psi(x_i)\le C e_i\gamma\). Recall that a pointwise distance to one of the anchors bounded by \(C e_i\sqrt\gamma\) suffices for a full linear net, by the paired projection diameter bound and dyadic residual allocation.

## 1. Two coalescing pairs

Let anchors be \(a_1,a_2,b_1,b_2\), with within-pair diameters \(h_A,h_B\le\varepsilon_0(\kappa)D\). Write \(v_A,v_B\) for their pair directions. Suppose the sine of the angle between each of \(v_A,v_B\) and the common chord \(b_1-a_1\) is at least \(\kappa>0\). There is no restriction on the angle between \(v_A,v_B\), and no lower bound on either pair's length or their ratio. Then
\[
           \min_i|x-a_i|
                \le C_\kappa\bigl(\sqrt{\Psi(x)}+\Psi(x)/D\bigr),     \tag{1}
\]
where the minimum includes both pairs.

### Proof

Normalize \(D=1\), put \(a_1=0,b_1=b\), \(a_2=h_Av_A,b_2=b+h_Bv_B\), and include \(h_A,h_B=0\) in the compact normalized parameter space, retaining their unit directions for their limiting short lines. Because the overall diameter is one and both pair sizes are small, \(|b|\) is bounded below. All cross-line directions are close to the main chord and therefore each has angle sine at least a fixed \(c_\kappa>0\) relative to either pair direction.

Near the first pair, the line \(b_1b_2\) stays at a fixed positive distance, by transversality of \(v_B\) to the main chord. Hence the first paired product gives \(w=d(x,a_1a_2)\le C_\kappa P\), \(P=\Psi(x)\). Project onto line \(a_1a_2\) with coordinate \(t\), measuring from \(a_1\). The cross-line distances in matching \((a_1b_1,a_2b_2)\) satisfy
\[
 d(x,a_1b_1)\ge c_\kappa |t|-w,\qquad
 d(x,a_2b_2)\ge c_\kappa |t-h_A|-w .
\]
If \(s=\min(|t|,|t-h_A|)\ge2w/c_\kappa\), their product gives \(P\ge c'_\kappa s^2\). Otherwise \(s=O(w)=O(P)\). Thus the distance to one of the first pair anchors is \(O_\kappa(\sqrt P+P)\). The second pair is handled symmetrically, using the same transversality assumptions.

For bounded points away from both pair neighborhoods, \(P\) is uniformly bounded below by compactness. Here one must check the limiting zero configurations carefully:
* with both pair lengths positive and sufficiently small, every triple of anchors is noncollinear by the chord-angle assumptions. The star-or-triangle argument from the preceding shape theorem says the simultaneous zero set consists only of anchors;
* if one pair length vanishes, both cross-line products reduce to the same product of distances to the two lines connecting its collapsed point to the other pair's two anchors. Their zero union intersects the union of the two pair lines only at the anchor locations, by the pair-direction transversality;
* if both vanish, the two cross products become the square of the distance to \(a_1b_1\); the first product is that of distances to the two retained pair lines through \(a_1,b_1\). Their common zero set contains exactly those two locations, by transversality.

For the far region, divide all distances to lines by \(|x|\) as \(|x|\to\infty\). Uniformly in the normalized compact anchors these converge to sines of angles with the corresponding line directions. No direction can make all three products zero, even at the above limits: zero for a cross-line factor requires parallelism to a direction close to the main chord, which is separated from both pair directions; this makes the first pair product positive. Thus \(P\ge c_\kappa |x|^2\) there. The normalized global estimate follows and rescales to (1).

For the weighted-anchor stock with \(D\ge\sqrt\gamma\), \(\sqrt{\Psi(x_i)}+\Psi(x_i)/D\le C e_i\sqrt\gamma\), because \(e_i\ge1\). The pointwise near-anchor theorem gives a uniform \(O_{C,\kappa}(R)\) net for all separated tests. For \(D<\sqrt\gamma\), use the already closed collapsed-at-margin case.

## 2. Three anchors in a small robust triangle and one transverse fourth anchor

Let \(a_1,a_2,a_3\) have diameter \(h>0\) and triangle area at least \(\kappa h^2\). This **local shape condition** is relative to the cluster's own diameter, not the overall anchor diameter \(D\). Let \(b\) be the fourth anchor. Assume
\[
                      d(b,P_A)\ge \kappa D,\qquad
                      P_A=\operatorname{aff}(a_1,a_2,a_3).
\]
In particular the four anchors span an affine three-flat \(H_3\). Let \(L\) be the unit affine factor on \(H_3\) vanishing on \(P_A\), oriented so \(L(b)=H\ge\kappa D\). Extend \(L\) off \(H_3\) constantly along its normal. Define the additional quadratic restriction
\[
                         F(x)=L(x)(L(x)-H),
\]
which vanishes at all four anchors. Its affine factors have unit spatial normals and bounded constants on the actual sphere, since they vanish at sphere points. Thus for each stock point \(|F(x_i)|\le C e_i\gamma\). Put
\[
                     P^*(x)=\max\{\Psi(x),|F(x)|\}.
\]

For any \(x\in H_3\) we have
\[
                 \min\{|x-a_1|,|x-a_2|,|x-a_3|,|x-b|\}
                        \le C_\kappa\bigl(\sqrt{P^*(x)}+P^*(x)/D\bigr).
                                                                         \tag{2}
\]
This constant does not depend on \(h/D\).

### Triangle sublemma

For a triangle \(a_1,a_2,a_3\) in its plane, with diameter \(h\) and area at least \(\kappa h^2\),
\[
     \max_i |y-a_i|\,d(y,\operatorname{line}(a_j,a_l))
                           \ge c_\kappa \min_i|y-a_i|^2,             \tag{3}
\]
where \(\{i,j,l\}=\{1,2,3\}\).

Normalize \(h=1\). The positive triangle area bounds side lengths away from zero and provides a compact family of normalized shapes. Near a vertex the corresponding opposite side distance is bounded below, so its product is \(\Omega_\kappa(d_{\min})\), hence \(\Omega_\kappa(d_{\min}^2)\) in a small fixed neighborhood. Away from vertices in a bounded region, simultaneous zero products would require all three side lines to concur (since \(y\) is not a vertex), impossible. By compactness the ratio to \(d_{\min}^2\) is bounded below. Far away, the vertex-distance factor is comparable to \(|y|\); at least one side-line distance is comparable to \(|y|\), because the triangle has incident directions with separation bounded below. The ratio is again bounded below. Rescale, proving (3) uniformly even as \(h\to0\).

### Proof of (2)

Write \(P^*=P^*(x)\), and \(\delta=2P^*/H\le O_\kappa(P^*/D)\). Since \(|L(x)(L(x)-H)|\le P^*\) and at least one of the two factors has magnitude at least \(H/2\), either \(|L(x)|\le\delta\) or \(|L(x)-H|\le\delta\).

In the first case project \(x\) to \(y\in P_A\), so \(|x-y|\le\delta\). Each cross line \(a_i b\) makes sine angle at least \(H/|a_i-b|\ge\kappa\) with the plane \(P_A\). Hence
\[
 d(x,a_i b)\ge \kappa|y-a_i|-\delta,\quad
 d(x,a_j a_l)\ge d(y,a_j a_l).
\]
If any \(|y-a_i|\le 2\delta/\kappa\), then \(x\) is within \(O_\kappa(\delta)\) of that anchor. Otherwise every first factor is at least \(\kappa|y-a_i|/2\), and the corresponding three disjoint pair products give
\[
                     P^*\ge c_\kappa\max_i
                         |y-a_i|d(y,a_j a_l).
\]
Apply (3) to get \(\min_i|x-a_i|\le C_\kappa(\sqrt{P^*}+\delta)\).

In the second case, if \(\delta< H/2\), all three internal lines of \(A\) lie at distance at least \(H/2\) from \(x\), so every cross-line distance is at most \(2P^*/H\). Choose one such cross line. It meets the parallel plane \(L=H\) at \(b\) with sine angle at least \(\kappa\). Since \(x\) is within \(\delta\) of that plane and \(O(\delta)\) of the cross line, it is within \(O_\kappa(\delta)\) of \(b\). If instead \(\delta\ge H/2\), then \(|L(x)|\le H+\delta\le3\delta\), so use the first-case argument with a three-times enlarged projection error. This proves (2), without involving the internal triangle diameter \(h\) except through its shape constant in (3).

### Application to the actual four-dimensional spherical stock

The global affine three-flat \(H_3\) contains all anchors. A unit normal vanishing there has \(|z_i|\le Ce_i\gamma\) by the weighted actual-anchor residual estimate. Orthogonally project each stock point \(x_i\) to \(H_3\), obtaining \(\widehat x_i\). Distances to all anchor lines can only decrease under this projection, and our factor \(L\) is unchanged because it was extended constantly along the global normal. Therefore \(P^*(\widehat x_i)\le Ce_i\gamma\). Applying (2) and then adding \(|x_i-\widehat x_i|\le Ce_i\gamma\) yields
\[
                     \min_a|x_i-a|\le
                        C_\kappa(\sqrt{e_i\gamma}+e_i\gamma/D
                                                  +e_i\gamma).
\]
For \(D\ge\sqrt\gamma\) (and \(0<\gamma\le1\)) this is at most \(C_\kappa e_i\sqrt\gamma\). The near-anchor criterion gives the uniform linear net for all directions. Again \(D<\sqrt\gamma\) is already handled by the fully collapsed squared-margin theorem.

No lower bound on \(h\), on \(h/D\), or on the tetrahedron's absolute altitude is used. The transverse requirement is the fourth anchor's altitude relative to the overall scale \(D\), together with the shape of the small triangle relative to **its own** scale. The result thus covers a genuinely coherent three-anchor cluster shrinking much faster than the whole anchor set.

## 3. Remaining shape issue

The estimates above and the preceding single-pair result all ultimately force a pointwise distance \(O(e_i\sqrt\gamma)\) to an anchor, rather than merely controlling the diameter of one selected support layer. Their constants therefore remain compatible with the first moment in the joint net proof.

They still do not cover, for example, a coalescing pair whose direction aligns with the main chord, two coalescing pairs with one such direction aligned, three nearby anchors whose normalized internal triangle itself is nearly collinear, or a fourth anchor approaching their plane at an intermediate rate. For exact collinear limiting configurations the paired-line product can vanish on a whole line, and a replacement argument is required. We do not claim the full ten-equation endpoint.

## 4. Exact independent two-cluster controls

Two actual rational \(S^3\) banks with twelve points each use a common coarse intercluster scale \(2^{-8}\), a fine cluster scale \(2^{-45}\), and margin parameter \(2^{-70}\). The first has two coalescing pairs whose directions are transverse to the connecting chord. The second has a shape-regular tiny triangle with the fourth point transverse to its plane. In both cases the actual weighted maximum-volume basis is selected by full exact enumeration (990 bases, 96 Cramer coefficients, 24 evaluation reconstructions). The replay checks 72 literal paired-line product residuals. In the two-pair stock it tests the new actual distance inequality at all twelve labels; in the triple-cluster stock it computes rational projection onto the full anchor affine three-flat, the actual fourth-anchor altitude to the small triangle plane, and the exact quadratic factor \(L(L-H)\) after clearing the unit-normal square root. All twelve associated distance and residual checks succeed.

The independent geometry bank tests six normalized configurations: each of the two types at cluster scales \(2^{-20}\), \(2^{-100}\), and \(2^{-300}\). Each case has 784 grid, close-offset and extremely far query points, for 4,704 points total. There are 14,112 exact squared paired-line products and 2,352 exact additional \(L(L-H)\) factors in the triple cases. At every point the squared/disjunctive form of the claimed distance bound holds under exact rational comparisons. This verifies the independence of the tiny within-cluster scale in the control, not by floating-point approximation.
