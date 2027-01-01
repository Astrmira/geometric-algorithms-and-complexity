# Global-contact exceptional mass: full measure bound and all iid-prefix thresholds

This is a sharper completion of the global-contact mass theorem 312. The earlier empirical proof used ordinary relative rectangle counts and therefore required k to be polynomially large. Here we use the already archived local rectangle-occupancy transfer T8675 and the fact that the nondegenerate limiting contact pieces in 312 are actual convex parameter sublevels. This controls the critical thresholds k on the order of ln N as well. We also prove the deterministic measure-net analogue for all sufficiently small eps.

## 1. Statements

Let M be a fixed compact embedded boundaryless C² surface in R³ and mu a probability law on M with density bounded above and below by positive constants relative to surface area. Let Z(M) be the compact generalized global degenerate-contact set defined in 312:

    q(z)=a|z|²+b dot z+d,  a>=0,  a²+|b|²+d²=1,
    q>=0 on ALL M, q(x)=0,
    the tangent Hessian of q restricted to M at x is singular.

All normalized finite/infinite spherical forms are included. In particular a form identically zero on M is NOT removed; it then contributes all M to Z. Define tau^mu_R as the smallest size of a strong measure-net S subset M hitting every actual ordinary ball with mu(B)>=1/R. For actual iid prefix labels P_N let tau_k(P_N) be the ordinary strong-net hitting number and R=N/k. The following bounds hold with a dimension-only constant C:

    limsup_{R->infinity} tau^mu_R/[R ln(2+R)] <= C mu(Z(M)),           (1)

and almost surely

    lim_{L->infinity} limsup_{N->infinity}
       max_{1<=k<=N, N/k>=L}
          tau_k(P_N)/[(N/k) ln(2+N/k)] <= C mu(Z(M)).                  (2)

Both open and closed ordinary ball conventions work. The same proof applies when affine halfspaces are added, since the normalized form compactification includes them and the finite original range family remains bounded-VC.

In particular, by the independent genericity theorem 312, for a Baire-residual class of C³ embeddings of any fixed compact smooth abstract surface, Z has area zero. For each such embedding and each fixed law with the above bounded density, both the measure coefficient and the full iid-prefix coefficient vanish, including critical k on the order of ln N. This is stronger than 312's polynomial-window conclusion. The theorem remains a fixed-carrier probability-law result, not a statement about arbitrary finite free stocks or a solution of the free C1/C2/C3 originals.

The existing tools used explicitly for the sharper empirical transfer are:
* T8675-c1-local-rectangle-occupancy, sections 1–3, archived at dot-research/abc/2026-12-31-T8675-c1-local-rectangle-occupancy/proof.md. Its local occupancy estimate, actual outer-error rectangle lemma, and original bounded-VC true-ball mass/count estimate are used below with their quantifiers.
* The local mass guard 307/308 and global compact-contact definition/proof from 312.
* The classical Aronov–Ezra–Sharir actual strong-net bound for axis-parallel planar rectangles.

## 2. Geometry common to measure and sample arguments

Fix finitely many ordinary C² chart maps from compact parameter rectangles whose interiors cover M. Each chart has a positive bounded area Jacobian, so the pullback law in each has a bounded and positively bounded density. We will always use AXIS-PARALLEL rectangles in these fixed chart coordinates.

For any sequence of ordinary query balls whose measure mass tends to zero, or whose empirical mass fraction on an appropriate iid prefix tends to zero, normalize each true sphere-power coefficient vector to (1) of 312 and pass to a convergent subsequence q_*. In measure, a strict negative q_* value on M would give an open neighborhood of positive mu-mass in every sufficiently late query, contradiction. In an iid sample, the same conclusion holds on the probability-one event of the strong law for a countable base of positive-mass neighborhoods of M; every such fixed neighborhood has eventually its positive fraction of stock labels. Thus q_*>=0 on all M in either regime.

Every actual limit of query points in M satisfies q_*=0, by uniform convergence on compact M. Fix any open neighborhood U containing Z. In the compact complement M minus U, any such limiting contact has a positive definite tangent Hessian, by the definition of Z. Its strictly positive definite restricted chart Hessian makes it an isolated strict zero. The contact subset of M minus U is closed compact and therefore finite: any infinite such subset would have a nonisolated accumulation point there. If it is empty, all sufficiently late queries have no points in M minus U, by the same compactness argument.

When nonempty, choose finitely many small disjoint physical neighborhoods of these limiting contacts, each strictly inside one of the fixed chart interiors. The limiting power is strictly positive elsewhere within each chosen local compact neighborhood. Every sufficiently late query point outside U lies in these neighborhoods, otherwise compactness of M minus U would supply a new contact outside them.

At a given contact, in the chosen local chart the positive definite limiting Hessian and C² convergence of the normalized actual powers guarantee uniformly positive definite Hessians on a small fixed convex parameter box. There is a unique stationary minimum nearby for late parameters, by the implicit theorem or uniform strict convexity and gradients. If its value is positive there are no hits locally; if zero there is at most one admitted closed-boundary physical point, since samples are distinct. If its value is negative, denote its depth by D>0. All local actual negative/nonpositive sublevel points are confined inside the chart box and shrink to the limiting contact. Taylor with upper/lower positive Hessian bounds gives a true convex parameter piece T inside the actual ball's trace, containing an axis square of side c sqrt(D) and contained in an axis square of side C sqrt(D). Their areas, and hence their population masses, are comparable. The true sublevel does not meet the chart box boundary for large N because the limiting power is strictly positive there.

We will use one further deterministic property of T. Its bounding minimal axis rectangle Q_T has horizontal width Klen and vertical span W, both Theta(sqrt(D)): the true inner square supplies lower bounds and outer square upper bounds. Thus

    |T| >= c_0 |Q_T|.

For each x in its horizontal projection interval K, the vertical section of its closure is a closed interval between endpoints alpha(x)<=beta(x). Convexity of the closed sublevel gives convex lower endpoint alpha and concave upper endpoint beta: the line segment between two lower, or two upper, boundary points lies in the convex body and gives the corresponding Jensen inequality. A convex or concave function with values in a vertical span W has total variation at most 2W on its closed interval (it decreases then increases, or the reverse, possibly with constant pieces). Here endpoints are continuous to their limits or can be handled by their endpoint rows; the convex strictly bounded sublevel poses no discarded interior holes. Therefore TV(alpha)+TV(beta)<=4W.

Apply the deterministic strip lemma T8675 section 2: for any fixed zeta>0, subdividing K into sufficiently many equal subintervals gives at most J_zeta actual INNER AXIS RECTANGLES wholly inside the true OPEN ball sublevel, and at most O(J_zeta) actual outer-error rectangles covering all omitted actual labels of T, including boundary labels and subdivision rows. Total area of outer-error rectangles is at most zeta |T|. Indeed on each subinterval take the open rectangle between sup alpha and inf beta (discard if crossed), and cover the omitted lower/upper strips by their bounding outer rectangles; variation yields the total error area bound O(|K|W/J_zeta), while boundary rows/degenerate rectangles have area zero. If necessary include the vertical extreme sections in the degenerate row list. Any admitted isolated minimum from a zero-depth piece is a single degenerate error rectangle. This treats exact open/closed query edges and sample labels on adaptive boundaries, not just area up to null sets.

The number of contacts is finite along a chosen limiting-query subsequence. Thus for each fixed zeta the total number of all inner/outer rectangles across the contact neighborhoods is bounded by a finite constant independent of the varying query and threshold along that subsequence. The neighborhoods can be chosen physically disjoint; their true pieces are all actual subsets of the query, so their total population mass is <=mu(B). Since each chart pullback has a positive lower density bound, their total chart AREA is O(mu(B)), with a fixed constant after chart selection. These geometric conclusions are exactly what the sharper empirical proof needs. They use C² convexity near the limiting positive-definite contacts only, not finite focal type of any points inside U.

## 3. Deterministic measure-net proof of (1)

Write eps=1/R. Fix an open set U containing compact Z with mu(U) arbitrarily close to mu(Z). Buy a generic bounded-VC strong measure-net on the restricted submeasure mu on U at absolute threshold eps/4, using its conditional probability law if its mass is positive. If mu(U)<eps/4 no purchase is needed. Standard VC measure nets have size at most

    C_0 mu(U) R ln(2+mu(U) R) <= C_0 mu(U)R ln(2+R),                 (3)

with a dimension-only constant. For clarity, the usual finite-sample epsilon-net theorem gives the measure version on a compact support or a restricted supported submeasure by taking a sufficiently large independent finite sample with uniform absolute approximation for the original bounded-VC range family, and selecting its net at half the population threshold. Sample labels lie in the allowed support. This suffices for existence; no external sample is returned. The same argument using the sharper planar rectangle theorem gives the measure net for fixed chart rectangles at the indicated order.

Add a global ordinary measure-net at the MUCH coarser mass threshold R^(-1/2), of size O(R^(1/2) ln(2+R))=o(R ln R). Also buy in each of the finitely many fixed charts an axis-rectangle measure-net with absolute mass threshold eps/G_R, G_R=sqrt(ln(2+R)). Its total size is O(R G_R [1+ln ln(4+R G_R)])=o(R ln R).

Suppose (1) were false for a constant exceeding C_0. Choose a sequence R tending to infinity with a fixed positive gap above C_0 mu(Z), and then choose U with mu(U) sufficiently close to mu(Z) that our net size is strictly less than tau^mu_R for all large R in that sequence. There is a missed ball B_R of mass >=eps. It has mass <R^(-1/2) by the coarse guard and mass of its portion in U <eps/4. In particular its true outside-U mass is at least 3eps/4. Compactifying the actual normalized powers as in section 2 yields a limiting globally nonnegative form, with finitely many positive-definite contacts outside U. All outside-U query points eventually lie near these contacts.

For measure, the inner/outer square construction of section 2 already suffices. At one of those contacts its true component has population mass at least c eps (pigeonhole finite pieces; isolated points zero measure). That component lies in an outer chart square and contains a true inner chart square of comparable positive area, hence comparable population mass by the chart density bounds. The true inner square has mu-mass >=c' eps, eventually greater than eps/G_R. Its preselected rectangle net must hit the original true ball, contradiction. This proves (1).

No empirical counting or fixed-law sampling assumption is needed in this measure argument, beyond the stated positive bounded density and compact surface. In particular every q_* with q identically zero on M is accounted for: if Z=M then U covers it and the bound is merely the standard VC order; for the contradiction sequence with appreciable outside-U mass, that case cannot arise.

## 4. Sharper iid local occupancy event

Fix the same finite chart collection. T8675 section 1 supplies the following stronger-than-global rectangle count event on actual iid prefixes. For any prescribed b_1>2, almost surely eventually there is a set E_N of exceptional actual sample labels of total size O(N/(ln(2+N))^b_1), such that EVERY rectangle in EVERY one of the fixed chart coordinates containing at least one chart label outside E_N satisfies

    |P_N intersect A| <= C_u N |A| + C_b ln ln(4+N).                 (4)

Here |A| is its planar parameter area, including zero for degenerate rows, and the count includes ALL chart labels in the rectangle, not just the nonexceptional ones. The constants depend on the fixed chart density upper bounds and b_1. One may union the finite chart exceptional sets to obtain E_N. T8675's proof applies to each chart's restricted subprobability density: conditioning on one label in the chart, the others falling in its dyadic envelopes have probability at most the chart upper bound times their parameter area; labels outside the chart simply contribute zero. Its dyadic epoch argument yields the event for all prefixes. This avoids the additive ln N error of the uniform rectangle count in 312 without taking a union bound over query-dependent inner proxy families.

We additionally use the original true-range mass/count estimate from T8675 section 3. For every fixed kappa>0, almost surely eventually for EVERY actual ordinary ball or halfspace Q with n_Q=|Q intersect P_N|>=kappa ln N,

    mu(Q) <= A_kappa n_Q/N.                                         (5)

This is the ordinary bounded-VC relative count estimate only for actual ball/halfspace traces, not for the inner or error proxies. For example the usual relative lower count bound on all VC ranges of population mass at least C ln N/N gives n_Q>=N mu(Q)/2 there; for smaller mass use n_Q>=kappa ln N. The elementary double-sample VC proof with polynomial shatter count and exponential tail gives summable failure for suitable C. This is exactly the true-range estimate used and proved/referenced in T8675, and its constants may depend on kappa. For countably many kappa approaching zero we take the intersection of the probability-one events. Also take the strong law for the above deterministic countable neighborhood sequence U_j tending to Z and the countable positive-mass neighborhood base on M. All later comparisons occur on these events.

Purchase a generic actual ball net at absolute label threshold ceil(k/4) on the exceptional substock E_N. Its size is O((|E_N|/k) ln(2+|E_N|/k)) when nontrivial, hence O(R/(ln N)^(b_1-1))=o(R) on the eventual prefixes; otherwise use empty net. A missed k-heavy query has fewer than k/4+1 exceptional hits. This guards actual exception labels rather than assuming they vanish inside an adaptive error region.

## 5. Critical-threshold iid contradiction

Fix kappa>0 and consider threshold sequences k>=kappa ln N with R=N/k tending to infinity. Suppose the normalized hitting number has a fixed positive gap above C_1 mu(Z) for a dimension-only constant C_1 large enough for the generic U-substock net. Choose one fixed U_j with mu(U_j) sufficiently close to mu(Z). As in 312, the generic ordinary actual net on P_N intersect U at threshold ceil(k/4) has cost at most [C_1 mu(U)+o(1)] R ln(2+R) by the strong law. Combine it with:
* the actual exception-substock net from section 4, cost o(R);
* the global component of the local guard 307/308 with p=ell ln R/k for a sufficiently small fixed ell>0, cost O(ell R ln R), ensuring all missed query empirical fractions tend to zero (formula (8) of 312);
* the fixed chart actual rectangle nets at threshold h=ceil(k/G_R), G_R=sqrt(ln(2+R)), whose total cost is o(R ln R).

Here p<=1 eventually along the hypothesized positive-gap sequence by tau_k<=N implying k>=c ln R on such a sequence (take ell smaller than c). All four purchases together still have cost less than the supposed hitting number. Therefore take an actual missed k-heavy ball B_N, let n=|H|=|P_N intersect B_N|>=k. By the two substock nets at most k/2+O(1) hits are in U or in E_N; overcounting their overlap only strengthens the lower bound. Thus at least n/2-O(1) of its actual hits are OUTSIDE U AND nonexceptional. At the same time n/N tends to zero by the global guard.

Compactify the actual normalized powers and choose a subsequence as in section 2. The outside-U true contacts of the globally nonnegative limiting form are nondegenerate finite. All relevant actual outside-U hits eventually lie in the finite local true convex pieces or isolated rows constructed there. For an arbitrarily small fixed zeta>0, use section 2's actual inner rectangles in these pieces and their outer-error rectangle cover. Do not assume the proxy families are fixed VC families: at this stage they depend on the actual moving ball and possibly the sample. For every outer-error rectangle that contains an omitted outside-U nonexceptional label, apply the local occupancy inequality (4); ignore the other outer rectangles. Its count bounds all its labels, including exceptional ones, so it is certainly an upper bound for omitted nonexceptional hits. Sum over the finite set of outer-error rectangles and any isolated degenerate rows. By the true area coverage and bounded overlap/mass lower density in section 2,

    number of omitted outside-U nonexceptional labels
       <= C_2 N zeta mu(B_N) + C_3 J_zeta ln ln(4+N)
       <= C_2 A_kappa zeta n + C_3 J_zeta ln ln(4+N).                 (6)

The second line is precisely (5) for the ORIGINAL true ball. Choose zeta so small that the first term in (6) is <=n/8, using the fixed contact-chart/density constants and A_kappa. This choice is made once along the limiting-query subsequence; thereafter J_zeta is fixed. Since n>=k>=kappa ln N, its additive term is eventually <=n/8. The same bound includes isolated zero-area rows or points by their local occupancy terms. Therefore at least n/4-O(1)>=c k of the actual labels of the missed ball lie in the true INNER axis rectangles, each of which is wholly inside the actual open ball. One of their finitely many rectangles contains >=c' k labels, where c'>0 may depend on the chosen finite contact neighborhoods and zeta but is fixed along the subsequence. Since G_R tends to infinity, this is eventually >=h=ceil(k/G_R); its preconstructed actual rectangle net hits the ball. Contradiction.

The use of a finite contact subsequence does not require knowing its number or geometry before constructing the guard: the rectangle threshold factor G_R tending to infinity is chosen independently, and local occupancy already holds for all actual chart rectangles. This resolves the main issue at k on the order of ln N, where the uniform count comparison with additive ln N from 312 would have been insufficient.

The contradiction proves the limsup coefficient bound for every fixed kappa>0 in the k>=kappa ln N regime. Finally for k<kappa ln N use the trivial actual net of all N labels:

    tau_k/[R ln(2+R)] <= k/ln(2+N/k)
       <= kappa(1+o(1))

uniformly there as N tends to infinity, since ln(2+N/k)>=ln N-O(ln ln N). Choose kappa arbitrarily small along a countable sequence, and retain the simultaneous probability-one events already specified. If the full all-threshold double limsup (2) exceeded C mu(Z) by a positive gap, there would be a sequence N,k with R tending to infinity and that normalized gap. The trivial bound excludes the small-k regime for sufficiently small fixed kappa, and the just-proved contradiction excludes the remaining regime. Thus (2) follows.

## 6. Scope and controls

The sharper part of this result is the empirical DECLARATIVE use of a true local convex sublevel, with a finite outer rectangular cover of its omitted labels: merely knowing small omitted population mass, or merely knowing an inner rectangle of comparable area, would not suffice for an arbitrary sample-adaptive critical query. We explicitly add the T8675 exceptional labels to a generic substock guard and use its local additive loglog count bound only on rectangles containing nonexceptional labels. The true-query mass inequality (5) does not need to hold for any of the proxy families.

The deterministic measure analogue needs only the comparable inner/outer square and coarse mass net. All geometric regularity restrictions are as in 312, particularly full bounded positive area density on the fixed compact C² surface. Generic C³ zero-area Z is inherited from 312. No finite-stock unrestricted geometric lower bound, external priority or general C1 original-proposition closure is claimed.

Independent exact controls check actual convex elliptical/disk chart sublevels, the endpoint strip-cover procedure including crossing intervals and degenerate boundary rows, total outer error area, and finite label-level omitted-region containment. The stochastic occupancy and relative VC arguments are those already proved in T8675 and the preceding rigorous proof.
