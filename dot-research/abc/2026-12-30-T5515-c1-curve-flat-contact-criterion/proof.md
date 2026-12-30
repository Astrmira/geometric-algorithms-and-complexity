# C1: a local infinite-contact obstruction for hard laws on smooth site curves

## Statement

Let \(F:I\to\mathbb R^d\) be a fixed \(C^\infty\) regular embedded arc, with compact parameter interval \(I\) lying in the interior of its smooth domain. Let \(\mu\) be a compactly supported atomless law on \(F(I)\), and write \(\bar\mu\) for its parameter law under the continuous inverse on the arc. All queries are free open Euclidean balls.

Set
\[
                   V=\operatorname{span}_{\mathbb R}
                      \{1,F_1,\ldots,F_d,\|F\|^2\}.
\]
Let \(U\subset I\) be the union of all relative open parameter subintervals on which non-identically-zero restrictions of elements of \(V\) have a uniform finite bound on their numbers of distinct zeros. The bound is allowed to depend on the subinterval. Put \(B=I\setminus U\), a closed set. Then
\[
 \limsup_{\epsilon\downarrow0}
   \frac{\epsilon T_\epsilon(\mu)}{\ln(1/\epsilon)}
 \le C_d\,\bar\mu(B),                                          \tag{1}
\]
and for iid samples \(P_n\) from the law, almost surely along every integer sequence \(k=k(n)\) with \(R=n/k\to\infty\),
\[
 \limsup \frac{\tau_k(P_n)}{R\ln R}\le C_d\,\bar\mu(B).           \tag{2}
\]
Unlike some ambient mesh arguments, (2) does not need \(k/\ln n\to\infty\). If \(R\) is bounded away from infinity, the normalized asymptotic claim is not made.

Every parameter in \(B\) has an actual nontrivial infinite-order contact with some plane or some positive-radius Euclidean sphere, in the precise sense that one corresponding nonzero power restriction has all jets vanishing at that parameter but is not identically zero on any neighborhood of it. In particular if any fixed law on an embedded smooth curve achieves a positive full-log lower constant on an unbounded subsequence of mass scales or empirical thresholds, it must put positive mass on a measurable set of actual such contact parameters.

If the curve is real analytic on a neighborhood of every parameter except on a set of zero \(\bar\mu\)-measure (for example, analytic off countably many parameters for an atomless law), then the right-hand sides of (1)–(2) are zero. Similar consequences hold for local quasianalytic classes closed under the products used in \(V\).

The result complements the explicit regular smooth cylinder graph of the separate C1 packet, whose Cantor subset supports a singular law with full log at sparse scales. That graph has angular jets flat at all its mass points but keeps nonzero spatial velocity via its axial coordinate. The present criterion does not use ambient support volume or measure doubling. It concerns actual sphere/plane restrictions on the fixed smooth curve.

Main \`05-supports.tex\`, theorem \`thm:matched-arcs\`, already proves a uniform zero-bound by coefficient compactness for globally quasianalytic planar conic restrictions, and constructs pointwise hard analytic-off-one-endpoint graphs for planar ellipses. Main \`02-motions.tex\` gives the corresponding fixed-query-motion result for balls. The new content here is the **local germ criterion for actual ball-power restrictions on site curves**, its measurable bad-mass quantitative bounds for a *fixed law*, and its use as a necessary contact condition for the empirical and ideal fixed-law questions. We use the same elementary compactness principle rather than claiming a new global quasianalytic theorem.

## 1. Uniform local zero count from absence of a genuine flat germ

For \(t_0\in I\) define two vector subspaces of \(V\):
\[
 \begin{split}
 K_{t_0}&=\{v\in V:\ v\equiv0\ \text{on some neighborhood of }t_0\},\\
 J_{t_0}&=\{v\in V:\ v^{(j)}(t_0)=0\ \text{for every }j\ge0\}.
 \end{split}
\]
It is clear that \(K_{t_0}\subseteq J_{t_0}\). \(K_{t_0}\) is a subspace because there are only finitely many functions in each linear combination and the witnessing neighborhoods can be intersected. If \(K_{t_0}=J_{t_0}\), choose a basis of \(K_{t_0}\) and a neighborhood \(I_0\) of \(t_0\) on which this entire basis vanishes identically.

Take a vector space complement \(W\) to \(K_{t_0}\) in \(V\). If \(W=0\) all restrictions are identically zero on \(I_0\) and the desired local bound is immediate. Otherwise fix any norm on this finite-dimensional space. For every norm-one \(w\in W\) some derivative \(w^{(j)}(t_0)\ne0\), since \(W\cap J_{t_0}=0\). The map from coefficients and parameter to that derivative is continuous. Hence a coefficient neighborhood of \(w\) and a parameter interval about \(t_0\) exist on whose product that derivative is nowhere zero. Compactness of the coefficient unit sphere gives finitely many such coefficient neighborhoods; intersect their corresponding parameter intervals and \(I_0\). Call the resulting relative open parameter interval \(I'\), and let \(D\) be the maximum of their finitely many derivative orders. Every normalized nonzero \(w\in W\) has some derivative order at most \(D\) nowhere zero throughout \(I'\). By Rolle's theorem it has at most \(D\) distinct zeros there. Adding a member of \(K_{t_0}\) changes no values on \(I'\).

Thus on \(I'\), every restriction is either identically zero or has at most \(D\) zeros. In particular \(t_0\in U\). Taking the contrapositive shows that every \(t_0\in B\) has \(J_{t_0}\setminus K_{t_0}\ne\varnothing\). We do not need the converse: a particular flat nonzero germ could still have only finitely many zeros, so absence of the displayed local property is a sufficient trigger for the contact, not an if-and-only-if criterion.

Any \(v\in J_{t_0}\setminus K_{t_0}\) has form
\[
                       v=a_0+a\cdot F+b\|F\|^2 .
\]
If \(b=0\), the affine normal \(a\) is nonzero (a constant flat restriction would be identically zero), yielding actual hyperplane contact. If \(b\ne0\), complete the square to write \(v=b(\|F-c\|^2-\rho^2)\) with \(c=-a/(2b)\). The flat zero value gives \(\rho^2=\|F(t_0)-c\|^2\ge0\). The case \(\rho=0\) would imply \(F(t_0)=c\) and
\[
                       v''(t_0)=2b\|F'(t_0)\|^2\ne0,
\]
contradicting infinite-order flatness and regularity of the curve. Hence \(\rho>0\) and this is a genuine Euclidean sphere contact. The restriction is not locally identically zero, by choice of the germ. This proves the contact assertion.

The set \(U\) is relative open by its definition. It is unnecessary to assert measurability of the entire set of parameters admitting some flat contact; the closed measurable set \(B\) is contained in it. Local analyticity implies \(K_{t_0}=J_{t_0}\) by the analytic identity theorem, so analytic points lie in \(U\).

## 2. Finite good subarcs and a residual-mass bound

By second countability \(U\) has a countable cover by subintervals with the local finite zero-bound property. For any \(\eta>0\), finitely many such intervals \(I_1,\ldots,I_q\) cover all but at most \(\bar\mu(B)+\eta\) mass. Assign each parameter in this good union to only one interval, in some fixed order, creating disjoint measurable good groups \(E_i\subseteq I_i\). The \(i\)-th uniform zero bound gives at most \(D_i+1\) positive-score intervals per ball along \(I_i\); restriction to \(E_i\), regarded with its inherited parameter order, does not increase this number as a family of consecutive subsets. Identically-zero power on an interval causes no strict hits there, and constant positive/negative restrictions are harmless. This argument applies directly to the strict open ball hit sets.

For the ideal support law, any ball of mass at least \(\epsilon\) either has at least \(\epsilon/2\) good mass, or at least \(\epsilon/2\) residual mass. In the first case some group \(i\) has hit mass at least \(\epsilon/(2q)\), and one of its at most \(D_i+1\) consecutive hit intervals has mass at least \(\epsilon/[2q(D_i+1)]\). An ordinary ordered quantile net on the restricted atomless parameter measure of that group supplies \(O(q(D_i+1)\bar\mu(E_i)/\epsilon+1)\) legal support points hitting all such intervals. Explicitly for each group's atomless restricted parameter measure use cumulative mass levels with spacing less than half the interval threshold, choosing a support quantile point for each level strictly between zero and total mass. The cumulative mass function is continuous. Every open interval of at least the threshold mass has one grid level strictly between the cumulative masses at its two endpoints. Any quantile of that level is strictly inside the open interval, even in the presence of gaps or when the restricted support is a closure of its measurable group. The selected parameter is in the full law's support and so its spatial image is legal. This avoids a possible endpoint-only hit. Summing over the finitely many \(i\) gives \(O_{\eta,F,\mu}(1/\epsilon)\) sites.

For residual balls use the ordinary VC net on the remaining parameter/spatial measure, whose mass \(\alpha\) is at most \(\bar\mu(B)+\eta\). If \(\alpha<\epsilon/2\) this class is empty, otherwise its cost is \(O_d((\alpha/\epsilon)\ln(2+\alpha/\epsilon))\). Add the two costs, divide by \(\epsilon^{-1}\ln(1/\epsilon)\), take the upper limit, and then let \(\eta\downarrow0\). This proves (1).

For iid empirical stocks assign their actual observed labels to the same fixed groups, and use the same good/bad threshold split at \(k/2\). On group \(i\), take an ordered stride of at most \(\max(1,\lfloor k/[2q(D_i+1)]\rfloor)\) labels, choosing from the observed group itself. Any consecutive interval of at least \(k/[2q(D_i+1)]\) labels contains one of these stride labels. Thus all good-heavy traces are hit at cost \(O_{\eta,F,\mu}(n/k+1)\); when the threshold per group is below one this cost bound simply permits selecting the whole small-depth list. For a residual stock of size \(b_n\) use the finite VC bound at threshold \(\lceil k/2\rceil\), giving \(O_d((b_n/k)\ln(2+b_n/k))\) where the residual family is nonempty. By the strong law the fraction \(b_n/n\) tends to \(\alpha\). Consequently along every \(R=n/k\to\infty\) the ratio of the combined cost to \(R\ln R\) has upper limit at most \(C_d\alpha\). Use a countable sequence \(\eta\downarrow0\) to obtain (2) on one probability-one event, with uniformity over all such threshold sequences. The number of good intervals, their zero bounds, and any chosen finite law partition are fixed for each \(\eta\); their constants do not multiply the residual term.

This proof clarifies that a fixed atomless law near one isolated flat singularity of a curve cannot have a positive full-log subsequence, even when the curve permits pointwise hard stocks concentrated near that singularity. The pointwise finite witness stock is allowed to move its entire mass toward the singularity with scale. A single atomless law cannot do that.

## 3. Independent finite order control

The replay checks actual Euclidean sphere powers on 121 rational three-dimensional moment-curve sites \((t,t^2,t^3)\), and their exact integer-scaled sphere centers and radii. The ball-power restriction is polynomial of bounded degree (at most six), so it is an analytic good-interval case. The program tests 96,800 exact signs including 100 equality cases; for every trace it checks the interval-component bound. On two fixed good parameter lists, with remaining labels treated as residual, it independently checks the deterministic ordered stride construction for 7,200 threshold cases and actual hits of all 3,268 good-heavy sphere traces among these cases. This checks strict actual geometric intervals and observed-label choices, not hypothetical partitions of abstract incidence rows. The genuine infinite-contact and fixed-law asymptotic statements are proved analytically in sections 1–2.

No upper bound on arbitrary C1 adversarial finite stocks or on every law on every smooth regular arc follows. The possible positive-mass infinite-contact set is the key remaining branch; the prior actual regular cylinder Cantor law demonstrates such a set can indeed support full-log hard subsequences.
