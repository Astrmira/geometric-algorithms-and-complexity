# A1 physical-query uncertainty: sharp dimension-only query-batch compression for maximum-volume error ellipsoids

## Status and scope

This is an independent A1 geometric-statistical result, not an unrestricted complexity or quantization result. The existing physical-query radius/reunion results address a **given** query metric or uncertainty set. Here the question is instead how to learn/design the error ellipsoid from randomly sampled exact search trajectories, when the comparison normals are known only through those trajectories. The new theorem is that the number of independent query trajectories determining the fitted ellipsoid is at most the dimension of the symmetric matrix space, irrespective of the lengths of the trajectories. That dimension-only expected out-of-sample certificate rate is necessary up to a universal factor even in a literal rational Euclidean complete navigation graph.

No unknown input formula, algorithmic complexity containment, B2, Q2, or Q7 is involved.

## 1. Physical query model and trajectory certificate

Fix the geometric bank, graph, initial state and deterministic policy. Let the true query be \(q\in\mathbb R^r\). Require that the action at a state can be certified by a finite set of **strict affine query comparisons**; for Euclidean nearest-choice steps, the winner-versus-each-loser comparisons of squared distances are affine. Allow adaptive history-dependent states. Consider a finite exact trajectory at \(q\), and concatenate its comparisons. A comparison has true positive gap \(g>0\) and affine variation \(a^Te\) under a common physical query displacement \(e\). Constant positive-gap comparisons impose no constraint. Otherwise write its normalized normal \(v=a/g\). The list \(\mathcal V(q)\) is the exact trajectory's finite batch of normalized normals. The strictness and finiteness assumptions must hold almost surely for the query theorem; no claim is made at exact ties except via a separately specified tie policy.

Let \(Q\succ0\) and \(E(Q)=\{e:e^T Q^{-1}e\le1\}\). The support function is exactly
\[
\sup_{e\in E(Q)} |a^Te|=\sqrt{a^TQa}.
\]
Thus the simultaneous symmetric margin certificate is
\[
v^TQv\le1\quad\text{for every }v\in\mathcal V(q).
\]
For any fixed scale \(0<s<1\), each comparison in the exact trace remains strictly correct under every common error \(e\in sE(Q)\). Induct on the first possible divergence: initial state coincides; until divergence all history-dependent states, compared alternatives and action certificates coincide with the exact trace, and the strict signs cannot differ. Hence the entire actual action trajectory coincides. This is a physical-query statement, not a Cartesian independent-score-error box.

A certified approximate-choice implementation may use \(s<1/2\): accept an approximate affine comparison only if its signed gap exceeds \(s\sqrt{a^TQa}\), and otherwise compute exactly. Under \(e\in sE(Q)\), any comparison so accepted is correct. If the exact trace satisfies the certificate, its approximate gap is at least \((1-s)\sqrt{a^TQa}>s\sqrt{a^TQa}\), so the exact winner can be certified against all losers without fallback. Constant comparisons need no fallback. Therefore the probability of a query requiring any fallback is bounded by the probability of an unsatisfied trajectory certificate plus the probability that the error leaves the calibrated ellipsoid (assuming an implementation that tests the approximate winner's certificate directly). This does not bound the number of exact calls without a path-length or fallback-cost model. A nonlinear quantizer of data sites, non-affine comparisons, and perturbations of site positions require separate certified remainder bounds.

## 2. Maximum-volume design and support compression

Fix positive guard caps \(w_h^TQw_h\le c_h\) with finite directions spanning \(\mathbb R^r\). These may describe physical range or scaling limits; they are not sampled query constraints. Given \(N\) independent identically distributed query batches \(\mathcal V(q_1),\ldots,\mathcal V(q_N)\), choose
\[
\widehat Q_N=\arg\max_{Q\succ0}\log\det Q:
\quad w_h^TQw_h\le c_h,\qquad v^TQv\le1\quad
(v\in\cup_i\mathcal V(q_i)).
\tag{1}
\]
All comparisons are finite almost surely. Assume usual measurability of the policy and these finite sets. This is maximum ellipsoid volume because \(\operatorname{vol}E(Q)=\operatorname{vol}B_r\sqrt{\det Q}\). It is not automatically optimal for coordinate quantization or bit allocation. For example an equally scaled eigenbasis box of half-width \(s\sqrt{\lambda_j(Q)/r}\) fits \(sE(Q)\), but incurs its own volume penalty.

The spanning guards bound \(\operatorname{tr}Q\), using the strictly positive smallest eigenvalue of \(\sum_h w_hw_h^T\). A sufficiently small positive multiple of the identity gives strict feasibility for all finite constraints. The closure of the feasible PSD region is compact, and the determinant vanishes on its singular boundary. Existence of an SPD maximizer follows by maximizing the continuous determinant over the closure and comparing with the strictly positive strictly feasible determinant. Strict concavity of \(\log\det Q\) on SPD gives uniqueness.

Let \(p=r(r+1)/2\). Slater's condition and the differentiability of the objective give the KKT equality
\[
\widehat Q_N^{-1}
=\sum_{\text{active }h}\mu_h w_hw_h^T+
\sum_{\text{active comparisons }v}\lambda_v vv^T,
\qquad \mu_h,\lambda_v\ge0.
\tag{2}
\]
Conic Carath\éodory in the \(p\)-dimensional real vector space of symmetric matrices reduces this representation to at most \(p\) nonzero coefficients. Indeed, any larger set of generators is linearly dependent; move along one dependence until a coefficient first becomes zero, without changing the sum or making any coefficient negative, and repeat. Hence there is a set of at most \(p\) query indices whose original **entire** batches, together with all fixed guards, have precisely the same optimum. The retained active comparisons still certify (2) and feasibility of the old optimum; the additionally retained comparisons do not alter that certificate. Strict concavity again gives equality of the fitted matrices. This does not say there are only \(p\) geometrically tight comparisons. Duplicates, degenerate supporting configurations and multiple active certificates are allowed.

## 3. Dimension-only exact expected risk and elementary confidence bound

Define the certificate violation risk for an independent fresh query by
\[
R(Q)=\Pr_q\{\exists v\in\mathcal V(q):v^TQv>1\}.
\]
This is the risk of an unsatisfied certificate, not necessarily the actual failure probability for any stochastic error law or a strictly reduced scale \(s<1\). A full-scale certificate violation means some displacement in the full ellipse can reverse that comparison; the entire trace may diverge earlier. The certified guarantee in Section 1 is the direction used here.

For any \(N\ge0\),
\[
\boxed{\mathbb E R(\widehat Q_N)\le \min(1,p/(N+1)).}
\tag{3}
\]
Take \(N+1\) iid query batches and choose one support set (2) of size at most \(p\) for their complete fit. Remove any query not in that support set. The same retained active constraints are still present and certify the same unique optimum on the enlarged feasible set. This optimum obeyed the removed batch, so that removed query is not a violation of its leave-one-out fit. At most \(p\) of the \(N+1\) omissions can be violations. Taking expectations and using exchangeability proves (3); no stable canonical support-set rule or general-position assumption on active certificates is needed. The empty sample is covered by the guards.

An elementary, less sharp but useful high-probability statement for \(N\ge p\), \(0<\varepsilon<1\), is
\[
\boxed{\Pr\{R(\widehat Q_N)>\varepsilon\}\le
\min\left(1,{N\choose p}(1-\varepsilon)^{N-p}\right).}
\tag{4}
\]
Pad a support index set to size exactly \(p\); adding more full training batches cannot change this same fit. For each fixed \(p\)-subset \(I\), condition on its queries. The matrix \(\widehat Q_I\) is then fixed. If its risk exceeds \(\varepsilon\), the probability that every remaining independent query obeys it is at most \((1-\varepsilon)^{N-p}\). If the full fit has risk exceeding \(\varepsilon\), some such \(I\) has the same fit and obeys all the remaining queries. Union bounding proves (4). This is an elementary compression confidence bound, not a claim that the logarithmic factor in this particular tail estimate cannot be improved by stronger scenario techniques.

Neither bound includes the number of comparisons in a trace. Independence is at the level of original queries, not at the level of individual comparisons, which can be arbitrarily dependent inside each exact trajectory. For \(s<1\), the probability of an uncertified fresh query plus the probability that the chosen physical error lies outside \(sE(\widehat Q_N)\) upper-bounds the trajectory failure probability. No independence between those two events is necessary for this union bound.

## 4. Rational sharpness construction: all contacts can really matter

### 4.1 Positive KKT basis

For every \(r\ge2\), let
\[
a={\lceil100r/\sqrt2\rceil\over100r},\qquad
t=1-{1\over2a^2},\qquad
\delta={t\over100r^2}.
\]
These are positive rationals, \(0<t<1/(10r)\) (the mean-value derivative of \(1-1/(2a^2)\) is \(a^{-3}<3\) on the relevant interval). Define \(p\) normalized contact directions
\[
v_i=e_i,\quad v_{ij}=a(e_i+e_j),\quad i<j.
\]
Their outer products form a basis of \(\operatorname{Sym}_r\) because the pair products have independent nonzero off-diagonal entries, and the singleton products are independent diagonal matrices.

Let \(Q_*=(1+t)I-tJ\), where \(J=\mathbf1\mathbf1^T\). Its diagonal is 1, its off-diagonal is \(-t\), and it is SPD since \(1-(r-1)t>0.9\). Every contact evaluates to 1, including \(v_{ij}^TQ_*v_{ij}=2a^2(1-t)=1\).
\[
Q_*^{-1}={1\over1+t}I+kJ,\qquad
k={t\over(1+t)(1-(r-1)t)}>0.
\]
The coefficients of \(Q_*^{-1}\) in the rank-one basis are \(k/a^2\) for the pair directions and \(1/(1+t)-(r-2)k\) for the singleton directions. All are strictly positive: \(1/(1+t)>0.95\), whereas \((r-2)k<1/9\).

Use the fixed guards \(v_\ell^TQv_\ell\le1+\delta\) for each of the \(p\) contacts \(\ell\). For any real contact-coordinate vector \(c\in[1,1+\delta]^p\), the unique symmetric matrix \(Q(c)\) with those contact values has
\[
Q(c)_{ii}=c_i,\quad Q(c)_{ij}={c_{ij}\over2a^2}-{c_i+c_j\over2}.
\]
Its perturbation from \(Q_*\) has maximum entry magnitude at most \(2\delta\), hence operator norm at most \(2r\delta\). Thus \(Q(c)\succ0\) and \(\|Q(c)\|<2\), with smallest eigenvalue above \(1/2\). The inverse difference is at most \(8r\delta\) in operator norm, by the identity \(Q(c)^{-1}-Q_*^{-1}=Q(c)^{-1}(Q_*-Q(c))Q_*^{-1}\) and the bounds \(2\), \(2r\delta\), \(1/0.9\). Every off-diagonal entry therefore remains positive, since \(k\ge t/(1+t)\) and \(8r\delta=.08t/r\). The diagonal entry minus the sum of its off-diagonal entries remains positive as well: the baseline exceeds \(0.95-1/9\), and the error is at most \(r\cdot8r\delta=.08t\). These are exactly the signs needed for the unique rank-one basis coefficients to remain strictly positive.

If some subset \(I\) of contact types appears in training, define \(c_\ell=1\) for seen contacts and \(c_\ell=1+\delta\) for unseen contacts. The resulting \(Q(c)\) satisfies the appropriate contact upper bounds. Its inverse has strictly positive coefficients. Assign them to the active sampled bound for each seen contact and the active guard for each unseen contact. This is a KKT certificate of the unique optimum, even in the presence of other query comparisons that are strictly slack at every such \(Q(c)\). Exactly the missing contact types violate their sampled bounds. In particular all \(p\) distinct batches are necessary to determine the complete fit \(Q_*\); deleting one relaxes its contact value to \(1+\delta\). The one-dimensional version uses \(v_1=1,\ Q_*=1,\ \delta=1/100\) and is immediate.

### 4.2 Literal Euclidean navigation realization (not arbitrary synthetic constraints)

Enumerate the above contacts as \(v_1,\ldots,v_p\). Put a fixed source site \(x_0=0\) and the pair of rational sites
\[
x_j^\pm=z_j\pm v_j/2,\qquad z_j=100j e_1 .
\]
For contact query \(j\) choose rational \(q_j=z_j+v_j/\|v_j\|^2\). Add the safe query \(q_0=x_0\). Use the complete Euclidean navigation graph; at each state choose the globally nearest site including the current site, stop if it is the current site, otherwise move to it. This is strictly navigable to any site target, with a two-state trajectory at most. The certificate uses winner-versus-every-other-site comparisons (not unnecessary loser-versus-loser comparisons of a particular implementation). The contact winner is \(x_j^+\), because
\[
\|q_j-x_j^-\|^2-\|q_j-x_j^+\|^2=2>0;
\]
all unrelated sites are much farther. The normalized affine comparison normal for this pair is \(2(x_j^+-x_j^-)/2=v_j\) (or its negative if the comparison variation uses the opposite sign convention). At the next state the stop uses the same winner certificate.

Each contact vector has norm in \([1,1.02]\), so the winner distance \(d\) is below 1, the query is within 1 of the cluster center, and any unrelated site has distance \(D\ge98\). For any far loser \(y\), by the triangle inequality the corresponding normalized normal has norm at most
\[
{2\|y-x_j^+\|\over D^2-d^2}
\le {2\over D-d}<1/\sqrt2.
\]
Every such comparison is slack at all \(Q(c)\) because \(\|Q(c)\|<2\). The safe query \(q_0\) has unique winner \(x_0\), with every losing site far, so its comparisons are also slack. This graph yields exactly the desired contact-type constraints as far as (1) is concerned; all locations and prescribed queries are rational, and every winner comparison used is strict. There is no claim of generic all-distances order: equal distances among unchosen sites are irrelevant to this policy.

### 4.3 Expected-risk lower bound

For every \(N\ge p-1\), put probability \(1/(N+1)\) on each of the \(p\) contact queries and remaining probability \(1-p/(N+1)\) on the safe query. The unique fit is as in Section 4.1, and a fresh query violates exactly when its contact type was unseen. Consequently
\[
\boxed{\mathbb E R(\widehat Q_N)=
{p\over N+1}\left(1-{1\over N+1}\right)^N
\ge {p\over e(N+1)}.}
\tag{5}
\]
The inequality for \(N\ge1\) is the standard \((1+1/N)^N\le e\); \(N=0\) is interpreted by the obvious unsampled case. This is a minimax-order example (distribution may depend on the sample size), for the exact maximum-volume fit under fixed guards. It realizes the necessary order of the dimension dependence in (3), even with very short true Euclidean trajectories. It does not say every uncertainty fitting procedure has this risk, nor that any fixed stochastic quantizer actually violates at that rate.

## 5. Independent exact replay

The companion standalone JS replay constructs the rational matrices and actual geometric sites explicitly. It verifies every corner for \(p\le10\), a deterministic collection of missing/seen masks for larger dimensions, exact PSD ranks of \(Q(c)\) and \(2I-Q(c)\), inverse identities, positivity of all basis KKT coefficients, exact distinct seen/unseen contact values, and literal nearest-winner comparisons with normalized own pair directions and strict noncontact slack. It separately enumerates finite probability masses and leave-one-out omissions to verify the risk identity. All matrix and geometric checks use rational BigInt arithmetic; floating determinant or spectral acceptance is not used. The analytic proof, rather than finite tests, covers every radius, sample size and dimension allowed above.

Replay result: 11 dimensions (1–10, 12), 1,836 matrix corners, 3,672 PSD-rank checks, 45,638 exact contact values and positive KKT coefficients, 80,336 inverse identities, 22,730 missing-contact violations, 28,648 literal nearest-winner inequalities (298 exact physical contact directions and 28,350 strict other comparisons), 87,369 weighted finite query sequences and 349,504 leave-one-out sequences. All checks passed.
