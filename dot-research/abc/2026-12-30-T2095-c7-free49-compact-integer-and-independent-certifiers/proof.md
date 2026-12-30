# Full 49/49 free cyclic Latin three-column roster by ordinary open balls in R³

## Result

There exist 21 distinct rational physical sites \(A_0,\ldots,A_6,B_0,\ldots,B_6,C_0,\ldots,C_6\in\mathbb R^3\), and 49 ordinary Euclidean open balls, such that for every \(i,j\in\{0,\ldots,6\}\) the corresponding ball contains exactly
\[
\{A_i,B_j,C_{\,4(i+j)\bmod7}\}.
\]
Each radius is strictly positive. No other restrictions are imposed on these physical sites (in particular they are not constrained to lie on lines, circles, or a prescribed geometry). This gives all 49 of the 49 requested triples for the exact free cyclic Latin roster of the monograph's 07-rosters.tex and C7 frontier, whose previously verified lower bound was 48. The upper bound 49 is tautological for this requested table.

The primary explicit certificate cert.json contains all 21 rational points in \(\mathbb R^3\) and, for each of the 49 ordered pairs, its rational center and positive rational squared radius. This data alone gives a finite mathematical proof: exact squared-distance sign checks verify every membership/nonmembership. It also contains rational unit S³ points, a rational common exterior pole, and the 49 strict affine cap normals and thresholds that explain the construction. No numerical optimization is needed to verify the claim.

## 1. Discovery via a double rotation, then exact rational rounding

A useful numerical seed uses the order-seven double rotation
\[
R=\operatorname{diag}\bigl(\operatorname{rot}(2\pi/7),\operatorname{rot}(6\pi/7)\bigr)
\]
on \(\mathbb R^4\). Let
\[
U(\theta,\phi,\psi)=(\cos\theta\cos\phi,\cos\theta\sin\phi,
                     \sin\theta\cos\psi,\sin\theta\sin\psi).
\]
Take three orbit seeds \(U_A=U(\theta_A,0,0)\), \(U_B=U(\theta_B,\phi_B,\psi_B)\), \(U_C=U(\theta_C,\phi_C,\psi_C)\) with angles, in radians,
\[
(\theta_A,\theta_B,\theta_C,\phi_B,\psi_B,\phi_C,\psi_C)
=(0.9196529534868325,\ 0.9207126819607241,\ -0.5053958234291588,\
5.277343827684449,\ 3.66957249497126,\ 5.62418194837853,\ 0.3565499083690199).
\]
The numerical unit stock is \(R^i U_A,R^j U_B,R^k U_C\). Simultaneous shift of all three labels by one preserves the requested Latin table, explaining why just seven orbit representatives suffice for the initial unconstrained cap search. All seven numerical cap margin LPs succeeded. A pole direction near
\[
(0.40609993,\ 0.45263408,\ -0.72827894,\ 0.31593515)
\]
was then found such that **re-fitting every one of the 49 cap inequalities with this additional exterior site** succeeded with strictly positive margins. This re-fit is important: the original equivariant cap witnesses themselves did not necessarily share a common exterior pole.

This provides a practical route to the candidate but is not used as a proof. To lock an exact certificate, independently rounded each numerical sphere point (including the pole) in the rational stereographic chart
\[
u(t)=\frac{(2t,\ \|t\|^2-1)}{1+\|t\|^2},\quad t\in\mathbb Q^3,
\]
using chart-coordinate denominator \(10^{10}\). Then fitted each cap on the rounded stock with the additional pole required outside, and rounded its four normal coefficients and threshold to denominator \(10^{10}\). All rational sphere equations, cap signs, and pole signs are verified **after** rounding, so no floating bound or LP result is assumed. The exact rational stock need not preserve the double rotation symmetry; the symmetry was a discovery aid only.

The certificate specifies its sphere sites as a list in A-label order, then B-label order, then C-label order. All 21 sites and the pole are distinct and each has squared norm exactly one. For each cap normal \(n\in\mathbb Q^4\) and threshold \(c\in\mathbb Q\), the stored strict cap is \(n\cdot u>c\); each selected triple is inside and every other site, as well as the pole \(p\), is strictly outside.

## 2. Exact common pole to ordinary balls

Let \(e=(0,0,0,1)\), \(v=p-e\ne0\), and define the rational Householder transformation
\[
H=I-\frac{2vv^{\mathsf T}}{v^{\mathsf T}v}.
\]
It is symmetric and orthogonal: the rank-one matrix \(vv^{\mathsf T}/(v^{\mathsf T}v)\) is an orthogonal projector. Since both p and e have unit norm, \(v^{\mathsf T}p=(v^{\mathsf T}v)/2\), hence \(Hp=e\).

For each sphere site u, set \(U=Hu\); then \(U\ne e\) as \(u\ne p\), and \(U_4<1\) as U is unit. Its physical point is
\[
x=(U_1,U_2,U_3)/(1-U_4)\in\mathbb Q^3.
\]
This rational transformation is injective off the pole and its inverse is the previously displayed stereographic chart. Thus the physical points are distinct.

Transform a cap coefficient to \(N=Hn\) (H is symmetric orthogonal). Its inequality on the unit sphere is \(N\cdot U>c\). Strict exteriority of p gives
\[
a=c-N_4=c-n\cdot p>0.
\]
Substituting \(U=(2x,\|x\|^2-1)/(1+\|x\|^2)\), multiplying by the positive denominator, and rearranging shows the cap is precisely the ordinary ball inequality
\[
a\|x\|^2-2(N_1,N_2,N_3)\cdot x+c+N_4<0.
\]
Completing the square, its ordinary center and squared radius are the rational data
\[
b=(N_1,N_2,N_3)/a,\qquad
R^2=\|b\|^2-(c+N_4)/a.
\]
The strict positive cap-outside-pole inequality is why this is an ordinary bounded ball, not an exterior-of-ball or halfspace trace. Every stored \(R^2\) is strictly positive (also a consequence of having selected points inside). For every site there is the exact identity
\[
\|x-b\|^2-R^2
=-\frac{1+\|x\|^2}{a}\,(n\cdot u-c).
\]
Both scalar factors outside the minus sign are positive. Thus the cap signs transfer exactly to ordinary open-ball signs. The certificate stores the ball data explicitly, not just this conversion rule.

## 3. Complete exact verification

The construction replay confirms all of the following with rational arithmetic:
* 22 distinct rational unit sphere points (21 sites plus the common pole), and 21 distinct rational physical sites.
* All 49 ordered pairs \((i,j)\) occur exactly once, with the required C index \(4(i+j)\bmod7\); each witness contains precisely one A, B, and C label.
* 1,029 strict sphere cap-site signs, 49 strict exterior pole signs.
* The Householder/sphere-chart conversion and its exact power identity at all 1,029 physical site/witness pairs.
* Strictly positive squared radius for every one of the 49 balls, and the **direct** 1,029 strict ordinary squared-distance power signs, 147 negative at selected sites and 882 positive at all outsiders.

The smallest exact positive magnitude of a cap-site slack is
\[
40402681056141290058679391/701827668830910520330000000000
> 5.7\cdot10^{-5}.
\]
The smallest strict pole slack is
\[
466349463459432042553347089/1461849707193223747610000000000
>3.1\cdot10^{-4}.
\]
The smallest magnitude of a direct ordinary-ball power sign is
\[
1393405952576755267411983422398356465767690736686467301861475634301/
30142362330182252432282871529544553023157261565436250000000000000000
>4.6\cdot10^{-5}.
\]
The minimum squared radius exceeds \(0.38\). The largest numerator/denominator bit length of the physical rational site coordinates is 103, and that of ordinary centers/squared radii is 203.

Two independent certificate-only verification scripts are supplied. check.py uses exact Python Fraction, independently re-derives the rational Householder conversion and all physical ball formulas and directly evaluates every ordinary squared power; it does not import numerical optimization libraries or run the construction. check-bigint.js uses independent integer homogeneous arithmetic: common denominators for each physical point and each ball center, cross-multiplied squared differences and radius², and independently verifies the direct signs, without rational Fraction or sphere-to-ball conversion. It also verifies sphere and cap/pole signs from homogeneous integer rows and all indices. The full certificate is the only input of either checker.

construct.py is provided separately for provenance. It uses numerical LP just to re-find rational coefficients at the fixed rounded stock, then exact rational validation. The result and its mathematical validity do not depend on being able to reproduce that heuristic optimization.

## 4. Scope and robustness

This result closes the particular *free* seven-label cyclic Latin ball roster at its full 49 requests. It does not assert that every Latin square of order seven admits all requests, that every larger cyclic order does, or that additional line/circle/other geometric constraints can be imposed. Those structure-specific obstructions remain valid because this freely constructed stock is not constrained by them.

All inequalities are strict. In particular the certificate is stable under sufficiently small independent perturbations of the physical sites with the ordinary witnesses held fixed. One may obtain an explicit perturbation bound from the exact minimum power margin and the maximum distance from a site to a ball center using \(|\Delta(\|x-b\|^2-R^2)|\le2\|x-b\|\|\Delta x\|+\|\Delta x\|^2\). No stability or generic perturbation is needed for the primary existence theorem.
