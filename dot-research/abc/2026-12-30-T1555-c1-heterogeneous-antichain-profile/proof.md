# Heterogeneous antichain hierarchy: scale-local weighted profile and integral bound

This extends the separated equal-level hierarchy profile to genuinely unequal child masses and arbitrary depths, under an explicit stronger geometric width condition on antichain cuts. The logarithmic penalty is now a mass-weighted bottleneck of the active tree cut. It gives an obstruction for balanced nonuniform hierarchical schemes, not a theorem about unrestricted three-dimensional samples.

## 1. Antichain width and a general cut bound

Let $P$ consist of $N$ distinct labels in three-dimensional space. An arbitrary finite rooted hierarchy of nonempty subsets has root $P$, singleton leaves, and at each internal node its children partition its labels into at least two parts. Write $S_v$ for a node mass. An antichain cut is a partition of the leaf stock into nodes of this hierarchy, no one ancestor of another. Say the hierarchy has antichain partial width $p$ if every ordinary open ball partially meets at most $p$ nodes in **every** such cut: partially means both a hit and a miss. An integer upper bound $p\ge1$ is fixed.

This condition is stronger than a bound at every common depth; it is stated explicitly because the cuts below have variable depths. It suffices to assume the width bound only on the particular cuts used. It is also a physically meaningful condition. For example a finite tree of consecutive parameter blocks on the curve $(t,t^2,t^3)$ with strictly positive and increasing $t$ has antichain width at most four. Every ball's squared-power polynomial along the curve has fourth derivative $24+360t^2>0$, so by Rolle it has at most four distinct roots on the positive axis. Each partial block has a root between its extreme parameters by continuity (including a boundary miss); incomparable blocks have disjoint parameter intervals. Thus no five cut blocks are partial. More generally a finite physical cluster realization can certify antichain width four by checking the existing five-center power-coefficient inverse inequality for every five incomparable nontrivial nodes, with their own radii. We make no automatic claim that a level-only certificate supplies this stronger property.

For any chosen cut $\mathcal A$, select one actual label per node. A ball avoiding these representatives cannot wholly contain a node in the cut, so it hits only its at most $p$ partial nodes. An $r$-heavy ball must therefore hit at least $\lceil r/p\rceil$ labels in one cut node. In each node of sufficient size use an independent ordinary-ball net for its actual leaf stock at that absolute threshold. Its selected points are actual labels with no assumption on arbitrary cluster centres. The standard three-dimensional ball net upper bound gives
\[
 \tau_r(P)\le |\mathcal A|
 + C\sum_{\substack{v\in\mathcal A\\ S_v\ge \lceil r/p\rceil}}
     \frac{S_v}{\lceil r/p\rceil}
     \left(1+\ln\frac{S_v}{\lceil r/p\rceil}\right). \tag{1}
\]
There is no false rep-hit projection: only full nodes are excluded by their representatives, then a true local ball net catches a true heavy trace.

## 2. Adaptive cut with arbitrary child masses

For $t=r/p>1$, build a cut $\mathcal A(t)$ by descending from the root precisely when **every** child of the current node has size at least $t$; otherwise stop at that node. Every cut node has size at least $t$, so $|\mathcal A(t)|\le N/t=pR$, where $R=N/r$. The cut can be highly heterogeneous. A node with size between $t$ and $\lceil t\rceil$ has integer size, so in fact all cut nodes have at least $\lceil t\rceil$ labels. Applying (1) gives the weighted profile
\[
 \boxed{\quad \tau_r(P)\le C_p R\left(1+\sum_{v\in\mathcal A(r/p)}\frac{S_v}{N}
                                            \ln\frac{pS_v}{r}\right).\quad} \tag{2}
\]
For $r\le p$ simply take all labels, still $O_p(R)$. No equal-level or uniform depth assumptions enter (2).

In particular if every child of every internal node has fraction at least $1/B$ of its parent mass, with arbitrary noninteger $B\ge2$, then every stopped cut node satisfies $S_v<Bt$: otherwise every child would have size at least $t$ and the algorithm would descend. For leaf nodes the same bound holds at the one relevant boundary $t=1$. Hence
\[
                        \tau_r(P)\le O_p(R(1+\ln B))\qquad(1\le r\le N). \tag{3}
\]
This holds for unequal and highly varying branch counts, arbitrary tree depths, and arbitrary coordinate precision. It requires neither a lower bound on every child's *geometric* width nor any consistent cluster representative across scales.

Even without a global $B$, the actual weighted penalty in (2) can be much smaller: a small mass fraction in a severe branching bottleneck pays only that fraction times its logarithm. The bound is directly computable from the tree masses and the threshold.

## 3. Integrated record-minimum formula

For internal node $v$, let $m_v$ be its smallest child mass. Let $L_v$ be the minimum of these smallest-child masses over the strict ancestors of $v$, with $L_{\rm root}=N$. Define $l_v=\min(L_v,m_v)$. For a leaf take $m_v=0$. Along the adaptive descent, a node is reached if and only if all strict ancestors have minimum child mass at least $t$, equivalently $t\le L_v$. Once reached it is stopped if $t>m_v$ (or is a leaf). Thus for $t>1$ it belongs to the cut exactly for $l_v<t\le L_v$. If the minimum is not a new record this interval is empty. Also $L_v\le S_v$ for every node: it is true at the root, and the parent's minimum is at most the mass of the selected child. These properties hold for arbitrarily unbalanced trees.

The discrete cumulative cost has the bound
\[
 \frac1N\sum_{r=1}^N\tau_r(P)
 \le C_p\left[
  1+\ln N+
  \sum_{\substack{v:\ L_v>\max(1,l_v)}}
   \frac{S_v}{2N}\left(
     \ln^2\frac{S_v}{\max(1,l_v)}-\ln^2\frac{S_v}{L_v}
                     \right)\right]. \tag{4}
\]
Indeed the base term in (2) sums harmonically. For each node the other term occurs at integers $r$ in $(p l_v,pL_v]$ with $r>p$. Its positive decreasing function $r^{-1}\ln(pS_v/r)$ is bounded in that sum by the integral from $p\max(1,l_v)$ to $pL_v$ (integer endpoints because $p,l_v,L_v$ are integers). If the upper endpoint exceeds $N$ we may enlarge to it since the integrand is nonnegative there by $L_v\le S_v$. Substitution $t=r/p$ gives the squared-log difference in (4). The initial $r\le p$ block contributes only $O_p(1)$ after division by $N$.

An equivalent looser but insightful weighted budget replaces the squared-log term by
\[
 \frac{S_v}{N}\ln\frac{S_v}{\max(1,l_v)}
                           \ln\frac{L_v}{\max(1,l_v)}.
\]
Threshold intervals along any leaf's ancestor path partition the logarithmic $t$ domain at the record minima; summing their lengths weighted by $S_v/N$, or integrating the cut masses that sum to $N$, gives at most $\ln N$. If the child fractions are bounded by $1/B$ from below, all nonempty record intervals have $l_v=m_v$, with $S_v/m_v\le B$, so the weighted budget is at most $(\ln B)\ln N$. This recovers the integrated order $O_p((1+\ln B)\ln N)$ but (4) also distinguishes bottlenecks on low-mass branches.

For a collection of such samples with $B=N^{o(1)}$ and fixed $p$, the cost is $o((\ln N)^2)$ uniformly. On any fixed polynomial threshold window $[N^a,N^b]$ with $0<a<b<1$, this excludes the full logarithm at every threshold, and the usual C3 integral comparison against free-three-dimensional worst values forces a divergent number of stored samples. For polylogarithmic $B$ it gives at least order $\ln N/\ln\ln N$ stored samples at any fixed positive target fraction. These are statements about this heterogeneous separated-cut class, not all three-dimensional stocks.

## 4. Sharpness of the bottleneck and necessity of the mass hypothesis

The $\ln B$ dependence in (3) cannot be uniformly suppressed at one threshold in this class: take a root with $B$ singleton children and the established pointwise hard three-dimensional ball sample of size $B$ at threshold $r$ of order $\ln B$. Antichain width is at most one for any geometry (only the root can be partial), the child ratio is $B$, and the known threshold lower bound is of order $R\ln B$. If desired, equal-size genuine tiny clones under each of the $B$ anchors give a depth-two actual-ball hierarchy with antichain width four from the physical five-center separation; every cut's nontrivial nodes are a subset of these first-level clouds, and local strict witness balls replicate their weights. Again the same logarithmic lower dependence holds at a corresponding weighted threshold. This does not establish matching integral lower bounds for every variable hierarchy.

It is essential not to replace the minimum child-mass condition by a bound on the number of children alone. Every arbitrary sample, including the known worst ball stocks, can be organized into a binary comb by removing one singleton at each step and keeping the rest in the only nonsingleton child. Every antichain cut has at most one nonsingleton node, so width one is automatic. Its branching degree is two, yet its minimum child fraction can be $1/N$, and it can have the full single-threshold logarithm. Thus an unconditional degree-only extension from equal-level branching is false; the record-minimum debt in (4) is precisely where this obstruction lives.

The exact replay uses physical moment-curve samples with heterogeneous non-level cuts; its complete true-ball trace enumerator checks all cuts' active partial width, actual local leaf nets, and every threshold. A second arbitrary generic sample with a binary comb checks the weaker abstract width condition without forcing an actual low-dimensional carrier. The record-interval membership and discrete integral decomposition are checked independently of the physical trace construction.
