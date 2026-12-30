# Connected high-polar-rank source carriers with low Walsh/Pfaffian variance under uniform witnesses

2026-12-27. This gives substantive positive instances of the earlier exact estimator participation-ratio mechanism without hidden deterministic witness restriction or disjoint dummy unit-clause padding. Two connected proper width3 sources with max occurrence 2 have high crossing rank but controlled variance under the **uniform actual three-literal witness law**, one with genuine exponentially severe signed matching-term cancellation. A third connected proper width3 source has actual 2+/3− degree-five main roots and nontrivial local signed even-star cancellation, again yielding arbitrarily low variance at growing rank. They are easy YES families, not hard source reductions, not all-variable balanced exact5 for the last family, and not a generic low-variance or SAT algorithm. Mathematical proof with parent independent finite rational controls for the first two.

Use C3 actual Fourier even-star/fermionic Pfaffian identity and the prior C7 exact Walsh-sampling theorem. At t=0 and uniform witness on each proper OR3 row, each selected incidence has signed weight ±u, u=1/3; a pair edge of same-sign literal endpoints has weight +w, opposite signs −w, w=u²=1/9. Row-pair matching weights and local Pfaffian pairing signs are as previously defined. For an actual correction polar rank r with radical classes indexed q∈GF2^r and signed local matching sums h(q), the estimator relative second moment is exactly

  V = 2^r Σ_q h(q)²/H² = Σ_{I⊆[r]} [H_I/H]²,

where H=Σ_q h(q), H_I=Σ_q (−1)^(I·q)h(q). The second equality is ordinary Fourier Parseval on the actual radical quotient. In particular V→1 means vanishing relative variance even if r grows, and then estimating the partition H to fixed relative error requires only a constant-order number of polynomial Pfaffian samples. The support law must be actual, not a synthetic graph replacement. Below all nodes/edges are realized by physical source clauses and literal roots.

## 1. Common actual connected maxocc2 path-and-twin-chord geometry

Fix even r≥2 groups and integer L≥1, put N1=rL. For each pair (i,j), 1≤i≤r, 1≤j≤L, create two distinct actual row labels R_{i,j} (first) and S_{i,j} (second). Put a main pair edge between them. Link all N1 first rows in their natural order (group i increasing, j increasing) by connector edges between consecutive first rows, forming a path. Second rows have no connector edges.

Realize this literal source exactly:
- each main pair edge and each connector edge has its own fresh actual root variable occurring in its two endpoint rows, with signs specified below;
- each row contains its incident edge roots as literals, and fill the rest of its three slots with fresh unique positive leaf variables, each occurring only once.

Every first row has degree 2 or3 in this pair graph; second rows have degree1. All actual proper row triples have three distinct root labels, and rows are distinct (their main root label is unique to their pair and at least one distinguishing literal root/leaf differs between its two rows). The resulting ordinary signed OR3 formula has m=2N1 clauses, 2N1−1 edge roots of occurrence2, 2N1+2 leaf roots of occurrence1, hence n=4N1+1 variables. Its incidence is connected through the first path and mains. All roots occur at most2. Leaf roots produce no pair edge in the true Fourier expansion because they cannot form an even nonempty selected star. Every degree-2 root local pairing sign is + (only the single possible pair). Thus the actual nonzero pair graph is exactly the described connected path with a private pendant main edge at every first row. The actual signed clauses will be YES by all main root bits true.

Choose the one GLOBAL physical row order: all first rows in their natural order; then the second rows by increasing group i but DECREASING j inside each group. Thus each group's L main chords are nested (not interlaced) within that group, while any mains from two different groups interlace (cross). Every connector has consecutive first-row endpoints in this global order, so crosses no disjoint chord. Main root labels are distinct. For shared-endpoint free entries choose zero in the polar completion. The actual crossing polar therefore has zero connector columns and among mains block all-ones off group and zeros within group. Let T be the map from actual pair-edge GF2 coordinates to the r group parities of selected mains, (connectors ignored). Then B=T^T K_r T, with K_r diagonal0, all offdiag1. Since r even K_r invertible: K_rx=(Σx)1+x=0 gives x=c1 and Σx=r c=0 hence c=0. T is surjective. Thus actual completed rank is r and radical ker T, exactly the group parity classes. This is not assuming an artificial grouping of signs; it is the actual crossing computation. Since selected main weights permit every group parity, there are matchings representing all classes. The order and actual degrees are mechanically known.

### Parent independent finite audit (not the asymptotic proof)

Parent independently computed exact rational path syndrome DP on the physical pair graph for (r,L)=(4,3),(6,5),(8,8), actual ranks 4,6,8, all classes nonzero. For the positive connector variant below V approximately 3.0647,2.3707,1.4892, satisfying its bound. For the negative connector variant V approximately 1.9106,1.3525,1.06848, satisfying the respective bounds (1+.64^L)^r approximately 2.5377,1.8440,1.2487; all its signed radical sums positive. Parent has independent replay scripts for archive. These are fixed finite checks of actual rational matching sums and rank, not evidence for a universal spread property. No new numerical run by this agent.

## 2. Positive connectors: exact conditional matching law and parity collision control

Give both incidences of every edge root positive signs. Thus all main and connector pair weights equal +w, and source all positive YES. H is the actual ordinary positive matching partition of the described graph.

Condition on the selected connector matching C on the first-vertex path. A main edge is allowed iff its first vertex is free of C (its second endpoint has no other edge). The allowed mains are disjoint independent Bernoulli choices with

  p=w/(1+w)=1/10.

If C has k edges, the total main-option partition is (1+w)^(N1−2k). Consequently the exact marginal connector law is the path matching measure with positive fugacity

  λ=w/(1+w)^2=9/100.

This is rigorous even with all local matching alternatives; no independent connector assumption.

For any connector edge, conditional on all other connector choices its inclusion probability is zero if blocked, otherwise q=λ/(1+λ)=9/109. Hence conditional on any partial history the probability ≤q. In particular for any deterministic connector edge subset U and z≥1,

  E[z^(#selected in U)] ≤ (1+q(z−1))^|U|,

by iterative conditioning on the indicators in U (a simple stochastic domination moment bound requiring no independence).

For group i let F_i denote the number of free first vertices among its L. Conditional on C, the selected main parity in that group has bias (−1)-spin expectation (1−2p)^F_i=(4/5)^F_i, and the group parities are mutually independent because they depend on disjoint main choices. If π(q) is the unconditional radical law h(q)/H (positive), convexity of squared Euclidean norm gives

  V=2^r||π||_2² ≤ E_C[ Π_i (1+α^F_i) ],   α=(4/5)^2=16/25.

For completeness the conditional collision product follows since a binary parity law with bias b has squared probability sum (1+b²)/2.

For any subset I of groups, at most twice the number of selected connectors incident to any of those first-vertex blocks can consume F_i positions. At most 2L|I| connector edges have at least one endpoint in their union (path degree≤2). Therefore, since α<1 and F_i counts free positions,

  E[α^(Σ_{i∈I} F_i)]
     ≤ α^(L|I|) E[(α^(-2))^(#selected incident connectors)]
     ≤ [ α(1+q(α^(-2)−1))² ]^(L|I|).

Set β_pos=α(1+q(α^(-2)−1))²<.81 (exact rational constants above; e.g. q<.083, α^(-2)=625/256<2.442, direct substitution). Expand the product over I to obtain the exact upper bound

  V ≤ (1+β_pos^L)^r ≤ exp(r β_pos^L).

Take L=ceil(C log(r+1)) with fixed sufficiently large C. Then V→1 although rank r=Θ(n/log n) and full actual source graph connected. All true witness probabilities uniform 1/3, so this is not a deterministic supported-witness trick or independent dummy-pair factorization. The positive source is easy, but its conditional path correlations and rank/entropy distinction are genuine.

## 3. Negative connectors: exponential matching-term sign ratio, but stronger radical uniformity

Keep the exact actual graph/row order/root degree counts of §1. Main roots still positive at both endpoints. On each connector root choose one occurrence positive, the other negative; leaves positive. Thus connector pair weights are −w, mains +w. All actual clauses remain satisfied by setting the main bits true. This source is mixed signed, uniform witness q=1/3. All local root pairing signs still + because degree≤2.

For I⊆[r], twisting its group parity class Fourier coefficient H_I changes the sign of every main edge within groups I and no connector. At first vertex j put a_j=1+w if its group not twisted, a_j=1−w if twisted. For any connector matching C, summing free mains with their signed weights gives Π_{j not incident C} a_j, and selected connectors contribute (−w)^|C|. Therefore the exact actual twisted partition is

  H_I = (Π_j a_j) Z_path({−λ_j}),
  λ_j = w/(a_j a_{j+1}),

where Z_path is the ordinary signed path matching sum with these negative edge activities. At I=∅, H=(1+w)^N1 Z_path(−λ0), λ0=w/(1+w)^2=.09.

Here λ0≤λ_j≤w/(1−w)^2=9/64<1/4. Prove positivity and componentwise monotonicity of this negative-activity path sum, entirely elementary. For a path segment on k vertices, expansion at an end gives Z_k=Z_{k−1}−λ Z_{k−2}, Z_0=Z_1=1 (appropriate terminal edge λ). If Z_{k−1}/Z_{k−2}≥1/2, then Z_k/Z_{k−1}≥1−2λ_max>1/2. By induction every path segment sum is positive. The partial derivative with respect to any positive magnitude λ_j in this negative-activity polynomial is minus the product of the two residual left/right path segment sums (matching containing that edge removes its endpoints). This is strictly negative. Thus for the stated uniform bound on all λ_j,

  0 < Z_path({−λ_j}) ≤ Z_path(−λ0).

Divide the H_I identity by H. Exactly L|I| first vertices have factor (1−w)/(1+w)=4/5. Hence

  0 < H_I/H ≤ (4/5)^(L|I|).

Using the true radical Parseval formula of the preceding estimator proof,

  V = Σ_I (H_I/H)² ≤ (1+(16/25)^L)^r ≤ exp[r (16/25)^L].                (1)

This is stronger than §2's crude β_pos bound. Also Fourier inversion directly gives for every actual radical class q

  |2^r h(q)/H − 1| ≤ Σ_{I≠∅} H_I/H ≤ (1+(4/5)^L)^r−1.

For sufficiently large fixed C in L=ceil(C log(r+1)), the latter tends to zero, proving every signed class positive and asymptotically uniform. This is an actual signed cancellation/near-uniform participation certificate, not an assumption that signed terms become positive individually.

Indeed the ordinary absolute matching-term sum can be exponentially larger than H: taking absolute weights replaces only the connector fugacity by +λ0, so their ratio is Z_path(+.09)/Z_path(−.09). For constant z, recurrence Z_k=Z_{k−1}+z Z_{k−2} gives exact formula (ρ_+^(k+1)−ρ_-^(k+1))/(ρ_+−ρ_-) with roots of ρ²=ρ+z, base Z0=Z1=1. At z=−.09 the roots are .9,.1; at z=+.09 the larger root is (1+sqrt(1.36))/2>1 while the negative root has smaller modulus. Consequently the absolute/H ratio grows exp(Ω(N1)). A generic signed-term estimator based on ordinary absolute weights faces this cancellation; the actual Walsh radical sums nevertheless spread nearly uniformly and the Pfaffian estimator V→1. The reason is analytic monotonicity of the negative-activity path sum, not an easy unsigned matching approximation substituted for signs.

This is an explicit high-rank high-term-sign-cancellation, low-variance actual source example, with uniform positive witness probabilities. No claim analogous behavior on arbitrary mixed sources.

## 4. Actual maxocc5 family with balanced exact-five main stars and local signed cancellation

A stronger carrier has main roots at exactly five physical occurrences, two positive and three negative; other roots have one or two occurrences, so the full source maximum occurrence is 5 but **not every variable exact5**. The global estimator variance again tends to one at growing rank under full uniform actual OR3 witnesses. This is not a reduction from hard source SAT.

Fix even r≥2 groups, L modules per group, total t_m=rL modules (use t_m distinct from partition temperature t=0). For each module create five actual main rows A1,A2,N1,N2,S sharing a fresh main root a, with signs +a in A1,A2 and −a in N1,N2,S. Attach companion root b_i positively in A_i and one new row B_i for i=1,2. Thus each module has seven actual rows. Order the six first rows of a module in a contiguous block

  B1, A1, N1, N2, A2, B2.

Link consecutive modules in the natural group/module order with a fresh connector root occurring positively at B2 of the earlier module and B1 of the next. These edges form a chain at the module level but have pairwise disjoint physical endpoints (each B1/B2 meets at most one connector). Fill remaining row slots with fresh unique positive leaf variables so all actual clauses proper OR3. In each row there are ≤2 shared literal roots and at least one leaf, hence all rows proper and distinct; main root actual degree5 signs2+/3−, companions and connectors degree2 positive, leaves degree1. Exactly m=7t_m clauses, main roots t_m, companions2t_m, connector roots t_m−1, leaves10t_m+2 (the shared incidence count is 5t_m+4t_m+2(t_m−1)=11t_m−2 out of 21t_m slots), total n=14t_m+1. Actual incidence connected through main stars, companions, and connectors. A true satisfying assignment is obtained by all leaves true (no claim of source difficulty). Uniform witness q=1/3 on all actual row literals.

Global order: first list all contiguous six-row module blocks, then the S rows by increasing group i, reversing module j within each group. The actual main root row-pair edges form a clique on its five rows; local same-root mutual crossing signs are exactly the C3 local Pfaffian sign, not included in Q. Call an edge between that module's S and one of its four first main rows a crossing main edge. Within a module at most one such edge is selected in a matching. The other main pair edges (both first endpoints) are contained within the same six-row block. Each companion pair edge and connecting edge has consecutive global row endpoints, so crosses no disjoint edge. First-first main edges do not cross edges of a different module with any endpoints (its range is internal to the block); their same-root interactions are local signs excluded from Q. For crossing main edges of different modules, within one group endpoints are nested by reverse order, across groups interlace regardless of which first main row was chosen. Free shared-endpoint entries choose zero (same-root values already zero). Thus again B=T^T K_r T where T maps actual pair-edge vectors to the r parities counting crossing main edges by group (others ignored). It is surjective, actual rank r, radical ker T. No hidden grouping despite large local K5 root cliques.

### 4.1 Exact local signed even-star grouping yields positive parity weights

At t=0 have u=1/3, w=1/9. Condition on a subset C of selected connector edges; they are disjoint so any subset is allowed before local choices. This consumes some B1/B2 rows. In a given module define ν_i=1+w if its B_i is not consumed by a connector (companion potentially free), and ν_i=1 if consumed. The companion can be selected iff free and A_i not selected in the main-star even incidence subset. It supplies weight+w. Summing each allowed companion choice gives a common factor ν_1ν_2, replacing the effective weight of the main positive A_i incidence by p_i=u/ν_i, while both negative N_i and the negative S retain weight n0=−u.

For each even subset of actual main incidences, sum its possible matchings of that root with local signs: C3's Pf(J_even)=1 exactly. The group parity bit of this module is one iff S is selected, independent of the chosen pairing (then it is paired to exactly one first incidence). Thus let

  U_+ = (1+p_1)(1+p_2)(1−u)^2,
  U_- = (1−p_1)(1−p_2)(1+u)^2,
  E=(U_++U_-)/2,   O=(U_+−U_-)/2.

These are exact signed even/odd subset sums of the four first main incidences. The module's grouped parity masses, after the local pairing cancellations, are

  A = ν_1ν_2 E       (S absent),
  B = ν_1ν_2 (−u) O  (S present).

Since 0<p_i≤u, we have (1+p_i)/(1−p_i)≤(1+u)/(1−u), hence U_+≤U_-, O≤0, E>0. Thus A>0 and B≥0 for *every* connector pattern, despite negative main edges and local fermionic signs. Also |(A−B)/(A+B)|≤1 always.

If both companions free, p_1=p_2=u/(1+w)=3/10. Then (1+p)(1−u)=13/15 and (1−p)(1+u)=14/15, giving

  E=(169+196)/450=73/90,
  O=(169−196)/450=−3/50,
  (−u)O=1/50.

The conditional parity bias has magnitude (73/90−1/50)/(73/90+1/50)=178/187. Thus when fully free, each module provides a strictly nondegenerate positive parity law. If both blocked p_i=u gives B=0 and deterministic parity; this is explicitly accounted for below. No disjoint-root pairing overcount or sign discarded: it is the exact signed sum on the actual radical class after all local root pairings.

### 4.2 Connector probability and group spread

For a fixed connector subset, after the local cancellations the modules are independent with partition A+B>0, so the connector marginal is a genuine positive law proportional to w^|C| Π_modules (A+B). Adding a connector blocks at most one companion in each of two neighboring modules. The total local partition cannot increase when a free companion is blocked: unblocking it adds the option of that companion chosen (weight+w), which requires the corresponding main A incidence absent; summing all even subsets of the remaining four main incidences with other companion statuses gives a strictly positive total. To see this last sign claim, each effective remaining incidence weight q has |q|≤u<1, and its even-subset sum is exactly [Π(1+q)+Π(1−q)]/2>0, times any positive common factor; local Pfaffian sign sum still1. Thus selecting a connector rather than omitting it has conditional weight ratio≤w regardless of other connector statuses. Its conditional inclusion probability is at most q0=w/(1+w)=1/10 even conditioned on any partial history, just as in §2. All these are actual nonnegative grouped measures, not independent guesses.

For a group of L modules let F_i be the number with both companions free. A selected connector can destroy full-free status of at most two modules. Conditional on the chosen connectors, group parities are independent XORs of independent module parities, hence each group bias in modulus is at most (178/187)^F_i. Put α=(178/187)². Convexity collision as before gives

  V ≤ E_C Π_i(1+α^F_i).

For any set I of groups, number of not fully free modules there is at most twice the number of chosen connector edges incident to those modules. At most 2L|I| connector edges incident (two per module). The partial-history inclusion bound gives the exact mgf estimate

  E α^(Σ_{i∈I} F_i)
    ≤ [α(1+q0(α^(-2)−1))²]^(L|I|).

Let β_star be this bracket. It is strictly below .96: .9<α<.91, α^(-2)<100/81, q0=.1, so β_star<.91*(1+19/810)^2<.96. Therefore

  V ≤ (1+β_star^L)^r ≤ exp(r β_star^L).

With L sufficiently large fixed multiple of log(r+1), V→1 while the verified rank r is Θ(n/log n). These are true signed local-star sums with negative main pair weights and size-four even root subsets, plus positive connector interaction; they are not ordinary positive matching weights. This provides a genuine maxocc5 uniform-witness low-variance mechanism on a connected physical source, with every main root balanced exactly5. It does not claim every filler root can be made exact5 without affecting the proof, or that real Feige/Petrank hard source inventories have this module structure.

## 5. Relevance and boundary

The three analytic controls show that high rank does not prevent low stochastic variance: topology twin classes create repeated syndrome directions; actual local law supplies positive parity entropy in each; correlation is controlled by exact connector marginals or by monotone negative-activity matching partition. The negative path example shows even exponential total signed cancellation may coexist with near-uniform radical class sums. The main-star example additionally uses real degree-five mixed-sign root stars and their local Pfaffian pairing cancellation. All are built from explicit proper physical OR3 source roots/rows and uniform true witness law, not a freely invented pair graph. The favorable grouping can be recognized and checked from such actual structures, and then the variance bound is a genuine mechanical certificate to sample this partition. They remain easy YES families and do not establish a gap-preserving hard-source transformation into such structure, a generic favorable rank/entropy acquisition method, or any NP/QP containment. No new raw experiments beyond the explicitly parent-verified fixed rational path controls.
