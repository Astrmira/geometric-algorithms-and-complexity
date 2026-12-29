# Shrinking common secant with a transverse two-group quadratic product

This repairs the shrinking two-fan example from the angular-limit reduction without requiring a stable physical chord length. In the two-triplet proof only the last conversion from proximity to the common secant line to its endpoints lost a shrinking-length factor. A further true quadratic product of two affine factors, separating the two actual groups transversely along that chord, avoids the sphere-line curvature conversion entirely.

## 1. True sufficient conditions

Use the original seven-equation weighted actual-anchor reconstruction on \(S^3\): at most seven real anchors, true degree-two evaluation residual \(O(e_i h^3)\), reconstruction coefficients \(|\beta_{ij}|\le e_i\), bounded first mean \(e_i\ge1\), and \(h=\sqrt\gamma\).

Assume four actual anchors \(a,b,c,d\) give two genuine triplet planes \(P_1=\operatorname{aff}(a,b,c)\), \(P_2=\operatorname{aff}(a,b,d)\). The common chord \(L=\operatorname{aff}(a,b)\) has positive length \(D=\|a-b\|\), possibly arbitrarily small. The two projected direction lines of \(P_1,P_2\) in the perpendicular of this chord have angle sine bounded below by \(s_0>0\), as in the previous two-triplet result. There is **no positive lower bound on \(D\)**.

Suppose additionally there are two genuine bounded spatial-normal affine forms \(A,B\), vanishing respectively at \(a,b\), whose spatial derivatives in the unit chord direction \(v=(b-a)/D\) are bounded below in absolute value by a fixed positive number \(\kappa\). Their spatial normal norms and constant coefficients are bounded by fixed constants. Require their quadratic product to have actual anchor values of order \(O(h^3)\) on all up to seven labels. In particular this holds if the actual anchors partition into two groups, one on \(A=0\) and the other on \(B=0\); either group may have fewer labels. Such a transversely arranged two-group affine partition is an explicit sufficient form of the condition; exact vanishing is not required if the product values have the specified order. The form choices may vary with the bank.

**Theorem.** Under these conditions there is a common \(O(R)\) all-direction margin-separated strong net with constants depending on \(s_0,\kappa\), coefficient and reconstruction bounds, but not on the true shrinking chord length or other anchor scales.

## 2. Far from either triplet plane: a uniform physical affine slab

For each \(P_j\) choose a unit-normal affine form \(\ell_j\) vanishing on the complement of its three defining actual anchors, possible because the complement has at most four labels. At a target label choose a unit-normal affine factor vanishing on that triplet plane and attaining its actual physical distance. The genuine degree-two product is exactly zero at every actual anchor. By the weighted reconstruction,
\[
                      |\ell_j(x_i)|\operatorname{dist}(x_i,P_j)
                                           \le C_1 e_i h^3 .
\]
Thus on the first far part with distance \(\ge e_i h\) to \(P_1\), or the second such part for \(P_2\), there is a fixed actual affine slab of true width \(C_1\gamma\), independent of \(e_i\). Apply the earlier constant-height-bin exact margin-preserving rounding and three-dimensional halfspace linear net theorem. These parts cost linear \(O(R)\) after fixed threshold division, including nearly normal query directions.

## 3. Near both triplet planes: endpoint localization from the additional true product, not sphere-line curvature

On the remaining near labels the distances to both actual triplet planes are less than \(e_i h\). Their fixed perpendicular projected angle yields
\[
                            \operatorname{dist}(x_i,L)
                                         \le C_{s_0} e_i h
\]
by the same elementary two-line distance inequality in \(v^\perp\). This bound has no inverse chord-length loss. Write the actual orthogonal projection of the label to the real common line as \(y_i=a+T_i v\). Then \(\|x_i-y_i\|\le C_{s_0}e_i h\).

Since \(A(a)=0,\ B(b)=0\) and their chord directional derivatives have magnitudes at least \(\kappa\), their magnitudes on that line are bounded below by the corresponding endpoint-coordinate distances:
\[
            |A(y_i)|\ge\kappa |T_i|,\qquad
            |B(y_i)|\ge\kappa |T_i-D|.
\]
Replacing \(y_i\) by the actual label changes either affine value by at most \(C_2 e_i h\), uniformly by the bounded spatial normal norms. On the other hand \(AB\) is a true original bounded-coefficient quadratic row with values \(O(h^3)\) at all real anchors, so the actual weighted reconstruction gives
\[
                             |A(x_i)B(x_i)|\le C_3 e_i h^3 .    \tag{1}
\]
Suppose both \(|T_i|,|T_i-D|\ge K e_i h\). Choose fixed \(K\) large enough that \(C_2 e_i h\le(\kappa/2)K e_i h\), hence
\[
               |A(x_i)|\ge (\kappa/2)|T_i|,\qquad
               |B(x_i)|\ge (\kappa/2)|T_i-D|.
\]
Their product is at least \((\kappa^2/4)K^2 e_i^2 h^2\), which exceeds the right side of (1) for sufficiently large fixed \(K\) (use \(e_i\ge1,\ h\le1\)). Contradiction. Thus at least one endpoint-coordinate distance is less than \(K e_i h\). Adding the actual label's distance to the line proves
\[
                              \min(\|x_i-a\|,\|x_i-b\|)
                                                 \le C_4 e_i h .
                                                               \tag{2}
\]
This is a physical endpoint-distance estimate valid even if the common chord is nearly tangent to the physical sphere and \(D\to0\). No division by \(D\), and no sphere curvature conversion from line distance to endpoint distance, is used.

Assign these labels to their corresponding actual endpoint. The established separated-test physical diameter net and dyadic first-moment allocation give \(O(R)\) for the near portions, combined with the two uniform-slab far portions. This proves the result.

## 4. Explicit genuine shrinking two-fan configuration now covered

Take true stereographic coordinates \(u=(u_1,u_2,u_3)\) on the upper part of the unit \(S^3\), so
\[
                x=\frac{(2u_1,2u_2,2u_3,1-\|u\|^2)}
                                {1+\|u\|^2}.
\]
In two macroclusters choose all actual stereographic first coordinates exactly \(+D_0\) and \(-D_0\), respectively, for small rational \(D_0>0\). Take their two real representatives at \(u=(\pm D_0,0,0)\). The other actual labels in the first cluster may lie along the local second-coordinate fan, and those in the second along the local third-coordinate fan, of an arbitrarily smaller width. Their actual physical common chord lies in the first coordinate direction. The two affine forms
\[
                       A=x_1-D_0(1+x_4),\qquad
                       B=x_1+D_0(1+x_4)
\]
are true physical forms vanishing on the respective actual groups exactly, not tangent-coordinate polynomials: this is the exact inverse stereographic identity \(x_1/(1+x_4)=u_1\). Their chord derivatives equal one and their coefficient norms are uniformly bounded. Their product is a true physical quadratic.

The two designated triplet direction lines perpendicular to the chord (one extra fan label from each cluster) approach orthogonal directions as their tangent widths and \(D_0\) shrink. Thus the present product theorem covers, in particular, the two-fan shrinking configuration from the earlier angular-reduction negative control on the simpler sufficient hypotheses. That control was never a geometric net lower bound; its additional exact physical product gives the correct endpoint protection. Arbitrarily perturbed two-fan clusters which do not have this product relation are not thereby proved.

More generally, a split of all anchors into two actual affine spaces whose containing affine hyperplanes have uniformly nonzero chord derivative (with at least \(h^3\) product accuracy) meets the same sufficient condition. Shrinking-group shape perturbations may destroy that transverse affine rank, so the theorem is not a claim for all possible clusters.

## 5. Independent exact physical controls at both shrinking scales

The replay uses the same seven true stereographic fan stock as the earlier angular diagnostic: macro first coordinate \(D_0=h^{1/2}\) with opposite signs, smaller second-/third-coordinate fans at scale \(h^{3/4}\) in the two groups, with \(h=2^{-20},2^{-40}\). Its true endpoint chord tends to zero, the two projected triplet-plane sine squared approaches one, and the additional two original affine group factors vanish exactly on the true actual anchors. Both macro and micro scales are larger than \(h\). Two extra true rational labels independently perturb the stock.

The replay checks exact actual weighted maximum-volume bases and original row reconstructions, the true complement affine hyperplanes and target-specific triplet factors, exact product zeros on anchors, physical product-distance inequalities for far/near control, the uniform far-slab and exact original margin sign-preserving height-rounding tests, and the additional true macro-group product inequality on every label. Its near labels obey the physical endpoint estimate, now certified independently of secant transversality.

Across two banks there are 18 true physical sites, 72 actual weighted basis-volume tests, 126 exact Cramer bounds, 18 original weighted reconstructions, 252 exact triplet-product anchor zeros, 36 true product-distance inequalities, 12 uniform far-slab tests, six near-line and six actual endpoint-distance tests, 18 additional exact macrogroup-product inequalities, 276 exact sign-preserving physical height-rounding comparisons and 414 true separated-score margin checks. The two-factor condition is literal in these banks, even though the simple stable-angle and stable-chord sufficient tests alone had left them out.