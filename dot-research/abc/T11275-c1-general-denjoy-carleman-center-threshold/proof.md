# C1: the quasianalyticity boundary for full-log strong nets on fixed compact center curves

This gives a general regularity-class theorem extending explicit logarithmic weights in 181. The lower uses a new universal elementary construction of an arbitrarily support-rescalable ultradifferentiable bump relative to the prescribed sequence, followed by the exact transverse-squeezed unit-ball center interpolation of 180. The upper uses the finite-dimensional quasianalytic zero-count argument of 181 and the envelope theorem of 179. We do not assume definability or analyticity of the center curve. Ordinary 3D Euclidean balls and selectable actual sample labels only.

## 1. The theorem

Let M=(M_j)_{j≥0}, M_0=1, be any positive logarithmically convex derivative sequence (the factorial is included in M, per the convention of 181). Write \(\mu_j=M_j/M_{j-1}\) for j≥1. Define the standard Roumieu class \(C^{\{M\}}(J)\) on an open interval J by local estimates \(\sup_K|f^{(j)}|\le C_K h_K^j M_j\) on each compact K for some C_K,h_K>0. The stronger Beurling class \(C^{(M)}(J)\) requires such an estimate for **every** h>0 with constants C_{K,h}. Work on compact parameter intervals whose coordinate functions extend in the indicated class to open connected neighborhoods, so endpoint flatness is covered by the usual Denjoy–Carleman theorem.

The following dichotomy is sharp for the **possibility of a full logarithmic pointwise strong-net profile** on one fixed compact allowable center curve.

(a) If \(\sum_{j\ge1}1/\mu_j=\infty\), every fixed compact center path with all coordinate functions in \(C^{\{M\}}\) on such a neighborhood admits
\[
 O_\gamma(R[1+\ln B_s(R)])=o(R\ln R)
\]
strong nets for *arbitrary* ball radii and all actual N-label stocks, R=N/k→∞, with a fixed finite s depending on the path (B_s is the DS envelope overhead function of 179). No assumption of regularity, injectivity or definability is needed for this upper. In particular even allowing all radii cannot obtain the full profile in critical k~ln R or larger k regimes.

(b) If \(\sum_{j\ge1}1/\mu_j<\infty\), there exists a **single fixed compact embedded regular C^{(M)} center curve of everywhere positive curvature**, with coordinate extensions in that stronger class, arbitrarily close to a unit circular arc in any prescribed finite set of Beurling seminorms on its compact parameter interval, for which centers restricted to that curve and radii restricted to the **single fixed value one** attain the complete unrestricted ordinary 3D pointwise strong-net profile
\[
                          (1+o(1))N(1-e^{-\ln R/k})
\]
as R→∞, as well as the existing simultaneous compact positive critical k/ln R window. All data may be restricted to an arbitrarily small prescribed open neighborhood of the same unit circle center. The curve can be fixed for every finite bank and data neighborhood; it need not change with N,k. Its perturbation from the circular arc is flat at an endpoint. This is an existence theorem for a curve in the specified sequence class, not a universal hardness assertion for every member of a nonquasianalytic class.

Thus the classical Denjoy–Carleman quasianalyticity test is exactly the regularity-class threshold for the possibility of full-log pointwise ball strong-net hardness on a fixed compact center curve. We do not assert the exact remaining sublog order for every quasianalytic curve. We also do not obtain one same data stock for an entire polynomial C1 window, a fixed iid law, or uniformly short C2 bits. Packet 181 has the separate stronger explicit analyticity-away-from-one-endpoint result for the logarithmic weight family; that analytic feature is not claimed in the general lower below.

## 2. Quasianalytic upper (existing analytic theorem + proved center bridge)

For log-convex M the classical Denjoy–Carleman theorem states that the Roumieu class is quasianalytic exactly when \(\sum_{j\ge1}M_{j-1}/M_j=\infty\). Here we use the implication that a function in such a class having zero values of all derivatives at a point of a connected interval is identically zero there. Reference A. Rainer, Ultradifferentiable extension theorems: a survey, theorem 3.6, https://www.tuwien.at/mg/arainer/wp-content/uploads/2025/03/survey-uet.pdf ; also classical Denjoy–Carleman. This is a known theorem, not an assertion of a new quasianalyticity criterion.

As proved in §2 of 181, take the finite affine span V of 1 and the three coordinate functions on the connected open neighborhood. Every nonzero plane-score function is a normalized combination of a fixed independent basis of V. Quasianalyticity means that at any zero of a nonzero combination some finite-order derivative is nonzero. If a uniform zero-count bound on the compact parameter interval failed, pass to a convergent subsequence of normalized coefficients. The nonzero limit combination has finitely many isolated zeros on the compact interval (including possible endpoints, inside the open neighborhood). Around each, some fixed derivative has nonzero sign; by coefficient convergence the same is true for all late functions, and repeated Rolle bounds the number of zeros in that neighborhood. Away from them the limit has positive minimum absolute value. This contradicts unbounded zeros. Identically vanishing combinations simply give the whole interval as one component. Consequently all affine-plane inverse-image component counts have a fixed finite bound s.

Apply the precise one-dimensional center envelope-net theorem (179) with this s, adding at most two nearest labels for closed parameter endpoints. Its Bernoulli local-conflict bound gives \(O_\gamma(R[1+\ln B_s(R)])\), where \(B_s(R)=\max_{1\le m\le\lceil4R^2\rceil}\lambda_s(m)/m\) and fixed-order DS gives ln B_s=o(ln R). This proves (a), with no definability assumption. We use only linear combinations of the coordinate class, which are in the class directly from the defining derivative bounds; no composition-closure theorem is required.

## 3. Elementary construction of a compact bump in the Beurling class

Assume instead \(\sum_{j\ge1}\mu_j^{-1}<\infty\). We give a direct construction, stronger than merely citing a Roumieu bump: one compactly supported C∞ nonzero bump \(\psi\) whose derivatives are Beurling-small relative to M for **every exponential scale** h. This is what permits arbitrarily narrow disjoint interpolation supports with one prescribed class bound.

Choose numbers L_j≥1, tending to infinity, with \(\sum_{j\ge1}L_j/\mu_j<\infty\). For example choose increasing indices N_ℓ so \(\sum_{j\ge N_\ell}1/\mu_j\le2^{-\ell}/\ell^2\), take L_j=ℓ between N_ℓ and N_{ℓ+1}, and put L_j=1 on the finite initial section. Their weighted tail sum is then at most a finite initial sum plus \(\sum_{\ell\ge1}2^{-\ell}/\ell\). No delicate monotonicity of the interval widths is needed.

Put \(a_j=L_j/\mu_j>0\) for j≥1 and choose any \(a_0>0\). Let K_j be the uniform probability density of the interval [-a_j/2,a_j/2], considered as its Borel probability measure as well. The infinite convolution probability measure \(\nu=K_0*K_1*K_2*\cdots\) is well defined: it is the distribution of the absolutely convergent sum of independent bounded interval-uniform random variables, since \(\sum_{j\ge0}a_j<\infty\). Its support lies in the compact interval \([-\tfrac12\sum a_j,\tfrac12\sum a_j]\).

The distributional derivative \(D K_j=(\delta_{-a_j/2}-\delta_{a_j/2})/a_j\) is a finite signed measure of total variation 2/a_j. For each m≥0, differentiate one factor in each of K_1,…,K_m (not K_0):
\[
 D^m \nu=K_0*(D K_1)*\cdots*(D K_m)*K_{m+1}*
                                  (K_{m+2}*K_{m+3}*\cdots).
\]
This equality is justified by distributional derivatives commuting with convolution of compactly supported distributions; the infinite tail is a genuine compact probability measure, and the convolution may first be grouped as finitely many factors plus that tail. The convolution K_0*K_{m+1} has a continuous compactly supported density (the convolution of two interval constant densities). Its sup norm is at most 1/a_0. Convolving a uniformly continuous compactly supported density with the remaining finite signed measures yields a continuous function with sup norm bounded by the product of their total variations and the sup norm of that density; the remaining infinite tail probability contributes factor one. Thus every distributional derivative \(D^m\nu\) is a continuous function with
\[
     \|D^m\nu\|_\infty
         \le a_0^{-1}\prod_{j=1}^m (2/a_j)
         =a_0^{-1}\frac{2^m M_m}{\prod_{j=1}^m L_j}.             \tag{1}
\]
The empty product convention applies at m=0. Therefore ν has a C∞ compactly supported probability density f with these derivative bounds. To justify the smoothness implication explicitly: ν first has a continuous density from m=0; if its distributional derivative equals a continuous function, integrating that continuous function gives a C¹ primitive with the same distributional derivative, so the difference is constant and the original density is C¹. Induct on the derivative order. This needs no limiting interchange of pointwise derivatives of finite convolutions.

Since L_j→∞, \((\prod_{j=1}^m L_j)^{1/m}\to\infty\). Indeed for any fixed B>1 all sufficiently late L_j≥B, and the geometric mean of the finite initial section tends to 1 while the remaining fraction tends to one. From (1), for every h>0,
\[
                \sup_{m\ge0}\frac{\|f^{(m)}\|_\infty}{h^m M_m}<\infty.
                                                                    \tag{2}
\]
Density f has integral one and is nonnegative, so some real x has f(x)>0. Translate this x to zero, enlarge the horizontal scaling if needed to place the entire support strictly inside [-1,1], then normalize its value at zero to 1. The result is a smooth compact bump ψ with ψ(0)=1 and property (2), because translation preserves its derivative norms, any fixed positive argument scaling multiplies the derivative of order m by a fixed factor to the mth power (absorbed by allowing every h), and value normalization only alters one fixed constant.

In particular for any fixed support scale \(\delta>0\), translated/rescaled bump \(\psi((t-t_0)/\delta)\) satisfies, for every prescribed h>0,
\[
       \sup_{m\ge0}
       \frac{\|\partial_t^m\psi((t-t_0)/\delta)\|_\infty}{h^m M_m}
           =\sup_{m\ge0}\frac{\|\psi^{(m)}\|_\infty}{(\delta h)^mM_m}
                       <\infty .                              \tag{3}
\]
The finiteness remains true even when δ is arbitrarily tiny and there is no uniform bound on the resulting constant as δ varies. That constant can be multiplied away by the independently adjustable transverse displacement from 180. This explicit construction avoids assuming any stronger regularity, moderate growth, or closure under composition for M. It also explains why the strict Beurling form, not just one Roumieu bump at a single exponential derivative scale, is useful.

## 4. All-order small smooth interpolation of the exact unit-ball center banks

We use the proved finite exact geometry of 180. For each enumerated finite switch bank, choose finite input codes, scale q and distinct physical center horizontal coordinates A in (w_a/10,w_a/6), and then choose the transverse squeeze ε>0 as small as desired while preserving all physical ordinary-unit-ball trace signs. More explicitly with β=ε², V rational unit circle, λ=1−sqrt(1−A²),
\[
 p=(\beta w,r_w V(\epsilon y)),\quad
 r_w=1+\tfrac12\beta(1-\beta)w^2,\quad
 c=(A,\lambda V(\epsilon s)).
\]
The true unit-ball power/β is
\[
 w^2-2Aw+\tfrac14\beta(1-\beta)^2w^4
  +2\lambda\frac{1-V(\epsilon y)\cdot V(\epsilon s)}{\beta}
  -\lambda(1-\beta)w^2 V(\epsilon y)\cdot V(\epsilon s),
\]
and the exact rational-circle comparison has uniform constants in ε, preserving all switch signs as rigorously established in 180 §3. All actual centers have radius one; none is projected onto an approximate curve. At an anchor t_0 on a true unit circular arc γ₀(t)=(sin t,1−cos t,0), in its orthonormal tangent/normal/transverse frame, the baseline at t=t_0+arcsin A is (A,λ,0), and the true desired center differs only by vector
\[
                d(\epsilon)=\lambda(0,V_1(\epsilon s)-1,
                                           V_2(\epsilon s)).
\]
For each fixed finite bank (A,w and angle addresses chosen before epsilon), all these vector displacements tend to zero uniformly as ε→0. All real sites also approach the same circle center O at that limit (local site tending to (0,1,0), actual unit-radius placement by the anchor's rigid motion). This arbitrary geometric squeeze with true unit radius is the decisive new flexibility; mere small perturbation of centers with data fixed would not suffice.

Choose pairwise disjoint intervals I_j=(a_j',b_j') within (0,T), accumulating only at 0, with a_j'→0 and e.g. b_j'/a_j'≤2. (Primes distinguish anchors from convolution widths.) Enumerate countably all finite banks required by the existing main b=1 leading profile, including arbitrarily late repeats as in 180. Place each bank j at anchor a_j' of the baseline arc and choose its horizontal scale q small enough that every prescribed node t_{j,l}=a_j'+arcsin A_{j,l} lies in I_j; these finitely many distinct nodes have positive mutual and boundary distances. Choose disjoint support widths δ_{j,l}>0 within I_j around them, and the translated rescaled fixed bump of §3. All these choices are fixed before choosing the bank's ε_j.

For the global vector displacements \(d_{j,l}(\epsilon_j)\) set
\[
       b_j(t)=\sum_l d_{j,l}(\epsilon_j)
                         \psi((t-t_{j,l})/\delta_{j,l}).
\]
By (3) for each fixed j the sum over these finitely many bumps has finite Beurling derivative seminorm at every specified h>0, and that seminorm tends to zero when all its vector coefficients tend to zero. We can therefore choose ε_j sufficiently small so that:

- all data of the bank lie within distance 1/j of the common circle center O;
- for every m≥0 simultaneously, with h_j=1/j,
\[
               \sup_t |b_j^{(m)}(t)|
                       \le \eta_j h_j^m M_m ,
\]
where η_j≤(a_j')^{j+2} and η_j can also be as small as desired;
- any prescribed finite set of global Beurling seminorm tolerances is met (take epsilon smaller to meet the finitely many associated finite seminorms discussed below).

The all-order inequality is legitimate because for a finite sum of fixed-width bumps the Beurling seminorm at h_j is finite *over all derivative orders* before choosing coefficients. Multiplying by sufficiently small coefficients thus controls it, not just a finite derivative list. This is where the direct construction in §3 is used. The bank trace signs are independent of the shrinking epsilon, so all these constraints are compatible.

Define b(t)=Σ_j b_j(t) on t>0, and b(t)=0 at t≤0 and outside the I_j. Local finiteness away from 0 gives smoothness there; for each fixed order m the bound η_j h_j^m M_m divided by t≥a_j' tends to zero as j→∞. Hence by induction at 0 all perturbation derivatives extend continuously with value zero and agree with actual differences/derivatives there. This proves global C∞ and flat endpoint.

Now check explicitly the stronger \(C^{(M)}\) condition on the entire compact interval. Fix an arbitrary h>0. For every sufficiently large j, h_j≤h; therefore on their pairwise disjoint supports, for all m simultaneously,
\[
          |b_j^{(m)}(t)|/(h^m M_m)\le \eta_j .
\]
The finitely many remaining b_j each have finite seminorm at h by (3). At every t at most one bank perturbation is active; outside and at 0 the derivatives vanish. Thus \(\sup_{t,m}|b^{(m)}(t)|/(h^mM_m)<\infty\) for every h, as required. The same holds on any open neighborhood extending a little beyond the compact interval since the perturbation is zero there. Given finitely many seminorm requests at some h^{(1)},…,h^{(r)} and arbitrary positive tolerances, include them in ε_j choices for each j (by (3)); the disjoint supports mean the final sup seminorm is no greater than the maximum of the chosen local bounds. This proves arbitrarily small perturbation in any prescribed finite set of Beurling seminorms.

The baseline γ₀ itself belongs to the Beurling class: from convergence of \(\sum1/\mu_j\) follows \(\mu_j\to\infty\), hence \(M_m^{1/m}\to\infty\). Derivatives of sin t, cos t on the real line have norm at most 1, so their ratios to \(h^mM_m\) are bounded for every h>0. The constant component is harmless. Thus γ=γ₀+b belongs to \(C^{(M)}\), not just Roumieu.

Choose T<π/4, and in the epsilon choices additionally ensure \(\|b'\|_\infty,\|b''\|_\infty<0.1\), legitimate as already finite derivative consequences of the seminorms. γ has strictly increasing first coordinate (cos t≥√2/2 on the baseline), hence is a regular embedding, and its tangent-normal cross product differs from γ₀'×γ₀'' of magnitude one by at most |b'|+|b''|+|b'||b''|<0.21. Its curvature is nonzero everywhere including the endpoint where the baseline jets agree. It is compact on the closed chosen interval.

At each prescribed interpolation node exactly its own bump takes value one, the others zero; γ passes through the exact desired center. Each bank is thus genuinely realized by ordinary unit balls centered on this **one fixed compact Beurling-class curve**.

## 5. Transfer and scope

The existing dense/sparse b=1 switch-bank leading profile theorem in main, with critical compact simultaneous window, transfers via 180's exact finite unit-ball implementation. All its finitely many required trace banks are among the countable enumeration, with each available arbitrarily late, so the data neighborhoods can be made arbitrarily small near the same O. Replication and filler preserve true strict signs as in 180. The lower gives the full unrestricted pointwise profile and that compact critical-window common-stock assertion on the constructed curve for every relevant N,k; unrestricted ordinary ball upper still applies. This proves (b).

In combination with §2, convergence versus divergence of the familiar Denjoy–Carleman sum determines precisely whether this regularity class can contain a fixed compact center curve that realizes the full logarithm (with single unit radius in the positive case, yet all radii allowed in the negative upper). The example is not a single C∞ curve claimed to work in *every* nonquasianalytic class simultaneously: its bump and interpolation choices may depend on M. Nor do we claim an analytic-off-one-endpoint curve for every M; packet 181 is the separate explicit Fourier-cardinal refinement for logarithmic sequences. Standard derivative sequence M is log convex here to apply the stated quasianalytic theorem on the divergent side; the bump lower itself needed only the summable positive ratios. No claim of new Denjoy–Carleman theorem or new dense/sparse switch combinatorics: the new statement is their geometric bridge, with an independent elementary all-order bump interpolation sufficient for these exact unit-ball banks.

Native controls on finite interval-density convolutions verify direct rational truncated-power derivatives against the signed-measure convolution identity and the bound in (1), plus Beurling scale ratios for representative sequences. Physical bank controls are already explicit in 180 (exact real unit-ball powers) and 181 (actual sine-node interval-certified signs). Native finite convolution is a theorem-identity control, not used as a substitute for the infinite convolution/distributional argument.
