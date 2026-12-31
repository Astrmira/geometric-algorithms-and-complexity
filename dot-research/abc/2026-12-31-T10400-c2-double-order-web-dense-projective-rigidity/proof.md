# Dense exact axis-ellipse realizations admit a common projective normal form: a two-web order rigidity theorem

This solves the common dense projective normalization problem of 137 for exact locally dense finite stocks, by finite oriented determinants and a monotone two-web rigidity argument. No metric convergence of the physical sites, smoothness of their parametrization, or a priori bounded projective distortion is assumed. Together with 146 it closes the continuous-limit compactification conjecture of 145 (after generic thinning for that limit consequence). The conclusion remains asymptotic and local-uniform, not a claim of exact finite projective equivalence or of polynomial precision.

## 1. Main theorem

Let U⊂R² be connected open, and finite source stocks P_n become locally dense in U. First suppose they are generic in the sense that no five distinct rows \(A(p)=(1,x,y,y^2,x^2)\) are linearly dependent. Let \(X_n:P_n\to\mathbb R^3\) be distinct actual physical sites with the exact trace of every genuine positive-definite axis-parallel ellipse compactly contained in U represented by an actual ordinary ball, for every n. Use consistent open or closed conventions. Put \(G_n(p)=(1,X_n(p),|X_n(p)|^2)\).

Then there exist invertible real homogeneous matrices \(N_n\in GL_5\) such that the dehomogenization of \(N_nG_n(p)\) by its first coordinate converges locally uniformly on actual source labels to
\[
                              A(p)=(1,x,y,y^2,x^2).                 \tag{1}
\]
Equivalently permute the last two coordinates to obtain \(\phi=(1,x,y,x^2,y^2)\) as in 146. The normalizing homogeneous denominator is nonzero on labels of each fixed compact source subset for all sufficiently large n.

For nongeneric original stocks, the same theorem holds on a locally dense generic substock chosen as in the addendum to 140. In particular any original continuous locally uniform limit X remains that same limit on the generic substock, and (1) plus 146 classifies it. We are not here claiming uniform projective normalization on every extra nongeneric original label outside the selected dense substock.

Consequently for arbitrary continuous finite-valued local uniform limits of exact full dense finite-ball lifts on connected U, the **complete** possibilities are the local compactification class of 145: constant, positive-two-axis-scaled planar Möbius/anti-Möbius chart (globally injective), or a single original x/y coordinate Möbius/anti-Möbius map into a line/circle. Every listed limit is attainable by the actual finite constructions in 141 and 145. Thus the conjecture in 145 is resolved for the stated continuous stable exact limit class. The common normalization itself holds on generic stocks without needing such a metric-stable limit.

## 2. A seven-role local source calibration and a positive six-frame

We use 137–138: if four actual source labels are B-independent for \(B=(1,x,y,y^2)\), fit a genuine compactly contained axis ellipse, and no fifth actual label is on its boundary, exact full trace membership reconstructs the unique actual sphere through their physical images with all other actual label signs strict and preserved. The four physical affine rows \((1,X)\) are independent. For generic stocks define
\[
                    e_n(I)=\operatorname{sgn}
                    \frac{\det[(1,X_n(p))]_{p\in I}}
                         {\det[B(p)]_{p\in I}}\in\{-1,1\}.
\]
If two admissible four-subsets share three labels then e factors coincide, and for any extra fifth label p, the determinant sign ratio of physical G and source A on \(I\cup\{p\}\) equals e_n(I). These are exactly the finite orientation facts of 137–138, including their positive orientation conventions.

Choose seven distinct baseline angular points on one small genuine axis ellipse compactly in U, with every four B rows independent. Such points exist by the trigonometric independence and finite avoidance argument of 138/143. Take seven small disjoint open role neighborhoods so that **any four points from four different roles** give independent B rows and their unique fitted normalized axis ellipse is genuine and compactly inside U. This follows by independence and openness of the interpolating parameter conditions over the finite baseline four-subsets. We subsequently shrink only within these fixed neighborhoods.

In the first six neighborhoods choose six fixed generic ideal source points, with every five A rows independent, possible by small generic perturbation (all five-row determinants are nonzero polynomials on nonempty open products). For each n large choose actual source representatives approaching these six ideal points. The first five form a source homogeneous basis \(\mathsf A_n\) with their A columns, and let \(\mathsf G_n\) have the corresponding actual G columns. By 138 they are invertible; the sixth coordinates \(\alpha_n=\mathsf A_n^{-1}A_6\), \(\beta_n=\mathsf G_n^{-1}G_6\) have all entries nonzero and matching signs, because all mixed anchor five determinants have a common e factor. Define the positive frame
\[
              M_n=\mathsf G_n\operatorname{diag}(\beta_{n,k}/\alpha_{n,k})
                               \mathsf A_n^{-1}.
\]
It sends each of the five source basis rays to a positive multiple of its actual G ray, and sends the sixth source value exactly to the sixth actual G value. Orient any other normalized target vector as \(z_n(p)=M_n^{-1}G_n(p)\), without dehomogenizing yet. In source-basis coordinates put
\[
                     u_n(p)=\mathsf A_n^{-1}A(p),\qquad
                     v_n(p)=\mathsf A_n^{-1}z_n(p).
\]
All coordinate signs match for actual labels in the seventh role: by four basis anchors plus p and the five-row orientation theorem, Cramer's rule gives \(\operatorname{sgn}v_{n,k}(p)=\operatorname{sgn}u_{n,k}(p)\), and none is zero. Also \(u_n(p_6)=v_n(p_6)=\alpha_n\).

All admissible quads formed by four distinct roles from the six anchors and one actual seventh-role label belong to one connected orientation component: change one selected role at a time (or replace the label of the seventh role), each mixed quad still admissible. Consequently for any three anchors from the six and two distinct seventh-role labels p,q, the physical/source five-row determinant ratio sign is e (use the admissible quad of the three anchors plus p and extra q). After applying \(M_n^{-1}\) and the positive multiples at the three anchor rays, this gives **equal** source and normalized-target determinant signs, since \(\operatorname{sgn}\det M_n=e\). The same holds with four anchors plus one seventh-role label. Every needed 5 determinant is nonzero by genericity. This is a finite sign statement on the named role sets, not on arbitrary sets of four labels outside them.

## 3. Exact double order web on the seventh role

First use the limiting ideal anchor basis \(\mathsf A\) and sixth coordinates \(\alpha\). At a generic point p of the seventh role define signed ratio functions
\[
          r_i(p)=\frac{u_i(p)/u_5(p)}{\alpha_i/\alpha_5},\quad
               s_i(p)=\log|r_i(p)|,\qquad i=1,\ldots,4,\qquad
                         u(p)=\mathsf A^{-1}A(p).
\]
Choose a smaller seventh-role open patch around a point p₀ where all coordinate ratios are nonzero, no r_i equals 1, and all gradients \(\nabla s_i\) are nonzero. Such a point always exists: basis-coordinate polynomials are nonzero, the ratio equaling one is a proper polynomial equation by independence of the two associated linear forms on A, and the s_i are nonconstant real analytic on every open sign patch because the corresponding ratio cannot be locally constant. Each prohibited zero/critical set therefore has empty interior; finitely many can be avoided. The map of the four s_i has rank two on this patch: source φ/A is a projective immersion (its x,y coordinates already give rank two in the first-coordinate-one chart), an invertible basis change and dehomogenization by the nonzero fifth coordinate preserve the immersion, and taking logs of fixed nonzero-signed ratios preserves rank. Hence choose two of the gradients independent at p₀; for each remaining nonzero gradient at least one of that pair is independent from it. These finitely many independent pairs cover all four coordinates, and their rank conditions persist on a smaller patch.

For actual anchors and actual labels define
\[
 r_{n,i}(p)=\frac{u_{n,i}(p)/u_{n,5}(p)}{\alpha_{n,i}/\alpha_{n,5}},
 \quad R_{n,i}(p)=\frac{v_{n,i}(p)/v_{n,5}(p)}{\alpha_{n,i}/\alpha_{n,5}},
 \quad s_{n,i}=\log|r_{n,i}|,\quad t_{n,i}=\log|R_{n,i}|.
\]
The source functions converge smoothly near this patch to s_i, since the actual reference basis converges to the ideal one, and denominators stay nonzero on compact subpatches. For each i let σ_i be the fixed sign of r_i there; r_{n,i} and R_{n,i} have that sign for large n. Comparing the ratio of coordinate i to coordinate 5 with the corresponding sixth-anchor ratio using the three complementary basis anchors gives \(r_{n,i}-1\) and \(R_{n,i}-1\) the same nonzero sign. Similarly define comparisons for any pair of coordinates. The determinant sign reason is elementary: in basis coordinates, the determinant of the three complementary basis anchors and p,q reduces up to the same fixed sign factor to
\[
                   u_i(p)u_j(q)-u_j(p)u_i(q)
\]
on the source side and the corresponding v expression on the normalized target side. All factors from the basis determinant and oriented anchor multiples agree as in §2. Dividing by the nonzero coordinate denominators and accounting for their matching source/target signs shows that the ordering of \(|v_i/v_j|\) over actual seventh-role labels agrees exactly with the ordering of \(|u_i/u_j|\). This applies also to comparison with the sixth anchor as needed for the ratio-to-1 sign: the relevant five-set is the three basis anchors, A6 and p. Its quads are admissible (the sixth and seventh roles are distinct). As a consequence, for every independent pair i,j on this patch the three scalar orders
\[
              s_{n,i},\quad s_{n,j},\quad s_{n,i}-s_{n,j}
\]
on distinct actual seventh-role labels agree exactly with the orders of
\[
              t_{n,i},\quad t_{n,j},\quad t_{n,i}-t_{n,j}.          \tag{2}
\]

There is a **second** set of orders supplied by the sixth anchor. Use the triple consisting of A6 and the two basis anchors complementary to indices i,j,5. For p,q in the seventh role this is again a five-label determinant with admissible four-label quads, and normalized physical/source signs agree. Express its residual three-coordinates in the basis, divide columns by \(\alpha_{n,i},\alpha_{n,j},\alpha_{n,5}\), and divide the two p,q rows by their respective fifth-coordinate factors. These nonzero row/column factors have matching signs on the source and target sides. The remaining source determinant is that of
\[
           (1,1,1),\quad (r_{n,i}(p),r_{n,j}(p),1),\quad
                              (r_{n,i}(q),r_{n,j}(q),1)
\]
and the target determinant uses R instead of r. Subtract the first row from the latter rows. This shows that the slope ratio \((r_i-1)/(r_j-1)\) orders p,q in the same way as \((R_i-1)/(R_j-1)\); for absolute values the same conclusion uses the fixed, matching signs of \(r_i-1,R_i-1,r_j-1,R_j-1\). They are nonzero in this patch and have fixed signs, as ensured above and by exact comparisons to A6. Define
\[
                         g_\sigma(s)=\log|\sigma e^s-1|,
                       \qquad \sigma\in\{-1,1\}.
\]
Thus there is exact order agreement for the difference
\(g_{\sigma_i}(s_{n,i})-g_{\sigma_j}(s_{n,j})\) versus the respective target difference. Separately each of the two scalar transformed orders also agrees: on the fixed sign branch, \(g_-(s)=\log(1+e^s)\) is strictly increasing everywhere, while \(g_+(s)=\log|e^s-1|\) is strictly monotone separately on s<0 and s>0; the target has the same branch by comparing r_i and R_i to one. Thus (2) is a **double** web of strict scalar orders, the second obtained by applying these g functions componentwise.

For each independent pair the smooth source map \(p\mapsto(s_i,s_j)\) is a local diffeomorphism. Restrict to a small source neighborhood whose limiting coordinate image contains a product of open intervals with compact smaller rectangles. By density and convergence of the actual source ratio functions, the actual pair-coordinate samples become locally dense in this open rectangle: every fixed open rectangle strictly inside has preimage a nonempty open set of source parameters, and actual labels there eventually map into it by convergence. No continuity or boundedness of the target log ratios has been assumed. The same applies to the source pair after smooth monotone g transforms. Sections 4–5 use only these sampled order properties.

## 4. An elementary dense two-coordinate order lemma

Here we state the precise normalization mechanism. Suppose actual coordinate samples \((s,t)\) become locally dense in a rectangle R=I×J. Each sample has two arbitrary real output values (f,g) (depending on n), with the three strict scalar orders of s,t,s−t equal to the orders of f,g,f−g across samples (strict inequalities whenever source strict). Then on smaller central compact rectangles, there exists a common positive slope \(a_n>0\) and two real offsets \(b_n,c_n\) such that on the sampled coordinates
\[
                       f=a_n s+b_n+o(a_n),\qquad
                       g=a_n t+c_n+o(a_n)                         \tag{3}
\]
uniformly on those smaller rectangles. The slopes or offsets need not have any boundedness. This conclusion holds for an entire sequence, not just after choosing a convergent slope subsequence.

Construct monotone step extensions \(F_n(s)=\max\{f(p):s(p)\le s\}\) and \(G_n(t)=\max\{g(p):t(p)\le t\}\) over the chosen sample domain (which may be all of the role patch). At sampled coordinates these equal the corresponding f,g by their respective orders; in the rectangle interior they are finite and well-defined for large n. The following eventual comparison for every fixed pair of increment intervals holds:
\[
 \begin{split}
 a_2-a_1>b_2-b_1>0
 \quad\Longrightarrow\quad
 F_n(a_2)-F_n(a_1)\ \ge\ G_n(b_2)-G_n(b_1)
                       \quad\text{for all sufficiently large }n. \tag{4}
 \end{split}
\]
All endpoints lie in their respective open coordinate intervals. Indeed choose an actual sample p close enough to \((a_2,b_2)\) but satisfying \(s(p)\le a_2,\ t(p)\ge b_2\) (use a small rectangle with strict inward inequalities); choose q close enough to \((a_1,b_1)\) with \(s(q)\ge a_1,\ t(q)\le b_1\). Density supplies both and the strict source increment inequality ensures \(s(p)-t(p)>s(q)-t(q)\) for sufficiently close choices. Thus \(f(p)-f(q)>g(p)-g(q)\). Monotonicity of the extensions gives \(F_n(a_2)-F_n(a_1)\ge f(p)-f(q)\) and \(g(p)-g(q)\ge G_n(b_2)-G_n(b_1)\), proving (4); interchange roles for the reverse comparison. Only fixed test intervals are used, so no uniform density rate is needed.

Fix central subintervals around centers \(s_0,t_0\), with a common small radius h>0 such that a larger radius neighborhood of both lies in R. Set
\(B_n=F_n(s_0+h)-F_n(s_0-h)>0\) for large n, the positivity from density and strict order. Divide both extensions' differences from their respective center values by B_n. These normalized monotone functions are uniformly bounded on somewhat larger compact central subintervals: partition a G interval into finitely many fixed subintervals of length<h or h, compare each by (4) with the F reference interval of length 2h, yielding a fixed G range/B_n bound. Partition F intervals into subintervals of length<h and compare with a fixed longer G interval already bounded. Thus both ranges are uniformly bounded on a common smaller rectangle including the reference F endpoints in its interior.

Helly sequential compactness here is elementary: take a subsequence converging at a countable dense set of scalar coordinates for both bounded monotone functions, extend its monotone limits, and squeeze values at every continuity point. Their limiting monotone functions satisfy (4) for intervals with continuity endpoints. Neither limit has a jump in the interior. If one had a positive jump, choose arbitrarily short intervals straddling it with continuity endpoints and increments bounded below by a positive constant; in the other function at a continuity point choose slightly longer but still arbitrarily short intervals, with increments tending to zero. The cross-order comparison for the shorter versus longer intervals gives a contradiction. Thus both limits are continuous. For equal-length intervals, squeeze one between slightly shorter and longer comparison intervals and use continuity, obtaining equality of increments across the two functions. This shows every sufficiently short increment of a given length is independent of its base point and common to the two functions. Additivity of these continuous increments (subdividing intervals as needed) implies that both functions are affine with the same nonnegative slope. Their respective center values are zero, and the reference F interval increment equals one, so the common slope is exactly \(1/(2h)>0\). All these limiting conclusions hold for any extracted subsequence. Bounded monotone functions converging pointwise to a continuous limit converge uniformly on compact interior intervals (a finite test-point partition and monotonicity prove this). Hence the entire normalized sequence converges there to those same affine functions. Taking \(a_n=B_n/(2h)>0\) and the corresponding center offsets proves (3).

For every independent source ratio pair both the first and second order webs satisfy this lemma. The second pair uses coordinates \(g_{\sigma_i}(s),g_{\sigma_j}(t)\) and is again locally dense in a rectangle because these functions are smooth strict coordinatewise monotone on the chosen branches. We may restrict to still smaller rectangles so that the first and second affine-asymptotic conclusions are valid on a common fixed neighborhood of any selected central source position.

## 5. Scalar double-web rigidity forces exact asymptotic ratios

We now prove that both output log ratios for each independent pair actually converge to their original source log ratios, with no bounded-slope or noncollapse assumption. It suffices to analyze one coordinate; both have (3), and the second web gives an independent positive common slope for transformed coordinates.

Fix that scalar source interval J strictly inside the chosen branch, so its sign σ is fixed (σ_i as above concerns the signed ratio r, not the log s). For σ=+1 assume J avoids zero, and the target log t has the same sign as s on this interval. For σ=-1 no sign-of-log constraint is necessary. Let \(g=g_\sigma(s)=\log|\sigma e^s-1|\). Smoothness and strict monotonicity hold on J and its corresponding target branch.

By the first web, for actual labels tending to any fixed interior s one has
\[
               t_n(s)=m_n+a_n(s-s_0)+o(a_n),\qquad a_n>0,          \tag{5}
\]
uniformly over compact subintervals in the following sense: choose any sample at the indicated source coordinate limit, and the approximation error is o(a_n), since the moving actual source coordinates converge to s. Take the offset m_n from the affine approximation at fixed s₀. The second web gives the corresponding affine asymptotic in input \(g(s)\), with its own positive scale and offset. In particular for every fixed \(s_1<s_2<s_3\) in that interval, choosing actual labels approaching each (with other source coordinate fixed inside the rectangle), it implies
\[
  \frac{g(t_n(s_2))-g(t_n(s_1))}
       {g(t_n(s_3))-g(t_n(s_2))}
       \ \longrightarrow\
  \frac{g(s_2)-g(s_1)}{g(s_3)-g(s_2)}\ \in(0,\infty).             \tag{6}
\]
The differences on the denominator's normalized scale are nonzero because g is strictly monotone. This ratio condition suffices; we need not bound the second web's scale or offsets. A function whose increments on every triple have the ratios on the right is an affine function of g (choose two distinct references and then any third).

We show any subsequence of the scalar slopes and offsets in (5) has further subsequence with \(a_n\to1,\ m_n\to s_0\). This will prove actual uniform convergence \(t_n-s_{n,i}\to0\) on its inner compact interval by the uniform first-web affine approximation.

### Exclude \(a_n\to\infty\)

For σ=+ the target t has fixed sign throughout J. On a smaller interior interval, if the sign is positive then t≥c a_n by comparing to a fixed smaller s where t is still positive; if negative then t≤−c a_n by comparing to a larger s with negative t. For σ=-, pass to an extended-real subsequential limit of \(m_n/a_n\); the affine expression (5) has a fixed sign bounded away from zero after dividing by a_n on some nonempty smaller interval (a linear function of slope one cannot vanish on a whole interval). Thus one of the same divergence branches holds there.

If \(t_n\to+\infty\) there, \(g_\sigma(t)=t+o(1)\), so increments of g in (6), divided by a_n, tend to ordinary increments of s. This would make g(s) affine on an interval. It is not, since
\[
                   g_\sigma'(s)=\frac{\sigma e^s}{\sigma e^s-1},
                \qquad \frac{g_\sigma''(s)}{g_\sigma'(s)}
                             =-\frac{1}{\sigma e^s-1}              \tag{7}
\]
there. If \(t_n\to-\infty\), then \(g_\sigma(t)\sim-\sigma e^t\). For three ordered points in the chosen subinterval, differences between successive t values tend to +∞ by (5). The numerator of (6) is asymptotic to \(-\sigma e^{t_n(s_2)}\), and its denominator to \(-\sigma e^{t_n(s_3)}\); their ratio tends to zero, contradicting the strictly positive right side. Thus infinitely large slope is impossible.

### Exclude a finite positive slope with diverging offset

Suppose \(a_n\to a\in(0,\infty)\). If \(m_n\to+\infty\), the g increments tend to a times increments of s, impossible as above. If \(m_n\to-\infty\), divide the g values by \(-\sigma e^{m_n}\). Their limits are \(e^{a(s-s_0)}\). Therefore (6) would require this exponential function to be an affine function of g(s), which is impossible because its derivative log-ratio (second derivative divided by first derivative) is constant a, whereas (7) is nonconstant. So m_n has finite subsequential limits in this case.

### Exclude \(a_n\to0\)

Pass to a subsequence where \(m_n\) has an extended-real limit. If that limit is a finite nonzero branch point (for σ=- any finite m is smooth), the mean value theorem gives g increments divided by \(a_n\) asymptotic to \(g'(m)(s_2-s_1)\) from (5), contradicting the nonlinear right shape of (6).

If \(m_n\to+\infty\), the derivative tends to one uniformly across the \(O(a_n)\) range of t values, again giving linear increments; if \(m_n\to-\infty\), the derivative is asymptotic uniformly on that range to \(-\sigma e^{m_n}\), yielding the same linear increment ratios after division by that common small factor times a_n. Both contradict nonlinearity of g(s).

The only extra possibility is σ=+ with \(m_n\to0\). If \(|m_n|/a_n\to\infty\), all relevant t values are asymptotic to m_n and \(g_+'(t)\sim1/m_n\), so the common derivative calculation again gives linear increment ratios. If instead \(m_n/a_n\) stays bounded, pass to a finite limit m. Then \(t_n(s)/a_n\to m+s-s_0\). On a smaller interval avoiding its at most one zero (and within the allowed branch),
\[
             g_+(t_n(s))=\log a_n+\log|m+s-s_0|+o(1).
\]
The additive \(\log a_n\) cancels in (6), whose limiting ratios would require \(s\mapsto\log|m+s-s_0|\) to be an affine function of \(g_+(s)\). Their derivative log-ratios are respectively \(-1/(m+s-s_0)\) and \(-1/(e^s-1)\), which cannot coincide on an open interval, since a linear function is not \(e^s-1\) there. This last case is impossible too. Thus a_n cannot tend to zero.

All uses of derivative ratios here concern fixed explicit smooth scalar functions or applications of the ordinary mean value theorem on short intervals of their scalar arguments. We do not differentiate the unknown finite maps or their normalized values.

### The only remaining finite shape is the identity

Every sequence must therefore have subsequences with \(a_n\to a\in(0,\infty)\), \(m_n\to m\) finite, and any such finite subsequential values must be of this kind. Then \(t_n(s)\to a s+b\) with \(b=m-a s_0\). In the σ=+ case it is nonzero on the source interval's interior because its slope is positive and it is weakly of the required common sign everywhere; in the σ=- case no excluded point exists. By (6) there are constants c>0,d with
\[
                           g_\sigma(a s+b)=c g_\sigma(s)+d
\]
on an open interval. In terms \(x=e^s>0\), write \(F(x)=\sigma e^b x^a-1\). Logarithmic differentiation of this identity yields
\[
                (x-\sigma) F'(x)=c F(x).
\]
Differentiate once more and use \(F'\ne0\):
\[
                        \frac{a-1}{x}=\frac{F''}{F'}
                                      =\frac{c-1}{x-\sigma}.
\]
The functions coincide on an open interval only if a=c=1 (compare coefficients, σ≠0). Substituting gives \(e^b=1\), hence b=0. Thus every finite subsequential affine approximation is the identity, and the excluded divergence cases imply \(a_n\to1,\ m_n\to s_0\) for the entire sequence. Uniformity in (5) now gives \(t_{n,i}(p)-s_{n,i}(p)\to0\) and similarly for the second coordinate on each inner compact subrectangle. This proves scalar double-web rigidity.

## 6. Local and then global dense projective normalization

For the independent source ratio pair at p₀ and each remaining nonzero-gradient coordinate paired independently with one of that pair, apply §§4–5 on sufficiently small coordinate rectangles centered there (not at A6, which is the distinct sixth role). Intersect their resulting source neighborhoods. They cover all four source ratio coordinates, so on one nonempty open neighborhood of p₀ every \(t_{n,i}-s_{n,i}\to0\) locally uniformly on actual labels. Thus all target projective coordinate ratios \(v_{n,i}/v_{n,5}\) converge to their corresponding source ratios \(u_{n,i}/u_{n,5}\), including signs, which were already matching. In this fixed source patch u₅ is bounded away from zero on each compact subset, and \(\mathsf A_n\to\mathsf A\) invertibly. Consequently
\[
                  z_n(p)/v_{n,5}(p)
                     =\mathsf A_n(v_n/v_{n,5})
                     \longrightarrow A(p)/u_5(p)
\]
locally uniformly on actual labels there. Its first vector coordinate is bounded away from zero on compacts. Dehomogenizing proves (1) locally with \(N_n=M_n^{-1}\).

A local normalization can be constructed around **any prescribed source point** in U. Use a prototype seven-role calibration as above within a disk, choosing a generic seventh-role point satisfying all ratio and gradient conditions. Translate and uniformly scale this entire prototype source configuration so that this point is the desired one and the compact configuration fits in U. Such source affine axis transformations act by one invertible homogeneous linear transform on \(A=(1,x,y,y^2,x^2)\), preserve all admissibility, keep the anchor-basis coordinate ratios unchanged at corresponding points, and preserve their gradient rank conditions. The local argument therefore applies around that prescribed point.

We finally show the local normalizations agree on overlaps in the needed projective limiting sense, making one normalization global. Fix one base local normalizing sequence \(N_n^{(0)}\). Suppose two local constructions \(N_n^{(1)},N_n^{(2)}\) have overlapping source neighborhoods. Choose six generic ideal source points in the overlap with every five A rows independent (as before, independent polynomials give generic perturbations), and actual labels approaching them. Let U_n,V_n be the two five-column matrices of their dehomogeneous normalized A-feature values under the respective transformations, with sixth vectors U_{6,n},V_{6,n}. They converge to the same ideal independent basis and sixth vector. The relative invertible projective matrix \(P_n=N_n^{(2)}(N_n^{(1)})^{-1}\) maps the first five U rays to the corresponding V rays, and the sixth as well. By elementary projective-frame algebra its representative up to a nonzero global scalar is
\[
                 V_n \operatorname{diag}(\beta_{n,k}/\alpha_{n,k})
                               U_n^{-1},\quad
                 \alpha_n=U_n^{-1}U_{6,n},\quad
                 \beta_n=V_n^{-1}V_{6,n}.
\]
All α,β entries are nonzero for large n, and converge to the same nonzero coordinates. Thus this projective representative converges to the identity. Its inverses do too. Consequently on every compact subpatch of the second normalization's source neighborhood, dehomogenizing \(N_n^{(1)}G_n=P_n^{-1}N_n^{(2)}G_n\) (with the harmless scalar in the representative) has the same uniform limiting A features, since the projective perturbation tends to identity on bounded first-coordinate-one vectors.

Connected open U is path connected. For any prescribed local patch choose a compact path from the base neighborhood to it, and cover that path by finitely many overlapping local normalization neighborhoods. Propagate agreement along this chain. Then for a compact subset of U choose finitely many such neighborhoods covering it, with their finite chains to the base patch. It follows that the original base normalization \(N_n^{(0)}\) gives (1) uniformly on its actual labels in that whole compact set, with first homogeneous coordinate nonzero for all sufficiently large n. The same base sequence works for every compact subset, with no new global choice of frames or subsequences. This proves the theorem.

## 7. Compactification consequence and precise scope

For arbitrary continuous locally uniform physical limits on possibly nongeneric dense stocks, restrict first to locally dense generic substocks as in the 140 addendum. The same continuous limit persists, and exact full trace correspondence persists. Apply the theorem above to obtain the common projective normalization of 146, after swapping the final two source coordinates if desired. The rank/inertia classification of 146 then gives exactly the three possible limit classes listed in §1, including original-coordinate-only fractional rank-one collapses. Conversely 141 and 145 constructed each class by distinct genuine physical finite lifts and actual sphere witnesses retaining every compact ellipse trace. Therefore the continuous stable exact limit classification is complete, and no nonfractional or diagonal rank-one continuous limit can occur under its assumptions.

The dense normal form itself is only asymptotic, and proved on the generic substocks when original stocks have degeneracies. It does not say any individual finite realization is projectively equivalent to φ, nor give a uniform rate as mesh decreases, a finite-bit complexity estimate, or a lower bound on distortion of arbitrary maps absent a continuous physical limit. All the order constraints require exact full ellipse trace preservation; arbitrary vanishing-fraction errors can destroy the very specific five-label orientation incidences and are not treated here.

## 8. Controls

Independent exact native controls check the seven-role source calibration with actual true ordinary sphere boundary reconstruction and strict off-label signs over all mixed quads, the positive sixth-frame, both ratio order webs from five-row physical/source determinants, and source-gradient independence on a rational role patch. They also verify explicit scalar power-map obstructions to the second web with finite inequalities. The dense monotone increment and scalar asymptotic analysis above, not a numerical simulation, establishes the universal theorem.