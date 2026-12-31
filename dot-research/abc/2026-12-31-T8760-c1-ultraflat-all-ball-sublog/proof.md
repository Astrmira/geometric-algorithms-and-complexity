# C1: A true nonanalytic infinite-flat, infinitely oscillating fat-Cantor law still has sublog nets for **all** ordinary balls

This strengthens the preceding flat-focal countermechanism from its axis-centered witness family to the full unrestricted-radius/center family, for an explicitly more rapidly flattened version of the same smooth surface. It is a genuine fixed-law irregular-surface theorem. It neither proves the general \(C^2\) rectifiability conjecture nor exhibits a full-log counterexample.

## 1. Law and conclusion

Use exactly the fat Cantor set \(A\subset[0,1]\) of length \(5/6\), smooth flatstep gap interpolation, and nonumbilic generalized-cylinder construction of c1_flat_focal_fat_cantor_countermechanism, except change the signed address magnitudes to the **ultrarapid**
\[
 e_j=2^{-4^{j+2}},\qquad H_A(t)=\sum_{j\ge1}(-1)^j e_j t_j.
\]
Tails are strictly dominated by the first distinct digit, and \(e_j/g_j^m\to0\) for all fixed \(m\), where the removed gap at generation \(j\) has \(g_j=2^{-3j}\). Thus the preceding proof gives a genuine fixed smooth \(H\), flat to all positive derivative orders on \(A\), injective there, strictly alternating over sibling cylinders at almost every address. Set \(\rho(t)=1+\delta H(t)\) for fixed sufficiently small \(\delta>0\), and
\[
 X(t,v)=(\rho(t)\cos(2\arctan t),\rho(t)\sin(2\arctan t),v),
 \quad t,v\in[0,1].
\]
Take normalized surface area restricted to \(X(A\times[0,1])\) as the fixed law \(\mu\). This is area-AC on a smooth regular nonumbilic generalized cylinder, indeed all its mass is on the true infinite-order positive-transverse focal locus. Its focal balls have infinitely many separated positive-mass connected components at almost every such point, and no analytic surface chart can carry positive \(\mu\)-mass by the radial analytic-graph proof in the preceding packet. Those statements are unchanged by the faster magnitudes. We take actual ordinary Euclidean balls with **arbitrary** centers and radii, not just axial focal spheres.

For this law the following both hold:
\[
 \lim_{R\to\infty}\frac{\tau^\mu(R)}{R\ln(2+R)}=0,\qquad
 \lim_{L\to\infty}\limsup_{N\to\infty}\max_{1\le k\le N,\ N/k\ge L}
 \frac{\tau_k(P_N)}{(N/k)\ln(2+N/k)}=0\quad\text{a.s.} \tag{1}
\]
Thus positive 100% flat-focal area mass, failure of every countably analytic-area decomposition, and even infinitely many actual ball components do **not** suffice for the full-log fixed-law coefficient in the unrestricted query family.

The point is not to replace the curve by a circle while pretending all signs survive. We construct **genuine inner real-ball traces** using safely shrunken balls on piecewise reference cylinders, bound the omitted original true-ball labels with a quantitative boundary layer, and use only actual original labels in all resulting nets.

## 2. Depth depending on ratio and reference physical cylinders

Work in angular coordinate \(\theta=2\arctan t\in[0,\pi/2]\) and the vertical coordinate \(v\in[0,1]\). The change of parameter is analytic with derivative bounded above and below. Let \(A_\theta\) be the angular image of \(A\). The law's density in \((\theta,v)\) coordinates is bounded between fixed positive \(m,M\) on \(A_\theta\times[0,1]\), and zero off it: on \(A\), \(\rho'(t)=0\), so the surface Jacobian in angular coordinate is simply \(\rho(t)\). For the entire chart choose fixed \(0<\rho_-<\rho_+\) so \(\rho_-\le\rho\le\rho_+\).

For any ratio \(R\ge1\) choose the least nonnegative integer \(J\) for which
\[
 \varepsilon_J=C_*\delta e_{J+1}\le R^{-8},
 \tag{2}
\]
with fixed sufficiently large \(C_*\) as specified below, increasing it if convenient. For bounded \(R\) the choice is harmless. The growth of \(e_j\) gives
\[
 J\to\infty\text{ as }R\to\infty,\qquad
 L_J:=2^J=O(\sqrt{\ln(2+R)}). \tag{3}
\]
Indeed minimality and \(e_j=2^{-4^{j+2}}\) bound \(4^J\) by a fixed multiple of \(\ln(2+R)\). At depth \(J\), take the \(L_J\) disjoint closed retained parameter intervals, then their angular images \(I_w\), indexed by binary prefix \(w\). Choose a reference radius \(\rho_w=1+\delta\sum_{j\le J}(-1)^j e_j w_j\), namely the radius at its actual all-zero continuation endpoint. On \(A_\theta\cap I_w\), \(|\rho(t(\theta))-\rho_w|\le2\delta e_{J+1}\). Define the *piecewise reference physical points*
\[
 Y_J(\theta,v)=(\rho_w\cos\theta,\rho_w\sin\theta,v)
 \quad ((\theta,v)\in I_w\times[0,1]).
\]
They are genuine points on ordinary coaxial circular cylinders; outside retained intervals the map is irrelevant to the law. Endpoints cause no measure problem; retained intervals are separated by gaps and have fixed deterministic boundaries. No original labels are replaced in the net.

For an actual ball center \(c\), radius \(r\), normalize as before \(a=(1+|c|^2)^{-1/2}>0,\ b=ac,\ d=a(|c|^2-r^2)\), and use the power functions
\[
 F_X=a|X|^2-2b\cdot X+d,\qquad
 F_Y=a|Y_J|^2-2b\cdot Y_J+d .
\]
Since \(a,|b|\le1\), the parameter-independent bound
\[
 |F_X-F_Y|\le \varepsilon_J
 \tag{4}
\]
holds on \(A_\theta\times[0,1]\) for sufficiently large fixed \(C_*\), just from the radius difference and uniform radius/height bounds. There is no division by small \(a\) here. The **shrunken actual-contained model trace**
\[
 B'_J=\{(\theta,v)\in(\bigcup_w I_w)\times[0,1]: F_Y<-\varepsilon_J\}
\]
is on each reference cylinder an actual smaller open ball (radius squared \(r^2-\varepsilon_J/a\); empty for a nonpositive value), and all its original support points are in the actual requested ball (open or closed), by (4). The true trace \(B\) missed by this model is contained, on the original support, in \(\{|F_Y|\le\varepsilon_J\}\). This includes labels on actual ball boundaries.

## 3. Uniform boundary-layer estimate for the reference cylinders

For any fixed reference radius \(\rho_w\in[\rho_-,\rho_+]\) the true normalized model power is
\[
 F_Y(\theta,v)=a(\rho_w^2+v^2)
   -2\rho_w(b_1\cos\theta+b_2\sin\theta)-2b_3 v+d,
 \qquad a^2+|b|^2=1.
\]
Uniformly in all these parameters, including arbitrarily large radii and centers, and \(d\in\mathbb R\), the planar area of its band \(\{|F_Y|\le\varepsilon\}\) in the whole fixed \([0,\pi/2]\times[0,1]\) is \(O(\sqrt\varepsilon)\) for \(0<\varepsilon\le1\).

To prove this without any distributional assumption on the offsets, the elementary univariate derivative bound suffices: on an interval where \(|f'|\ge c>0\), the length of \(|f|\le\varepsilon\) is \(O(\varepsilon/c)\) by monotonicity. On an interval where \(|f''|\ge c>0\), its derivative is monotone; the portion with \(|f'|\le\sqrt\varepsilon\) has length \(O(\sqrt\varepsilon/c)\), and on each of the at most two other intervals the first-derivative bound gives \(O(\sqrt\varepsilon)\). These statements also apply when a portion is empty.

If \(a\ge1/10\), \(\partial_{vv}F_Y=2a\ge1/5\), so Fubini in \(\theta\) proves the area estimate. If \(a<1/10\) and \(|b_3|\ge3/10\), then \(|\partial_vF_Y|\ge2/5\) on the vertical domain, giving the stronger linear-in-\(\varepsilon\) bound. Otherwise \(b_1^2+b_2^2>9/10\). The angular first and second derivatives are complementary sine/cosine functions, with squared sum \(4\rho_w^2(b_1^2+b_2^2)\) uniformly bounded below. Cut the fixed angular interval into a bounded number of pieces where one of these derivatives has uniformly bounded nonzero magnitude and fixed sign (use the finitely many trig level crossings on a bounded interval). The univariate estimates and Fubini in \(v\) give the same \(O(\sqrt\varepsilon)\). Union over the \(L_J\) reference intervals and the original upper parameter-density bound yields
\[
 \mu(B\setminus B'_J)\le C L_J\sqrt{\varepsilon_J}
       =O(\sqrt{\ln(2+R)}\,R^{-4})=o(1/R). \tag{5}
\]
In particular this is a uniform *absolute mass* error over all original true ball queries and genuinely includes the physical effect of radial perturbation.

## 4. A large relative-density core on all reference pieces

By the fat Cantor interval-length formula, in each retained depth-\(J\) interval the relative length of the later removed gaps is \(O(4^{-J})\). Indeed the total gap length within one such interval is \(\sum_{h>J}2^{h-J-1}2^{-3h}=O(2^{-3J})\), while its length is \(\Theta(2^{-J})\). The angular-coordinate transform, with derivative bounded above and below, preserves these estimates up to fixed constants. Let \(H_w=I_w\setminus A_\theta\) be this hole subset. Fix a small positive constant \(\eta\) below. The one-dimensional uncentered Hardy–Littlewood maximal function of \(1_{H_w}\), extended by zero to the real line, has
\[
 |\{u:M1_{H_w}(u)>\eta\}|\le C |H_w|/\eta
\]
by its usual weak \((1,1)\) inequality. Let \(G_J\) be the labels supported in \(A_\theta\times[0,1]\) whose angular coordinate \(u\in I_w\) has \(M1_{H_w}(u)\le\eta\). The total discarded probability is at most
\[
 \mu(G_J^c)\le C_\eta 4^{-J}\longrightarrow0. \tag{6}
\]
For any axis rectangle \(Q=K\times V\) contained in \(I_w\times[0,1]\) and containing such a point, its hole-area fraction is at most \(\eta\), because \(K\) is an interval through the good angular coordinate. This holds at **all** aspect ratios and diameters in that cylinder piece; no rate of arbitrary strong differentiation is being assumed.

We apply the previous actual internal-rectangle construction for circular cylinders (the \(\rho\) constant case of c1_analytic_revolution_fixed_law_sublog) to \(B'_J\) on each full parameter rectangle \(I_w\times[0,1]\). Its uniform relative area estimate and finite-piece constants are independent of the prefix interval, its small angular length, the radius \(\rho_w\in[\rho_-,\rho_+]\), and the actual model query. Indeed in that proof the profile numerator is in the fixed polynomial space spanned by \(1,v,v^2\) when the radius is constant, and the ordinary relative polynomial Markov bound is uniform under subintervals. The angular clippings use the uniform sine-concavity estimate; the variation/root-component counts are bounded uniformly by the same constant-degree profile. Thus for each reference piece, the trace is a disjoint-interior union of at most a fixed number of positive-area pieces \(T\) with bounding axis rectangle \(Q_T\subset I_w\times[0,1]\) and \(|T|\ge c|Q_T|\), \(c>0\) absolute up to the fixed radius bounds. For each desired fixed \(\zeta>0\), actual model-contained inner rectangles cover each \(T\) except a set covered by a fixed number of outer error rectangles of total area at most \(\zeta |T|\) (use the endpoint-variation outer error argument of c1_local_rectangle_occupancy_transfer, not merely area error). Isolated boundary rows/rays of the circular profile are coverable by boundedly many degenerate rectangles. All inner rectangles are interpreted on the **original** parameter labels, and are actual-contained there by the shrinking construction.

Fix \(\eta<c/2\) in the good core. If a model piece \(T\) contains any label point of \(G_J\), the bounding rectangle has hole fraction \(\le\eta\), so its actual true-law mass satisfies
\[
 \mu(T)\ge m(|T|-\eta|Q_T|)\ge(m/2)|T|.
\]
Across all prefixes and pieces the overlap of interiors is at most one. Thus for pieces containing good points,
\[
 \sum |T|\le (2/m)\mu(B'_J)\le (2/m)\mu(B). \tag{7}
\]
The total number of true inner rectangles and outer-error rectangles (including degenerate boundary covers) is at most \(C_\zeta L_J\). These constants can depend on the accuracy and original uniform density/radius bounds, but not on \(J\) or the sample.

## 5. Deterministic measure net

For a fixed \(R\), first add a generic restricted-measure ball net for bad mass \(G_J^c\) at absolute threshold \(1/(2R)\), cost \(O(\mu(G_J^c)R\ln(2+R))=o(R\ln R)\) by (6). Every true heavy ball missed by it has good mass at least half its total. For sufficiently large \(R\), (5) implies that the shrunken model retains all but at most \(\mu(B)/8\) mass (since \(\mu(B)\ge1/R\)); in particular at least \(3\mu(B)/8\) good mass remains in \(B'_J\). The good mass in all outer error rectangles is at most \(M\zeta\sum |T|\le (2M\zeta/m)\mu(B)\) by (7), counting only pieces containing good labels. Choose a small fixed \(\zeta\) so at least \(\mu(B)/4\) original good mass lies among the actual-contained inner rectangles. One contains mass at least \(1/(4C_\zeta L_J R)\). The arbitrary-probability measure version of the planar axis-parallel rectangle strong-net theorem gives actual-support net size
\[
 O(R L_J[1+\ln\ln(4+RL_J)]) = o(R\ln R)
\]
by (3). As before that measure-net version follows by a finite iid VC-uniform approximation at the fixed threshold, then the genuine finite-stock rectangle theorem. This proves the deterministic measure claim.

## 6. Uniform iid prefix net despite adaptive balls and depth

Fix \(\kappa>0\). Consider \(k\ge\kappa\ln N,\ R=N/k\), with \(R\) sufficiently large. All smaller \(k\) will be handled at the end by the trivial net; bounded \(R\) is also harmless.

**Approximation mismatch counts.** For each fixed \(J\), the family of actual/model ball differences \(\{B_X\setminus C_{Y_J}: B,C\ \text{ordinary balls or empty}\}\) has shatter function \(O(m^8)\) with absolute uniform constant in \(J\): on each sample of \(m\) labels the two actual position maps are fixed and each ball family has polynomial degree at most 4, so the number of trace differences is bounded by the product. This contains all the matching shrunken-model differences of Section 2, even if the shrink amount varies. Pooled split events for this family are Borel: compute the actual coordinate list and the piecewise-reference coordinate list as Borel functions of the finite sample, then existential ball parameters are standard semialgebraic events in these coordinates. No definability of the smooth original surface or \(A\) is assumed here.

Apply the many-ghost rare-event estimate (10) from c1_analytic_revolution_fixed_law_sublog with exponent \(p=8\), count threshold \(\kappa\ln N/8\), and sufficiently small mass/count parameter \(\eta_\kappa\). Its tail can be \(O(N^{-4})\), uniformly in the shatter coefficient. There are only \(O(\ln\ln(4+N))\) possible levels \(J=J(N/k)\) by (3). A union over these levels and prefixes is summable. For all sufficiently large \(R\), (5) is small enough that if a true \(k\)-heavy ball's mismatch count were \(n_{B\setminus B'_J}\ge n_B/8\), its probability mass would be \(\le\eta_\kappa n_{B\setminus B'_J}/N\), contrary to that rare-event estimate. Hence eventually almost surely, for all these depths/thresholds/actual balls,
\[
 n_{B\setminus B'_J}< n_B/8. \tag{8}
\]

**Bad \(G_J\)-labels.** For any desired \(\epsilon>0\), (6) gives \(\mu(G_J^c)\le\epsilon\) when \(J\) is sufficiently large, hence for all sufficiently large \(R\). For each such \(J\), its bad-label count is binomial of mean \(\le\epsilon N\). Chernoff at \(2\epsilon N\) (or any fixed slightly larger multiple) has exponential tail; union over possible \(J\le O(\ln\ln(4+N))\) and prefixes shows that eventually almost surely the bad count is at most \(2\epsilon N\) simultaneously. Buy a generic actual ball strong net for those bad labels at absolute threshold \(\lceil k/8\rceil\), cost \(C\epsilon R\ln(2+R)\).

**Local rectangle occupancy anomalies.** Apply the independent theorem c1_local_rectangle_occupancy_transfer to the full original parameter density (it is bounded by \(M\); take its whole support as the fixed good-density-mask for this occupancy lemma). There is an exceptional-label fraction \(O((\ln N)^{-b})\) eventually almost surely, \(b>2\) fixed, with the actual count bound for every parameter rectangle \(Q\) containing any nonexceptional original label
\[
 n_Q\le C M N |Q|+C_b\ln\ln(4+N).
\]
Buy a generic actual ball net of these anomalous labels at threshold \(\lceil k/8\rceil\), costing \(o(R)\). Degenerate vertical/horizontal outer rectangles are covered too (they contain at most one original label eventually by the separation part of that theorem).

We also use only the true-ball upper mass/count estimate (9) from the many-ghost theorem, \( \mu(B)\le A_\kappa n_B/N\) uniformly for \(n_B\ge\kappa\ln N\), almost surely eventually. If a true \(k\)-heavy ball avoids both purchased bad/anomaly nets, their labels total fewer than \(k/4\le n_B/4\). By (8) fewer than \(n_B/8\) further labels are not in the model. At least \(5 n_B/8\) labels are thus in \(B'_J\), are in \(G_J\), and are nonanomalous. Sum the number of such labels missed by true inner proxy rectangles: it is at most
\[
 C M N\zeta (2/m)\mu(B)
     +C_\zeta L_J\, C_b\ln\ln(4+N).
 \tag{9}
\]
Indeed in every model piece with missed such label, (7) bounds its area; every outer rectangle covering a missed nonanomalous label satisfies the local occupancy bound. Degenerate rows may add the same additive allowance, and overlaps of outer rectangles do not hurt this upper count. Choose the fixed \(\zeta\) small enough in terms of \(A_\kappa,m,M\) so the area term is at most \(n_B/8\). The additive term is at most \(O_\kappa(\sqrt{\ln N}\ln\ln N)=o(\ln N)\le n_B/8\) eventually, by (3), because \(\zeta\) is fixed. Thus at least \(3n_B/8\) actual labels lie in the at most \(C_\zeta L_J\) truly contained rectangles. One is \(\lceil k/(C'_\zeta L_J)\rceil\)-heavy. The ordinary planar rectangle strong-net theorem buys
\[
 O_\kappa(R L_J[1+\ln\ln(4+R L_J)])=o_\kappa(R\ln(2+R))
\]
actual labels that hit them, with no use of labels on the reference cylinders other than the original parameter tests. Together with the bad/anomaly nets the total normalized limsup over large \(R,k\ge\kappa\ln N\) is at most \(C\epsilon\). Let \(\epsilon\downarrow0\) through a countable family of events. For \(k<\kappa\ln N\), use \(\tau_k\le kR\) and \(\ln(2+R)\ge(1-o(1))\ln N\), giving at most \(2\kappa\) normalized coefficient for large \(N\). Take countable \(\kappa\downarrow0\); this proves (1). All events are eventual on the same iid sequence and the finite levels within any prefix were accounted for.

## Limitations and mechanism

This result is not a consequence of the finite-type theorem: every original-mass point has infinite-order focal flatness, and the true trace may have infinitely many positive-mass components. The key here is a different additional regularity: at the required absolute query scale \(R^{-O(1)}\), the radial perturbation can be safely compared to only \(O(\sqrt{\ln R})\) fixed-depth circular pieces, whose actual-shrinking discrepancy has tiny total mass. The fat Cantor holes inside those pieces have vanishing average relative length, so the reference geometry is effective for most original labels despite arbitrary original near-contact oscillations. This explicit example shows that positive flat mass plus strong smooth nonanalytic oscillation is **not sufficient** even for the full unrestricted-ball coefficient. It does not say that *every* flat/nonanalytic geometry admits such a small reference family. The slower digit magnitudes \(2^{-j^2-20j}\) of the preceding illustrative construction need not satisfy the logarithmic reference-count bound and are not claimed to have this unrestricted result. The general arbitrary \(C^2\) or \(C^\infty\) fixed-law conjecture still stands.

The exact finite control checks the actual squared-power difference between concentric reference and perturbed circular chart points with rational parameters and normalized-power upper bound without dividing by \(a\), and tests the actual shrunken-radius trace containment. It also checks the fat-Cantor tail hole-volume ratio and integer generation count bound (logarithms via exact powers) and the dyadic proxy-count scale. The asymptotic derivative/sublevel and probability arguments are the proofs above.
