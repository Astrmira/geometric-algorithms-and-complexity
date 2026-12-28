# 1893　长行插值只用常数个起点，输入个数可任意固定

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [双输入抽样](1757_size_biased_sampling_for_pair_interpolation_in_an_unbalanced_linear_hypergraph.md#main) · [消元](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) · [局部关系](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md#main) · [有限核验](../experiments/handbook_20261223/long_rows_covers_and_local_real_readouts.py) · [English proof](#english)

<a id="main"></a>

## 1　允许有少数输入不能用

固定整数 $k\ge2$，固定 $0<\beta\le1$ 且 $\beta(k-2)<1$。写
$$
                 a=m^\beta,\quad P=m^2a,\quad J=ma^2,\quad I=m^2a^2.
$$
简单二部图有 $Pm^{o(1)}$ 个点、$Jm^{o(1)}$ 行，点度为 $am^{o(1)}$，行长为 $m^{1+o(1)}$，均逐顶点成立。任取 $u$ 个点、$v$ 行，关联数至多
$$
                       m^{o(1)}((uv)^{2/3}+u+v).                    \tag{1}
$$
已知同行两点可知该行，已知同点两行可知该点。另有一条插值规则。在每行上给出若干可用的有序相异 $k$ 元组，已知其中的 $k$ 点即可知这一行的全部点。每行不可用的有序相异 $k$ 元组至多 $m^{k-c}$ 个，$c>0$ 固定。

**定理。** 对任意固定 $\eta>0$，从常数个适当选取的点出发，经常数轮并行运算可知至少 $Pm^{-\eta}$ 个点。这两个常数只依赖 $k,\beta,\eta$。证明只用 (1)，不要求有实际几何画法。

[1757](1757_size_biased_sampling_for_pair_interpolation_in_an_unbalanced_linear_hypergraph.md#main) 估计双输入规则下每个点的读取概率。这里控制一次读取的总量。仅有前两条规则时，知道一条行并不能读出它的全部邻点。

<a id="cover"></a>

## 2　在相邻两级的覆盖之间留下点集

以单点和空集为 $\mathcal S_0$。取至多 $k$ 个 $\mathcal S_i$ 集的并，做一次下列扩充。

* 对并中已有可用元组的每行，加入这行的所有点。
* 标出与原并至少有两点相邻的每一行，加入至少邻接两条标出行的所有点。

所得点集及其所有子集组成 $\mathcal S_{i+1}$。这一级只需 $k^{i+1}$ 个起点、$2(i+1)$ 轮。固定
$$
  0<\epsilon<\min(\eta/3,\beta/4,(1-\beta(k-2))/(2k)),\qquad L>5/\epsilon
$$
且 $L$ 为整数。记实际点数为 $n$，$q_i$ 为用 $\mathcal S_i$ 覆盖至少 $(3/4-i/(2L))n$ 个点所需的最少集数，$0\le i\le L$。因 $q_0\le n\le m^{3+o(1)},q_L\ge1$，有相邻两级满足
$$
                         r=q_i\le m^\epsilon q,\qquad q=q_{i+1}.
$$
若 $q\le m^{2\epsilon}$，有一个集含至少 $n/(4q)$ 个点，已得结论。

设 $q>m^{2\epsilon}$。只要某个 $\mathcal S_{i+1}$ 集仍含超过 $2n/q$ 个未删点，就删去它们。所用集少于 $q$ 个，故共删去少于 $(3/4-(i+1)/(2L))n$ 点。将原来 $r$ 个集的最优覆盖中剩余的点记为 $Y$，则 $|Y|\ge n/(2L)$。把每个这样的点归入覆盖它的一个集，得 $r$ 个不交组 $B_j\in\mathcal S_i$。于是
$$
 \text{任意至多 }k\text{ 组的并扩充一次，在 }Y\text{ 中至多得到 }2n/q\text{ 点。}  \tag{2}
$$
按点度求和，再按行长取平均，有 $Jm^{o(1)}$ 行各含 $m^{1+o(1)}$ 个 $Y$ 点，以下称长行。每条长行上的 $Y$ 点中有可用元组。单点也属于 $\mathcal S_i$，故 (2) 给
$$
                               q\le ma\,m^{o(1)}.                    \tag{3}
$$

<a id="repeat"></a>

## 3　若同组反复出现，先用两行读出交点

称长行上的 $Y$ 点重复，若它所在的组在该行至少有两点。假如重复出现总次数为 $I m^{o(1)}$，按组在行中的大小二进分档，再按每行该档组数分档，可得 $Jm^{o(1)}$ 条长行，每行正好指定 $g$ 个组，每个这样的组在行中有至少两点。所指定的组行对合计仍覆盖 $I m^{o(1)}$ 次出现。在第二次分档后只需把该档每行保留的组数降到档下端。

记指定组 $j$ 的行集为 $L_j$。有 $\sum_j|L_j|\le Jg m^{o(1)}$。由 (1)、(2) 与凹性，
$$
 I m^{-o(1)}\le\sum_j e(B_j,L_j)\le
 m^{o(1)}\left(Iq^{-2/3}r^{1/3}g^{2/3}+Pr/q+Jg\right),             \tag{4}
$$
其中 $e$ 计关联，$P^{2/3}J^{2/3}=I$。第二项可略。若第三项达到左端量级，则 $g\ge m^{1-o(1)}$，由 (3) 有 $g^2\ge q m^{-o(1)}$。否则由第一项得到
$$
                            g^2\ge q m^{-\epsilon-o(1)}.            \tag{5}
$$
故 (5) 总成立。

每个 $L_j$ 内的行都能由 $B_j$ 标出。令 $U_j$ 为邻接其中至少两行的 $Y$ 点集，按 (2) 仍有 $|U_j|\le2n/q$。于是 $\sum_j e(U_j,L_j)$ 也由 (4) 的右端控制。现在与 $Ig$ 比较，右端三项的比值至多为
$$
 m^{o(1)}\left((m^\epsilon/(qg))^{1/3}+m^\epsilon/(ag)+1/m\right),
$$
有固定幂的节省。但 $L_j$ 中每行都是长行，故 $\sum_j e(Y,L_j)\ge Ig m^{-o(1)}$。因此至少有 $Ig m^{-o(1)}$ 对 $(p,j)$，$p\in Y$ 恰好邻接 $L_j$ 中一行。

由二次均值，同一 $p$ 配两个这样的组有至少 $Pa^2g^2m^{-o(1)}$ 种。两组所给的行相同者至多 $Ig^2m^{o(1)}$，可略。余下的每个点均可由这两组扩充一次得出，故
$$
                       Pa^2g^2m^{-o(1)}\le 2r^2 n/q .
$$
结合 (5) 推出 $a^2\le m^{3\epsilon+o(1)}$，矛盾。

<a id="distinct"></a>

## 4　用不同的组插值

故有 $Jm^{o(1)}$ 条长行各有 $m^{1+o(1)}$ 个非重复点。否则可取子列使第 3 节的重复总量达到所排除的规模。在每条这样的行上有至少 $m^{k-o(1)}$ 个不同的可用有序组元组，因为每个非重复点的组只出现一次。

对于一个固定组元组，它所生成的这些行在 $Y$ 上的全部点都在同一份 (2) 的输出中。由 (1)，$u$ 个点上含至少 $m^{1-o(1)}$ 点的行至多有 $m^{o(1)}(u^2/m^3+u/m)$ 条，直接解关于行数的不等式即可。于是
$$
 Jm^{k-o(1)}
 \le r^k m^{o(1)}(J/q^2+P/(qm)),\qquad
 m^k\le m^{k\epsilon+o(1)}(q^{k-2}+q^{k-1}/a).
$$
用 (3) 得 $m\le m^{k\epsilon+o(1)}a^{k-2}$，与 $\epsilon$ 的选择矛盾。$\square$

特别地，双输入时允许平衡图。三输入时只需 $\beta<1$。$k$ 更大时可先按行切分以减小点度的幂。常数依赖 $\eta$，结论没有断言固定轮内能覆盖固定正比例。

---

<a id="english"></a>

# 1893. Constantly many seeds for interpolation of any fixed arity on long rows

[Two-input sampling](1757_size_biased_sampling_for_pair_interpolation_in_an_unbalanced_linear_hypergraph.md#english) · [Elimination](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english) · [Application](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md#english) · [中文](#main)

## 1. Exceptions in the input lists

Fix an integer $k\ge2$ and $0<\beta\le1$ with $\beta(k-2)<1$. Write
$$
                 a=m^\beta,\quad P=m^2a,\quad J=ma^2,\quad I=m^2a^2.
$$
A simple bipartite graph has $Pm^{o(1)}$ points and $Jm^{o(1)}$ rows. The degrees are $am^{o(1)}$ at each point and $m^{1+o(1)}$ at each row, uniformly. Any $u$ points and $v$ rows span at most
$$
                       m^{o(1)}((uv)^{2/3}+u+v)                     \tag{1}
$$
flags. Two known points on a row reveal the row label. Two known rows through a point reveal the point. In addition each row has a list of usable ordered $k$-tuples of distinct incident points. Knowing the points of any listed tuple reveals all points of that row. At most $m^{k-c}$ tuples per row are missing, for fixed $c>0$.

**Theorem.** For every fixed $\eta>0$, constantly many suitably chosen point seeds reveal at least $Pm^{-\eta}$ points in constantly many parallel rounds. The constants depend only on $k,\beta,\eta$. No drawing is required.

[Note 1757](1757_size_biased_sampling_for_pair_interpolation_in_an_unbalanced_linear_hypergraph.md#english) gives individual recovery probabilities for two inputs. Here the estimate concerns total recovery in one run. Without the interpolation rule, knowing the row label alone does not reveal its points.

## 2. A residual set between consecutive covers

Let $\mathcal S_0$ consist of singletons and the empty set. Unite at most $k$ members of $\mathcal S_i$ and perform the following expansion.

* Include all points of every row having a usable tuple in the union.
* Mark every row meeting the original union at least twice. Include every point on at least two marked rows.

The resulting sets and all their subsets form $\mathcal S_{i+1}$. Each costs at most $k^{i+1}$ seeds and $2(i+1)$ rounds. Fix
$$
  0<\epsilon<\min(\eta/3,\beta/4,(1-\beta(k-2))/(2k)),\qquad L>5/\epsilon
$$
with $L$ integral. Let $n$ be the point count. For $0\le i\le L$ let $q_i$ be the minimum number of $\mathcal S_i$ sets covering at least $(3/4-i/(2L))n$ points. Since $q_0\le n\le m^{3+o(1)}$ and $q_L\ge1$, some consecutive levels satisfy
$$
                         r=q_i\le m^\epsilon q,\qquad q=q_{i+1}.
$$
If $q\le m^{2\epsilon}$, a single set of size at least $n/(4q)$ suffices.

Assume $q>m^{2\epsilon}$. Repeatedly remove the remaining points of any $\mathcal S_{i+1}$ set containing more than $2n/q$ of them. Fewer than $q$ sets are used, hence fewer than $(3/4-(i+1)/(2L))n$ points are removed. The union of an optimal $r$-set cover at level $i$ therefore retains a set $Y$ of at least $n/(2L)$ points. Assign each to one covering set to obtain disjoint groups $B_j\in\mathcal S_i$. We have
$$
 \text{Expanding the union of any at most }k\text{ groups gives at most }2n/q
                 \text{ points in }Y.                              \tag{2}
$$
Summing point degrees and averaging over rows gives $Jm^{o(1)}$ rows each containing $m^{1+o(1)}$ points of $Y$. Call these long rows. Each contains a usable tuple in $Y$. As singletons belong to $\mathcal S_i$, (2) gives
$$
                               q\le ma\,m^{o(1)}.                    \tag{3}
$$

## 3. Repetitions allow intersections of rows

A point of $Y$ on a long row is repeated there if its group meets that row at least twice. Suppose the total number of repeated occurrences is $I m^{o(1)}$. Sort group-row pairs dyadically by intersection size and then rows by the number of groups in the selected bin. We obtain $Jm^{o(1)}$ long rows with exactly $g$ designated groups each, every such group meeting the row at least twice. These pairs still account for $I m^{o(1)}$ occurrences. In the second bin one can keep just the lower endpoint number of groups per row.

Let $L_j$ consist of the rows designating group $j$, so $\sum_j|L_j|\le Jg m^{o(1)}$. By (1), (2) and concavity,
$$
 I m^{-o(1)}\le\sum_j e(B_j,L_j)\le
 m^{o(1)}\left(Iq^{-2/3}r^{1/3}g^{2/3}+Pr/q+Jg\right),             \tag{4}
$$
where $e$ counts flags and $P^{2/3}J^{2/3}=I$. The second term is negligible. If the third term accounts for the lower bound, $g\ge m^{1-o(1)}$, so $g^2\ge q m^{-o(1)}$ by (3). Otherwise the first term gives
$$
                            g^2\ge q m^{-\epsilon-o(1)}.            \tag{5}
$$
Thus (5) always holds.

Each row of $L_j$ is marked by $B_j$. The set $U_j$ of points in $Y$ on at least two such rows has size at most $2n/q$ by (2). Thus the right side of (4) also bounds $\sum_j e(U_j,L_j)$. Compared with $Ig$ the ratio is at most
$$
 m^{o(1)}\left((m^\epsilon/(qg))^{1/3}+m^\epsilon/(ag)+1/m\right),
$$
a power saving. But $\sum_j e(Y,L_j)\ge Ig m^{-o(1)}$ since the rows are long. This yields at least $Ig m^{-o(1)}$ pairs $(p,j)$ where $p\in Y$ lies on exactly one row in $L_j$.

By Cauchy there are at least $Pa^2g^2m^{-o(1)}$ ways to pair two such groups at the same point. Equal witnessing rows cost at most $Ig^2m^{o(1)}$, a negligible contribution. Each remaining point comes from one expansion of the two groups, whence
$$
                       Pa^2g^2m^{-o(1)}\le 2r^2 n/q .
$$
By (5), $a^2\le m^{3\epsilon+o(1)}$, a contradiction.

## 4. Interpolation with distinct groups

Consequently $Jm^{o(1)}$ long rows each have $m^{1+o(1)}$ nonrepeated points. Otherwise on a subsequence repetitions would attain the scale excluded above. Each such row has at least $m^{k-o(1)}$ distinct usable ordered group tuples, since each nonrepeated point is the sole representative of its group there.

For a fixed group tuple all the $Y$ points of the rows it generates belong to a single output in (2). Solving (1) for the number of rows containing at least $m^{1-o(1)}$ of $u$ points gives at most $m^{o(1)}(u^2/m^3+u/m)$ such rows. Hence
$$
 Jm^{k-o(1)}
 \le r^k m^{o(1)}(J/q^2+P/(qm)),\qquad
 m^k\le m^{k\epsilon+o(1)}(q^{k-2}+q^{k-1}/a).
$$
By (3), $m\le m^{k\epsilon+o(1)}a^{k-2}$, contradicting the choice of $\epsilon$. $\square$

Two inputs allow balanced graphs. Three inputs require only $\beta<1$. For larger $k$ one can first partition whole rows to decrease the point-degree exponent. The constants depend on $\eta$. A constant fraction in fixed time is not asserted.
