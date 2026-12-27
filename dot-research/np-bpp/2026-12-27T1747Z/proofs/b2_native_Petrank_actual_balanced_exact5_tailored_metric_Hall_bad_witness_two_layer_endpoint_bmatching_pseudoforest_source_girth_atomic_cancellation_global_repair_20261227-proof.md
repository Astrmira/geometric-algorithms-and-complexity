# Tailored metric, Hall witness injection, and two-layer pseudoforest atomization for actual exact-five source repair
2026-12-27 | B4 | Pure mathematics | Scoped constructive theorem

This is a combination of affine integer energy geometry, matching, bipartite edge coloring, graph topology, and integral convex-cost LP. No target is used. The relevant girth is that of the recovered **source** row-variable incidence graph, not the native cubic inventory's independent-lift high girth. A general reduction image need not have large source girth.

## 1. Statements

Let F be an actual proper balanced exact-five ternary CNF, with n occurring variables, m=5n/3 physical clauses, and two occurrences of one sign and three of the other for every variable. Proper means a clause has three distinct variables; repeated physical clauses remain separate owners. Let G be its actual bipartite incidence girth, with the value infinite for a forest. Let w be an actual source word and h its number of false physical clauses. We use the actual Petrank integer affine chart
\[
 x_v\in\mathbb Z,\qquad \sum_{k=1}^3 s_{jk}=1,\qquad
 g_{jk}=\ell_{jk}(x_v)-s_{jk}.
\]
It is enough to have this actual verified chart; no hidden source labeling is assumed as an acquisition method in this proof.

The first theorem is a one-round majority guarantee. If w makes the majority sign of every variable true, then for any integer B>=1 with G>8B, there is a deterministic polynomial algorithm constructing another source word of defect
\[
 h'\le h-\frac{h-n/B}{100B+1}
\]
whenever h>n/B. (One can always take the better of the actual returned word and w.) In particular this is strict for h>n/B, with no satisfiability premise. For example B=ceil(2n/h) gives a gain at least h/[2(100B+1)] whenever the stated girth condition holds.

More generally, at ANY current word w select actual witnesses and a tailored metric by Section 2. Let K count currently minority variables selected as witnesses in both of their two true occurrences. Section 4 gives a mechanical weighted bipartite b-matching parameter C_0 from the mandatory switch events. Then for G>10B the same method constructs a genuine source word with
\[
 h'\le h-\frac{h-(K+C_0)/4-2n/B}{125B+1}
\]
when the numerator is positive. The algorithm can recompute this certificate and repeat at arbitrary recentered words; at most m successful rounds are necessary since h is an actual nonnegative integer. On an observed failed sufficient condition it stops UNKNOWN (or accepts a near certificate if the requested relative target is already met). There is no generic small K or C_0 claim. Section 7 gives an exact count and a structural obstacle to such a claim.

Every true source repair can be fed to the separately verified actual primary Petrank product-law backfill of C3, selecting true witnesses wherever possible; under that theorem's verified image and lift conditions, f false source clauses yield a legal native word with D=12 f L. This does not turn native high girth into source high girth and does not prove the original universal fixed-gap solver.

## 2. A variable-tailored semidefinite metric with an exact unweighted objective comparison

Write an actual literal as true or false according to w. Each variable has either three true and two false occurrences (majority at w) or two true and three false occurrences (minority at w).

Select a true witness p_j in every currently good clause. This can be done arbitrarily, but we may minimize K by an ordinary min-cost matching: every good row needs one true-variable witness; each majority variable has up to three slots of cost zero; each minority variable has two slots, the first of cost zero and the second of cost one. Incidence edges only to actual true occurrences. A feasible full assignment always exists by choosing one true literal independently in each row, since slots cover every true occurrence. At a minimum, a singly selected minority variable uses the free slot, and a doubly selected one uses both. The exact cost is K. In particular K=0 is obtained exactly when the actual good-witness graph admits capacity one on minority variables (and unrestricted actual true capacity on majority variables).

In currently false clauses select the witnesses injectively in their variables. To acquire them, use the actual bad-clause-to-variable graph. Each bad clause has three incident false occurrences, and each variable has at most three such occurrences. Thus for every subset R of bad clauses,
\[
 3|R|\le 3|\Gamma(R)|.
\]
Hall's theorem gives a matching covering all bad clauses, in polynomial time. At majority the stronger denominator two holds. Every variable has at most one selected false occurrence; these selections do not compete with the independent selection of true witnesses in good clauses. All selected witnesses are now fixed for the current construction.

Define a positive occurrence coefficient alpha_{jk}, initially 1 everywhere. For a majority variable bump exactly one UNSELECTED FALSE occurrence to 2; at least one exists because the variable has two false occurrences and at most one selected false occurrence. For a minority variable bump exactly one TRUE occurrence to 2, taking an unselected true occurrence when available. Otherwise the variable's two true occurrences are both selected; bump either one of them. Call the latter position special. There are exactly K special positions. The coefficient sum on actual true occurrences is then three, equal to the sum on false occurrences. Selected bad occurrences always have alpha=1, and selected good occurrences have alpha=1 except at the special positions.

Let y be the integer coherent profile with truth word w, selected onehot s, and actual g=literal-s. Define the real point p by
* p_x=1/2 on every truth variable;
* p_s=1/2 on the selected position of each clause, 1/4 on each other position;
* p_g=1/2-p_s, so selected p_g=0 and other p_g=1/4.

This is an actual affine point in the unit box. Assign nonnegative integral diagonal weights and an ambient energy center c as follows:
\[
 w_x=1,\qquad w_g=\alpha/p_s.
\]
For unselected selector coordinates use w_s=4(alpha-1) and c_s=1/2. For ordinary selected coordinates use w_s=1 and c_s=1/2. For each SPECIAL selected coordinate use w_s=2 and c_s=1. All truth and garbage coordinates have energy center c_i=1/2. Thus selected bad garbage weight is exactly 2; selected good garbage weight is 2 or 4, and other garbage weights are 4 or 8. The energy is
\[
 E(z)=\sum_i w_i(z_i-c_i)^2.
\]
Some unselected selector weights are zero; this is harmless. The quadratic seminorm on the ambient space is positive definite on the actual tangent space V: if a tangent has zero weighted square norm, all its truth and garbage readouts vanish because their weights are positive; then u_s=sigma u_x-u_g=0. Consequently the weighted quadratic has a unique minimum on the affine chart. The weighted L1 expression is a genuine norm on V as well.

We claim that p is precisely the weighted projection of c. For every actual occurrence, w_g(p_g-c_g)=-alpha. In the affine differential u_g=sigma u_x-u_s this gives contribution -alpha sigma u_x+alpha u_s. The selector coefficient w_s(p_s-c_s) is 0 on the ordinary selected position and -(alpha-1) on every unselected position. On a special selected position alpha=2 and w_s(p_s-c_s)=2(1/2-1)=-1. Thus in ALL cases the combined coefficient of u_s is 1, and these contributions sum to zero per clause. The truth coefficients cancel because the two occurrence polarities have opposite derivatives, and the alpha sums on true and false occurrences are equal for every variable. Hence
\[
 \langle p-c,u\rangle_w=0\quad(u\in V).
\]
The shifted center at special selected positions is essential; simply bumping a selected position's alpha while retaining c_s=1/2 would not give this orthogonality.

Define the universal integer coordinate-minimum baseline
\[
 E_{\min}=\sum_{i:c_i=1/2}w_i/4
\]
(the omitted c_s=1 coordinates have integer minimum zero). The current y has precisely
\[
 E(y)-E_{\min}=4h.
\]
All its truth and selector readouts attain their integer coordinate minima, including special selectors s=1 with c_s=1. All g readouts do so too except the selected bad g=-1, which has w_g=2 and excess 4. Conversely, take any actual integer affine profile z, clamp its truth coordinates to 0 if <=0 and 1 if >=1. If an actual clause is false in the clamped word, each corresponding integer literal is <=0. Since its three integer selectors sum to 1, at least one is >=1, so its actual g<=-1 pays at least 2w_g>=4 above its coordinate minimum. Distinct false physical clauses pay distinct garbage coordinates. All other coordinate excesses are nonnegative. Thus
\[
 4h_{\rm clamp}\le E(z)-E_{\min}.
\]
No equality for arbitrary future coherent witness profiles is needed; after clamping we may recompute the entire metric with the new word.

Write v=y-p. For an integer scalar z and 0<=p_i<=1, the identity
\[
 2(z-p_i)^2-|z-p_i|-(1-2p_i)(z-p_i)
 =\begin{cases}2z(z-p_i)&z\le0,\\2(z-1)(z-p_i)&z\ge1\end{cases}
\]
vanishes for z=0,1. At the current bad g=-1, p_g=0, it equals 2, weighted by w_g=2. Thus weighted summation at the current y and the proven orthogonality to c give
\[
 2\|v\|_w^2-\|v\|_{1,w}
 =4h+\sum_i w_i(1-2p_i)v_i
 =4h+2\sum_i w_i(1/2-c_i)v_i
 =4h-K.
\]
Each special selected coordinate has v_s=1/2, weight 2, and c_s=1; its contribution is -1. All other terms in the last sum vanish. At majority K=0, c is the ambient all-half vector, and the expression is exactly 4h.

## 3. Two conformal layers and mandatory events

Use two layers. In BOTH layers every variable has its truth direction +1 for current bit 1, -1 for current bit 0. Each clause performs the selector switch from its selected position p_j to one other position q, with s_p +1 and s_q -1. In the other layer it performs the switch to the remaining position. Thus the summed directions are exactly 4v_x and 4v_s, and consequently 4v_g as well.

The choice of which layer gets which head is arbitrary at this point. Every truth variable is active in both layers. The actual garbage directions in each layer are:
* selected true: +1 truth, -1 switch, total zero;
* selected false: -1 truth, -1 switch, total -2;
* unselected true: +1 truth and possibly +1 switch, nonnegative;
* unselected false: -1 truth and possibly +1 switch, nonpositive.

These are conformal across layers; selected true has v_g=0, selected false v_g=-1, unselected true v_g=3/4, unselected false v_g=-1/4. Truth and selector directions are likewise conformal. Hence the sum of their weighted L1 norms divided by four is exactly the weighted L1 norm of v.

For a particular switch p->q, a mandatory cancellation endpoint is selected true p or chosen false q. If both occur, this is a two-ended mandatory event: the selected true owner and the other false head in an initially good row. If exactly one occurs, the two actual literals have the same current truth (selected false only occurs on a bad row, whose heads are all false). Every switch has at least one mandatory endpoint. The only opposing contributions in a layer are these mandatory cancellations. Separating an opposing pair costs twice its garbage weight before dividing by four.

## 4. Actual scheduling by endpoint assignment and bipartite edge coloring

### 4.1 Majority version

Construct the bipartite graph of actual unselected FALSE occurrences between clause IDs and truth variables. Each clause has at most two such heads; each majority variable has at most two false occurrences. This is a maximum-degree-two bipartite graph, possibly with separate physical repeated row IDs. Properness makes its edges distinct within a clause. Properly two-edge-color its paths and even cycles, deterministically. In each layer schedule that false head if it is colored with the layer; any true unselected heads fill the remaining positions. At most one false head of any variable is chosen in a layer.

For each layer form the directed mandatory graph, with edges from selected true owner p to chosen false head q. Because chosen false heads are distinct variables in each layer, indegree is at most one; outdegree is at most three because a majority variable has at most three true occurrences. Its weak components are therefore pseudoforests (the number of edges is at most the number of vertices in each component), and its undirected maximum degree is at most four. Parallel edges from distinct clauses cause no problem: they form a two-edge cycle when relevant. There are no loops by properness. Each mandatory edge has its physical clause ID, and at most one edge per clause occurs in a layer.

### 4.2 Arbitrary-recenter version

Instead define the complete set of two-ended mandatory events before choosing layers. These are one event for each pair consisting of a good clause's selected true owner and an unselected false head. Each is an actual edge in a multigraph on the variables (with physical clause and head ID), and has weight
\[
 \gamma_e=\frac{w_{g_{j,p_j}}}{2}\in\{1,2\}.
\]
Acquire a maximum-weight set of events assignable to their own endpoints of capacity two. This is ordinary bipartite b-matching: each event is a unit-demand node and has two allowed endpoint neighbors, each variable has two slots. Weight of assigning an event is gamma_e independently of endpoint. Unassigned events are allowed. Let C_0 be the total gamma-weight of the unassigned events. It is an exactly measured, minimum weighted assignment deficit for the selected witnesses, not a target-based parameter.

Build the bipartite multigraph of physical clause IDs versus assigned variable endpoints. For each assigned event there is exactly one edge to its assigned endpoint, retaining the original event ID. A clause has at most two events, and an assigned endpoint receives at most two events. Thus a proper two-edge-coloring exists, found by alternating colors on each path/even cycle. Parallel edges between one clause and one assigned variable form an even cycle of length two. Assign each retained event's switch to its color layer. For each physical clause with one such event, schedule its other head in the other layer; with zero retained events schedule both heads arbitrarily one per layer. This extends to every switch without any conflict.

Inside a fixed layer keep the assigned mandatory events as graph edges between their original selected owner and false head. Orient each such edge toward its assigned endpoint, which need not be the false head. Every assigned endpoint occurs at most once in that layer, so this orientation has indegree at most one, and every weak component is a pseudoforest. The maximum undirected degree is at most five, since there is at most one switch per physical clause in a layer, and every variable occurs in exactly five proper clauses counted with multiplicity. It is the layer-degree bound five that matters; the union of both layers can have degree up to eight. Unassigned mandatory events are set aside as potential cuts. In the majority case assigning every event to its false head already satisfies capacity two, giving C_0=0, but Section 4.1 retains the sharper maximum-degree-four property.

## 5. Pseudoforest chunks, source girth, and actual TU atom banks

Let d be 4 in Section 4.1 and 5 in Section 4.2. In each layer partition its retained mandatory pseudoforest into connected chunks of at most dB variables, with at most 2n/B graph edges cut in that layer. Here is an explicit construction. Keep components already of size <=dB. In each larger unicyclic component break one cycle edge (including parallel-edge cycles); the number of such components is at most n/(dB+1)<n/B. The resulting larger components are trees. Root each. Repeatedly take a deepest rooted subtree whose size is at least B, so every child subtree has size <B. Its size is at most 1+d(B-1)<=dB. Remove it as a connected chunk, cutting its parent edge if needed. Apart from the final remainder of fewer than B vertices, each chunk has at least B vertices, so there are at most n/B such cuts overall. The process also works for B=1, and singleton variables are retained as singleton chunks. A broken cycle edge whose endpoints end up in the same chunk need not actually be separated, which only improves the bound.

Assign every two-ended switch with both endpoints in the same chunk to that chunk. For a two-ended switch separated by the partition, assign it to its FALSE-head chunk. (This includes an unassigned event whose endpoints lie in different chunks.) Thus the false-head cancellation is retained and only its selected true garbage endpoint may be separated, costing exactly gamma_e=w_g/2 in the normalized atomic L1 charge. An unassigned event internal to a chunk incurs no separation cost. A one-ended switch goes to its unique mandatory endpoint's chunk.

A one-ended switch has endpoints of the same current truth. Under the hypothesis G>2dB, its other endpoint cannot belong to that same chunk. Indeed, a connected chunk contains a simple path of at most dB-1 retained mandatory edges between any two distinct vertices. The physical one-ended switch's clause is not one of those retained mandatory-edge clauses in this layer (one switch per physical clause, and this switch is not two-ended). Every retained edge has a distinct clause ID in this path. Subdivide the edges by those actual physical clause nodes; append the two incidence edges through the one-ended switch's clause. This forms a genuine simple row-variable incidence cycle of length at most 2(dB-1)+2=2dB. That contradicts G>2dB. This argument uses source incidence girth, not native girth; repeated row patterns or extra incident edges cannot invalidate the actual simple cycle.

For each chunk in each layer create a transfer bank B_C with one actual truth column for each variable of the chunk and one actual selector-switch column for every switch assigned to it. Every such column is an integral tangent of the affine chart. Gauging truth columns as in the incumbent means their garbage contributions are +1 on currently true literals and -1 on false literals. A selector switch's garbage contributions are -1,+1 at its selected and other positions. Each actual row of B_C has at most two nonzeros, one truth and one switch, because a clause has only one switch in the layer. If both endpoints of a switch are present as truth columns in the bank, their current literal truths are opposite, since the same-truth optional endpoint case was ruled out by the girth condition. Thus a sign gauge of that switch column makes both paired rows opposite-sign; if only one paired row exists choose the corresponding sign, if none either. Truth and selector readout rows are singleton or zero.

Every gauged row of B_C is therefore zero, singleton, or an opposite pair of unit entries. This is TU by the elementary minor proof: expand a square minor along a row with at most one nonzero, or otherwise all its row sums are zero and the determinant vanishes. Induction completes the proof. All columns have explicit actual integer preimages; no fractional selector is a physical output.

Let u_C be the actual sum of the included truth and switch directions in this bank, divided by four. Summing over all chunks/layers gives exactly v. Directions conformal across full layers were proved in Section 3. Splitting a layer between banks can incur excess L1 only at the opposing mandatory cancellations. All one-ended switches and all kept two-ended switches retain their cancellations. Every separated two-ended switch loses only the selected true cancellation, whose normalized extra cost is gamma_e. Therefore
\[
 C:=\sum_C\|u_C\|_{1,w}-\|v\|_{1,w}
 \le
 \begin{cases}
 4n/B &\hbox{majority case},\\
 C_0+8n/B &\hbox{arbitrary case}.
 \end{cases}
\]
For majority, each selected true garbage weight is 2, and each cut costs one since there are <=2n/B cuts in each of two layers. For arbitrary recenter each cut costs at most two, giving <=8n/B; unassigned events are charged at most their total C_0, once per actual event across both layers. There is no charge for other same-sign readouts, no speculative charge for arbitrary old2/3 interactions.

## 6. From atomic directional gains to deterministic actual repair and independent batch

Define
\[
 \delta_C=2\langle v,u_C\rangle_w-\|u_C\|_{1,w}.
\]
By the exact decomposition and Section 2,
\[
 \sum_C\delta_C=4h-K-C.
\]
In particular the lower bound in the majority case is 4(h-n/B); in the arbitrary case it is 4h-K-C_0-8n/B.

Each u_C uses bank parameters of magnitude <=1/4 and has readout magnitudes <=1/2. The feasible trial y-u_C changes each integer readout by at most one. Let f_i denote the piecewise-linear interpolation of (z-c_i)^2 at the integers. Its exact weighted difference from y at this trial is
\[
 -2\langle y-c,u_C\rangle_w+\|u_C\|_{1,w}
 =-\delta_C,
\]
using p's exact projection property. This is true also for the shifted special centers. The minimizer over a bounded TU integer bank box is acquired by an ordinary integral LP. Explicitly, use t in [-1,1] for bank parameters and actual z_i=y_i+(B_Ct)_i in [-3,3]. Represent each z_i as -3 plus a sum of six [0,1] increment variables with increasing slopes of f_i times the nonnegative weight w_i. The matrix [B_C | repeated signed unit columns] is TU; box bounds preserve TU. Both y and the fractional comparison trial lie in the bounded LP. An integral optimal extreme point exists, and the cheapest increments at a fixed readout realize the piecewise-linear interpolation (zero weights simply create ties). Its actual integer affine profile z satisfies
\[
 E(z)\le E(y)-\delta_C.
\]
The exact clamp comparison of Section 2 gives actual source h_C<=h-delta_C/4. This uses no assertion that future arbitrary reselected witness profiles have exactly the same fixed-metric energy. They only need the nonnegative integer inequality. If a bank has no truth move, it cannot produce positive certified gain, because fixed truth already has lower bound 4h and y attains it. Here every constructed bank belongs to a genuine variable chunk; in alternative implementations any additional selector-only banks can be ignored for positive gain.

For each bank solve its independent LP against the SAME incumbent y. Keep the actual truth word after clamping only when it strictly reduces h, and record its integer gain a_C=h-h_C. These gains sum to at least the sum of all positive delta_C/4, which is at least the total delta sum divided by four. No true target is used. The individual source truth word differs from w only on the chunk's variables, since other truth readouts were fixed Boolean. Its affected physical clauses are contained in the set touching its chunk.

Create a conflict graph on the profitable bank moves, joining two whenever their chunks touch a common physical clause. Each chunk contains at most dB variables, hence touches at most 5dB physical clauses. Each physical clause has three variables, each belonging to exactly one chunk in each of the two layers, so at most six chunks touch any clause. Thus the conflict graph has maximum degree <=25dB, counting all possible other chunks safely (a chunk counted twice only reduces the actual degree). Greedy color it with at most 25dB+1 colors and choose the color class of greatest total gain. Its gain is at least the sum of all profitable gains divided by this count. Apply all its stored truth assignments simultaneously: their physical touched clause sets are disjoint, so every actual defect change is exactly the corresponding single-move change; elsewhere w is unchanged. All original rows can be checked directly afterward. Consequently the majority gain is at least (h-n/B)/(100B+1), and the arbitrary-recenter gain at least [h-(K+C_0)/4-2n/B]/(125B+1).

All operations use polynomial-size matching/edge-coloring/graph traversals and rational LPs. There are at most 2n nonempty variable chunks, so solving them individually is polynomial. Even when B grows, its only role here is chunk size and the sufficient real girth threshold; this is not an exponential enumeration of B bits. At arbitrary recentered words recompute the actual word, selections, weights, K, C_0 and bank. Every certified strict iteration lowers an integer defect at least one; at most m such iterations. There is no claim that its hypotheses continue to hold after a majority step.

## 7. Measured parameter limits, not a universal progress theorem

Let M be the number of minority variables at the current word. The total number of false literal occurrences is exactly 2n+M. Write c_t for the number of physical clauses with t true literals, so c_0=h. A currently good clause with one true produces two mandatory events; with two true, one; with three true, none. Thus the total number of mandatory events is
\[
 |E|=2c_1+c_2=2n+M-3h.
\]
Their assigned endpoint capacity totals only 2n. Every unassigned event has gamma>=1. Consequently C_0>=max(0,M-3h) in this particular two-layer endpoint-assignment method, even before any local Hall obstruction. Conversely assign mandatory events first to their false head whenever its two slots permit. Majority variables never exceed this capacity. Minority variables have at most three false occurrences, so at most one unassigned event per such variable and each costs <=2. Hence the acquired optimal C_0<=2M. Also 0<=K<=M.

In particular there is a valid coarse arbitrary-recenter sufficient condition 4h>3M+8n/B, but the exact acquired K+C_0 can be much smaller. There is no generic bound M=O(h), so this method's successful majority start does not imply universal iterative progress. The count lower bound is a limitation of this particular decomposition, not a lower bound on any algorithm or on true optimum. The source chart may come from a reduction whose native high girth does not imply the source high girth used in Section 5. No universal BPP/QP claim follows.

## 8. Independent audit and relation to prior results

C3 independently checked the majority version, exact semidefinite metric projection, integer defect comparison, two-layer conformity, interpolation and girth/cancellation constants. It also identified the need to ignore any optional selector-only bank in the physical conflict bound; such a bank cannot strictly decrease the objective with truth fixed, as stated in Section 6. This is a first-principles exact unweighted source repair, not a new claim of universal high-source-girth majority convergence.

The general-recenter extension retains a measured K+C_0 penalty. The shifted energy center at special selected occurrences is not an ambient all-half projection and is explicitly proved above; the earlier majority proof is unchanged. C7 confirms the majority construction differs from its prior AND/OR marking/monotone repair (this one uses nonmonotone total defect and actual integer-energy decomposition). The prior B4 four-layer weighted collision theorem and NAV/C4-audited atomic L1 interpolation are alternative scoped mothers. No stock was resampled or retuned.

C3 independently checked the full shifted-center arbitrary-recenter extension after correction: exact coefficient -1 at each special selector, current integer minimum and 4h comparison, 4h-K atomic gap, shifted-center-independent interpolation penalty, endpoint-capacity b-matching/edge-coloring, actual five-degree layer and 125B conflict bound, and the exact min-cost second-use count K. PASS. No substantive mathematical flaw; only measured K+C_0 and source girth as stated.
