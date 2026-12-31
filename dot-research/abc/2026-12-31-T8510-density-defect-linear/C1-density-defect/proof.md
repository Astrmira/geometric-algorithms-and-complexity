# C1: Density-adapted ball grids quantify the fixed-law obstruction, and give all-prefix linear nets for rough volume laws

This strengthens the separate absolute-continuity/no-full-log theorem. It uses Euclidean ball geometry and the local density's natural volume scale, not Delaunay complexity, convexity of support, or smoothness of the boundary.

## Intrinsic density defect

Write a fixed probability on \(\mathbb R^3\) as \(\mu=f\,dx+\mu_s\), where \(\mu_s\) is carried by a Lebesgue-null Borel set \(Z\), of mass \(s\). Use a measurable finite representative of \(f\) outside a further null set (include that set in \(Z\)). Define \(A_j=\{2^j\le f<2^{j+1}\}\setminus Z\) for all integers \(j\), and define the overlapping density-band density
\[
 f_j=f\,1_{\{2^{j-1}\le f<2^{j+2}\}} .
\]
At almost every location at most three \(f_j\)'s are nonzero, so \(\sum_j\|f_j\|_1\le3\). Let \(J=20^3\) and fix a sufficiently small absolute \(a>0\), for example \(a^3=1/(64J)\). For \(R\ge1\) set \(h_j=a(2^jR)^{-1/3}\). Call \(p\in A_j\) regular at level \(R\) if
\[
 \int_{B(p,7h_j)} |f(x)-f(p)|\,dx\le \tfrac14 2^j h_j^3.
\]
Let \(\Theta_f(R)\) be the \(\mu_{\rm ac}\)-mass of points of positive finite density that fail this test. The definition is measurable, and \(\Theta_f(R)\to0\) by Lebesgue differentiation and dominated convergence. All constants in the following two estimates are absolute:
\[
 \tau^\mu(R)\le C R[1+(s+\Theta_f(R))\ln(2+R)], \tag{1}
\]
\[
 {\bf E}\tau_k(P_N)\le C R[1+(s+\Theta_f(R))\ln(2+R)],\quad R=N/k, \tag{2}
\]
where \(P_N\) is an iid prefix of actual labels, \(\tau_k\) is the ordinary 3D real-ball strong-net number (open or closed), and \(\tau^\mu\) permits only support points of the full measure, hitting every ball of mass at least \(1/R\). The estimates have no \(N\)-dependent law assumptions, no restriction on the range of \(k\), and no law-dependent leading coefficient in front of \(R\). The most important term is a *normalized local volume oscillation defect*, not a global aspect ratio or a bound on the maximum density.

## Volume-adapted grid construction

For each \(j\), use the half-open grid cells of side \(h_j\) and choose only cells \(Q\) with
\[
 \int_Q f_j\ge a^3/(2R).
\]
The number of such cells **over all densities**, even with unbounded support and infinitely many levels, is at most
\[
  (2R/a^3)\sum_j\|f_j\|_1\le6R/a^3. \tag{3}
\]
This selection is before seeing the iid sample. For measure nets choose one support point in each selected cell; for finite samples choose one actual label if the cell is occupied, even if that label has a different density band. Positive mass of a selected cell ensures its intersection with full support is nonempty.

Suppose a ball \(B(c,r)\) contains a regular \(p\in A_j\) and \(r\ge8h_j\). Move \(p\) toward \(c\) by at most \(4h_j\) to \(q\) with \(|q-c|\le r-4h_j\), using \(q=p\) if already deep enough. The grid cube containing \(q\) is strictly inside \(B\), lies in \(B(p,7h_j)\), and is within index distance 8 of the cube of \(p\) (sup-norm on integer cell indices). For \(p\in A_j\), one has pointwise
\[
 |f_j(x)-f(p)|\le2|f(x)-f(p)|.
\]
Indeed in the broad density band \(f_j=f\), below it \(f(x)<2^{j-1}\le f(p)/2\), and above it \(f(x)\ge2^{j+2}>2f(p)\). In the latter two cases \(f_j=0\). The regularity test thus gives
\[
 \int_{Q(q)} f_j\ge 2^j h_j^3-\tfrac12 2^j h_j^3=a^3/(2R). \tag{4}
\]
This proves that one of the chosen cells is strictly inside the ordinary ball, even for tangential boundary contacts at the original point.

For the measure version, if \(B(c,r)\) avoids the grid net, every regular \(p\in A_j\cap B\) must have \(r<8h_j\) by (4). For \(r>0\) this implies pointwise \(f(p)<2^{j+1}<2\cdot8^3a^3/(Rr^3)\). Thus its regular mass is at most \((4\pi/3)\cdot2\cdot8^3a^3/R<1/(2R)\), by the fixed choice of \(a\). If \(r=0\), regular mass is zero. Every original heavy ball missed by the grid therefore has irregular/singular mass at least \(1/(2R)\). Apply the standard fixed-VC measure net to the remaining restricted measure of total mass \(s+\Theta_f(R)\), using its support (contained in full support) and the absolute threshold \(1/(2R)\). Its cost is \(O((s+\Theta_f(R))R\ln(2+R))\), or zero when the mass is smaller than threshold. This proves (1).

## Rare exceptions for finite samples: why buying them is cheap

At sampled \(N,k\), use the same deterministic grid construction with \(R=N/k\). At each density level \(j\), the lower-density union
\[
 A_{\le j}=\bigcup_{i\le j}A_i=\{0<f<2^{j+1}\}\setminus Z
\]
has density at most \(2^{j+1}\). Its mass in any cell of the level-\(j\) grid is at most \(2a^3/R\le1/(16JR)\). Put \(t=\lceil k/(2J)\rceil\). A level-\(j\) cell is called crowded if it contains at least \(t\) sampled labels from \(A_{\le j}\) (not only labels of density \(j\)). A regular sampled label \(p\in A_j\) is exceptional if within cell-index distance 17 of its own cell there is a crowded level-\(j\) cell, or within distance 8 there is a selected but empty level-\(j\) cell. Let \(T\) count these exceptional regular labels, counting each label once.

We claim every \(k\)-heavy ball either hits a grid representative, contains an exceptional label, or contains at least \(\lceil k/2\rceil\) irregular/singular labels. Otherwise it contains at least \(k/2\) nonexceptional regular labels. Pick such a label \(p\) with maximal (integer) density level \(j\) among those inside the ball. Since the ball misses the grid and \(p\) is nonexceptional, (4) implies its radius \(r<8h_j\). All other nonexceptional regular labels in the ball belong to \(A_{\le j}\). Each coordinate interval of the ball has length \(<16h_j\), hence intersects at most 20 cells, and the ball meets at most \(J\) level-\(j\) cells. Each such cell's index is within 17 of the cube of \(p\), since all points of the ball are within distance \(2r<16h_j\) of \(p\). Hence every such cell is uncrowded, and the total number of nonexceptional regular labels in the ball is at most \(J(t-1)<k/2\). This is a contradiction. No global maximal density of the law or sample is assumed.

Conditional on \(X_i=p\in A_j\), for any of the at most \(35^3\) crowded-neighbor test cells the number of *other* sampled labels from \(A_{\le j}\) is binomial of mean at most \(k/(16J)\). If \(k\ge4J\), a crowded cell needs at least \(t-1\ge k/(4J)\) other labels. Chernoff gives \(O(e^{-c k})\) with absolute constants. The at most \(17^3\) selected-cell emptiness tests have probability at most \(\exp[-(N-1)a^3/(2R)]\le e^{-a^3 k/4}\) for \(N\ge2\), conditional on \(p\). Enlarging absolute constants for small \(k,N\), union yields
\[
 {\bf E}T\le C N e^{-c k}\le C' R, \tag{5}
\]
since \(\sup_{k\ge1} k e^{-ck}<\infty\). Importantly, simply buy all exceptional labels. It is not necessary to pay a second logarithm for those rare sample flaws. The irregular/singular labels form a substock of size \(m\), with expected size \(N(s+\Theta_f(R))\); their generic ball net at threshold \(\lceil k/2\rceil\) costs \(O((m/k)\ln(2+R))\). The union of this net, the \(O(R)\) deterministic number of chosen grid representatives, and all \(T\) exceptions is a valid strong net. Taking expectations proves (2).

## Explicit modulus and a broad linear class

Let \(\omega_f(t)=\sup_{|u|\le t}\int|f(x+u)-f(x)|dx\). For a fixed \(j\), Markov's inequality and Fubini give
\[
 \mu_{\rm ac}(A_j\cap\{\text{irregular}\})
 \le C h_j^{-3}\int_{\mathbb R^3}\int_{B(0,7h_j)}
                    |f(x+u)-f(x)|\,du\,dx
 \le C'\omega_f(7h_j).
\]
This uses \(f(p)<2^{j+1}\) on \(A_j\). Consequently for every positive dyadic \(b\),
\[
 \Theta_f(R)\le \mu_{\rm ac}(0<f<b)+C\sum_{2^j\ge b}
                         \omega_f(7a(2^jR)^{-1/3}). \tag{6}
\]
This is meaningful whenever the sum has good convergence; (1),(2) use the finer defect directly and always hold.

Suppose now \(s=0\), the set \(\{f>0\}\) has finite Lebesgue volume \(W\) (in particular compact support suffices), and
\[
 \omega_f(t)\le L t^\alpha,\qquad 0<\alpha\le1. \tag{7}
\]
No upper bound on \(f\), connectedness, boundary smoothness or lower density is required. For example compactly supported nonnegative BV densities satisfy (7) with \(\alpha=1,L=|Df|(\mathbb R^3)\), by the standard BV translation inequality. In (6), the low-density mass is at most \(Wb\); the sum is geometric, at most \(C_\alpha L (bR)^{-\alpha/3}\). Choosing a dyadic \(b\asymp R^{-\alpha/(3+\alpha)}\) gives
\[
 \Theta_f(R)\le C_{W,L,\alpha} R^{-\alpha/(3+\alpha)}. \tag{8}
\]
It follows that such fixed volume laws have \(\tau^\mu(R)=O_{W,L,\alpha}(R)\) and \({\bf E}\tau_k(P_N)=O_{W,L,\alpha}(N/k)\) at **all** thresholds, including slowly growing \(k\). Main R10E/G/N are specific convex-density, bounded-radius or Gaussian models, not this general rough-density class.

In fact almost surely, for every sufficiently large \(N\), simultaneously all \(1\le k\le N\),
\[
 \tau_k(P_N)\le C_{W,L,\alpha}N/k. \tag{9}
\]
Here is the proof of the sample uniformity, since the simpler expectation statement cannot imply it alone.

First, (7) implies a high-density mass-tail bound. Let \(\rho_t\) be normalized indicator density on \(B(0,t)\); then \(\|f-f*\rho_t\|_1\le L t^\alpha\) and \(\|f*\rho_t\|_\infty\le C t^{-3}\). For any \(U\ge1\) choose \(t=(2C/U)^{1/3}\). On \(\{f\ge U\}\), \(f\le2|f-f*\rho_t|\), hence
\[
 \mu_{\rm ac}(f\ge U)\le C'L U^{-\alpha/3}.
\]
Together with \(\mu(0<f<b)\le Wb\), a union over \(N\) labels and Borel–Cantelli shows that almost surely every sufficiently large prefix has its labels in the deterministic band window \(N^{-A}\le f\le N^A\) for fixed sufficiently large \(A\); choose \(A>\max(4,12/\alpha)\). Excluding the null sets causes no difficulty. This leaves \(O_A(\ln N)\) integer density bands.

For an exact sensitivity argument, define the truncated exceptional-count \(T^{\rm tr}_{N,k}\) by counting exceptional regular labels only from these finitely many integer bands (include both boundary bands); still compute all flags using the full sample. It equals \(T\) when all sample labels lie in the window and always has expectation at most (5). For any one band \(j\), one replacement changes regular count in at most two of its cells by one each, and lower-density count in at most two cells by one each. The direct regular count contributes at most two to the absolute change. A crowded flag or selected-cell occupancy flag can change in at most two cells of each type, affecting only boundedly many neighbor cells, since the index cutoff is 17 or 8. If a neighboring cell changes from nonexceptional to exceptional, or conversely, its own lower-density count must be below \(t\) on the nonexceptional side (otherwise it was exceptional by its own crowded flag). Therefore its regular count on that side is at most \(t-1\), and on the other side at most \(t\) because replacement changes its own count by at most one. Each changed contribution is at most \(t\) in addition to the direct count change. The total replacement sensitivity per band is \(O(k)\), with absolute constants, and for \(T^{\rm tr}\) it is \(O_A(k\ln N)\).

For \(k\le D\ln N\), McDiarmid at deviation \(R=N/k\) gives
\[
 \Pr[T^{\rm tr}_{N,k}>{\bf E}T^{\rm tr}_{N,k}+R]
 \le\exp[-c_A N/(k^4\ln^2 N)]
 \le\exp[-c_{A,D}N/\ln^6 N].
\]
Union over at most \(N\) thresholds and sum in \(N\). For \(k>D\ln N\) a direct union over all \(N\) labels, using the conditional bound leading to (5), gives \(\Pr(T>0)\le CN e^{-c k}\); sum over thresholds and prefixes for sufficiently large fixed \(D\). Thus \(T=O(R)\) almost surely eventually at every threshold.

Finally irregular count \(m\) is binomial of mean \(N\Theta_f(R)\) at fixed \(N,k\). By (8), for all sufficiently large \(R\) it has mean at most \(N/(4\ln(2+R))\). Chernoff bounds the probability of \(m>N/\ln(2+R)\) by \(\exp[-cN/\ln(2+R)]\le\exp[-cN/\ln(2+N)]\), summable across all \(N,k\). For bounded \(R\) use the universal fixed-VC \(O(R\ln(2+R))=O_{W,L,\alpha}(R)\) bound directly. In the remaining range the irregular net costs \(O((m/k)\ln(2+R))=O(R)\). This completes (9) on a shared probability-one event.

## Matching linear lower bound for nonzero volume mass

For any fixed law with \(s<1\) (whether (7) holds or not), there are constants \(c_\mu>0\) and \(R_0\) such that \(\tau^\mu(R)\ge c_\mu R\) for \(R\ge R_0\), \({\bf E}\tau_k(P_N)\ge c_\mu R\) at every threshold (reducing the constant for bounded \(R\)), and almost surely \(\tau_k(P_N)\ge c_\mu R\) simultaneously at all thresholds of all sufficiently large prefixes.

Choose a bounded positive-volume set \(G_0\) of Lebesgue points of \(f\) with \(f\ge\ell>0\), and a fixed \(h_0>0\) such that \(\mu(B(p,h))\ge c_0h^3\) for every \(p\in G_0\), \(h\le h_0\), by uniform exhaustion of the differentiation property. Set \(h=A R^{-1/3}\) with \(c_0 A^3\ge2\). For large \(R\), take a finite maximal set of points of \(G_0\) with pairwise distances \(>3h\): boundedness ensures a finite greedy maximal set, and radius-\(3h\) balls cover \(G_0\). The number of centers is at least \({\rm vol}(G_0)/{\rm vol}(B(0,3h))\ge c_\mu R\). Their actual radius-\(h\) balls are pairwise disjoint and each has mass at least \(2/R\); the number is at most \(R/2\). The same lower mass holds for open balls using the density lower bound. Each must be separately hit for the measure net.

At sampled \(N,k\), each disjoint ball has binomial mean at least \(2k\), hence is \(k\)-heavy with probability at least \(1-e^{-k/4}\). The expected number \(Y\) of heavy balls is at least \(c'_\mu R\). Every strong net needs at least one label per heavy ball. Replacing one label changes \(Y\) by at most two because the balls are pairwise disjoint. For \(k\le D\ln N\), McDiarmid gives probability at most \(\exp[-c_\mu R^2/N]=\exp[-c_\mu N/k^2]\) that \(Y<\tfrac12 c'_\mu R\). Sum over all these thresholds and prefixes. For larger \(k\), Chernoff union over the at most \(R/2\) disjoint balls and all thresholds is summable for sufficiently large \(D\). For bounded \(R\) any original entire stock is contained in a ball, so \(\tau_k\ge1\) suffices. The almost-sure conclusion follows. Thus under (7) and finite support volume the measure and iid expected laws are precisely \(\Theta_\mu(R)\), and the same order holds simultaneously almost surely for eventual sample prefixes. This is unrestricted-radius geometry; bounded radius tables need not have the matching linear lower.

This is a fixed-law structural result, not a worst finite-stock C2 closure. A law or a perturbation density allowed to vary with \(N\) may have growing \(W,L\), or density defect (6) remaining bounded below. A law with a singular component can still support strong complexity. The preceding universal AC theorem's sharpness mixture has no reason to satisfy (7) with uniform finite support-volume and constants. The definitions and proofs extend to every fixed Euclidean dimension after adjusting geometric constants, but the target here is ordinary 3D.

## Exact controls

check.js verifies the multiscale maximum-density witness argument in actual rational grids: each ball of radius \(<8h_j\) meets cells within index distance 17 of each included point and at most \(20^3\) cells. It also verifies the per-band replacement sensitivity on synthetic actual sample coordinates over multiple nested grids, including all-label emptiness, lower-band crowding, threshold crossings, and arbitrary outside-window replaced labels. Density-band designations in that finite sensitivity test are inputs; this does not estimate the L1 translation modulus, nor prove any probabilistic asymptotic by experiment.
