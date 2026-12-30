# Fixed regular sampling laws cannot realize the full logarithm across a polynomial threshold window

Two precision-free consequences for the fixed-nonatomic-law version of C1. Volume-absolute-continuous laws cannot sustain a positive full-log coefficient even at any growing polynomial threshold. Regular fixed algebraic rank-13 surface laws inherit the book's integrated polynomial-height upper bound despite infinite coordinate precision, using uniform analytic sublevel control and inward trace transfer. These are restrictions on fixed sampling laws, not on arbitrary deterministic sample stocks.

## 1. Any fixed absolutely continuous volume law

Let \(\mu\ll\operatorname{Leb}_d\) be any probability on \(\mathbb R^d\), with its fixed measurable density f. No compact support, boundedness, regularity, support-interior, or positive lower density is assumed. Let \(P_N\) be the first N independent observations of this same law. For any fixed \(0<a<b<1\), write \(R=N/r\) for integer thresholds
\(r\in I_N=[N^a,N^b]\cap\mathbb Z\). We prove almost surely
\[
\tag{1}
\sup_{r\in I_N}\frac{\tau_r(P_N)}{R\ln(2+R)}\longrightarrow0 .
\]
Here all ordinary open Euclidean ball radii are allowed. This includes fat positive-volume sets with empty interior and arbitrary integrable unbounded densities, not merely regular convex supports.

### 1.1 Uniform good density points on an arbitrary measurable support

Fix any small desired tail mass \(\varepsilon>0\). By integrability and \(\mu(f>0)=1\), choose \(0<c<C<\infty\) and a bounded box so that
\[
A=\{c\le f\le C\}\cap\text{box}
\quad\text{has }\mu(A)\ge1-\varepsilon.
\]
For any prescribed small \(\theta>0\), the ordinary Lebesgue density theorem says that for a.e. p∈A, \(|A\cap B(p,s)|/|B(p,s)|\to1\) as \(s\downarrow0\). This holds also for μ-a.e. p∈A because μ has density. Consequently there is a measurable good subset \(G\subset A\) of \(\mu(G)\ge1-2\varepsilon\) and \(s_0>0\) such that
\[
\tag{2}
|B(p,s)\setminus A|\le\theta |B(p,s)|\quad(p\in G,\ 0<s\le s_0).
\]
Indeed the sets satisfying all these inequalities up to s=1/m increase to density points (one can restrict to rational s and use continuity of volume). Choose m large. The constants C,c and geometric constants below determine how small θ is taken; the resulting s_0 can be arbitrarily tiny but is fixed as N grows.

The good sampling submeasure \(\mu|_G\) has density bounded by C and bounded support. The upper grid-occupancy event at scale \(h=(C_2\log N/N)^{1/d}\) holds with summable failure probability: all deterministic h-grid cubes around the bounding box have good-label occupancy at most \(C_3 Nh^d\), by the binomial upper tail and a union bound, taking constants large. This implies that any ball with at least r/2 good labels has radius at least \(c_4 L\) for \(L=(r/N)^{1/d}\) and all r≥\(C_5\log N\). The argument is exactly the upper occupancy volume count: an h-grid cover of a radius-ρ ball has size \(O_d((1+\rho/h)^d)\).

### 1.2 Any ball with many good hits has a comparably massive inward subball

Take \(s=c_6 L\), choosing \(c_6\) so small that \(2s<c_4L\) and \(3s<L\). Suppose B has at least r/2 good hits. Pick one good actual hit p. Its radius is at least \(c_4 L\). Move p toward the ball center by 2s, or use the center if it is closer; obtain q with \(\|q-p\|\le2s\) and an open \(B(q,2s)\subseteq B\). The smaller ball \(B(q,s/2)\) is contained in \(B(p,L)\). For sufficiently large R, \(L\le s_0\); all r∈I_N eventually satisfy this uniformly. Its volume is a fixed fraction \((c_6/2)^d\) of \(|B(p,L)|\). Choose \(\theta<(c_6/2)^d/2\) in (2). Since f≥c on A,
\[
\tag{3}
\mu(B(q,s/2))\ge c \big(|B(q,s/2)|-|B(p,L)\setminus A|\big)\ge c_7 L^d=c_7 r/N .
\]
This works even if p lies on the boundary of a highly perforated support; the almost-full local *volume* on A, rather than an entire neighborhood contained in the support, supplies the mass. It also does not require q itself to be a good point.

The standard VC empty-range bound gives, with summable failure probability, that every ball of μ-mass at least \(c_7 N^{a-1}\) contains an observed label. For completeness, if an independent N-sample misses a range of mass ≥u, a second N-sample contains at least Nu/2 of it with probability at least 1/2 for Nu large. Given the 2N labels and a uniform random split, there are at most \((2N+1)^{O_d(1)}\) different ball traces by the Sauer lemma; the chance that a trace of size ≥Nu/2 entirely avoids one half is at most \(2^{-Nu/2}\). Thus this failure probability is at most \(2(2N+1)^{O_d(1)}2^{-Nu/2}\), summable for the stated u. The argument applies to open balls and needs no independence between different query events.

On that single event the ball in (3) contains an actual label from P_N. It lies in a fixed bounded enlargement of the good bounding box since L≤1 and \(\|q-p\|\le2s\). Choose a maximal s/2-separated subset Q of **all original sample labels in this enlarged box**, not just good ones. It has \(O_\varepsilon(L^{-d})=O_\varepsilon(R)\) labels by packing and covers every sample label in the box within s/2. Its mark nearest the inward-ball label lies within s of q, hence inside the original B. The choice Q may depend on r; all inequalities on the stock hold simultaneously at every r∈I_N.

### 1.3 The small bad-label tail costs only a small full-log coefficient

By a further summable binomial tail estimate, the number of labels outside G is at most \(3\varepsilon N\) for all large N almost surely. Any r-heavy ball not covered by the preceding argument has at least r/2 bad labels. The ordinary strong VC-net theorem on the actual bad-label subset at threshold \(\lceil r/2\rceil\) yields size \(O_d(\varepsilon R\ln(2+R))\) (empty if there cannot be such a heavy trace). Thus on the simultaneous good events,
\[
\tag{4}
\tau_r(P_N)\le C_\varepsilon R+C_d\varepsilon R\ln(2+R)\qquad(r\in I_N).
\]
All events used have summable failure probability for fixed ε and fixed a,b. As \(\min_{I_N}R\to\infty\), the limsup in (1) is at most \(C_d\varepsilon\). Intersect the probability-one events for a countable sequence \(\varepsilon\downarrow0\). This proves (1). For each law the trivial VC bound also gives the corresponding expected vanishing supremum by dominated convergence if desired.

This removes the lower-density, compact geometry and support-interior assumptions of the previous quasi-uniform sample result, at the weaker but essential conclusion o(full-log). It concerns any one fixed volume law, not a sequence of adversarial laws changing with N.

## 2. Uniform anti-concentration on a fixed analytic surface

For the next result, let S be a fixed compact real-analytic embedded surface (or finite union of regular compact analytic patches with analytic extensions). Assume no relevant connected component lies in a sphere or affine plane. Work with the standard spherical lift
\[
\Phi(x)=\frac{(2x,\|x\|^2-1)}{1+\|x\|^2}\in S^3.
\]
A physical ball outside power divided by \(1+\|x\|^2\) is an affine form on \(\Phi(x)\): with \(D=\|c\|^2-r^2\) it is
\[
(D+1)/2-c\cdot\Phi_{1:3}+(1-D)\Phi_4/2.
\tag{5}
\]
Use the compact coefficient family \(f_\nu(x)=\nu\cdot(1,\Phi(x))\) with \(\|\nu\|_\infty=1\), covering all nontrivial sign tests, including halfspace limits. An identically zero nonzero form on a connected S component would by (5) or direct clearing of the denominator assert that S lies in a sphere or a plane (a degenerate point cannot contain a regular 2D surface). Thus no such vanishing occurs.

Assume first that μ on S has bounded density with respect to the area measure. There are fixed constants \(C_8,\kappa>0\) such that uniformly on this compact coefficient family and all \(0<t\le1\),
\[
\tag{6}
\mu\{|f_\nu|\le t\}\le C_8 t^\kappa .
\]
A self-contained analytic finite-type proof follows. At any pair (x,ν), some finite derivative in a local analytic chart of \(f_\nu\) is nonzero, since if all derivatives at x vanished its analytic germ and hence its connected component would vanish. A nonzero mixed tensor derivative of some order k has a nonzero directional evaluation of order k (the homogeneous polynomial of the symmetric derivative tensor cannot vanish at all directions). By continuity there is a neighborhood of (x,ν), inside an analytic chart, where that same directional derivative has absolute value bounded below. Compactness of the surface and coefficient family gives a finite cover by such product neighborhoods, hence a uniform maximal derivative order m and positive lower bounds; use charts extended across patch boundaries if present.

On each local box aligned with the chosen derivative direction apply the one-dimensional sublevel estimate for a C^k function with absolute kth derivative at least b>0 on its interval:
\[
|\{u:|h(u)|\le t\}|\le C_k(t/b)^{1/k}.
\]
For example if the set has length ℓ, choose k+1 ordered points separated by \(\gtrsim_k\ell\) from it, and bound their kth divided difference by \(O_k(t/\ell^k)\); the mean-value formula for divided differences and the derivative bound imply the estimate. For k=0 the sublevel set is empty at sufficiently small t. Integrate along transverse chart coordinates, using bounded chart area Jacobians and bounded μ density; then sum the finite chart bounds. Taking \(\kappa=1/m>0\) (or any smaller positive exponent) gives (6).

## 3. Polynomial precision representative transfer, on the same rank-restricted surface

Assume now in addition that S is a fixed regular compact real algebraic/semialgebraic surface described by fixed algebraic coefficients and bounded-format equations, and its lifted fourteen-column evaluation family has rank at most 13 as in main `12-residual.tex`. Representatives must stay in this fixed S, not merely close in ambient space. The book's upper for bounded-degree polynomial-height algebraic samples on that locus is
\[
\tag{7}
\sum_{k=1}^N\tau_k(Q)
=O_S\!\left(N(\log N)^2/(\log\log N)^{1/64}\right)
\]
for affine signs on the spherical lift. We invoke that stated integrated theorem; we do not derive it here.

For the iid bounded-density area sample on S choose a very large fixed exponent B and \(t_N=N^{-B}\). Because S is a compact smooth surface, its area within any Euclidean ball of radius ρ is at most \(C_S\rho^2\) (finite bounded bi-Lipschitz surface charts suffice). Hence the probability of a pair of samples at distance at most \(4t_N\) is \(O(N^2 t_N^2)\), summable for B large. Almost surely eventually all their tiny neighborhoods are disjoint.

Replace each physical sample point X by a distinct real algebraic representative Y on the **same S** within Euclidean distance \(t_N\). Such representatives can be chosen with degree bounded independently of N and bit height polynomial in N (indeed \(O(\log N)\) with constants depending on the fixed description): take a closed rational tiny cube meeting S and inside that neighborhood, and apply ordinary real-algebraic sample-point existence/bit bounds for a fixed-dimensional, fixed-degree semialgebraic system with rational or fixed algebraic coefficients and \(O(\log N)\)-bit cube endpoints (e.g. cylindrical algebraic decomposition or fixed-format quantifier elimination). The closed cube avoids any issue about attainment at its edge. Distinct original neighborhoods ensure distinct Y labels. Such replacements may depend on the entire sample; no independence is needed for Q or the deterministic bound (7). The lift \(\Phi\) is uniformly Lipschitz on the compact neighborhood, so
\[
|f_\nu(X)-f_\nu(Y)|\le C_9 t_N
\]
uniformly for \(\|\nu\|_\infty=1\). Put \(e_N=C_9 t_N\) with C_9 enlarged if needed.

There is a uniform high-probability **critical-label bound**
\[
\tag{8}
\sup_{\|\nu\|_\infty=1}\#\{i:|f_\nu(X_i)|\le 2e_N\}\le C_{10}\log N.
\]
Indeed cover the compact coefficient family by a mesh of spacing \(c e_N\), size \(O(e_N^{-5})=N^{O(B)}\); representatives may lie on the coefficient unit sphere itself. If a label is within the left-hand threshold of some \(\nu\), its nearby grid form has magnitude at most \(3e_N\) because lift coordinates bounded. By (6) each such form's expected near-boundary count is \(O(N e_N^\kappa)\). Choose \(B\kappa>3\); then this tends rapidly to zero. A binomial tail at \(C_{10}\log N\) decays faster than any polynomial, paying for the polynomial coefficient mesh, and failure probabilities are summable. This proves (8) almost surely eventually.

For an original true query \(f_\nu<0\) with at least r hits, at least \(r-C_{10}\log N\) of them have \(f_\nu(X)<-2e_N\). Their rounded representatives satisfy \(f_\nu(Y)<-e_N\). The latter is a permissible shifted affine sign on the lift, so any strong net on Q at integer threshold \(r-s_N>0\), \(s_N=\lceil C_{10}\log N\rceil\), hits at least one such shifted test. Every hit Y of the shifted test has \(f_\nu(X)<0\) for its original corresponding label. Hence the actual deterministic transfer inequality on the good event is
\[
\tag{9}
\tau_r^{\rm balls}(P_N)\le \tau_{r-s_N}^{\rm affine}(Q)\qquad(r>s_N).
\]
No claim that all individual signs survive is needed; possible boundary labels are simply not used. The same proof works for different original row families of normalized affine signs. If the original ball convention is open, the strict negative test and shifted inward threshold guarantee strict physical hits.

Combining (7)--(9) with \(r\in I_N=[N^a,N^b]\cap\mathbb Z\), fixed \(0<a<b<1\), gives almost surely for all sufficiently large N,
\[
\tag{10}
\sum_{r\in I_N}\tau_r(P_N)\le
O_S\!\left(N(\log N)^2/(\log\log N)^{1/64}\right).
\]
Indeed \(r>s_N\) throughout the window and each shifted integer threshold is used only once, all within 1..N. In particular the harmonic fraction of thresholds in I_N on which \(\tau_r(P_N)\ge c (N/r)\ln N\), for any fixed c>0, is \(O((\log\log N)^{-1/64})\), and tends to zero. This transfers the main polynomial-precision sample separation to genuinely infinite-precision iid samples on these fixed regular algebraic surfaces. It is an integrated-window conclusion, **not** a uniform pointwise o(full-log) assertion like (1).

## 4. Tails, components and limitations

For an arbitrary area-absolute-continuous probability on the same regular S, truncate its density at a sufficiently large fixed constant, retaining all but ε mass. Conditional good observations have bounded density and the probability-one transfer above applies to their own i.i.d. sequence. Equivalently use the bounded submeasure directly in the union bounds. For the original N sample, the tail count is at most \(2\varepsilon N\) almost surely eventually. A query of size r has either≥r/2 good hits, covered by the good representative net at \(\lceil r/2\rceil-O(\log N)\), or≥r/2 tail hits, covered by a standard strong VC net on tail labels costing \(O(\varepsilon (N/r)\log(2+N/r))\). When summing over the polynomial window the integer threshold shift/reduction on the good part has multiplicity at most two; the tail contributes \(O(\varepsilon N(\log N)^2)\). Let ε decrease along a countable sequence. It follows that the normalized integrated ratio in (10) by \(N(\log N)^2\) tends to zero even with no bounded-density constant (no uniform rate claimed).

Plane and sphere components admit linear nets directly: on a plane ball traces are disks; on a fixed sphere in three dimensions ball power restricts to ordinary affine halfspaces (constant squared-radius term). Countable finite mixtures can be handled by first retaining finitely many components covering all but ε probability, allocating fixed shares of an original hit threshold among them; finite component constants and fixed threshold reductions preserve the o integrated scale, and the remaining tail is paid by the generic VC bound. Volume-law components of §1 can be included in the same conclusion. This gives numerous natural fixed nonatomic laws that cannot attain the proposed common full-log profile.

The hypotheses remain substantive. An arbitrary fractal/singular measure may have no polynomial sphere-boundary sublevel decay, or may be supported on a free three-dimensional stock without the rank-13 integrated bound. A fixed nonalgebraic smooth 2D surface need not have a rank-13 geometric locus admitting (7), even if it has analytic anti-concentration. The two conclusions here therefore do not resolve the general fixed-nonatomic-law or general free-stock C1 questions.

## 5. Exact and independent controls

The arbitrary-dimensional safe inward-ball geometry was independently replayed in the companion deterministic quasi-uniform packet on 339,968 actual samples and >11 million true ball signs. The volume-law extension uses the analytic density theorem plus summable uniform hit events, not a purported finite experiment proving a property of every L¹ density.

The included new exact replay exercises the representative transfer on the actual parabolic cylinder \(2z=y^2\): true sphere lifts, high-bit rational samples replaced by distinct low-bit rational points of that same cylinder, exact normalized spherical affine powers, uniform error checks, and actual inward shifted test inclusion for several query stocks. It additionally checks the rank-restricted algebraic nonvanishing of affine spherical tests on the cylinder by recovering coefficients from the real normalized power polynomial. The three banks use original rational perturbation exponents 20, 60 and 120, 42 distinct same-cylinder label replacements, 84 exact unit lifts, 5,796 real normalized ball powers, 207 coefficient-recovery controls, 2,898 normalized rounding errors, 569 inward strict label inclusions, 60 actual near-boundary cases, and 27 genuine strict-sign changes before inward repair. Thirty-six exact finite-family hitting transfers were exhaustively checked. Finite query stocks give exact hitting-number inequality controls; the theorem's simultaneous critical count and all-ball integrated assertion are analytical.
