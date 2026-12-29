# C7: an analytic offset-jet obstruction for interior marked runs

This complements the sharp straight-ray result. Here the old bank has simple two-label switches with strict third-label gaps at the two endpoints of the old runs being tested. The offsets d_i(η) are arbitrary real analytic germs at zero, with d_i(0)=0, distinct on some sufficiently small positive interval. They need neither be linear nor have distinct first derivatives. A persistent match means the same old run is matched at arbitrarily small positive η; the endpoint identity argument below ensures that all sufficiently small possible matches are persistent ones, after shrinking the common interval.

## 1. Pure cubic profile inequality

Let (a,b), with L=b−a>0, be a strict finite old run of i with actual simple neighbors H,R. Suppose i has another strict winning run before a and another after b. These are necessary conditions for i to be an interior occurrence of its label in the old word. Set
\[
 F(s)=p_i(a+s)-p_H(a+s),\qquad G(s)=p_R(b+s)-p_i(b+s).
\]
Simple endpoint changes give F(0)=G(0)=0 and F'(0),G'(0)>0. The strict run gives F(s)>0 on (0,L) and G(s)<0 on (−L,0). In fact
\[
 \boxed{\ \frac{F''(0)}{F'(0)}>\frac{G''(0)}{G'(0)}\ }\tag{1}
\]
and, on a sufficiently small positive h interval, F(h)/F'(0)>G(h)/G'(0)>0 with their ratio strictly increasing.

We give a root-based proof with all cases. A normalized simple upward profile is p(s)/p'(0)=s times factors (1−s/r) of its additional roots when these are real. Since i strictly wins earlier, F takes a positive value at some s<0. This excludes a linear profile and excludes any cubic with no additional negative real root. The sign pattern for a simple upward root shows exactly two possibilities:
* F has its last upward root at 0, with one or two additional negative roots. This gives normalized profile s∏(1+s/u_j), all u_j>0. If it is cubic, the two negative roots must be distinct to allow positive strict sign before 0; for a quadratic there is just one. Call this type L.
* F has negative cubic leading coefficient and three distinct roots −u_F<0<v_F, with normalized profile s(1+s/u_F)(1−s/v_F). Call this type M.

Indeed a cubic whose two other roots are a nonreal conjugate pair has no other real root; it has no positive negative-half-axis sign when the simple zero is upward. A double negative root likewise has no positive strict sign to the left of zero. A quadratic with negative leading coefficient and an upward zero has its other root positive and no earlier positive sign. These exhaust all degree≤3 cases.

Similarly since i strictly wins later, G takes a negative value at some s>0. Its two possibilities are:
* Type E: its first upward root at zero, one or two positive additional roots; normalized profile s∏(1−s/v_j), all v_j>0, with two distinct roots in the cubic case.
* Type M: negative cubic leading coefficient, roots −u_G<0<v_G and normalized profile s(1+s/u_G)(1−s/v_G).

Let u_F be the distance from zero to the closest negative root of F (in either type), and v_G the distance to the closest positive root of G (in either type). If G is type M, an earlier old strict win t<a requires both t<a−u_F, because F(t−a)>0 cannot occur nearer to zero on its negative side, and t>b−u_G, because G(t−b)<0 at a negative argument is possible only between its negative root and zero. Hence
\[
 u_G>u_F+L.
\]
If F is type M, a later strict win t>b requires both t<a+v_F, because F(t−a)>0 on the positive side only before v_F, and t>b+v_G, because G(t−b)<0 cannot hold closer to zero on its positive side. Hence
\[
 v_F>v_G+L.
\]

Half the normalized second derivative p''(0)/p'(0) is the sum of reciprocal negative-root distances minus the sum of reciprocal positive-root distances. For L/E the inequality is immediate (positive versus negative). For L/M, 1/u_F>1/u_G and G also has a negative contribution −1/v_G. For M/E, −1/v_F>−1/v_G and F also has positive 1/u_F. For M/M the two displayed distance inequalities give both strict comparisons. This proves (1).

Furthermore factor comparison on h>0 before all positive additional roots proves F(h)/F'(0)>G(h)/G'(0). The logarithmic derivative of the ratio is strictly positive: each matched negative factor contributes 1/(u_F+h)−1/(u_G+h)>0, and each matched positive factor contributes 1/(v_G−h)−1/(v_F−h)>0; unmatched negative factors of F or unmatched positive factors of G also contribute positively. Match the closest root where both types have that side. The same expression shows all odd-order derivatives of log(F(h)/G(h)) are strictly positive on this short interval, because the corresponding odd derivatives of logs retain the same factor-order inequalities (after cancellation of common log h). This is a real-variable condition on the offset ratio, not merely a nonzero polynomial constraint.

In particular for arbitrary sufficiently small actual finite offsets with these same two donors, an interior mark must have
\[
 \frac{d_H-d_i}{F'(0)}>\frac{d_i-d_R}{G'(0)}.
\]
The two normalized first-order displacement predictions are strictly ordered, even though the true displacements coincide.

## 2. General first-active-jet theorem

Write d_j^[k] for the coefficient of η^k in the analytic germ, rather than kth derivative. A matching displacement h tends to zero (as in the straight-ray proof; the same subsequence argument uses the finite original strict interval and actual new left endpoint). The old pair-neighbor simplicity and strict third-label gaps ensure the two actual new donors remain H,R for all sufficiently small η. Thus
\[
 d_H-d_i=F(h),\qquad d_i-d_R=G(h).
\]
For any old run the first equation has a unique analytic inverse germ h(η), since F'(0)>0; if the second equation holds along infinitely many positive η→0 it holds identically near zero. A nonzero analytic germ has no such accumulating positive zeros, and there are finitely many old runs. After reducing the common radius, every possible mark therefore satisfies both equations identically, with h(η)>0 when marked.

Let r be the first nonzero order of either offset difference. Both must have exactly this order, because F,G have nonzero simple first derivatives and the displacement h is common. Let h=cη^r+... with c>0. Then the order-r coefficients
\[
 \alpha_H=d_H^{[r]}-d_i^{[r]}=F'(0)c>0,\quad
 \alpha_R=d_i^{[r]}-d_R^{[r]}=G'(0)c>0
\]
are positive, and all three labels agree on their lower-order offset coefficients. Now dividing the two identities by their respective α and subtracting yields
\[
 \frac{d_H-d_i}{\alpha_H}-\frac{d_i-d_R}{\alpha_R}
 =\frac1c\left(\frac{F(h)}{F'(0)}-\frac{G(h)}{G'(0)}\right)
 =\frac{c}{2}\left(\frac{F''(0)}{F'(0)}-\frac{G''(0)}{G'(0)}\right)\eta^{2r}
       +O(\eta^{2r+1}).
\]
For an interior old run (1) makes the displayed coefficient strictly positive. Hence every analytic persistent interior match satisfies:
\[
 \frac{d_H^{[k]}-d_i^{[k]}}{\alpha_H}=
 \frac{d_i^{[k]}-d_R^{[k]}}{\alpha_R}\quad(r<k<2r),
 \qquad
 \boxed{\frac{d_H^{[2r]}-d_i^{[2r]}}{\alpha_H}>
 \frac{d_i^{[2r]}-d_R^{[2r]}}{\alpha_R}}. \tag{2}
\]
Higher-order coefficients and arbitrary rates are allowed.

Consequences:
* If all first rates λ_j=d_j^[1] are distinct and the second coefficients μ_j=d_j^[2] form a concave graph as a function of λ_j, (2) is impossible for every interior match, since for λ_H>λ_i>λ_R a concave graph has the left-secant slope at least the right-secant slope, opposite to (2). More generally a label on the upper convex hull of (λ_j,μ_j) cannot own an interior mark: at its rate its second coefficient cannot lie strictly below the chord joining its two donors. Interior marks can only use labels strictly below this upper hull.
* With coincident leading jets, impose the same concavity condition separately on every group of labels with an identical vector of coefficients of orders <r, using their order-r rates and their order-2r coefficients (the condition means the secant inequalities for every ordered triple of distinct order-r rates, not requiring any particular convention for coincident rates). Then no interior marked run can occur. This condition is needed only for actual donor triples; global concavity groups are a sufficient condition.
* In a polynomial path of degree D<2r, every triple whose first-active order is r has vanishing 2r coefficient and cannot support a persistent interior mark. In particular any analytic path with first distinct rates and second coefficients affine in these rates, regardless of higher polynomial or nonpolynomial terms, has no interior marks.

In the no-interior-mark regimes every owner must use its first or last old strict occurrence. There are at most two per owner. The two extreme labels in the eventual strict offset ordering cannot own any mark: it needs a strictly larger left donor offset and strictly smaller right donor offset. Consequently the total is at most 2(N−2) for all sufficiently small positive η (N≥2; no marks for N=1). This is not the stronger N−1 token result for a proportional straight ray, and is not asserted for arbitrary nonconcave offset paths or nonregular original endpoints.

## 3. Exact examples and controls

Each root-type combination occurs in a true three-label bank. Take old (a,b)=(0,1), H=0, i=F(t), R=F(t)+G(t−1), F=t(t+2) or t(t+2)(5−t), G=t(2−t) or t(t+5)(2−t). The center owner i wins strictly at t=−3,1/2,4, with the finite strict run (0,1) between simple H and R contacts. With offsets F(η),0,−G(η) this run moves by exactly η for all sufficiently small η>0, because the endpoint equalities are built into the offsets, and strict comparisons persist. This demonstrates that (1) and (2) allow real interior marks, and that a higher jet sign condition cannot be omitted.

There is no uniform strictly positive lower bound on the curvature gap from (1) independent of the profile. In the normalized two-middle-root family take F roots −U,0,U+2 and G roots −(U+2),0,U, L=1. The earlier and later sign cells remain nonempty; their normalized quadratic coefficient gap is 2/U−2/(U+2)>0, tending to zero. This also cautions against treating (2) as a bank-independent quantitative margin.

The exact replay tests all root-type combinations on rational distance grids (including checking all real sign cells, not just the inequalities used in the proof), direct normalized ratio signs, formal coefficient compositions with first-active orders r=1,2,3,5, and all four actual three-label banks at two rational positive shifts. It retains the near-zero positive-gap family at U up to 10^6. The purpose is a proof and a falsification control; the finite grid is not needed for the analytical argument.
