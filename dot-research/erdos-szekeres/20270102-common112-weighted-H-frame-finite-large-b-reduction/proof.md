
# Weighted H-chain frame compression and a bounded residual problem for common-(1,1,2), A=a=3

**Theorem.** A hypothetical overweight original common-(1,1,2) stock with A=a=3, b>=16, K=b+2 and n>6b-5 gives a real frame of at most 30 points with six disjoint labeled H macro-edges. Every macro weight is b-3-delta_i with delta_i nonnegative and sum delta_i<=10. No two macro-edges can concatenate through an H path. The ordinary convex maximum and rotated b-rank inequalities imply a finite set of individual deficit inequalities involving only the frame coordinates and original small labels, with the large parameter b cancelled. Thus the large-b exact count is reduced to a bounded **necessary weighted-frame deficit problem**; the required finite deficit inequality has not been proved. This compression does not require an unrestricted angular lift, which is already known to fail, nor a raw central row cut.

The weighted expansion statement below is also valid for arbitrary common-(1,1,d) parameters and any disjoint family of H chains.

## 1. Real H-chain macro expansion

Use the original angular sectors L,M,H with the two exterior cup bounds one. In particular every consecutive H-only pair of edges turns cap. Let P be an actual general-position stock. Partition some of its points into disjoint H chains R_i, whose edges are all H in increasing x order. Keep the first and last point p_i,q_i of each non-singleton chain, keep each singleton, and keep all remaining points. The resulting original-coordinate subset F is the frame. Assign the marked directed H edge p_i->q_i in F the integer weight
$$
 w_i=|R_i|-1.
$$
The weight is used only in H portions of caps. All other cap edges, and every cup edge, have unit weight.

Any upper cap in F using one or several marked macro-edges can be expanded to an actual upper cap in P by replacing each marked edge with its own complete original H chain. Indeed all preceding edges of a cap before an H edge are H, and all following edges either H or from lower sectors. The expanded H block is still strictly decreasing in slope, including all joins with adjacent H edges, by the H cup bound one. Any following M or L edge has smaller slope than every H edge. Distinct expanded chains have disjoint internal points; none of those internal points is in F at all, and the x-intervals of their edges on this cap are ordered and disjoint. Therefore the expanded upper cap has exactly its former weighted edge length.

Take any frame cup with the same left/right extrema as this upper cap. Both chains are actual strict paths in P after expansion; the lower cup's internal points lie below the common chord and the upper cap's internal points above it. They have no shared internal vertex. Thus the sum of the weighted upper-cap length and the ordinary lower-cup length is the size of an actual convex polygon of P. In particular
$$
 \chi^{w}(F):=\max_{u<v}\bigl(U_F(u,v)+C_F^{w}(u,v)\bigr)\le\chi(P)\le K,
$$
with the singleton convention harmless. Here C_F^w is the longest decreasing-slope upper cap in F with weights as above, and U_F the ordinary increasing-slope cup. This proof is simpler and stronger than checking a sufficient below-support region for replacing an upper edge: it works for *any* marked H edge actually appearing in the upper cap, even with all other frame vertices unrestricted.

The same expansion holds for an H/M cap, since it begins with an H block followed by M. The outgoing L marker from its root (if present in F) is an actual original edge. Thus
$$
 \beta_F^{w}(u)+Lout_F(u)\le b
$$
for every frame vertex u. All unweighted original direction bounds are preserved by heredity. These are necessary inequalities on the actual frame, not an exact reconstruction theorem: inserting chains into an arbitrary new frame may create other maximizing paths not captured by its weighted original-edge paths.

## 2. Six global label chains and the 18-point remainder

Specialize to A=a=3,d=2, b>=3, K=b+2. Use the previously proved actual two-sided inversion rank separator (repository dot-research/erdos-szekeres/2027-01-02-middle-two-sided-inversion-rank-separator/proof.md). This is a dependency, not a new assumption. It constructs labels 0<=i<=j<=A on the original stock except the optional unique alpha=beta=0 hinge, using the original actual alpha,beta. Every M edge changes at least one label; each fixed j group of alpha<=1 points is a genuine H chain; each fixed i group of beta<=1 points is a genuine L chain. Both-high points alpha,beta>=2 have 1<=i<=j<=A-1. Every L edge strictly increases alpha; every H edge strictly decreases beta. We only use these already established properties here.

Call a vertex exceptional iff alpha=3 or beta=b. The exceptional set is all M, as proved in the same record. Its size is at most C(A+d,A)=10 by ordinary cups and caps (only M edges, cup<=3 and cap<=2). Unlike the preceding global H-word packet, we use the sharper two-sided labels to cover even the beta=2 row.

Partition all *nonexceptional* vertices having beta>=2 into precisely six possible chain classes:
- Three interior classes I_(i,j), (i,j)=(1,1),(1,2),(2,2), containing alpha=2 vertices of that label pair. They contain no M pair by the strict label change and no L pair by equal alpha, so all pairs H.
- Three side classes T_j, j=0,1,2, containing alpha<=1 vertices of that j label. These are H chains by the old separator.

Every point in these classes has 2<=beta<=b-1. Since H strictly decreases beta, each class R_i has cardinality at most b-2. Allow empty classes, and write
$$
 \delta_i=b-2-|R_i|\ge0.
$$

Let E be the rest of the original stock. Its cardinality e is at most 18: at most 10 exceptional points; nonexceptional points of alpha=2,beta<=1 at most three (one per fixed i in {1,2,3}, because the corresponding L chain strictly increments alpha); remaining corner alpha,beta<=1 at most five including the optional removed hinge. The latter bound is the A+2 corner theorem from the archived arbitrary-d corner-shell proof, also recalled in the earlier common112 diagonal-debt packet. No artificially recomputed label ranks are used.

Thus the exact original point count is
$$
 n=\sum_{i=1}^6(b-2-\delta_i)+e
  =6b-12+e-\sum_i\delta_i.
$$
The canonical count is W=6b-5. If n>W, integrality forces
$$
 \sum_i\delta_i\le e-8\le10.
$$
In particular e>=8, and for b>=14 every one of the six classes has at least b-12>=2 points. Their two-endpoint frame, together with E, has at most twelve plus eighteen =30 actual points. No lower estimate on the original stock and no periodic lift is needed for this bounded frame.

## 3. Large-b surplus makes the macro-edges mutually non-chainable

For those six classes their weights are exactly w_i=b-3-delta_i. Suppose some last endpoint q_i has an H path to a different first endpoint p_j. The marked edges and any such connecting H path give a weighted H cap of length at least
$$
 w_i+1+w_j=2b-5-\delta_i-\delta_j.
$$
By the rank expansion theorem this cannot exceed b. But delta_i+delta_j<=10, so it is >b for b>=16. Contradiction. In this large-b regime even a direct H comparison q_i->p_j is impossible. Consequently at most one macro-edge can occur in any upper cap (all such H edges come in its initial H block), and likewise in any H/M cap. This reduction of interactions is a consequence of true original geometry and the exact integer surplus account.

## 4. The deficit inequalities where b cancels

In the frame use unweighted longest path matrices H_F, C_F, U_F for H-only caps, ordinary caps, ordinary cups, and beta_F for H/M cap-out. Allow same-vertex trivial paths and omit unreachable pairs. These ranks are computed directly on the frame, not substituted for the original alpha,beta annotations.

For each marked edge p_i->q_i define
$$
 \begin{aligned}
 G_i &= \max_{u\le p_i,\ z\ge q_i}
 \{H_F(u,p_i)+C_F(q_i,z)+U_F(u,z)-2\},\\
 R_i'&=\max_{u\le p_i}
 \{H_F(u,p_i)+\beta_F(q_i)+Lout_F(u)\}.
 \end{aligned}
$$
Each sum with finite terms is a true frame upper cap, or H/M cap, passing through the marked edge. The H prefix can be joined through the marked edge and any cap suffix, because all consecutive H edges turn cap and M/L are flatter. Thus the weighted expansion yields exactly
$$
 \begin{aligned}
 (b-3-\delta_i)+H_F(u,p_i)+C_F(q_i,z)+U_F(u,z)&\le b+2,\\
 (b-3-\delta_i)+H_F(u,p_i)+\beta_F(q_i)+Lout_F(u)&\le b.
 \end{aligned}
$$
Equivalently
$$
 3+\delta_i\ge \max\{3,G_i,R_i'\}.
$$
These are individual inequalities on a fixed-size frame, independent of large b. Proof of equivalence to the *marked-edge* portion of the weighted constraints: when b>=16 in an overweight candidate, no path has two marked edges by Section 3. All paths with one have exactly this decomposition, and their conditions are precisely the displayed bounds. Ordinary unmarked paths still have the original unweighted constraints and are not asserted to disappear.

The original beta rank span gives another small account. Write
$$
 t_i=b-1-\beta_P(p_i),\qquad s_i=\beta_P(q_i)-2.
$$
Then t_i,s_i>=0 and t_i+s_i<=delta_i, because the actual H chain has w_i edges decreasing beta by at least w_i. Thus both endpoint-rank offsets also lie in {0,...,10} in a hypothetical surplus frame. Every edge retains its actual sector and all inherited rank and label inequalities. For example top-to-top H edges strictly increase the t offset, bottom-to-bottom H edges strictly decrease s, and no bottom-to-top H is possible. An original low-beta remainder point has beta<=1; an original exceptional point still cannot have any incoming H or outgoing L in the frame. We keep these annotations as necessary conditions, not as claims that all original rank witnesses survive compression.

A sufficient finite goal for the original *large-b* conjecture is now:
$$
 e\le 7+\sum_{i=1}^6\max\{0,G_i-3,R_i'-3,t_i+s_i\}
$$
for every relevant actual annotated frame of the kind just obtained, or the corresponding inequality with any additional valid lower bounds on delta_i. Indeed the right-hand sum is at most sum delta_i, contradicting e>=8+sum delta_i in an overweight stock. This is a concrete bounded residual inequality on at most 30 points, not a completed theorem. The coarse annotations may not be sufficient; more inherited constraints may be necessary. The finitely many smaller b=3,...,15 cases also remain except for the already separately closed b=3 exact-13 case. This reduction does not turn a failure in an abstract or unrestricted frame into an original geometric counterexample.

## 5. Additional general compression with unbounded outer parameter

For arbitrary common-(1,1,d) with a=d+1, the prior global H-word packet supplies a coarser uniform variant not requiring the special d=2 separator: select P*={beta>d,alpha<a}, partition it into T=C(A+a-2,A-1) real H word chains and retain their endpoints. Each has at most b-d points. The complementary stock has bounded size
$$
 E_{max}=(d+1)\binom{A+a-1}{A}+\binom{A+d}{A}.
$$
Indeed alpha=a points are all M (no H incoming, no L outgoing), so at most the second binomial; for each fixed beta<=d level with alpha<a, no H edge exists and the ordinary cup/cap lengths are at most A,a-1, giving the first binomial per level. This deliberately coarse bound is sufficient for size-independence.

Writing the canonical W=Tb-c_* with c_*=T(d-1)-C(A+d-2,d-2), define c_i=b-(|R_i|-1) for each nonempty chain including singleton. For sufficiently large b an overweight stock must have all T classes of length>=2, since missing or singleton classes reduce at least b-d-1 points while the complement has bounded size. Then
$$
 \sum_i c_i\le E_{max}+T+c_*-1,\qquad c_i\ge d+1.
$$
For instance b>E_max+c_*-(T-1)d suffices for all classes to have two endpoints, and b>E_max+c_*-(T-2)d excludes any two macro-edge concatenation by the same sum argument as Section 3. The exact finite constants are intentionally not optimized; the sharper rank-two special case is above. The weighted frame inequalities and cancellation of b are identical, with 2 replaced by the fixed k0=A+a-d-2. No universal exact count follows from this reformulation alone.

## 6. Native controls and dependencies

The self-contained Node replay uses the old two-sided separator labels for the A=a=3,d=2 instances, and the preceding general H-word coding for the independent ladder instances. It verifies every same-class edge is real H, the separate rank annotations and complement cardinality, the exact weighted convex/rank path maxima on the retained actual frame, each individual deficit inequality, and the upper bound obtained by summing the computed deficit lower estimates. The deterministic canonical integer word stocks retain just 19 frame points with e=7 and all six deltas zero, independent of b (within the tested range). The default bank contains 36 canonical, 22 actual omission ladders, 2376 random valid tables, and 40 accepted true near-equality perturbations from 1600 attempted; 19,323 original points, 17,061 retained frame points and 964 marked non-singleton chains. All tested summed deficit estimates are at most the target. This last observation is not an all-size proof. Noncanonical random valid tables and perturbed near-equality stocks give additional exact controls. The replay deliberately recomputes all direction ranks and rejects any boundary-parallel candidate before using those controls. Any finite observed exactness of the residual inequality is not used to prove the all-size necessary reduction.

Dependencies preserved in repository dot-research/erdos-szekeres:
- 2027-01-02-middle-two-sided-inversion-rank-separator/proof.md
- 2027-01-02-arbitrary-middle-d-refined-corner-shell/proof.md
- 20270102-common112-diagonal-debt-small-outer-improvement/proof.md
- the earlier global H-word/critical cut packet.
The main repository sector22.md inspired bounded frame compression, but its two-chain base model is not being applied outside its hypotheses. The macro replacement proof here uses the present actual H sector and is self-contained.


## 7. Removing every remaining b-dependence: a finite necessary frame model

This section makes the large-b reduction entirely finite. It explicitly distinguishes equivalence of **the weighted frame inequalities under a symbolic annotation** from equivalence to original physical stocks; the latter is not claimed.

The roles of an exceptional point are more precise than the crude exceptional bound 10. The both-high exceptional stock occupies at most one point in each of the three interior ordered label slots (1,1),(1,2),(2,2). The low-alpha exceptional points have beta=b and one per fixed j in {0,1,2}; the low-beta exceptional points have alpha=3 and one per fixed i in {1,2,3}. These follow from the prior separator and the fact that every exceptional pair edge is M. Thus the exceptional count is even <=9, so e<=17, delta sum<=9 and the frame <=29 points. We retain the conservative 30/10 constants above for simple finite thresholds.

For the finite relaxation, **promote every exceptional alpha=3 vertex with original beta>=2 to symbolic beta=b**. This is not an assertion that its actual beta changes or that a new stock realizes it. Exceptional vertices have no actual incoming H and no outgoing L: the former from alpha=3 or if beta=b from strict beta decrease, the latter from beta=b or strict alpha increment. Therefore increasing its beta preserves all inherited H rank inequalities involving it (it can only be the source of such an edge), preserves the outgoing-L marker bound, and only relaxes any lower bound from an actual H/M cap. The threshold flag beta>=2 used in the old label separator is unchanged. Other exceptional vertices already have beta=b, or have alpha=3 and beta=0/1, which we leave fixed. No high-rank nonexceptional remainder exists.

All retained points now have one of two symbolic beta bands:
- **top**, beta=b-kappa. For each macro first endpoint, kappa=1+t_i is between 1 and 11. For each promoted or original top exceptional point, kappa=0.
- **bottom**, a fixed integer beta in {0,...,12}. At each macro last endpoint it is 2+s_i; all low-beta remainder points have exact beta 0 or 1.

For b>=40 these bands are strictly separated. The first beta relation of an actual H edge is a finite check: top->top requires kappa(source)<kappa(target), bottom->bottom requires beta(source)>beta(target), top->bottom is allowed, bottom->top forbidden. In particular the same holds for H paths. At every point retain the actual alpha annotation (0,...,3), with alpha at least its unweighted frame L/M cap-in rank, and alpha+Hin<=3. Every L edge must strictly increase alpha. At each top point require kappa>=Lout; for bottom points b>=40 makes beta+Lout<=b automatic. Retain the exceptional no-Hin/no-Lout property and that their pair edges are M.

The old two-sided separator can also be restricted to the frame as finite flags. Keep the original classifications of every frame edge in F_high,F_low (the disjoint inversion sets), rather than recomputing possibly larger free-edge memberships after deletion. Transitivity, complement transitivity and disjointness survive restriction to a subset. The forced M two-edge cap classifications do as well; each L edge is high, each H low; high M membership forces alpha(target)>=2 and low M membership forces the original threshold beta(source)>=2. Assign each non-hinge frame vertex the inherited i,j labels, with the original margins ell=1[alpha>=2], tau=1[beta>=2], ell<=i<=j<=3-tau. The maximal-high M edges (those outside F_low) and special H with beta(source)<=1 strictly increment i; maximal-low M edges and special L with alpha(target)<=1 increment j. All other separator comparisons cited above can be retained as finite checks. There is no dependence on an exact promoted beta value beyond its threshold and band. The optional original (alpha,beta)=(0,0) hinge has no i,j; at most one such point.

The finite role inventory is:
- six disjoint marked actual H pairs, three I_(i,j) of alpha=2 and labels (1,1),(1,2),(2,2); three T_j of alpha 0/1 and fixed j=0,1,2. Their first endpoints have the top beta annotation, their last endpoints the bottom beta annotation. The two endpoints of a T class need not have equal i labels.
- at most one both-high exceptional point in each of the three interior slots, alpha 2/3 and symbolic top beta;
- at most one low-alpha top exceptional E_T for each j=0,1,2, alpha 0/1 (if alpha=0 then i=0), beta symbolic b;
- at most one low-beta exceptional E_S for each i=1,2,3, alpha=3 and beta 0/1 (if beta=0 then j=3);
- at most one low-beta nonexceptional S point for each i=1,2,3, alpha=2 and beta 0/1 (again beta=0 implies j=3);
- at most five corner points alpha,beta<=1. There is at most one optional dead hinge (0,0), at most one point of each mixed rank (0,1),(1,0), and the (1,1) points are an ordinary M cup with strictly increasing i and j. The alive corner including the optional mixed-rank endpoints is a cup of at most four vertices by the earlier corner lemma. For (0,1) the i label is zero (no High incoming edge); for (1,0) the j label is three (no Low outgoing edge). In particular all alive corner labels are distinct. These extra two endpoint labels follow directly from the definitions of the High/Low graphs and strict alpha/beta rank changes.

Every exceptional label pair is unique, not just within a role, because all their comparisons are M. The small offsets of the macro pairs have delta_i>=0 and t_i,s_i>=0, t_i+s_i<=delta_i, sum delta_i<=10, e>=8+sum delta_i. The six H macro-edges do not concatenate through an H path, as proved above.

Here are the full weighted path inequalities with b eliminated for this finite model. Compute unweighted frame H/cup/cap matrices and beta_F. A frame unweighted upper cap and cup have a true convex size <=frame size<=30, automatically <=K=b+2 for b>=40. A top vertex has symbolic beta>=b-11>=29, so every unweighted frame H/M cap from it, of length <=29, satisfies its symbolic beta bound automatically. At bottom vertices require the unweighted beta_F<=their exact finite beta annotation. The H order forbids any bottom vertex reaching a macro first endpoint.

No weighted convex polygon or H/M cap can use two marked edges. For a path with one marked edge, the inequalities reduce precisely to the following finite conditions:
- every G_i in Section 4 is <=3+delta_i;
- for every top u reaching p_i by H (including u=p_i), require
$$
 H_F(u,p_i)+\beta_F(q_i)+\kappa(u)\le3+\delta_i .
$$
A path from a bottom u containing a macro-edge is excluded by the finite H-edge order just stated. The latter inequality is exactly the per-root weighted H/M cap bound beta_F^w(u)<=symbolic beta(u) for paths through that macro, obtained by cancelling b. Along with the finite Lout marker check it implies the weighted rotated b-rank inequality. Equivalently the weaker R_i' inequalities in Section 4 follow; retaining the per-root condition is stronger. This is an exact finite replacement for checking the weighted frame path bounds under the promoted annotation at any b>=40, not just a crude upper bound on their length.

Consequently a hypothetical original counterexample of any b>=40 yields an actual at-most-30-point frame sign pattern (sector classification on each forward connecting edge, all strict triple orientations, and its x-order), with the finite role/flag/offset annotations satisfying the listed finite constraints. All path length calculations on a fixed frame depend only on these finite sign data, not on numerical coordinates or b. There are finitely many such patterns. Actual-coordinate realizability can either be retained as a finite semialgebraic condition per pattern, or safely relaxed to necessary signotope constraints in an exclusion proof. If every such finite necessary pattern is excluded, the original bound follows for all b>=40. The b=3,...,39 cases can separately be tested at exactly W(b)+1 vertices, by heredity of all rank and polygon bounds; b=3 was already closed. This is a genuinely finite reduction of the unbounded b direction, though the finite cases have not yet been excluded here.

Conversely the existence of an annotated frame satisfying this model does **not** establish an original physical counterexample at any b: we have not shown that it is possible to insert the six long H chains near those endpoints without creating additional dangerous paths, preserving every original annotation. A further constraint or a physical reconstruction would be required before such a conclusion. The only asserted equivalence is the exact cancellation for the retained weighted frame paths. This distinction is essential to using the finite reduction correctly.
