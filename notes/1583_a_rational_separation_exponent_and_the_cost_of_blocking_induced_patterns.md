# 1583　固定图样的有理分离指数与阻断诱导副本所需的新增边数

2026-12-25 UTC · 手册第 2 问 · [装填下界](1579_a_packing_bound_for_induced_copies_from_all_near_incidence_configurations.md#main) · [非帕普斯构型](1582_separated_induced_non_pappus_configurations_survive_arbitrary_thinning.md#main) · [English proof](#english)

<a id="main"></a>
## 1　每个图样只有一个幂次

固定 $s\ge1$ 和有限二分图 $F$，两侧无孤立点且至少有一条非边。在单位盒内取实数参数 $(A_i,B_i),(X_j,Y_j)$，令
$$
 d_{ij}=Y_j-B_i-A_i\cdot X_j,\qquad
 g(t)=\max_{\max_{ij\in F}|d_{ij}|\le t}\ \min_{ij\notin F}|d_{ij}|.
$$
允许同侧参数相等。存在可判定的有理数 $\theta\in[0,1]$，使 $g(t)\asymp t^{1-\theta}$。

**定理。** 令 $T=M^{2s+1}$。取整超平面表中任意保留固定比例 $\delta>0$ 的真关联。只计边全为真关联、非边的取整误差均非零且仍为非边的保侧单射诱导副本。以所有非边的最小取整误差绝对值为一份副本的分离距离。若还要求消灭以删掉的真关联为非边的副本，也准许把已删真关联补回，所需增边数的紧阶不变。

* 若 $\theta>0$，最大分离距离为 $\Theta(M^\theta)$，任意删选方式下都成立。即使要在保留的图中另加假关联以消灭所有此类副本，最少需要加 $\Theta(T M^\theta)$ 条，这个阶可以达到。
* 若 $\theta=0$，整表中的最大分离距离也有界。这里不保证副本存在。
* $\theta=1$ 当且仅当合并同侧完全相同的邻域后，图样有精确实点与超平面关联实现。

这把[精确实关联](1577_induced_real_incidence_graphs_after_arbitrary_edge_deletion_and_false_positives.md#main)与[奇异极限产生的额外图样](1582_separated_induced_non_pappus_configurations_survive_arbitrary_thinning.md#main)置于同一个标尺下。定义中的实参数维数只依赖图样和 $s$。该判据不计算取整图的符号秩，也不处理把新增假关联当成图样边的另一种阻断问题。

<a id="english"></a>
# A rational separation exponent for induced patterns in rounded hyperplanes

**Abstract.** The greatest distance one can require on all nonedges of an induced pattern has a rational growth exponent whenever that distance is unbounded. It has the same order in the full rounded table and in every subgraph retaining a positive edge density relative to that table. This also determines the cost of destroying all induced copies supported on genuine edges by adding false positives.

## 1. A finite optimization

Fix $s\ge1$ and a bipartite graph $F\subset I\times J$ without isolated vertices and with at least one nonedge. For lists $(A_i,B_i),(X_j,Y_j)\in[-1,1]^{s+1}$ put
$$
 d_{ij}=Y_j-B_i-A_i\cdot X_j,\qquad
 g(t)=\max_{\max_{ij\in F}|d_{ij}|\le t}\ \min_{ij\notin F}|d_{ij}|.
$$
This optimization allows coincident vertices.

**Lemma 1.** There is a computable rational $\theta=\theta_s(F)\in[0,1]$ such that
$$
                          g(t)\asymp t^{1-\theta}
                             \qquad(t\downarrow0).                 \tag{1}
$$
The exponent is one exactly when the graph obtained by identifying equal neighborhoods on each side has an exact real point-hyperplane incidence realization.

**Proof.** Compactness gives a maximum. For $0<t<1$ we have $t\le g(t)\le s+2$, by setting all $Y_j=t$ and all other coordinates zero for the first inequality. The graph of $g$ is semialgebraic by [quantifier elimination for real closed fields, as reviewed by van den Dries](https://library.slmath.org/books/Book39/files/dries.pdf#page=4).

Here is a direct extraction of the power from elimination. In a quantifier-free description with identically zero polynomials removed, at least one defining polynomial must vanish at every point of the graph. Otherwise membership would be locally constant there. Their product is a nonzero polynomial in two variables vanishing at $(t,g(t))$. Among its nonzero monomials with coefficients included, the two largest absolute values must be comparable within the number of terms. Their powers of $g(t)$ must differ for small $t$, since terms with equal powers of $g(t)$ and different powers of $t$ cannot be comparable. The resulting finite set of comparisons has the form $g(t)\asymp t^a$ for rational $a$ with fixed constants. Each comparison holds on a semialgebraic subset of the positive line. Such a set is a finite union of points and intervals, so one comparison holds throughout a punctured interval at zero. The elementary bounds force $0\le a\le1$. This gives (1) with $\theta=1-a$. The comparisons and the eventual one can be determined by real quantifier elimination.

If $g(t)$ stays bounded below, take a convergent subsequence of maximizers as $t\downarrow0$. In the limit the edges are exact and no nonedge is incident. Coincident vertices have identical neighborhoods. Conversely an exact realization of the quotient can be placed in a nonvertical affine chart and scaled to the box, then repeated at equal neighborhoods. One can scale $A,X$ by $r$ and $B,Y$ by $r^2$, multiplying all residuals by $r^2$. $\square$

## 2. Transfer and the obstruction cost

Use the table of [Note 1579](1579_a_packing_bound_for_induced_copies_from_all_near_incidence_configurations.md#english), with $T=M^{2s+1}$ genuine edges. Let $G$ be an arbitrary subgraph consisting of at least $\delta T$ genuine edges for fixed $\delta>0$. Write $e=y-b-\lfloor a\cdot x/M\rfloor$. A copy in $G$ or after adding false positives is required to be induced, injective and side-preserving. All its edges must be retained genuine edges and all its nonedges must have $e\ne0$. Its separation is $\min_{ij\notin F}|e_{ij}|$. Define the maximum over an empty collection to be zero.

**Theorem 2.** If $\theta>0$, the greatest separation in $G$ is $\Theta(M^\theta)$. Moreover the minimum number of false positives one must add to $G$ to eliminate all the stated copies is $\Theta(T M^\theta)$. If $\theta=0$, the separation is always bounded. Constants may depend on $F,s,\delta$.

**Proof.** Divide integer parameters by $M$, and use a fixed contraction as in Lemma 1 to fit the unit box. Before contraction each residual differs from $e/M$ by less than $1/M$. On edges its magnitude is at most $1/M$. By (1) at least one nonedge has $|e|\le C M^\theta$. This proves the upper bound even for copies after adding false positives. Adding all entries with $1\le |e|\le C M^\theta$ costs at most $2C T M^\theta$ and blocks every copy.

For $\theta>0$ take a maximizer at $1/M$. With the constants of [Note 1579, Theorem 1](1579_a_packing_bound_for_induced_copies_from_all_near_incidence_configurations.md#english) for unit coordinate bound and tolerance $1/M$, contract this list by a fixed small factor. Separate same-side first coordinates by adding $2jC_0/M$ at position $j$ in increasing order as in [Note 1580, Section 3](1580_all_fixed_subgraph_counts_survive_thinning_and_are_given_by_real_sublevel_volumes.md#english). The horizontal contraction can be chosen small enough that edge residuals remain at most $1/M$. Nonedges keep magnitude at least $c M^{\theta-1}$ since contraction multiplies their errors by a fixed positive constant and the perturbations have order $1/M$. Use Note 1579 with $L=c M^\theta$, reducing $c$ so $L\le M$. Its packing number is at least one. This gives the lower bound on separation even in the presence of a sufficiently small constant times $T M^\theta$ false positives.

This proves both bounds. $\square$

If one also wants to destroy copies having deleted genuine entries among their nonedges, allow restoration of deleted entries in addition to false positives. Restoring everything costs at most $T$ extra entries, and the same upper bound applies after also filling the band. The lower bound remains valid since restoration at $e=0$ cannot destroy the positive-separation copies given by the proof.

Thus unbounded separation is equivalent to polynomial separation of a definite rational order, uniformly under arbitrary positive-density thinning. The blocking estimate concerns copies with genuine edges. It does not purport to forbid new copies using the added false positives as edges.
