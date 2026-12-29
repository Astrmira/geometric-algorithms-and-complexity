# A1 high-dimensional exact-distance oracle: decreasing sharp large-noise threshold sufficient for D+1 calls

## Main result, model, and scope

Consider the same hidden-query Euclidean oracle as the planar exact threshold, now in arbitrary fixed dimension \(D\ge2\): finite 1-separated sites, a known unit-covered query region (the lower examples have a genuine convex covered region containing all sites), noisy distance readings with \(|\hat r-r|\le\epsilon r+d\), \(0\le\epsilon<1,d\ge0\) (lengths normalized by the given separation), and unrestricted adaptive noisy readings and arithmetic. An exact reading can only be made at an actual station; the winner is nearest with fixed total label priority or, separately, a unique-nearest promise. We consider a zero-error worst-case hard cap on exact calls.

Define the unique root \(a_D\in(1/(4D),1/(2D))\) of
\[
\mu_D(a_D)=\frac12,\qquad
\mu_D(a)=\frac{a(2D-1-D^2a^2)}{1+D(D-2)a^2},
\]
or equivalently \(2D^2a_D^3+D(D-2)a_D^2-2(2D-1)a_D+1=0\). Put
\[
                      L_D=\sqrt{2+2a_D}.
\]

**Theorem.** A hard cap of \(D+1\) exact calls is necessary and sufficient if
\[
       (L_D+1)\epsilon+2d>L_D-1;
\tag{1}
\]
the lower examples here have all unique winners and can be made rational in the actual \(D\)-dimensional coordinate space. At equality, \(D+1\) calls are also necessary for the worst ordinary fixed tie priority; this exact boundary example uses algebraic coordinates and ties. No equality claim is made here for the unique-nearest variant, and no \(D\)-call upper below (1) is claimed for \(D>2\).

For all nonzero error, the general hard cap is at least \(D\) (a direct simplex construction is included as a baseline), and the always-valid affine-basis upper is \(D+1\). For \(D=2\), this new uniform construction gives exactly the previously proven sharp planar line \(L_2=2\sin50^\circ\). For \(D\ge3\) it is a decreasing explicit sufficient-noise threshold for the full \(D+1\)-call lower, not a claimed sharp transition.

The dimension dependence is nontrivial:
\[
 a_D D\downarrow 2-\sqrt3,\qquad L_D\downarrow\sqrt2,\qquad
 D(L_D-\sqrt2)\longrightarrow (2-\sqrt3)/\sqrt2.
\]
Thus the pure relative threshold in this lower example decreases to \(3-2\sqrt2\), and the pure additive threshold to \((\sqrt2-1)/2\). Representative values are:

\[
\begin{array}{c|ccc}
D&L_D& (L_D-1)/(L_D+1)&(L_D-1)/2\\\hline
2&1.5320888862&.2101383127&.2660444431\\
3&1.4869068935&.1957881474&.2434534468\\
4&1.4667609958&.1892201947&.2333804979\\
8&1.4391293753&.1800352945&.2195646877\\
16&1.4263561620&.1757187047&.2131780810\\
64&1.4171924858&.1725938204&.2085962429
\end{array}
\]

## 1. A regular-cone stock and its exact reflected query bank

Use one station \(p_0=0\). In the hyperplane orthogonal to an axis \(e\), let \(v_1,\ldots,v_D\) be the vertices of a unit-centered regular \((D-1)\)-simplex:
\[
 |v_i|=1,\quad \sum_i v_i=0,\quad v_i\cdot v_j=-1/(D-1)\quad(i\ne j).
\]
For a parameter \(a\in(0,1)\) put \(B=\sqrt{1-a^2}\) and
\[
                        p_i=ae+Bv_i\quad(1\le i\le D).
\]
All outer points have norm 1, and their pair squared separations are \(2D(1-a^2)/(D-1)>1\) throughout the chosen interval \(a\le1/(2D)\). They lie on the common affine hyperplane \(\{x:e\cdot x=a\}\).

Let
\[
 k=(D-1)a/B,\quad u=\frac{1-k^2}{1+k^2},\quad
 t=\frac{2k}{1+k^2};\quad
 q_*=-e,\qquad q_i=ue+tv_i.
\]
The vectors \(q_*,q_i\) are unit and satisfy \(t=k(u+1)\). Therefore for every \(j\ne i\)
\[
p_j\cdot q_i=au-Bt/(D-1)=-a=p_j\cdot q_*.
\]
For its own station \(p_i\), the dot product is
\[
 p_i\cdot q_i=au+Bt=\frac{a(2D-1-k^2)}{1+k^2}
             =\mu_D(a).
\]
So writing \(L=\sqrt{2+2a}\) and \(R=\sqrt{2-2\mu_D(a)}\), the exact distance table is
\[
\begin{array}{c|c|cccc}
& p_0 & p_1 &\cdots&p_i&\cdots\\\hline
q_*&1 &L&\cdots&L&\cdots\\
q_i&1 &L&\cdots&R&\cdots\\
\widetilde q_i&\kappa &L&\cdots&R&\cdots .
\end{array}
\tag{2}
\]
The last point is the actual reflection \(\widetilde q_i=(2a-u)e+t v_i\) of \(q_i\) across the hyperplane of all outer stations. All outer distances are preserved exactly, and its center distance is
\[
                 \kappa=\sqrt{1-4a(u-a)}.
\]

At \(a=a_D\), \(R=1\). Throughout that interval \(k^2<(D-1)^2/(4D^2-1)<1/4\), so \(u>3/5>a\) and \(\kappa<1\). The central norm of every reflected query is strictly less than the own outer distance at that value. Thus by taking \(a>a_D\) sufficiently close to \(a_D\), monotonicity of \(\mu_D\) gives the strict hierarchy
\[
                          \kappa<R<1<L.
\tag{3}
\]
All the site and query points lie in the central closed unit ball, hence their whole convex hull is covered. In (3) the winning labels of \(q_i,\widetilde q_i,q_*\) are respectively \(i,0,0\), all strict and unique. At the exact root, assign every outer label higher priority than the central label: \(q_i\) is tied between its own outer site and the center but picks its own, and the other two types pick the center. The same branch behavior below applies.

## 2. Existence and behavior of the small root

Set \(x=Da\), \(\eta=1/D\). Then
\[
 \mu_D(x/D)=
 \frac{x(2-\eta(1+x^2))}{1+(1-2\eta)x^2}.
\]
At \(x=1/4\) this is strictly below \(1/2\), since the numerator is below \(1/2\) and the denominator at least 1. At \(x=1/2\) it is \((4D-5/2)/(5D-2)>1/2\) for \(D>1\). Its derivative sign in \(x\) on \([1/4,1/2]\) is the sign of
\[
 (2-\eta)-[3\eta+(2-\eta)(1-2\eta)]x^2-\eta(1-2\eta)x^4.
\]
Since \(0<\eta\le1/2\), the leading term is at least \(3/2\) and the subtractions together are at most \((7/2)(1/4)+(1/2)(1/16)<3/2\). Thus the derivative is strictly positive and the unique root has the asserted bounds.

For fixed \(x\) the derivative with respect to \(\eta\) is exactly
\(-x(1-x^2)^2/[1+(1-2\eta)x^2]^2<0\). Therefore as \(D\) increases, the root \(x_D=Da_D\) strictly decreases. Its limit satisfies \(2x/(1+x^2)=1/2\) and lies in the bounded interval, hence is the smaller root \(2-\sqrt3\). Both \(a_D\) and \(L_D\) strictly decrease, and the first-order formula for \(L_D\) follows from
\(L_D-\sqrt2=2a_D/(L_D+\sqrt2)\).

For \(D=2\), the root equation is \(8a^3-6a+1=0\) and \(a_2=\cos80^\circ=\sin10^\circ\); the identity follows from the triple-angle formula for \(\sin30^\circ\). Hence \(L_2=2\cos40^\circ=2\sin50^\circ\).

## 3. Shared noisy reports, including the central site

At the root \(a=a_D\), the outer distance range over the bank (2) is exactly \([1,L_D]\). Its report intervals intersect if and only if \(L_D\le\rho+b\) with the usual \(\rho=(1+\epsilon)/(1-\epsilon), b=2d/(1-\epsilon)\). We need the central range \([\kappa_D,1]\) not to impose any additional obstruction.

Use the own-station dot equation and the other \(D-1\) dot equations to write \(a u=(1/2-(D-1)a)/D\) at the root, giving
\[
 \kappa_D^2=1-\frac2D+\frac{4(D-1)}D a_D+4a_D^2.
\tag{4}
\]
For \(D\ge4\), \(\kappa_D^2>1/2\). For \(D=3\), using \(a_3>1/12\), it is \(>7/12>1/2\). Hence in both these cases \(\kappa_D^2 L_D^2>1\), since \(L_D^2>2\). For \(D=2\), the exact root is \(>17/100\) by the cubic sign and monotonicity above, so \(\kappa_2^2>2(17/100)+4(17/100)^2=1139/2500\), and \(L_2^2>117/50\); their product exceeds one. Thus **\(\kappa_D L_D>1\)** in every dimension.

More generally, for a slight strict perturbation whose center distance in the \(q_*,q_i\) rows is \(r_0\), own outer distance \(R\), other outer distance \(L\), and reflected center distance \(\kappa<R\), suppose \(\kappa L>r_0R\). If the outer report condition \(L\le\rho R+b\) holds, so does the central one \(r_0\le\rho\kappa+b\). Indeed if \(\rho R\ge L\), then \(\rho\kappa+b\ge L\kappa/R>r_0\). Otherwise use \(b\ge L-\rho R\) to get
\(\rho\kappa+b\ge L+\rho(\kappa-R)>L\kappa/R>r_0\). Since the strict central margin holds at the root, it persists under the perturbation. If \(\rho+b>L_D\), all outer reports also overlap with strict slack for a sufficiently close choice of \(a>a_D\). At exact boundary use the algebraic root unchanged, with the mixed outer intervals meeting at endpoints and strictly compatible central intervals.

## 4. Fully adaptive lower against D exact probes

A single common noisy transcript legal for every member of the \((2D+1)\)-query bank (2) is fixed before the strategy starts. The adversary can repeat those same reports on every noisy rereading.

For each new outer station queried exactly, answer \(L\), unless it is the last one of the \(D\) distinct outer sites and no central exact probe has occurred; in that special case answer \(R\). If the central site is queried exactly, answer 1 (or \(r_0\) in the rational version below). Repeated exact calls return their earlier values; they convey no new information.

If the algorithm spends at most \(D\) exact calls and has ever probed the center, it necessarily leaves an outer site \(i\) unprobed. It has received only \(L\) responses for the other distinct outer probes, and the center response is the same for \(q_*,q_i\). These two actual queries satisfy every response yet have different winning labels.

If the algorithm never probes the center and does not reach all \(D\) distinct outer sites, the same \(q_*,q_i\) ambiguity persists for an unprobed \(i\). If it reaches all \(D\) outer sites, let \(i\) be the final distinct one. The \(L\) responses to every other outer and the final \(R\) response are identical for \(q_i,\widetilde q_i\), yet their winners are different. This proves the lower against arbitrary adaptive probing, not merely a nonadaptive fixed choice of stations. Every exact answer prefix used is consistent with at least one actual hidden query (indeed the indicated ambiguity persists until termination). Since the adversary's actual witness bank is finite, the same argument rules out zero-error randomized hard caps \(D\): each deterministic coin strategy errs on at least one point under the uniform bank law, giving positive averaged error. It does not claim a \(1/3\) bounded-error lower probability.

The global upper \(D+1\) follows by exact distances to an affine basis of the station stock: squared-distance differences recover the query projection to their affine span, and one distance recovers its squared orthogonal offset; all other station distances follow. For a lower-dimensional affine span fewer calls suffice, but our regular-cone stock is full dimensional.

## 5. Rational realization of the strict lower in literal D-dimensional coordinates

For strict supercritical errors we can replace the potentially irrational \(v_i,e\) construction by exact rational stations and queries. Work in \(\mathbb R^D\) with the usual coordinate vectors \(e_i\) and \(\mathbf1=(1,\ldots,1)\). Write
\[
                         p_i=\sigma\mathbf1+\tau e_i .
\]
The unit-norm condition is the conic \(D\sigma^2+2\sigma\tau+\tau^2=1\). Its rational parametrization, using the rational point \((0,1)\), is
\[
 \sigma=-\frac{2(1+\lambda)}{D+2\lambda+\lambda^2},\qquad
 \tau=1+\lambda\sigma\quad(\lambda\in\mathbb Q).
\]
These rational points are dense near any target with \(\sigma\ne0\). The axial component of \(p_i\) is \(a=(D\sigma+\tau)/\sqrt D\), and its regular-simplex transverse part has norm \(\sqrt{1-a^2}\). In the target range we use \(\tau=\sqrt{D(1-a^2)/(D-1)}>0\), \(\sigma=(a\sqrt D-\tau)/D<0\) (since \(a\le1/(2D)\)); thus the rational parametrization approximates the desired near-root branch directly.

Choose rational \(q_0>0\) with \(q_0\sqrt D<1\) close to \(1/\sqrt D\) in coordinate scale, letting \(q_*=-q_0\mathbf1\) and \(r_0=q_0\sqrt D\). For each \(i\), let \(U_i\) be the rational direction with \(i\)-th coordinate \(-((D-1)\sigma+\tau)\) and all other coordinates \(\sigma\). Then \(p_j\cdot U_i=0\) for \(j\ne i\). Set
\[
 q_i=q_*-\frac{2(q_*\cdot U_i)}{|U_i|^2}U_i .
\]
These are the other points where the line through \(q_*\) in direction \(U_i\) meets the central radius-\(r_0\) sphere, giving *exact* central-first-response equality and exact equal distances to all other outer labels. They are rational. All outer stations lie on the rational affine hyperplane \(\sum_j x_j=D\sigma+\tau\), and reflection of each \(q_i\) through that plane is rational as well.

By symmetry this is the same regular-cone geometry, with the first row/second-row central radius \(r_0\) instead of 1. At any fixed \(a>a_D\) sufficiently near the root, own dot product gives \(R^2=r_0^2+1-2r_0\mu_D(a)<r_0^2\) when \(r_0\) is sufficiently close to 1. Reflection has \(\kappa<R\) by the strict margin and continuity, and outer other distance \(L>r_0\). All \(q_*,q_i,\widetilde q_i\) remain inside the central unit ball. Strict shared-report slack at the target supercritical parameters and the central dominance condition from Section 3 also persist. This supplies a fully rational covered geometric bank in \(\mathbb R^D\), with every adaptive identity exact, at **every** strict supercritical parameter point. The rational approximation changes no equality of required probe responses.

## 6. A small-noise baseline: D calls necessary for any nonzero error

For context, one can give a separate simple regular-simplex construction showing the nonzero-error lower \(D\) with unique nearest labels, irrespective of the threshold (1). Use the \(D\)-dimensional subspace \(\sum x_i=0\) in \(\mathbb R^{D+1}\), Euclidean isometric to \(\mathbb R^D\), with rational ambient simplex stations \(P_i=e_i-\mathbf1/(D+1)\). They are separated by \(\sqrt2\) and have common norm \(r_p=\sqrt{D/(D+1)}<1\). The simplex's convex hull is covered to distance \(r_p\): by barycentric averaging of squared distances to its vertices, the minimum is at most \(r_p\).

For every omitted pair of labels \(i,j\), define a direction \(V\) whose \(i\)-th coordinate is 1, \(j\)-th coordinate \(-1-(D-1)\lambda\) and other coordinates \(\lambda>0\). Thus \(V\) belongs to the zero-sum subspace. Put \(q=2\lambda V/|V|^2\) and use its coordinate-swapped counterpart \(q'\) exchanging \(i,j\), for sufficiently small rational \(\lambda\). Both queries are arbitrarily near the origin and inside the simplex: the norm is at most \(2\lambda\); for small enough \(\lambda\) all coordinates exceed \(-1/(D+1)\), the simplex's defining coordinate bounds in this subspace. Since \(|q|^2=2q_k=2\lambda\cdot2\lambda/|V|^2\) for each unomitted label \(k\), their squared distances to that station are both exactly \(r_p^2\). Their unique nearest labels are \(i,j\) because for any zero-sum position \(x\), its distance to \(P_k\) is minimized by maximizing \(x_k\), and the indicated coordinate is the unique largest one.

Use the finite bank of these pairs over all omitted label pairs, and a common noisy report of \(r_p\) at every station. Each exact distance differs from it by at most \(2\lambda\). Choose \(\lambda\) small enough that \(|q|\le r_p/2\) and \(2\lambda\le\epsilon r_p/2+d\), which is possible for any positive \(\epsilon+d\). All reports are then allowed. Answer \(r_p\) to each exact probe: with at most \(D-1\) distinct probes at least two sites remain unprobed, and the corresponding query pair agrees with all those exact readings while having two different unique winners. This proves the baseline lower \(D\) (coordinates are explicitly rational in the D-dimensional Euclidean subspace; this baseline does not require a rational-coordinate isometry onto a chosen \(\mathbb R^D\)).

## 7. Independent rational controls

The replay uses BigInt rational arithmetic, including exact root brackets for the characteristic cubic. It constructs 39 fully rational regular-cone banks in dimensions \(2,3,4,5,6,8,10,12,16,24,32,48,64\), with three successive near-root perturbation scales per dimension down to \(10^{-9}\). These banks represent 741 stations and 1,443 exact query positions. It checks 561 literal station separation inequalities, 234 representative exact distance identities and 2,538 dense individual physical distance identities (all stations and query types for dimensions at most twelve), and 1,083 literal orthogonality relations. For the larger dimensions, the representative exact computations plus verified coordinate symmetry establish the full distance table by permutation. It also checks 117 distinct strict winner-type conditions, 1,404 probe-adversary branch patterns by these identities, and 1,638 exact mixed interval intersections. Report choices use rational upper/lower square-root bounds verified by exact squaring. All direct decisions use integers; floating approximations are used only to propose rational candidate parameters, each verified exactly.

The separate nonzero-error baseline replay checks 12 dimensions up to 64, representative omitted-pair witnesses, 348 exact selected-station response equalities, 24 strict winner identities, 396 exact relative and 396 exact additive common-report interval checks; all other omitted pairs follow by coordinate permutations. Large dimension asymptotics and the analytic root choice are proved above rather than inferred from numerical values.

Run: node A1-high-dimensional-regular-cone-adaptive-lower-replay.js.
