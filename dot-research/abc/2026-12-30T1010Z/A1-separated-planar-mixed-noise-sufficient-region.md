# A1 separated planar mixed-error oracle: explicit near-sharp two-call region and three-call lower line

The pure relative case now has the exact transition in the companion \`A1-separated-planar-relative-noise-exact-threshold.md\`. This independent extension gives a large certified two-call region for the combined relative-plus-additive scalar distance errors allowed by the main hierarchy:
\[
 |s-r|\le\varepsilon r+\delta,\qquad 0\le\varepsilon<1,\quad\delta\ge0.
\]
All other hypotheses are the same: known finite nonempty planar \(h\)-separated sites covering the query region to distance \(h\), hidden query in the covered region, fixed nearest-site label priority, adversarial adaptive noisy readings, unrestricted noisy calls and computation, exact probes only at actual sites. We normalize length by \(h\) and put \(d=\delta/h\).

The main outputs are:
* The pure additive case has exact hard cap **two** for \(0<d\le31/125=0.248\) and exact hard cap **three** for \(d>\sin50^\circ-1/2=0.2660444431\ldots\). The interval between them is not resolved.
* For combined errors we give a one-dimensional polynomial-certifiable sufficient two-call region, and a strict three-call lower region
\[
 (2\sin50^\circ+1)\varepsilon+2d>2\sin50^\circ-1.
\tag{L}
\]
Equality of (L) also gives the ordinary fixed-priority three-call lower with the same limiting tied construction as in the pure relative theorem. The strict lower region uses unique winning labels.
* Selected certified two-call mixed parameter points are \((\varepsilon,d)=(0,.248),(.05,.190),(.10,.130),(.15,.070),(.20,.008)\). The full exact-replay grid is below. These are sufficient points, not a numerical claim that they are the best possible for each \(\varepsilon\).

No complexity claim on the noisy-read processing is made beyond the ability to perform the finite plane feasibility test of the companion theorem.

## 1. Distance compatibility and the possible-winner set

For any two compatible queries receiving the same report at a site, their distances \(r,r'\) must satisfy both
\[
 r'\le\rho r+b,\qquad r\le\rho r'+b,\qquad
 \rho={1+\varepsilon\over1-\varepsilon},\quad
 b={2d\over1-\varepsilon},\quad\beta=\rho^2.
\]
This follows directly by intersecting the relative-plus-additive error intervals, and holds even at zero distances.

After one noisy read at each site, use the finite feasible set of annular sign constraints intersected with the union of the unit coverage balls. Let \(S\) be all sites that are co-minimizers at at least one such point. This is exactly the possible-winner construction of the pure relative theorem, with the corrected mixed-error annuli. It contains every possible true winner. Every site in \(S\) has a witness query with its nearest distance at most one. Thus for any feasible query \(q\) with true nearest distance \(R\in[0,1]\), and any site \(p\in S\),
\[
 R\le \|q-p\|\le\min\{\rho+b,\ \beta R+(\rho+1)b\}.
\tag{1}
\]
The second upper bound follows by first using the common-report bound from the actual winner of \(q\) to the witness query for \(p\), then applying the bound back to \(q\) at site \(p\). The first uses the witness-query nearest radius at most one. Neither bound assumes \(S\) has uniform noise or comparable site weights.

Choose the closest pair \(A,B\in S\) and read their two exact distances (if \(S\) has at most two members, read them as needed). As before, any ambiguity with different winning labels must include a possible query \(q\) whose winner \(C\in S\) is outside the probe pair. In midpoint coordinates
\[
 A=(-a/2,0),\quad B=(a/2,0),\quad q=(x,y),\quad C=(w,z),\quad a\ge1,\ R=\|q-C\|\le1.
\]
The bad partner is the reflected query \((x,-y)\). With
\[
 U(R)=\tfrac12\bigl[\min\{\rho+b,\beta R+(\rho+1)b\}^2-R^2\bigr],\quad
 X(R)=\max(0,U(R)-1/2),\quad
 F(R)=(\rho R+b)^2-R^2,
\]
we have
\[
 |x|\le U(R)/a,\qquad4|yz|\le F(R).
\tag{2}
\]
The first is the squared probe-distance difference. For the second, if the reflected true distance \(R'\) to \(C\) is larger, use \(R'\le\rho R+b\); if smaller, use \(R\le\rho R'+b\) and the monotonicity of \(F(R')\le F(R)\).

## 2. A new explicit scalar sufficient region

**Theorem.** The two-probe closest-possible-winner strategy succeeds for every actual instance at these parameters if for every \(R\in[0,1]\),
\[
 \boxed{ U(R)\le1,\qquad F(R)<\max(1,3R^2),\qquad
 4X(R)\max(0,\rho R+b-1/2)+F(R)<2.}
\tag{U}
\]
These elementary scalar tests do not involve the site count or geometry of the particular query. They are sufficient, and not claimed necessary.

Proof: The first inequality ensures \(|x|\le a\). As in the pure relative threshold proof, if \(|w|\le a/2\), then the closest-pair separation forces \(|z|\ge\sqrt3 a/2\), the nearer probe gives \(R^2\le y^2+a^2/4\), and the true winner satisfies \(|z|\le |y|+R\). The latter two yield \(2|yz|\ge z^2-a^2/4\), hence \(4|yz|\ge a^2\ge1\). Independently, if \(R>0\), the same geometry gives \(4|yz|\ge3R^2\): when \(a\le\sqrt3R\) use \(|y|\ge\sqrt{R^2-a^2/4}\) and \(a\ge1\ge R\), and when \(a\ge\sqrt3R\) use \(|z|\ge3R/2,\ |y|\ge R/2\). The case \(R=0\) needs only the first bound. Hence \(4|yz|\ge\max(1,3R^2)\), contrary to (2) and (U).

Otherwise orient horizontally toward \(C\) so that \(w>a/2\), and put \(L=w-a/2>0\) and \(X_q=x-a/2\). Comparing the true nearest distance to the probe \(B\) yields
\[
 R^2=(L-X_q)^2+(z-y)^2\le X_q^2+y^2,\qquad
 2yz\ge L^2+z^2-2LX_q\ge a^2-2LX_q.
\]
Since \(A\in S\), it has a possible-winning witness \(q_A\) with horizontal coordinate at most zero (it is at least as close to \(A\) as to \(B\)). Its distance to \(C\) is at most \(\rho R+b\) by the shared report, and is at least \(w>0\) from the horizontal difference. Thus \(L\le\rho R+b-a/2\le\rho R+b-1/2\). From (2) and \(a\ge1\), \(\max(X_q,0)\le X(R)\). It follows that
\[
 4|yz|\ge 2-4X(R)\max(0,\rho R+b-1/2).
\]
Again (2) and the last inequality in (U) contradict this. No assumption about the actual winner's radius being positive was used in this outer argument.

### Exact scalar simplification

If \(0\le b\le1\), the two branches of \(U\) meet at \(R_0=(1-b)/\rho\in[0,1]\) and its maximum is
\[
 U_{\max}=\frac{(\rho+b)^2-((1-b)/\rho)^2}{2}.
\]
The low branch increases in \(R\); the upper branch decreases. Hence \(U_{\max}\le1\) is the first scalar condition.

For the interior condition, \(F(R)\) is nondecreasing, so one may simply check \(F(1/\sqrt3)<1\) and positivity of \(3R^2-F(R)\) for \(R\ge1/\sqrt3\), or use direct polynomial inequalities. For the outer condition write
\[
 g(R)=4X(R)\max(0,\rho R+b-1/2)+F(R).
\]
It is nondecreasing on the low branch \(R\le R_0\). For \(R\ge R_0\), put \(K=(\rho+b)^2-1\). Then the positive-part factor \(\max(0,\rho R+b-1/2)\) is simply \(\rho R+b-1/2>0\), and
\[
 g(R)=\max\{F(R),G(R)\},\quad
 G(R)=2(K-R^2)(\rho R+b-1/2)+F(R).
\tag{3}
\]
The two functions are polynomials of degrees at most two and three. Their uniform upper bound on a compact interval can be decided with exact polynomial methods or certified by rational Bernstein subdivision. Thus (U) is genuinely checkable without any hidden floating optimizer.

## 3. Pure additive upper bound \(d\le31/125\)

Verify only the endpoint \(d_0=31/125,\ \rho=\beta=1,\ b=62/125\), using monotonicity of all \(U,F,X,g\) in \(d\) for fixed \(R\). Then
\[
 U_{\max}=2b=124/125<1,\qquad R_0=1-b=63/125 .
\]
Also \(F(R)=2bR+b^2\). At \(R\le1/\sqrt3<3/5\), this is at most \(F(3/5)<1\). For \(R\ge1/\sqrt3\), \(3R^2-F(R)\) is increasing (derivative \(6R-2b>0\)), and is positive at \(R=1/\sqrt3\) by the preceding bound. This proves the middle scalar condition.

On the upper branch \(R\ge R_0\) we have \(K=2b+b^2>1\), so \(G(R)\ge F(R)\) there. The cubic
\[
 G(R)=2(K-R^2)(R+b-1/2)+2bR+b^2
\]
is strictly concave:
\[
 G''(R)=-12R+4(1/2-b)\le -m,\qquad m=754/125>0.
\]
At the rational point \(R_*=19/25\in[R_0,1]\), the elementary second-order concavity estimate gives for all \(R\) in that interval
\[
 G(R)\le G(R_*)+\frac{G'(R_*)^2}{2m}
       =\frac{1471553703}{736328125}<2.
\]
(The inequality follows by bounding the tangent quadratic globally.) The low branch is nondecreasing and agrees at \(R_0\). Thus the final scalar condition holds at \(d_0\), and the two-call upper follows.

## 4. Mixed-noise lower line from the same six actual query points

Take the two-dimensional adaptive 160-degree relative-noise lower construction from the previous theorem, including both chord-reflected queries. Its geometry is independent of the specified error model. At its zero-perturbation limit, the distance ranges over the queries at each outer site are \([1,\rho_0]\) and at the central site \([\kappa,1]\), where \(\rho_0=2\sin50^\circ,\ \kappa=2\sin20^\circ\), and \(\kappa\rho_0>1\).

The allowed mixed report interval at distance \(r\) is \([(1-\varepsilon)r-d,(1+\varepsilon)r+d]\). Common-report existence at the outer sites is strict precisely when
\[
 (1-\varepsilon)\rho_0-(1+\varepsilon)<2d,
\]
which is (L). This also implies the corresponding central inequality \((1-\varepsilon)-(1+\varepsilon)\kappa<2d\). To see this, put \(a_0=(\rho_0-1)/(\rho_0+1)\), \(a_c=(1-\kappa)/(1+\kappa)\). Since \(\kappa\rho_0>1\), \(a_c<a_0\). For \(\varepsilon\ge a_0\) the central left side is already negative. For \(\varepsilon\le a_0\), the difference between the outer and central left sides is affine decreasing in \(\varepsilon\) and is still positive at \(a_0\). Thus the outer strict constraint dominates. Choose a sufficiently small positive angular perturbation of the two inner queries: all six geometric winning labels are unique, every exact-pair identity and common-first adaptive branch remains valid, and all mixed report-range inequalities remain strict. The common noisy transcript plus the same six-branch proof gives a hard cap at least three, even with zero-error randomization. The usual affine-basis argument gives the upper cap three in the plane.

At equality of (L), the outer report intervals meet at their endpoints; the central interval remains nonempty. The exact limiting cyclotomic bank, with central site least preferred by the fixed label order, retains all different winning labels and the same adaptive branch table. Thus equality yields the ordinary fixed-priority worst-case lower as well, not a strict-unique lower.

Finally, for any nonzero \(\varepsilon\) or \(d\), at least two exact calls may be needed even under separation. The main chapter's small angular perturbations of an equilateral triangle around every possible first-probe distance circle give different nearest labels while the first probe's distance is exactly one. All such query points approach the circumcenter, at strictly interior positive distance from the three sites; therefore their reports can be chosen in common even for arbitrarily small pure additive error \(d>0\). The same argument works for any nonzero combined error. The perturbations are inside the triangle, whose entire convex hull is covered to radius one. This gives the matching two-call lower wherever (U) proves a two-call upper.

## 5. Independent exact arithmetic and certified illustrative mixed frontier

The standalone replay certifies the preceding pure additive upper concavity estimate exactly, and additionally tests a rational grid \(\varepsilon=0,.01,\ldots,.20\), normalized additive step \(0.002\), using the sufficient conditions above. It checks the interior condition conservatively with explicit rational brackets \(0.577<1/\sqrt3<0.579\), and uses exact forward Bernstein coefficients on dyadic intervals for the cubic (3). Across 1,402 mixed grid tests, 1,381 parameter points have certified sufficient upper conditions, using 1,448 Bernstein subintervals. These grid results are only sufficient, not necessary.

For the selected rows the upper points \(d\) are:
\[
\begin{array}{c|rrrrrrrrrrr}
 \varepsilon&0&.02&.04&.06&.08&.10&.12&.14&.16&.18&.20\\\hline
 d&.248&.224&.202&.178&.154&.130&.106&.082&.058&.034&.008
\end{array}
\]
The data additionally records all odd-percent rows. Each accepted point implies the same cap for smaller errors componentwise since their admissible transcripts are narrower.

Separately, a fixed fully rational perturbed 160-degree six-query geometry verifies 244 strict supercritical combinations of additive and relative error and 732 literal sitewise interval-intersection inequalities. For each, the exact inequality
\[
 (1-\varepsilon)\sqrt{M}\le(1+\varepsilon)\sqrt{m}+2d
\]
on maximum/minimum squared distance \(M,m\) is checked by a sign test and, when needed, squaring the nonnegative sides; all decisions are rational BigInt. The same geometric adaptive branch and unique-winner properties are independently checked in the companion relative proof. These finite controls support the analytic sufficient and lower regions, without claiming the full mixed transition is solved.
