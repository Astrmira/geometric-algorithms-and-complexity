# C2: exact Radon matching criterion, signed height-budget dual, and finite adversarial search

This attacks the height-only thin-offset problem by a different tool: projection convex-hull matching, rather than layer allocation or a chosen graph representation. The result is an exact decision criterion for every finite separated trace and an exact finite optimization framework for the smallest mean height needed by a whole prescribed bank. It also furnishes actual finite parabolic and anisotropically lifted spherical controls under small first-moment budgets. The search has not found an asymptotically superlinear counterexample or proved the universal endpoint.

The relevant current main sections \texttt{11-uniform}, \texttt{11-moments}, \texttt{11-contacts} and \texttt{11-profiles} were checked against their statements. This is a new tool for the height-only model of the anisotropic reduction, not a claim of global novelty for Farkas' lemma, Radon partitions or LP duality.

## 1. Exact height-normalized trace feasibility by projected convex combinations

Take a finite set of vectors \(B_i\in\mathbb R^3\), scalar heights \(W_i\), and margin \(\eta>0\). A height-only witness has affine score
\[
                  a+v\cdot B_i+eW_i,\qquad |e|\le1
\]
and absolute margin at least \(\eta\). For a proposed nonempty proper hit set \(H\), write \(O=P\setminus H\), with negative scores for hits. In checking existence of a witness it suffices to consider \(e=+1\) and \(e=-1\). If \(e\ne0\), divide every coefficient by \(|e|\), increasing the margin. If \(e=0\), the strictly separated projected base scores can be scaled large enough that adding \(+W_i\) or \(-W_i\) preserves the margin, as the sample is finite. Empty/full traces are immediate.

For \(e=+1\), the following criterion is exact:
\[
 \boxed{\begin{split}
 H\text{ is feasible at margin }\eta
 \quad\Longleftrightarrow\quad
     &\sum_{j\in O}q_jW_j-\sum_{i\in H}p_iW_i\ge2\eta\\
 \text{whenever}\quad
     &p_i,q_j\ge0,\ \sum p_i=\sum q_j=1,\
                       \sum_{i\in H}p_iB_i=\sum_{j\in O}q_jB_j .
 \end{split}} \tag{1}
\]
If the two projected convex hulls are disjoint the matching set is empty and every height assignment is feasible by base separation. For \(e=-1\), negate the height difference.

Necessity is immediate from taking the averages of the two separated score inequalities at a common projected barycenter. For sufficiency use Farkas' lemma on the four affine base coefficients \((a,v)\). The inequalities for hits and misses have rows \((1,B_i)\) and \(-(1,B_j)\), and right-hand sides \(-\eta-W_i\) and \(-\eta+W_j\), respectively. An infeasibility certificate is a nonnegative combination cancelling the four columns with strictly negative combined right hand side. The constant row makes its two sums equal and positive. Normalize them to one. It is exactly a matching pair of probabilities in (1) with height difference less than \(2\eta\), a contradiction.

The minimum height difference over the matching set is attained at a vertex whenever it is nonempty. The two normalization equations and three projected equality equations give at most five independent constraints on the nonnegative probabilities. At an extreme solution its total support contains at most five labels. Moreover it is an affine circuit: the underlying augmented base vectors have exactly a one-dimensional linear dependence on this support. Otherwise the normalization equation would still leave a nonzero direction preserving all equalities, contradicting extremality. Thus (1) can be checked exactly using all projected affine circuits of at most five labels whose two signs are split between the hit and miss sets. Degenerate stocks may have smaller circuits, including pairs of identical projected bases; the argument includes them.

### Extra structure on the actual parabolic retained features

Now take \(B=(T,T^2,Y)\). Assume the \(T\)'s are distinct and any four augmented base vectors \((1,T,T^2,Y)\) are independent. (The finite search below uses precisely these genericity conditions.) Every minimally dependent support has five labels, with a unique nonzero cofactor vector \(c\) up to scale. Its entries sum to zero and its positive and negative supports form mutually matching convex combinations after normalization by their equal total absolute sign mass \(m_C\).

No such circuit can have a singleton sign side. The equality of the first and second key moments with a single key \(T_i\) would give the other probability distribution zero variance, forcing all those distinct keys equal to \(T_i\). Therefore every circuit has a \(2\)-versus-\(3\) sign split. Moreover the sign sequence in increasing key order has at least three switches. If there were at most two, one could choose a degree-at-most-two polynomial with roots between the sign-switching adjacent key values and leading sign chosen so its value has the sign of every cofactor. The sum of its cofactor-weighted values would be strictly positive, contradicting annihilation of \(1,T,T^2\).

For each circuit set \(L_C(W)=\sum_i c_iW_i\). If a trace has exactly the negative circuit side in \(H\) and the positive side in \(O\), (1) is the single inequality \(e L_C(W)\ge2m_C\eta\); the other orientation negates it. Hence the entire trace family at a height assignment is decided by the three-state signs of the finitely many literal circuit gaps relative to \(\pm2m_C\eta\). This is not a probabilistic approximation of the geometric traces. It also shows why base-only traces and any trace supported on at most one vertical fiber are special cases, rather than arbitrary extra flexibility.

## 2. A signed circuit network and an exact minimum-mean-height program

Suppose now a finite bank of nontrivial target traces is prescribed on the retained base stock. Each base-separable trace needs no restriction on heights. For every other trace \(F\) and each circuit \(C\) split by it, let \(d_{F,C}=1\) if the positive circuit side is outside \(F\), and \(-1\) otherwise. With unknown normalized query height sign \(e_F\in\{1,-1\}\) and sign \(\sigma_C\in\{1,-1\}\) of its gap, the necessary conditions are
\[
                    e_F\sigma_C=d_{F,C}.
 \tag{2}
\]
This is a signed bipartite graph connecting target queries to the circuits they split. Inconsistent parity on a cycle forbids that bank in this height-only model even with arbitrarily large heights. If consistent, each connected component has just one free global sign. For a connected graph the entire choice of circuit orientations is fixed up to global reversal, not one independent choice for each query.

For a given consistent orientation of the required circuits, (1) reduces the simultaneous table feasibility and minimum absolute mean height to the LP
\[
       \min_W\sum_i p_i|W_i|
       \quad\text{subject to}\quad
             \sigma_C \sum_i\frac{c_i}{m_C}W_i\ge2\eta
                            \ \text{for every required }C .
 \tag{3}
\]
The probabilities \(p_i\) are arbitrary positive weights. Its exact dual, from splitting each unrestricted \(W_i\) into positive and negative parts, is
\[
      \max_{\alpha_C\ge0}2\eta\sum_C\alpha_C
        \quad\text{subject to}\quad
        \left|\sum_C \alpha_C\sigma_C\frac{c_i}{m_C}\right|
                                  \le p_i \ \text{for every label }i .
 \tag{4}
\]
In particular every such collection of nonnegative circuit flows is a direct lower certificate for the height budget. This follows simply by multiplying the inequalities of (3) by the flows and collecting the loads on each label. The LP theorem gives equality at the optimum when feasible. It is important that (4) constrains **signed** loads: large numbers of inequalities may reinforce each other as flows through shared labels and cancel their interior loads. Using only absolute per-circuit loads would lose this effect.

Subtracting any common affine function of \(B\) from the heights leaves every circuit gap unchanged, since its augmented base vectors sum to zero in the relation. Thus (3) also optimizes the minimum feasible absolute *affine residual mean* in the thin-height anisotropic invariant, not just one arbitrary zero reference. If the orientation graph (2) is connected, the minimum for that one fixed orientation is the global minimum over all choices of query signs, because the only other choice is simultaneously reversing every gap, achieved by \(W\mapsto-W\) with unchanged objective. If disconnected, different component signs must be considered; a certificate for one assignment is not automatically global.

### Signed-flow chain and parity obstruction

Here are exact finite controls on these mechanisms. Choose \(H\) mixture groups, each consisting of two distinct parabolic sites with
\[
       T=-u,\qquad T'=1/u,\qquad
       p=T'/(u+T'),\quad p'=1-p ,
\]
and take their \(Y,Y'\) so \(pY+p'Y'=0\). They all have the identical retained barycenter \((0,1,0)\) in \((T,T^2,Y)\), for arbitrary positive distinct \(u\). Put probability \(1/H\) on each group, internally split by \(p,p'\). Require all prefix queries separating the first \(j\) whole groups from the rest, \(j=1,\ldots,H-1\). All these queries must have the same height sign, since each separates the first and last groups which have the same retained barycenter. The mixed means \(m_j=\mathbb E(W\mid\text{group }j)\) must satisfy, after a common flip if needed,
\[
                        m_{j+1}-m_j\ge2\eta .
\]
Take flows \(\alpha_j=\min(j,H-j)/H\) on these consecutive-group matching inequalities. The signed loads on every group have absolute magnitude at most \(1/H\), hence on each actual label at most its total probability. Their objective gives
\[
                         \mathbb E|W|\ge
                         \frac{2\eta\lfloor H^2/4\rfloor}{H}.
 \tag{5}
\]
The bound is exact: choose both heights of group \(j\) equal to the equally spaced, centered sequence \(\eta(2j-H-1)\). The prefix scores can just be height thresholds, and the signed-load lower bound is attained. Subtracting an affine base function cannot change the gap and shifts all group means by the same constant, so the same lower bound applies to the optimized affine residual mean. This illustrates the network accumulation mechanism in (4) independently of the earlier avoiding-path argument. These particular nested traces do not form a hard hitting family; we use them only as an exact budget-control model.

For a simple parity obstruction take two disjoint base circuits \(C_1,C_2\). Let one target hit the positive sides of both, and another hit the positive side of \(C_1\) but the negative side of \(C_2\) (with remaining labels missed). Each target on its own is feasible by heights \(\pm\eta\). Jointly (2) would require the two query signs to agree by \(C_1\) and disagree by \(C_2\), impossible at any positive margin. This is independent of the height budget and can be checked before solving (3).

## 3. A finite exact search, with literal witnesses as an independent check

For a finite generic parabolic base of size \(n\), precompute all \(\binom n5\) integer cofactor circuits and their sign masses. For each candidate height vector (1) decides feasibility of all \(2^n\) subsets: for those circuits split by a proposed hit mask, their signed gap states must all be the same nonzero sign after orienting by which side is hit. If no circuit is split, the projected hulls are disjoint. This evaluates both height signs exactly. Given all feasible masks, the array of maximum feasible trace cardinality (or weight) contained in every complement can be computed by a subset maximum transform. It gives the exact strong-net size at every integral threshold, or the full finite weighted threshold profile. No heuristic range sampling enters those computations.

The exploratory search uses generic stocks with distinct keys, three transverse base constructions, and small integer height assignments. There is also one exhaustive bounded-grid control. Its numerical results do **not** suggest an asymptotically growing counterexample, and are reported as finite witnesses and a search method rather than as evidence of a universal upper bound.

* On an eight-label stock, exhaustive enumeration of all height vectors in \(\{-2,-1,0,1,2\}^8\) with absolute mean at most one, quotienting global sign reversal, covers 58,225 assignments. The maximum finite \(\tau/R\) over thresholds is \(15/8=1.875\), versus \(14/8=1.75\) for the base-only trace family. One maximizing height vector has mean \(1/2\); another vector at mean one raises the complete robust shallow pair count from 18 to 23. The exhaustive maximum is for this fixed base and discrete height budget only.
* On six independently generated generic stocks of sizes twelve and fourteen, thousands of deterministic randomized height-vector and probability-allocation trials find modest additional trace complexity and new pairs. The largest uniform finite ratio found is two on a twelve-label stock at threshold six, with required net size four and initial mean two. The largest weighted finite ratio found is \(1.96875\) on fourteen labels. These latter trials are not exhaustive.
* For the literal finite stocks used as representative witnesses we independently enumerate all possible sets of four active affine base inequalities for both \(e\) signs and solve each four-equation system exactly via an integer adjugate. This is a completely separate trace enumerator from the circuits. It is complete because for fixed \(e\) the affine-score feasibility polyhedron, if nonempty, has an extreme point: the normals span four-space, so it has no lineality. Equivalently one can move from any feasible point along a direction annihilating the active rows until an independent further bound becomes active; if neither direction ever stops there is a common null direction, impossible here. Each feasible mask therefore has a vertex with four independent active inequalities. The replay compares this enumerator with the circuit characterization on all 20,992 masks of four representative original stocks, with zero differences. Its exact counts are 52,352 candidate vertices, 112,792 active-constraint checks for feasible candidates, and 37,568 explicit circuit obstructions for both signs of infeasible masks.

Every recovered representative trace also has its actual physical witness at the anisotropic \(t=s^2T,y=s^4Y,z=s^5W\) scale from the previous result, with \(s=2^{-32}\). The replay retains one literal witness per feasible labeled trace; it recomputes actual spherical affine numerators against the rational table scores, verifies the physical spatial-normal bound and separation at margin at least \(s^5/4\) on every site. There are 2,208 recovered witnesses and 27,764 genuine physical sign and margin checks, not just a surrogate sign-rank matrix. On the reported lower-bound thresholds 347 candidate smaller selections are exhaustively checked against these true missed heavy queries.

## 4. Critical-bank optimization and exact certificates

Instead of minimizing heights to retain every trace of a hard finite sample, it is enough to retain a bank that excludes all selections of the desired smaller size. For a fixed stock and threshold choose a family of current heavy traces whose complements cover all such selections. A deterministic varied-score greedy cover and redundancy removal constructs a smaller bank. Solve (3) for its literal circuit constraints, then re-evaluate the resulting rational-height trace family.

In the twelve-label example at threshold six, all 220 three-label selections can be excluded by a bank of only 31 actual heavy traces (in the selected trial). This bank involves 201 projected circuits whose orientation graph is connected. Its optimum absolute mean height at table margin one is certified between
\[
                           0.8966996182
                  \quad\hbox{and}\quad
                           0.8966998042 .
\]
It improves on the initially found height mean two while retaining the exact lower requirement of four selected labels, hence finite ratio two. The search tried 45 greedy covers of this selection universe; the reduced-bank optimization is exact *for the chosen bank*, not a claim about the optimum over all possible hard banks or coordinate arrangements. The eight-label example at threshold five can use a similar reduced bank of 13 traces with eight required circuits (also connected). Its certified mean interval is \(0.3623608072\) to \(0.3623609096\), retaining the finite ratio \(15/8\).

We also optimize the entire heavy-query banks and some shallow-pair banks of the search controls. All whole-heavy-bank direction graphs in these examples happen to be connected. Several shallow-pair banks have multiple components, so their optimization certificates apply only to the chosen orientations, not to every possibility. The exact replay reports this distinction for each bank.

The small LP uses floating-point simplex solely to generate candidate primal heights and dual flows. For final certification, the heights are rounded to rationals and scaled up just enough to satisfy every exact signed circuit inequality; the flows are rounded down as rational multiples of the integer cofactor vector and scaled down just enough to satisfy every exact signed label-load inequality. The actual reported endpoints are rational primal and dual objectives, not the floating-point optimizer's status. The exact standalone certificate replay checks their full constraints with integer arithmetic: 21,054 trace/circuit orientation incidences, 3,851 primal constraints, 114 signed dual load bounds, and all ten exact weak-duality comparisons. It also checks the connectedness where global orientation certification is claimed, 1,625 heavy target traces, and 898 smaller selection exclusions.

The two optimized reduced banks are independently enumerated again by the actual four-active-constraint vertex method with their new rational heights, giving 620 and 132 feasible traces, respectively, and every one of their 44 target witnesses is lifted to real spherical points and checked with the true physical margin. All 248 smaller selections are excluded by those actual target witnesses. In the subsidiary matching-chain/parity controls the replay additionally verifies 144 barycentric-coordinate equalities, 96 signed dual label loads, 1,572 literal physical chain signs, and 24 literal independently feasible parity signs. No numerical optimizer is trusted as the proof of any of these finite conclusions.

## 5. What this does and does not establish

This gives three useful precise tools for the unresolved general height-only branch:
- complete finite trace feasibility from at-most-five-label convex matching certificates, with only two-versus-three alternating circuits on generic parabolic bases;
- a signed compatibility network and a height-budget primal/dual whose certified load accumulation can prove mean-residual obstructions;
- a reproducible finite adversarial search that can optimize the actual height mean of a hitting-critical family, while independently checking all retained witnesses as true spherical separated tests.

The finite ratios found (\(2\) or less on these samples) are modest and can be consistent with a universal linear theorem. The explicit chain demonstrates that a circuit network *can* force a large mean budget, but this particular chain has simple nested queries and is not a hard ε-net table. The results neither falsify the bare first-moment endpoint nor claim it is true. Extending from finite mixed-bank LPs to an asymptotic geometric upper or counterexample remains the goal.

## Reproduction and files

\`replay.js\` verifies the exact integer primal/dual certificates, orientation components and lower-bank selections without running any optimizer. \`trace_replay.js\` independently enumerates the fixed original finite stocks' actual witnesses and checks their physical scores. \`network_replay.js\` does the same for the optimized critical banks and the signed-load chain/parity examples. These three scripts together are the fast evidence replay. \`search.js\` reproduces the exhaustive eight-label and heuristic larger searches (may take a few minutes). \`critical_bank_search.js\` reproduces the LP-assisted greedy reduced-bank search, including exact post-checks; the stored data include the rational certificates as well as the search results. All are dependency-free JavaScript; run via Node. The upper/lower claims rely on the rational certificates, not on the heuristic search status.
