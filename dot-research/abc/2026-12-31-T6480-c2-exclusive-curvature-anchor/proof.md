# C2: true competitor misses give precision-free curvature-anchor affine witnesses at every scale

## 1. Main actual-ball incidence theorem

Let P be a finite stock of N distinct real labelled points in three dimensions. Every actual open-ball row \(B_i\) has at most K stock hits; each distinct stock-label pair belongs to at most λ rows. Fix any ε>0 and \(\rho>0\). There is a constant \(L_{\varepsilon,\rho}\) such that the number M of rows having the following property satisfies
\[
                         M\le C_{\varepsilon,\rho}\lambda N^{1+\varepsilon}(1+K)^2. \tag{1}
\]
The constants do not depend on ball radii, coordinate precision, row-line directions, spatial scale ratios, or relative curvature scales.

Each counted row i may choose any real axis-parallel physical cube \(Q_i\) of positive side \(\ell_i\), and one of the six signed orthogonal coordinate axes as its z direction. Its center is sufficiently far on that side of the cube, e.g. \(c_{i,z}-(Q_i\text{ center})_z\ge4\ell_i\). There are at least \(L_{\varepsilon,\rho}\) marked actual labels \(S_i\subseteq B_i\cap Q_i\). For every p∈S_i and every different row j using the same signed z direction which also marks p, whenever needed there exists a convex combination of true labels of \(B_i\setminus B_j\), excluding p, whose orthogonal xy-projection barycenter is exactly X(p) and whose full Euclidean squared variance is
\[
                              \sum_\ell \omega_\ell\|q_\ell-p\|^2\ge\rho^2\ell_i^2. \tag{2}
\]
The projecting convex combination is allowed to use original real hits outside the marked set and outside the chosen cube, and it may depend on the competitor. In particular its labels must be genuine **misses of the full actual competing ball**, not merely unmarked labels there. It suffices that (2) be available for a competitor with minimum curvature among the rows marking p in each group used below. The stronger all-competitor condition is simple and intrinsic and survives grouping.

A concrete sufficient case is exact collinear projected marked labels in row-specific directions, with a mark p having true competitor-exclusive left/right points at projected distances at least \(\rho\ell_i\) from it. The unique two-point convex combination matching the projection p has projected squared variance equal to the product of the opposite distances, and thus satisfies (2). A uniform actual overlap bound and enough bracket choices surviving deletion give the same sufficient property. More generally robust interior projected 2D barycentric combinations are allowed. **No near-collinear approximation is made in (2).**

There is no shallow-power hypothesis in the main theorem. No absolute or relative slope-span \(L_p\) compatibility is required, nor common curvature bins or a common projection q-code. The exponent can be made arbitrarily close to one. In the original low-codegree logarithmic-richness setting \(K=O(\log N)\), λ fixed, it excludes any polynomially superlinear family in this exact-projected-bracketing geometry.

The proof achieves this by constructing an actual local affine subtrace after a row-independent curvature change on each canonical stock; the pointwise margin for that change is supplied by genuine competitor misses. It is not an assumption that all row traces are affine globally.

## 2. Exact pointwise curvature-gap margin from actual exclusive convex combinations

First suppose all rows under consideration share one normalized actual Euclidean coordinate cube in [-1,1]³ and a positive z center direction with \(c_{i,z}\ge3\). Put \(\kappa_i=1/(2c_{i,z})>0\), and define raw power \(g_i(u)=R_i^2-\|u-c_i\|^2\) and the normalized true score \(f_i=\kappa_i g_i\). Its z coefficient is exactly one.

Fix p marked in two rows i,j. Take the actual i-only combination promised against j, matching the projected barycenter X(p), with physical variance \(V=\sum\omega_\ell\|q_\ell-p\|^2\ge\rho^2\) in the normalized coordinates. This combination's heights and full locations need not be inside the normalized cube; only p and the row centers' vertical side matter. Let \(h=\sum\omega_\ell(z(q_\ell)-z(p))\) and
\[
                         \widehat\kappa_i(p)=1/[2(c_{i,z}-z(p))]
                                       =\kappa_i/(1-2\kappa_i z(p)).
\]
The true weighted power identity (horizontal terms cancel exactly) gives
\[
 \begin{aligned}
  \sum\omega_\ell g_i(q_\ell)&=g_i(p)+2(c_{i,z}-z(p))h-V>0,\\
  \sum\omega_\ell g_j(q_\ell)&=g_j(p)+2(c_{j,z}-z(p))h-V\le0 .
 \end{aligned}
\]
The first strict sign holds because every combined real label is an actual open-ball hit of i; the second because every such label is an actual miss of j. Both center coefficients are strictly positive. Hence
\[
       \widehat\kappa_i(p)(V-g_i(p))<h
              \le\widehat\kappa_j(p)(V-g_j(p)).
\]
Since p is also an actual hit in j, \(g_j(p)>0\). For \(\kappa_i\ge\kappa_j\), monotonicity of \(\widehat\kappa(p)\) and the exact denominator identity yield
\[
\begin{aligned}
 f_i(p)&>(1-2\kappa_i z(p))(\widehat\kappa_i(p)-\widehat\kappa_j(p))V\\
       &=\frac{\kappa_i-\kappa_j}{1-2\kappa_j z(p)}\,V
        \ge \tfrac12(\kappa_i-\kappa_j)\rho^2 .                 \tag{3}
\end{aligned}
\]
We dropped the strictly positive term from j's power, and used \(\kappa_j\le1/6, |z(p)|\le1\) in the final denominator bound. The curvature ordering is important: the larger κ corresponds to a smaller positive vertical center distance and obtains the positive flattening margin against the smallest κ. If the two κ values tie, the right side is zero and the original strict hit is retained. No shallow assumption about f at the endpoints or p entered (3). In particular translating the power expansion to the actual p avoids an unjustified replacement of a global squared norm by the centered Euclidean variance.

## 3. A fixed per-label curvature anchor and a canonical stock group

Within the common-cube group take the stock of the original marked labels (or all labels with an arbitrary anchor assigned to unmarked labels). For every marked p set the deterministic lower anchor
\[
                \ell(p)=\min\{\kappa_j:p\in S_j
                                      \text{ in this group}\}.
\]
The minimum is attained as the group finite. Every row i marking p has \(\ell(p)\le\kappa_i\). If strict, choose the true minimum row j in (3). If equality, the strict original score suffices. Consequently in all cases
\[
                           f_i(p)>\tfrac12(\kappa_i-\ell(p))\rho^2. \tag{4}
\]
This inequality uses the original complete marked candidate set of the group, **before** selecting any canonical stock or local subcube. The proof of (4) has already deleted any shared marks needed to choose exclusive real witnesses; their actual full-trace miss relation is never changed by later grouping, and the witnesses themselves need not be retained in the canonical stock.

Use a one-dimensional high-arity rank canonical library on the fixed arbitrary real anchor values \(\ell(p)\), retaining labels with equal anchors in tied rank order. For any desired exponent θ>0, choose branching \(\lceil N^{\theta/2}\rceil\) (at least two). By the same rank-tree argument as earlier, any anchor prefix \(\{\ell(p)\le\kappa_i\}\) splits into at most \(D_\theta=O_\theta(1)\) disjoint canonical stocks, with total library mass ≤\(C_\theta N^{1+\theta}\). Every original row mark belongs to this exact prefix. Choose one constituent stock U retaining at least \(1/D_\theta\) of the row's marks, and set the **fixed group** curvature
\[
                               \kappa'_U=\max_{p\in U}\ell(p).
\]
Every row assigned U satisfies \(\ell(p)\le\kappa'_U\le\kappa_i\) on its retained marks because U is genuinely contained in its anchor prefix. Thus (4) implies
\[
                           f_i(p)>\tfrac12(\kappa_i-\kappa'_U)\rho^2. \tag{5}
\]
No private grouping scale, absolute curvature-bin identity, row-dependent feature coordinates, or fine numeric margin code has to be transmitted. The scalar anchor is fixed at each actual label, and group identity by rank stock does not alter true hit membership.

## 4. Re-center correctly and obtain a common 3D affine witness

Partition the common normalized cube into a fixed number \(C_\rho\) of disjoint axis subboxes of side at most \(\rho/8\) (choose a smaller size also ≤1). Use deterministic half-open internal boundaries. Choose one subbox \(Q'\) retaining at least \(1/C_\rho\) of the already U-retained marks. Let its geometric center be \(u_0\), and \(r_Q^2=\max_{u\in Q'}\|u-u_0\|^2\le\rho^2/32\). Set \(v=u-u_0\).

Translation changes the positive normalized curvature to
\[
     \kappa_i^Q=\frac{\kappa_i}{1-2\kappa_i z_0},\qquad
     \kappa_U^Q=\frac{\kappa'_U}{1-2\kappa'_U z_0}.
\]
This re-centering is essential for a **three-dimensional** common feature map; simply subtracting the centered quadratic from the original f while leaving its z normalization unchanged could leave the wrong quadratic coefficient. Both transformations are increasing on the relevant interval, so \(\Delta_Q=\kappa_i^Q-\kappa_U^Q\ge0\). Exact algebra gives
\[
        \Delta_Q=\frac{\kappa_i-\kappa'_U}
              {(1-2\kappa_i z_0)(1-2\kappa'_U z_0)}
                       \le4(\kappa_i-\kappa'_U).
\]
Let \(F_i(v)=f_i(u)/(1-2\kappa_i z_0)\), the actual normalized true score in centered coordinates. Equation (5) and denominator bounds imply, for every retained mark,
\[
                         F_i(v)>\Delta_Q\rho^2/16.
\]
If Δ_Q=0 this remains a strict original hit because f_i(p)>0.

Define
\[
       H_i(v)=F_i(v)+\Delta_Q\|v\|^2-\Delta_Q r_Q^2 .
\]
For *all* original points in Q', \(H_i(v)\le F_i(v)\); hence its strict positive set on that subbox consists solely of genuine original ball hits, including unmarked and retained/deleted labels alike. Every retained mark in it has
\(H_i(v)> \Delta_Q(\rho^2/16-\rho^2/32)\ge0\), with strictness also when Δ_Q=0. In the fixed group feature coordinates
\[
                            \Phi_{U,Q'}(u)=(v_x,v_y,v_z-\kappa_U^Q\|v\|^2)
\]
the score H_i is an ordinary affine function of these three real coordinates: F_i has z coefficient one and quadratic coefficient −κ_i^Q, and adding Δ_Q Q leaves −κ_U^Q. The group feature map need not be proved injective; the shallow halfspace count permits distinct labelled points even if feature coordinates coincide.

Take \(S=U\cap Q'\), a canonical stock intersection. Every assigned row with at least \(D_\theta C_\rho+1\) original marked labels retains at least two actual hits in S, by pigeonhole at the two selections (choose a slightly larger integer constant if desired). Its witness trace
\[
                             T_i=S\cap\{H_i>0\}
\]
contains at least two distinct stock labels, at most K, and is a true subset of the original ball row. For fixed (U,Q'), distinct such shallow traces in the fixed three-dimensional features are \(O(|S|(1+K)^2)\), the standard shallow halfspace count proved in main note 44, formula (3) dimension three. Each particular witness trace can be assigned to at most λ original rows because all its rows truly contain the same two distinct labels. Sum over group stocks: splitting U into the disjoint subbox partition does not increase its total mass. Thus in one common normalized cube we get \(O_{\theta,\rho}(\lambda N^{1+\theta}(1+K)^2)\). This establishes precision-free counting at the shared-cube level, without using height entropy or row slope/curvature compatibility.

## 5. Eliminate arbitrary original physical cube scales

For the general theorem, use the earlier physical three-coordinate rank-box library with exponent θ. Split the bank into its six fixed signed-axis coordinate choices. For each row's arbitrary cube Q_i choose a canonical stock T⊂P∩Q_i containing a fraction ≥\(1/D'_\theta\) of its original marked labels; ratio depends only on θ. Select at least two by setting the original threshold sufficiently large. Let \(L_T>0\) be the side of the smallest axis-parallel cube centered at T's coordinate bounding-box midpoint that encloses T. It is positive because the retained marked labels are distinct physical points and \(L_T\le\ell_i\). Normalize the group T by translating this midpoint and dividing all spatial coordinates by \(L_T\), in the common signed-axis frame. The stock lies in [-1,1]³. Its normalized ball centers have \(c_z\ge3\): the group midpoint lies within Q_i and the original center displacement ≥\(4\ell_i\), so after translation and scale it is at least \(3.5\ell_i/L_T\ge3.5\) on that axis.

A positive uniform spatial scale and orthogonal frame preserve exact projected barycenter matching and actual miss/hit identities. Every originally valid competitor-exclusive combination for a retained p still has squared variance ≥\(\rho^2\ell_i^2/L_T^2\ge\rho^2\) in group coordinates. Its endpoints may remain outside T or the normalized cube, which is permitted by §2. No lower bound on \(L_T/\ell_i\), no new dispersal hypothesis, no curvature-scale matching among rows and no spatial comb-depth bound are required.

Apply §§2–4 separately within each T group of original rows, with its own curvature anchor library and normalization. The outer physical rank-stock library has total mass \(O_\theta(N^{1+\theta})\). Thus
\[
 \sum_T O_{\theta,\rho}\lambda |T|^{1+\theta}(1+K)^2
      \le O_{\theta,\rho}\lambda N^{1+2\theta}(1+K)^2 .
\]
Use \(\theta=\varepsilon/2\), and take \(L_{\varepsilon,\rho}\) larger than the product of the physical, anchor and subbox decomposition constants to retain at least two marks per counted row. This proves (1) including arbitrary independently chosen local cube scales. There is no assumption that the group containing a row fixes its original cube's scale to within a bounded factor.

## 6. Exact versus near-line: scope and a further sufficient inequality

With an approximate horizontal bracketing combination whose projected displacement is \(u\ne0\), the true power identity includes \(2(c_{i,X}-X(p))\cdot u\) as well. Defining \(S_i(p)=(c_{i,X}-X(p))/(c_{i,z}-z(p))\), exact comparison now only yields
\[
 \widehat\kappa_i(p)g_i(p)-\widehat\kappa_j(p)g_j(p)
    >(\widehat\kappa_i(p)-\widehat\kappa_j(p))V-(S_i(p)-S_j(p))\cdot u .
\]
The error need not be dominated by the curvature gap; the actual control below makes the putative flattening lose a real hit. Thus (1) is not asserted for arbitrary near-collinear strips. A valid sufficient extension uses combinations for which the absolute rightmost error is at most a fixed fraction (say one half) of the first positive curvature-gap term when comparing with the minimum-curvature anchor; then the same proof works with smaller constants. This requires a genuine relative gap/error estimate for the particular competitors, not just an absolute thin strip or small coordinate error. Exact barycentric equality avoids the problem entirely.

This result covers actual exact projected-line middle rows with arbitrary continuous orientation and arbitrary row-specific scales if enough robust variance brackets exist against the real other traces. It addresses the true exclusivity difficulty in the previous reciprocal-comb controls. It does not establish such brackets for every extremely collapsed spatial comb, nor for projected points all lying on one side of their surrounding near-line chord.

## 7. Independent real sphere controls

The executable replay constructs two ordinary positive-z-center balls with normalized curvatures \(2^{-10}\) and \(2^{-1000}\), a ratio \(2^{990}\). Three distinct actual marks in a tiny neighborhood of the origin belong to both balls. The larger-curvature row has real exclusive projected left/right brackets, and the smaller-curvature row has real exclusive projected vertical brackets at each common mark. Small nearby actual misses are also included. The test directly verifies every true ball hit and miss on its 15 physical stock labels (30 real signs), six exact projected barycenters, twelve strict competitor-exclusive endpoint checks, six variance checks, and twelve centered power identities. The strict positive flattening margin at each larger-curvature marked incidence is checked numerically by exact rational arithmetic against its actual smaller-curvature anchor. Its original bracketing endpoints are all outside the later tiny canonical subbox, in accordance with the proof's permission; their genuine competitor miss signs were checked before stock selection.

The lower-anchor prefix is tested with all three shared marks. A non-origin subbox center is then used, deliberately exercising the curvature-denominator re-centering. For both rows the common actual three-dimensional transformed affine score identity is independently evaluated, including the difference-zero case of the smaller-curvature row with its extremely tiny positive true score. Eleven centered-curvature and common-affine identities, ten actual subbox subset signs, all six retained strict shared hits, and all three zero-gap strict identities pass. Actual nearby misses remain excluded.

Finally a separate two-ball bank has a genuinely shared shallow mark and actual exclusive opposite x-endpoints, but their matching-x convex combination has a small nonzero y-displacement. Its ten real ball signs are verified exactly. Dropping that displacement would produce the false margin inequality. Applying the unsupported exact-line flattening to that actual positive shared mark instead loses it (strict score becomes nonpositive). This is a concrete near-line counterexample to extrapolating the exact projected-barycenter method, not a counterexample to (1). The exact rank-library mass and true shallow halfspace counting interfaces are already independently checked/proved in the preceding packets.

All geometry signs in this replay use rational integers; no use of floating point to decide strict membership. The small physical bank is a local interface control, not an example meeting the pessimistic universal marker-count threshold of the theorem.
