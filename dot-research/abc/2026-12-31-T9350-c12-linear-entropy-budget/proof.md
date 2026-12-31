# Linear occupied-volume entropy budget for actual Euclidean balls

This improves the finite radius-band argument of packet 90 by removing its logarithmic loss completely. The new mechanism uses disjoint entropy-dense stopping cubes, true spatial packing of large disjoint cubes against a real ball, and an amortized sum of consecutive bad-scale lengths. It is a deterministic finite-stock and measure theorem in any fixed dimension d, not an abstract product table argument.

## 1. Theorems

Normalize a compact probability μ into [-1,1]^d by an ambient similarity; for finite labeled stocks use their uniform counting law. Use the definitions of packet 90:
\[
 R\ge2,\quad L=\ln(2R),\quad
 J=\lfloor\log_2R/d\rfloor,\quad J'=J+c_d,\quad
 E=1+(dJ'\ln2-H_{J'}(\mu))_+,
\]
where \(H_j\) is the Shannon entropy of the untranslated half-open dyadic cube masses, with the same fixed integer c_d encompassing the guard descendants. Then the minimum actual support-point strong net for every ordinary open ball of μ-mass at least 1/R satisfies
\[
 H_{\rm ball}(\mu,R)\le C_d R\min\{L,E\}.
 \tag{1}
\]
The same bound for halfspaces was already obtained in 90. In a finite stock with R=N/k, all selections are actual original sample labels, so one additionally takes the minimum with N. In particular bounded occupied-volume entropy deficit at resolution \(R^{-1/d}\) now implies **linear** actual ball strong nets, not only the earlier double-logarithmic bound.

Let \(\underline d_E=\liminf_{j\to\infty}H_j/(j\ln2)\) be the lower information dimension of any compact law (similarity normalization changes H at comparable depths by at most a constant). Then
\[
 h_{\rm ball}(\mu),\ h_{{\rm ball},\rm iid}(\mu)
       \le C_d(1-\underline d_E/d)
       \le \frac{C_d}{d}\int(d-\underline d_\mu(x))\,d\mu(x)
 \tag{2}
\]
where the empirical assertion is almost sure simultaneously over all actual sample prefixes and all integer thresholds with divergent R, as in 89–90. The last inequality follows from Fatou as in 90. Thus the universal **order-linear** entropy budget, which was merely a conjecture in 91, is established. Its exact sharp unit coefficient remains open; by the equality examples of 91 coefficient one would be optimal. This is not the solution of the general finite critical short-bit C2 lower or the free finite-stock polynomial-window C1/C3 problems.

## 2. Inputs from the finite entropy guard argument

Use the finite entropy accounting of packet 90 Sections 2–3 (arbitrary fixed d). In particular the \(3^d\) translated nested grids, fixed ancestor gap q, conditional entropy deficit and small-parent-mass counting prove
\[
 \sum_{j=0}^J \mu(B_j)\le C_d E,
 \tag{3}
\]
where B_j is the set of points bad at untranslated geometric scale \(2^{-j}\): a point is good if every neighboring untranslated cell of the relevant fixed neighborhood has mass at least \((2\cdot2^{dq})^{-1}(2^{-j})^{d+1}\). The constant is absolute for each d. This budget was proved by finite entropy telescoping, not a pointwise assumption about μ.

Let \(A_t=\bigcap_{j=J-t+1}^J B_j\) for integers \(1\le t\le J+1\) and \(p_t=\mu(A_t)\). These sets are nested decreasing in t. For each point the number of such t containing it in A_t is exactly the length of its consecutive bad suffix ending at depth J, at most the total number of bad depths through J. Integrating (3),
\[
 \sum_{t=1}^{J+1} p_t\le C_d E .
 \tag{4}
\]
In particular \(p_t\le C_d E/t\). A stronger consequence crucial here is
\[
 \sum_{\substack{t=1,2,4,\ldots\\t\le J+1}} (1+t)p_t\le C'_d E .
 \tag{5}
\]
For dyadic t≥2, by monotonicity \(t p_t\le2\sum_{\ell=t/2}^{t-1}p_\ell\). The latter index blocks are disjoint over dyadic t, so (4) gives (5), with the t=1 term separately at most 2.

Choose one actual support guard in every positive-mass untranslated cell at every depth 0,...,J, giving O_d(R) actual labels. Let \(r_*=2^{-J}\) and \(K=6\sqrt d\). Recall the true inward-cell argument of 90: a real ball of radius at least \(K2^{-j}\) containing a point good at depth j contains the whole closure of a positive-mass untranslated cell in its fixed neighborhood and is hit by its guard. Thus a ball of radius at least \(K2^t r_*\) avoiding the guards can hit only \(A_t\). The argument includes arbitrarily distant centers, and no replacement by an abstract partition trace is made.

The only new difficulty in upgrading 90 is that a radius band can encounter very concentrated cells. We now isolate their entropy cost once by stopping rather than charge the same density excess in every radius band.

## 3. Dense stopping cubes and their one-time actual nets

For a positive-mass untranslated cube Q at depth j≤J, put \(u_Q=\mu(Q)\), and define its log-density value relative to its ordinary volume by
\[
 S(Q)=\ln(u_Q2^{dj}).
\]
Fix any absolute positive β, e.g. β=1. Starting from depth zero, stop a branch at its **first** positive-mass cube satisfying
\[
 S(Q)\ge\beta(1+J-j).
 \tag{6}
\]
The collection \(\mathcal C\) of first stopped cubes is pairwise disjoint (half-open convention), since two cubes in this nested grid are either disjoint or one contains the other. Their side lengths may vary widely. Complete them to an adaptive partition of the fixed finite union of depth-zero cubes covering the root box, adding the depth-J cubes that have no stopped ancestor. Cubes of zero mass may also be included, with entropy contribution zero. The total volume of this adaptive partition is an absolute constant \(V_d\).

Log-sum on the depth-J refinement of each adaptive cell gives
\[
 \sum_{Q\text{ adaptive}} u_Q\ln(u_Q/|Q|)
 \le \sum_{D\text{ at depth }J}\mu(D)\ln(\mu(D)/|D|)
 =dJ\ln2-H_J .
 \tag{7}
\]
Here use the unnormalized ordinary volumes \(|Q|=2^{-dj}\); log-sum works equally with this common finite total reference mass. The negative contribution in the left side is bounded in absolute value by \(V_d/e\), since \(v x\ln(1/x)\le v/e\) for \(x=u_Q/|Q|<1\). Every stopped cube has S(Q)>0. The entropy deficit is nondecreasing by level and J≤J' as proved in 90, and therefore
\[
 \sum_{Q\in\mathcal C}u_Q S(Q)\le E+C_d .
 \tag{8}
\]
Also \(R 2^{-dJ}\in[1,2^d)\). For each stopped Q, (6) gives
\[
 \ln(2+Ru_Q)
 \le C_d+S(Q)+d(J-j)\ln2
 \le C'_d(1+S(Q)).
 \tag{9}
\]
Indeed \(Ru_Q=R2^{-dJ}2^{d(J-j)}e^{S(Q)}\), and the first-stop criterion bounds the remaining depth by \(S(Q)/\beta\). Unconditionally \(\sum_{Q\in\mathcal C}u_Q\le1\).

Choose in each stopped cube an actual strong net for all ordinary balls restricted to its mass, at one fixed absolute threshold \(1/(C_*R)\); the constant C_* will be chosen by the packing below. If the stopped cube has mass below that threshold no local family is needed (in fact the density criterion implies it is not so small). On a finite stock use the actual local integer threshold \(\lceil k/C_*\rceil\), never zero. The generic finite-VC bound or its probability version gives total size at most a constant times
\[
 R\sum_{Q\in\mathcal C}u_Q\ln(2+Ru_Q)=O_d(RE)
 \tag{10}
\]
by (8),(9). We call this union the stopping-cube nets. It is paid once globally, independent of the radius bands used later.

## 4. Physical packing of disjoint cubes larger than a query cell

Fix s>0 and an actual ball of radius at most \(K' s\) for some absolute constant \(K'\). It meets at most \(B_d(K')\) pairwise disjoint axis-aligned cubes of side at least s, where the bound is independent of their sizes. Indeed for each such cube meeting the ball choose a point in the intersection. In each coordinate choose an interval of length s/2 contained in that cube and at distance at most s from the chosen coordinate (clamping an interval toward the cube interior suffices). The resulting half-open subcube of volume \((s/2)^d\) is disjoint from those obtained from the other original disjoint cubes. All these subcubes lie in the real ball's center neighborhood of radius \((K'+\sqrt d)s\). The volume ratio gives a fixed bound. This covers even a cube that just meets near one of its corners or is much larger than the ball.

Take \(K'=2K\) or any larger fixed constant so that every band below fits this statement. Choose \(C_*\ge 2B_d(K')\), and also large enough for the later fixed number of ordinary grid cells crossed by a small-radius-in-cell ball. If a ball of radius ≤\(K's\) has mass at least \(1/(2R)\) in stopped cubes of side at least s, some one of those at most \(B_d(K')\) cubes contributes mass ≥\(1/(2B_d(K')R)\). Its stopping-cube net therefore hits the ball. In the finite counting case the same pigeonhole argument supplies at least \(\lceil k/(2B_d(K'))\rceil\) labels in that cube, sufficient for the chosen local integer threshold. Hence any heavy ball avoiding all the stopping-cube nets has mass at least \(1/(2R)\) **outside** these large stopped cubes. This step uses actual packing of real cubes in a real neighborhood; one cannot replace disjoint cubes by an arbitrary abstract branching hierarchy.

## 5. Radius bands on only the remaining mass

For a coarse depth j≤J with scale \(s=2^{-j}\), remove all stopped cubes of depths at most j, i.e. all side lengths at least s. Write \(M_j\) for the remaining part of the support. If an untranslated depth-j cube Q has any remaining points, it has no stopped ancestor at depth ≤j (including itself), and its whole original log-density satisfies
\[
 S(Q)<\beta(1+J-j),\qquad
 \ln(2+R\mu(Q))\le C_d(1+J-j).
 \tag{11}
\]
This uses nested half-open cubes and the precise stopping rule; the density is that of the full original μ, not a reweighted density after deletion.

First handle balls of radius less than \(2K r_*\). Those missing the stopping-cube nets have mass at least \(1/(2R)\) in \(M_J\), by Section 4 with s=r_* (all stopped cubes qualify as large). Such a ball meets at most a constant number of untranslated depth-J cells. Choose a local net in each depth-J cell for its restricted mass in \(M_J\), at absolute threshold small enough that some cell's share of this \(1/(2R)\) forces a hit. Since \(J-j=0\) in (11), each cell's cost is \(O(R\mu(M_J\cap Q))\); summing gives \(O_d(R)\).

Next use dyadic integers \(t=1,2,4,\ldots\) for which \(2t\le J\) and one radius band per t,
\[
 K2^t r_*\le \rho < K2^{2t}r_*.
\]
These bands start where the first small-radius family ended and meet consecutively. Set \(j=J-2t\), \(s=2^{-j}=2^{2t}r_*\). A heavy ball in this band avoiding the ordinary guards has all its hits in \(A_t\). If it also avoids the stopping-cube nets, Section 4 says that at least \(1/(2R)\) of its mass is in \(M_j\). Hence this mass lies in \(A_t\cap M_j\). It crosses only an absolute number of ordinary depth-j cells, because its radius is less than Ks. Use local nets in those cells for \(\mu|_{A_t\cap M_j}\) with the same fixed small absolute threshold; this covers every such remaining heavy ball, including all choices of center and exact radius. In the finite counting case all the classifications are geometric and actual labels, with thresholds rounded up as above.

Put \(w_Q=\mu(A_t\cap M_j\cap Q)\). The generic local net cost, using the conditional mass \(w_Q\) and \(w_Q\le\mu(Q)\), sums to at most
\[
 C_dR\sum_Q w_Q\ln(2+Rw_Q)
 \le C'_d R(1+2t)\sum_Q w_Q
 \le C''_d R(1+t)p_t .
\]
The intermediate inequality uses (11) only on cells with \(w_Q>0\). By (5), summing over *all* these dyadic bands costs \(O_d(RE)\), with no multiplicative number-of-bands loss. This is exactly where the original radius-band estimate in 90 overpaid: it charged the same full positive density sum and same total bad-scale budget in each separate band.

After the last band, the first doubled t with \(2t>J\) satisfies \(t>J/2\) and \(t\le J\) for J≥2. All remaining larger radii, if they miss the original guards, have all hits in \(A_t\) by Section 2; no stopping-cube condition is needed. A single VC net on that entire tail at absolute mass threshold 1/R costs
\[
 O_d(R p_t\ln(2+Rp_t))=O_d(RE)
\]
by \(p_t\le C_d E/t\) and \(t\asymp J\asymp L\). For the finitely bounded cases J≤1 use the ordinary \(O_d(R)\) bound instead.

Combining the ordinary guards O(R), the stopping-cube nets (10), the small radius repair, the intermediates and terminal tail proves (1). The generic O(RL) strong-net bound supplies the other alternative. At any fixed μ and R all the selections are actual support points from the specified restricted measures, so no virtual weak-net point or artificial cell center is selected. The support sets A_t,M_j are Borel; for finite inputs the actual labeled stock is used exactly.

## 6. Measure and simultaneous iid consequences

Use the entropy-dimension and empirical entropy arguments of 90 Section 5, now applying (1) instead of its weaker bound. The ratio \(E/\ln R\) has limsup \(1-\underline d_E/d\) for the fixed mass law. For iid empirical cell weights at all required depths at a prefix N, the bias is at most \(\ln(1+(M-1)/N)=O_d(1)\) since there are only \(M\le C_dN\) possible occupied cells; bounded-difference concentration, union over O(log N) depths and Borel–Cantelli give simultaneous empirical entropy ≥ true entropy −O_d(1) at every needed depth, eventually on one probability-one event. Thus (1) yields the iid coefficient upper over every divergent R, not only when R is polynomially large. The mean local codimension inequality follows by Fatou as in 90.

This proof is compatible with the sharp entropy-deficit mixture examples of 91 and the near-full-dimensional hard constructions of 86–87. It proves their order-linear entropy budget with a universal dimensional constant. It does not identify the exact limiting coefficient C_d, nor prove the proposed sharp coefficient 1, nor yield a finite critical C2 closure from short coordinate bits alone.
