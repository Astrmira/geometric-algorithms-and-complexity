# C1: unconditional separation of full-support ideal nets and empirical hard subsequences

## Result

Fix \(0<a<1\) and \(0<\delta<1\). For free open balls in \(\mathbb R^3\), there exists a **single** compactly supported atomless probability law
\[
                    \nu=(1-\delta)\mu+\delta\lambda
\]
on the solid cube \([0,1]^3\), where \(\lambda\) is its uniform probability law and \(\mu\) is singular, with the following two properties.

1. Its full support is the cube and its ideal support-restricted strong ball net satisfies \(T_\epsilon(\nu)=O(1/\epsilon)\) for every \(\epsilon\in(0,1]\).
2. There is a deterministic unbounded increasing integer sequence \(N_j\) such that, for iid observations from \(\nu\), almost surely eventually along this sequence, at the prescribed polynomial threshold \(k_j=\lceil N_j^a\rceil\), \(R_j=N_j/k_j\),
\[
                        \tau_{k_j}(P_{N_j})\ge c_{\delta,a}R_j\ln R_j.       \tag{1}
\]
The net in (1) chooses actual observed sites. The continuous component has mass exactly the fixed positive \(\delta\), giving the distribution positive Lebesgue density \(\delta\) everywhere on the cube in addition to its singular component.

This is unconditional because it uses the known **one-threshold** 3D hard finite stocks, not the open shared power-window existence statement. It does not assert hardness for every size, for a whole power window on each sample, or for every measure threshold of the same law. The distinction between ideal support-restricted nets and actual empirical nets is essential. In particular this law cannot satisfy the local measure-thickness condition on full mass in the separate singular-doubling theorem, and cannot be globally doubling, despite having solid support.

The known fixed-law constructions in the monograph include common-unit-ball full double-log mass bounds (\`10-clocks.tex\`, \`10-occupancy.tex\`) and arbitrary slow sublog losses for absolutely continuous distributions (\`11-entropy.tex\`, \`11-log-moments.tex\`). The present construction isolates and retains a full-log **empirical** subsequence even after inserting uniform positive background mass that makes **ideal** support nets linear. It requires unrestricted radii and is consistent with those AC results because of its singular core.

## 1. Ideal strong nets for any law with full convex polytope support

In fact the following elementary ideal upper bound holds in any fixed dimension: if a probability law's support equals a compact convex polytope \(K\), then the support-restricted strong net for free ambient balls has size \(O_{d,K}(1/\epsilon)\), where the constant can depend on the number of faces. No uniform measure or density comparison is assumed.

First recall the linear **weak** ball-net argument in any affine Euclidean space of fixed dimension. To handle possible atoms, select every atom of mass at least \(\epsilon/2\); there are at most \(2/\epsilon\). For remaining heavy balls avoiding these atoms, use the measure with those atoms removed. It has no atom of mass at least \(\epsilon/2\), and each remaining heavy ball still has residual mass at least \(\epsilon\). The radius infimum is positive: otherwise shrinking heavy balls, their centers near the compact support, have a convergent center subsequence and force an atom of mass at least \(\epsilon\). Repeatedly choose a remaining heavy ball of at most twice the current radius infimum, and remove all balls intersecting it. These chosen balls are disjoint, so at most \(1/\epsilon\) are chosen. A constant finite Euclidean stencil centered at the chosen ball hits every intersecting ball of at least half its radius, as proved by the elementary deep-point stencil in the previous support-hole and measure-thickness packets. These are weak points, possibly off the support, but in the given affine Euclidean space. Therefore the full weak net has size \(O_d(1/\epsilon)\).

To make the weak points legal we use the finite faces of \(K\). For every nonempty face \(F\) (including \(K\)) let \(\pi_F:K\to F\) be Euclidean nearest-point projection; it is well-defined. Form the pushforward law \(\nu_F=(\pi_F)_*\nu\) in \(\operatorname{aff}F\). Choose one weak \(\epsilon\)-net there and project each of its points to \(F\). For a zero-dimensional face the one point itself suffices. Every resulting point is legal because the support is the whole polytope.

Why do these finitely many nets jointly hit every heavy ambient ball \(B(c,R)\)? Let \(p=\pi_K(c)\) and let \(F\) be the minimal face of \(K\) containing \(p\) (so \(p\in\operatorname{relint}F\)). Projection optimality gives
\[
              (c-p)\cdot(x-p)\le0 \quad(x\in K).
\]
Since every direction along \(\operatorname{aff}F\) admits both sufficiently short steps from \(p\) inside \(F\), this inequality also shows \(c-p\) perpendicular to that affine face. For \(x\in K\) and \(z=\pi_F(x)\), the standard projection distance estimate gives \(\|z-p\|\le\|x-p\|\). Thus
\[
 \|c-z\|^2=\|c-p\|^2+\|z-p\|^2
       \le\|c-p\|^2+\|x-p\|^2
       \le\|c-x\|^2.                                            \tag{2}
\]
Consequently \(\pi_F\) maps every point of \(B\cap K\) into \(B\cap F\). The section \(B\cap\operatorname{aff}F\) is nonempty for a positive-mass ball, and is an open ball centered at \(p\) in that affine space, of squared radius \(R^2-\|c-p\|^2>0\) (a point when the affine space is zero-dimensional). Its \(\nu_F\)-mass is at least the original \(\nu(B)\), by (2). Hence the weak net in this affine space hits it. Since \(p\in F\), projecting that weak point to \(F\) cannot increase its distance to \(p\), so it still hits the open section, now legally in the support. Summing over the finite faces proves the ideal linear bound.

This argument specifically avoids clipping arbitrary weak points directly to \(K\) when the *ambient* ball center is outside \(K\); that clipping need not preserve hits. The face projection and the actual section center \(p\in F\) are what make it legal. For a solid cube there are \(3^d\) nonempty faces including itself.

## 2. Recursive hard stocks at one mass threshold per generation

The known pointwise critical-range theorem for true free 3D balls (main \`notes/110_threshold_profile.md\`, also Theorem \`thm:profile\` in chapter 9) supplies a constant \(c_0>0\) such that for every sufficiently large integer \(m\) some \(m\)-site stock \(P^{(m)}\) satisfies
\[
                         \tau_{\ell_m}(P^{(m)})\ge c_0 m,
                 \qquad \ell_m=\lceil\ln m\rceil .              \tag{3}
\]
Indeed \(\ell_m\sim\ln(m/\ell_m)\) is a fixed critical ratio with positive extremal transversal fraction. We use exactly this known one-threshold consequence.

Plan all cardinalities and observation sizes recursively in advance. Start with one spatial parent, \(M_0=1\). At generation \(j\), knowing the number \(M_j\) of parents, choose a sufficiently large integer \(N_j\) with \(N_j\ge2^j\) and \(N_j>N_{j-1}\), so that, writing
\[
 k_j=\lceil N_j^a\rceil,\quad R_j=N_j/k_j,\quad
 A_j=(1-\delta)R_j/M_j,\quad L_j=\lfloor\log_2 A_j\rfloor ,
\]
we have \(M_j\le R_j^{1/2}\), \(L_j\ge64\), and all sizes defined below exceeding the finite cutoff of (3). This is possible since \(R_j\to\infty\) with \(N_j\) for fixed \(a<1\), while \(M_j\) is already determined. Put
\[
                    m_j=\lfloor A_jL_j/32\rfloor,
                  \qquad M_{j+1}=M_jm_j .
\]
For large \(A_j\),
\[
 m_j\ge A_jL_j/64,\quad m_j\ge2^{L_j},\quad
 \ell_{m_j}\ge L_j\ln2\ge L_j/2.
\]
Also \(L_j\) is bounded above and below by positive constant multiples of \(\ln R_j\) for large \(j\), using \(M_j\le R_j^{1/2}\) and the fixed \(1-\delta>0\). In particular
\[
                    M_jm_j\ge c_\delta R_j\ln R_j.              \tag{4}
\]
Conversely \(M_jm_j\le C R_j\ln R_j\le N_j\) for large \(j\), because \(k_j\) grows polynomially.

Inside every parent container at generation \(j\), use a fresh strict realization of the same known finite stock \(P^{(m_j)}\) and its finitely many witness balls, one for each nonempty trace, scaled and translated entirely inside that parent's interior. All sites have distinct positive-radius child containers, disjoint and staying on their respective strict sides of every witness sphere. The full recursive geometric substitution used in the earlier clock equivalence applies verbatim. In particular every witness is confined to its parent, excludes every other parent, and hits all descendants of precisely its designated child labels.

We are free to choose all level-\(j\) containers so small that their total ordinary three-dimensional Lebesgue volume is at most \(N_j^{-4}\), and their maximum diameter tends to zero (say at most \(2^{-j}\)). This is compatible with the placements because the complete cardinality/observation sequence was determined before any spatial placement, and the strict finite witness margins permit arbitrarily tiny child containers. Initially place the root in the interior of the unit cube, small enough for its own volume budget.

Give each parent equal mass \(1/M_j\), dividing it into \(m_j\) equal child masses. The product address measure \(\mu\) of these nested containers is compactly supported, atomless, and singular: its support \(E\) lies in the intersection of the unions of level containers, each of positive cylinder mass; the total volume at each level tends to zero by the imposed budget. Thus the support has Lebesgue measure zero. No claim about efficient coordinates is made.

Each base witness of size at least \(\ell_{m_j}\) now has core mass at least \(\ell_{m_j}/(M_jm_j)\). In the mixture \(\nu=(1-\delta)\mu+\delta\lambda\) its **core component alone** contributes
\[
 \frac{(1-\delta)\ell_{m_j}}{M_jm_j}
              \ge \frac{(1-\delta)L_j/2}{M_j(A_jL_j/32)}
              =16/R_j
              =16k_j/N_j.                                      \tag{5}
\]
The positive margins make this true for every witness and all later descendants, not just centers of the finite table.

## 3. A uniform background makes the ideal problem easy without helping the designated empirical blocks

The mixture law is atomless, has full support \([0,1]^3\), and has its exactly uniform AC component of mass \(\delta\) since the core is singular. The ideal upper bound of section 1 therefore proves theorem property 1.

For the empirical claim we use the natural iid latent representation: every observation independently is a core draw with probability \(1-\delta\), or a uniform background draw with probability \(\delta\), then sampled from the corresponding law. The marginal is exactly \(\nu\). Denote by \(U_j\) the union of all level-\(j\) parent containers. The probability that **any** background observation among the first \(N_j\) falls in \(U_j\) is at most
\[
                         \delta N_j\lambda(U_j)\le N_j^{-3}.
\]
These errors are summable over \(j\). Almost surely eventually there is no background label at all in the active parent containers of the designated block. This uses the tiny volume budget; it does not make the false claim that every sufficiently small ball is empty of background observations uniformly over all thresholds or all possible sample sizes.

Second, every witness of generation \(j\) for a trace of at least \(\ell_{m_j}\) children has \(\nu\)-mass at least \(16k_j/N_j\) by (5). Its empirical count in the first \(N_j\) observations has mean at least \(16k_j\), and is below \(k_j\) with probability \(\exp(-\Omega(k_j))\) by the binomial lower tail. There are only \(M_j O(m_j^5)\) witnesses at this generation: the polynomial trace count follows from the ordinary paraboloid lift in dimension three. From \(M_jm_j\le N_j\) this number is \(O(N_j^5)\). Since \(k_j\) grows polynomially in \(N_j\) and \(N_j\ge2^j\), the union of these lower-tail failures is summable along the chosen sizes. By Borel–Cantelli almost surely eventually every designated heavy witness has at least \(k_j\) actual sample observations. Independence across different \(j\) is not needed, and the witnesses and schedules were deterministic after choosing the finite stocks.

On the intersection of the two probability-one events, every actual sample label capable of hitting a generation-\(j\) witness belongs to the singular core: the witness is inside its parent, and no uniform background label entered any such parent. A selected core label inside a parent belongs to exactly one child container. Send each selected label to that base child label. Because all generation-\(j\) heavy witnesses are empirically \(k_j\)-heavy, an empirical strong net must hit them; because their incidence table is inherited by all descendants, its projected base labels in each parent must form an \(\ell_{m_j}\)-net for \(P^{(m_j)}\). That parent alone needs at least \(c_0 m_j\) distinct projected labels by (3), so at least that many actual selected sites. Other parents cannot help. Sum over parents and use (4) to obtain (1).

This statement holds for any fixed \(a,\delta\) in their prescribed ranges, with one deterministic size subsequence and one law depending on them. It is not an all-size power-window solution. The singular core alone also has full-log ideal hardness along the mass thresholds \(k_j/N_j\) by the same projection proof; the positive uniform contamination changes the legal ideal support so drastically that its ideal hardness disappears, but is too diffuse to supply an observed label in the tiny witness regions along the designated sizes.

## 4. Exact independent controls

The replay tests the stage count and volume algebra in exact integer powers of two for \(a=1/2,\ \delta=1/2\), choosing \(N_j=2^{2B_j}\), \(k_j=2^{B_j}\) and the displayed \(M_j,m_j,L_j\) formulas through seven generations. It checks the sufficient core mass \(16/R_j\) using the rational lower bound \(\ell_{m_j}\ge L_j/2\), the stage cost budget and an attainable upper bound on total parent volume by taking radii at most \(2^{-4B_j}\). These sizes are not physically instantiated; this is an exact verification of the count/minimum required mass and filler summability scale.

The second check is a large independent true Euclidean face-projection bank on a rational solid cube. It uses all 27 face types and verifies the actual squared-distance comparison (2), actual spherical section sign equality including exact boundary cases, preservation of original strict hits under face projection, and clipping weak points in the affine span to the legal face with distance to the section center nonincreasing. It contains 166,375 exact face-point projections, 1,996,500 exact section signs, 357,220 strict projected and nonempty-section hit controls, and 33,275 exact clipping checks. This does not estimate a weak-net size numerically; its purpose is to independently verify the real geometric law making the ideal linear conclusion compatible with the empirical lower bound.

The recursive true sphere inheritance is already independently tested in the earlier staggered-law equivalence and zero-dimensional-support packets, using actual disjoint tetrahedral witness families against every leaf. No abstract incidence table is substituted for the known genuine finite stock theorem (3).

## Scope left open

This is not a construction of a single finite stock simultaneously hard across a full polynomial threshold window. It proves that restricting future work to full-support/dense or AC-contaminated sampling laws does not by itself give an empirical upper bound; actual local mass availability at the needed microscopic scales matters. It also shows that an ideal support-law theorem cannot automatically be transferred in the upper-bound direction to iid empirical strong nets without an additional availability hypothesis of the type in the separate measure-thickness result.
