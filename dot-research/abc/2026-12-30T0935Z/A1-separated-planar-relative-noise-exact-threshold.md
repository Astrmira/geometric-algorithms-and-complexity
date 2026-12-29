# A1 separated planar hidden-query relative noise: exact transition at 2 sin 50 degrees

## Main theorem and precise tie convention

This sharpens the companion result \`A1-separated-relative-noise-exact-call-low-dimensional.md\`, using its 160-degree three-site adaptive lower construction (now with exact equality control) and a new possible-winner and angular analysis for the upper direction.

Model: a finite nonempty known site bank \(P\subset\Omega\subset\mathbb R^2\), pairwise separated by at least \(h>0\), covers the bounded convex query region \(\Omega\) to distance \(h\). A hidden query \(q\in\Omega\) is to return its nearest site; exact probes are scalar Euclidean distances to actual sites. Arbitrary adaptive noisy readings obey \(|s-r|\le\varepsilon r\), with \(0<\varepsilon<1\). Unlimited noisy calls and exact geometric computation are allowed. Ties use a fixed deterministic **total priority of site labels**, as in the usual fixed-tie-order navigation model. Write
\[
 \rho_0=2\sin50^\circ=2\cos40^\circ,\qquad
 \beta_0=\rho_0^2,\qquad
 \varepsilon_0=\frac{\rho_0-1}{\rho_0+1}
       =0.210138312730603\ldots.
\]
Then the worst-case hard cap on exact calls is:
\[
 \boxed{\begin{array}{c|c}
 0<\varepsilon<\varepsilon_0 & 2\\
 \varepsilon_0<\varepsilon<1 & 3 .
 \end{array}}
\]
At \(\varepsilon=\varepsilon_0\), the hard cap is **three** for the ordinary worst-case model including ties and a fixed total label priority (assign the center site the least preferred label). For the strict unique-nearest variant, the hard cap is instead **two** at equality: the upper proof shows that any putative bad mirror at the cutoff would necessarily have an actual nearest tie. If an unconventional coordinate-dependent tie rule rather than a total site-label priority is imposed and central-lowest priority cannot be arranged, the threshold-boundary lower claim is limited to the stated conventional rule; both strict sides are independent of it. The upper proof for the strict side works with any fixed site priority.

This is an exact noise threshold for a specific information-theoretic nearest-site problem, not a running-time bound on finding the appropriate probes or a guarantee under additive noise, changing data, or other distance functions.

## 1. Preliminaries: use possible winners, not only interval survivors

Scale \(h=1\). A common noisy transcript between two distinct compatible query positions implies that at every site the two true distances have ratio at most \(\rho=(1+\varepsilon)/(1-\varepsilon)\) in either direction. A zero distance forces a zero noisy value and uniquely identifies the actual site; handle it without exact probes.

Read every site noisily once. Let \(F\) be the intersection of their closed distance annuli and the finite union of closed unit balls about sites. We do not need membership in the known \(\Omega\): every actual hidden query belongs to \(F\), and every point in \(F\) is within distance one of some site. Define the **possible-winner inventory**
\[
 S=\{p\in P:\exists q'\in F\text{ with }p
       \text{ a co-minimizer of distance over }P\}.
\]
In particular every possible winning label for a compatible query belongs to \(S\); the use of co-minimizers is safe at ties. Every element of \(S\) has a witness query in \(F\) where its distance is at most one. This is an ordinary finite plane geometry feasibility test: for each site intersect its closed Voronoi region (linear inequalities), its unit ball, and all certified annuli. Intersections and sign cells of finitely many lines and circles decide nonemptiness using exact real geometry. No further information about the true query is needed. The result concerns a hard cap on exact calls, so no preprocessing complexity bound is claimed.

For any compatible \(q\in F\) with nearest distance \(R\in(0,1]\), each \(p\in S\) has a witness \(q_p\in F\) with distance at most one and also at most its distance to the actual nearest site of \(q\). Thus
\[
 R\le\|q-p\|\le\min\{\rho,\rho^2R\}.
\tag{1}
\]
Both upper bounds use only valid ratios of distances across the same received transcript. This extra \(\rho\) bound is why using actual possible winners matters.

If \(|S|\le2\), read their distances exactly as necessary and return the nearest label. Otherwise choose a closest pair \(A,B\in S\), and read both of their exact distances. These determine at most two points which are reflections of one another in line \(AB\). Discard any not in \(F\); if both remain with the same nearest label, return it. We prove that, for \(\rho<\rho_0\), the remaining reflected pair cannot have different winning labels.

Suppose a bad pair exists. If both nearest labels belong to the two probes, equal probe distances and the fixed tie priority imply the same label. Hence at least one of the bad pair has a winning site \(C\in S\setminus\{A,B\}\); choose that position as \(q\), and write \(R=\|q-C\|\in(0,1]\), with \(q'\) the reflected query. In centered probe coordinates
\[
 A=(-a/2,0),\quad B=(a/2,0),\quad q=(x,y),\quad C=(w,z),\quad a\ge1.
\]
Put \(\beta=\rho^2\le\beta_0\). By (1), squared probe-distance difference implies
\[
 |x|\le\frac{u(R)}{a},\quad
 u(R)=\frac{\min(\beta R,\rho)^2-R^2}{2}
 \le \frac{\beta-1/\beta}{2}<1.
\tag{2}
\]
The maximum occurs at \(R=1/\rho\); on the first branch \(u\) increases quadratically and on the second it decreases. The last inequality follows from \(\beta\le\beta_0<47/20<1+\sqrt2\). Thus \(|x|\le a\). Since \(C\) is nearest, the compatible response to its distance on \(q'\) satisfies
\[
 4|yz|\le(\beta-1)R^2.
\tag{3}
\]

## 2. If the winning site projects between the probes, there is no bad mirror

For \(|w|\le a/2\), the distance from \(C\) to the nearer probe, which is at least \(a\), implies \(|z|\ge\sqrt3 a/2\). As \(|x|\le a\), the nearer probe to \(q\) has horizontal difference at most \(a/2\), and its distance is at least \(R\). Hence \(|y|\ge\sqrt{(R^2-a^2/4)_+}\). Also \(|y|\ge |z|-R\), because \(C\) is at distance \(R\).

If \(R\le a\le\sqrt3R\), the product of the first bounds gives
\[
 (4|yz|)^2\ge 12a^2(R^2-a^2/4)\ge9 R^4,
\]
since \(a^2/R^2\in[1,3]\) and the concave quadratic \(k(1-k/4)\) has minimum \(3/4\) there. If \(a\ge\sqrt3R\), then \(|z|\ge3R/2\) and \(|y|\ge R/2\), so \(4|yz|\ge3R^2\) again. These cases cover all \(a\) because \(a\ge1\ge R\). This contradicts (3), since \(\beta_0<4\). The argument includes equality at the final threshold.

## 3. Outside-winning geometry gives a one-variable angle constraint

Otherwise orient horizontally so that \(w>a/2\) (swap probes if necessary), and reflect vertically so that \(z\ge0\). Now put the polar origin at \(B\), not at the midpoint. The other probe \(A\) has direction \(180^\circ\), radius \(a\ge1\); \(C\) has positive horizontal coordinate \(L=w-a/2>0\), direction \(0\le\psi<90^\circ\), radius at least \(a\ge1\) by closest-pair choice. Let \(q\) have polar radius \(s'\) and direction \(\phi\); its reflected query \(q'\) has direction \(-\phi\).

Because \(A\in S\), choose a witness \(q_A\in F\) where \(A\) is a co-minimizer. Let \(q_A\) have radius \(t'\) about \(B\) and direction \(\chi\). Denote its nearest distance by \(R_A=\|q_A-A\|\le1\). Set
\[
 s=\min(1,s'),\quad t=\min(1,t').
\]
Both \(R\le s\) and \(R_A\le t\). The triangle inequality and site separation imply \(s,t\ge1/2\): for example \(1\le\|B-C\|\le s'+R\le2s'\). The directions are well-defined because these radii are positive.

### 3.1 Angular inequalities from the common transcript

Define the angle functions
\[
 \alpha(v)=\arccos\frac1{2v},\qquad
 \gamma(v)=\arccos\frac{1-(\beta_0-1)v^2}{2v},
 \qquad 1/2\le v\le1.
\]
Here and below degree notation is for geometric angle comparisons; derivatives of angles are in radians. Both functions increase, \(\alpha(v)\le60^\circ\), and \(\alpha(v)\le\gamma(v)\le100^\circ\).

We use the following elementary radius-clamping observation. A point of radius \(k\ge1\) about \(B\) and a query of actual radius \(v'\) with clamped \(v=\min(1,v')\), angular separation \(\omega\), have squared distance at least \(1+v^2-2v\cos\omega\). For \(v'\le1\) this follows by increasing \(k\ge1\) in \(k^2+v'^2-2kv'\cos\omega\); for \(v'\ge1,k\ge1\), use \((k-v')^2+2kv'(1-\cos\omega)\ge2(1-\cos\omega)\).

Apply this to \(q,C\) and \(q',C\). The former distance is at most \(s\), so their smaller circular angular difference is at most \(\alpha(s)\). Hence choose the representative \(\phi\in[\psi-\alpha(s),\psi+\alpha(s)]\subset[-60^\circ,150^\circ]\). The latter distance is at most \(\rho R\le\rho_0 s\), so its angular difference is at most \(\gamma(s)\). Therefore \(|\phi+\psi|\le\gamma(s)\) in the ordinary real-angle sense: the sum lies in \([-60^\circ,240^\circ]\) and cannot wrap into the allowed arc starting at \(260^\circ\). If \(\phi\ge0\), this gives \(|\phi|+\psi\le\gamma(s)\); if \(\phi<0\), the original near-\(C\) bound gives \(|\phi|+\psi\le\alpha(s)\le\gamma(s)\). In both cases we also have \(|\phi|-\psi\le\alpha(s)\). Thus
\[
 |\phi|+\psi\le\gamma(s),\qquad
 |\phi|-\psi\le\alpha(s),\qquad
 |\phi|\le80^\circ.
\tag{4}
\]
For \(\rho<\rho_0\), the first inequality is strict, since the reflected distance bound is strict and \(\alpha(s)<\gamma(s)\).

Since \(A\) has radius at least one and \(\cos|\phi|>0\), the common report at \(A\) gives
\[
 1+s^2+2s\cos|\phi|\le\|q-A\|^2\le\beta_0 t^2.
\]
In particular
\[
 t^2>(1+s^2)/\beta_0,\qquad
 |\phi|\ge\Phi(s,t):=
 \arccos\{(\beta_0 t^2-1-s^2)/(2s)\},
\tag{5}
\]
where the latter lower angle is taken to be zero if the cosine upper bound is at least 1. The strict first inequality uses \(\cos|\phi|>0\) even when \(\rho=\rho_0\).

The direction \(\chi\) of \(q_A\) is within \(\alpha(t)\) of the \(A\) direction \(180^\circ\), by its nearest distance at most \(t\). Its smaller circular angular distance to \(C\) is consequently at least \(180^\circ-\alpha(t)-\psi\) by the triangle inequality on the direction circle. But its distance to \(C\) is at most \(\rho R\le\rho_0 s\) by the common report at \(C\). Radius-clamping therefore bounds that angular distance from above by
\[
 \Gamma(s,t)=\arccos\{(1+t^2-\beta_0 s^2)/(2t)\},
\tag{6}
\]
if the cosine expression is in \([-1,1]\); out-of-range cases mean either impossible or vacuous as usual. Combining with (4)–(5) yields the necessary inequality
\[
 \boxed{\Phi(s,t)+180^\circ-\alpha(t)-\Gamma(s,t)\le\gamma(s).}
\tag{7}
\]
For \(\rho<\rho_0\) the inequality is strict. We will show (7) impossible unless \(s=t=1\) and all its limiting angle inequalities are equalities.

## 4. Exact reduction to the common unit-radius fibre, t=1

First take \(s\le\rho_0-1<27/50\). The distance upper bound \(D=\rho_0 s\) for \(q_A\) to \(C\) has \(D^2<3/4\). Using the radius-clamping observation, the angular difference of \(q_A\) and \(C\) is bounded by the angular difference of vectors of lengths \(t,1\) at distance at most \(D\); any nonnegative ray with such a point must form angle less than \(90^\circ\) with the unit site, and its perpendicular distance is the sine of that angle. Thus the angular difference is at most \(\arcsin D<60^\circ\). Since \(\alpha(t)\le60^\circ\), we obtain \(\psi>60^\circ\). But \(\gamma(s)<60^\circ\) (its defining cosine exceeds \(1/2\) already at \(27/50\)), contradicting (4). For these small \(s\) no arccos derivative or assumption about (6)'s range is needed.

For \(s>\rho_0-1\), the cosine upper bound \((\beta_0 t^2-1-s^2)/(2s)\) is strictly below one even at \(t=1\), and by (5) is positive at the alleged feasible \(t\). So \(\Phi\) is differentiable all the way from that \(t\) up to 1. Throughout this interval (5) gives \(t^2>(1+s^2)/\beta_0\), and in particular \(t>2/3\).

Let \(c=(1+t^2-\beta_0s^2)/(2t)\), the argument of the arccos in (6). We have \(-3/4<c<3/4\) for \(t\in[2/3,1]\), \(s\in[1/2,1]\). For the upper bound \(c\le(t^2+17/40)/(2t)\), a convex function of \(t\) whose two endpoint values on that interval are below \(3/4\), using \(\beta_0>23/10\). For the lower bound \(c\ge(t^2-27/20)/(2t)\), an increasing function whose value at \(2/3\) exceeds \(-3/4\), using \(\beta_0<47/20\). Thus \(\Gamma\) is differentiable and \(\sin\Gamma>\sqrt7/4\).

Differentiate in radians with \(s\) fixed. Equation (5) implies
\[
 \partial_t\Phi
 =-\frac{\beta_0 t}{s\sqrt{1-((\beta_0t^2-1-s^2)/(2s))^2}}
 \le -\frac{\beta_0t}{s}
 <-\sqrt{2\beta_0}.
\]
On the other hand
\[
 -\partial_t\Gamma
 =\frac{t^2+\beta_0s^2-1}{2t^2\sin\Gamma}
 \le\frac{\beta_0s^2}{2t^2\sin\Gamma}
 <\frac{\beta_0^2}{\sqrt7}
 <\sqrt{2\beta_0}.
\]
The last inequality follows from \(\beta_0^3<14\). Also \(\partial_t\alpha>0\). Consequently the expression \(\Phi(s,t)+180^\circ-\alpha(t)-\Gamma(s,t)\) is strictly decreasing with \(t\) from the putative feasible \(t\) to 1. Its minimum there occurs at 1. Thus (7) implies
\[
 F(s):=\phi_0(s)+120^\circ-G(s)-\gamma(s)\le0,
\tag{8}
\]
where
\[
 \phi_0(s)=\arccos\frac{\beta_0-1-s^2}{2s},\qquad
 G(s)=\arccos(1-\beta_0 s^2/2).
\]
If \(t<1\), inequality (8) is strict. These formulas are defined for the current \(s\in(\rho_0-1,1]\).

## 5. Rigorous univariate interval proof

The key claim is \(F(s)>0\) for \(\rho_0-1<s<1\), and \(F(1)=0\). All three functions \(\phi_0,G,\gamma\) are strictly increasing on the relevant interval. This follows directly from their decreasing arccos arguments.

For the first part, the following disjoint interval bounds use only \(\beta_0\in(23/10,47/20)\), monotonicity of the three angles, and elementary rational sine bounds:
\[
\begin{array}{c|c|c|c|c}
 s\text{ interval}&\phi_0(s)\text{ lower}&\gamma(s)\text{ upper}&G(s)\text{ upper}&F(s)\text{ sign}\\\hline
 (\rho_0-1,3/5]&0&65^\circ&55^\circ&>0\\
 [3/5,7/10]&30^\circ&80^\circ&70^\circ&>0\\
 [7/10,4/5]&50^\circ&90^\circ&80^\circ&>0\\
 [4/5,17/20]&60^\circ&90^\circ&85^\circ&>0\\
 [17/20,9/10]&65^\circ&95^\circ&90^\circ&>0
\end{array}
\]
All bounds other than the first row's zero are strict. The first two rows' angle sums equal the lower left side only at the displayed nonattained bounds, which is why the strict inequalities matter.

For transparency, each angle comparison in the table can be made without numerical inverse trigonometric evaluations. Define the conservative cosine expressions
\[
 \begin{aligned}
 C_\phi(s)&=(27/20-s^2)/(2s),\\
 C_\gamma(s)&=(1-(27/20)s^2)/(2s),\\
 C_G(s)&=1-(47/20)s^2/2.
 \end{aligned}
\]
The true \(\cos\phi_0\) is strictly below \(C_\phi\), while the true \(\cos\gamma,\cos G\) are strictly above their corresponding expressions. Comparing each appropriate endpoint with the displayed angle cosine establishes the table. The only nontrivial small margins are \(C_\gamma(3/5)>\cos65^\circ\) and \(C_G(3/5)>\cos55^\circ\), both certified by the alternating upper \(\sin x\le x-x^3/6+x^5/120\) at rational \(x=\theta(22/7)/180\) for \(\theta=25^\circ,35^\circ\), respectively. For the lower comparisons \(\cos65^\circ=\sin25^\circ\) and \(-\cos95^\circ=\sin5^\circ\), use the alternating lower \(\sin x\ge x-x^3/6\) at the rational \(x=\theta/60\), using \(3<\pi\). For \(\cos50^\circ=\sin40^\circ\), \(\rho_0<31/20\) from the algebraic root equation \(\rho_0^3-3\rho_0+1=0\) gives \(\cos50^\circ>\sqrt{1-(31/40)^2}\). Cosines at \(80^\circ\), \(85^\circ\), and \(70^\circ\) can be bounded by the same sine polynomials (or just \(\sin x<x\)). All these rational inequalities are replayed exactly in the companion script.

For \(9/10\le s\le1\), the argument of \(\phi_0\) is positive and at most \(3/10\). Hence \(\sin\phi_0>19/20\). In radians,
\[
 \phi_0'(s)=\frac{\beta_0-1+s^2}{2s^2\sin\phi_0}
 \le\frac{47/20}{2(9/10)^2(19/20)}
 <(23/10)(9/10)\le G'(s),
\]
where \(G'(s)=\beta_0s/\sin G(s)\ge\beta_0 s\). Since \(\gamma'(s)>0\), \(F\) is strictly decreasing over this final interval. At \(s=1\), \(\beta_0=4\cos^240^\circ\) gives \(\phi_0(1)=80^\circ\), \(G(1)=\gamma(1)=100^\circ\); hence \(F(1)=80+120-100-100=0\) exactly. This proves the claim, including the limiting endpoint.

Equations (7)–(8) are therefore impossible for any \(s<1\) or \(t<1\). For \(s=t=1\) their required strict inequality at \(\rho<\rho_0\) is also impossible. This completes the two-exact-call upper bound below the threshold.

### What occurs at exact threshold?

At \(\rho=\rho_0\), a surviving bad reflection requires equality throughout the preceding necessary angle constraints: \(s=t=1\), \(\Phi(1,1)=80^\circ\), \(\gamma(1)=100^\circ\), \(\alpha(1)=60^\circ\). Equations (4)–(5) force \(|\phi|=80^\circ,\psi=20^\circ\), and \(\phi>0\) because a negative \(\phi\) would have \(|\phi|+\psi\le60^\circ\). The winner \(C\) and true query \(q\) therefore subtend angle \(60^\circ\) at \(B\), and their radii \(b,s'\) are each at least one. Thus
\[
 R^2=\|q-C\|^2=(b-s')^2+bs'\ge1.
\]
Since \(R\le1\), this requires \(b=s'=R=1\). In particular the queried site \(B\) is tied with \(C\) for nearest to \(q\). Therefore the exact boundary upper proof works in the variant requiring unique true nearest labels (one may restrict candidate query positions to that variant rather than including tied extraneous alternatives). No assertion is made that every possible tied configuration behaves the same.

## 6. Sharp lower bound, including the ordinary fixed-priority boundary

For \(\rho>\rho_0\), the companion six-query \(160^\circ\) construction has strictly unique winning labels and common noisy reports for all queries. Both reflected chord partners are included; the adaptive first-response branch table proves that no algorithm with hard cap two can solve all queries. This remains valid with a zero-error randomized algorithm by averaging over a finite common-transcript query law. Three exact calls suffice from the general dimension-two affine-basis theorem (if the bank is lower-dimensional, even fewer suffice).

For completeness at equality, take the geometric limiting configuration exactly, without the positive-angle perturbation. Put \(\zeta=e^{i20^\circ}\),
\[
 p_0=0,\qquad p_1=1,\qquad p_2=\zeta^8;
\quad q_1=\zeta^3,\quad q_2=\zeta^5,\quad q'=\zeta^{13},
\]
\[
 q_{0a}=1+\zeta^8-\zeta^3,\qquad
 q_{0b}=1+\zeta^8-\zeta^5.
\]
The two radial reflected queries now coincide at \(q'\), and there are five distinct actual query positions. Their squared distance table to the three sites is exactly
\[
\begin{array}{c|ccc}
 &p_0&p_1&p_2\\\hline
 q_1&1&1&\beta_0\\
 q_2&1&\beta_0&1\\
 q'&1&\beta_0&\beta_0\\
 q_{0a}&\kappa^2&\beta_0&1\\
 q_{0b}&\kappa^2&1&\beta_0
\end{array}
\qquad \kappa=2\sin20^\circ<1.
\]
All sites and queries are inside the central closed unit disk and site separation is at least one, so their convex hull is covered. The outer sitewise distance ratio is exactly \(\rho_0\); the central ratio \(1/\kappa<\rho_0\) was proved in the companion note. Thus a common noisy transcript exists at the exact threshold (at outer sites the intervals touch).

In the ordinary fixed total label-priority model, assign the central site's label the least preference of the three. Then \(q_1\) wins \(p_1\), \(q_2\) wins \(p_2\), and the other three actual queries uniquely win \(p_0\). The same fully adaptive branch table applies:
\[
\begin{array}{c|c|c|c}
 \text{first}&\text{first exact distance}&\text{second}&\text{indistinguishable pair}\\\hline
 p_0&1&p_1&q_2,q'\\
 p_0&1&p_2&q_1,q'\\
 p_1&\rho_0&p_0&q_2,q'\\
 p_1&\rho_0&p_2&q_2,q_{0a}\\
 p_2&\rho_0&p_0&q_1,q'\\
 p_2&\rho_0&p_1&q_1,q_{0b}
\end{array}
\]
Each listed pair has different nearest labels under that priority, identical first exact value for the two possible second choices, and the same second exact reading. Hence at the exact threshold a hard cap two is impossible in this fixed-priority worst-case sense. Unlike the strict lower construction, this exact boundary example deliberately uses ties. If ties are prohibited the previous upper gives two instead, and the main chapter's two-call lower bound persists by monotonicity of noise.

## 7. Independent exact controls

The companion standalone replay gives:
- 30 exact rational scalar inequalities for the angle-parameter domain, monotonic-in-\(t\) derivative comparison (including \(\beta_0^3<14\)), all piecewise angle bounds, the final derivative domination, and the root bracket.
- Exact arithmetic in the cyclotomic ring \(\mathbb Z[\zeta]\) with \(\zeta^6-\zeta^3+1=0\), no floating point: all 15 boundary squared-distance identities and the polynomial for \(\beta_0\), plus 24 checks of the fixed-priority adaptive branch responses/winners. The table symbols correspond to ordered scalars \(0<\kappa^2<1<\beta_0\), as proved analytically.
- 96 rational physical site banks (unit and unequal outer radii), 51,152 actual compatible-coverage mirror/witness query triples with an outsider winner and a possible far probe winner, and 153,456 literal exact checks. Every candidate bad triple has a sitewise squared-relative range above the exact rational lower bracket for \(\beta_0\). These checks do not assume all possible winners have equal radius, nor that the far probe witness has the same query radius. In this finite test each query is actually covered by a radius-one site and the probes form a closest pair. The analytic proof covers the full continuum and also the case of more sites. The earlier eight rational strict-winner banks approach the threshold from above and independently verify the adaptive three-call lower construction.

The key improvement over the previous upper bounds is the true possible-winner witness \(q_A\) and its angle restrictions, not additional generic annulus estimates. The argument closes the planar relative-error transition in the exact model stated above.
