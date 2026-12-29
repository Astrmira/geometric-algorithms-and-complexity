
# Exact downward-transport dual of the shared tree threshold objective

The previous shared-window theorem introduced the shape-adaptive budget \(\Xi(T)\): a label is bought once for all ancestor lists, so its cost involves the largest inverse threshold on its path. Making the profile nonincreasing down the tree replaces this by an exit-mass objective, but adds monotonicity constraints. We now give an exact dual and, on one spine, a closed-form isotonic solution. This is a combinatorial characterization of the available threshold budgets, not a claim that the optimum equals actual geometric net sizes.

## 1. Primal shared budget

Restrict the radial hierarchy to its internal tree; every such node has at least one exit leaf descendant. Let \(e_v\ge0\) be the fraction of labels leaving immediately below node \(v\), with \(\sum e_v=1\). Let \(\mathcal A\) be the rooted connected subtrees retaining at most \(q\) internal children at every node; here \(q=7\) for the geometric application. The previous theorem reduced the shared objective exactly to
\[
 \Xi=\min_{\lambda_v>0}
       \left\{\sum_v\frac{e_v}{\lambda_v}:
                  \sum_{v\in A}\lambda_v\le1\ (A\in\mathcal A),
                  \quad \lambda_c\le\lambda_v\ (c\text{ child of }v)\right\}.
                                                                     \tag{1}
\]
The profile need not be monotone in its original form, but replacing it by respective ancestor minima preserves every label's maximum ancestor reciprocal, lowers all budgets, and gives precisely (1).

Recall the exact active-marginal polytope
\[
 \mathcal P=\{a:a_{\rm root}=1,\ 0\le a_c\le a_v,\
                 \sum_{c\text{ child of }v}a_c\le q a_v\}
                       =\operatorname{conv}\{\mathbf1_A:A\in\mathcal A\}.
\]
The prior threshold-functional theorem proved this by conditional uniform-matroid child choices.

## 2. The exact dual adds downward transport

For \(a\in\mathcal P\), call \(b\ge0\) a downward redistribution of \(a\) when
\[
    \sum_v b_v=\sum_v a_v,\qquad
    \sum_{x\in T_v}b_x\ge\sum_{x\in T_v}a_x\quad(v\ne{\rm root}),    \tag{2}
\]
where \(T_v\) is the descendant subtree rooted at \(v\). Equivalently there is a nonnegative downward flow \(\eta_c\) on each child edge, \(\eta_{\rm root}=0\), such that
\[
                        b_v=a_v+\eta_v-\sum_{c}\eta_c.
\]
Summing this equation over a subtree proves (2); conversely set \(\eta_v=\sum_{x\in T_v}(b_x-a_x)\) and telescope to recover the equation.

Then
\[
 \boxed{\displaystyle
       \Xi=\max_{\substack{a\in\mathcal P,\ b\text{ downward}\\
                                  \text{redistribution of }a}}
                      \left(\sum_v\sqrt{e_v b_v}\right)^2 .}        \tag{3}
\]
This extends the independent-node budget \(B^2\), where only \(a\) occurs and there is no downward transport.

One direction is an elementary transport certificate. For every feasible monotone \(\lambda\),
\[
         \sum_v b_v\lambda_v
           =\sum_v a_v\lambda_v
                          +\sum_{c\ne{\rm root}}\eta_c(\lambda_c-\lambda_{\rm parent(c)})
           \le\sum_v a_v\lambda_v\le1.
\]
Consequently Cauchy--Schwarz gives \((\sum_v\sqrt{e_v b_v})^2\le\sum_v e_v/\lambda_v\), proving that the right side of (3) is a lower bound.

For equality, (1) is a finite convex minimization on positive \(\lambda\). It has a strictly feasible profile: choose \(\lambda_v=\delta 2^{-\operatorname{depth}(v)}\) with \(\delta>0\) sufficiently small. Each positive exit term forces its own profile coordinate away from zero on bounded objective sublevel sets; by ancestor monotonicity and the assumption of an exit descendant, this also forces positive profile coordinates at every internal node. All are at most one, so the minimum is attained and finite. Standard convex Slater duality applies.

Attach nonnegative multipliers \(\mu_A\) to active-subtree constraints and \(\theta_c\) to \(\lambda_c-\lambda_{\rm parent(c)}\le0\). Put \(t=\sum_A\mu_A\). For \(t>0\) the weighted indicators define \(a\in\mathcal P\), and the coefficient of \(\lambda_v\) in the Lagrangian other than its original reciprocal term is
\[
               t a_v+\theta_v-\sum_c\theta_c=t b_v .
\]
If any \(b_v<0\) the dual infimum over positive profiles is \(-\infty\). Otherwise the nonnegative flows \(\theta_c/t\) give exactly (2); the total of \(b\) equals that of \(a\). Conversely every pair in (2) has such multipliers, by the active convex hull and the explicit subtree flow construction. The separate scalar infima are
\[
       \inf_{\lambda_v>0}(e_v/\lambda_v+t b_v\lambda_v)
                                      =2\sqrt{t e_v b_v},
\]
including zero cases by limits. Thus the dual value is
\[
                         2\sqrt t\sum_v\sqrt{e_v b_v}-t .
\]
Maximizing over \(t\ge0\) gives the square in (3); if \(t=0\), nonnegative effective coefficients must all vanish by the zero total, so that case gives value zero. The feasible pairs \(a,b\) form a compact polytope by (2), and the concave square-root sum attains its maximum. Strong duality now gives (3).

This also supplies short exact optimality certificates: exhibit a monotone primal profile with active budget one and a feasible \(a,b\) such that \(\sum b_v\lambda_v=1\) and equality in the Cauchy--Schwarz step. No numerical nonlinear optimization is then needed.

## 3. Two analytic consequences

### Balanced exit-only tree

Suppose the internal tree is a complete \(d\)-ary tree with depths \(0,\ldots,H-1\), \(d\ge q\). All labels exit at its last internal depth, with equal mass per such node. Write \(A_H=\sum_{\ell=0}^{H-1}q^\ell\). The constant profile \(\lambda=1/A_H\) is feasible with objective \(A_H\). For its dual choose \(a_v=(q/d)^\ell\) at depth \(\ell\), and redistribute all \(a\)-mass uniformly to the last internal nodes, each receiving \(b=A_H/d^{H-1}\). On a descendant subtree at depth \(\ell\), the \(b\)-mass is \(A_H/d^\ell\), while the \(a\)-mass is \(d^{-\ell}\sum_{j=\ell}^{H-1}q^j\), no greater. Thus (2) holds, the dual square is \(A_H\), and
\[
                                \Xi=A_H.
\]
This is a lower bound for the entire threshold-profiling method, not only for a particular uniform profile.

### A spine: exact pooling of exit masses

On an internal spine with \(H\) nodes all active probabilities can equal one. In maximizing (3) we may take \(a=\mathbf1\): for any other feasible \(a,b\), increase both by \(\mathbf1-a\), preserving (2) and not decreasing the square-root sum. The transport constraints become
\[
                    \sum_{i=1}^j b_i\le j\quad(j<H),\qquad
                                     \sum_{i=1}^H b_i=H.           \tag{4}
\]
Index the exits along the spine by \(e_1,\ldots,e_H\), with \(e_H>0\). Construct the least concave polygonal majorant of the cumulative points
\((j,E_j)\), \(E_j=\sum_{i=1}^j e_i\), including endpoints \((0,0),(H,1)\). Its successive linear portions partition the indices into consecutive blocks \(I\). Their lengths \(m_I\) and average exit masses \(\bar e_I=\sum_{i\in I}e_i/m_I\) have nonincreasing positive slopes. The defining majorant condition gives, inside each block, every prefix exit sum at most its length times \(\bar e_I\), with equality for the whole block. This is equivalently the usual pool-adjacent-violators construction: merge adjacent blocks whenever their current averages increase. The slope and prefix statements follow directly from the concave hull and require no approximate comparison.

Let
\[
          V=\sum_I m_I\sqrt{\bar e_I},\qquad
          b_i=e_i/\bar e_I,\qquad \lambda_i=\sqrt{\bar e_I}/V
                                      \quad (i\in I).
\]
The whole-block \(b\)-sums equal \(m_I\); their prefix sums satisfy (4). The profile is nonincreasing and sums to one, so it is primal feasible. Moreover
\(\sum_i\sqrt{e_i b_i}=\sum_I m_I\sqrt{\bar e_I}=V\) and
\(\sum_i e_i/\lambda_i=V^2\). Hence (3) gives the exact closed form
\[
                 \boxed{\displaystyle \Xi_{\rm spine}
                         =\left(\sum_I m_I\sqrt{\bar e_I}\right)^2.}
\]
For decreasing exit masses no pooling is necessary. For increasing masses they pool into one block, giving \(\Xi=H\). In general this distinguishes early exiting mass, which can have nearly constant budget factor, from very late concentrated exits, which must pay the long common ancestor chain. It complements the independent-node depth-free theorem with an exact shared-resource optimization.

## 4. Exact primal and dual controls

The replay checks three analytic certificates. A complete 9-ary internal tree with four internal depths has 820 nodes and \(q=7\); its exit-only objective is \(1+7+49+343=400\) as above. A four-node spine has exit masses \((8,16,24,1)/49\): the first three pool with mean \(16/49\), the last stays separate, and the exact dual transport \(b=(1/2,1,3/2,1)\), primal \(\lambda=(4,4,4,1)/13\) give \(\Xi=169/49\). A branching partial-transport instance uses four internal nodes, exits \((4/17,12/17,1/34,1/34)\), active probabilities one, \(b=(1/2,3/2,1,1)\), and \(\lambda=(2/5,2/5,1/10,1/10)\), giving \(\Xi=50/17\).

In each case it checks the full active-child constraints, every downward subtree mass inequality, monotonicity on every edge, the maximum active budget by an independent top-\(q\) dynamic program, and exact equality in Cauchy--Schwarz by verifying \(e_v=\Xi\lambda_v^2 b_v\). The latter avoids any irrational square-root rounding. Across these banks there are 828 explicit nodes, 828 active and downward checks each, 825 monotonicity checks and 828 equality checks. On four additional positive exit sequences it independently pools neighboring increasing-average blocks and checks every required within-block prefix bound (36 exact checks).

This is a proof-level characterization of the shared threshold objective used in the previous radial-window upper theorem. It does not turn an upper bound for this budget into a lower bound for arbitrary physical balls, nor does it assume the main free-three-dimensional C1/C3 questions are settled.
