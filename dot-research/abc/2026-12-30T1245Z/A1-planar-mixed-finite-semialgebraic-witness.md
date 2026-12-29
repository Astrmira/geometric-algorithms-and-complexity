# A1 planar exact-call threshold is a finite semialgebraic extremum, with 16-station (convex-region: 36-station) witness cap

## Statement and scope

This result addresses the remaining **larger possible-winner inventory** case of the mixed planar noise problem. It is a compactness/finite-witness reduction within actual Euclidean geometry. It does not decide the extremal polynomial system, and does not claim a practicable quantifier-elimination runtime.

Use the normalized planar model and notation of the preceding exact thresholds: sites are at mutual distance at least \(h=1\), the unknown query lies in a known region covered by closed unit balls about sites, the full stock has finitely many sites (arbitrary count), noisy distance readings obey mixed relative-plus-additive error with \(\rho=(1+\epsilon)/(1-\epsilon)\), \(b=2d/(1-\epsilon)\). Let \(L=\rho+b\) and \(L_0=2\sin50^\circ\). Assume \(L\le L_0\), without loss for examining a smaller threshold since the three-call lower at \(L>L_0\) is already established.

In the unrestricted covered-region model (in which a union of unit coverage balls is a permitted query region), there is a counterexample to two exact distance probes **if and only if** there is one with at most 16 actual sites and at most \(2\cdot16\cdot15=480\) actual query witnesses with a single common noisy transcript.

If the query region is required to be convex but need not contain all stations, the analogous bound is 36 sites and \(2\cdot36\cdot35=2520\) witness queries, with the convex hull of those witnesses covered by the retained sites. This convex variant is stated separately: it does not assume the convex query region is also required to contain every station.

Both statements hold for a fixed total nearest-site tie priority, or for the variant requiring a unique nearest site. The bad region in the two mixed error parameters within \(L\le L_0\) is therefore a semialgebraic subset of the plane, described by a finite real-algebraic decision formula. In particular for fixed rational (or real algebraic) \(\epsilon\), any critical additive transition parameter in this domain is a real algebraic number, and inclusion/exclusion of its endpoint is decidable by real quantifier elimination in principle. This is not a numerical identification of the critical value. The earlier explicit three-site theorem and the lower/upper inequalities remain the current effective bounds.

## 1. Eliminate repeated noisy-query complications

One noisy reading at every site yields a common feasible query set \(F\). For any two queries in \(F\), the pair of distances at a given site obeys both shared-report bounds \(r'\le\rho r+b\), \(r\le\rho r'+b\).

If every possible initial full noisy transcript admits a correct two-exact-call strategy on its feasible query set, the original solver can read each noisy site once, choose that strategy, and ignore further noisy readings. Conversely if a particular full transcript admits no such strategy, an adversary may present exactly those same noisy readings whenever their sites are queried (including all repeated noisy reads). The transcript is allowed by every feasible witness query. Thus the full problem's worst-case obstruction can be addressed entirely as a geometric fixed-transcript exact-probe game, with no assumption that other adversarial transcripts must remain constant.

For a fixed transcript, let \(W(x)\) be its actual nearest label at \(x\in F\), with the specified tie priority or unique-winner hypothesis. Each feasible \(x\) has nearest distance at most 1. Let \(S\) be the set of all actual possible winning labels in \(F\). Using the co-minimizer set instead is harmless for the upper packing bound; for the unique-only variant \(F\) may be restricted to that promise.

## 2. At most 16 possible winners

Fix any feasible query \(q_0\). Every \(p\in S\) has a witness \(q_p\in F\) at which \(p\) is chosen nearest and \(|q_p-p|\le1\). Therefore the common report bound proves \(|q_0-p|\le\rho+b=L\). The interiors of disks of radius \(1/2\) centered at these points are pairwise disjoint by separation. They lie in the radius \(L+1/2\) disk about \(q_0\). Comparing area gives
\[
                   |S|\le(2L+1)^2.
\]
At \(L\le L_0\), \((2L_0+1)^2<17\), hence \(|S|\le16\). The exact numerical verification uses the rational upper bracket \(L_0<1.532088886238\); this bracket follows from \(L_0^3-3L_0+1=0\) and \(L_0\in(3/2,8/5)\).

In the unrestricted covered-region version, retain precisely the sites in \(S\), retain their noisy reports, and let the new query region be their union of closed unit balls. Every original feasible query remains covered because its original nearest label is a retained station. Its winning label and fixed relative priority among retained sites remain exactly the same. Removing stations and noisy constraints, and enlarging the compatible query region if necessary, cannot resolve an existing no-two-call obstruction: any two-exact-probe strategy using only the retained sites and working on that enlarged feasible set could also solve every original feasible query with exactly those probes, contrary to the obstruction. Thus a hard case with at most 16 stations exists whenever any hard case exists in the full stock.

This argument deliberately does not preserve a convex query-region constraint.

## 3. At most 36 stations if the query region is convex

Assume the original query region \(\Omega\) is convex and covered, with \(F\subseteq\Omega\). Choose a possible winning site \(p_0\) and one witness within unit distance of it. For every feasible \(q\), the common noisy report at \(p_0\) gives \(|q-p_0|\le L\). Therefore the entire convex hull \(\operatorname{conv}F\) is inside this closed disk. Retain all original sites in \(B(p_0,L+1)\). By the same separation/area method their number is at most \((2L+3)^2<37\).

For every point of \(\operatorname{conv}F\), membership in \(\Omega\) gives an original site within distance 1; that site lies in the retained radius \(L+1\) disk. Thus the convex hull of every finite witness subbank is covered by retained sites. All original winning labels at feasible queries are retained because their distances to those queries are at most 1. Their nearest label and priority are unchanged. Any obstruction to a strategy using the original stock remains one when using its subset of retained stations; the next section certifies this with a finite set of witnesses. We may choose the new convex query region as the convex hull of those finitely many witnesses, preserving their distances, reports and winning labels with actual full coverage. This proves the 36-station bound in this convex-domain variant.

The requirement is specifically a convex **query region**, not a convex region that additionally must contain each station or the entire station hull. That additional station-containment requirement is not proved by this argument and is not necessary for the stated model.

## 4. Exact finite adaptive obstruction criterion

Let \(P=\{p_1,\ldots,p_n\}\) be the retained finite inventory, \(F\) the feasible query positions at its fixed transcript, and \(W(q)\) its required winner. For a first exact probe \(i\) and its possible real response \(r_i\), the eligible queries are \(F_{i,r_i}=\{q\in F:|q-p_i|=r_i\}\).

A correct hard-cap two-probe procedure exists if and only if some first index \(i\) has the following property: for **every possible** response \(r_i\) there is a second index \(j\ne i\) such that every fiber of \(q\mapsto |q-p_j|\) within \(F_{i,r_i}\) has constant winner label. A subclass with only one winner can stop early, and also satisfies this property for any available distinct second index. Repeating the first exact probe adds no information and cannot improve this property. When \(n=1\) the sole site trivially gives the answer. For \(n\ge2\), the condition is plainly necessary since after the first response the second probe must be chosen without knowing the hidden query. It is sufficient by using the first index, choosing one such second index for each response, and returning the common label. For semialgebraically specified \(F\), existence of bad fibers and selection of a valid second index are themselves real-algebraic feasibility questions; there is no need to assume a noncomputable selection for this scope.

Negating the condition gives the following concrete finite certificate. For every first index \(i\), there exists a single witness first distance \(r_i\), and for every other second index \(j\ne i\) there exist two actual queries \(q_{ij}^+,q_{ij}^-\in F\) such that
\[
\begin{split}
 |q_{ij}^+-p_i|&=|q_{ij}^--p_i|=r_i,\\
 |q_{ij}^+-p_j|&=|q_{ij}^--p_j|,\\
 W(q_{ij}^+)&\ne W(q_{ij}^-).
\end{split}
\tag{1}
\]
The first response is fixed for each chosen first index, **not independently chosen according to which second probe is later used**. This handles full adaptive first/second selection. The full bank has at most \(2n(n-1)\) positions; repetitions are permitted. Every two-probe strategy is obstructed already on this bank. In particular if the original (unretained) stock had such an obstruction, one can use witnesses from its actual feasible region for each of the retained first/second pairs. Their winners do not change under the retention arguments above. Removing additional constraints and choosing a new query region which contains the witnesses cannot destroy (1).

This proof also excludes zero-error randomization with a hard cap two: every deterministic strategy selected by random coins fails on at least one position of the finite bank. Under the uniform finite witness law it has failure probability at least \(1/|Q|\) regardless of the random choice of strategy. It does not attempt to quantify collision probabilities under bounded-error success.

## 5. Polynomial formulation and exact algebraic parameter frontier

For fixed \(n\le16\) (or \(n\le36\) in the convex-region version), use the following real variables:

* site coordinates \(p_k\in\mathbb R^2\), with pairwise squared distances at least 1;
* witness query coordinates \(q_{ij}^{\pm}\in\mathbb R^2\) for all \(i,j\ne i\);
* common first-response distances \(r_i\ge0\);
* one shared noisy report \(z_k\) at each site;
* nonnegative auxiliary exact distances \(D_{ij,\pm,k}\) with \(D_{ij,\pm,k}^2=\|q_{ij}^{\pm}-p_k\|^2\).

All conditions of (1) on exact distances are linear equalities on the auxiliary variables. For every witness query and site, add the polynomial mixed-error inequalities
\[
          -\epsilon D_{ij,\pm,k}-d
          \le z_k-D_{ij,\pm,k}
          \le\epsilon D_{ij,\pm,k}+d .
\]
One may also enforce \(z_k\ge0\) if desired: when finitely many legal report intervals intersect, their intersection has a nonnegative point since all upper endpoints are nonnegative. For ordinary fixed-priority ties, the required nearest label \(u\) is encoded by \(D_u\le1\), \(D_u<D_k\) for every site of higher priority than \(u\), and \(D_u\le D_k\) for lower-priority sites. For unique winners all comparisons against other sites are strict. Enforce differing winner labels for each paired witness by a finite disjunction over two distinct labels. The \(D_u\le1\) constraint gives coverage of that witness. With unconstrained covered query region, take the union of actual unit balls, which covers all witness positions. All constraints are polynomial equalities, inequalities or finite Boolean combinations thereof.

In the convex-region version, additionally impose
\[
 \forall(\lambda_\ell)_\ell:\quad
 \left[\lambda_\ell\ge0,\ \sum_\ell\lambda_\ell=1\right]
 \Longrightarrow
 \bigvee_{k=1}^n \left\|\sum_\ell\lambda_\ell q_\ell-p_k\right\|^2\le1.
\tag{2}
\]
Here \(\ell\) ranges over the finitely many witness coordinates \(q_{ij}^\pm\). This explicitly requires actual full coverage of their convex hull, rather than only coverage of listed points. It is a formula in the ordered field of real numbers, using polynomial constraints of fixed degree. The coverage hull itself is a valid new convex query region. The finite reduction in Section 3 shows necessity of existence of some such retained bank for any original convex-region obstruction; conversely any solution of the polynomial formula gives a legitimate convex covered counterexample.

Thus existence of a hard case for any \(L\le L_0\) is **equivalent** to the finite disjunction of these real formulas over the indicated bounded integer sizes. Treat \(\epsilon,d\) as free variables, assuming \(0\le\epsilon<1,d\ge0\) and \(1+\epsilon+2d\le L_0(1-\epsilon)\). The number \(L_0\) is real algebraic (choose its indicated root). Quantifier elimination over the reals implies that the bad parameter set has a semialgebraic description with real-algebraic coefficients. For a fixed rational/algebraic \(\epsilon\), a univariate semialgebraic set is a finite union of intervals and points with algebraic boundary endpoints (polynomial roots after elimination). The bad set is upward closed in \(d\) within the domain, since any fixed legal report remains legal for a larger additive error. This makes its transition an algebraic quantity where applicable, with endpoint membership itself exactly decidable in principle. The already proved strict three-call lower beyond \(L_0\) determines the supercritical part outside the domain.

This is a structural decision reduction; the number of auxiliary variables can be very large even with the point-count caps, and no efficient implementation or numeric elimination result is asserted. It is also not a claim for arbitrary noisy posterior error distributions or probes at off-inventory locations.

## 6. Exact controls and independent game verification

The standalone replay verifies the rational area caps 16/36 and query caps 480/2520. It constructs 160 actual rational planar station stocks in a grid, tests both fixed-priority and unique-winner variants (320 finite banks, 36,581 covered query entries), and compares the above finite-obstruction criterion against an independent brute depth-two exact decision-tree test (grouping by exact rational squared distances). All these sampled banks have a two-call tree, in agreement with both methods; this is not claimed as a geometric counterexample search.

It separately reconstructs the actual known strict three-site six-query lower geometry, extracting its six branch witness pairs and independently verifying the finite subbank still has no two-call tree. Across 72 independently isometric/reordered/enlarged rational banks retaining this strict obstruction and smaller radial perturbations, the exact branch method extracts 432 witness pairs from 1,296 query rows, retaining 432 rows, and the independent depth-two decision-tree test fails on each extracted bank. All 216 sitewise common additive report intersections are checked rationally at \(d=3/10\), which is genuinely supercritical; these controls validate the finite certificate logic, not existence of a smaller threshold.

Run: node A1-planar-mixed-finite-semialgebraic-witness-replay.js.
