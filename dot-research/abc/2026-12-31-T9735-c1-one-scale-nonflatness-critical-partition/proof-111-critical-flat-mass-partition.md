# Critical hard ball-net stocks have many disjoint locally collapsed mass blocks

A simple but useful amplification of 110's deterministic one-scale mass-nonflatness theorem. Instead of forcing only one local near-plane mass anomaly, it shows that expensive critical stocks need many actual labels organized into disjoint thin affine mass blocks. It is a necessary structural obstruction in the original ordinary finite three-dimensional setting, not a sufficient hardness criterion.

Fix d≥2, any chosen 0<ε<1 and any 0<q<1, with no restriction on how tiny ε is or how close q is to one. Let \(C_0,C_1\) be the corresponding fixed constants from 110. Take any finite distinct physical stock P of N points, scaled to diameter at most one, and a threshold \(k\in[1,N]\). Choose integer \(M\ge1\) with \(k\ge C_0 M\). There exist disjoint nonempty label subsets \(A_1,\ldots,A_J\subseteq P\) and a remainder \(P^*=P\setminus\bigcup A_j\), with the following properties.

* For each extracted subset j let \(P^{(j)}=P\setminus\bigcup_{i<j}A_i\) be the remaining actual stock at that stage. There is a genuine open Euclidean ball \(B_j=B(x_j,r_j)\) centered at one actual point \(x_j\in P^{(j)}\), with 0<r_j≤1, and an actual affine hyperplane L_j, such that
\[
 A_j=P^{(j)}\cap B_j\cap L_j^{(\epsilon r_j)},\qquad
 |A_j|>q\,|P^{(j)}\cap B_j|+M.
 \tag{1}
\]
Here \(L^{(\ell)}\) is the closed ℓ-neighborhood. Thus the whole extracted block lies within relative thickness ε of one affine hyperplane inside a genuine local ball and accounts for more than fraction q of that ball's *remaining* labels. From (1) and \(|A_j|\le|P^{(j)}\cap B_j|\) one obtains \(|A_j|>M/(1-q)\).
* Their total label count obeys
\[
 \sum_j|A_j|\ge \tau_k(P)-C_1N/k.
 \tag{2}
\]

Indeed repeatedly extract the entire slab subset of any violating ball for the one-scale truncated mass-nonflatness condition (2) of 110 with parameters ε,q,M on the current stock. Stop when no violation remains (or the remainder has fewer than k labels). Every extraction removes a nonempty actual subset, so this terminates after finitely many stages. Each chosen block has (1) by construction, and all extracted label sets are disjoint, though their real geometric balls may overlap. The final residual stock satisfies the hypotheses of 110 at all its support centers and all radii through its own diameter (rescaling it from the original bounded stock, if desired, only makes these tested radii a subset of those already checked). Thus if it has at least k points, it has a genuine strong k-net of size≤\(C_1|P^*|/k\le C_1N/k\). If it has fewer, use the empty residual net. The union of this residual net and **all** extracted labels hits every original k-heavy ball: either it contains a removed label or all its k labels remain and the residual net hits it. This proves (2).

## Critical consequence

Suppose a sequence of free-position/free-radius ordinary spatial stocks has \(k\asymp\ln N\) and \(\tau_k(P)\ge\gamma N\) for a fixed γ>0. For the fixed ε,q choose \(M=\lfloor k/(2C_0)\rfloor\) (positive eventually). Then the extracted disjoint blocks in (1) cover at least \(\gamma N-O_{\epsilon,q,d}(N/\ln N)\) actual labels, each with Ω_ε,q,d(k) labels and actual slab thickness at most ε times its local ball radius. In particular at least \((\gamma-o(1))N\) labels participate, not just a single anomalous cluster. This holds for every fixed arbitrarily small slab ε and fixed arbitrarily high mass fraction q<1. Via a sufficiently slow diagonal choice ε_N↓0 and q_N↑1, one may similarly arrange relative thickness tending to zero and mass fraction tending to one, with extracted total \((\gamma-o(1))N\) and number of labels per block tending to infinity (the latter may be o(k), since the theorem's constants change along the diagonal). The diagonal statement uses only finitely fixed bounds at each stage and no uniform rate.

The formulation is explicitly residual-stock based: it does **not** say the balls B_j are disjoint or that their mass fractions are measured in the original full stock including earlier removed blocks. Nor are the projected block incidences claimed safe under projection; real balls whose signs exploit tiny slab deviations are exactly the hard part. The theorem is useful as a structural inverse to full-log critical hardness: a fixed positive proportion of the stock must be extractable by successive local affine mass collapses. Purely flat stocks can of course have linear disk nets. Additional control on curvature changes and the way actual sphere traces interact with these blocks is still needed to close the unrestricted finite C1/C2/C3 originals.
