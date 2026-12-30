# Generalized divided-difference convex-coefficient law: a sharp three-change family beyond cubics

Let \(\psi,\phi:\mathbb R\to\mathbb R\) be C² functions satisfying:

1. \(\psi''\ge0\) and \(\psi''\) is not identically zero on any nonempty open interval (so \(\psi\) is strictly convex).
2. \(\phi''(t)=h(t)\psi''(t)\) for a continuous strictly increasing real function h.
3. \(\phi(t)\) is positive for sufficiently large positive t, negative for sufficiently large negative t, and \(|\phi(t)|/(1+|\psi(t)|+|t|)\to\infty\) on both tails.

For a bank
\[
 p_i(t)=a_i\phi(t)+b_i\psi(t)+c_i t+d_i
\]
whose coefficient pairs (a_i,b_i) lie on one convex graph \(b=g(a)\) (same a has same b), the strict compressed upper-envelope word on the whole axis has at most \(3m-2\) runs, sharp for each m even with strictly convex coefficient graph. More strongly, every gap between consecutive runs of one label has all actual intermediate winners on the same side of that label's leading coefficient a. A repeated identical adjacent symbol caused only by an isolated tie is merged in the *compressed* word here. When h is affine, the same upper bound also holds for the literal number of maximal strict-winner intervals, without merging isolated ties. The latter includes all odd integer degrees \(d\ge3\) for the sparse polynomials
\[
 a_i t^d+b_i t^{d-1}+c_i t+d_i^0,\qquad b_i=g(a_i)\text{ convex}.
\]
Thus even arbitrarily high degree in this four-dimensional Chebyshev-like family obeys the exact cubic convex-coefficient bound. The theorem concerns these sparse or generalized bases, not arbitrary degree-d polynomials.

## 1. Three roots and a coordinate-monotone generalized root mean

Every nonzero difference \(q=a\phi+b\psi+c t+d\) has at most three distinct real roots. Indeed \(q''=(a h+b)\psi''\). If a≠0, the continuous factor \(a h+b\) has at most one zero, and q' is strictly monotone on each side of it where the sign is constant: on every subinterval \(\psi''\) is nonnegative and positive somewhere, so integration gives a strict change in q'. Hence q' has at most two zeroes and Rolle gives at most three roots for q. If a=0,b≠0, q' is strictly monotone everywhere and q has at most two roots; if a=b=0 it is affine. Whenever \(a\ne0\) and a difference has three distinct roots, they are all simple (a vanishing derivative at one of them, together with the two intermediate Rolle points, contradicts the bound on q'). Its tail signs are those of its leading φ term by assumption 3.

For any strictly ordered triple \(r=(r_1,r_2,r_3)\), the unique function
\[
 q_r(t)=\phi(t)-R(r)\psi(t)+c t+d
\]
vanishing at its three roots has
\[
 R(r)=\frac{[r_1,r_2,r_3]\phi}{[r_1,r_2,r_3]\psi}.
\]
Here square brackets denote ordinary second divided differences, and the denominator is strictly positive by convexity; after choosing R, the values of \(\phi-R\psi\) at the roots are collinear, so c,d uniquely exist. The previous root and tail argument shows its four sign intervals are precisely \(-,+,-,+\) from left to right.

**The ratio R is strictly increasing in each root coordinate**, with the other roots fixed and the root order preserved. To prove this, move one root forward to a larger value t*, keeping the other two shared roots x,y. The difference of the two functions is exactly
\[
 q_{\rm new}-q_{\rm old}
 =-(R_{\rm new}-R_{\rm old})[\psi-L_{xy}\psi],
\]
where \(L_{xy}\psi\) is the unique affine chord through the two shared ψ values. This holds because the difference has only a ψ coefficient plus affine terms and is zero at x,y. Strict convexity makes \(\psi-L_{xy}\psi<0\) between the roots and >0 outside them. At the newly moved root, the difference is \(-q_{\rm old}(t_*)\). Moving the first or third root forward places t* outside the shared chord interval and where \(q_{\rm old}>0\), so \(R_{\rm new}>R_{\rm old}\). Moving the middle root forward places t* inside the chord interval and where \(q_{\rm old}<0\), giving the same conclusion. Hence for strictly ordered triples r,s, if \(r_i\le s_i\) in every coordinate and one inequality is strict, then \(R(r)<R(s)\): replace coordinates from the last backwards, preserving strict root order at each step. This replaces Vieta's mean-of-roots formula in the cubic case with a monotone generalized divided-difference ratio. In the cubic case \(\phi=t^3,\psi=t^2\), it reduces to R equal to the sum of the three roots.

## 2. One-sided gap and sharp linear count

Two distinct labels with equal a have equal b by the coefficient graph condition, so their difference is affine and cannot form a bounded positive lobe against another owner. Suppose consecutive runs of label B have strict B sample times u<v. Any higher-leading label H beating B inside the gap has \(q_H=p_H-p_B\) negative at u,v and positive somewhere in (u,v). The tail signs and three-root bound force three roots \(s_1,s_2,s_3\) with \(u<s_1<s_2<v<s_3\) and sole positive lobe \((s_1,s_2)\) within (u,v). Any lower-leading label L beating B inside has roots \(r_1<u<r_2<r_3<v\) and positive lobe \((r_2,r_3)\) there.

Convexity of b as a function of a implies
\[
 \frac{b_B-b_L}{a_B-a_L}\le\frac{b_H-b_B}{a_H-a_B}.
\]
The left and right sides are respectively \(-R(r)\) and \(-R(s)\), by dividing each pair difference by its φ coefficient in Section 1. Hence \(R(r)\ge R(s)\). But \(r_1<s_1,r_3<s_3\); if \(r_2\le s_2\) then strict coordinate monotonicity would give \(R(r)<R(s)\). Thus \(r_2>s_2\). Every relevant higher-leading bounded positive lobe ends strictly before any relevant lower-leading positive lobe starts. If both types of strict winner occurred, an open interval between the latest such higher end and earliest such lower start would have B strictly maximal at a point avoiding the finitely many pair roots, contradiction to consecutive B runs. To justify distinct-polynomial maxima, identical polynomials can first be combined; any originally strict label is unique to begin with, so this cannot lose its strict sample comparisons. Therefore each gap has actual winners all above or all below B's leading coefficient.

An alternation of four strict sample wins between two labels necessarily starts with the smaller leading coefficient: it uses all three roots and tail signs fix this direction. Hence in a higher-leading gap the immediately succeeding label is at its first occurrence, else an alternating four-term word starts with the larger coefficient. In a lower-leading gap the immediately preceding label is at its last occurrence by the same reversal argument. Charge each gap to the corresponding first or last occurrence. The next-after-previous and prior-to-next positions are injective within their respective charge categories; the first and final word positions cannot be respectively such charges. With q used labels there are at most \(2q-2\) gaps plus q first occurrences. The sharp bound \(3m-2\) follows.

When h is affine, the bound also covers isolated tangencies that literally split strict intervals. At any isolated nonnegative zero of a distinct-pair difference q, the factor \(a h(t_0)+b\) is positive. If it were negative then q' strictly decreases near t0, giving a local maximum/monotonic point rather than a local minimum. If zero with a≠0, it changes sign at t0, making q' have a strict local extremum there; if q'(t_0)=0 the derivative has one same strict sign on both sides, contradicting a local minimum of q. If a=0 the factor b is constant, and a=b=0 gives an affine difference incapable of a nontrivial local minimum. The argument uses strict monotonicity of h and nonzero \(\psi''\) somewhere in each interval and therefore still works if \(\psi''(t_0)=0\).

Perturb each \(p_i\) by the common rule \(-\eta(a_i h(t)+b_i)\). Since h affine, this changes only the c,d coefficients. It breaks every isolated nonnegative top tie in favor of the tying competitor, preserving all finitely many strict samples by choosing eta sufficiently small. If two consecutive original strict intervals of the same label were separated by a time with another label strictly higher, preserve one such sample as well. A further generic tiny perturbation of c,d yields a compressed word with at least as many runs as the original literal intervals, as in the exact cubic proof. For nonaffine h we do not claim this perturbation lies in the family, so the above theorem conservatively only asserts the compressed-word bound.

## 3. Sharpness in the generalized family

The assumptions imply h is negative at some point and positive at some later point. Otherwise φ would be globally convex or globally concave, inconsistent with opposite superlinear tail signs: a convex function is bounded below by an affine supporting line, so cannot tend superlinearly negative on the left; the concave case similarly cannot tend superlinearly positive on the right. By strict increase and continuity, h has one zero. Shift time to place it at zero and subtract an affine function from φ, setting \(\phi(0)=\phi'(0)=0\). This does not change the class or any leading coefficient relation. Then φ is strictly convex on the positive half and strictly concave on the negative half. Let \(\phi_-(s)=-\phi(-s)\) for s>0; this is strictly convex, and both φ and \(\phi_-\) grow superlinearly on their respective positive rays.

Take one baseline owner A=0. For increasing positive centers \(r_i\), i=1,...,m-1, use
\[
 B_i(t)=-\delta_i[\phi(t)-\phi(r_i)-\phi'(r_i)(t-r_i)]+\epsilon_i.
\]
These have coefficient \(a_i=-\delta_i,b_i=0\). On the positive half, the bracket is strictly positive except at its center r_i, where it is zero. Choose finitely many disjoint narrow windows and epsilon_i sufficiently small that at the r_i samples and separators the strict winners are \(AB_1AB_2A\cdots B_{m-1}A\). At t=−s the bracket with its negative sign has the shape
\[
 \delta_i E_{r_i}(s)+\epsilon_i,\quad
 E_r(s)=\phi_-(s)+\phi(r)-\phi'(r)(s+r).
\]
At s=0 it is negative before epsilon by strict positive convexity and \(\phi(0)=0\); by superlinear growth it tends to positive infinity. The function E_r is strictly convex in s, so there is exactly one positive root \(\tau(r)\), with E negative before and positive after. For fixed s≥0, E_r(s) strictly decreases in r>0 because its derivative is \(-\phi''(r)(s+r)\le0\) and φ'' is nonzero in every positive interval. Hence \(\tau(r)\) strictly increases with r. Choose \(s_i\in(\tau(r_i),\tau(r_{i+1}))\) for i<m-1 and a final s beyond the last threshold. At s_i all later labels have E negative; choose the positive multipliers δ_i increasing recursively large enough that each B_i strictly wins its corresponding negative sample \(-s_i\) against all previous ones, then choose all epsilon_i small positive to preserve these comparisons, the negative values of later labels there, and the intended positive humps and separators. Thus the negative side supplies all m labels in reverse order through A at zero. Overall there are \(3m-2\) strict sample runs. Finally perturb quadratic-mode coefficients to \(b_i=\varepsilon a_i^2\) with a sufficiently small common positive epsilon. The graph is now strictly convex, all strict samples persist, and the upper theorem makes the result exact.

For the sparse polynomials \(d=2r+1\), \(\phi=t^d,\psi=t^{d-1}\), one has \(\psi''=(d-1)(d-2)t^{d-3}\ge0\), and \(\phi''=(d/(d-2))t\,\psi''\), including zero by continuity. All assumptions, including affine h and opposite tail dominance, hold. Thus the literal sharp theorem, and the marked-pair upper \(\lfloor(3m-3)/2\rfloor\) for an entire old/new bank in this family by the disjoint span count, apply. The proof is also independent of any algebraic or Galois genericity.

## 4. Exact independent polynomial controls

check.py implements the divided differences directly as rational arithmetic for arbitrary ordered triples from a 22-point rational grid, including across zero and negative roots; for each d=3,5,7,11 it verifies strict coordinate monotonicity for all 21,945 admissible one-root increments. It constructs banks with m=3,5,8 for each degree, centers \(r_i=4^i\), negative samples \(s_i=3r_i\), and integer recursive δ_i. It independently chooses a sufficiently small rational strictly convex quadratic-mode modification, checks all sharp strict samples directly, factors all pair polynomials and isolates their real roots by rational intervals, and evaluates every whole-axis complementary interval. It checks every actual gap's leading-coefficient side and first/last charges. Each of the twelve strictly convex sparse banks attains exactly \(3m-2\) literal runs with no unrecorded switches. No finite control is used in the general proof.
