# Direct four-tube proof of the moving ten-equation endpoint for all noncollapsed affine rows, plus a directional localization of the remaining collapsing cases

This gives a short global geometric alternative to piecing together all the fixed and moving noncollapsed jet strata. It uses the monograph's four-tube theorem, one actual affine row, and the convex-chord argument. It also proves an independent tube-local all-direction result when the affine row is close to the tube's radial plane, even as the original plane collapses, and isolates the remaining difficult direction more precisely. The fully general bare q=1 endpoint is still open.

## 1. Statement and inputs

Use the actual moving ten-dimensional orthonormal equation span on \(S^3\), with maximum residual \(\delta_i\), unit-normal separated queries of margin \(\gamma>0\), and true absolute threshold \(k\) and inverse fraction \(R=n/k\). Suppose on the stock a normalized actual affine row
\[
              n_0\cdot x-d,\qquad\|n_0\|=1,\qquad
              |n_0\cdot x_i-d|\le A\delta_i
\tag{1}
\]
has uniform constant A. Such a row for all bare-mean stocks in the nontrivially small-margin regime is already proved directly in the previous translated-slab packet: intersect the ten-dimensional equation subspace with the five-dimensional affine restriction subspace of the fourteen-dimensional total, and normalize using any sufficiently small-residual actual site. If no such site exists, the bare first mean forces \(\gamma\) bounded below and the constant-size sphere box net suffices. Here we start with (1) to isolate the geometric claim.

After flipping signs take \(d\ge0\). The main new conclusion is the following:
- If \(d\ge1\), or if \(d<1,\ r=\sqrt{1-d^2}\), then the pointwise cost when \(\delta_i\le\rho,\ \rho\ge\gamma\), satisfies
  \[
     \tau_k\le C_A R\ln(2+\rho/\gamma+1/r)\quad (d<1).
  \tag{2}
  \]
  For \(d\ge1\) the \(1/r\) term is simply absent. In particular for every fixed \(r_0>0\), all moving systems admitting (1) with \(r\ge r_0\) have \(M_1=O(\gamma)\Rightarrow\tau_k=O_{r_0,A}(R)\), for **all** original unit query directions and without any jet/nondegeneracy analysis. Equation (2) also gives the bare-mean cost \(O_A(R[1+M_1/\gamma]\ln(2+1/r))\) for arbitrary positive r, so this is a controlled but possibly growing ratio outside the noncollapse regime.
- In the genuinely collapsing remaining case, the proof below provides actual subgroups where either all directions are already controlled at logarithmic pointwise cost, or a single specified component ratio bounds that cost. This may include original query directions far more transverse than the full angular near-normal cone from T2060; nevertheless not every direction falls into it.

The two existing analytic inputs are main `11-uniform.tex`, Lemma four-tubes: on each pointwise cutoff \(\delta_i\le\rho\) the stock is covered by at most four actual affine line tubes of radius \(O(\sqrt\rho)\); and main `11-paired.tex`, whose spherical diameter bound is \(O(R\ln(2+D^2/\gamma))\) on a stock of actual diameter D. Both are uniform in the moving equations and preserve all original separated query labels.

## 2. Actual tube geometry and a uniform easy branch even as the plane collapses

Fix one pointwise layer, write \(w=B\sqrt\rho\) for the four-tube radius with a fixed sufficiently large constant B. Assign overlapping tubes disjoint label groups arbitrarily. For large \(\rho\) bounded below, the main sphere-diameter estimate is already \(O(R\ln(2+\rho/\gamma))\); we may take \(w\) smaller than any fixed absolute constant required below. If \(d\ge1\), then \(\|x_i-n_0\|^2=2(1-n_0\cdot x_i)\le2A\rho\); thus the spherical paired-projection bound suffices. For \(d<1\) and \(r\lesssim w\), use
\[
          \|x_i-n_0\|^2\le2(1-d)+2A\rho
                    \le 2r^2+2A\rho=O(w^2)
\]
and the same argument. We therefore assume \(w\le\eta r\) for a sufficiently small fixed \(\eta>0\), depending only on A,B. Changing the constant implicit in the previous easy branch provides exactly this separation.

Rotate coordinates for one actual line tube to \((t,y_1,y_2,h)\), where its line is \((t,0,0,d_\ell)\), \(d_\ell\ge0\). The true sites satisfy
\[
  |y|^2=y_1^2+y_2^2\le w^2,\qquad |h-d_\ell|\le w,\qquad
                         t^2+|y|^2+h^2=1.
\tag{3}
\]
If \(d_\ell\le1/2\), split by sign of the actual t key. For small w the absolute t values are bounded below on these groups. The sphere equation and \(|h_i-h_j|\le2w\), \(|y_i|^2\le w^2\), then give \(|t_i-t_j|=O(w)\) on each sign group. Every coordinate has span \(O(w)\); the diameter \(O(\sqrt\rho)\) yields logarithmic cost by paired projection.

Otherwise \(d_\ell>1/2\), so \(h\ge1/4\). Set \(g(t)=\sqrt{1-t^2}\). The whole actual t interval is in the fixed smooth band \(g\ge1/4\); by (3),
\[
     0\le g(t)-h=\frac{|y|^2}{g(t)+h}\le2w^2=O(\rho).
\tag{4}
\]
Also \(g'\) is bounded and \(1\le -g''(t)=(1-t^2)^{-3/2}\le64\). This exact smooth radial relation is a consequence of the actual tube and sphere, not an approximation assumed from jets.

Write the physical affine normal in this rotated frame as \((n_t,\mathbf n_y,n_h)\). Put \(s_y=\|\mathbf n_y\|\). We first resolve **all directions, even for arbitrarily small r**, if \(s_y\le r/4\). For each true site define its ideal circle point \(x'=(t,0,0,g(t))\). From (1), (3),(4),
\[
   |n_0\cdot x'-d|\le C_A\rho+s_y w .
\]
Under \(w\le\eta r,\ s_y\le r/4\), this is at most \(r^2/8\) by taking \(\eta\) appropriately small. Since \(x'\) is a unit sphere point, the norm of the tangent component of \(n_0\) at \(x'\) is at least
\(\sqrt{1-(d+r^2/8)^2}\ge c r\), in fact more than \(r/2\) (use \(d\le1\)). Its tangent basis is the two y-axis vectors and the true circle tangent \((g(t),0,0,-t)\). As \(s_y\le r/4\), the latter component has magnitude at least a fixed multiple of r. Therefore the affine-row curve
\[
                     F(t)=n_t t+n_h g(t)
\]
has
\[
                    |F'(t)|=|n_t g(t)-n_h t|/g(t)\ge c' r
\tag{5}
\]
at every actual key. The derivative \(F'\) is monotone on the whole band because \(F''=n_h g''\) has a constant weak sign. Split the actual labels into the two possible derivative-sign classes. Between any two actual keys in the same class, the whole intermediate interval has derivative of that sign and magnitude at least \(c'r\): both endpoint bounds and monotonicity give the conclusion, even if somewhere outside that class the derivative changes sign. In a same-sign group, (1),(4) also give
\[
       |F(t_i)-F(t_j)|\le 2C_A\rho+2s_yw=O(rw)
\]
using \(w\lesssim r\). The mean value theorem and (5) yield \(|t_i-t_j|=O(w)\), hence actual diameter \(O(w)\) using the other coordinates in (3),(4). Main paired projection gives \(O(R\ln(2+\rho/\gamma))\) there for every physical query direction, with fixed constants independent of r. No claim is made of a derivative bound between opposite-sign branches; the splitting is essential.

## 3. The remaining tube-local chord geometry

We are left with \(s_y>r/4\) in the radial band \(h\ge1/4\). Rotate the two y axes so that the affine-row transverse component is purely the first key \(y_1\), coefficient \(s_y>0\). Define the two actual residual ordinates
\[
        H_1=h-g(t),\qquad
        H_2=n_t t+s_y y_1+n_h h-d .
\]
Their magnitudes are \(O_A(\rho)\) by (1),(4), and both are fixed actual data. For any original unit query normal \(q=(q_t,q_1,q_2,q_h)\) and threshold \(b\), elimination by the exact expression for \(H_2\) gives the true score
\[
 q\cdot x-b
       = A' t+B'y_2+C' g(t)+C'H_1+D'H_2+K'
\tag{6}
\]
with
\[
 D'=q_1/s_y,\quad
 C'=q_h-D'n_h,\quad A'=q_t-D'n_t,\quad
 B'=q_2,\quad K'=D'd-b .
\tag{7}
\]
No point, linear ordinate, or margin is moved in this identity: \(y_2\) is the remaining actual base ordinate, and the radial correction H1 is evaluated at the original point. For every query satisfying the **single component bound**
\[
                         |q_1|\le K s_y
\tag{8}
\]
the two residual coefficients \(C',D'\) are bounded by \(1+K\). The other original normal components are unrestricted (beyond unit length). Use the actual score representation (6) on true projected curve \((t,-g(t))\), which has uniform comparable strictly positive curvature by (4); reverse the sign of the curvature coefficient accordingly.

The chord theorem of the K3 all-direction curvature packet applies verbatim to two bounded residual ordinates instead of one, by its original T3515 proof. Explicitly, at a convex crossing the actual T and curve-value terms cancel and leave the free Q difference plus the bounded two-coordinate noise dot product. Two same-sign B queries require the L1 difference of the interpolated two-noise vectors to be at least twice the margin after the fixed coefficient normalization. Color both noise coordinates of both endpoints by margin-width bins, with the sign class, giving \(O((1+(1+K)\rho/\gamma)^4)\) colors. The comparable chord-gap inequalities yield the same bounded crossing clique estimate as in the K3 theorem, including all arbitrarily unequal key gaps. The hereditary two-trace count, shallow co-hit packing and representative repairs then give local cost
\[
                O_A\!\left(R_{\rm local}
                              \ln(2+(1+K)\rho/\gamma)\right).
\tag{9}
\]
Repeated t keys with the same genuine g(t) may be slightly perturbed along this known uniformly curved graph while keeping \(y_2,H_1,H_2\) fixed in the exact score representation. A finite original witness bank has strict positive margin, so this analytic device preserves every original label sign at half-margin, as in T3515; it does not replace any physical label or assume distinct actual coordinates.

For any noncollapsed r at least a fixed \(r_0>0\), (8) holds for **every** unit q using \(K\le4/r_0\). More generally for a given r>0, all queries satisfy it with \(K=4/r\). This gives (2) after joining the bounded number of line-tube and derivative-sign groups with equal absolute threshold shares. Empty or underpopulated groups may be skipped, and using ceilings for all actual cardinal thresholds or taking all labels at a subunit threshold has the usual strict-sum argument.

For the first mean, split in bands with \(\rho=2^j\gamma\) (and the baseline \(\rho=\gamma\)). Use positive absolute threshold shares proportional to \(2^{-j/2}\) summing to one across nonempty bands, or less than one on that finite set. There are a bounded number of local tube groups per layer. Equation (2) gives total cost
\[
       O_A\left(
            \frac{\ln(2+1/r)}{k}\sum_j n_j2^j\right)
       \le C_A\ln(2+1/r)\frac{n+2\sum_i\delta_i/\gamma}{k},
\]
since \((1+j)2^{-j/2}\) is bounded. For \(d\ge1\) no ratio factor is needed. In particular fixed noncollapse \(r\ge r_0\) proves the uniform linear q=1 endpoint across **all moving systems** with such normalized affine row, without any restriction on limiting rank-four compression or finite jet type.

On genuinely collapsing tubes, the same local argument proves (9) for any bounded \(K\), even as \(r\to0\). Condition (8) is not the previous near-normal cone: for example a query can have a constant tangential coefficient along t or \(y_2\) and zero or order-r component along \(y_1\), so it can be very far from near-normal yet still qualifies. If every heavy original trace has a portion above its allocated threshold in a tube/layer where it meets the favorable direction hypothesis, the resulting bounded-cost local nets cover those traces. We do not assert this for traces whose heavy portions lie only in the remaining unfavorable tube groups. The sole remaining issue of this proof is actual low-residual collapsed plane layers with \(s_y>r/4\) and query directions where \(|q_1|/s_y\) is unbounded. Thus this shortcut does not reclassify all moving strata as solved.

## 4. Independent actual-sphere replay

The replay uses the true four-space and full-sphere rational charts of the previous K3 packet, on twelve genuine stocks. Four are noncollapsed (\(r=1,d=0\)); their plane normal is the first transverse ordinate in a line tangent at the current sphere anchor. Four have explicitly collapsing rational r with \(s_y=r\), and the line axis is the first normalized plane-sphere key; they are used for the favorable direction identity (6)–(8). The final four are the genuine same collapsing systems with the line axis chosen in the circle tangent carrying the plane normal's tangent component, so \(s_y=0, n_t=r\); their actual stock coordinates are correspondingly narrower and verify the derivative/squared-diameter branch. No abstract substitute for the moving equations is made.

Across 252 actual rational S³ labels the replay verifies their exact Gram projection residuals against the actual four-space, the true affine normal residual bounds, the literal actual tube distances and radial error inequalities. It checks \(g\le h+\rho\) by comparing the exact squares \((h+\rho)^2\) and \(1-t^2\) with positive h, so no floating square root is needed. There are 360 true physical separated query witnesses in the favorable branches and 7,560 exact score identities (6), including 135 genuinely large-transverse favorable queries relative to the collapsing radius. Each threshold is strictly between distinct actual raw score values, so the replay is not merely testing a constant whole-stock query. The derivative branch has 840 exact physical squared-distance checks; actual tangent component bounds are validated in these rational stocks. The analytic proof, not these chosen stocks, applies to arbitrary actual line-tube and plane configurations.

This establishes a clean new direct all-noncollapsed geometric proof and singles out a smaller local unfavorable direction family at the only remaining collapse. It is consistent with the earlier independently verified compact-away-from-full-firstjet proof, but requires none of its limit-stratum classifications. It does not make the already published global \(O(R\ln\ln R)\) bound linear in the remaining collapsed arbitrary-direction case.
