# C1: Every fixed absolutely continuous 3D sampling law has vanishing full-log strong-net coefficient

## Statement

Let \(\mu\) be an arbitrary fixed probability on \(\mathbb R^3\), and let \(X_1,X_2,\ldots\) be iid from it. Labels are distinct even if their locations coincide. Write \(P_N=(X_1,\ldots,X_N)\), \(R=N/k\), and let \(\tau_k(P_N)\) be the minimum number of actual labels hitting every ordinary closed (or open) 3D ball with at least \(k\) labels. Let \(s\in[0,1]\) denote the mass of the singular part of \(\mu\) in its Lebesgue decomposition.

There is an absolute constant \(C\) such that almost surely
\[
 \lim_{M\to\infty}\limsup_{N\to\infty}
 \max_{\substack{1\le k\le N\\N/k\ge M}}
 \frac{\tau_k(P_N)}{(N/k)\ln(2+N/k)}
 \le C s. \tag{1}
\]
An empty maximum is zero. In particular for every absolutely continuous law the left side is zero. This includes every polynomial threshold window, critical \(k\asymp\ln N\), arbitrary sequences \(R\to\infty\), and the same sampled infinite label order; it does **not** assert a common purchasing order for the nets. The law may be unbounded, have holes, discontinuous or unbounded density, and arbitrarily small or widely separated components.

The corresponding deterministic measure-net statement is
\[
 \limsup_{R\to\infty}\frac{\tau^\mu(R)}{R\ln(2+R)}\le Cs, \tag{2}
\]
where \(\tau^\mu(R)\) minimizes the number of support points hitting all balls of \(\mu\)-mass at least \(1/R\).

More quantitatively, for each \(\epsilon>0\) there are constants \(A_\epsilon,B_\epsilon,c_\epsilon,R_\epsilon>0\), depending on the fixed law and \(\epsilon\), such that
\[
 {\bf E}\tau_k(P_N)\le A_\epsilon R+
 C R\ln(2+R)[s+2\epsilon+B_\epsilon e^{-c_\epsilon k}]
 \quad(R\ge R_\epsilon). \tag{3}
\]
Absolute constants may be enlarged, and \(s=1\) is already immediate from the generic fixed-VC ball net theorem.

This is a general fixed-law obstruction to the full-log C1 mechanism, not the free same-stock C1 theorem: one may still choose finite stocks depending on \(N\), or singular fixed laws. Main R10D/R10O concern non-atomic laws, not necessarily absolutely continuous ones; R10E/G/N are much more specific density or Gaussian laws. No Delaunay complexity assumption is used here.

## Proof: obtain a large uniform interior-density core

Write \(\mu=f\,dx+\mu_s\), with a representative for \(f\). Choose a bounded cube \(K\) and \(0<\ell\le u<\infty\) so that \(A=K\cap\{\ell\le f\le u\}\) has \(\mu_{\rm ac}(A)\ge1-s-\epsilon\). This follows by monotone exhaustion. Put \(g=f1_A\). A Lebesgue-null Borel set carries all \(\mu_s\). Remove it, and any exceptional non-Lebesgue points of \(g\), from \(A\). By Lebesgue differentiation and increasing measurable exhaustion we obtain \(G\subseteq A\), \(\mu(G)\ge1-s-2\epsilon\), and \(r_0>0\) so that for every \(p\in G\) and every \(0<r\le r_0\),
\[
 \int_{B(p,r)}|g(x)-g(p)|\,dx\le \eta r^3,
 \qquad \eta=\ell/(2\cdot7^3). \tag{4}
\]
For measurability it suffices to use rational radii; continuity of the integral and of \(r^3\) extends the condition to all radii. Thus \(g(p)\ge\ell\), and \(\mu|_G\le u\,dx\).

Use a fixed half-open cubic grid \(Q_z=h(z+[0,1)^3)\), \(z\in\mathbb Z^3\), where \(h=a R^{-1/3}\); choose constant \(a>0\) with \(u a^3\le1/(16J)\), \(J=20^3\). For \(R\ge R_\epsilon\), choose \(R_\epsilon\) large enough that \(h\le1\) and \(7h\le r_0\). Let \(\mathcal X\) be the finitely many grid cells meeting \(K\), and \(\mathcal Y\) those with index within sup-norm distance 8 of \(\mathcal X\). Both have \(O_\epsilon(R)\) cells. A high-mass cell, a *deterministic* property for this grid, means
\[
 \mu(Q_z)\ge \tfrac12\ell h^3=c_0/R.
\]

The crucial real-ball observation is as follows. If a closed or open ball \(B(c,r)\), \(r\ge8h\), contains \(p\in G\), choose \(q=p\) if \(|p-c|\le r-4h\); otherwise move \(p\) toward \(c\) until \(|q-c|=r-4h\). Then \(|q-p|\le4h\), the grid cube containing \(q\) is strictly inside the ball, is within \(B(p,7h)\), and is in the index-8 neighborhood of the cube of \(p\). Indeed every point of the cube is at distance at most \(\sqrt3h<2h\) from \(q\). By (4),
\[
 \mu(Q(q))\ge \int_{Q(q)}g\ge \ell h^3-\eta(7h)^3=\ell h^3/2. \tag{5}
\]
No assumption on the ball center, or on the direction of contact with the core, is needed. This is the use of all three dimensions of ambient density.

Conversely, any ball of radius \(r<8h\) meets fewer than 20 cells along any coordinate, and hence at most \(J\) cells altogether. The coordinate projection intervals have lengths less than \(16h\), making this deliberately loose integer bound valid for boundary points too.

## Adaptive exceptions and all sample prefixes

For fixed \(N,k\), choose one actual label from every nonempty cell of \(\mathcal Y\). The resulting grid net has at most \(A_\epsilon R\) labels.

Let \(n_G(z)\) be the sampled count of labels located in \(G\cap Q_z\). Put \(t=\lceil k/(2J)\rceil\). A grid cell is crowded if \(n_G(z)\ge t\). Call a good label (one in \(G\)) exceptional if its own cell is crowded **or** a high-mass cell within index distance 8 of its own is empty of *all sampled labels*. The latter emptiness is independent of the definition of good labels. Let \(T_{N,k}\) count exceptional good labels.

Every ball with at least \(k/2\) nonexceptional good labels must have radius at least \(8h\): otherwise it meets at most \(J\) cells, each containing at most \(t-1<k/(2J)\) such labels. Take any nonexceptional good label in the ball; (5) yields an occupied high-mass cell entirely inside the ball, and its grid representative hits it.

Conditional on the value \(X_i=p\in G\), the expected count of other good labels in its cell is at most \((N-1)u h^3\le k/(16J)\). For \(k\ge4J\), a crowd requires at least \(t-1\ge k/(4J)\) of them. The elementary binomial Chernoff bound gives probability \(O(e^{-c_1 k})\) with absolute \(c_1>0\). For the at most \(17^3\) neighboring high-mass cells, ignoring the fixed label can only increase their probability of emptiness, which is at most \(e^{-(N-1)c_0/R}\le e^{-c_0 k/2}\) for \(N\ge2\). Enlarging constants to cover small \(k,N\) proves uniformly
\[
 {\bf E} T_{N,k}\le B_\epsilon N e^{-c_\epsilon k}. \tag{6}
\]

The important point is that the exceptional-count statistic has replacement sensitivity \(O(k)\), not \(O(N)\). In cell \(z\), its contribution is
\[
 F(n,v)=n\,1_{\{n\ge t\text{ or }v=1\}},
\]
where \(n=n_G(z)\) and \(v\) is its indicator of a neighboring high-mass empty cell. Changing one label in the full iid sample changes at most two good-cell counts by one each. At fixed \(v\), changing \(n\) by one changes \(F\) by at most \(t\). It changes emptiness in at most two grid cells; each can change \(v\) in at most \(17^3\) neighbor cells. At fixed \(n\), changing \(v\) affects \(F\) only when \(n<t\), by at most \(t-1\). By telescoping, the full replacement sensitivity is at most \(2t+2\cdot17^3(t-1)\le C_1 k\), with absolute \(C_1\). Therefore McDiarmid's inequality gives
\[
 \Pr[T_{N,k}>{\bf E}T_{N,k}+\epsilon N/2]
 \le \exp(-c\epsilon^2 N/k^2). \tag{7}
\]

For \(k\le D_\epsilon\ln N\), the right side is summable over \(N\ge2\), even after a union over all \(1\le k\le N\) that obey this restriction and \(R\ge R_\epsilon\). Choose \(k_\epsilon\ge4J\) large enough that the coefficient in (6) is at most \(\epsilon/2\) for \(k\ge k_\epsilon\). Then almost surely, eventually all such \(k_\epsilon\le k\le D_\epsilon\ln N\) have \(T_{N,k}\le\epsilon N\).

For \(k>D_\epsilon\ln N\), directly union over the \(O_\epsilon(R)\) cells: the unconditional crowded count has the same exponential Chernoff bound, and high-mass emptiness probability at most \(e^{-c_0 k}\). A further union over at most \(N\) thresholds gives \(O_\epsilon(N^2 e^{-c_\epsilon D_\epsilon\ln N})\), summable for sufficiently large fixed \(D_\epsilon\). Thus almost surely eventually these thresholds have no exceptional good labels at all. Borel–Cantelli does not need independence across prefix sizes or threshold choices.

Finally the strong law gives at most \((s+3\epsilon)N\) labels outside \(G\) on every sufficiently large prefix. Combine them with the exceptional good labels: the bad substock has size \(m\le(s+4\epsilon)N\) simultaneously for all \(k\ge k_\epsilon\) and \(R\ge R_\epsilon\), almost surely eventually. Its fixed-VC strong ball net of absolute threshold \(\lceil k/2\rceil\) has size at most
\[
 C\frac{m}{k}\ln(2+R)
\]
(with zero labels if \(m<\lceil k/2\rceil\)). These labels are actual labels, not auxiliary centers. Every original \(k\)-heavy ball contains either at least \(k/2\) nonexceptional good labels or at least \(\lceil k/2\rceil\) bad labels. The union of the grid labels and bad-substock net is a strong net. Consequently
\[
 \tau_k(P_N)\le A_\epsilon R+C(s+4\epsilon)R\ln(2+R)
\]
simultaneously as above. For \(k<k_\epsilon\), use \(\tau_k\le N=kR\). Divide by \(R\ln(2+R)\), first take the upper limits in (1), and then restrict to a countable sequence \(\epsilon\downarrow0\). This proves (1) on a common probability-one event. This proof covers slow thresholds and the critical logarithmic window because (6)–(7) permit rare exceptions; an all-cells-good union bound alone would not suffice there.

For (3), the same explicit union of grid and bad nets works with no probability event, and \({\bf E}m\le N[s+2\epsilon+B_\epsilon e^{-c_\epsilon k}]\). The generic bad net estimate is linear in \(m\) at the displayed normalization. For (2), choose a support point of \(\mu\) in every positive-mass grid cell of \(\mathcal Y\). Such a point exists in the cell because the measure of its complement in the support is zero. A ball with \(\mu(G\cap B)\ge1/(2R)\) cannot have radius \(<8h\), by \(\mu(G\cap Q)\le k/(16JN)=1/(16JR)\). Any \(p\in G\cap B\) yields (5), so the grid hits it. Take a generic VC net for the restricted measure \(\mu|_{\mathbb R^3\setminus G}\) at absolute mass \(1/(2R)\) (use its support, a subset of the full support). This gives (2) after taking \(\epsilon\downarrow0\). No claim about the constant \(C\) being sharp is made.

## Qualitative sharpness: no universal rate below logarithmic across fixed AC laws

For any positive function \(b(R)=o(\ln R)\), there is a *fixed absolutely continuous* probability law and \(R_j\to\infty\) along which \(\tau^\mu(R_j)/(R_j b(R_j))\to\infty\). There is also an iid version on selected growing deterministic prefixes, almost surely.

Use the known true physical finite ball lower bound: the repository's main `paper/geometric-transversals/chapters/01-grid.tex`, Theorems `thm:main` (lines 35–43) and `thm:restricted` (lines 65–76), explicitly treats Euclidean balls in \(\mathbb R^3\), even tangent to a fixed axis with radii in \((1-\delta,1)\), and gives a finite input on \(2z=y^2\) and finite true ball queries whose hitting number is \(\Omega(\epsilon^{-1}\ln(1/\epsilon))\) for traces strictly larger than \(\epsilon n\). Set \(r=\lfloor\epsilon n\rfloor+1\) and \(L=n/r\). Since the hitting number is at most \(n\), one has \(\epsilon n\ge c\ln(1/\epsilon)\), and hence \(L\asymp1/\epsilon\to\infty\). Thus along unbounded rational ratios \(L=n/r\) these true balls force \(\tau_r\ge c'L\ln L\). Pick finitely many actual realizing ball witnesses for the entire heavy labeled trace family; by moving the radius infinitesimally outward for closed balls, or inward for open balls, each can be taken with all signs strict and unchanged. Replace every stock point by a tiny disjoint open volume ball, with its closure fully inside or fully outside each witness according to the original sign. Thus these genuine ordinary ball queries still select exactly the same groups of microballs. Apply a Euclidean similarity to put all the stock, its microballs and the finitely many witness balls inside a bounded component cube, without changing their traces. For component \(j\), use disjoint cubes and give their microballs total mass \(w_j>0\) (e.g. \(w_j=2^{-j}\)), uniform on each microball, weight \(w_j/n_j\) each. The countable mixture with \(\sum_j w_j=1\) is absolutely continuous. Each old \(r_j\)-heavy ball has measure at least \(w_j/L_j\); other components are excluded by their disjoint cubes. Any support-point net hitting these balls must meet microballs with coarse labels forming a true old strong net. Possible support boundary points are assigned to their unique disjoint closed microball; no other support points are inside a witness. Hence at \(R_j=L_j/w_j\) the measure-net size is at least \(cL_j\ln L_j\).

Choose \(L_j\to\infty\) arbitrarily large for each fixed \(w_j\), in particular \(\ln L_j\ge\tfrac12\ln R_j\) and \(b(R_j)/\ln R_j\le w_j/j^2\). This gives the asserted ratio. The iid version uses the same law, with \(R'_j=2 L_j/w_j\); when choosing \(L_j\) impose the corresponding smallness condition at \(R'_j\) too. For sufficiently large deterministic increasing \(N_j\), each of the finitely many microballs in component \(j\) has sample count at least \(N_j w_j/(2n_j)\), except on an event of probability at most \(2^{-j}\) (Chernoff union). At \(k_j=\lfloor N_j/R'_j\rfloor\ge1\), every same witness ball is \(k_j\)-heavy. Actual labels selected outside its component cannot hit it, and the mapping from chosen component labels to coarse labels again gives the lower bound \(cL_j\ln L_j\). Choose \(N_j\) so large that the rounding factor \(R(P_{N_j},k_j)/(R'_j)\to1\). The iid conclusion should be phrased relative to the target \(R'_j b(R'_j)\), unless \(b\) is monotone/regular or \(N_j,k_j\) are chosen with exact \(N_j/k_j=R'_j\). Since \(w_j\) is dyadic rational and \(L_j=n_j/r_j\) rational, choose \(N_j\) a multiple of the numerator of \(R'_j\) in lowest terms, giving exact equality. Borel–Cantelli proves the almost-sure lower bound along all sufficiently large \(j\). This qualitative sharpness is consistent with (1) because \(w_j\to0\). It is not a universal full-log lower bound for a fixed AC law.

## Exact control

check.js implements integer squared-distance checks of inward-grid geometry (using rational interpolation instead of a square root) and a complete small-cell sensitivity check of the exceptional-count function, including threshold crossings, boundary labels, and duplicate all-label occupancies. It is a finite arithmetic control of local lemmas, not empirical verification of Lebesgue differentiation, concentration, or the asymptotic statement.
