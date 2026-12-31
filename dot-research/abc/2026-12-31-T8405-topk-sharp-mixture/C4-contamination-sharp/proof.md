# Sharp logarithmic sparse contamination phase law

**Theorem.** In the iid circle/disk mixture with disk mass \(n^{-\gamma}\), fixed \(0<\gamma<1\), let \(E(P_n)\) be the minimum real SPD ellipse shape palette strictly selecting every pair. Then in expectation and with probability tending to one (fixed upper/lower constants),
\[
 E(P_n)=
 \begin{cases}
 \Theta(n^{(4-\gamma)/3}(\log n)^{1/3}),&0<\gamma\le2/5,\\
 \Theta(n^{6/5}),&2/5<\gamma<1.
 \end{cases}                                    \tag{1}
\]
This supplements the independently frozen hybrid lower (c4_sparse_contamination_counterexample_final) and matching exponent upper (c4_sparse_contamination_upper_final), upgrading their corrected exponent law to sharp logarithmic order. Those proofs supply the physical geometry and residual classification; no earlier false threshold is used. The original conjecture \(1/5\) was refuted by the hybrid-guard motif. At the correct critical dilution \(\gamma=2/5\), the hybrid log premium already dominates the pure-boundary term.

As before, condition on component sizes \(n_B=\Theta(n)\), \(n_I=\Theta(n^{1-\gamma})\) (with exponentially high probability in \(n^{1-\gamma}\)). The exceptional count event has negligible expected effect by the trivial \(n^2\) shape upper. All shape choices remain physically real and adaptive.

## 1. Sharp hybrid lower for 0<gamma<=2/5 (in fact for any fixed 0<gamma<1)

Take the boundary/inner guard geometry and four role groups from the hybrid lower packet. Write \(c=(4-\gamma)/3>1\) and use
\(h=(n^{4-\gamma}\log n)^{-1/3}\), \(B=\Theta(h^{-1})\).
Choose fixed \(\eta=(c-1)/100>0\) and \(K=\Theta(\log n)\) levels
\[
 g_j=n^{-1-\eta}2^{-j},\quad r_j=h^2/g_j,\quad
 0\le j\le\lfloor\eta\log_2n\rfloor .
\]
Thus \(g_j\) ranges between constant multiples of \(n^{-1-2\eta}\) and \(n^{-1-\eta}\), and \(r_j\le g_j\) for large n since \(1+2\eta<c\). Also \(r_j<h\). In the level-j witness, its near-endpoint boundary guard lies in the forward arclength band \([g_j/2,g_j)\) (disjoint across j for a fixed endpoint); its opposite inner guard lies in the middle-third chord strip with normal distance in \([r_j/2,r_j]\). The physical hybrid lemma yields necessary angle deviation \(O(\sqrt{g_j r_j})=O(h)\).

In one angular bin each designated witness probability is \(\Theta(hg_jr_j)=\Theta(h^3)\). With three boundary groups of size \(\Theta(n)\) and one disk group of size \(\Theta(n^{1-\gamma})\),
\[
 \mathbb E Z_I=\Theta(K n^{4-\gamma} h^3)=\Theta(1).
\]
For clarity the full overlap check of the polynomial lower remains valid with the following refinements:

Let E be number of common endpoint labels, S in \(\{0,1\}\) the common boundary guard flag, and R in \(\{0,1\}\) the common disk guard flag. The label count bound is \(C n^{8-2\gamma-E-S-(1-\gamma)R}\). The corresponding baseline widths from that proof were \(g_0=n^{-1}\), \(r_0=h^2/g_0\); here all \(g_j\le g_0\) and all \(r_j\le C n^{2\eta}r_0\). Also all \(r_j<h\). Thus every previous strict negative exponent margin in the same-bin table remains negative even after multiplying by \(n^{2\eta(2-R)}\) from distinct disk guards and \(K^2\) from level choices: the margins were \(-1+(2-c)R<0\) for E=1, \(c-2<0\) for E=2,R=0, \(2-2c<0\) for E=0,R=1, and \(-1\) for E=0,R=0,S=1. The small fixed \(\eta\) fits all margins. Fully disjoint tuples are independent (sum their contribution by squared mean rather than that rough bound).

The formerly zero-exponent overlap E=2,R=1 needs special treatment. If S=1 all labels are identical, and distinct levels are mutually exclusive since their boundary guard bands after the same p are disjoint; contribution exactly the mean. If S=0, the two distinct boundary guards and one shared disk guard have joint conditional probability at most
\(C g_jg_{j'}\min(r_j,r_{j'})=C h^2\min(g_j,g_{j'})\le C h^2n^{-1-\eta}\).
The endpoint event is one angular bin of cost \(O(h)\); label count \(O(n^{5-\gamma})\). Contribution across levels is \(O(K^2 n^{4-\gamma-\eta}h^3)=o(1)\). Thus the full second moment remains \(O(1)\). Each bin is occupied with probability bounded below uniformly.

For the all-bin Efron–Stein bound on number W of occupied bins, the previous hybrid proof used only all-bin probabilities (sum over bins introduces no count factor per witness). Its excess exponents over \(2c\) were \(-E+(2-c)R\) for E≥1, \((2-c)R-1\) for E=0,S=1, and \(3-3c\) for E=S=0,R=1. They are strictly negative with margin at least \(\min(c-1,1/3)\) for the fixed gamma under consideration. The new max widths incur at most \(4\eta\) exponent loss, or at most \(4\eta\) when a shared disk guard is paid twice in the all-bin conditioning; common boundary guard probabilities only improve. Multiplying by \(K^2\) remains negligible. Thus \(\operatorname{Var}W=o(B^2)\), \(\mathbb EW=\Omega(B)\), and \(W=\Omega(B)\) with high probability. Each occupied-bin request forces its shape angle within \(O(h)\) of that bin chord, so one shape covers only a fixed number of occupied bins. This proves lower \(\Omega(B)=\Omega(n^c\log^{1/3}n)\) with high probability and in mean. The pure-boundary lower \(n^{6/5}\) takes over when gamma exceeds 2/5.

## 2. Upper classification retained from the corrected exponent proof

Use its two physical sufficient mechanisms on the same fixed-spectrum angular grid of size \(O(h^{-1})\) (grid spacing a small fixed multiple of h):
* all pairs with opposite-side clearance product \(\ge s=K_0 h^2\);
* boundary pairs with length \(\ge h\), some larger immediate boundary gap \(\ge h\), and no disk outsider within \(C_1h\) of the chord.
An individual needle shape suffices for each residual pair. Recall the exact chord-half-length strip estimates for \(\tau\in(0,1]\):
\[
 B(\tau,x)\le C\min(\sqrt x,x/\tau),\qquad
 I(\tau,y)\le C y(\tau+\sqrt y).
\]
For BB endpoints, \(\tau\) has density bounded near zero and integrable near one. For BI or II endpoints, averaged \(\tau^{-2}\) is finite; for BI in particular the direction density of the interior endpoint conditional on the boundary endpoint is proportional to \(\tau^2\). The other estimates in that proof bound short BB chords, both endpoints' narrow cyclic boundary gaps, extreme single-guard events, and BB pairs with two boundary guards plus one extra close disk guard.

For \(\gamma>2/5\), take \(h=n^{-6/5}\). There the expected number of each residual class except the double-narrow-gap pairs is \(o(n^{6/5})\) by the already proved bounds: mixed product term \(O(n^{4-\gamma}h^2\log^2 n)\), three-guard term \(O(n^{5-\gamma}h^3\log^2n)\), short chord \(O(n^2h)\), and smaller extreme/other terms. Double-narrow-gap point count \(W_h\) has mean \(O(n^3h^2)=O(n^{3/5})\) and variance \(O(n)\) by Efron–Stein replacement as previously shown. Hence \(W_h=O(n^{3/5})\) with high probability by Chebyshev and its expected square is \(O(n^{6/5})\). The pair contribution is at most that square. Together with the grid and the pure-boundary lower this proves both sharp bounds for \(\gamma>2/5\).

For \(0<\gamma\le2/5\) use the sharp hybrid scale \(h=(n^{4-\gamma}\log n)^{-1/3}\), \(B=\Theta(h^{-1})\), \(s=K_0h^2\). Every residual class of the previous bound is \(o(B)\) in expectation except potentially these two mixed product configurations:

* Type A: two boundary endpoints, one boundary and one disk opposite-side guard.
* Type B: one boundary and one disk endpoint, two boundary opposite-side guards.

Indeed short chords contribute \(O(n^2h)\), double-narrow pairs \(O(n^6h^4+n)=o(B)\) also at \(\gamma=2/5\) by the log factor, extreme single guards and other endpoint/guard component configurations have fewer interior-role counts by an \(n^\gamma\) factor where necessary, and the extra-disk three-guard term \(O(n^{5-\gamma}h^3\log^2n)=O(n\log n)=o(B)\). The only extreme cases of side clearance \(\le s/D\) are already covered by those smaller terms in the previous proof. Markov makes all these discarded classes \(o(B)\) in probability.

It remains to prove both mean O(B) and fixed-constant high-probability O(B) for Types A,B over dyadic widths \(x,y\) with \(xy=2s\) and \(O(\log n)\) levels. We do so without assuming the mixed-incidence counts independent across requests.

## 3. Type A: two boundary endpoints, mixed opposite guards

Here label x as the boundary guard width and y the disk guard width (allow both choices of opposite signs, a constant factor). For a BB pair the average of their conditional strip product satisfies
\[
 \mathbb E_{\rm BB}[B(\tau,x)I(\tau,y)]
 \le Cxy(1+\sqrt y(1+|\log x|)).
\]
Indeed use \(I\le C y(\tau+\sqrt y)\), integrate \(\tau\min(\sqrt x,x/\tau)\) giving \(O(x)\) and the unweighted factor giving \(O(x(1+|\log x|))\); the integrable endpoint-density singularity near one costs constants. Summed over dyadic y, \(\sum \sqrt y=O(1)\) since the maximum width is bounded, while there are \(O(\log n)\) levels and \(x\gtrsim s\). Thus expected total Type A labeled witnesses are \(O(n_B^3n_I\,s\log n)=O(B)\).

For variance, discard two small-expectation parts, as follows. Fix \(\delta=\frac56(1-\gamma)\) and \(y_0=n^{-\delta}\). For levels \(y>y_0\), simply count requests having a boundary guard within \(x=2s/y\), regardless of any disk guard. The expected count over these dyadic levels is \(O(n^3 s\log n/y_0)=o(B)\), by the averaged boundary strip estimate (previous exponent upper, eq. (3)) and geometric sum of \(1/y\). The ratio to B is \(O(n^{-(1-\gamma)}/y_0)=o(1)\).

Next fix \(\varepsilon>0\) very small (depending on gamma), and let \(T=n^{-\varepsilon}\). In the remaining levels \(y\le y_0\), discard BB chords with \(\tau<T\). Their average conditional strip product is at most \(Cxy[T+\sqrt y(1+|\log x|)]\): the weighted \(\tau\) integral on \((0,T)\) is bounded by \(xT\), and the unweighted bound as above. The bracket is \(o(1)\) uniformly because \(y\le y_0\). Thus this part contributes expected \(o(n_B^3n_I s\log n)=o(B)\).

The remaining main Type A witnesses have \(y\le y_0,\tau\ge T\), so conditional boundary guard strip probability is \(\le C n^\varepsilon x\). Let their all-label total count be \(Z_A\), expectation O(B).

A geometric estimate useful for shared guards: for BB endpoints and any fixed guard \(z\) in the closed disk, chord line within width x of z has probability at most \(C x(1+|\log x|)\), uniformly. Conditional on p on circle, angle of q-p is uniform up to constants (its derivative in the q-angle is 1/2), so condition is bounded by \(C\min(1,x/|z-p|)\). Arclength of points p within R of any such z is \(O(R)\) for small R; dyadic integration yields the estimate. If two BB chords share one endpoint p and a common **disk** guard z, the probability of meeting respective widths y,y' is \(O(yy'(1+\log(D/\min(y,y'))_+))\): conditional on p,z multiply the two direction bounds and integrate z in the disk using the area radial measure, exactly the codimension-two integral in the area proof. These estimates have no assumption on actual chord length.

To control variance, randomly divide the boundary observations into three equal role groups for left endpoint, right endpoint and boundary guard; use independent disk observations as fourth role. Conditional on all actual positions, the role-restricted count has expectation a constant positive factor times the all-label count \(Z_A\) (each ordered distinct boundary triple has that probability to land in its specified roles). Hence conditional variance bounds \(\operatorname{Var}Z_A\) by a fixed multiple of the variance for fixed independent role groups. In that variance disjoint tuples are independent, so only overlapping same-role labels matter.

For two tuples write E=0,1,2 common endpoints, S=0,1 common boundary guard, R=0,1 common disk guard. There are at most \(C n^{8-2\gamma-E-S-(1-\gamma)R}\) ordered pairs of labels of that type. Both levels have width products \(xy=x'y'=2s\). The following bounds supply the joint probabilities, omitting only constant factors and explicit powers of \(\log n\):
* S=R=0, E≥1: conditional four distinct guard strips cost \(O(n^{2\varepsilon}s^2)\).
* S=1,R=0,E=0: condition shared boundary guard z; independent BB chords have respective proximity costs \(O(x\log),O(x'\log)\) by the estimate above. The other disk guards cost \(O(yy')\). Total \(O(s^2\log^2)\).
* S=1,R=0,E≥1: conditional endpoints, shared boundary guard costs \(O(n^\varepsilon\min(x,x'))\), other disk guards \(O(yy')\). Total \(O(n^\varepsilon s^2/\max(x,x'))\le O(n^\varepsilon s y_0)\) since both inner widths at most \(y_0\).
* S=0,R=1,E=0: condition shared disk guard z; two independent BB chords cost \(O(y\log),O(y'\log)\). Other boundary guards conditionally cost \(O(n^{2\varepsilon}xx')\); total \(O(n^{2\varepsilon}s^2\log^2)\).
* S=0,R=1,E=1: use shared p,z area integration for the chords, then separate boundary guards. Total \(O(n^{2\varepsilon}s^2\log)\).
* S=0,R=1,E=2: conditional common chord, one shared disk guard costs \(O(\min(y,y'))\), other boundary guards \(O(n^{2\varepsilon}xx')\). Total \(O(n^{2\varepsilon}s)\) since each y is bounded below by constant times s.
* S=R=1,E≥1: conditional common guard costs \(O(n^\varepsilon\min(x,x')\min(y,y'))=O(n^\varepsilon s)\).
* S=R=1,E=0: condition first the shared boundary guard, independent chord costs \(O(xx'\log^2)\) and shared disk guard \(O(\min(y,y'))\); reverse order gives \(O(n^\varepsilon yy'\min(x,x')\log^2)\). Taking minimum gives \(O(n^\varepsilon s^{3/2}\log^2)\), because \(xx'\min(y,y')=2s\min(x,x')\) and similarly reversed.

The polynomial exponent of \(B^2\) is \(2c=2(4-\gamma)/3\). Multiplying each bound by its largest allowed label-pair count, the excess polynomial exponents over \(2c\), without arbitrarily small multiples of \(\varepsilon\), are respectively
\[
 -1,\ -1,\ (2-2\gamma)/3-\delta,\ -1+\gamma,\ -2+\gamma,\ 
 (-1+\gamma)/3,\ (-1+\gamma)/3,\ (-2+2\gamma)/3 .
\]
Every one is strictly negative since \(\delta=\frac56(1-\gamma)\) and \(0<\gamma\le2/5\). Choose \(\varepsilon\) small enough to preserve all margins, even after multiplying by the \(O(\log^2n)\) level-pair count and strip logarithms. Thus the fixed-role variance is \(o(B^2)\), the same holds for \(Z_A\), and Chebyshev with its O(B) mean gives \(Z_A=O(B)\) with high probability.

## 4. Type B: one boundary/one disk endpoint, two boundary guards

The mean is \(O(n_B^3n_I\,s\log n)=O(B)\) by averaged \(\tau^{-2}\) from the corrected exponent proof. For variance discard width-levels where either guard width exceeds \(y_0'=n^{-9/10}\): the opposite guard width is at most \(2s/y_0'\), so count just that one boundary guard and use the averaged single-strip bound for BI endpoints. Summing geometric widths gives \(O(n^{3-\gamma}s/y_0')=o(B)\) (an extra harmless logarithm is also allowed). Next discard near-tangent BI chords with \(\tau<T=n^{-\varepsilon}\). The angular density seen from the boundary endpoint is proportional to \(\tau^2\), and the inward direction subset with \(\tau<T\) has angular length \(O(T)\). Thus the averaged inverse-square factor on that subset is \(O(T)\), and conditional strip product \(O(xy/\tau^2)\) gives \(O(s T)\) expectation per label pair/level; total \(o(B)\). The remaining count \(Z_B\) has both guard widths \(\le y_0'\) and \(\tau\ge T\), hence conditional boundary probabilities cost at most \(C n^\varepsilon\) times width.

Random partition of boundary labels into its three roles (one endpoint, positive guard, negative guard) and independent disk endpoint role gives the same conditional-variance reduction to fixed role groups. For two tuples let \(E_B,E_I\in\{0,1\}\) indicate common boundary and disk endpoints respectively, \(E=E_B+E_I\), and H=0,1,2 common boundary guard labels. Number of ordered pairs of labels is at most
\(C n^{8-2\gamma-E_B-H-(1-\gamma)E_I}\).
For any fixed guard z on the circle, an independent BI chord passes within width x of it with probability \(O(x(1+|\log x|))\): condition on the boundary endpoint p; the direction density of the independent disk endpoint is bounded above uniformly (polar integration in the bounded disk). Then integrate \(\min(1,x/|z-p|)\) over the boundary arc just as before.

Use these joint bounds:
* H=0,E≥1: conditional independent guards cost \(O(n^{4\varepsilon}s^2)\).
* H=1,E=0: condition shared boundary guard z and use the two independent BI chord bounds; other boundary guards conditional cost \(O(n^{2\varepsilon} yy')\). Total \(O(n^{2\varepsilon}s^2\log^2)\).
* H=1,E=1: direct conditional endpoints guard cost \(O(n^{3\varepsilon}\min(x,x')yy')\le O(n^{3\varepsilon}s y_0')\); both widths were capped. (If shared guard is negative reverse x,y convention.)
* H=1,E=2: same bound weakened to \(O(n^{3\varepsilon}s)\).
* H=2,E≥1: conditional common guards cost \(O(n^{2\varepsilon}s)\).
* H=2,E=0: condition either common guard first and apply BI independent line-proximity probabilities \(xx'\) or \(yy'\) with logs; other common guard costs \(n^\varepsilon\) times opposite min width. As above take the minimum \(O(n^\varepsilon s^{3/2}\log^2)\).

The worst excess polynomial exponents over \(2c\) in these cases, before small \(\varepsilon\) factors, are respectively
\[
 -1+\gamma,\ -1,\ (2+\gamma)/3-9/10,\ (-1+\gamma)/3,\
 (-1+\gamma)/3,\ (-2-\gamma)/3.
\]
All strictly negative since \(\gamma\le2/5\). Choosing the same sufficiently small \(\varepsilon>0\), and multiplying possible log factors and \(O(\log^2 n)\) levels, shows the role-count variance \(o(B^2)\), hence \(\operatorname{Var}Z_B=o(B^2)\). Its mean O(B) gives the desired high-probability upper. This completes the two dominant mixed types.

## 5. Conclusion

Combining the grid, the negligible classes, and Type A,B concentration supplies \(O(B)\) shapes with high probability and in expectation for \(\gamma\le2/5\). Section 1 gives matching \(\Omega(B)\). The other regime was resolved in section 2. Thus (1) holds with sharp logarithmic order, not merely an exponent.

The mechanisms behind the threshold and its log factor are now separated: the near-boundary guard scale can vary over a whole logarithmic family while compensating the interior guard width, and the normal strip singularity of nearly tangent BB chords is overcome by both the small disk cross-section and the rare extremely wide-guard levels. Both phenomena are necessary in the mixed model.