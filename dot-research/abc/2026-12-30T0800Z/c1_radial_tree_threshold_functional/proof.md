
# An exact tree functional for hierarchical radial-window threshold budgets

The grouped local-radial recursion has at most \(q=7\) exceptional children per active node and at most \(p=8\) terminal windows per active internal node. The previous theorem used the worst total depth \(H\), yielding a factor \(7^H\). Here we solve the actual threshold-allocation optimization as an exact tree functional. This gives a depth-free linear–iterated-log estimate when an active exceptional subtree can hold little terminal mass. Very deep but unbalanced radial hierarchies are therefore excluded as a new route to the unrestricted three-dimensional all-threshold lower bound.

## 1. Exact combinatorial optimization

Let \(T\) be any finite rooted tree, and let \(\mathcal A\) consist of all connected subtrees containing its root in which each node has at most \(q\) retained children. A possible set of nodes visited by an actual ball's exceptional recursion belongs to \(\mathcal A\); we make no assertion that all such subtrees can actually be visited.

Give nodes arbitrary nonnegative weights \(w_v\), not all zero. In the application these are fractions \(n_v/N\) of stock labels at each node, with terminal weights optionally zero. Write
\[
 \mathcal P=\{a: a_{\rm root}=1,\quad 0\le a_c\le a_v,\
                              \sum_{c\text{ child of }v}a_c\le q a_v\}.
\]
This is the exact convex hull of indicator vectors of \(\mathcal A\). One direction follows from linearity. Conversely, for \(a_v>0\) the child ratios \(t_c=a_c/a_v\) belong to
\(\{0\le t_c\le1,\sum t_c\le q\}\). This finite polytope has only integral vertices: two fractional coordinates could be varied oppositely; one fractional coordinate either has inactive sum constraint or would contradict the integrality of a tight right-hand side. Thus the ratios are the marginals of a random subset of at most \(q\) children. Use this random choice when the node is active, independently conditional on its inclusion down the tree. Induction gives exactly \(a_v\) as the respective inclusion probabilities.

Define
\[
 \boxed{B(T,w)=\max_{a\in\mathcal P}\sum_v\sqrt{w_v a_v}.}           \tag{1}
\]
A node threshold profile consists of \(\lambda_v>0\) at positive-weight nodes and zero at zero-weight nodes, constrained by
\[
                           \sum_{v\in A}\lambda_v\le1\qquad(A\in\mathcal A).
\]
The exact optimum is
\[
 \boxed{\displaystyle
      \min_{\lambda}\sum_{v:w_v>0}\frac{w_v}{\lambda_v}
                              =B(T,w)^2 .}                          \tag{2}
\]
For any feasible profile and any \(a\in\mathcal P\), Cauchy--Schwarz gives the lower bound:
\[
 \left(\sum\sqrt{w_v a_v}\right)^2
          \le\left(\sum w_v/\lambda_v\right)\left(\sum a_v\lambda_v\right)
          \le\sum w_v/\lambda_v .
\]
For the reverse, choose an optimizer \(a^*\) in the compact set (1). Every positive-weight node has \(a_v^*>0\): a mixture of its root path indicators gives a feasible vector positive at every such node, and mixing an infinitesimal fraction into a maximizer with a zero positive-weight coordinate improves the square-root term of order \(\sqrt{\epsilon}\), while the finite nonzero terms lose at most order \(\epsilon\). The contradiction proves the claim. At the optimum of the concave objective, the directional derivative along the segment toward any other \(a\in\mathcal P\) is nonpositive. Thus
\[
             \sum_{w_v>0}\sqrt{w_v/a_v^*}\,a_v
                   \le \sum_v \sqrt{w_v a_v^*}=B(T,w).
\]
The profile
\[
       \lambda_v^*=\frac{\sqrt{w_v/a_v^*}}{B(T,w)}
                     \quad(w_v>0)
\]
and zero otherwise is consequently feasible (substitute a subtree indicator). Its objective is exactly \(B(T,w)\sum_v\sqrt{w_v a_v^*}=B(T,w)^2\), proving (2). This argument needs no probabilistic approximation or asymptotic minimax.

## 2. A bottom-up water-filling formula

For a node \(v\), let \(B_v\) be the value (1) restricted to its descendant tree, with its own inclusion probability fixed to one, retaining the **global** weights \(w_x\). Homogeneity in the conditional probability shows that this value becomes \(\sqrt{t}\, B_v\) when the node's probability is \(t\). Thus
\[
 B_v=\sqrt{w_v}+\max_{\substack{0\le t_c\le1\\\sum_c t_c\le q}}
                                      \sum_{c}B_c\sqrt{t_c},        \tag{3}
\]
and \(B(T,w)=B_{\rm root}\). If there are at most \(q\) positive \(B_c\)'s, take all their \(t_c=1\), zero otherwise. If more, use the unique positive water-filling level \(\Lambda\) satisfying
\[
          t_c=\min(1,B_c^2/\Lambda),\qquad \sum_c t_c=q .
\]
This follows either from the derivative \(B_c/(2\sqrt{t_c})\) or the concavity supporting inequality with saturated coordinates. Sort the positive child values and solve for \(\Lambda\) after guessing the saturated prefix; the feasible prefix yields the optimum. The node recursion and a top-down pass give the optimal marginals \(a^*\), and then (2) gives the exact threshold profile. The maximum possible budget of any proposed profile is itself computed by the elementary recursion
\[
          W_v=\lambda_v+\sum_{\text{at most }q\text{ largest children}}W_c .
\]
This lets one check the profile without enumerating all active subtrees.

For reference, the generic depth bound \(B^2=O(q^H)\) for weights \(w_v=n_v/N\) follows by Cauchy--Schwarz at each depth: total weights at that depth are at most one, and total inclusion probabilities are at most \(q^\ell\). Formula (3) retains the actual topology and mass distribution instead of replacing them by these two worst totals.

## 3. An application that discards all terminal nets

Return to a stock admitting the local grouped-radial hierarchy of the previous theorem. Let
\[
      L_{\max}=\max_{A\in\mathcal A}\sum_{\substack{v\in A\\v\text{ leaf}}}n_v/N .
\]
This structural quantity is computed bottom-up: a leaf has its own mass, and an internal node has the sum of the at most \(q\) largest child values. If
\[
                             L_{\max}\le1/(2R),                     \tag{4}
\]
the terminal pieces of any ball contribute at most \(k/2=N/(2R)\) hits. We may ignore their geometry completely, because a heavy ball must then have at least \(k/2\) hits in the already available halfplane windows. Use weights \(w_v=n_v/N\) on internal nodes and \(w_v=0\) on leaves in (1).

Take the profile \(\lambda^*\) from (2). If the hierarchy has unary nodes, contract them (stock and parent grouping do not change); thus the number \(J\) of internal nodes is at most \(N-1\). The uniform profile \(\lambda^0_v=1/J\) on internal nodes, zero on leaves, is feasible. Set \(\widetilde\lambda=(\lambda^*+\lambda^0)/2\). It remains feasible, at least \(1/(2J)\) on each internal node, and
\[
                   \sum_{v\text{ internal}}\frac{w_v}{\widetilde\lambda_v}
                                    \le 2B(T,w)^2 .
\]
Condition (4) implies there is an internal node if \(R\ge1\). Buy the common planar moving-halfplane-window net on each internal node's ordered stock at absolute threshold \(k\widetilde\lambda_v/(2p)\), where \(p=8\). If no such window piece is heavy at its threshold, their total hits on an actual active subtree are strictly less than
\((k/2)\sum_{v\in A}\widetilde\lambda_v\le k/2\), contradicting a heavy ball under (4). Thus these nets suffice.

The per-node inverse fraction is at most \(4p R J=O(NR)\) when the threshold is at most its stock size, and one takes its whole stock when the threshold is below one. The ordinary moving-window theorem and (2) give the depth-free estimate
\[
 \boxed{\displaystyle
 \tau_k(P)\le C R\,B(T,w)^2\,[1+\ln\ln(4NR)]
              \quad\text{when } L_{\max}\le1/(2R).}                 \tag{5}
\]
No terminal sphere or ball net is paid in this regime. If \(B(T,w)=O(1)\), this is \(O(R[1+\ln\ln(4N)])\) throughout a polynomial window independently of maximum depth.

One can also use the full threshold functional including terminal weights: for example multiply \(w_v=n_v/N\) by \(1+\ln\ln(4NR)\) at internal nodes and by \(\ln(2+NR)\) at leaves, and mix the optimizing feasible profile with a uniform feasible positive-node profile. The same argument gives \(O(R B(T,w)^2)\) without condition (4), albeit with the indicated larger leaf penalty. We use (5) for the cleaner deep-tree result below.

## 4. A genuinely logarithmic-depth obstruction

Fix a polynomial window whose bottom absolute threshold is \(u=\lceil N^a\rceil\), \(0<a<1\), and let \(R_{\max}=N/u\). Choose \(b=\lceil8qR_{\max}\rceil\). Build a spine with root label count \(n_0=N\), continuing through one internal child of size \(n_{\ell+1}=\lfloor n_\ell/4\rfloor\) until the remaining terminal spine size is at most \(u/8\). At each internal spine node distribute the other \(n_\ell-n_{\ell+1}\) labels as evenly as possible among \(\min(b,n_\ell-n_{\ell+1})\) nonempty terminal sibling leaves. For sufficiently large \(N\) the continuing nodes are nonempty; any last empty case can just terminate the spine.

There are \(\Theta_a(\ln N)\) successive internal nodes, not \(O(\ln\ln N)\). At any one level, the largest terminal sibling has size at most \((n_\ell-n_{\ell+1})/b+1\), including when there are fewer than \(b\) labels to distribute. An active subtree can collect at most \(q\) such siblings per level (possibly continuing down the spine), and at most the last terminal spine group. Thus its total terminal label count is at most
\[
     q\sum_{\ell}( (n_\ell-n_{\ell+1})/b+1)+n_{\rm terminal}
          \le qN/b+O_q(\ln N)+u/8
          \le u/2
\]
for sufficiently large \(N\), as \(u=N^a+O(1)\). This verifies (4) simultaneously for every \(k\ge u\). The only positive-weight nodes are on one spine; all their inclusion probabilities can equal one. Since \(n_\ell/N\le4^{-\ell}\), equation (1) is exactly this spine sum, bounded by
\[
                       B(T,w)=\sum_{\ell\text{ internal}}\sqrt{n_\ell/N}
                                    \le\sum_{\ell\ge0}2^{-\ell}=2 .
\]
By (5), any local-radial hierarchy with this tree and these masses has \(\tau_k(P)=O(R[1+\ln\ln(4N)])\) on the whole polynomial window. Its depth is far beyond the depth regime of the previous \(7^H\) estimate. The storage comparison over dyadic thresholds again forces \(\Omega(\ln N/\ln\ln N)\) such samples to compete with the unrestricted fixed-fraction free-ball maximum over the window.

These are genuine possible geometric hierarchies, not impossible abstract trees. Any finite tree with positive integer leaf sizes can be realized by rational grouped-radial bands bottom-up. Start with any distinct rational representative stock at each leaf. Before grouping at a parent, place each already-realized child stock by a rational similarity in a fixed small rational box around \(e_1=(1,0,0)\), so its first coordinates lie, for example, between \(3/4\) and \(5/4\). Freeze all direction rows \(d_i=p_i/(p_i)_1\) at this point. Their finite direction bound \(T\) and \(D_{\max}\) are now determined, independently of subsequent uniform scaling of each child about the origin. Choose child scale factors successively as large rational numbers so their first-coordinate intervals satisfy the grouped radial gap inequality. This places the children disjointly, and their earlier internal conditions survive under the child similarities. The construction then continues upward. No uniform bit budget is claimed. The preceding depth-two actual rational replay is an independent physical control of this exact local-frame mechanism.

The theorem characterizes a much larger family of failed hierarchical shortcuts; it is not a claim that every arbitrary free-spatial input, or every hierarchy with another mass distribution, has small \(B(T,w)\) or small active terminal mass.

## 5. Exact threshold and deep-tree controls

The companion replay implements (3), the top-down optimal marginals, the primal objective (2), and the independent deepest-subtree budget maximization, using exact rational squares in all explicit examples. The first is a balanced 4-ary depth-three genuine partition, giving \(B=15,\Phi=225\); the second has six children of mass \(4/25\) and four of mass \(1/100\), giving saturated heavy children and fractional small children of inclusion probability \(1/4\), \(B=18/5,\Phi=324/25\); the third attaches genuine four-way subpartitions below the heavy children, giving \(B=42/5,\Phi=1764/25\). Every optimal profile's exact maximum budget is one, and objective and marginal values agree with the independently computed square. Across these controls there are 131 explicit nodes, 131 local capacity verifications, 20 actual water-filling checks and 131 profile-budget DP nodes.

The replay also computes integer spine mass distributions without materializing their exponentially many leaves, at \(N=4^m\), \(m=12,24,48\), and bottom threshold \(u=N^{1/3}\). The respective depths are 10, 18, 34, with maximum active terminal counts 94, 11,200, and 728,610,670, all strictly below \(u/2\). The window-only exact objectives are all below 4. The last tree has more than \(10^{22}\) virtual terminal nodes; the replay uses the exact multiplicities for the top-seven mass recursion rather than pretending to instantiate those labels. These are combinatorial allocation controls; no physical balls are claimed for these huge explicit-size examples, which instead have the analytic rational construction above.
