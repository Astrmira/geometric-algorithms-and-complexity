# A hybrid guard motif refutes the proposed sparse-contamination threshold

**Theorem (lower only in this packet).** Let iid points in the plane be sampled from the unit-circle uniform arclength law with probability \(1-n^{-\gamma}\) and the uniform solid unit disk with probability \(n^{-\gamma}\), for fixed \(0<\gamma<1\). Let \(E(P_n)\) be the minimal number of arbitrary adaptive SPD ellipse shapes to select every unordered pair strictly. Put \(c=(4-\gamma)/3\). Then
\[
 \Pr\{E(P_n)\ge c_0 n^{(4-\gamma)/3}\}\to1,
 \qquad \mathbb E E(P_n)\ge c_1 n^{(4-\gamma)/3}.
\]
Constants may depend on \(\gamma\). No shape spectral bound or restricted-center assumption is imposed.

**Explicit conjecture correction.** The earlier conjecture C4 in c4_shape_spectroscopy_conjectures_20261231.md predicted exponent \(\max(6/5,(4-2\gamma)/3)\), with critical contamination exponent \(\gamma=1/5\). This theorem **refutes that prediction for every \(0<\gamma<2/5\)**: \((4-\gamma)/3\) strictly exceeds both 6/5 and \((4-2\gamma)/3\) there. The reason is the physical ability of **one boundary-neighbor guard and one interior mid-chord guard** to constrain a shape, not two interior guards. We preserve the original prediction only as a falsified historical conjecture; it must not be repeated as an open candidate consistent with evidence. A critical value \(2/5\) is suggested by this lower and the previously proved pure-boundary lower 6/5, but this packet alone does not establish a matching upper or a sharp phase diagram.

## 1. Real asymmetric hybrid guards

Choose two small, separated arcs of the unit circle around left and right opposite points \((-1,0),(1,0)\). For \(p,q\) on those arcs respectively, use chord coordinates \(p=(0,0),q=(L,0)\), where L is bounded above and below by positive constants. Choose the normal \(Y\) upwards near the reference horizontal chord. A boundary guard \(s\) just forward (counterclockwise) from p along the circle at arclength distance in \([g/2,g]\), for small \(g>0\), obeys
\[
 -C g\le Y_s\le-c_2 g,\quad |X_s|\le Cg,\quad
 |X_s(L-X_s)/Y_s|\le C.
 \tag{1}
\]
The first normal component bound holds by transversality of the boundary tangent at p to all these chords, and the last follows by bounded L. This is a near-endpoint guard on the negative side, not a mid-chord guard.

An interior positive-side guard \(r\) at \(X_r\in[L/3,2L/3]\), \(Y_r\in[r_0/2,r_0]\) lies in the disk, and its region has area \(\Theta(r_0)\) for small \(r_0\). Suppose \(0<r_0\le g\).

Given any actual ellipse selecting p,q strictly and excluding r,s, replace it by a nested same-shape subellipse putting p,q on the boundary (shape-square-root disks, shrink to farther chosen point then homothetically about that boundary point until the other meets the boundary; the subdisks are nested and outsiders stay outside). In chord coordinates it has equation
\[
 F(X,Y)=aX(X-L)+(B_0+2uX)Y+dY^2,\quad
 \begin{pmatrix}a&u\\u&d\end{pmatrix}\succ0.
\]
Because \(F(r),F(s)>0\), division by the opposite-sign Y coordinates gives
\[
 B_0+2uX_r>c_3 a/r_0-d r_0,\qquad
 B_0+2uX_s<C a+Cdg ,
\]
by (1) and the positive lower bound on \(X_r(L-X_r)\). Subtract, bound \(|X_r-X_s|\), and absorb \(Ca\) into \(c_3 a/(2r_0)\) for sufficiently small \(r_0\). Thus
\[
 a\le C r_0 |u|+C d r_0(r_0+g).
\]
Positive definiteness \(|u|\le\sqrt{ad}\) and \(r_0\le g\) give \(a/d\le C' r_0 g\) by solving a quadratic in \(\sqrt{a/d}\). The major-axis angle relative to the chord obeys \(\sin^2\beta\le a/d\) by the eigenvalue Rayleigh quotients. Hence
\[
 |\beta|\le C''\sqrt{r_0 g}\pmod\pi.              \tag{2}
\]
Every actual shape selecting the pair is subject to this constraint, regardless of other stock points or freely chosen position and radius. This is what the discarded two-interior-guard heuristic missed.

## 2. Independent roles; the critical hybrid scale

With probability tending to one the mixture has at least a fixed positive multiple of n circle observations and at least a fixed positive multiple of \(n^{1-\gamma}\) interior observations (binomial concentration). Conditional on the component labels, the location samples in each component are independent with their respective uniform laws. Choose from them three disjoint boundary role groups of size \(\lfloor n/10\rfloor\) for left endpoint p, right endpoint q, and near-p guard s, and an interior role group of size \(\lfloor n^{1-\gamma}/2\rfloor\) for r. Work conditionally with these deterministic sizes, ignoring other samples. Their union is a subset of the full stock.

Set \(c=(4-\gamma)/3\in(1,4/3)\), \(h=n^{-c}\), \(g=n^{-1}\), \(r_0=h^2/g=n^{1-2c}\). Then \(r_0\le g\), \(r_0<h<g\) for large n. Partition a fixed sufficiently small chord-angle interval around the reference horizontal direction into \(B=\Theta(h^{-1})\) disjoint bins of width h. A labeled tuple is a witness in a bin when p,q belong to their separated arcs, their chord angle lies in that bin, s belongs to the forward arc at arclength \([g/2,g]\) from p, and r lies in the positive-side middle-third band of section 1.

Conditional on p in a fixed smaller left arc, its angle with q changes with the q-arclength variable at a rate bounded above and below by positive constants. Choose a common small angle interval traversed by the q arc for all these p. Hence each chord bin has event probability \(\Theta(h)\), with an upper bound uniform for all permitted p. The conditional s-guard probability is \(\Theta(g)\) and conditional r-guard probability \(\Theta(r_0)\), uniformly in endpoints. Therefore the expected witness count \(Z_I\) in one bin is
\[
 \mathbb E Z_I=\Theta(n^3 n^{1-\gamma} h g r_0)
             =\Theta(n^{4-\gamma}h^3)=\Theta(1). \tag{3}
\]

## 3. Same-bin second moment retains the power despite common near-endpoint guards

In two tuples let \(E=0,1,2\) be common endpoint labels, \(S=0,1\) common boundary-guard label, and \(R=0,1\) common interior-guard label, only within their own role groups. At most
\(C n^{8-2\gamma-E-S-(1-\gamma)R}\) ordered pairs have those overlaps. Conditional on all endpoints, the distinct guard observations cost
\(O(g^{2-S}r_0^{2-R})\). Multiplying by label counts, the remaining polynomial exponent is
\[
 2c-E+(2-c)R,                                 \tag{4}
\]
because \(\gamma=4-3c\). This expression is independent of S (the boundary guard group size and strip width exactly compensate).

If E=1, condition on the shared endpoint; the two other endpoints independently satisfy the same angular bin, so endpoint event costs \(O(h^2)\). Thus (4) becomes exponent \(-1+(2-c)R<0\). If E=2 the common chord costs \(O(h)\), giving exponent \(c-2+(2-c)R\le0\), including identical tuples. If E=0 and R=1, a shared interior guard near both midpoint-angle-bin chord lines forces their left-endpoint normal projections within \(O(r_0+h)=O(h)\). Since the left arc is everywhere transverse to the bin normal, the second left endpoint given the first chord then costs \(O(h)\); with the two angular restrictions, the endpoint event costs \(O(h^3)\). The exponent is \(2-2c<0\). If E=0,R=0,S=1, the common boundary guard is within \(O(g)\) arclength of both left endpoints, forcing the second left endpoint within \(O(g)\) of the first; the two angle constraints still cost \(O(h^2)\). The exponent is \(-1\). These exhaust overlaps except E=R=S=0, where the two tuples are independent and contribute at most \((\mathbb EZ_I)^2\).

All listed exponents are nonpositive, so \(\mathbb E Z_I^2=O(1)\) uniformly. Cauchy–Schwarz and (3) imply \(\Pr(Z_I>0)\ge c_4>0\) uniformly over full bins, and hence the number W of occupied angle bins has \(\mathbb E W=\Omega(B)\).

## 4. Occupied-bin concentration

Let \(D_a\) be all-bin witness count involving observation a. Replacing one observation by an independent copy changes W by at most \(D_a+D'_a\). Thus \(\operatorname{Var}W\le2\sum_a\mathbb E D_a^2\) by Efron–Stein. The latter counts ordered witness pairs with at least one common label, weighted by at most four. Ignore angle-bin conditions in this count; each actual tuple has only one angle bin, so no extra factor \(B^2\) enters.

For \(E\ge1\), the baseline bound (4) already suffices, with excess over the polynomial exponent \(2c\) of \(B^2\) equal to \(-E+(2-c)R<0\) since \(c>1\).

For \(E=0,S=1\), condition first on the common boundary guard. Then both independent left endpoints are required to be on the arc at distance \(O(g)\) before it, paying \(O(g^2)\) instead of just one conditional \(O(g)\) guard factor. Conditional on all endpoints the distinct interior guards still cost \(O(r_0^{2-R})\). This saves one additional g beyond (4), giving excess over \(2c\) equal to \((2-c)R-1<0\).

For \(E=0,S=0,R=1\), condition first on the shared interior guard \(z\). For its witness chord event, it must be in a fixed middle region between the separated endpoint arcs, otherwise the event is impossible. Conditional on a permitted p and such z, the signed distance of z to the chord line through p,q as a function of q-arclength has derivative bounded away from zero on sufficiently small endpoint arcs. To check: it is \(\det(q-p,z-p)/|q-p|\); for reference endpoints and any reference middle-third z on the chord its derivative is \(-\tau T_q\cdot N\) with \(\tau\in[1/3,2/3]\), nonzero. Compactness and the small neighborhoods extend this to a fixed thickened middle region containing all possible guard locations and to all allowed endpoints. Hence each independent chord costs \(O(r_0)\) to pass within \(r_0\) of z. The two independent chord endpoint pairs pay \(O(r_0^2)\) instead of the single shared conditional guard factor \(O(r_0)\). The distinct boundary guards conditionally cost \(O(g^2)\). Saving one additional \(r_0\) beyond (4) gives excess \(3-3c<0\).

These are every nonzero overlap type, so \(\sum_a\mathbb E D_a^2=o(B^2)\). Chebyshev yields \(W\ge c_5 B\) with probability tending to one. For each occupied bin take one witnessed endpoint pair; (2), \(\sqrt{r_0g}=h\), restricts every actual selecting shape to within \(O(h)\) of its chord direction. Thus each shape selects demands from at most a constant number of different width-h bins. The palette on the role stock, and hence on the full stock, needs \(\Omega(B)=\Omega(n^{(4-\gamma)/3})\) shapes on this event. Monotonicity of pair palette when adding points and the component-count concentration justify the transfer. The expectation lower follows by nonnegativity.

This completes the mathematical refutation of the earlier contamination conjecture. A separate upper-bound analysis is required before a replacement sharp law can be asserted.