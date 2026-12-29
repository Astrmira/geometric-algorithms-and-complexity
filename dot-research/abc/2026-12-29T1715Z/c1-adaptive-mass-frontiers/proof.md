# C1/C3: free 3D adaptive mass frontiers, exact integrated identity, and their geometric realization

Main Chapter 12's `12-separated-menu.tex` gives a linear net bound for the leaves of a **complete** \(b\)-ary hierarchy under a quantitative five-center inverse separation condition at every depth. This note extends this mechanism to arbitrary finite hierarchies of unequal subtree populations and different leaf depths. The geometric condition is imposed on actual **mass frontiers**, which may mix many ordinary depths. Under that condition the integrated cost is governed by an exact weighted internal-size sum, even when the tree is unbalanced. We also give a rational free-three-dimensional construction realizing the mass-frontier conditions for any prescribed finite rooted tree and an exact mixed-depth physical control.

These are restrictions/constructible subclasses of free 3D stocks, not claims that an arbitrary stock admits a useful such hierarchy. In particular the general simultaneous-threshold C1 question remains open.

## 1. The geometric partial-cut criterion on a mixed-depth frontier

Let \(T\) be a rooted finite tree with \(N\) labeled leaves, each representing a distinct Euclidean point. Every node \(u\) has population \(m_u\), the number of its descendant leaves; the root population is \(N\). Unary internal nodes can be contracted and are immaterial in the mass accounting below. Associate to each node a center \(a_u\in\mathbb R^3\) and a radius \(0\le\delta_u\le1\) enclosing all its descendant points in the Euclidean ball of that radius. A leaf can have \(\delta_u=0\).

For integer \(1\le s\le N\) define the mass frontier \(\mathcal F_s\) as the first node of population at most \(s\) on every root-to-leaf path. Its nodes form a disjoint partition of the labels. Equivalently a nonroot node \(u\) is in that frontier precisely when
\[
                               m_u\le s<m_{\operatorname{par}(u)}.   \tag{1}
\]
Let \(F(s)=|\mathcal F_s|\). Unlike a depth level, the frontier may contain a small, shallow branch, several deep subbranches and singleton leaves together.

Assume a uniform center norm bound \(\|a_u\|_\infty\le M\), possibly dependent on the stock, and set \(e_u=(6M+6)\delta_u\). For any five distinct nodes \(u_1,\ldots,u_5\) in the same mass frontier, form the lifted matrix of rows
\[
                         U_i=(1,a_{u_i},\|a_{u_i}\|^2).
\]
Require that \(U\) is invertible and that
\[
                    \boxed{\displaystyle
                     \|U^{-1}\operatorname{diag}(e_{u_1},\ldots,e_{u_5})
                            \|_\infty<1.}               \tag{2}
\]
A sufficient condition is the simpler \(\max_i e_{u_i}<1/\|U^{-1}\|_\infty\), as in main's equal-radius depth-level criterion. Frontiers with fewer than five nodes satisfy (2) vacuously; frontiers of all singleton leaves cannot be partially cut anyway.

For any physical open ball, normalize the five coefficients of its power function
\[
                      P(x)=c_0+c_x\cdot x+c_4\|x\|^2
\]
to have maximum absolute value one. The sign of this normalization is positive; membership is \(P(x)<0\). A node is partially cut if at least one of its descendants is in the ball and at least one is outside. For such a node, \(|P(a_u)|\le e_u\), since for every descendant \(x\)
\[
   |P(x)-P(a_u)|\le 3\delta_u+6M\delta_u+3\delta_u^2
                                      \le (6M+6)\delta_u.
\]
Five partially cut nodes in a common mass frontier would contradict (2): write their power values as \(y_i=e_{u_i}z_i\) with \(|z_i|\le1\), setting \(z_i=0\) if \(e_{u_i}=0\). Then the normalized coefficient vector satisfies \(c=U^{-1}y\) and has norm strictly less than one. Thus **any actual ball cuts at most four nodes partially in every mass frontier**. This proof only compares five centers inside one actual frontier; no fictitious common-depth cell is used.

There is a useful defect-tolerant version. In a given actual frontier, make a five-uniform hypergraph of all five node sets that satisfy (2). A ball's partially cut set is independent in that hypergraph. If the maximum total population of such an independent set is \(\kappa_s\), then the total number of labels in the ball's partial frontier nodes is at most \(\kappa_s\). The argument works also if many subsets fail (2), with no assumption that the whole frontier is in general position. As below, \(F(s)\) representatives hit every ball of depth greater than this certified \(\kappa_s\). This gives a weighted finite certificate for irregular or nearly degenerate frontiers. The stronger uniform condition (2) implies the simpler bound \(\kappa_s\le4s\).

## 2. Exact integrated mass accounting, and pointwise consequences

Choose one arbitrary descendant representative of each node of \(\mathcal F_s\). If a ball has at least \(r>4s\) labels and contains no full frontier node, then all its hits lie in its at most four partial nodes, each with at most \(s\) labels. This is a contradiction. Hence for
\[
                         s=\left\lfloor \frac{r-1}{4}\right\rfloor
\]
when \(s\ge1\),
\[
                             \boxed{\tau_r\le F(s).}     \tag{3}
\]
For \(s=0\), use all labels. The same construction gives \(\tau_r\le F(s)\) for any \(s\) with \(r>\kappa_s\) in the defect-tolerant variant.

There is an exact identity for the cumulative frontier size:
\[
 \boxed{\displaystyle
    \sum_{s=1}^N F(s)
       =1+\sum_{u\ne \mathrm{root}}(m_{\operatorname{par}(u)}-m_u)
       =1+\sum_{v\text{ internal}}(\deg v-1)m_v.}        \tag{4}
\]
Indeed the root occurs only at \(s=N\). A nonroot node occurs at the \(m_{\operatorname{par}(u)}-m_u\) consecutive integers in (1). Sum by parent and use \(\sum_{u\text{ child of }v}m_u=m_v\). In particular no bound on the height, and no loss from selecting a single depth of an irregular hierarchy, is needed in (4).

By (3), each positive frontier threshold occurs at most four times as \(r\) varies. Thus
\[
 \boxed{\displaystyle
    \sum_{r=1}^N \tau_r(P)
      \le 4N+4+4\sum_{v\text{ internal}}(\deg v-1)m_v.}  \tag{5}
\]
This is an integrated upper bound for **all actual balls**, not only queries respecting prescribed whole subtrees. The maximum \(r\) may leave some \(F(s)\)'s unused; (5) is a safe upper bound using all of them.

If the child count is at most \(b\), then the last sum is at most
\[
                (b-1)\sum_{v\text{ internal}}m_v
                       =(b-1)\sum_{\text{leaf }p}\operatorname{depth}(p)
                       =(b-1)N\bar d,                   \tag{6}
\]
where \(\bar d\) is the mean leaf depth. Thus the integrated cost is \(O(N(1+b\bar d))\), even when some leaves have much larger depth than the mean. In particular bounded branching and mean depth \(o((\ln N)^2)\) exclude a full-log price at every threshold of a fixed polynomial window. For example bounded branching and mean depth \(O(\ln N)\) imply integrated cost \(O(N\ln N)\). If all compared menu samples satisfy (2) and a common bound \(S_* \ge N^{-1}\sum_v(\deg v-1)m_v\), their number needed to attain a fixed fraction of the unrestricted free-3D worst curve on a polynomial threshold window is \(\Omega((\ln N)^2/(1+S_*))\), by the standard integration lower bound on a menu. This uses the already known full-log free-3D worst value on each individual polynomial-window threshold, not the existence of one simultaneous free-3D hard stock.

The pointwise recovery extends main's complete-tree result. Suppose every child has population at least \(\gamma m_{\operatorname{par}}\), with a fixed \(\gamma>0\). Each nonroot node in \(\mathcal F_s\) then has population greater than \(\gamma s\), by (1). Consequently \(F(s)\le N/(\gamma s)\). Equation (3), with the trivial cap \(N\) for small \(r\), gives
\[
                              \tau_r=O(N/(\gamma r)).
\]
For complete equal-weight \(b\)-ary trees this reproduces the linear size order of main with \(\gamma=1/b\). Unlike that hypothesis, (5) is still informative for unbalanced trees not admitting a fixed child-mass ratio. The mean-depth criterion permits a minority of extremely deep leaves.

The mass-frontier condition is important. A separation condition checked only at ordinary depths of an arbitrary stopped/unbalanced tree says much less: for instance, a binary comb of unsynchronized leaves has at most two current nodes at each successive depth if terminated leaves are not counted again, making the original five-center condition at that depth vacuous. It cannot imply an upper bound for arbitrary data represented by that bookkeeping. The quantitative condition (2) is deliberately imposed at the actual mass frontiers of all leaves, as a geometric hypothesis.

## 3. Any prescribed adaptive finite hierarchy can have a genuine mixed-frontier physical realization

We show that the new condition is not limited to regular geometric hierarchies. Prescribe any finite rooted tree with \(N\) leaves and no unary internal nodes. There exists a rational embedding of its leaves into actual \(\mathbb R^3\), with distinct points, rational centers and positive rational internal radii, satisfying the strong version of (2) in every mass frontier. There is no coordinate bit-length bound here.

The useful order of construction is by **decreasing population**, not by ordinary depth. At the beginning the active frontier is the root. To obtain the frontier at \(s-1\) from the frontier at \(s\), split all its nodes of population exactly \(s\) into their children (nonleaf nodes only; if \(s=1\) stop). Nodes of the same population are split simultaneously, so no fictitious intermediate same-mass frontier is required. Every node of population \(m\) appears exactly in the mass frontiers from its parent's previous threshold down to \(m\). **All** these frontiers and all their active center coordinates have already been constructed before that node is split. Thus one may choose the node's own final descendant radius *at that later moment*, after observing every center separation constraint in which it participates.

Start with a rational root center at the origin and a fixed small radius budget. Maintain rational centers for active nodes, with every subset of at most five lifted rows independent. When a new child center is needed, choose it in a sufficiently small open ball about its parent center, avoiding dependence with every at most four of the already chosen active-center rows. There are only finitely many constraints. This generic choice can be made explicitly with rational coordinates: locally use the curve
\[
                    a+\rho\,Q(t,t^2,t^3),\quad 0<t<1,
\]
where \(a\) is the parent center, \(\rho>0\) is sufficiently small and rational, and \(Q\) is any fixed rational signed coordinate permutation (different parents may use different ones). For any nonzero affine linear form on the lifted five-vector, substitution gives a polynomial of degree at most six in \(t\), not identically zero. Indeed its sixth-degree coefficient first forces the coefficient of \(\|x\|^2\) to vanish if it is identically zero; then its first three coefficients force the linear part to vanish, then the constant. Therefore this lifted curve is not contained in any proper linear subspace of the row-vector space. For each forbidden existing row span, choose one nonzero annihilating form; it excludes only finitely many \(t\). A rational \(t\) avoiding all forbidden values exists in every nonempty open subinterval, and one can search a finite set of rational candidates of sufficient cardinality. This establishes the required lifted independence inductively, including mixed-level active sets. Choosing all active child centers sequentially after removing the simultaneously split parents maintains the same invariant.

Before splitting an internal node \(u\), choose its radius \(\delta_u>0\) rational small enough for the following finite list:
* it is at most a fixed small fraction of the radius already reserved by its parent;
* for every earlier constructed frontier containing \(u\), and every five-set there containing \(u\), require
\[
                       (6M+6)\delta_u
                                   <\frac{1}{2\|U^{-1}\|_\infty}.    \tag{7}
\]
Here \(M\) can be fixed beforehand, e.g. \(M=1\), by keeping all perturbations in a small ball about the root.

All matrices in (7) are already known and invertible, so such a positive rational radius exists. Choose each child center within \(\delta_u/4\) of \(a_u\) and reserve its future radius no larger than \(\delta_u/4\). Leaves receive radius zero. The actual descendant clouds then satisfy the stated enclosure radii by induction (a child cloud of radius at most \(\delta_u/4\) centered within \(\delta_u/4\) of the parent remains within \(\delta_u/2\)). Every five-set of any mass frontier involving nonleaves eventually receives its radius bounds (7) at their respective splitting moments; a singleton radius is zero. Hence that five-set satisfies the simpler sufficient version of (2). Distinct leaf coordinates follow from the generic lift-row choices at the final active frontier.

This temporal ordering is what allows mixed-depth geometric separation. Choosing radii only by ordinary depth would fail to anticipate later nearby sibling centers in a different, earlier-splitting mass branch. No uniform bit-length estimate is claimed for this general rational construction, and it is a way to embed a specified combinatorial hierarchy, not a method to fit arbitrary preexisting Euclidean points.

## 4. Exact physical control

The companion `replay.js` embeds a genuinely irregular tree with 13 leaves and root child masses \(6,4,3\). Its adaptive frontiers include, for example, masses \((4,3,3,2,1)\) at distinct ordinary depths, \((3,3,2,1,2,2)\), and a frontier of nine nodes containing several unequal depth levels and singleton labels. It constructs the rational centers in decreasing population order and chooses its actual radii by exact dyadic lower bounds on the known inverse matrix norms. It uses signed local moment-curve perturbations with different parent choices. The resulting leaf stock is not coplanar, and all five-lifted-row sets of its leaves are independent.

The replay verifies 134 distinct frontier-time five-matrix computations, 670 eventual inverse-radius comparisons, 1,287 independent five-leaf lift determinants, and 50 direct actual cloud-containment checks. The finite stock has 22 hierarchy nodes, 9 split operations, and maximum rational numerators/denominators of 112 bits in these particular coordinates. This last number is not an asymptotic general height estimate. The cumulative frontier count is **60**, exactly \(1+59\) from the weighted internal-size expression in (4), with mean leaf depth \(37/13\).

For an independent geometric control, the script forms physical test balls both from actual node/leaf centers at intermediate squared radii and from circumcenters of 2-, 3-, and 4-center subsets of irregular frontiers (solving their Gram equations exactly). It evaluates 588 distinct actual balls, with 7,644 exact point-power signs and 7,644 actual frontier partial-cut counts. There are 1,569 ball/frontier cases with at least two partial nodes, and the maximum is three in this data (the rigorous bound is four). For every tested ball and every threshold not exceeding its depth, it directly checks one representative per chosen mass-frontier node; all 3,554 such net checks pass. These finite tests verify the adaptive, mixed-depth physical interpretation of the criterion; equations (2)–(7) prove its general sufficient bound independently of that finite bank.
