# A stock-restricted repertoire boundary: irrational powers from a pruned random search tree

**Theorem (boundary model, not a counterexample to the fixed free \(\Theta\) conjecture).** Consider the iid stock of independent \(x,y\sim U[0,1]\) and a mark \(m\in\{0,\mathrm L,\mathrm R\}\) of probabilities \(1-t,t/2,t/2\), \(0<t<1\), with fixed semialgebraic support (three compact square strata) and mutually comparable positive sampling measures as t varies over \((0,1)\). There is a fixed semialgebraic shape-selection rule of constant degree, with an auxiliary demand parameter, for which every one-point request is feasible and, **if the shape repertoire is required to consist only of sampled stock points**, the minimum repertoire \(E_n\) obeys
\[
 \mathbb E E_n=
    \frac1{\alpha}\left(\prod_{j=1}^n(1+\alpha/j)-1\right)
             =\Theta(n^\alpha),\qquad \alpha=1-t,
 \tag{1}
\]
and \(\log E_n/\log n\to\alpha\) in probability. Thus the expected and typical powers may be any real number in (0,1), including irrational exponents, with a single fixed polynomial format and comparable smooth-stratum densities. The effect comes from global random tree pruning inside a direct covering optimization, not from self-similar support, an n-dependent rule, or a reachability obligation imposed on the cover.

A second mark rule, covering both sides with probability \(t\in(0,1/2)\) and neither otherwise, gives mean exponent \(1-2t>0\) while no deterministic typical power exponent exists in probability (there is a positive-probability size-one event and a separate positive-probability event with a polynomially growing repertoire). Thus even the exponent-existence level fails for this larger stock-derived-shape model.

**Critical limitation.** The original broad conjecture fixed a free semialgebraic parameter space \(\Theta\) independent of P. This theorem imposes the additional constraint \(\theta\in P\) (sample-derived shapes). If virtual pivots from free \(\Theta\) are permitted in the very same predicate, a single virtual pivot near the left boundary covers all data, as shown below. Therefore this is a sharp warning about extending the conjecture to stock-derived banks and a concrete long-range mechanism to study, but **it does not falsify C-R1, C-R2, C-R3 or C-R4 in the original free-\(\Theta\) model**.

## 1. Actual fixed semialgebraic rule, not a transitive-closure cover

Encode the marks as three discrete real coordinates. Points have distinct x and y almost surely. For a candidate pivot shape \(p=(a,b,m)\) from the stock and one-point demand q, use auxiliary parameter u=q. The inside predicate selects exactly the auxiliary tagged point x=u if either x=p, or \(x_y>b\) and x belongs to the allowed side of pivot x-coordinate a (mark L allows left, R allows right, 0 allows neither). The outside predicate for z requires \(z\ne u\) and is satisfied if either \(z=p\), or its x-coordinate is outside the closed interval between a and \(u_x\), or \(z_y>b\). These are fixed linear comparisons and equalities combined by finite Boolean operations. The predicates are disjoint because inside requires x=u and outside z≠u. The exact neighborhood semantics is equivalently:

- each shape p covers its own demand;
- a different q is covered precisely when \(p_y<q_y\), q is on a side permitted by p's mark, and every other sample point whose x coordinate lies between p and q has y-coordinate larger than \(p_y\).

The last test is the universally applied outside predicate, requiring no recursive query, no quantification over a computed tree, and no use of n in the predicate. Restricting the bank to p from the stock is the only extra modeling assumption.

Order P by x and recursively take the minimum-y point as root, applying the same process to the points on its left and right. This is the Cartesian tree of the sequence of y priorities, equivalently the binary search tree formed by inserting in increasing y order. Its ancestor characterization is elementary: a point p is an ancestor of q (including p itself) iff p minimizes y among points between their x locations. Indeed at the root either p is the root (both conditions hold), q is the root (neither if p differs), or p,q lie on opposite sides, when the global root lies between and rules out the interval test and ancestor relation. If they are on the same side recurse on that side, proving the statement by induction.

Thus shape p covers its own point and the entire left and/or right descendant subtree allowed by its mark, and no other demands. This is a **direct set-cover instance**: the ancestor relation has been implemented by the fixed outsider inequalities, not by granting the solver an extra global reachability operation.

## 2. Exact optimal cover is the active pruned tree

Start at the root of the Cartesian tree. Mark it active; delete any child subtree that the root shape is allowed to cover. Recursively declare the roots of all retained child subtrees active, delete their allowed covered child subtrees, and continue. Let C be the resulting active count.

The global root must be selected in every feasible cover, because it has no proper ancestor and the covering rule only permits a demand itself or one of its actual ancestors. Now consider the root of any retained subtree: all its ancestor marks higher on its retained path disallow the branch containing it. No nonancestor can cover it. Therefore its own shape must be selected in **every** feasible cover as well, whether or not extra shapes elsewhere are chosen. Induction forces every active node. Conversely selecting exactly all active pivots covers every demand: an active node is covered by itself, and a nonactive one is in a deleted subtree of some active ancestor and belongs to the branch that ancestor covers directly. Thus the optimum equals C. There is no hidden approximation ratio or possibility of replacing two forced pivots by a different sampled shape.

## 3. Expected cost: explicit irrational power

Independence of x, y and marks implies that the root's rank is uniform on the n positions, so its left-subtree size \(L\) is uniform on \(\{0,\ldots,n-1\}\) and right size is \(n-1-L\). Conditioned on L, the two subtrees have independent uniform relative insertion orders, with independent marks. A mark 0 retains both children; L or R deletes that side and retains the other. If \(a_n=\mathbb E E_n,\ a_0=0\), the exact recurrence is therefore
\[
                 a_n=1+\frac{2-t}{n}\sum_{j=0}^{n-1}a_j .
                 \tag{2}
\]
Let \(\alpha=1-t\in(0,1)\). Subtract successive recurrence equations to get
\((n+1)a_{n+1}=(n+2-t)a_n+1\). Setting \(u_n=a_n+1/\alpha\) removes the additive constant: \(u_{n+1}=(1+\alpha/(n+1))u_n\). This gives (1). For the growth order it suffices to take logarithms of the product; \(\sum_{j\le n}\log(1+\alpha/j)=\alpha\log n+O_\alpha(1)\). Choosing irrational t gives an irrational exponent. Comparable positive densities corresponding to different t give different powers, despite identical fixed algebraic format.

The expectation statement already invalidates the bounded-format rationality principle in this **restricted bank extension**. We next show that the typical power in the no-extinction mark model also equals this exponent.

## 4. Typical cost via a positive fragmentation martingale

Use a rate-one Poisson stream in time on uniformly distributed x positions, with independent marks. The first n arrivals have the same ordered-insertion-tree distribution as ranking the n iid y priorities of the original sample. Recursively the first arrival in an interval of length L waits an exponential time of rate L and splits it at an independent uniform fraction \(U\in(0,1)\); thereafter the left and right intervals have independent residual Poisson processes. Thus the underlying infinite active tree can be constructed with independent uniform splits \(U_v\), marks, and waiting-time variables \(Z_v\sim{\rm Exp}(1)\). At an active node interval of length \(L_v\), the time from its creation to its insertion event is \(Z_v/L_v\). The future active children keep fractions U and/or 1−U according to the pruning mark; at least one child is always kept in this mark model. All lengths are strictly positive almost surely.

Let
\[
         W_h=\sum_{\substack{v\ {\rm active}\\ |v|=h}}L_v^\alpha
\]
for the infinite fragmentation tree, starting at length one and depth zero. For any \(s\ge0\), the one-step retained-power expectation is \((2-t)/(s+1)\) by uniform splitting. With \(s=\alpha\) this equals one, so \(W_h\) is a nonnegative martingale with mean one. Moreover independence of child subtrees gives
\[
 \mathbb EW_{h+1}^2=
 \frac{2-t}{2\alpha+1}\mathbb EW_h^2+
       2(1-t)\mathbb E[U^\alpha(1-U)^\alpha],
\]
and the first coefficient is strictly below one (since \(\alpha>0\)). Thus it is bounded in \(L^2\), converges almost surely and in \(L^2\) to \(W\) with \(\mathbb EW=1\). The elementary smoothing identity \(W=\sum_{\rm retained} X^\alpha W^{\rm child}\) implies for \(r=\Pr(W=0)\) that \(r=(1-t)r^2+t r\), because all retained fractions are positive and child limits independent. The only solutions are 0 and 1; the mean excludes 1, so \(W>0\) almost surely.

The following many-to-one identity is also immediate by induction:
\[
 \mathbb E\sum_{\substack{v\ {\rm active}\\|v|=h}}
    L_v^\alpha\phi(-\log L_v)=\mathbb E\phi(S_h),
 \qquad
 S_h=Z_1'+\cdots+Z_h',\ Z_j'\ {\rm iid\ Exp}(2-t).
 \tag{3}
\]
Indeed the expected weighted one-step measure of a log length has density \((2-t)e^{-(\alpha+1)s}\) for \(s\ge0\), a probability because \(\alpha+1=2-t\); convolution gives (3). Here the primed variables are abstract weighted-spine increments, not the waiting-time variables used in the Poisson process.

Fix small \(\eta\in(0,1/4)\) and large time T, take \(h=\lfloor(2-t)(1-\eta)\log T\rfloor\). By the law of large numbers, \(S_h/\log T\to1-\eta\) in probability. Call the generation-h vertices good when
\[
       T^{-(1-\eta/2)}\le L_v\le T^{-(1-3\eta/2)} .
\]
By (3) the expected weighted sum of bad vertices tends to zero, hence it tends to zero in probability by Markov. As \(W_h\to W>0\), the weighted sum of good vertices is at least \(T^{-\eta}\) with probability tending to one: its limit is positive almost surely, and a vanishing bound can be compared first to an arbitrarily small fixed bound. Every good weight is at most \(T^{-\alpha(1-3\eta/2)}\), so the number of good vertices is at least
\[
              T^{\alpha(1-3\eta/2)-\eta}
\]
with probability tending to one.

These are real active fragmentation nodes, not yet necessarily inserted by time T. Conditional on split fractions and marks, on any good vertex's path all ancestor intervals have length at least \(T^{-(1-\eta/2)}\). Each of its \(h+1\) waiting times (including its own insertion) exceeds \(T/(h+1)\) with conditional probability at most \(\exp(-T^{\eta/2}/(h+1))\). A union bound over at most \(2^h\) vertices and their paths gives failure at most \(2^h(h+1)\exp(-T^{\eta/2}/(h+1))=o(1)\). Thus with probability tending to one all good vertices have already split by time T, and each is counted in the active initial insertion tree. This ensures a genuine typical lower rather than just a martingale expectation over nodes at unbounded future time.

Let \(C(T)\) be the number of active nodes inserted by T. It has mean \(\mathbb E a_{N_T}=O((T+1)^\alpha)\) by (1) and Jensen for the Poisson arrival count \(N_T\). Markov's inequality gives \(C(T)\le T^{\alpha+\eta}\) with probability tending to one. The lower above, with arbitrary small \(\eta\), proves \(\log C(T)/\log T\to\alpha\) in probability. Finally \(C(T)\) is nondecreasing along the insertion process: later arrivals cannot change a prior pivot or its mark, and only add nodes to unpruned branches. With probability tending to one, \(N_{n/2}\le n\le N_{2n}\). The coupled active count at exactly n arrivals is consequently between \(C(n/2)\) and \(C(2n)\), and has the same distribution as \(E_n\) of the original independent stock. This proves the claimed typical exponent.

Observe that this pathwise insertion monotonicity is not monotonicity under arbitrary sample inclusion with original y coordinates. Adding a new low-priority stock point can insert an earlier favorable pivot and reduce the optimal stock-derived repertoire.

## 5. Variant: nonexistence of a deterministic typical exponent

Use only two marks: with probability t the pivot covers both sides (retains no children), otherwise it covers neither (retains both), \(0<t<1/2\). The same fixed degree outside predicate and exact optimal pruning proof apply; alter only the side rule inside predicate. Equation (2) now has coefficient \(2(1-t)\), and (1) holds with exponent \(\alpha=1-2t>0\). The root covers everything with probability t, giving \(E_n=1\) on that positive-probability event for any n.

The infinite active fragmentation now has the Galton–Watson branching count zero or two, with probabilities t and \(1-t\). Its extinction probability is \(r_*=t/(1-t)<1\), the smaller root of \(r=t+(1-t)r^2\) obtained by iterating the probability of extinction by finite generations. The same L² martingale proof holds with one-step mean powers \(2(1-t)/(s+1)\) and \(\alpha=1-2t\). Its zero-limit probability solves the same quadratic, and mean one excludes the larger root 1. On extinction W is zero, so \(W>0\) on the survival event of probability \(1-r_*>0\), up to a null set. The weighted-spine and insertion-time lower argument of §4 therefore shows that with asymptotic probability at least \(1-r_*>0\), the repertoire is \(n^{\alpha-o(1)}\) (for any fixed exponent tolerance). Together with the positive constant probability size-one event, this prevents convergence in probability of \(\log E_n/\log n\) to any deterministic value, even though the expectation has the explicit positive power. Again this is only the stock-derived-bank variant.

## 6. Why this does not yet break the free-parameter conjecture

If candidate shapes can be any \(\theta=(a,b,m)\in[0,1]^2\times\{0,L,R\}\) rather than a sampled pivot, precisely the above predicate admits the **virtual** shape with \(a=0,b=0,m=R\). Almost surely every demand has positive x and y; for this shape every demand lies on the permitted right side and every possible obstacle between the pivot and the demand has y strictly greater than b. Thus a single virtual shape covers the entire stock, so the unrestricted minimum is one. The same observation applies to the both/none mark variant. An arbitrary perturbation of a virtual pivot inside an empty region is not forced to be a sampled point by universal outsider constraints.

The restriction to stock-derived shapes is therefore doing real mathematical work. It deletes the virtual low-priority shortcut and creates a genuine long-range recursion in an otherwise fixed-degree local covering predicate. It is also why the density-comparability reduction for fixed free \(\Theta\) fails: adding a sample adds possible shape choices, so can lower the optimum. This example supplies a concrete mechanism that an extended semialgebraic exponent law would have to exclude or account for, and suggests searching for a natural geometric predicate that blocks virtual pivots without explicitly imposing sample membership. Such a predicate, if found within the original fixed free-\(\Theta\) framework while maintaining these recursive costs, could be an actual refutation of its broad exponent conjecture. No such embedding is claimed here.

## 7. A structural obstruction to an exact free-parameter embedding

For any fixed free \(\Theta\) model with selected-point and universally applied outsider predicates, and a demand S, its feasible shape set can only **increase** when unselected points are removed from the stock. In particular if a shape happens to equal an unselected sampled pivot p and covers S, deleting p cannot invalidate that same numerical shape for S: the auxiliary witness still satisfies every remaining condition. Thus no such predicate can enforce literal presence of an *unselected* pivot as a necessary feasibility condition. This is not merely a failed design of the example, but a monotonicity obstruction valid for all fixed free-parameter models.

The boundary example's optimum also violates arbitrary sample-inclusion monotonicity: two sample nodes with neither-side marks require two shapes, but adding an earlier priority pivot to their left with right-side mark can cover both from itself, reducing the restricted optimum to one. Hence there cannot be an exact correspondence of optimal values on all finite subsets to any monotone fixed-free-repertoire problem. The insertion-time monotonicity used in the Poisson argument is a different, restricted coupling, not a contradiction to this observation.

A natural way to enforce actual sample membership within the free bank for a given request is to permit only shapes equal to one of its selected k points, using a chosen-point inside predicate. But then each demand has at most k feasible candidate shapes. The minimum repertoire is within factor k of the maximum number of pairwise disjoint candidate sets: greedily choose a maximal disjoint family of candidate sets and take their union, which must hit every other candidate set. This restricted variant has removed the many-ancestor candidate list that drives the pruning recurrence. It does not prove rationality for that model, but clarifies why simply adding a chosen-point equality is not a faithful embedding of the long-range mechanism.

Thus a genuine original counterexample would need a monotone global covering mechanism with virtual shape options naturally dominated, rather than a literal unselected-pivot presence test. The stock-limited construction is a boundary discovery and a guide to where a naive generalization fails, not a permission to overlook this semantic obstruction.
