# Addendum to 147: common positive projective normalization on every original label, without generic thinning

The proof of 147 was stated for generic finite stocks, with dense generic thinning sufficient for its continuous-limit classification. The following refinement extends the common locally uniform dehomogeneous normalization to **all original labels** of any locally dense exact sequence, even when many source five-row determinants vanish. It also records positivity of the common normalization denominator, useful for geometric concentration consequences.

## 1. Finite orientation on strict five-label restrictions

Keep the seven distinct source role neighborhoods in 147, so any quad of four different roles is B-independent and fits a genuine compactly contained ellipse. Choose the six ideal reference anchor points **generic among themselves**, and actual labels approaching each. Their all-five nonzero determinant property persists by continuity for large n, regardless of degeneracies elsewhere in the full source stock. Exact trace correspondence restricts to any finite subset of the actual labels.

For any admissible quartet I whose additional fifth label j is strictly off its fitted ellipse, apply 137 on just the five-label stock I∪{j}. Its exact full ellipse trace correspondence is inherited and there are no extra boundary labels within this restricted stock. Thus we reconstruct the *actual unique* circumsphere through the four actual physical sites and its strict sign on j, obtaining the determinant orientation identity. The sign
\[
             e_n(I)=\operatorname{sgn}
                 \frac{\det[(1,X_n)]_I}{\det[B]_I}
\]
is intrinsic to those four actual labels, independent of which strict fifth label was used for its reconstruction. When two admissible quads share three labels and their five-label union has nonzero source determinant, applying this fact to that union gives their same e factor. There is no requirement that the fitted sphere's strict sign simultaneously hold at every other nongeneric label in the original stock. Only the actual five-label restrictions supplying each used determinant relation are needed. All anchor-only comparisons are valid because the six actual reference anchors are generic, so the positive six-frame \(M_n\) of 138/147 is still defined exactly.

## 2. A seventh-role patch where every anchor/probe comparison is strict

Shrink the seventh role patch further so every point avoids each of the finitely many projective hyperplanes spanned by four of the **six ideal anchor A rows**. Each is a proper polynomial-zero condition on A(p), since the four anchor rows are independent and the A-coordinate polynomials span five on every open set. Their finite union cannot contain an open patch. Choose the ideal center of the seventh role patch avoiding all those hyperplanes and the finitely many gradient and ratio degeneracies in 147, then shrink around that center. On compact subsets the avoidance persists for the six actual anchors converging to the ideal ones.

For any actual probe label p in this patch and any triple of the six actual anchors, choose a fourth anchor j outside the triple. Both quads (triple+j) and (triple+p) are admissible (different roles). Their five-label union has nonzero source determinant by the anchor-hyperplane avoidance, so the finite five-label restriction above propagates their e factor. Thus every probe quad has the same e as the six-frame anchor quads, **irrespective of genericity of other probes**. Four-anchor+probe comparisons likewise have nonzero determinant by the same avoidance. Hence all coordinate sign alignments, positive-frame comparisons and comparisons to the sixth ratio 1 in 147 hold strictly on this patch.

For the first order web in 147, take any two actual probes p,q. A ratio comparison is strict exactly when its corresponding source five-row determinant with the three appropriate basis anchors is nonzero; that implies the extra fifth labels are strictly off the fitted ellipses in their restricted five-set. Applying 137–138 on that five-set, with the previously-established common e factor, gives the same strict target ratio order. If the source comparison is tied there is no needed constraint on the target tied-label values.

The same reasoning works for the second order web: its comparison determinant uses A6 plus the two appropriate complementary basis anchors and p,q. The source slope ratio strict inequality (for the fixed nonzero denominator signs in the chosen patch) gives nonzero five determinant and hence exact target strict order from the five-label restriction. Quad e factors were already aligned in this patch. All comparisons to A6 itself and the signs of ratio-minus-one are nonzero by the four-anchor hyperplane avoidance. Thus both webs satisfy the exact implication
\[
               \text{strict source scalar order}
                  \ \Longrightarrow\ \text{same strict target scalar order}
\]
for all original actual probes, with no assumption at source ties.

## 3. The dense two-web increment proof tolerates ties

The monotone step extension in 147 §4 may still be defined as
\[
 F_n(a)=\max\{f_n(p):s_n(p)\le a\},\qquad
 G_n(b)=\max\{g_n(p):t_n(p)\le b\}.
\]
It is monotone. If there are tied source coordinates, its value at a sample coordinate may exceed that sample's output; we no longer assert equality there.

The cross-increment comparison (4) is unchanged. For fixed endpoint intervals whose lengths obey \(a_2-a_1>b_2-b_1>0\), choose an actual dense sample p strictly inward on the appropriate ordered sides, i.e. \(s(p)<a_2\) and \(t(p)>b_2\), and q with \(s(q)>a_1\) and \(t(q)<b_1\), both sufficiently close to the intended corners so the strict comparison \(s(p)-t(p)>s(q)-t(q)\) persists. The first two strict inequalities give \(f(p)\le F_n(a_2)\) and \(g(p)\ge G_n(b_2)\); the second two give \(f(q)\ge F_n(a_1)\) and \(g(q)\le G_n(b_1)\). These follow directly from the max definition and the strict source order implication (e.g. every label with coordinate≤b₂ is strictly before p's coordinate). The exact strict difference order then gives the same eventual increment inequality. No equality assumption at tied coordinates was used. The reverse interval comparison is identical with the roles exchanged.

The reference increment \(B_n=F_n(s_0+h)-F_n(s_0-h)\) is positive for large n by strict ordering of dense actual sample labels in the intervening interval. The monotone normalized-extension compactness, no-jump proof, equal-length increment argument and common nonzero affine limit in 147 §4 use only these cross-increment comparisons and monotonicity. Hence they are unchanged. To transfer their uniform normalized affine limits to all original actual sample values without step equality, use the strict-order sandwich, for any fixed small η>0,
\[
                    F_n(s(p)-\eta)\le f_n(p)
                                     \le F_n(s(p)+\eta).
\]
The lower bound follows since every label with coordinate ≤s(p)−η is strictly before p; the upper bound because p is itself included in the defining max. Both bounds hold uniformly for samples inside a compact interior interval whose η-neighborhood stays in the interval. The uniform normalized affine limit of F_n on that neighborhood sandwiches the normalized sample values within affine errors of at most a constant times η plus o(1). Send η↓0 to obtain the same locally uniform affine approximation (3) of 147 for **every actual sample**, ties included. Similarly for the other first-web coordinate and for the second web (its order proof also gave strict-source implications only).

The scalar double-web asymptotic rigidity of 147 §5 then applies without change to these sample approximations. Therefore the local projective dehomogeneous normalization converges uniformly on all original actual labels in the small seventh-role patch. The prototype transformation, overlap projective-frame algebra and global propagation use only genericity of the finite six overlap reference points, which can always be chosen as actual approximations to generic ideal positions by local density. No other deleted labels are needed. This proves the original-label refinement of 147.

## 4. Positive orientation of the homogeneous normalizer

The local transformation used in 147 is \(N_n=M_n^{-1}\) with the six-frame positive scalings. On its small source patch,
\[
            z_n=N_nG_n,\qquad
            z_n/v_{n,5}\longrightarrow A/u_5 ,
\]
uniformly on compact actual label subsets. The source coordinate \(u_5\) stays positively away from zero in magnitude and has its fixed sign on the patch. The target coordinate \(v_{n,5}\) has the same sign as \(u_{n,5}\), which converges to \(u_5\). Hence the first physical homogeneous coordinate of \(z_n\) has sign
\(\operatorname{sgn}(v_{n,5}/u_5)=+1\) for all sufficiently large n on those subsets. Thus the actual local denominator is strictly **positive**, not merely nonzero.

On an overlap between two local normalizers, their relative matrix tends projectively to the identity by the six-frame calculation of 147. Its scalar factor relative to that representative is positive for all sufficiently large n: compare the first coordinates at any one overlapping actual label, where both local denominators are positive and the identity-approaching representative maps its near-A dehomogeneous vector to one with positive first coordinate. Therefore propagating the base normalization along the finite overlapping chains in 147 preserves positivity on each compact source subset. This yields one fixed common normalizing sequence \(N_n\) such that the original actual homogeneous \(N_nG_n(p)\) has positive first coordinate and its dehomogenization converges to the source A(p), uniformly on original actual labels on every compact subset of U.

We require exact full trace correspondence throughout; none of these five-label restrictions or tied-coordinate inequalities is justified by arbitrary vanishing-fraction dropped labels. This refinement does not imply exact finite projective equivalence and provides no uniform numerical rate. Its value is that the whole original dense family, including large nongeneric grids and any empirical measure on them, now admits the same asymptotic **positively oriented homogeneous** normalization; sampling down to a potentially vanishing fraction is unnecessary.