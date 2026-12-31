# Linear-mesh quantitative diagonal trace rigidity and Lorentz condition lower bound

This sharpens the qualitative common normalization of 147–148/151. A sufficiently fine finite source mesh forces **linear** local projective feature error \(O(h)\), without assuming any bounded physical metric distortion or bounded target logarithmic scales. It gives a corresponding unavoidable condition scale \(\Omega(h^{-1/2})\) for such a high-accuracy homogeneous normalizer. Constants depend on fixed source calibration neighborhoods and the domain/compact examined. It is not a uniform finite-bit construction or a general C1/C2 strong-net closure.

## 1. Statement

Use the diagonal ellipsoid source family in R^m, m≥2, on connected open U, as in 151. The target physical dimension is its minimal ordinary ball dimension d=2m−1 and feature dimension L=2m+1. For any compact K⊂U there exist a compact \(K'\subset U\) containing K in its interior (and the finitely many needed calibration/overlap regions), constants C,h₀>0, such that the following holds.

Let P be any finite distinct original source stock in U with covering mesh
\[
                   \sup_{x\in K'}\min_{p\in P}|x-p|\le h<h_0 .
\]
Let \(X:P\to\mathbb R^{2m-1}\) be distinct actual physical sites exactly realizing every compact genuine diagonal source ellipsoid trace by ordinary actual balls. Then there is one invertible real homogeneous normalizing matrix N with positive first coordinate of \(NG(p)\) for every p∈P∩K and
\[
               \sup_{p\in P\cap K}
                 \left|\frac{NG(p)}{(NG(p))_0}-\phi(p)\right|
                           \le C h,                              \tag{1}
\]
where \(G(p)=(1,X(p),|X(p)|^2)\) and \(\phi(p)=(1,p_i,p_i^2)\). The constants are independent of the physical locations X and of h. No genericity of P, bounds on physical coordinates, or condition assumptions on the actual positive frame are required. The calibrating K' may be enlarged in advance to include any desired finite number of compact source regions inside U.

If K has been enlarged to include a fixed suitable polynomial calibration stock with its small neighborhoods, the common normalizer of (1) necessarily obeys
\[
                             \operatorname{cond}(N)\ge c h^{-1/2}
                                                                    \tag{2}
\]
for a fixed c>0 (Euclidean operator condition number), and its inverse Lorentz pullback after opnorm normalization lies within O(h) of the **nonnegative** diagonal-relations pencil. More generally this lower bound holds for any normalizer achieving O(h) dehomogeneous source feature error on that calibration bank. It is a lower bound on such a coordinate recovery condition scale, not a standalone upper/lower finite coordinate bit bound.

The proof is quantitative in the small h regime with geometric constants. Some h₀ bounds in the scalar no-divergence step are obtained by compactness, not explicit numerical universal constants.

## 2. From source fill to uniformly dense local ratio coordinates

Use the finite positive frame and seven-role-in-2D, now L+2-role, neighborhoods of 147–148/151. Choose their ideal anchors and probe patch in an open compactly contained region. Shrink the patch to avoid all L−1-anchor hyperplanes, coordinate sign changes and ratios to zero/one, and choose independent pairs of nonconstant source log ratio coordinates as in 151. Their smooth ideal source functions \((s(x),t(x))\) have rank two at the prescribed central point. Fix a small 2D source slice in this neighborhood on which that pair map is locally invertible onto a rectangle containing larger central compact coordinate rectangles. For m>2 fix the other m−2 local coordinates by the submersion/inverse-function argument. Arrange that all these reference points and small neighborhoods of the slice lie in K'.

Choose actual anchor labels within h of each distinct ideal anchor, possible by fill; for h small they lie in the correct disjoint roles and are still generic among themselves. Their source basis inverse and extra-anchor coordinates differ by O(h) from the fixed ideal ones (the ideal basis invertible and its extra coordinates nonzero). Therefore the actual source log ratio functions in the probe patch differ from their respective ideal smooth functions by O(h), with uniformly bounded first derivatives on the fixed compact subpatch. This follows directly from the rational basis-coordinate expressions, their denominators bounded away from zero, and smooth logarithm on the fixed sign branches.

Consequently there is a constant C₀ such that for every desired point in the chosen central pair-coordinate rectangle, there is an original actual sample in the probe role whose actual pair coordinates differ from it by at most C₀ h. Indeed take its ideal inverse point on the fixed slice, choose an actual label within h, and use the uniform source Lipschitz and anchor perturbation bounds. We only need this uniform sample-fill estimate over fixed compact interior rectangles, with room for inward perturbations of test endpoints. The same estimate holds for the second-web pair coordinates \(g_{\sigma}(s),g_{\tau}(t)\): on these fixed compact source sign branches the functions and their inverses are smooth with bounded derivatives, so the transformed rectangles have comparable fill estimates.

All actual target scalar orders are the exact two webs of 147–148, allowing arbitrary target values and source ties. The proof uses strict finite L-label restrictions and positive frame signs as in 148, so it applies unchanged to the whole original P, not a generic thin sample.

## 3. Quantitative two-coordinate order lemma: linear affine recovery

We separately prove a finite sampled-order statement. Suppose a set of actual samples has coordinate-fill at most δ in a fixed compactly contained rectangle of \((s,t)\) values, with room in a larger such rectangle; here δ=C₀h. It assigns real values f(p),g(p) satisfying exact implications of strict orders for s,t,s−t into f,g,f−g, respectively. At source ties no equality is assumed. Then on smaller central compact rectangles, there is an arbitrary positive common scale a and offsets b,c such that
\[
                      f(p)=a\,s(p)+b+O(a\delta),\qquad
                      g(p)=a\,t(p)+c+O(a\delta)                    \tag{2}
\]
uniformly at actual samples there. The constants depend only on the fixed rectangle dimensions/margins, not on target data, and a is not a priori bounded.

As in 147/148 form monotone step extensions
\[
        F(s)=\max_{p:s(p)\le s} f(p),\qquad
        G(t)=\max_{p:t(p)\le t} g(p)
\]
from the actual probe-role samples (possibly extending beyond the central rectangles). They are well defined on the inner intervals by fill. Strict source ties do not cause difficulties. For any actual sample with coordinate s in such an interval,
\[
                  F(s-\eta)\le f(p)\le F(s+\eta)\qquad(\eta>0)   \tag{3}
\]
where endpoints stay in the interval, from strict orders on all smaller coordinates and the max property. There is no need for equality at the sample's own coordinate.

### Uniform unequal-length increment comparison

For some fixed large constant C₁, if two positive interval lengths satisfy
\(a_2-a_1>b_2-b_1+C_1\delta\), with all four endpoints a fixed margin inside the filled coordinate rectangle, then
\[
                      F(a_2)-F(a_1)\ge G(b_2)-G(b_1).             \tag{4}
\]
To prove, choose one actual sample p within δ of \((a_2-2\delta,b_2+2\delta)\) and one q within δ of \((a_1+2\delta,b_1-2\delta)\); coordinate errors can be bounded by δ in sup norm after changing constants. These strict inward inequalities give
\(s(p)<a_2,t(p)>b_2,s(q)>a_1,t(q)<b_1\), and the length margin (e.g. C₁>12) ensures \(s(p)-t(p)>s(q)-t(q)\). Exact order of difference gives \(f(p)-f(q)>g(p)-g(q)\). The strict separate orders and step maxima imply \(F(a_2)-F(a_1)\ge f(p)-f(q)\), \(g(p)-g(q)\ge G(b_2)-G(b_1)\), proving (4). This is uniform over all endpoints with the stated room and length gap; source-coordinate ties elsewhere do not enter. The reverse comparison for a sufficiently longer G interval is analogous.

### Normalize and bound small increments

Fix central interval centers s₀,t₀ and a common positive half-length r, with several enlarged compact neighborhoods of these intervals still inside the filled rectangle. Put \(H=F(s_0+r)-F(s_0-r)>0\): fill gives actual strictly ordered s-values well inside the two endpoint positions, hence the strict target order makes this interval increment positive. Normalize both functions by H and subtract their respective center values, calling them \(\widetilde F,\widetilde G\). Their ranges on somewhat larger central intervals are uniformly O(1). Indeed partition any such G interval into finitely many intervals of length at most r, compare each by (4) to the F reference interval of length 2r (gap r≫δ), and obtain a bound on total G variation/H. Conversely partition F intervals into shorter fixed subintervals and compare with a fixed longer G interval already bounded. All constants are fixed by the chosen rectangle geometry.

For any interval of length at most \(C_2\delta\) of \(\widetilde F\) in one of the smaller central neighborhoods, compare it by (4) with every one of a collection of pairwise disjoint \(\widetilde G\) intervals of length \((C_2+C_1+1)\delta\) contained in a fixed larger interior coordinate interval. There are \(\Theta(1/\delta)\) such intervals for sufficiently small δ. The sum of their (nonnegative) increments is bounded by the uniform \(\widetilde G\) total variation O(1). Hence one of them has increment O(δ); (4) then bounds the original \(\widetilde F\) increment by O(δ). Interchange roles to obtain the same for \(\widetilde G\). Thus both normalized monotone step functions, including any jumps, have small-interval oscillations O(δ), for each fixed C₂.

### Equal-length increments, midpoint defect and the linear rate

Consider equal-length intervals of the two normalized functions lying in the central intervals, with margin to a larger neighborhood. Extend one interval's length by \((C_1+1)\delta\) inside that neighborhood; its added increment is O(δ) by the preceding estimate, and (4) compares the other exact-length interval to it. Reverse the roles to get the opposite bound. Therefore equal-length increments of \(\widetilde F,\widetilde G\) differ by at most O(δ), uniformly for lengths up to the fixed central interval length. In particular any two equal-length increments of one function differ by O(δ), by comparing both to one interval of that length in the other coordinate's sufficiently large central neighborhood.

The \(\widetilde F\) midpoint defect over the reference interval \([s_0-r,s_0+r]\) is therefore O(δ): the two half-interval increments from s to midpoint and midpoint to s' have equal length and differ at most O(δ). Subtract from \(\widetilde F\) the linear chord between the two reference endpoints and rescale that source interval to [0,1]. The difference \(J\) is bounded, has J(0)=J(1)=0 and midpoint defect \(\le C_3\delta\), in absolute value. For x∈[0,1/2] use the midpoint of 0 and 2x to get
\[
                         |J(x)-J(2x)/2|\le C_3\delta,
\]
and for x∈[1/2,1] use midpoint of \(2x-1\) and 1. Iterate the corresponding doubling map: after k steps the remaining bounded term has coefficient \(2^{-k}\), and the accumulated defects sum to at most \(C_3\delta\sum_{j\ge0}2^{-j}=2C_3\delta\). Taking k→∞ gives the uniform **linear** deviation bound \(\|J\|_\infty\le2C_3\delta\). No differentiability or continuity of the actual step functions is used in this argument.

Because the reference F endpoint increment/H is exactly one, and its value at s₀ is zero, it follows that
\(\widetilde F(s)=(s-s_0)/(2r)+O(\delta)\) throughout the reference interval. The total \(\widetilde G\) increment over \([t_0-r,t_0+r]\) differs by O(δ) from one by the equal-length comparison, and its own midpoint defect gives the same affine approximation \(\widetilde G(t)=(t-t_0)/(2r)+O(\delta)\) there. Finally use actual sample bounds (3) with η=δ, the small-interval oscillation estimate, and a slightly smaller interior interval. Thus the actual sample outputs obey these same affine normalized formulas. Taking \(a=H/(2r)\) and undoing the center subtractions proves (2). This gives O(δ), not a slower accumulated grid-step error. It is a deterministic finite ordinal comparison lemma.

## 4. The second order web forces identity on the same linear scale

For a fixed independent pair of source log ratio coordinates, apply §3 to its first web and to the second pair of transformed coordinates \(g_{\sigma_i}(s),g_{\sigma_j}(t)\) from 147/151. The latter source fills are O(h) on fixed rectangles by §2. Restrict the common source region so both affine approximations hold on inner compact rectangles. For each of the two coordinates, writing its source scalar as s and its actual target log scalar as T, the two conclusions are
\[
        T=a s+b+O(ah),\quad a>0,\qquad
        g_\sigma(T)=c g_\sigma(s)+d+O(ch),\quad c>0,               \tag{5}
\]
with each pair sharing its own scale. Source signs σ and (for σ=+) the branch sign of s are fixed on these intervals, and the actual target has that same allowed branch.

First, for all sufficiently small h the scalar parameters from the first relation are bounded and uniformly near a=1,b=0. This follows by a compactness argument using the precise scalar double-web rigidity already proved in 147 §5, not an additional assumption. If, for a fixed small closeness neighborhood of (1,0), there were arbitrarily small meshes h with some parameters outside it, choose those configurations as a sequence h_n→0. The affine approximations (5), even with arbitrary unknown scales, imply exactly the normalized transformed increment ratios (6) of 147 on every fixed scalar triple, by source fill and positive scales. Its full case analysis excludes slopes tending to 0/∞, finite positive slopes with diverging offsets and all nonidentity finite affine shapes, giving a→1,b→0 for that sequence, contradiction. This local scalar proof does not require the whole P_n outside the calibration patch to become dense; its hypotheses are only the actual pair-coordinate sample fill and strict scalar orders in this fixed rectangle. Thus a uniform sufficiently small geometric h₀ exists so these parameters lie in any specified small fixed neighborhood of identity. In it the relevant \(g_\sigma\) evaluations lie on a fixed compact smooth branch and its derivative nonzero; the hidden O(ah) becomes O(h).

To quantify the parameter recovery, choose four distinct fixed scalar positions \(s_1<s_2<s_3<s_4\) in the inner interval, with the evaluation rows of the four functions
\[
                         1,\quad g_\sigma(s),\quad
                                   g_\sigma'(s),\quad s g_\sigma'(s)
\]
linearly independent on these positions. Such a choice exists on any nonempty open branch interval. To prove function independence, suppose
\((A s+B)g_\sigma'(s)+C g_\sigma(s)+D=0\) identically there. Differentiate and divide by the nonzero derivative:
\[
                (A s+B)\frac{g_\sigma''}{g_\sigma'}+A+C=0.
\]
Using \(g_\sigma''/g_\sigma'=-1/(\sigma e^s-1)\), this is
\(A s+B=(A+C)(\sigma e^s-1)\). An affine polynomial cannot equal a nonzero exponential combination on an open interval, so A+C=0, A=B=0, then C=D=0. Therefore the four functions are independent, and one may choose evaluation points successively spanning their four-dimensional value space.

For parameters (a,b) near identity define the two normalized shape coordinates
\[
       R_k(a,b)=
        \frac{g_\sigma(a s_k+b)-g_\sigma(a s_1+b)}
             {g_\sigma(a s_4+b)-g_\sigma(a s_1+b)},\quad k=2,3.
\]
The denominator is nonzero near identity. At (1,0) the Jacobian of the pair R=(R₂,R₃) with respect to a,b is invertible: if a parameter derivative direction has both normalized derivatives zero, the four derivatives of the unnormalized g-values, \((\dot a s_\ell+\dot b) g_\sigma'(s_\ell)\), must lie in the span of the constant vector and \((g_\sigma(s_\ell))_{\ell=1}^4\). The independent four evaluation columns just proved force \(\dot a=\dot b=0\). Thus local inverse function theorem, or the first derivative Taylor lower singular value estimate, supplies a fixed neighborhood of identity on which
\[
                  |a-1|+|b|\le C_4 |R(a,b)-R(1,0)|.              \tag{6}
\]
The preceding qualitative compactness assures all sufficiently fine exact configurations lie in this neighborhood.

Choose actual labels with pair source coordinates within O(h) of each \((s_\ell,t_0)\) for a fixed other coordinate t₀ in the inner rectangle; they exist by the fill estimate of §2. For these labels (5) with bounded a,b gives actual \(T_\ell=a s_\ell+b+O(h)\). Because gσ is smooth on the now fixed branch, their actual transformed values differ by O(h) from \(g_\sigma(a s_\ell+b)\). Their normalized actual shape ratios using the first and fourth such values therefore differ by O(h) from R(a,b), since their denominator is bounded away from zero near identity. On the other hand the second relation of (5) makes the same normalized shape ratios differ by O(h) from
\[
       \frac{g_\sigma(s_k)-g_\sigma(s_1)}
               {g_\sigma(s_4)-g_\sigma(s_1)}=R_k(1,0):
\]
its common scale c cancels, offsets cancel, the actual source coordinate errors are O(h), and the limiting normalized denominator is nonzero. This argument does not require an a priori bound on c. Hence \(R(a,b)-R(1,0)=O(h)\), and (6) yields
\[
                               |a-1|+|b|=O(h).
\]
Substitute in (5)'s first equation to obtain \(|T-s|=O(h)\) uniformly over the inner sampled coordinate interval. Repeat for the other member of the first pair and each of the finitely many independent pairs covering source coordinates.

All differentiations here are of explicit smooth scalar shapes and the finite two-parameter analytic map R, not of the arbitrary unknown finite physical maps or target ordinal functions.

## 5. Quantitative local projective recovery and globalization

For every fixed role calibration the source signed ratios are bounded in magnitude and bounded away from zero on the small compact sign patch. Exact target signs match. From §4 each target log ratio differs by O(h) from its actual source log ratio, hence the unlogged normalized coordinate ratios \(v_i/v_L\) differ by O(h) from \(u_i/u_L\). The actual source basis matrix and sixth/extra-anchor normalization coefficients remain uniformly bounded and well-conditioned because their ideal references are fixed generic. In particular \(u_L\) stays bounded away from zero in magnitude. Thus on the small probe patch in source feature coordinates
\[
                    M^{-1}G/v_L=A/u_L+O(h)
\]
with \(M\) its positive actual frame. Dehomogenizing (first coordinate uniformly bounded nonzero in that scale) gives \(\phi+O(h)\) uniformly on those actual labels, after the harmless square-coordinate permutation, and the actual leading homogeneous denominator is positive by the matching \(v_L/u_L\) signs. Constants depend on this fixed calibration.

As in the proof of 147/151, prototype axis-affine source transformations give such fixed calibrations around any prescribed source point in U. Fix finitely many local neighborhoods covering K, and for each choose finitely many overlapping calibration neighborhoods along a compact source path connecting it to one base neighborhood. Choose the compact K' in the theorem with interior containing all reference anchors, coordinate slices, their needed small neighborhoods, and the finite overlap frame locations. This is possible since the number is finite and all are compactly inside U. For a stock of mesh h on K', every local calibration proof applies with its fixed constants.

For two overlapping local normalizers, pick L+1 fixed generic overlap frame points with their actual representatives within h. The local O(h) recovery at those actual labels gives each of the two dehomogeneous frame bases and their extra ray O(h)-close to the same fixed ideal frame. Relative projective matrix has representative
\(V\operatorname{diag}(\beta/\alpha)U^{-1}=I+O(h)\)
by the explicit projective-frame formula; all ideal inverse matrices and extra coefficients are nondegenerate fixed, so this estimate follows from ordinary finite-dimensional matrix perturbation and Lipschitz quotients near nonzero denominators. Its scalar orientation is positive because both local denominators are positive at an overlapping actual label. Its inverse is also \(I+O(h)\); dehomogeneously applying this to any bounded near-\(\phi\) vector changes it by O(h) on fixed compact regions.

Compose along the finitely many fixed overlap chains; the relative actual projectivities differ by O_K(h) from identity (finite product, constants independent of h). Thus the base normalization gives the positive-denominator O_K(h) recovery estimate on every original actual label of K. This proves (1). The proof chooses one common N for that finite stock and target compact K, not a separate N per label or query.

## 6. Lorentz condition scale and nonnegative pencil degeneracy

Enlarge K and K' to include a fixed finite polynomial calibration set in a nonempty source open region. Choose finitely many ideal source points whose evaluation rows separate all polynomials in the finite-dimensional span of the pairwise source feature products except their known homogeneous quadratic relations. Such a calibration exists by independence of the distinct polynomial monomials on every open region: successively select evaluation rows outside the previous proper span. Equivalently evaluation of real symmetric L×L quadratic forms at these ideal \(\phi\)-vectors has kernel exactly the m-dimensional diagonal relation pencil of 151.

For the normalizer N from (1) let M=N⁻¹ and let \(\mathsf L\) be the fixed nonsingular symmetric matrix of the physical Lorentz form. Put
\[
                       Q=\frac{M^{\mathsf T}\mathsf L M}
                                      {\|M^{\mathsf T}\mathsf L M\|}.
\]
Its operator norm is one. At every actual calibrated label, the dehomogeneous vector \(\phi_h=NG/(NG)_0=\phi+O(h)\) is null for Q, since \(M\phi_h\) is a scalar multiple of the actual physical null G. Actual calibration labels lie within h of the fixed ideal positions, and φ is Lipschitz there. Thus evaluating Q at each corresponding ideal feature gives O(h), since its operator norm is one. By the fixed finite evaluation operator with kernel the pencil, distance from Q to that kernel is O(h) (on a fixed complementary space the evaluation map has a bounded inverse). Hence for some real pencil
\[
                 Q_0(z)=\sum_i\lambda_i(z_0z_{m+i}-z_i^2),
                               \qquad \|Q-Q_0\|\le C h.           \tag{7}
\]
Every such pencil is singular in L=2m+1 for m≥2, since its rank is at most m+2<2m+1. Taking a unit null vector for Q₀ gives \(\sigma_{\min}(Q)\le C h\). But the actual nonsingular Lorentz congruence obeys
\[
        \sigma_{\min}(Q)\ge
           \frac{\sigma_{\min}(\mathsf L)}{\|\mathsf L\|}
                                      \operatorname{cond}(M)^{-2}.
\]
This follows from multiplicativity lower bounds for minimum singular values in the numerator and submultiplicativity of the denominator norm. Thus \(\operatorname{cond}(N)=\operatorname{cond}(M)\ge c h^{-1/2}\), proving (2).

The coefficients in (7) can moreover be replaced by their nonnegative parts at the same O(h) cost. If some \(\lambda_i<0\), the pencil has one positive mixed-block eigenvalue of size \(\|\lambda\|/2\) (in the symmetric matrix convention) and a separate positive diagonal eigenvalue \(-\lambda_i\). On the two-dimensional positive subspace their minimum is at least \(|\lambda_i|/2\). If \(|\lambda_i|\) were greater than a sufficiently large multiple of h, the O(h) perturbation in (7) would leave Q positive on that two-dimensional subspace, impossible because the physical Lorentz congruence has positive index one. Thus every negative part is O(h); clamp them to obtain the nonnegative pencil without changing the order of the error.

## 7. Scope and controls

This is a quantitative homogeneous feature recovery theorem for fixed geometric calibration regions and exact ordinary-ball trace maps of the minimal diagonal family. Constants can deteriorate as those regions, chosen anchors or domain geometry degenerate. The small-mesh condition is a covering condition on a fixed enlarged compact K', not merely a large number of arbitrary source points. No quantitative assumption about target frame conditioning was used to bound the source-recovered error; the actual frame may be extremely ill-conditioned, as the lower bound illustrates. The theorem does not imply a universal short-bit exact lower-bound stock, the unrestricted C2 profile, a finite-time solver, or approximate trace stability.

The common ordinal-scale recovery is conceptually related to conjoint-measurement rigidity and finite order-type reconstruction; novelty is the genuine diagonal-ellipse/ordinary-ball geometry forcing both webs, the robust extreme-scale exclusion, and the linear-mesh quantitative conclusion in this setting. Relevant general ideas include Luce–Tukey's simultaneous conjoint measurement (1964) and Fishburn–Roberts' finite conjoint measurement (1988); projective order-type rigidity for other source configurations is a distinct nearby literature. We are not claiming general affine ordinal uniqueness itself is new.

Native controls check finite dense two-coordinate grids with tied outputs and exact strict order implications, uniform short/long increment comparisons, small-step and midpoint bounds, and certified nondegeneracy of four-position scalar shape Jacobians on both signed ratio branches using rational interval logarithm series. They replay actual thin physical feature maps and exact Lorentz pencil perturbations at decreasing thin scales, direct sphere powers, and explicit finite polynomial evaluation ranks; the actual positive role-frame and strict physical web controls are in 147/148/151. The theorem's adversarial geometric recovery and local compactness exclusions are proven above, not inferred from these controlled examples.