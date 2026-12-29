# A4 follow-up: the outer-shell fraction drops to sqrt(3/7) when W<5/3

## Statement

In the exact same self-induced three-dimensional inverted navigation model as the companion proof \`A4-Wbelow2-outer-shell-origin-exclusion.md\`, let \(x_y\) be any feasible nonnegative fractional covering weights, \(W=\sum x_y<5/3\), and \(R=\max_{x_y>0}\|y\|\). Then
\[
 \boxed{\ 0\notin\operatorname{conv}
      \{u\in V:\|u\|\ge\sqrt{3/7}\,R\}\ .\ }
\tag{1}
\]
Here \(\sqrt{3/7}\approx0.6546536707\). This is a substantially stronger radius fraction than \(0.8029312563\ldots\) for the regime relevant to a true \(K=5\) instance with \(K/W>3\). Together with the explicit earlier 7-site obstruction at \(W=3/2\), the optimal shell fraction for \(W<5/3\) lies in \([1/\sqrt3,\sqrt{3/7}]\), without claiming that either endpoint is attained.

Several precise stronger conclusions are also proved for the case where three shell directions already contain the origin in their convex hull. At \(\alpha\ge\sqrt{3/7}\), \(W\ge2\) in this case. At \(\alpha\ge0.6117051422\ldots\), \(W\ge9/5\) in this case. The latter is not a four-site convex-hull result.

This remains a structural condition, not a proof on its own that \(K=5,W<5/3\) is impossible.

## 1. A dot-product obstruction from the candidate itself being a target

Use the exact literal relation \(y\) covers \(u\) if \(2y\cdot u>\|u\|^2\). Write \(S=\{y:x_y>0\}\), and assume \(W<2\) throughout this section. Any two true targets have a common positive-weight candidate by the mass inequality \(2-W>0\).

Take a shell target \(u\), normalized direction \(d=u/\|u\|\), shell radius fraction \(\alpha\in(0,1]\), and \(s=\alpha/2\). For every \(y\in S\) let \(Y=y/R\). Because \(y\) is also a target, there is some \(z\in S\) covering both \(u\) and \(y\), with \(Z=z/R\). Thus \(\|Y\|,\|Z\|\le1\), \(Z\cdot d>s\), and \(2Z\cdot Y>\|Y\|^2\).

The previous proof's perpendicular decomposition, repeated here, gives a numerical lower bound on \(Y\cdot d\). If \(\tau=-Y\cdot d\ge s\), write \(Y=-\tau d+Y_\perp\), \(B=\|Y_\perp\|\le\sqrt{1-\tau^2}\). Then
\[
 2Z\cdot Y-\|Y\|^2\le
 -2s\tau-\tau^2+2B\sqrt{1-s^2}-B^2
 \le 2\{-s\tau+\sqrt{(1-s^2)(1-\tau^2)}\}-1.
\tag{2}
\]
The last inequality follows since the quadratic in \(B\) increases up to \(B=\sqrt{1-s^2}\), which is at least the allowed \(\sqrt{1-\tau^2}\). Strict covering requires the last expression to be positive. For all \(0<s\le1/2\), define
\[
 T(s)={-s+\sqrt{3(1-s^2)}\over2}\ \ge s.
\]
The right expression in (2) equals zero at \(\tau=T(s)\) and decreases strictly for \(\tau>0\). This follows by squaring the equivalent equation \(\sqrt{(1-s^2)(1-\tau^2)}=1/2+s\tau\) whose positive root is \(T(s)\), or by direct substitution. If \(\tau<s\), the same eventual bound is automatic. Hence for every positive-weight candidate and every shell target,
\[
 \boxed{Y\cdot d>-T(s).}
\tag{3}
\]
In particular, if \(\alpha^2\ge3/7\), then \(T(s)\le2s\) (squaring \(\sqrt{3(1-s^2)}\le5s\) gives \(28s^2\ge3\)), so \(Y\cdot d>-2s\).

This is not an arbitrary halfspace argument: it requires \(y\) to be a genuine target and a common covering candidate of bounded inverted norm to exist.

## 2. A sharp combinatorial certificate for a possible outer-shell simplex

Suppose the origin belongs to the outer-shell convex hull. Normalize a minimal Carathéodory collection to unit directions \(d_1,\ldots,d_m\), \(2\le m\le4\), and let \(\lambda_i>0,\ \sum_i\lambda_i=1,\ \sum_i\lambda_i d_i=0\). Write \(\Lambda(A)=\sum_{i\in A}\lambda_i\) for the barycentric mass of a subset. Whenever a positive-weight candidate \(y\) covers all targets in \(A\), it has \(Y\cdot d_i>s\) for every \(i\in A\), and obeys (3) for all the other directions. Its zero barycentric dot product implies
\[
 0=\sum_i\lambda_iY\cdot d_i>s\Lambda(A)-T(s)(1-\Lambda(A)).
\]
Thus the strict upper mass bound is
\[
 \Lambda(A)<q(s):={T(s)\over s+T(s)}.
\tag{4}
\]
At \(\alpha\ge\sqrt{3/7}\), \(q(s)\le2/3\). Two shell directions are not antipodal, since every pair is covered by a positive-weight candidate. This excludes \(m=2\). In the case \(m=3\), every pair is covered, and (4) forces each complementary single \(\lambda_i>1/3\), an impossibility. This conclusion required only \(W<2\).

For \(m=4\), any covered triple has complementary \(\lambda_i>1/3\). If two different triples can be covered by positive-weight candidates, then their two distinct omitted indices form a pair with barycentric mass \(>2/3\). Every pair is covered, contradicting (4). So there is at most one triple type, and no candidate covers all four (zero barycenter).

If no triple occurs, each positive-weight candidate covers at most two shell targets. Their four demand constraints then force \(W\ge2\). If exactly one triple occurs, missing index \(i\), assign weight \(2/3\) to target \(i\) and weight \(1/3\) to each of the other three. The total weight is \(5/3\). Each positive-weight candidate has load at most one: for the one allowed triple its load is one, a pair including \(i\) has load one, all other subsets have smaller load. Multiplying the four demand inequalities by these weights and summing gives \(W\ge5/3\). This is a certificate against the particular support \(S\), and need not bound every candidate outside \(S\); the inequality is nevertheless valid for the given weight vector. Thus (1) follows when \(W<5/3\).

The strict inequalities cover the exact radical endpoint. At \(W=5/3\), if the shell includes an origin simplex, that simplex must have four elements and the unique triple type. Equality also prescribes the distribution of the fractional support on this simplex: the mass of its unique triple class is \(2/3\), the mass on each of the three pair classes containing the omitted index \(i\) is \(1/3\), and all other classes have zero mass. Indeed all positive-weight candidates must then have unit dual load and all four target constraints are tight. Writing \(x_0\) for triple mass and \(x_j\) for these three pair masses, the tight constraints are \(\sum_j x_j=1\) and \(x_0+x_j=1\) for each \(j\). This gives the stated masses. No feasibility of this equality pattern in three-dimensional geometry is asserted.

## 3. Independent triangle-shell strengthening below sqrt(3/7)

If three directions \(d_1,d_2,d_3\) contain the origin in their convex hull (with positive barycentric weights, distinct from the antipodal case), one can use the actual distances between their pair-covering classes, rather than only the subset-weight bound.

For \(i=1,2,3\), define \(C_i\subset S\) as the candidates covering both shell targets other than \(i\). No one covers all three since the directional barycenter is zero, so these are pairwise disjoint. Each class has positive weight from the common-cover condition \(W<2\). Denote the weights of the three classes by \(a_i\), and all remaining total weight by \(H=W-\sum_i a_i\). Every remaining candidate covers at most one shell target.

For distinct \(i,j\) and \(Y=y/R\in C_i/R,\ Y'=y'/R\in C_j/R\), the barycenter and strict covering conditions give
\[
 (Y-Y')\cdot d_j>s/\lambda_j,\qquad
 (Y'-Y)\cdot d_i>s/\lambda_i.
\]
Indeed \(Y\cdot d_j>s\) while \(Y'\cdot d_j<-s(1-\lambda_j)/\lambda_j\), and similarly for \(i\). Thus
\[
 \|Y-Y'\|>{s(1/\lambda_i+1/\lambda_j)\over\|d_j-d_i\|}.
\]
For the remaining index \(k\), the zero barycenter implies
\[
 \lambda_i\lambda_j\|d_j-d_i\|^2
   =(\lambda_i+\lambda_j)^2-\lambda_k^2=1-2\lambda_k.
\]
Consequently by arithmetic-geometric mean,
\[
 \boxed{\|Y-Y'\|>{\alpha\over\sqrt{1-2\lambda_k}}.}
\tag{5}
\]
The denominator is positive: the three distinct non-antipodal unit vectors' positive zero barycenter has every \(\lambda_k<1/2\) by the strict triangle inequality. If \(\lambda_k\ge(1-\alpha^2)/2\), (5) is strictly above 1, so no element of \(C_i\) can cover an element of \(C_j\), or conversely, since each candidate's inverted radius is at most \(R\). This is a literal geometric separation, using \(2Y\cdot Y'>\|Y'\|^2\) equivalent to \(\|Y-Y'\|<\|Y\|\).

By (4), every covered pair forces the omitted weight \(\lambda_k>b(s):=1-q(s)=s/(s+T(s))\). Define \(x_* \in(1/3,3/8)\) as the unique root of
\[
 x^3-3x^2+9x-3=0.
\]
It is \(\alpha_{\triangle}^2\) for \(\alpha_\triangle=0.6117051422389\ldots\). For every \(\alpha\in[\alpha_\triangle,1)\), direct algebra gives
\[
 b(s)={2\over1+\sqrt{3/s^2-3}}
 \ \ge\ {1-\alpha^2\over2}.
\tag{6}
\]
To verify, put \(x=4s^2=\alpha^2\). Move and square the two nonnegative sides; the difference after multiplication by \(s^2(1-x)^2\) is exactly \(x^3-3x^2+9x-3\). Its derivative \(3x^2-6x+9>0\) for all \(x\), so (6) follows. At \(\alpha=1\), the corresponding bound is trivial. Hence the three pair classes are pairwise completely noncovering for \(\alpha\ge\alpha_\triangle\). For an equilateral direction triple \(\lambda_i=1/3\), the same follows already at \(\alpha\ge1/\sqrt3\) by (5), independent of (6).

For each nonempty pair class choose a representative genuine target in the class. Its coverage must come from the class itself or the remaining mass \(H\), never either other pair class. Thus \(a_i+H\ge1\). Sum these three inequalities: \(W+2H\ge3\). Independently, summing the original three shell demand inequalities gives \(2(W-H)+H\ge3\), because each pair-class candidate covers two and each remaining one at most one. Therefore
\[
 (3-W)/2\le H\le2W-3
 \quad\Longrightarrow\quad \boxed{W\ge9/5}.
\tag{7}
\]
If \(W\ge2\) there is nothing to prove; otherwise all steps above hold. This is a genuinely self-induced constraint and applies to any fixed actual radii compatible with the shell threshold, not just equal radii. It is not a replacement for the four-point proof in Section 2.

## 4. Exact controls and remaining questions

The standalone companion replay verifies:
- 346 rational radius fractions above the radical endpoint, with exact squared common-witness inequality and polynomial identity (the exact equality \(\alpha^2=3/7\) is checked symbolically as rational squared radius).
- 35,960 ordered rational four-point positive barycentric partitions at denominators up to 32. Of these, 4,700 permit all pairs under the strict \(2/3\) upper covered mass. At most one triple occurs in every such table. Across all permitted cover masks, 49,800 dual-load inequalities pass exactly; 2,800 of the banks have one triple.
- 4,960 rational three-point positive barycentric partitions; none permits all three pairs under the strict \(2/3\) mass cap.
- 54 rational squared-radius polynomial controls for (6), and 205 actual rational planar spherical triangles with positive zero barycenter. The 615 exact chord identities and arithmetic-geometric-mean bounds used in (5) pass.
The controls validate the independent arithmetic and finite incidence argument, not only an LP numerical approximation.

A complement to the previous \(W<2\) theorem is now available at the specific stricter budget \(W<5/3\), with a narrower constant gap. For a genuine original \(K=5\) counterexample to ratio three, any positive-weight support has \(W<5/3\); hence all sites of inverted norm at least \(\sqrt{3/7}\) of its maximum are confined to one strict open hemisphere. The inner region, its interaction with the extreme support, and the resulting integer covering price remain undetermined.
