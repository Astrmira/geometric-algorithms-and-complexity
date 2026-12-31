# C1: All-radius balls on fixed analytic surfaces of revolution have vanishing full-log fixed-law coefficient

This proves a significant new two-dimensional rectifiable-law case, including true focal degeneracies. The bridge is a finite inner-rectangle approximation with **fixed parameter dimension**, plus a many-ghost-sample tail lemma; an ordinary VC union bound whose exponent grows with the number of proxy pieces would not prove the critical threshold result.

## Statement

Let \(I=[z_0,z_1]\) be a nondegenerate compact interval, \(J=[\theta_0,\theta_1]\) a nondegenerate compact angular interval of length at most \(2\pi\), and \(\rho\) a fixed positive real analytic function on a neighborhood of \(I\). Consider the genuine surface-of-revolution chart
\[
 X(z,\theta)=(\rho(z)\cos\theta,\rho(z)\sin\theta,z).
\]
If the angle interval is a whole period, identify the two endpoints (a null set). The probability law \(\mu\) is the pushforward of any measurable parameter-plane density \(w(z,\theta)\) on the full rectangle \(I\times J\), with \(0<m\le w\le M<\infty\) almost everywhere. This is equivalent to bounded positive surface density because the induced area Jacobian is positive and bounded. Query centers and radii are **unrestricted**; all ordinary open or closed Euclidean 3D balls.

Then the measure-net size is \(O_{\rho,I,J,m,M}(R)\). Furthermore, for every fixed \(\kappa>0\), almost surely on one iid sequence of actual labels, for all sufficiently large \(N\) simultaneously for all \(k\ge\kappa\ln N\),
\[
 \tau_k(P_N)\le C_{\mu,\rho,\kappa} R[1+\ln\ln(4+R)],\qquad R=N/k. \tag{1}
\]
Consequently the complete full-log coefficient vanishes uniformly:
\[
 \lim_{D\to\infty}\limsup_{N\to\infty}
 \max_{1\le k\le N,\ N/k\ge D}
 \frac{\tau_k(P_N)}{(N/k)\ln(2+N/k)}=0 \quad\text{almost surely.} \tag{2}
\]
For each fixed \(\kappa\) (1) also holds in expectation, using probability of failure \(O(N^{-3})\) in the proof below and the trivial bound \(N\). These constants can be very large as \(\kappa\downarrow0\). The theorem is genuinely about all ball radii, does not require nonfocal Hessians, and extends the circle-cylinder case to every fixed analytic positive radial profile, including polynomial profiles of arbitrary fixed degree.

No finite-stock worst-case C1/C2 or arbitrary smooth patch closure is asserted.

## 1. Uniform local Bernstein/Markov-type bound for a fixed analytic function space

Let \(V\) be a fixed finite-dimensional vector space of real analytic functions on a neighborhood of \(I\). There is a finite constant \(C_V\) with
\[
 \|v'\|_{\infty,K}\le C_V |K|^{-1}\|v\|_{\infty,K} \tag{3}
\]
for every nondegenerate closed subinterval \(K\subset I\), all \(v\in V\). This is not true for arbitrary smooth spaces without control of flatness.

Choose a basis and use Euclidean coefficient norm \(\|v\|_V\). Analytic uniqueness and compactness of the coefficient unit sphere times \(I\) give \(q<\infty,c>0\) with \(\max_{0\le j\le q}|v^{(j)}(x)|\ge c\|v\|_V\) for all \(x\in I\); otherwise a subsequence with increasingly many zero derivatives would converge to a nonzero function with all derivatives zero at one point. Uniform derivative upper bounds of each fixed order follow from finite dimension. Center a small \(K\) at \(x\), write its length \(\ell\le1\), and scale it to \([-1,1]\). The degree-\(q\) truncated Taylor polynomial then has some coefficient of magnitude at least \(c'\ell^q\|v\|_V\). By polynomial norm equivalence on \([-1,1]\), its sup norm is at least \(c''\ell^q\|v\|_V\). The remainder has sup norm \(O(\ell^{q+1}\|v\|_V)\), so for sufficiently small \(\ell\), \(\|v\|_{\infty,K}\ge c'''\ell^q\|v\|_V\) and the polynomial's sup is at most a fixed multiple of that of \(v\). Ordinary polynomial Markov after scaling bounds its derivative by \(O(\ell^{-1}\|v\|_{\infty,K})\); derivative remainder \(O(\ell^q\|v\|_V)\) is smaller than the same bound. For \(\ell\) bounded below, compactness of intervals and analytic uniqueness give a uniform positive lower bound on \(\|v\|_{\infty,K}/\|v\|_V\), completing (3).

In particular, the positive components of a nonzero \(v\in V\) have the following shape property: on the closure \(K\) of any positive component, a subinterval of length \(c_V|K|\) has \(v\ge\tfrac12\max_K v\). Indeed \(v\ge0\) on \(K\), so (3) controls a one-sided neighborhood of a maximizer by its peak. A constant identically positive function causes no exception.

The finite-dimensional analytic spaces used below are uniformly definable in the restricted real analytic structure \(\mathbb R_{\rm an}\), which is o-minimal (Denef–van den Dries, *p-adic and real subanalytic sets*, Annals 128 (1988), 79–138, https://annals.math.princeton.edu/1988/128-1/p04). Uniform finiteness of components follows from cell decomposition. This can also be seen for nonzero functions of a fixed analytic space by the finite jet lower bound above and Rolle: sufficiently many distinct zeros in a sufficiently short interval put zeros of all derivatives through order \(q\) there, making their values at a point small by the next-derivative bounds and contradicting the jet bound. Hence uniform finite zero counts hold for the finite analytic spaces used in the profiles and their derivatives.

## 2. Actual spherical traces admit a finite internal rectangle approximation

Parametrize the ball center as \((s\cos\phi,s\sin\phi,t)\), where \(s\ge0,\phi\in[-\pi,\pi]\), and radius \(r\). For \(s>0\) the exact ball trace is the angular interval condition
\[
 \cos(\theta-\phi)\ge 1-\frac{H(z)}{2s\rho(z)},\qquad
 H(z)=r^2-(\rho(z)-s)^2-(z-t)^2, \tag{4}
\]
with strict inequality for open balls. Put \(v(z)=H/(2s\rho)\), \(\Phi(u)=1-\cos u\) on \([0,\pi]\); the angular half-width \(b(z)\) is the inverse \(\Phi^{-1}(v(z))\) clamped to \([0,\pi]\), with empty trace when \(v<0\). Values \(v=0\) may give single rays for closed balls (null area).

Cut \(J\) at the centers and antipodes of the finitely many relevant translates \(\phi+2\pi m\). On each resulting angular half-interval, distance \(u=|\theta-\phi-2\pi m|\) is an affine coordinate in a fixed interval \([d_0,d_1]\subset[0,\pi]\). For that piece, the true trace has angular width
\[
 l(z)=[\,\min(d_1,b(z))-d_0\,]_+ . \tag{5}
\]
Only pieces of positive angular length matter for area. Its positive support is exactly where
\[
 \widetilde H(z)=H(z)-2s\rho(z)\Phi(d_0)>0.
\]
All such functions, with freely varying original ball and clipping parameter, belong to the **fixed** finite-dimensional analytic space
\[
 V=\operatorname{span}\{1,z,z^2+\rho(z)^2,\rho(z)\}.
\]
Thus there are uniformly finitely many positive components, treating an identically zero function as having no positive component. Work on the closure \(K\) of one positive component. Let \(L_*=\max_K l>0\). Choose the subinterval of length \(c_V|K|\) with \(\widetilde H\ge\frac12\max_K\widetilde H\), supplied by (3). On this subinterval,
\[
 \frac{\widetilde H(z)}{2s\rho(z)}
 \ge c_\rho
 \max_K\frac{\widetilde H}{2s\rho},
 \qquad c_\rho=\frac{\min_I\rho}{2\max_I\rho}>0.
\]
The maximum on the right is at least \(\Phi(d_0+L_*)-\Phi(d_0)\). On \([d_0,d_0+L_*]\subset[0,\pi]\), \(\sin\) is nonnegative concave; its average over the interval is at least half its maximum (integrate piecewise linear chords to a maximizer). In particular, for \(0\le\gamma\le1\),
\[
 \Phi(d_0+\gamma L_*)-\Phi(d_0)
 \le 2\gamma[\Phi(d_0+L_*)-\Phi(d_0)]. \tag{6}
\]
It follows from (5) and (6) that \(l(z)\ge(c_\rho/2)L_*\) on the chosen subinterval: if \(l\) were smaller it would not yet be clipped at the upper endpoint, and its \(\Phi\)-increment would be too small. Hence the area of this component piece obeys
\[
 \int_K l(z)\,dz\ge c |K| L_* . \tag{7}
\]
This uniform **relative** lower bound works even for a very narrow angular clipping band, and even at an arbitrary focal radius. Simply using absolute approximation errors in the profile would fail for such tiny pieces.

The function \(l\) has uniformly bounded variation relative to \(L_*\) on each \(K\): the derivative of \(H/\rho\) has numerator \(H'\rho-H\rho'\) in a fixed finite-dimensional analytic space, so either vanishes identically or has boundedly many zeros. Thus \(l\), a clipped nondecreasing function of \(v\), has boundedly many monotone pieces; \({\rm TV}(l)\le C L_*\). Divide \(K\) into \(q\) equal intervals, and on each choose the open rectangle in \((z,u)\) under the infimum of \(l\) on its closed subinterval, starting at \(d_0\). Discard zero-width rectangles. These are truly contained in the **strict** spherical trace, also for the closed-ball problem. The area missed (including endpoints of subdivisions, which are null) is at most
\[
 |K|\,{\rm TV}(l)/q \le (C/q)|K|L_*
 \le (C'/q)\int_K l.
\]
The positive components and angular halves are uniformly finite. If \(s=0\), the true trace is an entire angular strip at heights \(z\) satisfying \(\rho(z)^2+(z-t)^2\le r^2\) (strict for open). It is a bounded union of intervals and possibly isolated rows; choose the open interval strips directly. If the equality holds identically, the closed trace is the whole rectangle and the open trace empty. In that closed case use the interior of the parameter rectangle as proxy, contained in the true closed ball; one cannot demand the proxy be inside an empty open trace of a sphere coinciding with the entire support. Generally proxies are subsets of the specific open/closed trace, with strict containment in physical ball interior in all \(s>0\) positive-width cases.

Thus for each desired \(\delta>0\) there is a fixed integer \(L_\delta\), and a deterministic finite union \(U_B\) of at most \(L_\delta\) axis-aligned open parameter rectangles contained in the real trace \(B\), with
\[
 \mu(B\setminus U_B)\le\delta \mu(B). \tag{8}
\]
Choose \(q\) large enough in the Lebesgue-area estimate to absorb the fixed density ratio \(M/m\). All null isolated rows/rays can remain outside the proxies. This conclusion covers closed-ball adaptive sample hits on such rows later, because the omitted set is treated as an actual range family, not discarded from the sample by a per-ball probability argument.

## 3. Why the missing-domain shatter exponent remains four

The proxy construction above is uniform definable in \(\mathbb R_{\rm an}\) for each fixed \(\delta\): the analytic \(\rho,\cos\) on bounded chart/angle intervals, the monotone inverse on \([0,\pi]\), and finite arithmetic, min/max, positive-component endpoints ordered increasingly, interval subdivision and infima over compact intervals are all definable. The finitely many angular halves can be indexed by finitely many integer translates covering the fixed interval \(J\); the finite component bound pads missing indices with empty pieces. This introduces **no free extra parameters**: all components, infima, and proxy rectangles are functions of the same four sphere parameters \((s,\phi,t,r)\). The density \(w\) need not be definable, as it only chose the fixed integer \(q\) through \(M/m\). Thus both \(\mathcal B=\{B\}\) and \(\mathcal D_\delta=\{B\setminus U_B\}\) are uniformly definable families with four parameter variables. By the VC-density theorem for o-minimal structures (Aschenbrenner, Dolich, Haskell, Macpherson, Starchenko, *Vapnik–Chervonenkis density in some theories without the independence property, I*, Theorem 1.1 / 6.1, https://arxiv.org/abs/1109.5438), each has shatter function at most \(C_\delta n^4\). The constant can depend arbitrarily on the number of proxy rectangles, but the **exponent is fixed** and does not grow when \(\delta\downarrow0\). This is precisely what allows the following rare-event argument to work at every constant multiple of \(\ln N\).

## 4. Many-ghost-sample lemmas: arbitrary logarithmic threshold coefficient

Here is the probability argument in full. For a definable family \(\mathcal F\) with shatter bound \(C_\mathcal F n^p\) denote by \(n_E\) the count in an iid sample of size \(N\). Fix any \(\beta>0\). Constants depending on \(p,\beta\), with the family-dependent prefactor, can make each failure bound summable in \(N\), indeed \(O(N^{-3})\).

First, there is \(A>0\) such that eventually almost surely
\[
 \mu(E)\le A n_E/N\quad\text{for every }E\in\mathcal F
                          \text{ with }n_E\ge\beta\ln N. \tag{9}
\]
For a sample violating this bound through \(E\), an independent ghost sample of size \(N\) has count of expected size \(>A n_E\), and with conditional probability \(\ge1/2\) at least \(A n_E/2\) by Chernoff for large \(N\). Pool the \(2N\) labels and take a uniformly random \(N\)-subset as the original sample, by exchangeability. For any one pooled trace of size \(v\) with that split event, \(v\ge(1+A/2)n_E\) and at most \(v/8\) trace labels are original for \(A\ge14\). The probability of such a split is at most
\[
 \binom v{\lceil7v/8\rceil}2^{-\lceil7v/8\rceil}\le e^{-c v}
\]
for an absolute \(c>0\) (entropy bound for binomial coefficients). Indeed any specified subset of at least \(\lceil7v/8\rceil\) trace marks is all ghost with probability at most \(2^{-\lceil7v/8\rceil}\) under sampling without replacement. Union over at most \(C_\mathcal F(2N)^p\) realized traces and \(v\ge(1+A/2)\beta\ln N\) yields probability at most \(2C_\mathcal F(2N)^p e^{-c(1+A/2)\beta\ln N}\), summable with arbitrarily high polynomial decay as \(A\) increases.

Second, there is \(\eta>0\) so small that eventually almost surely
\[
 \text{no }E\in\mathcal F\text{ has } n_E\ge\beta\ln N
                 \text{ and }\mu(E)\le\eta n_E/N. \tag{10}
\]
Take \(M_g=\lfloor1/(4\eta)\rfloor\) independent ghost samples of size \(N\) each. For an original violating witness, the pooled ghost expected count is at most \(M_g\eta n_E\le n_E/4\). With probability at least \(3/4\) ghost count is at most \(n_E\). Conditional on the whole \((M_g+1)N\)-sample pool and a uniformly random original subset of size \(N\), its pooled trace size \(v\) therefore requires original count at least \(v/2\) and has \(v\ge\beta\ln N\). For a **fixed** pooled trace,
\[
 \Pr[\text{at least }v/2\text{ originals}]
 \le 2^v(M_g+1)^{-\lceil v/2\rceil}
 \le [4/(M_g+1)]^{v/2}.
\]
This follows by the same union over subsets of marked labels, each all original with probability at most \((M_g+1)^{-\lceil v/2\rceil}\). Union over at most \(C_\mathcal F((M_g+1)N)^p\) pooled traces proves the failure bound
\[
 2C_\mathcal F((M_g+1)N)^p
           [4/(M_g+1)]^{\beta\ln N/2}.
\]
Choose \(\eta\) sufficiently small for \(M_g\) huge, giving again arbitrarily high polynomial decay exponent. The standard two-sample argument alone could not make the exponent grow arbitrarily at a fixed \(\beta\); this is the purpose of the many ghosts.

For complete measurability justification in these arguments, the **pooled split events** discard the condition involving \(\mu(E)\) and are definable existential events over the finite samples and real parameters, hence Borel by o-minimal cell decomposition. For any violating original sample, a witness makes the corresponding split event conditional probability at least \(1/2\). Thus the violating event is contained in the measurable event of conditional probability at least \(1/2\), even if one wishes to avoid choosing measurable witnesses for an arbitrary density. The displayed bounds are valid in outer probability. Summability gives almost-sure eventual statements. No independence between original prefixes is needed.

## 5. Net consequences

For fixed \(\kappa>0\), first apply (9) to \(\mathcal B\) with \(\beta=\kappa\), \(p=4\), obtaining \(A\). Choose \(\delta>0\) sufficiently small that \(2A\delta\) is the admissible \(\eta\) in (10) for \(p=4,\beta=\kappa/2\). The choice in (10) of \(\eta\) for a prescribed polynomial decay exponent is independent of the family prefactor; this avoids circularity even though \(\mathcal D_\delta\) is chosen after \(\delta\). Then apply (10) to \(\mathcal D_\delta\). For any actual ball with \(n_B\ge k\ge\kappa\ln N\), if the omitted count \(n_{B\setminus U_B}\ge n_B/2\), by (8),(9) its mass is at most \(\delta A n_B/N\le 2\delta A n_{B\setminus U_B}/N\), contradicting (10). Hence at least half the sampled heavy labels lie in \(U_B\), and one of the at most \(L_\delta\) **actual contained** rectangles has at least \(k/(2L_\delta)\) labels. The known strong-net theorem for planar axis-parallel rectangles (Aronov, Ezra and Sharir, *Small-Size \(\epsilon\)-Nets for Axis-Parallel Rectangles and Boxes*, SIAM J. Comput. 39 (2010), https://doi.org/10.1137/090762968) yields an actual-label net of size \(O_\delta(R[1+\ln\ln(4+R)])\), hitting these rectangles at threshold \(\lceil k/(2L_\delta)\rceil\). This proves (1). The event is for all balls of count at least \(\kappa\ln N\), so applies simultaneously to all such thresholds. The failure probability can be \(O(N^{-3})\), allowing the expectation conclusion stated above.

For \(k<\kappa\ln N\), simply use \(\tau_k\le N=kR\); in that range \(\ln(2+R)\ge(1-o(1))\ln N\), so normalized size is at most \(2\kappa\) for sufficiently large \(N\). For the complementary range divide (1) by \(R\ln(2+R)\) and send \(R\to\infty\). Taking a countable sequence of \(\kappa\downarrow0\) proves (2).

For measure nets, take \(\delta=1/2\) in (8); one proxy rectangle has probability at least \(1/(2L_\delta R)\), hence parameter area at least \(1/(2M L_\delta R)\). A deterministic digital net of \(O(R)\) support points in the full parameter rectangle hits every axis-aligned rectangle of that much parameter area. For example on the affinely scaled unit square take the \(2^a\) bit-reversal point set \((i/2^a,\operatorname{rev}_a(i)/2^a)\), \(0\le i<2^a\). Every dyadic rectangle with side exponents summing to \(a\) contains one point by fixing disjoint prefix/suffix bits. Every open interval contains a dyadic cell of length at least a fixed fraction of its length *strictly in the interval*, and thus every open axis rectangle of area at least \(C2^{-a}\) contains a dyadic product cell of area at least \(2^{-a}\) and hence one of exact area \(2^{-a}\). Select \(2^a=O(R)\) large enough. The full parameter rectangle is support, so the images of these points are valid support stations. This proves the \(O(R)\) measure assertion.

## Scope, relation to the conjecture, and controls

The preceding proof is purposely for full parameter rectangles with bounded density, a rotationally symmetric *analytic* chart with \(\rho>0\), and actual ordinary spherical ranges. Multiple such patches and atoms can be combined by the separate finite-component exhaustion argument **when each component law satisfies the bounded full-rectangle hypothesis**; that argument does not automatically make an arbitrary measurable subdomain have the same rectangle approximation. General analytic surfaces without rotational symmetry can have moving angular endpoints and very thin tilted strips; boundedly many *axis-aligned* inner rectangles of comparable area need not exist. General \(C^2\) profiles need not have the uniform relative analytic Markov bound (3). The unrestricted smooth 2D rectifiability conjecture remains open.

check.js separately verifies the actual true spherical containment of rational inner rectangles on real polynomial radial-profile surfaces (using rational circle parameters and exact polynomial Bernstein bounds), and the hypergeometric subset-selection inequalities for finite pools using exact binomial counts. The asymptotic theorem is not an experimental fit. The check uses a subset of the physical analytic class, not a reproduction of the abstract o-minimal theorem.
