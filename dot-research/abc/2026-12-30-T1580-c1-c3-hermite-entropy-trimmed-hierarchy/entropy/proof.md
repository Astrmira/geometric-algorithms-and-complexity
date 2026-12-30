# A Shannon entropy obstruction to single-scale local witness hierarchies

This gives a general limitation on one natural all-scales construction mechanism. It applies to arbitrarily unbalanced weighted trees and does **not** assume any geometric antichain width or small branching degree. The limitation is on the designated local witness family consisting of whole-child-cloud traces. It does not bound additional actual ordinary balls that can partially cut clouds or mix parents.

## 1. Assumptions and theorem

Let $N$ distinct labels be the singleton leaves of an arbitrary rooted partition tree. Each node $v$ has mass $S_v$ equal to its number of descendant leaves, and its child masses $w_i$ sum to $S_v$. At any internal node a **local batch** consists of traces each of which is exactly a union of full immediate children of that node and has no labels outside the node. Assume the child-index trace family of each local batch has a fixed bounded VC dimension; actual ball traces at distinct child anchors satisfy this. For a batch $b$ at $v$, let the actual label mass of every trace lie in $[q_{vb},K_{vb}q_{vb}]$, with $q_{vb}\ge1$ and $K_{vb}\ge1$. No equal child masses are required; a batch can be empty.

Let $\mathcal L$ be the union of all these designated batches. If $\tau_r^{\mathcal L}$ is the strong net number for the traces in $\mathcal L$ of mass at least $r$, there is a single nested family of actual-label nets $Q_r$ satisfying
\[
 \sum_{r=1}^N |Q_r|
 \le C N(1+\ln N)
   + C\sum_{\text{internal }v} H_v
                          \sum_{b\text{ at }v} K_{vb},\qquad
 H_v=\sum_i w_i\ln\frac{S_v}{w_i}. \tag{1}
\]
The constant is determined only by the VC bound. Every $Q_r$ hits all the required designated traces, and $r'\ge r$ implies $Q_{r'}\subseteq Q_r$. In particular if each node has at most $L$ batches of width factor at most a fixed $K$, then
\[
 \boxed{\quad\sum_{r=1}^N \tau_r^{\mathcal L}
      \le \sum_{r=1}^N |Q_r|=O((1+KL)N(1+\ln N)).\quad} \tag{2}
\]

## 2. Consistent representatives and the heavy-node backbone

At each internal node choose a largest child, breaking ties deterministically. Define the representative of any node to be the actual leaf obtained by repeatedly choosing largest children. Thus the representative of a node equals the representative of its largest child.

At threshold $r$, include the representatives of **all** nodes with mass at least $r$. Their number of distinct labels is at most $N/r$: starting from any such node, its representative descends through largest children until reaching a node of size at least $r$ with no child of size at least $r$, then continues to a leaf. Those terminal large nodes are pairwise incomparable, disjoint, and each has mass at least $r$. This accounts for all possible representatives of the large nodes even if the tree is a very deep binary comb.

Any designated local trace of mass at least $r$ containing its node's largest child is already hit. Indeed the node itself has mass at least $r$, and its representative lies in that fully contained child. This observation is what saves the unnecessary repeated cost of large children along unbalanced chains.

## 3. Weighted sampling for a single local batch

Fix a node of mass $S$ and a batch with lower mass $q$ and upper $Kq$. Discard all traces containing the largest child, as these are handled by the backbone whenever heavy. Let the total remaining child mass be $W=S-w_{\max}$. If $W<q$, the remaining trace family is empty, so pay nothing. Otherwise give the other children probabilities $w_i/W$ and consider their bounded-VC weighted range space; all its designated traces have mass at least $q$.

The ordinary random VC epsilon-net theorem says that $M=\lceil C(W/q)\ln(2+W/q)\rceil$ independent draws from this probability distribution form an epsilon-net with success probability at least one half, using a constant $C$ dependent only on VC dimension. It applies equally to the finite weighted distribution: one may replace each integer weight by that many coincident population labels, use independent uniform draws with replacement, and project to child indices. The VC dimension is unchanged by duplicating indistinguishable labels. No claim is made that the resulting selected actual leaf labels are sampled uniformly; only their represented child indices matter.

The expected number of distinct sampled children is exactly the sum of their individual inclusion probabilities, at most
\[
 \mathbb E\,Z\le\sum_{i\ne\max}\min\{1,Mw_i/W\}.
\]
Conditioning on the success event of probability at least one half cannot increase this expectation by more than a factor two. Hence there exists a successful set $T$ of child representatives with cardinality at most twice the displayed bound. Use its one actual representative leaf for each selected child.

Multiplying the bound by $q$, and absorbing the ceiling since $W/q\ge1$, gives
\[
 q |T|\le C'\sum_{i\ne\max}
                    \min\{q,w_i\ln(2+W/q)\}.
\]
For a child with $w_i\le q$, the logarithm here is at most $\ln(2+S/w_i)$; for $w_i>q$ the minimum is at most $q\le w_i$. Therefore
\[
 q |T|\le C''\sum_{i\ne\max} w_i(1+\ln(S/w_i))
          \le C''' H_v. \tag{3}
\]
In the final inequality every nonlargest child has size at most $S/2$, including tied largest masses, so its logarithm is at least $\ln2$ and absorbs the additive one. This is a truly mass-sensitive local bound; the simpler min of total child count and sample size would not give (3) for arbitrary child weight distributions.

The selected set $T$ hits every trace of the fixed batch not containing the largest child. It is chosen only once. It remains a valid hitting set at every actual threshold at which any such batch trace can qualify; no new local threshold-specific net is needed.

## 4. Nested global nets and exact entropy telescoping

For each integer threshold $r$, take $Q_r$ to be the union of the backbone in §2 and the set $T_{vb}$ of §3 for every batch with $r\le K_{vb}q_{vb}$. If an actual trace from the batch has mass at least $r$, its parent node has size at least $r$, and the batch is activated by its upper mass bound. A trace containing the largest child is hit by the backbone, and otherwise it is hit by the selected other-child representative lying inside one of its fully contained children. Thus $Q_r$ is a genuine strong net for the designated trace family. The sets are literally nested as $r$ decreases: both backbone activation and every batch activation are monotone.

The sum of backbone cardinalities is at most $N\sum_{r\le N}1/r=O(N(1+\ln N))$. Each fixed local set $T_{vb}$ occurs at no more than $\lfloor K_{vb}q_{vb}\rfloor$ thresholds, even if the parent is too small at some of those thresholds. Its cumulative cost is bounded by $K_{vb}q_{vb}|T_{vb}|\le C K_{vb}H_v$, by (3). This gives (1). Finally the elementary entropy identity
\[
 H_v=S_v\ln S_v-\sum_{\text{children }c} S_c\ln S_c
\]
telescopes over all internal nodes, with only the root and singleton leaves remaining. Thus $\sum_v H_v=N\ln N$. This proves (2) for any tree, including arbitrarily long unbalanced chains. It is a bound on total cost of an explicit nested family, not only on isolated optimum sizes.

## 5. Implication and limitations for C1/C3

The free three-dimensional worst-cost integral on a fixed polynomial window $[N^a,N^b]$ with $0<a<b<1$ is of order $N(\ln N)^2$, from the established pointwise threshold bound. In contrast, a hierarchy with a bounded number of comparable-mass designated witness batches per node can never force this amount of cumulative cost using those local whole-child traces: (2) is only $O(N\ln N)$. Even allowing unequal clone sizes, arbitrary branching and arbitrary depth, the mechanism of a single local hard threshold per node cannot certify the full logarithm on that window. To do so by such localized complete-child witnesses one must allow at least order $\ln N$ batches in the entropy-weighted average, or batches whose mass ratio grows, or another mechanism outside this trace model. A collection of only these designated witness families would likewise need order $\ln N/(1+KL)$ stocks to certify a fixed positive fraction of the free pointwise optimum throughout the window.

The distinction from the earlier actual all-ball separated hierarchy results is necessary. An actual hierarchy may have ball traces mixing parents or partially hitting child clouds, not among the chosen designated local banks. Equation (2) only upper-bounds the designated witness family; it is not a free-space C1 obstruction and does not pretend that every actual query of a fixed hard anchor stock is a bounded-mass batch. If a local bank includes all threshold sizes, partitioning it into dyadic mass batches naturally incurs order $\ln N$ possible batches, consistent with the full unresolved problem.

The independent replay builds physically realized unequal-weight local interval-ball batches along several hierarchies, including a long binary comb. It checks strict true powers, exact local minimum nets on child labels, exact weighted sampling probabilities and distinct counts on finite batches, literal global nested inclusion and coverage, and the entropy telescoping identity by integer products rather than floating point logarithms. The general VC sampling argument above, not the finite control, gives the universal mass-sensitive bound.


## 6. Stronger width dependence and an arbitrary-scale child entropy-square bound

A wide batch $[q,Kq]$ can be independently partitioned by dyadic actual mass into at most $1+\lceil\log_2 K\rceil$ sub-batches of width at most two. Apply the same construction to these. Thus in (1) one may improve the factor $K_{vb}$ to $O(1+\ln K_{vb})$ per batch. This does not require the original batches to have discrete masses, since a last half-open dyadic interval can be truncated at its upper endpoint.

Even when each node's designated family is unrestricted in mass, partition the other-child traces into dyadic bins $[2^j,2^{j+1})$ of actual mass, $j\ge0$, with empty bins ignored. At a node of nonlargest mass $W$, the local argument before (3) bounds the integrated cost for one such bin by
\[
 C\sum_{i\ne\max}\min\{2^j,w_i\ln(2+W/2^j)\}
 \quad(2^j\le W).
\]
For a fixed child of weight $w_i$, the sum over $2^j\le w_i$ is at most $2w_i$. For $w_i<2^j\le W$, the sum of logarithms is $O((1+\ln(W/w_i))^2)$: there are $O(1+\ln(W/w_i))$ summands and each has logarithm at most $\ln(2+W/w_i)$. Summing by child proves that, on the complete family of arbitrary-mass **localized whole-child** designated traces of bounded VC dimension at each node, there are nested label nets with
\[
 \sum_{r=1}^N |Q_r|
 \le O\left(N(1+\ln N)+
   \sum_{\text{internal }v}\sum_{i\ne\max}
                 w_i(1+\ln(S_v/w_i))^2\right). \tag{4}
\]
Because $\ln(S_v/w_i)\ge\ln2$ for every nonlargest child, the additive one can be absorbed. This is an explicit mass-weighted square-log branching budget, stronger than a crude logarithmic bin count per node. It is equivalently the sum, over all leaves, of the squares of the log mass ratios along their ancestor paths, restricted to nonlargest edges. The corresponding first-power sum over all edges telescopes to $N\ln N$. Hence if the minimum child fractions are bounded below by $1/B$, (4) gives $O(N(1+\ln B)\ln N)$, **without any physical partial-width assumption**: only the trace localization and complete-child conditions are used. The previous heterogeneous antichain theorem handles additional actual balls; the two statements have different quantifiers and neither should replace the other.

This square-log upper estimate also clarifies why the single-scale entropy obstruction is genuinely stronger than a generic tree bound when each node has only a few mass bins. The full-scale local bank can pay the square-log budget even if the geometry supports no cross-parent partial traces; its local all-scales behavior remains the original difficult question.
