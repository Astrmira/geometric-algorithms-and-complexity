# Explicit weighted fourth-order anchor on a common tangent sphere

The arbitrary-order recursive theorem in addendum-arbitrary-order-planar-refinement.md is stronger and removes all finite-order hypotheses. The following explicit formula is retained because it explains how a deliberately flattened second-order radial bank behaves at its next scale and gives an independent concrete physical control. It can be used without constructing the general recursive reference-line system.

## Setting and exact anchor

Let all distinct macros p_i lie on a common finite sphere centered at c of radius R, with assigned tangent planes perpendicular to \(n_i=p_i-c\). Put \(P_0(x)=\|x-c\|^2-R^2\). Assume
\[
x_{ia}=p_i+\epsilon y_{ia}+\epsilon^2 z_{ia}+o(\epsilon^2),
\qquad
P_0(x_{ia})=s(\epsilon)[w_i+\epsilon\,\ell_i\cdot y_{ia}+\epsilon^2h_{ia}+o(\epsilon^2)],
\]
where s(ε)>0 tends to zero, y tangent to the sphere with local directions in planar general position, and \(\ell_i\) tangent. The leading radial values w_i are common within each cluster; the next radial values are affine in its direction bank, and the next heights h may be arbitrary. The local second-order radial lift is therefore deliberately degenerate.

For any recurring intermacro facet with a nonboundary local contact pair in source i, the limiting macro support is an oriented sign of the common sphere \(P_0\), by the elementary first-contact theorem: any tangent sphere centered on the inward radius at p_i and reaching another macro must be the original sphere, because every other macro has the same ratio \(|p_j-p_i|^2/[2(-n_i)\cdot(p_j-p_i)]=1\). Its outward radius cannot contact another macro, and the tangent plane touches only p_i. Normalize the actual power as \(\sigma P_0(x)+u_\epsilon\cdot x+c_\epsilon\), sign \(\sigma=\pm1\), \(u_\epsilon\to0\).

The ratio \(u_\epsilon/s(\epsilon)\) is bounded along this sequence. Otherwise normalize by \(\|u_\epsilon\|\), and subtract a contact value. The macro inequalities and actual second macro equality give a nonzero linear direction supporting two distinct macros. Local differences divided by \(\epsilon\|u_\epsilon\|\) have no radial contribution in this regime, so a nonboundary pair forces that direction to be parallel to n_i. But \(n_i\cdot(p_j-p_i)=-\|p_j-p_i\|^2/2<0\) for every other macro; no nonzero parallel direction has a second macro equality. Contradiction.

Take a subsequential limit \(v=u_\epsilon/s\). Macro leading inequalities are
\[
\sigma(w_j-w_i)+v\cdot(p_j-p_i)\ge0 ,
\]
with equality at at least one other macro. Local leading comparisons divided by sε show that \(\operatorname{proj}_{T_i} v=-\sigma\ell_i\), since otherwise the local contact pair must be a direction boundary edge. Thus
\[
v=-\sigma\ell_i+t n_i,\qquad
t\le\frac{\sigma(w_j-w_i)-\sigma\ell_i\cdot(p_j-p_i)}
                  {-n_i\cdot(p_j-p_i)}\quad(j\ne i).
\]
Another macro contact makes at least one bound tight, so there is exactly one possible vector:
\[
t_i^*=\min_{j\ne i}\frac{\sigma(w_j-w_i)-\sigma\ell_i\cdot(p_j-p_i)}
                               {-n_i\cdot(p_j-p_i)},\qquad
v_i^*=-\sigma\ell_i+t_i^* n_i.
\]
This is the weighted first-contact endpoint even when many macro inequalities tie. Its uniqueness gives convergence of \(u_\epsilon/s\) to \(v_i^*\) for every recurring nonboundary pair of this source and orientation, without choosing different limits for different facets.

Next local differences divided by \(s\epsilon^2\) are
\[
\frac{\operatorname{proj}_{T_i}(u_\epsilon/s-v_i^*)}{\epsilon}\cdot(y_{ia}-y_{ib})
+\sigma(h_{ia}-h_{ib})+v_i^*\cdot(z_{ia}-z_{ib})+o(1).
\]
If the vector coefficient is unbounded, its normalization again forces a direction boundary edge. If bounded, the contact pair belongs to the true lower hull of the planar local bank lifted by
\[
\widehat h_{ia}^{\sigma}=\sigma h_{ia}+v_i^*\cdot z_{ia}.
\]
This lift is fixed for the entire source and sphere sign, not target-dependent. If each effective lift is nondegenerate 3D with no four coplanar, both lower graphs are planar; their union (including all direction boundary edges) is 12-colorable. The preceding arbitrary-order theorem handles even when these effective lifts degenerate and gives the same constant-color conclusion via recursive planar refinements rather than by assuming this expansion is the last scale.

## Independent literal fixed-scale weighted checks

For unit sphere macros p_i, rational tangent directions y, and rational w,ell,h, choose the actual site
\[
x=p_i+\epsilon y+r(\epsilon)p_i,\qquad
r=\epsilon^2 A+\epsilon^3B+\epsilon^4C+\epsilon^5D,
\]
with \(A=(w_i-\|y\|^2)/2,\ B=\ell_i\cdot y/2,\ C=(h-A^2)/2\), and rational generic D. Direct expansion \(P_0(x)=2r+r^2+\epsilon^2\|y\|^2\) gives the required form with \(s=\epsilon^2\), and \(z=A p_i\). The second-order local lift of P_0 is the constant w_i, so it is intentionally completely flat.

The replay computes both exact weighted endpoints \(v_i^*\), all macro inequalities, and the exact effective nondegenerate lower hulls from \(h^\sigma\). It then independently enumerates every literal actual strict tetrahedral support of each rational site stock at a fixed small tested scale (integer affine cofactor signs on the actual lifted sites), checking every repeated pair of every cross facet belongs to its local allowed union of lower graphs. The stocks include all weights and tilts zero (genuine complete weighted macro contact), nonconstant macro weights, and nonzero varying local affine tilts.

All six actual common-sphere stocks pass: 156 site labels, 662 literal strict facets, 540 actual repeated-cluster cross facets and 1,103 corresponding local repeated-pair checks, 52 effective lifted banks, 228 exact weighted macro inequalities and 11 genuine multicontact weighted source endpoints. Eighteen all-singleton macro facets and 104 wholly local facets are recorded but outside the pair obstruction. The micro exponent is at most 12. These results supplement the more general arbitrary-order physical replay and do not constitute a separate unrestricted C6 bound.
