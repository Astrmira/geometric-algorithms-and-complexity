# 280　从截点删除到单形直积的投影

2026-12-17 · [English proof](#english) · [凸截面定理](278_a_sharp_threshold_for_convex_sections_of_transversals.md) · [线段因子的构造](281_preserving_skeleta_when_adding_segment_factors.md)

<a id="question"></a>

## 1　哪些完整表可以一项也删不掉

用[第 278 篇](278_a_sharp_threshold_for_convex_sections_of_transversals.md#deletion)的记号。$d=p+t-1$，每个位置 $i$ 有 $m_i\ge1$ 个标号，所有元组都横截 $p$ 维仿射空间 $H$。称一张表**不可删**，若每个元组的截点在全部标号中都有唯一的凸组合表示。等价地，对任一元组，删掉其任意一个所用标号后，该截点都不在余表截点的凸包中。

**定理 1。** 给定各标号数，存在不可删表的充要条件如下。

* $p=1$ 时，$\prod_i m_i\le2$。
* $p\ge2$ 时，满足 $m_i\ge3$ 的位置至多 $p-1$ 个。二元位置的个数没有上限。

因此第 278 篇 §3 可以在每个变化位置只取**三个**标号，满表时保证至少一项可以删除。若 $p\ge2$，在 $p$ 个变化位置中即使只有一个位置改成两个标号，其余 $p-1$ 个位置有任意多个标号，结论也可能失效。

以下把这个问题还原为单形直积保留顶点的投影，给出必要性的一份短证。充分性中任意多个二元位置的构造见[第 281 篇](281_preserving_skeleta_when_adding_segment_factors.md#main)。两篇合起来还计算了保留高维骨架的一段最小投影维数。相关文献是 [Matschke、Pfeifle 和 Pilaud，下称 MPP，定义 1.3、定理 2.6 及推论 4.13](https://arxiv.org/pdf/0908.4177)以及 [Rörig 和 Sanyal](https://arxiv.org/abs/0908.0845)。

<a id="equivalence"></a>

## 2　系数多胞体恰好给出所需的直积

设 $N=\sum_i m_i$，$D=N-t$。每个标号 $\alpha$ 有一点 $x_\alpha$。用满秩仿射映射 $L$ 写 $H=L^{-1}(0)$，并取补充坐标 $B$，使 $(L,B)$ 是一个仿射同构。写
$$
     A_\alpha=(1,L(x_\alpha)),\quad b=(1,0),\quad
     Q=\{\lambda\in\mathbb R^N:\lambda\ge0,\ A\lambda=b\},\qquad
     T\lambda=\sum_\alpha\lambda_\alpha B(x_\alpha).
$$
对各位置非空的标号子集 $S_i$，令 $S=\bigcup_i S_i$，$Q_S$ 为支撑包含在 $S$ 中的点构成的面，令
$$
                   e(S)=\sum_i (|S_i|-1).
$$

**引理 2。** $Q$ 组合等价于 $\prod_i\Delta_{m_i-1}$，所有非空面恰为 $Q_S$，其维数是 $e(S)$。反过来，任意这个组合型的实现及它到 $\mathbb R^p$ 的仿射映射，经仿射换坐标都可如此得到。

**证明。** 第 278 篇证明截面公式时已说明，每个可行向量都在每个位置有正支撑，顶点恰为每位置选一个标号的解。把 $S$ 内所有这样的顶点取平均，得到正支撑恰为 $S$ 的点。非负正交体的仿射截面中，面由哪些坐标等于零决定，且 $A_S$ 满行秩，故维数为 $|S|-t$。

反向先删掉单标号位置。每个其余位置的标号对应一个直积刻面，取实现的刻面松弛量为坐标。满维有界多胞体的外法向量正张成整个空间，否则存在非零衰退方向。因而可按正数缩放各松弛量使其和恒为一。确实可为每个法向量的负向量取非负组合再相加，得到系数全正的零关系，最后归一化常数。松弛映射单射，其像是仿射包与非负正交体的交。补回单标号位置时各加一个恒正坐标，统一缩放使总和为一。只有单标号位置时直接取正概率向量。

仿射包由 $t$ 个独立等式给出，第一行为总和一，其他行减去第一行的适当倍数使右端为零。组合型保证每个横截支撑给出一个顶点，支撑上的解正且唯一，因而相应 $t$ 列独立。原仿射映射在此仿射包上可延拓并用总和一改写成线性映射 $T$。对每列取点 $x_\alpha=(A_{\alpha,2:t},T_\alpha)$，截面取前 $t-1$ 个坐标为零，即为所需表。$\square$

称 $Q$ 的面 $F$ **严格保留**，若 $T$ 在 $F$ 上单射，$T(F)$ 是像的面且在 $Q$ 中的全部逆像恰为 $F$。

**引理 3。** 下列条件等价。

1. $Q_S$ 严格保留。
2. $Q_S$ 的相对内部某一点的像在 $Q$ 中有唯一原像。
3. 不存在 $0\ne h\in\ker A\cap\ker T$ 使 $\{\alpha:h_\alpha>0\}\subseteq S$。

**证明。** 第一项推出第二项。若有第三项所禁的 $h$，对相对内部任一点 $\lambda$，$\lambda-\epsilon h$ 在充分小的 $\epsilon>0$ 时仍可行且同像。反过来，第三项保证 $Q_S$ 中每点的像都有唯一原像，否则取这点减去另一个原像。此时 $T(Q_S)$ 是面，因为若像中线段的内点属于它，提升两个端点，所得同样比例的内点由唯一性落在 $Q_S$，两个端点也都在 $Q_S$。$\square$

于是不可删恰好对应全部顶点严格保留。更一般地，全部维数至多 $k$ 的面严格保留，当且仅当每个非零核向量 $h$ 都满足
$$
         \sum_i \max\big(0,\#\{\alpha\text{ 在位置 }i:h_\alpha>0\}-1\big)>k .  \tag{1}
$$
这是把正支撑补成最小允许的 $S$。向量 $-h$ 同样必须通过检验。

**与骨架定义的对应。** 保留全部这些面得到的像没有额外的低维面。逐维证明，假设已严格保留低于 $j$ 维的全部面，$j\ge1$。像中 $j$ 维面的逆像是面，维数至少 $j$。对 $j=1$，逆像只能有两个顶点。对 $j\ge2$，若逆像维数更大，在其中取一个 $j-2$ 维面，它至少包含于三个不同的 $j-1$ 维面中。这就使像中一个余维二的面包含于至少三个刻面中，矛盾。故逆像维数恰为 $j$，映射在其上单射。因此反向只要求投影前后的 $k$ 维及以下骨架组合同构也足够。先由顶点数相等得到顶点严格保留，再逐维由面数相等得到该维所有面严格保留。这使 (1) 也适用于 MPP 的投影定义。

<a id="median"></a>

## 3　用中位数在核空间里寻找矛盾

写 $r=\#\{i:m_i\ge3\}$，$s=\#\{i:m_i=2\}$，$n_i=m_i-1$。令
$$
            K_0=\sum_{n_i\ge2}\left\lfloor\frac{n_i-2}{2}\right\rfloor+
                     \max\left(0,\left\lfloor\frac{s-1}{2}\right\rfloor\right).
$$
此处用 $K_0$ 表示下述论证覆盖的最高阶。

**定理 4（MPP 推论 4.13 的一段，另一证明）。** 若 $r\ge1$ 且 $0\le k\le K_0$，保留 $k$ 维及以下骨架要求
$$
                                  p\ge 2k+r+1 .                      \tag{2}
$$

**证明。** 取非负整数 $b_i\le\lfloor(n_i-2)/2\rfloor$（在非二元的变化位置取）及 $\ell\le\max(0,\lfloor(s-1)/2\rfloor)$，使 $\sum_i b_i+\ell=k$。每个这样的非二元位置只留 $2b_i+3$ 项。若 $\ell>0$，另取 $u=2\ell+1$ 个二元位置，否则取 $u=0$。其余位置各留一项。若整个表满足 (1)，子表也满足，因为子表的核向量可补零。

反设 $p\le 2k+r$。在所取列的矩阵 $\binom A T$ 旁附加一列，为这些列的严格正加权平均，权重向量记为 $\xi$。行数为 $p+t$，包括附加列在内的列数为
$$
               \sum_i(2b_i+3)+2u+(t-r-u)+1 .
$$
故核维数至少为 $r+1+u-2\ell$。在核空间的单位球面上，对 $r$ 个非二元变化位置分别取该组系数的中位数。若 $u>0$，再对 $2u$ 个二元位置系数合起来取一个中位数，偶数个数时用中间两项的平均。这些都是连续奇函数，共 $r+\mathbf 1_{\{u>0\}}$ 个，不超过球面维数。由 [Borsuk–Ulam 定理](https://strickland1.org/courses/MAS61015/notes_html/S24.html) 可同时取零。整体换号使附加列系数 $v_*\le0$。

去掉附加列并把系数摊回，得
$$
                         h=v_{\rm old}+v_*\xi .
$$
这是原核向量，正坐标只可能减少。它非零，因为若 $v_*<0$ 而 $h=0$，则全部旧坐标严格为正，违反中位数为零，$v_*=0$ 时由单位范数即知。各非二元组至多 $b_i+1$ 个正坐标。二元组总共至多 $u$ 个正坐标，同时两项为正的组至多 $\lfloor u/2\rfloor\le\ell$ 个。故 (1) 左端至多 $\sum_i b_i+\ell=k$，矛盾。$\square$

**定理 1 的证明。** 直线上的多胞体至多两个顶点，且至多两项时可直接给出不同的截点。若 $p\ge2$，有 $r\ge1$ 时取 $k=0$ 用 (2)。反之 $1\le r\le p-1$ 时，[第 281 篇定理 1](281_preserving_skeleta_when_adding_segment_factors.md#main)给出保留全部顶点的至多 $r+1$ 维投影，由引理 2 还原。$r=0$ 时，若有二元位置，先把其中一个增至三个，按 $r=1$ 构造再限制回两个。只有单标号时直接取一个横截元组。需要时可把像嵌入更高维空间。$\square$

<a id="sampling"></a>

## 4　对截面抽样的直接后果

在[第 278 篇 §3](278_a_sharp_threshold_for_convex_sections_of_transversals.md#iterate)的一轮中，若 $p$ 个位置各抽三个标号，其余位置各抽一个，满表概率至少为 $\eta^{3^p}$。定理 1 排除了每项都不可删，重复标号也已包括在内。因而可以把该轮密度下界直接写为
$$
                                 \frac{\eta^{3^p}}{p\,3^p}.
$$
这里仅要求至少一项可删。第 278 篇的多胞体计数证明另给出大表中不可删比例趋于零的定量界，不使用拓扑定理。

[整数复算](../experiments/verify_transverse_tables.py)在截面维数 2 至 5 各生成 16 张表，用余子式求出中位数为零的依赖，摊回附加列并移动到一个支撑坐标为零，核对新旧凸组合给出完全相同的点。脚本还核对第 278 篇的两轮更新及第 279 篇的递归参数。这些有限检验独立于一般证明。

<a id="english"></a>

## Transverse tables and projected products of simplices

Use the setup of [Note 278](278_a_sharp_threshold_for_convex_sections_of_transversals.md#english). All tuples are transverse to a $p$-flat $H$ in dimension $p+t-1$, with $m_i\ge1$ labels in each position. Call a table **irredundant** if each section point has a unique convex representation on all the labels. Equivalently no tuple survives deletion of one of its chosen labels.

**Theorem 1.** An irredundant table of the prescribed sizes exists precisely under the following conditions.

* For $p=1$, $\prod_i m_i\le2$.
* For $p\ge2$, at most $p-1$ positions have at least three labels. There is no bound on the number of binary positions.

This yields a sharp sample size of three per varying position when using $p$ varying positions in the deletion argument. We relate the question to projecting products of simplices. The construction for arbitrarily many binary factors follows in [Note 281](281_preserving_skeleta_when_adding_segment_factors.md#english). For background see [Matschke, Pfeifle and Pilaud (MPP), Definition 1.3, Theorem 2.6 and Corollary 4.13](https://arxiv.org/pdf/0908.4177) and [Rörig and Sanyal](https://arxiv.org/abs/0908.0845).

### An exact correspondence

Put $N=\sum_i m_i$, $D=N-t$. Write $H=L^{-1}(0)$, completing $L$ to affine coordinates $(L,B)$. For the labeled points $x_\alpha$ put
$$
 A_\alpha=(1,L(x_\alpha)),\quad b=(1,0),\quad
 Q=\{\lambda\in\mathbb R^N:\lambda\ge0,\ A\lambda=b\},\qquad
 T\lambda=\sum_\alpha\lambda_\alpha B(x_\alpha).
$$
For nonempty subsets $S_i$ in their positions let $S=\bigcup_i S_i$ and $Q_S$ the face supported within $S$.

**Lemma 2.** $Q$ has the combinatorial type of $\prod_i\Delta_{m_i-1}$, with nonempty faces exactly $Q_S$ of dimension $e(S)=\sum_i(|S_i|-1)$. Conversely any realization of this type with an affine map to $\mathbb R^p$ arises in this way up to affine coordinates.

By the section argument of Note 278 each feasible vector uses every position and vertices correspond precisely to single choices in the positions. Averaging the vertices supported in $S$ gives support exactly $S$. Faces of this affine section of the orthant are determined by zero coordinates. Since $A_S$ has full row rank the dimension is $|S|-t$.

For the converse first omit singleton positions and take a full-dimensional realization. Index its facets by the labels, using the opposite facets of the corresponding simplex factors. Use facet slacks as coordinates. Outward normals positively span the whole space by boundedness, so a strictly positive linear combination vanishes, as is seen by representing the negative of each normal and adding. Thus slacks can be positively rescaled to sum to one. The slack map is injective and the image is the intersection of its affine hull with the nonnegative orthant. Restore singleton positions as constant positive coordinates and normalize the sum again. For only singleton positions simply take a positive probability vector.

The affine hull is given by $t$ independent equations, the first fixing the sum at one and the others made homogeneous by subtracting multiples of the first. Each transversal support gives a positive solution on that support at a vertex, so the corresponding $t$ columns are independent. Extend the given affine map and absorb the constant into the sum coordinate to obtain a linear map $T$. Use points $x_\alpha=(A_{\alpha,2:t},T_\alpha)$ and the section with first $t-1$ coordinates zero.

A face $F$ is **strictly preserved** if $T$ is injective on $F$, $T(F)$ is a face of the image and its full preimage in $Q$ is $F$.

**Lemma 3.** This condition for $Q_S$ is equivalent to uniqueness in $Q$ of the fiber of the image of some relative interior point of $Q_S$. Both are equivalent to the absence of $0\ne h\in\ker A\cap\ker T$ with positive support contained in $S$.

Indeed such an $h$ gives a second point $\lambda-\epsilon h$ in the same fiber for every relative interior $\lambda$ and sufficiently small $\epsilon>0$. Its absence implies that every point in $Q_S$ is unique in its fiber by subtracting any second preimage. To see that $T(Q_S)$ is a face, lift the endpoints of any segment of the image with a relative interior point in $T(Q_S)$. Their corresponding convex combination lies in $Q_S$ by uniqueness, so both endpoints lift into $Q_S$.

Irredundancy is thus strict preservation of all vertices. More generally strict preservation of the faces up through dimension $k$ is equivalent to
$$
 \sum_i\max(0,\#\{\alpha\text{ in position }i:h_\alpha>0\}-1)>k
        \qquad(0\ne h\in\ker A\cap\ker T).
$$
This extends the positive support to a smallest admissible $S$.

For clarity, this preservation agrees with the projected skeleton definition of MPP. If faces of dimensions below $j$ are strictly preserved, a $j$-face of the image, $j\ge1$, lifts to a face of dimension at least $j$. For $j=1$ the lift has just two vertices. For $j\ge2$, a higher-dimensional lift would have a $(j-2)$-face contained in at least three $(j-1)$-faces of the lift, as seen in its face figure. These give three distinct facets at a ridge of the $j$-face, impossible. Thus the lift has dimension $j$ and maps injectively. Strict preservation up through $k$ leaves no extra faces there. Conversely, equality of the skeleton face counts first forces strict preservation of vertices and then of all faces successively by this same argument.

### A median proof of the obstruction

Write $n_i=m_i-1$, $r=\#\{i:n_i\ge2\}$ and $s=\#\{i:n_i=1\}$. Set
$$
 K_0=\sum_{n_i\ge2}\left\lfloor\frac{n_i-2}{2}\right\rfloor+
                      \max\left(0,\left\lfloor\frac{s-1}{2}\right\rfloor\right).
$$

**Theorem 4 (part of MPP Corollary 4.13, alternative proof).** If $r\ge1$ and $0\le k\le K_0$, preserving the $k$-skeleton requires $p\ge2k+r+1$.

Choose nonnegative integers $b_i\le\lfloor(n_i-2)/2\rfloor$ on the $r$ nonsingleton, nonbinary positions and $\ell\le\max(0,\lfloor(s-1)/2\rfloor)$ with $\sum b_i+\ell=k$. Retain $2b_i+3$ labels there. Keep $u=2\ell+1$ binary positions if $\ell>0$, and $u=0$ otherwise. In all remaining positions keep one label. Any kernel vector for the restricted columns extends by zeros.

Assume $p\le2k+r$. Append to the restricted matrix $\binom A T$ a strictly positive weighted average of its columns, with weights $\xi$. It has $p+t$ rows and $\sum_i(2b_i+3)+2u+(t-r-u)+1$ columns. Its kernel has dimension at least $r+1+u-2\ell$. On the unit sphere in this kernel take the medians in the $r$ separate nonbinary groups. If $u>0$, also take the median of all $2u$ binary coordinates together, averaging the two middle values. These are continuous odd functions numbering at most the sphere dimension. By [Borsuk–Ulam](https://strickland1.org/courses/MAS61015/notes_html/S24.html) take a common zero. Reverse signs if needed so the appended coefficient $v_*\le0$.

Then $h=v_{\rm old}+v_*\xi$ is in the original kernel and its positive support can only shrink. It is nonzero, since cancellation for $v_*<0$ would require all old coordinates to be strictly positive, contrary to a vanishing median, and for $v_*=0$ use the unit norm. Each nonbinary group has at most $b_i+1$ positive entries. At most $u$ binary entries are positive, giving at most $\lfloor u/2\rfloor\le\ell$ doubly positive pairs. Thus the sum in the kernel criterion is at most $k$, a contradiction.

**Proof of Theorem 1.** On a line at most two vertices are possible, and up to two distinct crossings can be realized directly. For $p\ge2$ and $r\ge1$ necessity follows at $k=0$. For $1\le r\le p-1$ use the projection to at most $r+1$ dimensions in [Note 281](281_preserving_skeleta_when_adding_segment_factors.md#english) and Lemma 2. With binary positions only apart from singletons, enlarge one binary position to three choices and restrict back. With only singletons take one transverse tuple. Embed the image in a larger space as needed. $\square$

In each round of Note 278 with $p$ varying positions, three samples each now suffice. The full table event has probability at least $\eta^{3^p}$, and at least one deletion survives. The next density is therefore at least $\eta^{3^p}/(p\,3^p)$, allowing repeated labels. The independent counting proof of Note 278 gives the stronger vanishing fraction of failures on large tables without invoking topology.
