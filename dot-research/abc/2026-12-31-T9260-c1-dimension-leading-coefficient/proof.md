# Ambient lower local dimension controls the leading fixed-law strong-net coefficient

This proves a new unrestricted ordinary 3D ball upper, complementary to packets 86–87. It concerns every compact fixed probability, with no smoothness, no power-slab or Fourier assumption and no bit bound. The full-dimensional case gives exactly zero leading logarithmic coefficient, though not in general a double-logarithmic upper: the full-dimensional examples of 86–87 demonstrate this distinction.

## 1. Statements and conventions

Let μ be a compact probability on R³ and
\[
 \underline d_\mu(x)=\liminf_{t\downarrow0}
           \frac{\ln\mu(B(x,t))}{\ln t}
\]
at support points (ordinary open Euclidean balls; changing radius by a fixed multiplicative constant does not matter). Write \(H(\mu,R)\) for the minimum cardinality of a finite set of actual support points hitting every ordinary open ball of μ-mass at least \(1/R\). Denote \(h(\mu)=\limsup_{R\to\infty}H(\mu,R)/(R\ln R)\).

**Theorem.** There is an absolute constant C such that if \(\underline d_\mu(x)\ge s\) μ-almost everywhere, \(0\le s\le3\), then
\[
 h(\mu)\le C(3-s).
 \tag{1}
\]
In particular full lower local dimension 3 almost everywhere implies \(H(\mu,R)=o(R\ln R)\) as R→∞ over all real mass scales. For an arbitrary compact law,
\[
 h(\mu)\le \mu\{x:\underline d_\mu(x)<3\}.
 \tag{2}
\]
Here the coefficient in (2) is one, using main's sharp finite leading upper for ordinary spatial balls. The proof of zero coefficient and the dimensional-deficit estimate (1) does not use that sharp constant. For all s close enough to 3, (1) is linear in the codimension rather than merely a qualitative limit as s increases to 3.

Only the deterministic support-point measure result is proved in this packet. The separate iid all-prefix version requires additional occupancy and empirical-count controls, not inferred merely from (1).

## 2. Conditional branching entropy of full-dimensional mass

Use half-open, axis-aligned dyadic cubes. For each of the \(3^3=27\) fixed translation vectors \(u\in\{0,1/3,2/3\}^3\), let grid \(\mathcal D_m^u\) consist of cubes of side \(2^{-m}\) with vertices in \(u+2^{-m}\mathbb Z^3\), \(m\ge0\). Each such system is nested because its translation does not change with m. Compact support intersects at most \(C_\mu 2^{3m}\) cubes at each level, where the constant depends only on a containing bounded box.

Fix a large integer q, to be chosen as a geometric constant below, and one residue class of depths modulo q. From a parent cube Q at depth m, its B=8^q descendants at depth m+q partition it. For a positive-mass Q let \(p_i=\mu(Q_i)/\mu(Q)\). Its conditional entropy \(E_Q=-\sum_i p_i\ln p_i\) is at most \(\ln B=3q\ln2\). Call Q weak if some descendant has \(p_i<1/(2B)\). By Pinsker's inequality for the relative entropy to the uniform law (or strict compactness on the B-simplex), there is a fixed constant \(a_q>0\) with
\[
 \ln B-E_Q\ge a_q
 \quad\hbox{for a weak Q}.
 \tag{3}
\]
For example the \(\ell^1\) distance from the uniform vector is at least \(1/(2B)\), giving \(a_q=1/(8B^2)\).

Draw one x from μ as a device for proving almost-everywhere assertions. For a fixed grid and residue sequence define
\[
 I_m(x)=-\ln\frac{\mu(Q_{m+q}(x))}{\mu(Q_m(x))}.
\]
All visited cubes are positive-mass almost surely. Conditional on the depth-m cube its mean is \(E_{Q_m(x)}\). Its conditional second moment is uniformly bounded in m because on the B-simplex
\[
 \sum_i p_i(\ln(1/p_i))^2\le B\max_{0\le p\le1}p(\ln(1/p))^2<\infty .
\]
Thus, along the residue sequence, \(I_m-E_{Q_m(x)}\) is a square-integrable martingale difference, with uniformly bounded second moment. The weighted series of these differences divided by their step indices converges almost surely by the L² martingale convergence theorem (sum of weighted second moments is finite); Kronecker's lemma gives the almost-sure averaged difference tending to zero.

The information increments telescope to minus the log mass of the final visited cube, up to the fixed first term. If \(\underline d_\mu(x)\ge s\), then for any η>0 eventually \(\mu(B(x,t))\le t^{s-\eta}\). A depth-m cube containing x is contained in \(B(x,2\sqrt3\,2^{-m})\), so
\[
 \liminf_{m\to\infty}\frac{-\ln\mu(Q_m(x))}{m\ln2}\ge s .
\]
It follows on the residue sequence, by the martingale average, that the mean conditional entropy has liminf at least \(s q\ln2\), or equivalently its mean deficit from \(3q\ln2\) has limsup at most \((3-s)q\ln2\). By (3), the upper frequency of weak ancestors on that residue sequence is at most \(a_q^{-1}(3-s)q\ln2\). The same upper-frequency bound, up to an absolute constant, holds among all integer depths in this grid by taking the finitely many residues and their weighted averages. Taking the finite union over the 27 grids multiplies the bound by at most 27. In particular at full lower dimension 3 the frequency tends to zero.

A second elementary almost-sure property is needed, in the opposite direction. For any fixed η>0, the probability that x is in a depth-m cell of mass below \(2^{-(3+\eta)m}\) is at most \(C_\mu 2^{-\eta m}\), by counting the intersected cells. Borel–Cantelli, in all 27 grids, gives
\[
 \mu(Q_m^u(x))\ge 2^{-(3+\eta)m}
 \quad\hbox{eventually in m, for almost every x}.
 \tag{4}
\]
This lower mass bound needs no dimension assumption. Thus the argument below does not confuse a support-hole test with a quantitative mass-hole test.

## 3. Adjacent real grid cells at a good geometric scale

Use the untranslated grid at scale \(r=2^{-j}\) for the actual guards. Fix a constant \(C_0=10\). Call a scale good for x if every untranslated cube S of side r whose closure is contained in \(x+[-C_0r,C_0r]^3\) has
\[
 \mu(S)\ge b_q r^{3+\eta},\qquad b_q=1/(2\cdot8^q).
 \tag{5}
\]
Choose a fixed integer d so that \(2C_0<2^d/3\), and put q=d+2 in Section 2. For large j (j≥d), the whole displayed neighborhood of x is contained in the interior of one cube of side \(2^d r\) from one of the 27 translated grids. In fact at a fixed scale \(2^{-(j-d)}\), the three grid phases in each coordinate modulo that side are spaced by one third of the side (since powers of two alternate modulo three). An interval of length less than one third of the side cannot meet all these boundary phases; choose a phase whose boundary avoids the entire closed interval. The coordinatewise choices give one of the 27 grids. The resulting cube Q contains x.

Its q-depth descendants have side \(r/4\). Any untranslated cube S of side r in the neighborhood contains in its *interior* the closure of at least one such descendant Q_i, by the spacing of the smaller aligned grid in each coordinate. This also avoids all half-open-boundary conventions. If Q is not weak and obeys (4), then
\[
 \mu(S)\ge\mu(Q_i)\ge\mu(Q)/(2B)
 \ge 2^{-(3+\eta)(j-d)}/(2B)\ge b_q r^{3+\eta}.
\]
Thus failure of goodness in (5) implies a weak ancestor at depth j−d in at least one shifted grid, or failure of (4). The latter happens only finitely often for almost every x. Section 2 therefore proves
\[
 \limsup_{J\to\infty}\frac{\#\{0\le j\le J:\ j\text{ is not good for }x\}}{J+1}
 \le C_2(3-s)
 \tag{6}
\]
for μ-a.e. x under the lower dimension assumption, with absolute C_2 depending on the fixed d,q only. Every event used is measurable: at each fixed j there are finitely many relevant untranslated cells near the compact support, and being within the stated neighborhood is a Borel condition on x.

## 4. Window guards, large-ball geometry, and residual tail

Let \(0<\delta<1/2\) and \(R\to\infty\). Use the integer scale window
\[
 j_c=\left\lfloor (1-\delta)\log_2 R/3\right\rfloor,\qquad
 j_f=\left\lfloor (1-\delta/2)\log_2 R/3\right\rfloor ,
\]
with \(r_c=2^{-j_c}, r_f=2^{-j_f}\). At every scale between j_c and j_f choose one actual support point in every untranslated cube of positive μ-mass. This is possible since μ is carried by its support. The union of chosen guards has size at most
\[
 C_\mu\sum_{j_c\le j\le j_f}2^{3j}
      \le C'_\mu R^{1-\delta/2}=O_\mu(R).
 \tag{7}
\]

Define the deterministic bad set \(A_R\) of support points for which no scale in this window is good in the sense of (5). If \(s=3\), then for every fixed δ>0, (6) ensures that almost every x eventually has a good scale in every such window: the window contains \((\delta/6)\log_2 R+O(1)\) integer depths, a fixed positive fraction of the depths up to j_f, whereas all bad depths there have fraction tending to zero. More generally the same is true if
\[
 \delta>2 C_2(3-s)
 \tag{8}
\]
with any fixed positive slack, by comparing the length of the window with the count bound (6) up to j_f≤(1/3)\log_2 R. Thus under (8) (or any δ>0 at s=3), \(\mu(A_R)\to0\) by dominated convergence. This holds over all real R, not just a subsequence: the depth count controls every sufficiently large index and hence every sufficiently large corresponding window.

Consider an actual open ball B(c,ρ) with ρ≥6√3 r_c and containing a point x outside A_R. Choose its good scale r≤r_c from the window. Write d_x=|x-c|. If d_x≥4√3 r, move from x toward the center c by distance \(3\sqrt3\,r\) to y. The closure of the untranslated cell of side r containing y has every point z at distance at most √3 r from y; hence \(|z-c|\le d_x-2\sqrt3\,r<\rho\). If \(d_x<4\sqrt3\,r\), use instead the cell containing x; its closure lies within distance \(d_x+\sqrt3r<5\sqrt3r<\rho\) of c. In both cases that cell's closure is wholly inside the original real ball, and wholly in \(x+[-10r,10r]^3\). Goodness ensures it has positive mass, so its actual support guard has been selected and hits B. The argument is valid even for x arbitrarily close to the ball boundary and for a very large or distant center.

Consequently a ball of radius at least \(6\sqrt3\,r_c\) avoiding the guards can contain no point of the good set, and if it has μ-mass ≥1/R, it has at least that mass in A_R. Put \(p_R=\mu(A_R)\). If \(p_R<1/R\) there is nothing to repair. Otherwise the usual finite-VC strong-net theorem, applied to the normalized restriction \(\mu|_{A_R}/p_R\) at relative threshold \(1/(Rp_R)\), gives a support-point repair set of size
\[
 O(p_R R\ln(2+p_R R))=o(R\ln R).
 \tag{9}
\]
It can be sampled from the actual restricted measure; its points belong to the original support almost surely. This is only a tail repair for missed large balls. No claim is made that all other balls contain a guard.

## 5. All remaining small balls and the linear codimension budget

Every ball of radius less than \(6\sqrt3\,r_c\) intersects at most an absolute number J_0 of untranslated cubes of side r_c (count coordinate intervals). If it has mass at least 1/R, one of these cubes Q has \(\mu(B\cap Q)\ge1/(J_0R)\). For every coarse cube of mass at least that threshold, take a VC strong net for its normalized mass at relative threshold \(1/(J_0R\mu(Q))\), using actual support labels in Q. The union hits every such heavy small ball. Its size is at most
\[
 C_3R\sum_Q\mu(Q)\ln(2+R\mu(Q)),
 \tag{10}
\]
where constants absorb J_0, the fixed VC bound and rounding for contributing cells. Noncontributing cells can be included in the sum without harm. For a.e. x with lower local dimension ≥s, the containing untranslated coarse cube Q_R(x) has mass at most \((2\sqrt3\,r_c)^{s-\eta'}\) eventually for any η'>0, because it lies in the corresponding ball about x. Since \(r_c\asymp R^{-(1-\delta)/3}\),
\[
 \limsup_{R\to\infty}
 \frac{\ln(2+R\mu(Q_R(x)))}{\ln R}
 \le 1-(1-\delta)s/3 .
\]
For s>0 take η' down to zero; the s=0 bound is the immediate bound by one. The integrand is uniformly bounded for R≥2 since every cube mass is at most one. Reverse Fatou (or a bounded dominated limsup argument) gives the same limsup bound on the integral against μ. That integral equals the sum in (10) after dividing by ln R.

Combining (7),(9),(10) proves
\[
 h(\mu)\le C_3(1-(1-\delta)s/3)
 \le C_4(\delta+3-s)
 \tag{11}
\]
under (8). At s=3 send any fixed δ>0 down to zero, proving \(h(\mu)=0\). For \(3-s>0\) sufficiently small, choose δ a sufficiently large absolute constant times \(3-s\) strictly satisfying (8) and still less than 1/2. Then (11) proves (1). For larger \(3-s\), the usual distribution-free VC upper \(h(\mu)\le C_{\mathrm{VC}}\) suffices by increasing the absolute constant in (1). Neither the support box constant in (7) nor the speed of pointwise mass convergence affects the resulting leading coefficient.

## 6. Mixture and the sharp unit coefficient in (2)

First note that \(\underline d_\mu(x)\le3\) a.e.: the counting proof of (4) for one grid gives \(\mu(B(x,2\sqrt3\,2^{-m}))\ge\mu(Q_m(x))\ge2^{-(3+\eta)m}\) eventually for every positive rational η, hence the local lower dimension cannot exceed 3. The local dimension sets are measurable, as may be seen by taking limits along dyadic radii.

Let G be the set with full lower local dimension and let \(p=\mu(G^c)\). The conditional good law, if nonzero, has lower local dimension 3 almost everywhere: its ball masses are at most those of μ divided by \(\mu(G)\), giving lower dimension at least 3 at each such point, with the a.e. upper from the preceding counting argument. We have proved that this good law has zero leading coefficient, even if G is not closed: its probability support remains compact as a closed subset of the original compact support.

For arbitrary compact laws the leading coefficient is at most one by main's sharp finite leading ball-net upper (09-switch.tex, thm:profile, b=1). To transfer it to a general mass law, at a fixed R draw a sufficiently large finite iid stock so that every ball of mass ≥1/R contains at least the corresponding slightly shrunken relative fraction of labels, via finite VC relative approximation. Any sample-label net for that fraction is an actual support-point net for the original mass law. Repeated coincident labels cause no difficulty: on a finite multiset choose strict ordinary ball witnesses for its finitely many relevant traces by shrinking each ball just enough to exclude all outside boundary equalities while keeping the strictly inside labels. Then perturb repeated sites to distinct nearby ones, preserving all these finitely many strict signs, apply the finite upper, and map selected labels to the original sites. For empty traces no witness is needed. Choose the relative shrink error tending to zero as R→∞ and sample size sufficiently large at each R. The uniform leading finite bound gives the claimed coefficient one.

If 0<p<1, fix 0<ε<1. For every ball of total mass ≥1/R, either its mass from G^c is at least \((1-\epsilon)/R\), or its mass from G is at least \(\epsilon/R\). Use the bad conditional law's net at inverse threshold \(pR/(1-\epsilon)\), and the good conditional law's net at inverse threshold \((1-p)R/\epsilon\). The first has leading cost at most \(pR\ln R/(1-\epsilon)\) and the second has cost \(o(R\ln R)\) by the fixed ε and the full-dimension zero result. Their union covers all required balls. Decrease ε to zero to prove (2); cases p=0 and p=1 are precisely the established zero and universal-sharp cases.

## 7. Scope and structural consequence

This is ordinary 3D physical geometry plus entropy frequency, not an assumption of absolute continuity. It yields a natural sharp separation: local dimension arbitrarily close to 3 controls the leading log coefficient by its codimension, while exact full dimension forces its disappearance. Packet 86A conditionally on the critical short-bit full-log input provides positive coefficients for every s<3; its padding loss in the log ratio can be chosen proportional to 3−s (fix its bank polynomial exponent and choose small hard padding δ proportional to the desired codimension), so the near-3 linear upper scale is compatible with and conditionally attained in order by that forward mechanism. The unconditional full-dimensional singular Salem law of 87 still has its lower \(R\sqrt{\ln R}/g(R)\) at unbounded scales, showing why the conclusion here cannot be silently upgraded to an O(R ln ln R) bound. No finite free C2 closure or general finite-stock multiscale C1 lower/upper is claimed.
