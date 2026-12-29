# C1 weighted reuse obstruction: a bounded-depth true trace bank pays a finite cross-scale budget

This note establishes a cross-scale limitation on reweighting an existing critical ball-trace table. It applies to arbitrary positive weights and to a fixed real geometric trace bank, allowing the relevant subfamily to change with threshold and weights. It does not limit arbitrary deep traces and does not resolve the free all-scales problem.

Let \(P\) be a finite coarse stock, with positive weights \(w_x\) and total weight \(W\). A weighted \(r\)-heavy row has weight at least \(r\), but the cardinality of a transversal is the number of coarse indices selected (unit selection cost). We use dyadic absolute thresholds \(r\in 2^{\mathbb Z}\) in any finite range. The intended setting is true open-ball traces on \(P\subset\mathbb R^3\); the first inequality actually holds without additional geometric assumptions.

## Weighted shallow-budget theorem

Fix an integer \(L\ge1\). At threshold \(r\), let \(s_r\) be the transversal of the weighted-heavy rows of unweighted cardinality at most \(L\); it is enough to consider all such actual rows, or any chosen subfamily. Set
\[
                           H_r(L)=\#\{x:w_x\ge r/L\}.
\]
Every such row contains a label of weight at least \(r/L\), so selecting all those labels hits it. Thus \(s_r\le H_r(L)\). Sum after multiplying by inverse total weight times depth:
\[
 \boxed{\qquad
          \sum_{r\in\mathcal D}\frac{r}{W}s_r
        \le \frac1W\sum_x\sum_{r\in\mathcal D:r\le Lw_x}r
        \le 2L.\qquad}
\]
The last inequality is simply the sum of a geometric dyadic series bounded by twice its largest possible term. Crucially, this budget is linear in the **unweighted row-cardinality cap** and independent of the range of point weights, the number of rows, the actual weights, and how many thresholds are considered. Also it does not require the same transversal at the different thresholds.

For the entire weighted-heavy family let \(u_r\) be its transversal, and let \(d_r(L)\) be the transversal of its strictly deeper rows (unweighted cardinality greater than \(L\)). By subadditivity \(u_r\le d_r(L)+s_r\). Consequently the full profile obeys
\[
 \boxed{\qquad
       \sum_{r\in\mathcal D}\frac{r}{W}(u_r-d_r(L))_+\le2L.\qquad}
\]
If desired, replace \(d_r(L)\) by the entire old unweighted \(L+1\) net cost, since the latter hits all deeper rows at once. More generally the depth cutoff may change with \(r\), and the same proof gives \(W^{-1}\sum_x\sum_{r\le L_r w_x}r\) as the budget, at most \(2\max_r L_r\). No doubling or contour assumption on the actual geometry is used in these transfers.

### Sharpness of the numerical budget

The factor two is approached already by genuine singleton traces on any distinct point set: take all weights equal to a power of two and select the singleton bank. For dyadic \(r\ge1\), \(\sum_r r s_r/W=2-|P|/W\) approaches two as these weights grow. The order \(L\) cannot be improved uniformly in \(L\) even for physical three-dimensional balls. Indeed, use the already established pointwise asymptotic \(H_3(n,k)\sim n(1-e^{-\ln(n/k)/k})\) on suitable finite stocks, with \(L\asymp\ln n\); their exact depth-\(L\) true ball rows alone need \(\Omega(n)\) marks, since larger rows can be shrunk to an exact-depth row. With unit weights, the dyadic threshold just below \(L\) therefore contributes \(\Omega(L)\) to the sum. The budget result says such a bank cannot sustain this expensive contribution at many scales, regardless of subsequent reweighting; it does not claim an individual threshold has a smaller optimum.

## Consequence for the weighted-coarse to true expanded C1 route

Use the preceding weighted parallel-microsegment bridge on a coarse GP stock with integer weights and total expanded size \(W\). In particular the actual distinct free three-dimensional stock satisfies, simultaneously at all thresholds,
\[
                \tau_r(P')\le u_{\lceil r/2\rceil}+8W/r .
\]
Let \(G\) be its dyadic thresholds in \([W^{1/3},W^{2/3}]\) with true cost \(\tau_r(P')\ge cR\ln R\), \(R=W/r\), for fixed \(c>0\). For large enough \(W\) the linear additive term is at most \((c/2)R\ln R\). Since \(r\) is dyadic, the corresponding coarse weighted threshold is exactly \(q=r/2\), and
\[
                         u_q\ge(c/2)R\ln R.
\]
Call such a scale a shallow-explanation scale at cutoff \(L\) if \(d_q(L)<(c/4)R\ln R\). At any such scale its normalized difference contributes at least
\[
       \frac qW[u_q-d_q(L)]>(c/8)\ln R\ge(c/24)\ln W.
\]
Summing by the theorem, the number of these scales is at most \(48L/(c\ln W)\). This yields two concrete limitations.

- If the coarse mechanism reuses only a designated critical trace table of depth at most \(C\ln W\) (or all deeper actual traces have a small transversal on the scales considered), then at most \(O_c(C)\) expensive dyadic central scales are justified by that shallow component, **regardless of the arbitrary weights assigned to its points**.
- If the true expanded stock has \(|G|\ge\delta\ln W\) for fixed \(\delta>0\), then taking \(L=\lfloor c\delta(\ln W)^2/96\rfloor\) shows that at least \((\delta/2)\ln W\) of these expensive scales have a coarse weighted-heavy subfamily **still of transversal at least** \((c/4)R\ln R\) after discarding every old row of cardinality \(\le L\). Therefore for a genuinely broad-window weighted construction, many expensive fine scales must receive real geometric complexity from much deeper coarse rows, of depths exceeding a fixed positive multiple of \((\ln W)^2\). Merely rescaling the weights on one logarithmic-depth hard true table cannot be sufficient.

This addresses one proposed approach to a single weighted stock. The general C1 problem is not disproved: the uncontrolled deep family can still carry the full necessary hardness, and the chosen coarse sample can change with total size. No statement is made about an arbitrary expanded geometry that is not a weighted microcloud construction.

## Independent exact control

The dependency-free replay uses the first 12 genuine sites of each dyadic integer stock (seed 9 and seed 12). It reconstructs their 794 complete physical trace banks by exact integer supporting spheres. Across eight controls (four different positive integer weight profiles for each stock), eight depth cutoffs \(1,2,3,4,6,8,10,12\), and all dyadic thresholds in the corresponding weight range, it computes the exact weighted transversals of the full, shallow-only, and deep-only true families by subset maxima over all omitted masks. There are 432 threshold/cutoff cases. It literally checks that the heavy-label mark set hits every true shallow weighted-heavy trace, the weighted subadditivity inequality and the summed budget bound, and independently sums individual weight geometric contributions to check the exchange of sums. Four additional dyadic equal-weight singleton controls verify the exact expression \(2-|P|/W\) tending to two. No symbolic-range surrogate, random threshold sample, or unweighted-only approximation is used.

The restriction is on cardinality-limited coarse mechanisms and on the shallow component of the full physical family. Any proposal that genuinely reuses deeper sphere geometry must still be investigated, rather than being ruled out by the shallow budget.
