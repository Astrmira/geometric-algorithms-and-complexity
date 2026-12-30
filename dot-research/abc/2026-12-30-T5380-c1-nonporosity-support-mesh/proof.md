# C1: full logarithmic mass-scale hardness requires genuinely thin support

## Theorems and scope

Ranges are free open balls in fixed dimension \(d\), primarily \(d=3\). For a compactly supported atomless law \(\mu\), its support is \(E\), of diameter \(D\), and \(T_\epsilon(\mu)\) is the minimum number of **points of \(E\)** meeting every open ball of mass at least \(\epsilon\). The distinction between these legal support points and arbitrary weak-net points matters.

For \(h>0\) and the fixed absolute constant \(\kappa=1/128\), define the local thick-support set
\[
 G_h=\left\{p\in E:
 \ \sup_{z\in \overline B(p,t)}\operatorname{dist}(z,E)\le\kappa t
 \quad\text{for every }0<t\le h\right\},\qquad
 \beta_h=1-\mu(G_h).
\]
Then
\[
 \boxed{T_\epsilon(\mu)\ \le\ C_d\left[
 \frac{1}{\epsilon}+
 (1+D/h)^d+
 \frac{\beta_h}{\epsilon}\ln\!\left(2+\frac{\beta_h}{\epsilon}\right)
 \right].}                                                     \tag{1}
\]
The good-part term can in fact be replaced by \(\mu(G_h)/\epsilon\). The constant \(C_d\) is independent of \(\mu,h,\epsilon\).

Write \(G_*=\bigcup_{m\ge1}G_{1/m}\). Since these sets are increasing with \(m\), (1) implies
\[
 \limsup_{\epsilon\downarrow0}
 \frac{\epsilon T_\epsilon(\mu)}{\ln(1/\epsilon)}
 \ \le\ C_d\,[1-\mu(G_*)].                                     \tag{2}
\]
In particular, if \(\mu\)-almost every point is an ambient Lebesgue density-one point of its support, the strong-net order is \(o(\epsilon^{-1}\ln(1/\epsilon))\). This includes every absolutely continuous law; it also includes singular laws that give full mass to the interior of their support. More generally it suffices that the relative support-hole diameter tend to zero at \(\mu\)-almost every point, in the explicit sense \(\sup_{z\in B(p,t)}\operatorname{dist}(z,E)/t\to0\). A hypothetical fixed law with the full positive logarithmic lower constant therefore must give positive mass to the complementary, persistently hole-bearing support points.

There is a second, separate **empirical** statement. Let \(P_n\) be the first \(n\) iid observations from a fixed compactly supported absolutely continuous probability law in \(\mathbb R^d\). Almost surely, simultaneously along every integer threshold sequence \(k=k(n)\) with \(k/\ln n\to\infty\) and \(R=n/k\to\infty\),
\[
                     \tau_k(P_n)=o(R\ln R).                     \tag{3}
\]
Thus for every fixed \(0<a<b<1\) the maximum of \(\tau_k(P_n)/(R\ln R)\) over all \(n^a\le k\le n^b\) tends to zero almost surely. The empirical proof uses genuine sample labels, not just points of the support. An ideal support-net upper bound alone would not justify (3).

In view of the separate staggered-atomless-law equivalence for C1 and C3, these are necessary restrictions on a possible all-mass-scales law and on a natural continuous-sampling attempt at the finite-window question. They are not a solution of free finite-stock C1. They do not exclude singular laws on genuinely thin supports or any finite stock manufactured differently for each \(n\).

The standard weak-ball-net greedy rule here is classical (see the discussion of MSW90 in Mustafa and Varadarajan, *Epsilon-Approximations and Epsilon-Nets*, [survey section 47.4](https://lipn.fr/~mustafa/Research/Papers/surveyepsnets.pdf)). The added mechanism is a **support-relative local replacement** of the whole weak piercing stencil, a residual-mass bound, and its empirical version with uniform real-label availability.

## 1. A finite stencil for all balls intersecting a selected smaller ball

Let \(A\) be an open ball of radius \(r>0\), let \(p\in A\), and let \(B\) be another open ball of radius \(R\ge r/2\) which intersects \(A\). If \(c\) is the center of \(B\),
\[
                         \|c-p\|<R+2r.                          \tag{4}
\]
The same weak inequality suffices even when the *closed* balls merely touch.

Let \(q\) be the point on the segment \(pc\) at distance \(\min(\|c-p\|,9r/4)\) from \(p\) (take \(q=p\) if \(p=c\)). If \(q=c\), its distance from \(\partial B\) is \(R\ge r/2\); otherwise (4) gives
\[
                     \|q-c\|\le R-r/4 .
\]
In both cases the ball \(B(q,r/4)\) is contained in \(B\).

Fix once and for all a finite \(1/32\)-net \(W\) of the Euclidean ball \(\overline B(0,9/4)\), using points in \(\overline B(0,3)\). Its size depends only on \(d\). Around \(p\) at this scale use the stencil locations \(z=p+rw\), \(w\in W\). If each location can be replaced by a legal point \(x_z\) at distance at most \(r/32\), then some location is within \(r/32\) of \(q\), and its replacement satisfies \(\|x_z-q\|\le r/16<r/4\). In particular the same finite stencil of legal replacements hits **every** \(B\) as above, with a strictly positive margin, regardless of the ratio \(R/r\), including unbounded ratios.

When \(p\in G_h\) and \(4r\le h\), all these locations lie in \(B(p,4r)\), and the defining support condition gives \(\operatorname{dist}(z,E)\le4\kappa r=r/32\). The distance is attained since the support is nonempty and closed in Euclidean space. Hence all replacements can be chosen in \(E\), and their number is uniformly bounded by \(|W|\). Note that a replacement need not belong to the good set, only to the real support. This observation is important when combining with a small residual set.

## 2. From the stencil to the entire good mass

Fix \(h>0\), put \(H=h/4\), and regard \(\mu_G=\mu|_{G_h}\) as a subprobability. The sets \(G_h\) are measurable: the function \(\max_{\|u\|\le1}\operatorname{dist}(p+tu,E)\) is continuous in \((p,t)\). It suffices to enforce the inequalities at a countable dense set of positive \(t\le h\), so \(G_h\) is closed in \(E\).

First consider all balls of radius at most \(H\) with \(\mu_G(B)\ge\epsilon/2\). If any remain, choose one of radius at most twice the infimum of the radii of the remaining family, and remove all balls intersecting it. This approximate-minimum choice is legitimate because the infimum radius for fixed positive heavy mass is positive for an atomless compact law: otherwise there would be shrinking balls of mass bounded below, their centers within a bounded region because the balls meet the support; a convergent center subsequence would imply an atom by measure continuity from above. Actual attainment of a minimum radius is not needed.

For a chosen ball \(A\), pick any \(p\in A\cap G_h\), which exists by its positive good mass. Every removed \(B\) has radius at least \(r(A)/2\), and intersects \(A\), so a single stencil from section 1 hits it. All chosen balls are pairwise disjoint as open sets, hence each charges at least \(\epsilon/2\) of disjoint good mass. There can be at most \(2\mu(G_h)/\epsilon\) such choices. Since any still unremoved member would permit one more choice, this process finishes by that finite bound. The total number of good-net labels for small balls is \(O_d(\mu(G_h)/\epsilon)\).

Large balls, even those merely containing one good point, cost an additional fixed \(O_d((1+D/H)^d)\) legal points. Cover a bounding cube for \(E\) by cells of diameter at most \(H/2\); for every cell meeting \(G_h\) select one reference \(p\) in its intersection with \(G_h\). If a ball of radius greater than \(H\) contains another good point in that cell, it intersects the auxiliary open ball \(A=B(p,H)\), and its radius is at least \(r(A)/2\). Since \(4H=h\), a stencil around this \(p\) at scale \(H\) exists in \(E\) and hits it. This handles every relevant large ball with one stencil per nonempty cell. The auxiliary ball need not be heavy or be a query in the original family.

Every ball of \(\mu\)-mass at least \(\epsilon\) either has good mass at least \(\epsilon/2\), just handled, or residual mass at least \(\epsilon/2\). If \(\beta_h<\epsilon/2\) there are no residual-heavy balls. Otherwise the usual VC-dimension bound for balls, applied to the probability law \(\mu|_{E\setminus G_h}/\beta_h\), supplies a support-restricted net of size
\[
 O_d\!\left(\frac{\beta_h}{\epsilon}\ln(2+\beta_h/\epsilon)\right).
\]
Its legal support is a subset of \(E\). Adding the two nets proves (1).

For each fixed \(h\), divide (1) by \(\epsilon^{-1}\ln(1/\epsilon)\) and pass to the upper limit; the first two terms contribute zero. Then let \(h=1/m\downarrow0\), giving (2).

If \(p\) is a Lebesgue density-one point of \(E\), the relative largest support gap in \(B(p,t)\) tends to zero. Otherwise for some \(\eta>0\) and arbitrarily small \(t\) there is a \(z\in B(p,t)\) at distance \(\ge\eta t\) from \(E\). The ball \(B(z,\eta t/2)\) is disjoint from \(E\), lies in \(B(p,(1+\eta/2)t)\), and has a fixed positive volume fraction there, contradicting density one. Thus every such \(p\) belongs to \(G_*\). The Lebesgue density theorem makes these points conull in \(E\) for Lebesgue measure, so they have full \(\mu\)-mass whenever \(\mu\) is absolutely continuous. Interior support points are more immediately in \(G_*\). This proves all stated implications of (2).

## 3. Transfer to an actual finite stock: local mesh, not ideal support

Here is the finite deterministic form used in the empirical argument. Let \(P\) be an \(n\)-site stock in a bounded region of diameter at most \(D\), with distinguished good subset \(P_G\subseteq P\). For a threshold \(k\), suppose there are \(0<\rho\le H\) with:

* any ball of radius \(<\rho\) has fewer than \(k/2\) good labels;
* for every \(p\in P_G\), every \(r\in[\rho,H]\), and every \(z\in B(p,3r)\), there is a label of \(P\) at distance at most \(r/32\) from \(z\).

Then
\[
 \tau_k(P)\le C_d\left[
 \frac{|P_G|}{k}+
 (1+D/H)^d+
 \frac{|P\setminus P_G|}{k}
           \ln\!\left(2+\frac{|P\setminus P_G|}{k}\right)
 \right].                                                     \tag{5}
\]
Indeed repeat section 2 for the balls having at least \(k/2\) good labels. The chosen smallest-radius representative has radius \(\ge\rho\), so every local stencil replacement now belongs to the actual stock, by the second hypothesis. For the large balls choose one good sample label per nonempty cell of diameter \(H/2\), not an arbitrary support point. Their stencils have the permissible scale \(H\). The remaining heavy balls have at least \(k/2\) bad stock labels; use the finite VC net on those labels. Disjoint chosen balls charge disjoint good labels. The arguments work with the unrounded display \(k/2\) because integer counts satisfying it are at least \(\lceil k/2\rceil\). Empty residual families add no labels.

This local mesh theorem imposes neither a global separation requirement nor that each good label carry the same local mass. It does impose that near every good label the stock actually provides the required fine relative mesh over a specified scale interval. It cannot be assumed for arbitrary lacunary empirical stocks.

## 4. Why iid absolutely continuous stocks meet the good conditions

Let the density \(f\) of the fixed compactly supported probability law be a Borel version. Fix once and for all a small \(0<\delta<1/4\). There are positive constants \(m,M,h_0\) and a measurable set \(G\subseteq E\) with \(\mu(G)>1-\delta\), such that for all \(p\in G\):
\[
 m\le f(p)\le M,\qquad
 \int_{B(p,t)}|f(x)-f(p)|\,dx
          \le \eta\, f(p)\, v_d t^d \quad(0<t\le h_0),           \tag{6}
\]
where \(v_d\) is the unit ball volume and \(\eta\le\frac12\,128^{-d}\) is a fixed sufficiently small constant. To see this, first restrict to \(m\le f(p)\le M\), which captures arbitrarily large \(\mu\)-mass as \(m\downarrow0\), \(M\uparrow\infty\). Then apply the \(L^1\) Lebesgue differentiation theorem to \(f\). At \(\mu\)-almost every such point its local average absolute deviation from \(f(p)\) tends to zero. The increasing union of sets where the uniform inequality holds for all \(0<t\le1/j\) has full mass within this restriction; choose one large \(j\). Measurability follows by enforcing rational \(t\), since the integrals in the radius are continuous. This explains the simultaneous-in-scale good set and not just a pointwise small-radius limit.

Set \(H=h_0/4\). For every \(p\in G,\ r\le H\) and every \(z\in B(p,3r)\), the ball \(B(z,r/32)\) lies in \(B(p,4r)\). By (6),
\[
 \mu(B(z,r/32))
 \ \ge\ f(p)v_d(r/32)^d-\eta f(p)v_d(4r)^d
 \ \ge\ (m/2)v_d(r/32)^d.                                    \tag{7}
\]
Also \(\mu_G(B)\le M\operatorname{vol}_d(B)\) for every ball, where \(\mu_G=\mu|_G\).

For threshold \(k\) define
\[
                 \rho^d=\frac{k}{16 M v_d n}.                 \tag{8}
\]
When \(k/n\) is sufficiently small, \(\rho\le H\). Every radius-\(<\rho\) ball has \(\mu_G\)-mass \(<k/(16n)\). For every \(r\in[\rho,H]\), (7) instead gives
\[
                 \mu(B(z,r/32))\ge q_0 k/n,\qquad
                 q_0=\frac{m}{32M\,32^d}>0.                   \tag{9}
\]

We record two simultaneous VC sampling facts, with proofs below:
* for every sufficiently large \(k\), except with probability \(O_d((1+n)^{d+2}e^{-c k})\), no ball of \(\mu_G\)-mass at most \(k/(16n)\) has at least \(k/2\) good sample observations;
* except with probability \(O_d((1+n)^{d+2}e^{-c' q_0 k})\), no ball of mass at least \(q_0 k/n\) is empty of sample observations.

They hold for fixed constants \(q_0>0\) and \(G\) without requiring any separation of centers. A union bound over integers \(k\ge D_\delta\ln n\), with \(D_\delta\) a sufficiently large fixed constant, gives summable failure probabilities in \(n\). Thus almost surely eventually both facts hold for every such \(k\), by Borel–Cantelli. The law is atomless; samples have distinct sites almost surely. The strong law of large numbers also ensures at most \(2\delta n\) observations outside \(G\) eventually.

Now \(P_G=P_n\cap G\) satisfies the two finite hypotheses of section 3 at every \(k\ge D_\delta\ln n\) with \(\rho\le H\): the first follows from the first VC sampling fact and (8), and the actual mesh in the second follows from the second fact and (9). Consequently, simultaneously for all those thresholds,
\[
 \tau_k(P_n)\le C_d\left[
 R+(1+D/H)^d+2\delta R\ln(2+2\delta R)\right].                  \tag{10}
\]
For a threshold sequence \(k/\ln n\to\infty,\ R\to\infty\), the two needed eligibility conditions eventually hold for each fixed \(\delta\). The first two terms of (10) divided by \(R\ln R\) tend to zero, and the residual term contributes at most \(C'_d\delta\) in upper limit. Take a countable sequence \(\delta\downarrow0\), intersect the probability-one events, and obtain (3). All constants in front of the residual term are independent of \(\delta\); the finite cell count and eligibility threshold may depend on it. For an entire fixed polynomial window, the two eligibility conditions hold uniformly for all its integer \(k\), and its least \(R\) goes to infinity, so the upper limit is uniform there.

### 4.1 Elementary relative sampling proofs

The number of pooled index traces of balls (and also balls intersected with fixed measurable \(G\)) on \(2n\) labels is \(O_d((1+n)^{d+2})\), by lifting balls to affine halfspaces in \(\mathbb R^{d+1}\).

For the first exceptional event we can restrict to rational-centered, rational-radius open balls: any offending open ball has a rational inner approximation preserving all its finitely many good sample hits, with no additional mass. Therefore a witness in a countable enumeration may be chosen as a measurable function of the sample. In an independent ghost sample, its good hit count \(Y\) has mean at most \(k/16\), so by Markov it is at most \(k/4\) with probability at least \(3/4\). In the original sample \(X\ge k/2\). In a randomized split of the pooled \(2n\) observations, a trace for which these two inequalities hold has total count \(h_B=X+Y\ge k/2\), and first-half share at least \(2/3\). By the hypergeometric Hoeffding estimate its probability is at most \(\exp(-2h_B(1/6)^2)\le\exp(-k/36)\). Union over the polynomially many pooled traces and divide by the constant ghost success probability.

For an empty offending ball of mass at least \(q_0 k/n\), a rational inner approximation retains no sample hits and mass greater than \(q_0 k/(2n)\). A ghost sample has at least \(q_0 k/4\) hits with probability at least \(1/2\) for sufficiently large \(q_0 k\), by a binomial lower tail bound. A fixed pooled trace of \(h_B\ge q_0 k/4\) indices is all in the second half with probability at most \(2^{-h_B}\) under uniform splitting (if \(h_B>n\) it is impossible). Union over the pooled traces yields the second fact. Both arguments remain valid for the uncountable original ball family due to the rational inner witnesses just described.

The empirical theorem also admits a mixed-law version: if \(\mu\) has absolutely continuous mass \(a\), use its density \(f\) in (6) and exclude a fixed Lebesgue-null set supporting the singular part from the good set. Then \(\mu(G)>a-\delta\), \(\mu_G(B)\le M\,\operatorname{vol}(B)\) still holds, and (7) holds as a lower bound on total mass. The same proof gives the normalized upper limit \(O_d(1-a)\) for threshold sequences in (3). For this optional mixed version one may retain the atomless hypothesis so labels are distinct.

## 5. Independent exact physical controls

The attached \`replay.js\` uses integer-scaled rational geometry. Its first bank tries 12,800 placements, among which 8,260 actual intersecting-or-touching pairs (including near tangencies, disparate radii down to the permitted ratio \(1/2\), and radii up to \(2^{180}\) times the selected radius) are verified. For each, the inward ray candidate has at least \(r/4\) margin, the fixed rational mesh is rounded and then moved to a predesignated nearby stock label; the actual snapped label is strictly inside the target sphere. This tests the physical metric inequality independent of sampling asymptotics.

A second bank uses 1,715 actual good integer-lattice labels in five separated cubes. On 370 actual heavy query balls, the minimum-radius greedy rule chooses five pairwise-disjoint representatives. The replay tests every removed ball directly against the same stencil of actual integer-grid labels assigned to its representative, with each tested stencil label in a predeclared ambient lattice stock. The ambient stock is specified by integer boxes, not by query-dependent legal points. It confirms disjoint heavy-stock charging and true strict hits by the shared stencils. The lattice is an exact finite control of the replacement mechanism, not a demonstration of the probabilistic limit, which follows from sections 3–4.

**Limits:** The support-hole condition is sufficient for a linear good-part contribution, not a characterization of all possible sources of hardness. Neither (1) nor (3) supplies a general upper bound improving the logarithm for arbitrary 3D stocks. In particular smooth two-dimensional nonumbilic support patches can be ambient-thin; this note does not rule them out. The absolute continuity conclusion in (3) refers to one fixed sampling law; a sequence of smooth laws concentrating more and more tightly around different hard finite stocks is not covered.
