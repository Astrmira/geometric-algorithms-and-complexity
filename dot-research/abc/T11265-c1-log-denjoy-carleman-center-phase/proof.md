# C1: a quasianalytic regularity threshold for fixed center curves, and an analytic cardinal interpolation construction with fixed unit radii

Sharp regularity distinction for ordinary R³ strong nets. Packet 179 established a sublog upper for any fixed C¹ center path with uniform bounded affine-plane section components. Packet 180 established full sharp one-threshold log profile on a single fixed C∞ positive-curvature center curve, enforcing one and the same radius 1 by an arbitrarily strong physical transverse contraction. Here strengthen both directions by genuinely cross-domain analytic tools: exact Fourier-cardinal interpolation on reciprocal integer nodes, holomorphic normal convergence and Cauchy flat estimates, and the Denjoy–Carleman quasianalytic theorem. The full original C1 common all-k sample problem and C2 short bits are not implied.

## 1. The regularity distinction

For b≥0 let \(\mathcal D_b\) denote the Roumieu derivative-bound class on a real open interval:
\[
 M_m=m!(\ln(e+m))^{b m},\quad
 f\in\mathcal D_b 
 \quad\Longleftrightarrow\quad
 \sup_{x\in K}|f^{(m)}(x)|\le C_K A_K^m M_m
 \ \ \text{for every compact }K\text{ and all }m\ge0 .
\]
As usual M_0=1. This is the actual derivative sequence including factorial (some references call M_m/m! the weight).

**Theorem A (quasianalytic upper).** For 0≤b≤1, every fixed compact parameterized center curve whose coordinates extend in \(\mathcal D_b\) to a connected open neighborhood of its compact parameter interval admits, on all actual N-point stocks and for all radii unrestricted, strong nets of size
\[
 O_\gamma\big(R[1+\ln B_s(R)]\big)=o(R\ln R)\quad(R\to\infty)
\]
for some fixed finite s depending on the path, with B_s the DS overhead function of packet 179. This holds even without assuming the path is definable or analytic, or is regular/injective. The same conclusion holds for any fixed coordinate-functions class whose finite affine span is quasianalytic on the connected neighborhood. In particular every center curve real analytic on a neighborhood of a compact parameter interval satisfies this sublog bound.

**Theorem B (sharp strict nonquasianalytic side).** For every fixed b>1, there exists a single compact regular embedded positive-curvature center curve \(\gamma\) in \(\mathcal D_b\) on an open neighborhood of its parameter interval, arbitrarily close to a unit circular arc in any prescribed finite C^m norm, such that ordinary unit balls with centers on this curve have the entire unrestricted 3D sharp one-threshold profile \( (1+o(1))N(1-e^{-\ln R/k}) \) as R=N/k→∞, even if all data must lie in any prescribed neighborhood of the common circle center O. This one fixed curve works for all N,k and arbitrarily small data neighborhoods and for the compact positive critical k/ln R windows. It is real analytic at every positive parameter and may coincide with the circular-arc Taylor series to all orders at the single exceptional endpoint 0. It belongs in particular to every Gevrey class of order σ>1 simultaneously; it is not real analytic on a neighborhood of the endpoint.

Thus b=1 gives a genuine threshold between **impossibility versus existence of full logarithmic worst-case growth** among fixed compact center curves satisfying these derivative constraints. It is not a claim that all nonquasianalytic curves are hard (a circle is an easy member), nor that every quasianalytic curve has linear nets. The C1 same-data-stock polynomial window, fixed-law, and C2 precision questions remain open.

## 2. Uniform zero bound for finite affine spans in a quasianalytic class

Let the coordinates γ_i lie in such a quasianalytic class on a connected open interval J containing [0,T]. In the finite-dimensional real span V of 1,γ_1,γ_2,γ_3 as functions on J, choose a basis independent as functions. Any affine-plane equation evaluated along the path lies in V. If identically zero, its inverse-image on the parameter interval has only one connected component. Otherwise express it in this basis and normalize the coefficient vector to norm 1.

We claim a uniform finite bound on the number of distinct zeros of all normalized nonzero such functions on [0,T]. If not, take normalized coefficients whose corresponding functions have numbers of zeros tending to infinity; compactness of the finite-dimensional unit sphere gives a convergent subsequence with limit g∈V, nonzero by basis independence. The functions and all their derivatives converge uniformly on [0,T] (and on a slightly larger compact interval inside J), since this is convergence in a fixed finite basis. Quasianalyticity implies no zero of g in J can be flat to all orders, else g would vanish on all of connected J. Each zero therefore has finite order and is isolated by Taylor's theorem. Since the compact interval lies inside J, g has finitely many zeros there, including possible endpoints. Choose small neighborhoods in J of each of those zeros, where some fixed-order derivative of g has constant nonzero sign (take its first nonzero derivative at that zero). By uniform convergence, the same derivative is nonzero there for all sufficiently late functions of the sequence. Repeated Rolle then bounds the number of distinct zeros in that neighborhood by that derivative order. On the remaining compact subset of [0,T], |g| has a positive lower bound, so the late functions have no zeros there. Summing over the finitely many neighborhoods gives a uniform bound along the subsequence, a contradiction. This establishes some finite s for all affine-plane inverse-image component counts of γ, including planes containing the whole curve. The proof doesn't claim a quantitative s from derivative seminorms or dimension.

For the sequence M_m in §1 with b≥0, log convexity holds: the factorial sequence is log convex, and x↦x ln ln(e+x) is convex for x≥0. Indeed its second derivative is
\[
 \frac{(x+2e)\ln(e+x)-x}{(e+x)^2\ln^2(e+x)}>0 .
\]
Hence \(\ln M_m=\ln(m!)+bm\ln\ln(e+m)\) is convex as a sequence. Its ratio is
\[
 \frac{M_m}{M_{m-1}}=
 m(\ln(e+m))^b
 \left(\frac{\ln(e+m)}{\ln(e+m-1)}\right)^{b(m-1)}
 \asymp_b m(\ln(e+m))^b .
\]
The last extra factor is bounded above by \(\exp(b(m-1)/((e+m-1)\ln(e+m-1)))\), and below by one. Thus the Denjoy–Carleman criterion for the log-convex derivative sequence is
\[
 \sum_{m\ge1}M_{m-1}/M_m=\infty\quad\Longleftrightarrow\quad b\le1 .
\]
We use the classical quasianalytic theorem in its standard form: a function in this class with all derivatives zero at one point of a connected interval vanishes on the whole interval. Reference A. Rainer, Ultradifferentiable extension theorems: a survey, theorem 3.6, https://www.tuwien.at/mg/arainer/wp-content/uploads/2025/03/survey-uet.pdf ; see also the primary article Ultradifferentiable CR Manifolds, theorem 2.8 and example 2.9, https://link.springer.com/article/10.1007/s12220-019-00191-6 (their m_k weight omits factorial). We use the standard criterion, not a new Denjoy–Carleman theorem. Applies to every affine combination by the linearity of derivative-bound classes and finite sum.

Having the uniform s from the preceding lemma, apply packet 179 directly on the open parameter interval (0,T), which gives O(R[1+ln B_s(R)]) for arbitrary ball radii. If endpoints are included as centers, add one nearest label for each of the two fixed centers. This changes the bound by at most 2. For fixed s the DS estimates give o(R ln R), proving theorem A. In particular every fixed truncated subarc of the later hard curve away from 0 is analytic across its endpoints and has this upper even though the full compact curve does not.

## 3. Exact integer-reciprocal center parameter allocation

Recall packet 180's geometry, included here precisely for dependence on epsilon. It implemented any finite source one-table digit-switch bank with sample site parameters w_h=q C^{-4H_h}, angular address y_h=b_group+T(v(h)), query s=b_selected+T(t), and freely chosen query horizontal A in \(w_a/10<A<w_a/6\) for each start a. C, the offsets, H_h and T are fixed for the finite bank; the base C can be large depending on finite group separation. For every 0<ε≤1 define β=ε², V(y) rational unit circle, λ=1−sqrt(1−A²), and actual local coordinates
\[
 p=(\beta w,r_w V(\epsilon y)),\quad
 r_w=1+\tfrac12\beta(1-\beta)w^2,\quad
 c=(A,\lambda V(\epsilon s)).
\]
The query radius is exactly one. For D=V(εy)·V(εs) the true sphere power divided by β is
\[
 w^2-2Aw+\tfrac14\beta(1-\beta)^2w^4
      +2\lambda(1-D)/\beta -\lambda(1-\beta)w^2D.
\]
The exact identity (1−D)/β=2(y−s)^2/[(1+β y²)(1+β s²)] ensures comparison constants uniform in ε. If h≤a, w≥6A excludes strictly because λw² is a small error against w²−2Aw. If h>a, w/A≤10C^{-4(H_h-H_a)}<1/2 and moving non-angular terms to the right gives threshold between Aw and 3Aw; after division by A² the threshold is comparable to C^{-4(H_h-H_a)} uniformly, while the angular term is comparable to (y−s)² uniformly. The main 3E versus 2Δ nonzero integer exponent comparison is thus exactly preserved, including group exclusions. This is the proved strict bank implementation in 180; it permits **arbitrary** further shrinking ε after fixing every horizontal node and preserves all signs. Here we use that freedom to choose special reciprocal-integer analytic interpolation nodes. All centers in our placement below are actual allowed unit-ball centers—there is no approximate projection of them to a curve.

Let baseline \(\gamma_0(t)=(\sin t,1-\cos t,0)\), 0≤t≤T<π/4, O=(0,1,0). At anchor a_j>0 use the local orthonormal frame of this true unit circle. The baseline at t=a_j+arcsin A has local coordinates (A,λ,0). As in 180, the displacement of any actual center of the bank from this baseline node in local coordinates is
\[
 d_{A,s}(\epsilon)=\lambda(0,V_1(\epsilon s)-1,V_2(\epsilon s)).
\]
In global coordinates use the fixed orthonormal frame at a_j. The displacement tends to zero as ε→0 for each fixed horizontal node, and its size can be made arbitrarily small; all data tend to the same circle center O since the local site tends to (0,1,0).

Enumerate countably all required finite switching banks with repetitions, as in 180. At bank j let d_a=C^{-4H_a}>0 be the fixed code of each distinct source start a (use a different letter from the vector displacement), and Q_j the finite maximum number of its queries for any one start. Choose a positive anchor a_j as small as needed, decreasing rapidly enough that intervals I_j=(a_j,3a_j/2) are disjoint, within (0,T), and accumulate only at 0. Set the common bank horizontal scale q=a_j, so w_a=a_j d_a. For each query of start a choose a distinct positive integer n satisfying
\[
             a_j+\frac{w_a}{9}< \frac1n < a_j+\frac{w_a}{7}.        \tag{3}
\]
Such integers exist in any prescribed finite number: this interval in reciprocal coordinate z=1/t has length
\[
 \frac{1}{a_j(1+d_a/9)}-\frac{1}{a_j(1+d_a/7)}
 = \frac{(2/63)d_a}{a_j(1+d_a/9)(1+d_a/7)}
                  \ \ge\ \frac{d_a}{50a_j},
\]
since 0<d_a≤1. Making a_j sufficiently small after the finite list of d_a makes this length >Q_j+2 simultaneously for all starts. One may choose a_j reciprocal to an integer as well, but it is not necessary. Distinct starts have disjoint intervals in (3), as their d_a differ by factors ≥C⁴. Across banks all the t nodes lie in disjoint I_j (since d_a≤1), so the integers n are all distinct globally. No claim of polynomially bounded integer n arises.

For a chosen integer n set δ=1/n−a_j>0 and A=sin δ. Since δ∈(w_a/9,w_a/7) and δ<1/4 if a_j small, the elementary real inequalities δ−δ³/6≤sinδ≤δ imply \(w_a/10<A<w_a/6\). Also λ=1−cosδ and exactly a_j+arcsin A=1/n (since 0<δ<π/2). The horizontal and baseline coordinates are now fixed, and the small epsilon choice is still completely free. Each actual center of bank j thus has distinct reciprocal-integer baseline parameter t_n=1/n. Its displacement in global coordinates, denoted d_n(ε_j), can be arbitrarily contracted by one common epsilon per bank, without any loss of the finite trace signs.

## 4. Exact Fourier cardinal interpolation and global normal convergence

For a positive integer n define the entire sinc cardinal function on C
\[
 S_n(z)=\frac{(-1)^n\sin(\pi z)}{\pi(z-n)}
       =\frac{\sin(\pi(z-n))}{\pi(z-n)}
       =\int_{-1/2}^{1/2}e^{2\pi i u(z-n)}\,du.
\]
Its removable value at z=n is one, and at every other integer m is zero. The last equality follows by elementary integration of the exponential including the removable value. In particular for all complex z,
\[
                         |S_n(z)|\le e^{\pi|\operatorname{Im}z|}
\]
uniformly in the integer n. This is the exact cardinal-sampling property and the Fourier bandlimit; we do not approximate nodal values numerically.

Fix b>1 and choose a positive integer Aexp (denoted a below only within the damping formulas) so that \(b_* =1+1/a\le b\). Write
\[
          D_a(z)=\exp[-\exp(z^a)],\qquad
          A_n=\exp(\exp(n^a))\, d_n(\epsilon_j)
                     \quad(n\text{ in bank }j).
\]
The notation A_n here is a vector coefficient, distinct from the horizontal center coordinate A and the original digit exponential code. For each bank j choose ε_j so small that all its data lie within 1/j of O and
\[
              \sum_{n\text{ in bank }j}|A_n|\le \eta'2^{-j}
\]
for any prescribed small η'>0. This is possible because each bank has finitely many fixed positive integers n, the weights exp(exp(n^a)) are fixed finite positive reals, and every displacement d_n(ε_j) tends to zero as ε_j→0. The trace signs are independent of the choice of epsilon as proved in §3. If a required table repeats later, the data localization can be arbitrarily small. We make no representability/bit-length claim for these exceptionally small epsilons.

Since Σ_n|A_n|≤η', the vector-valued series
\[
                         F(z)=\sum_n A_n S_n(z)                    \tag{4}
\]
converges absolutely uniformly on every compact subset of C by the displayed sinc bound. Thus it is entire (normal holomorphic convergence); real-valued on the real axis, with \(|F(z)|\le\eta'e^{\pi|\operatorname{Im}z|}\). Equivalently it is the entire Fourier transform of the continuous vector density \(\sum_n A_n e^{-2\pi iun}\) supported on u∈[−1/2,1/2]: its uniform absolute Fourier series permits integration term by term. This is the source of the uniform complex bound independent of how large/dense the finite node banks are.

Define the curve perturbation for real t>0 by
\[
                  g(t)=D_a(1/t)\,F(1/t)
                      =\exp[-\exp(t^{-a})] F(1/t),              \tag{5}
\]
and set g(t)=0 for t≤0. The formula for t≠0 in the complex variable is holomorphic on C\{0}; product/composition of entire F and D_a with reciprocal. On the real positive axis at every selected node t_n=1/n, (4) gives exactly A_n by the cardinal identities, so
\[
              g(1/n)=D_a(n)A_n=d_n(\epsilon_j).
\]
There is no interference from any other bank, as all other S_m(n)=0. Thus γ=γ₀+g passes through every exact required center at its prescribed baseline node. The same interpolation intrinsically preserves the baseline at the unused reciprocal integers. It remains to prove that the curve is smooth with the desired near-quasianalytic derivative estimates at 0; holomorphic convergence alone would not suffice at that puncture.

## 5. Cauchy estimates at the exceptional endpoint; all orders simultaneously

For 0<t≤T take a complex disk |ζ−t|≤c_a t^{a+1}, where c_a>0 is a small fixed constant depending on the damping integer a (we can take T<1/4 and shrink the baseline arc, harmless). By the elementary derivative bound for ζ^{-a} along the segment from t to ζ, with |ζ|≥t/2, choosing c_a≤1/(100 a 2^{a+1}) ensures
\[
             |\zeta^{-a}-t^{-a}|\le 1/100 .
\]
Therefore
\[
 \operatorname{Re}\exp(\zeta^{-a})
   =\exp(\operatorname{Re}\zeta^{-a})\cos(\operatorname{Im}\zeta^{-a})
   \ \ge\ \tfrac12\exp(t^{-a}).
\]
Also \(|\zeta^{-1}-t^{-1}|\le 2 c_a t^{a-1}\le2c_a\), since a≥1, T<1. By (4) the entire F at ζ^{-1} has size ≤η' exp(2π c_a). Applying Cauchy's derivative estimate to the genuine holomorphic (5) on this disk gives, for every integer m≥0,
\[
 |g^{(m)}(t)|
 \le C\eta' m!(c_a t^{a+1})^{-m}
                       \exp[-\tfrac12\exp(t^{-a})].             \tag{6}
\]
In particular, for each fixed m this tends to zero faster than any finite power of t as t→0+, which proves the smooth extension by zero to the left with all derivatives zero at 0 (inductively using difference quotients). Every derivative in this statement is the actual derivative of the normal limit (5), not an exchange of an unjustified singular series at 0.

For the uniform class bound, put z=t^{-a}≥T^{-a}>0. Then \(t^{-(a+1)m}=z^{b_*m}\), where b_*=1+1/a. For m≥1, the derivative of the log of \(z^{b_*m}e^{-e^z/2}\) is \(b_*m/z-e^z/2\), negative once z≥max(1,ln(2b_*m)). Consequently its supremum for z≥T^{-a} is at most \(\max(T^{-a},1,\ln(2b_*m))^{b_*m}\) (drop the exponential factor at the maximum). For m=0 the quantity is bounded by 1. Absorbing fixed T,a,c_a into the exponential constants of the derivative bound yields
\[
              \sup_{[0,T]}|g^{(m)}|
       \le C_{a,T}^{m+1}\eta' m!(\ln(e+m))^{b_*m}               \tag{7}
\]
for all m simultaneously. On a slightly larger interval to the right of T, analyticity of (5) gives conventional factorial derivative estimates on each compact piece bounded away from 0, while the left half-interval is identically zero. Thus the real extension belongs to \(\mathcal D_{b_*}\subseteq\mathcal D_b\) on an open neighborhood of the entire compact parameter interval. The analytic baseline's derivatives are also in that class. Since for every σ>1, \((\ln(e+m))^{b_*m} \le C_\sigma^m (m!)^{\sigma-1}\) (take logs and use ln ln m=o(ln m)), this one fixed curve even belongs to all Gevrey classes of order σ>1. Its nonflat perturbation with identically zero endpoint Taylor series prevents real analyticity across 0.

By taking η' sufficiently small in the weighted coefficient choice, (7) gives any required finite C^m closeness to baseline and also \(\|g'\|_\infty,\|g''\|_\infty<0.1\). Since γ₀'s x-coordinate derivative is cos t>√2/2 on this short arc, γ remains injective and regular. Its tangent-normal cross product differs from γ₀'×γ₀'' of magnitude 1 by ≤|g'|+|g''|+|g'||g''|<0.21, hence curvature is positive at all t including the flat-perturbation endpoint. Compactness follows from the closed parameter interval. All exact centers prescribed by §3 lie on this fixed curve by the cardinal interpolation. No physical unit-ball trace was perturbed afterwards.

## 6. Sharp profile and the analytic endpoint distinction

Repeat every finite required bank at arbitrarily late indices, as in 180. By the exact unit-ball implementation and arbitrary epsilon freedom, all witness centers appear on this single curve with radius 1, all bank signs remain strict and actual data may lie in an arbitrarily small neighborhood of the same O. Finite replication/filler and exact size controls follow from 180. The existing main b=1 table combinatorial lower transfers for every finite bank used by the leading pointwise profile and compact critical common-sample result. Unrestricted ball leading upper is unchanged. This proves theorem B with the claimed sharp logarithm despite real analyticity on the entire positive interval and ultradifferentiability arbitrarily near the quasianalytic threshold.

For every fixed δ>0, the restriction [δ,T] is analytic on an open neighborhood, so theorem A's finite affine-span zero bound (regardless of any chosen b) and 179 preclude full log for that truncated arc even if the radius is free. Thus the hard behavior is genuinely enabled by the single exceptional accumulating endpoint; regularity and nonvanishing curvature elsewhere do not suffice. The two branches prove a sharp threshold b=1 for **possible** full log among fixed center curves in these logarithmic Denjoy–Carleman classes. The log-net complexity is tied to quasianalyticity (uniform zero control), not just Hausdorff dimension or classical curvature.

The construction is explicit only as an existence proof whose finite center/sample margins can become extremely small. It does not give short coordinates, a fixed data distribution, a common all-k sample, or a general classification for all Denjoy–Carleman sequences beyond the explicit near-quasianalytic logarithmic family. A quasianalyticity-to-uniform-s proof itself applies more generally as stated. Native controls certify the integer reciprocal node allocation with exact inequalities (including the true sine interval), robust physical unit-ball signs for those actual transcendental center intervals, and the sinc cardinal identity at integer nodes. The analytic normal convergence and derivative estimates are proved, not asserted from a numerical plot.
