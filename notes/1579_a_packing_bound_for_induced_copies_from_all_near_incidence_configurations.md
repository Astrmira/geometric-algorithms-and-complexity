# 1579　用全部近似实现的装填数下界逐条删选后的诱导副本数

2026-12-25 UTC · 手册第 2 问 · [精确关联图](1577_induced_real_incidence_graphs_after_arbitrary_edge_deletion_and_false_positives.md#main) · [统一的形式变量](1578_a_single_recurrence_set_for_all_approximate_realizations_of_a_bipartite_graph.md#main) · [English proof](#english)

<a id="main"></a>
## 1　把整批近似实现送进同一张图

固定没有孤立顶点的二分图 $F$。在有界坐标盒内给每个顶点赋予行参数 $(A_i,B_i)$ 或点坐标 $(X_j,Y_j)$。写 $d_{ij}=Y_j-B_i-A_i\cdot X_j$。允许不同的实现彼此没有联系。只要求
$$
             |d_{ij}|\le K/M\quad\text{在边上},\qquad
             |d_{ij}|\ge L/M\quad\text{在非边上}.
$$
同侧不同顶点的间距至少为 $C_0/M$。令 $\mathcal N$ 为这些实现的最大 $1/M$ 分离子集大小，均用最大坐标距离。

**定理。** 固定 $K$、参数盒、$s$ 和 $\delta>0$。存在足够大的 $C_0$ 及正常数 $\epsilon,c$，使得 $C_0\le L\le M$ 时，取整表任意保留至少 $\delta M^{2s+1}$ 条真关联，再添加至多 $\epsilon L M^{2s+1}$ 条假关联，所得图中仍有至少 $c\mathcal N$ 个带标号的 $F$ 的诱导副本。其边均为真关联，非边的取整误差绝对值至少为 $cL$。

常数可以依赖 $F$。这里不要求 $F$ 有精确的实点与超平面实现。若有一族 $m$ 个参数的双 Lipschitz 精确实现且同侧顶点与非关联均有固定分离，就能在删选后得到 $\Omega(M^m)$ 个副本。

## 2　为什么没有重复计数损失

形式变量给同一张图的全部输入提供同一个有限回复集。高度校正后的一份输出，除 $O(1/M)$ 的误差外，由原始输入、固定的可逆缩放和 $2s+1$ 个平移参数决定。把最终平移量按 $1/M$ 取网格。给定输出和一个平移格，就只剩常数个可能的输入。平移格一共 $O(M^{2s+1})$ 个，但给定输入后原先均匀抽取的锚点也被确定了，这两个因子抵消。

<a id="english"></a>
# Counting induced copies by packing approximate realizations

**Abstract.** For a fixed bipartite graph, count approximate point-hyperplane realizations at grid precision by their packing number. Retaining an arbitrary positive fraction of the genuine edges in the rounded hyperplane table still leaves at least a constant times this many labeled induced copies. The allowed number of false positives grows linearly with the separation of nonedges in grid units. The input configurations need not belong to a smooth family or satisfy the exact incidence equations.

## 1. The packing number

Fix $s\ge1$, a finite bipartite graph $F\subseteq I\times J$ without isolated vertices, $0<\delta\le1$, a coordinate bound $B$ and a tolerance $K\ge0$. Consider all labeled lists of real vectors and heights $(A_i,B_i),(X_j,Y_j)$ in the box $[-B,B]^{s+1}$. Set
$$
                           d_{ij}=Y_j-B_i-A_i\cdot X_j .
$$
For $L\le M$ require
$$
 \begin{array}{ll}
          |d_{ij}|\le K/M &\text{on edges},\\
          |d_{ij}|\ge L/M &\text{on nonedges}.
 \end{array}                                                       \tag{1}
$$
On the same side require distinct vertices to be at distance at least $C_0/M$. All distances here and on entire labeled lists use the maximum norm. Let $\mathcal N$ be the maximum size of a $1/M$-separated set of such lists.

As in [Note 1577](1577_induced_real_incidence_graphs_after_arbitrary_edge_deletion_and_false_positives.md#english), use the integer table with $T=M^{2s+1}$ genuine edges. Put $e=y-b-\lfloor a\cdot x/M\rfloor$.

**Theorem 1.** There are $C_0\ge1$, $\epsilon>0$ and $c>0$ depending only on the fixed data such that the following holds for $C_0\le L\le M$ and sufficiently large $M$. Keep at least $\delta T$ arbitrary genuine edges and add at most $\epsilon LT$ arbitrary false positives. There are at least $c\mathcal N$ distinct labeled induced copies of $F$ in the resulting graph. They use genuine edges throughout and have $|e|\ge c L$ at every nonedge.

## 2. Common constants for all inputs

Use [Note 1578](1578_a_single_recurrence_set_for_all_approximate_realizations_of_a_bipartite_graph.md#english) with $\zeta=K/M$. We specify the recurrence density independently of its output. Put $C=3s+8$, $p=\delta/(2C+1)^{2s+1}$ and take density $p/(2(2C+1))$ in its Lemma 1. Let $W$ and the finite list of templates be fixed accordingly.

Take $P=\lambda I_s$, $Q=(h/\lambda)I_s$ with $\lambda>0$ sufficiently small and $\lambda^2\le h\le2\lambda^2$. For all evaluated flags of $W$ require the bounds of Note 1577, Section 2, on scaled coordinates. Also require that the upper bound $C_W K/M$ for the absolute residuals of flags of $W$, as given by (1) of Note 1578, satisfies $Mh C_W K/M\le1$. These choices are uniform because $B,K$ and $W$ are fixed.

Choose integer anchors in $[-CM,CM]^{2s+1}$ and use (1) of Note 1577 on the evaluated endpoints. The rounding estimate there, now for flags with residuals of size at most $1/(Mh)$, keeps the integer correction $k$ in $[-C,C]$. At every formal flag the same inverse-anchor count applies. This is true even when several different formal flags have identical evaluations. Therefore for each input and $h$, with probability at least $p/2$ one obtains a single template with a common correction, and all its edges are retained genuine edges.

## 3. Distinct endpoints and false positives

Denote the translation coordinates of this template as in (2) of Note 1578 by $A_0,X_0,B_0$ and its dilation factor by $n$. Put
$$
 \begin{aligned}
 a_* &=a_0/M+\lambda A_0,& x_*&=x_0/M+(h/\lambda)X_0,\\
 b_* &=b_0/M+hB_0-\lambda A_0\cdot(x_0/M),\\
 u&=n\lambda,&w&=nh/\lambda .
 \end{aligned}
$$
By the endpoint formulas in Notes 1577 and 1578, the output coordinates divided by $M$ are within $C_1/M$ of
$$
 \begin{aligned}
      &(a_*+u A_i,\ b_*+uw B_i-u A_i\cdot x_*),\\
      &(x_*+w X_j,\ b_*+a_*\cdot x_*+w a_*\cdot X_j+uw Y_j).
 \end{aligned}                                                       \tag{2}
$$
For example, the row-height formula follows by expanding $h(B_0+n^2B_i-nA_i\cdot X_0)$ and subtracting $\lambda(A_0+nA_i)\cdot(x_0/M)$. The bounded common correction contributes $O(1/M)$. These maps and their inverses have uniform Lipschitz bounds because the translations are bounded and $u,w$ lie in fixed compact subintervals of $(0,\infty)$. Choosing $C_0$ large enough makes each side injective.

On every pair, for a uniform constant $C_2$,
$$
                            |e-Mhn^2 d_{ij}|\le C_2.               \tag{3}
$$
For nonedges this gives $|e|\ge\lambda^2 L/2$ on increasing $C_0$. Choose $h$ uniformly in its interval. For a specified false positive and a fixed input, template and nonedge, (3) confines $h$ to an interval of length at most $2C_2/(Mn^2|d_{ij}|)=O(1/L)$. At each $h$, the row and column indices $a,b,x$ fix the anchors uniquely. Thus any specified false positive costs $O(1/(LT))$ in probability, summed over the fixed list and pairs. For $\epsilon$ sufficiently small the success probability is at least $p/4$ for every input.

## 4. Counting distinct labeled images

Suppose $\mathcal N>0$ and sample the input uniformly from an optimal packing. For a specified labeled image condition on $h$ and consider each template separately. The bounded parameters $a_*,x_*,b_*$ in (2) lie in $O(T)$ cubes of side $1/M$. For each such cube use its center in (2). Inverting (2) determines every input coordinate to within $O(1/M)$, so only a constant number of members of the packing qualify. Given the input and template, one pair of endpoints in the image determines $a,b,x$ and thereby fixes the original anchors. The probability bound is
$$
                  O(T)\cdot O(1/\mathcal N)\cdot O(1/T)
                            =O(1/\mathcal N).
$$
It is uniform in $h$ and summable over the fixed list. The success probability just proved yields the claimed number of copies. $\square$

In particular, if a compact parameter box of dimension $m$ with interior has a bi-Lipschitz map to exact realizations with uniform positive separations of nonedges and distinct endpoints, take $L$ a small fixed positive multiple of $M$. The packing number is $\Omega(M^m)$ and this many labeled copies survive. This improves a count using only the dimensions of the transformation group whenever the incidence equations leave additional independent parameters.
