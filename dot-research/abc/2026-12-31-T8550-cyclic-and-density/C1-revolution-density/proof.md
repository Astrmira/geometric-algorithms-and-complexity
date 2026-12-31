# C1: Strong rectangular differentiation removes the support/density restrictions for fixed analytic revolution surfaces

This is an extension of c1_analytic_revolution_fixed_law_sublog. It proves the qualitative conjectured gap for **every** fixed probability absolutely continuous with respect to surface area on one such analytic patch, even if the density vanishes on dense sets, is unbounded, or is supported on an arbitrary measurable subdomain. It does not retain the previous linear measure-net bound in general.

## Statement

Use the fixed positive analytic profile \(\rho\) and genuine chart \(X(z,\theta)=(\rho(z)\cos\theta,\rho(z)\sin\theta,z)\) on a compact parameter rectangle as in the preceding theorem. Let \(\mu=X_*[f\,dz\,d\theta]\) for **any** fixed nonnegative integrable density \(f\) of total mass one. Equivalently \(\mu\) is any fixed probability absolutely continuous relative to surface area on the chart (the area Jacobian is bounded above and below). All ordinary Euclidean ball centers and radii are free. Then
\[
 \lim_{R\to\infty}\frac{\tau^\mu(R)}{R\ln(2+R)}=0,\qquad
 \lim_{D\to\infty}\limsup_{N\to\infty}
 \max_{1\le k\le N,\ N/k\ge D}
 \frac{\tau_k(P_N)}{(N/k)\ln(2+N/k)}=0
 \quad\text{a.s.} \tag{1}
\]
For fixed \(\epsilon,\kappa>0\) the constructive bounds behind (1) are measure-net size \(O_\epsilon(R[1+\ln\ln(4+R)])+C\epsilon R\ln(2+R)\), and for almost surely all sufficiently large prefixes, simultaneously \(k\ge\kappa\ln N\), sampled net size \(O_{\epsilon,\kappa}(R[1+\ln\ln(4+R)])+C\epsilon R\ln(2+R)\). The poor set coefficient \(C\epsilon\) has absolute \(C\). The same sampled bound holds in expectation for that threshold range. Countable mixtures of such laws, ordinary ambient-volume AC laws, countably atomic laws and the analytic-curve laws below satisfy the qualitative limits by finite-component exhaustion. The unrestricted arbitrary smooth 2D rectifiability conjecture remains open.

## 1. A large core regular in *every* small axis-parallel rectangle

Extend the parameter density by zero outside the compact rectangle. Given \(\epsilon>0\), choose \(0<\ell\le u<\infty\) such that \(A=\{\ell\le f\le u\}\) carries mass \(\ge1-\epsilon/2\). Put \(g=f1_A\), so \(g\in L^2(\mathbb R^2)\), with compact support. The strong rectangular differentiation theorem for \(L^2\) functions gives
\[
 \lim_{\substack{Q\ni p\\ \operatorname{diam} Q\downarrow0}}
       |Q|^{-1}\int_Q |g(x)-g(p)|\,dx=0\quad\text{for a.e. }p,
 \tag{2}
\]
where \(Q\) ranges over **all** axis-aligned parameter rectangles containing \(p\), without any aspect-ratio constraint. Here is an elementary derivation of the specific L² case, to make the actual regularity input clear. The uncentered strong maximal operator for rectangles is pointwise dominated by the composition of the uncentered one-dimensional Hardy–Littlewood maximal operators in the two coordinates. Fubini and their standard \(L^2\) boundedness give \(L^2\) boundedness of the composition. Approximate \(g\) in \(L^2\) by continuous compactly supported functions \(g_n\). The limsup of the left side of (2), by continuity of \(g_n\), is bounded at \(p\) by the strong maximal function of \(|g-g_n|\) plus \(|g(p)-g_n(p)|\). The \(L^2\) bound and Chebyshev make the measure where this exceeds any fixed positive value tend to zero as \(n\to\infty\). This proves (2). Rectangular differentiation, rather than ordinary ball differentiation, is essential for arbitrarily thin spherical strips in parameter coordinates.

For any prescribed \(\eta>0\), measurably exhaust \(A\) by the points where the bound in (2) is at most \(\eta f(p)\) uniformly for diameters below a fixed positive threshold. Choose a Borel set \(G\subseteq A\) of probability mass \(\ge1-\epsilon\) and \(\delta_0>0\) so that
\[
 \int_Q |g(x)-f(p)|dx\le \eta f(p)|Q|
 \quad\text{for every }p\in G,\ Q\ni p,\ {\rm diam}(Q)\le\delta_0. \tag{3}
\]
Since \(f(p)=g(p)\ge\ell>0\), this follows directly from (2). Measurability follows using rational-coordinate rectangles and approximation (rectangular boundary is Lebesgue-null). One can take \(\delta_0\) slightly smaller so the same assertion includes rectangles containing \(p\) only on their boundary, by enlargement and limiting. The arbitrary fixed set \(G\) need not be definable.

## 2. True spherical proxy loses an arbitrarily small fraction of the *good mass*

Partition the full parameter rectangle once into finitely many macrorectangles of diameter less than \(\delta_0/2\). On each macrorectangle apply the preceding analytic revolution inner-rectangle construction to any true ball. Its constants in the relative area estimate are uniform over all subintervals and angular clippings (the uniform analytic Markov bound and the sine-concavity inequality). More explicitly each positive-width component \(T\) lies under a width graph starting at a fixed angular boundary (after cutting at centers/antipodes) and has bounding parameter rectangle
\[
 Q_T=K\times[d_0,d_0+L_*],\qquad
 |T|\ge c |Q_T|,\quad c>0 \text{ independent of }B,K,\text{ and clipping}. \tag{4}
\]
The rectangle \(Q_T\) is contained in that macrorectangle, up to the affine angular reflection, so its diameter is \(<\delta_0\). Given any fixed area tolerance \(\zeta>0\), finitely many uniformly chosen true inner axis-aligned rectangles cover \(T\) except a set of area \(\le\zeta |T|\). The number depends on \(\zeta,\rho\), but not on ball parameters. This is precisely the relative variation estimate of the prior theorem. For the \(s=0\) strips the assertion holds directly with \(c=1\), including a coincident entire surface in the closed-ball case. Isolated rows/rays and macro boundaries are null for \(f\,dx\); they can stay in the omitted family. Positive pieces have disjoint interiors and their overlaps have zero area.

If \(T\) contains some \(p\in G\), (3) on \(Q_T\) gives
\[
 \int_T g\ge f(p)|T|-\eta f(p)|Q_T|
          \ge (1-\eta/c)f(p)|T|. \tag{5}
\]
Let \(D_T\) be the uncovered part of this piece. Since \(g=f\) on \(G\), (3) also gives
\[
 \int_{D_T\cap G}f\le\int_{D_T}g
 \le f(p)|D_T|+\eta f(p)|Q_T|
 \le (\zeta+\eta/c)f(p)|T|. \tag{6}
\]
So its omitted good mass is at most \((\zeta+\eta/c)/(1-\eta/c)\) times \(\int_T g\), hence at most that factor times \(\mu(T)\). If \(T\cap G=\varnothing\), its omitted good mass is zero. Pieces of measure-zero boundary also contribute zero. Choose \(\eta\) and \(\zeta\) small in terms of any desired \(\delta>0\) and \(c\); the order of choosing \(G,\delta_0\), macrorectangles and approximation number is harmless because \(c\) in (4) is uniform over all clippings. Summing proves that the deterministic union \(U_B\) of at most \(L=L_{\epsilon,\delta,\mu,\rho}\) true inner rectangles has
\[
 \mu((B\setminus U_B)\cap G)\le\delta\,\mu(B). \tag{7}
\]
The number of macrorectangles is fixed after choosing \(G,\delta_0\), and the approximation does not use density inside individual queries or choose any free query parameters beyond the original ball's four numbers. The choice of rectangles is therefore uniformly definable in the restricted-real-analytic structure for fixed \(\epsilon,\delta\). Masking the omitted family by \(G\) preserves the \(O(n^4)\) shatter bound: on any sample the traces of \((B\setminus U_B)\cap G\) are the intersection of those of \(B\setminus U_B\) with one fixed subset of labels. Although \(G\) itself need not be definable, the split events in the many-ghost argument remain Borel: first condition by each of the finitely many \(G\)-membership patterns of the pooled sample (Borel), then the existential query-count event is a projection of a definable finite-sample event exactly as before. Thus the probability justification and outer bounds are unchanged.

## 3. Measure nets and iid nets

For measure nets, add a generic fixed-VC support-point net for the restricted bad mass \(\mu|_{G^c}\) at absolute threshold \(1/(2R)\); its cost is at most \(C\epsilon R\ln(2+R)\). Every missed heavy ball has bad mass \(<1/(2R)\le\mu(B)/2\), and hence good mass at least \(\mu(B)/2\). Take \(\delta\le1/4\) in (7); at least \(\mu(B)/4\ge1/(4R)\) of good mass is in actual contained rectangles. One of them has mass at least \(1/(4LR)\). The measure version of the planar axis-parallel rectangle strong-net theorem gives \(O_L(R[1+\ln\ln(4+R)])\) support points hitting all such rectangles, for arbitrary probability densities. For clarity this follows from the finite actual-point rectangle theorem: at fixed \(R,L\), take an iid sample large enough that all rectangles of mass at least \(1/(4LR)\) have empirical frequency at least \(1/(8LR)\), which exists by standard fixed-VC uniform convergence; take the strong rectangle net on this sample, whose labels lie in support. This gives a valid measure net of the required size. Thus the measure claim follows without requiring full support in the parameter rectangle.

For iid prefixes, fix \(\epsilon,\kappa>0\). Use the upper mass/count estimate (9) of the preceding theorem on true ball traces, with \(\beta=\kappa\), to obtain \(A_\kappa\). Use the many-ghost lower measure/count estimate (10) there at \(\beta=\kappa/4\) and parameter exponent \(p=4\) to choose admissible \(\eta_g\). Choose \(\delta>0\) so small that \(4A_\kappa\delta\le\eta_g\), then construct \(G,U_B\) above. This choice is not circular: the rare-event decay exponent depends only on \(p,\beta,\eta_g\), not the masked omitted family's sample-polynomial prefactor, which is fixed after \(\delta\). The probability bounds imply, eventually almost surely simultaneously for **all** original balls with \(n_B\ge\kappa\ln N\),
\[
 \mu(B)\le A_\kappa n_B/N,\qquad
 n_{(B\setminus U_B)\cap G}<n_B/4.
\]
Indeed if the second fails, the omitted-good count is at least \(\kappa\ln N/4\) and by (7) its measure is at most \(\delta A_\kappa n_B/N\le4\delta A_\kappa n_{(B\setminus U_B)\cap G}/N\), in contradiction to that many-ghost estimate. Failure probabilities can be \(O(N^{-3})\).

Now select a generic actual ball strong net at absolute threshold \(\lceil k/2\rceil\) on the bad substock (labels outside \(G\)). Its size is at most \(C(m_{\rm bad}/k)\ln(2+R)\), with \({\bf E}m_{\rm bad}\le\epsilon N\), and \(m_{\rm bad}\le2\epsilon N\) eventually almost surely by SLLN. Every missed \(k\)-heavy ball has \(<k/2\le n_B/2\) bad labels, and hence at least half its actual labels in \(G\). The previous omitted-good count bound yields \(\ge n_B/4\ge k/4\) actual labels within the true contained rectangle union. One rectangle thus has \(\ge k/(4L)\) labels. The fixed-VC planar axis rectangle strong-net theorem (Aronov–Ezra–Sharir, doi:10.1137/090762968) gives an actual-label net at threshold \(\lceil k/(4L)\rceil\) of size \(O_L(R[1+\ln\ln(4+R)])\). The union with the bad substock net is a valid strong ball net. The expectation bound follows by the same \(O(N^{-3})\) probability failure and the trivial \(N\) bound. This gives the claimed quantitative bounds for fixed \(\epsilon,\kappa\). The low threshold range \(k<\kappa\ln N\) uses \(\tau_k\le kR\) and \(\ln(2+R)\ge(1-o(1))\ln N\). Take countable \(\epsilon,\kappa\downarrow0\) to prove (1).

## 4. Further elementary rectifiable case: fixed compact analytic curves

Let \(Y:[a,b]\to\mathbb R^3\) be a fixed embedded real analytic chart extending analytically across the compact interval. The real ball condition is the sign of
\[
 |Y(v)|^2-2c\cdot Y(v)+|c|^2-r^2.
\]
It belongs to the fixed finite-dimensional analytic space spanned by \(1,Y_1,Y_2,Y_3,|Y|^2\), hence has uniformly boundedly many zeros unless identically zero, by the finite jet and Rolle argument of the preceding theorem. Every ball trace on the ordered curve parameter interval is thus a union of at most \(L_Y\) intervals and singletons (the strict and closed conventions may differ, but the same fixed upper bound suffices). For any ordered finite stock of labels, a query with at least \(k\) labels has one such consecutive interval/singleton with at least \(\lceil k/L_Y\rceil\) labels. Choosing every \(\lceil k/L_Y\rceil\)-th ordered label hits it, with \(O_Y(N/k)\) size. This holds deterministically for all finite stocks and even repeated labels at equal parameters if they are consecutively ordered. For arbitrary fixed measures on the compact chart, the same measure-net upper follows by quantiles or finite approximation on this finite-VC interval-union family. Hence analytic-curve laws are covered, including restrictions to arbitrary measurable subdomains. A countable finite-mass union of such charts, the current analytic revolution surface charts, and ordinary 3D volume-density laws can be combined with atoms by the previously proved finite-component exhaustion of the rectifiability conjecture. General nonanalytic curves and general analytic surfaces are not settled by this note.

## Controls and dependencies

No fresh finite geometric simulation is needed to establish the *strong differentiation input*: it is a measure-theoretic L² theorem with the approximation argument above. The actual-inner-rectangle arithmetic, geometric component bound, and exact many-ghost probabilities have separate controls in c1_analytic_revolution_fixed_law_sublog. They remain unchanged because clipping to fixed subrectangles and masking a sample by \(G\) do not change those physical or combinatorial lemmas. The independent finite check in this packet verifies the new mask-shatter preservation on explicit labeled trace families, and both new relative-mass inequalities (5)–(6) using exact rational area/density budgets. It checks the local deterministic transfer, not the asymptotic differentiation theorem.
