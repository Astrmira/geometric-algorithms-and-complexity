# 1933　给点分组再作连线求交，少于点数的三分之二次方组就能从常数组扩张

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [覆盖选择](1893_constant_seeds_for_interpolation_of_arbitrary_fixed_arity_on_long_rows.md#cover) · [平衡图的反例](1934_a_sharp_group_threshold_on_an_integer_incidence_graph.md#main) · [实参数组合](1935_quadratically_many_common_groups_and_a_cube_root_per_center.md#main) · [有限核验](../experiments/handbook_20261223/grouped_closures_and_coordinate_assignments.py) · [English proof](#english)

<a id="main"></a>

## 1　不需要行内插值

固定 $0<\beta\le1$，令 $a=m^\beta$，写
$$
                P=m^2a,\qquad J=ma^2,\qquad I=m^2a^2.
$$
只使用 $Pa=Jm=I$ 和 $(PJ)^{2/3}=I$。给定简单二部图，有 $Pm^{o(1)}$ 个点、$Jm^{o(1)}$ 行，点度 $am^{o(1)}$，行长 $m^{1+o(1)}$，逐顶点一致。任意 $u$ 点和 $v$ 行的关联数至多
$$
                        m^{o(1)}((uv)^{2/3}+u+v).                    \tag{1}
$$
一次更新同时加入有至少两个已知邻居的顶点。知道一行仍要通过另一条已知行才能得到一个新交点。

**定理。** 用至多 $P^{2/3}m^{-\delta}$ 个集合覆盖所有点，$\delta>0$ 固定。给任意固定 $\eta>0$，可取其中有界个集合，已知其全部点后，在有界轮内得到至少 $Pm^{-\eta}$ 个点。两个界只依赖 $\beta,\delta,\eta$。覆盖允许重叠，集合不必有几何意义。

核心在于，若某行上多数点都来自不同组，则一条行可以用约 $m^2$ 种组对给出。再把这些组对送回点。两次取组对之间要先控制同一点上重复到达的组对数。

<a id="cover"></a>

## 2　选择增长缓慢的一步

令 $\mathcal S_0$ 为全部覆盖集及其子集。从至多四个 $\mathcal S_i$ 集的并出发，先加入有两个已知点的行，再加入有两条已知邻行的点。所得点集及其子集组成 $\mathcal S_{i+1}$，允许不扩张。第 $i$ 级用至多 $4^i$ 个原集合及 $2i$ 轮。

取 $0<\epsilon<\min(\delta,\eta,\beta)/20$，固定整数 $L>5/\epsilon$。记实际点数 $n$，$q_i$ 为覆盖至少 $(3/4-i/(2L))n$ 个点所需的最少 $\mathcal S_i$ 集数。由 $1\le q_L\le q_0\le m^{2+o(1)}$，可取相邻两级
$$
                    r=q_i\le q m^\epsilon,\qquad q=q_{i+1}.
$$
若 $q\le m^{2\epsilon}$，一集即可达到目标。否则如 [1893 第 2 节](1893_constant_seeds_for_interpolation_of_arbitrary_fixed_arity_on_long_rows.md#cover)，依次用 $\mathcal S_{i+1}$ 集删去超过 $2n/q$ 个未删点，直至不能。所用集少于 $q$ 个。故 $r$ 个最优 $\mathcal S_i$ 集覆盖的点还剩至少 $n/(2L)$ 个，组成 $Y$。将它们各分给一个包含它的集，得不交组 $B_1,\ldots,B_r$，允许空组。每组至多 $2n/q$ 点，且
$$
 \text{任取至多四个组，更新两轮后在 }Y\text{ 内至多有 }2n/q\text{ 个已知点。}       \tag{2}
$$
取与 $Y$ 相交于 $m^{1+o(1)}$ 点的长行，可使长行数为 $Jm^{o(1)}$，关联数为 $I m^{o(1)}$，由最小点度与最大行长即得。

<a id="pairs"></a>

## 3　从一组或两组出发，用同一个计数

在长行上看来自各组的 $Y$ 点。若落在本行至少出现两次的组中的关联总数为 $I m^{o(1)}$，将交数按二进分档，再按每行这种组的数目分档。可留 $Jm^{o(1)}$ 条行，每行指定同样多的组，记个数为 $g$。每个指定组在本行至少出现两次，指定关联总数仍为 $I m^{o(1)}$。此时一个组号就是一份给出整行身份的凭据，记 $b=1$。

否则，可留 $Jm^{o(1)}$ 条长行，每行有 $m^{1+o(1)}$ 个只出现一次的组。将其中任意两个不同组号组成一份凭据，记 $b=2$。可取每行凭据数相同，$g=m^{2+o(1)}$。上述二分可沿反例子列使用。两个情形的每份凭据都能从它指定的 $b$ 个组给出这条行。

对凭据 $c$，令 $L_c$ 为指定它的行集，至多有 $r^b$ 种凭据，$\sum |L_c|\le Jg m^{o(1)}$。任给 $|U_c|\le2n/q$ 个点，由 (1) 及凹性有
$$
 \sum_c e(U_c,L_c)\le m^{o(1)}
       \left(I q^{-2/3} r^{b/3} g^{2/3}+P r^b/q+Jg\right).           \tag{3}
$$
在 $b=1$ 情形，先让 $U_c$ 取本组点，左侧达 $I m^{o(1)}$。第二项可略。若第三项达此量级，则 $g\ge m^{1-o(1)}$，结合 $q\le P^{2/3}\le m^2$ 即可。若第一项主导也得
$$
                         g^2\ge q m^{-\epsilon-o(1)}
                                  \qquad(b=1).                      \tag{4}
$$

现在对两种情形，把 $U_c$ 取为在 $Y$ 中至少有两条邻行属于 $L_c$ 的点，由 (2) 满足大小限制。将 (3) 除以 $Ig$，三项依次为
$$
 m^{o(1)}\left(\left(\frac{r^b}{q^2 g}\right)^{1/3}
                       +\frac{r^b}{qag}+\frac1m\right).              \tag{5}
$$
当 $b=1$，前两项由 $q>m^{2\epsilon},r\le qm^\epsilon$ 及 $a=m^\beta$ 有固定幂节省。当 $b=2$，前两项至多为 $m^{(2\epsilon-2)/3+o(1)}$ 和 $m^{2\epsilon-\beta+o(1)}$，用到了 $q\le m^2$。

每条指定行都有 $m^{1+o(1)}$ 个 $Y$ 点。故有至少 $Ig m^{-o(1)}$ 个不同的 $(p,c)$，使 $p\in Y$ 恰有一条邻行属于 $L_c$。对每个点取两份这样的凭据，由二次均值有至少 $Pa^2g^2m^{-o(1)}$ 种。两份只给出同一行的至多 $I g^2m^{o(1)}$ 种，可以忽略。余下每个点由这两份凭据的至多四个组更新两轮得到。由 (2)，
$$
                 Pa^2g^2 m^{-o(1)}\le 2n r^{2b}/q .                 \tag{6}
$$
$b=1$ 时用 (4) 得 $a^2\le m^{3\epsilon+o(1)}$，矛盾。$b=2$ 时得
$$
                P^2=a^2m^4\le q^3 m^{4\epsilon+o(1)}
                           \le P^2 m^{-3\delta+4\epsilon+o(1)},
$$
也矛盾。$\square$

---

<a id="english"></a>

## Covering the points by fewer than the two-thirds power of their number forces growth from boundedly many groups

Fix $0<\beta\le1$, let $a=m^\beta$, and put $P=m^2a,\ J=ma^2,\ I=m^2a^2$. Then $Pa=Jm=(PJ)^{2/3}=I$. A simple bipartite graph has $Pm^{o(1)}$ points and $Jm^{o(1)}$ rows, point degrees $am^{o(1)}$ and row lengths $m^{1+o(1)}$, uniformly. Assume (1) for every $u$ points and $v$ rows. A round adds all vertices with at least two known neighbors. One known row alone does not give its points.

**Theorem.** Cover the points by at most $P^{2/3}m^{-\delta}$ sets for fixed $\delta>0$. For every fixed $\eta>0$, take boundedly many sets and start with all their points. This can yield at least $Pm^{-\eta}$ points in boundedly many rounds. Both bounds depend only on $\beta,\delta,\eta$. The covering sets may overlap and have no geometric requirements.

When most points on a row belong to distinct groups there are about $m^2$ group pairs giving that row. To use these pairs in a second step we first bound the repeated arrivals of one group pair at a point.

### A step with slow growth

Let $\mathcal S_0$ consist of covering sets and their subsets. Start from the union of at most four $\mathcal S_i$ sets, add rows with two known points and points with two known rows. The resulting point sets and their subsets form $\mathcal S_{i+1}$, including the old sets. Level $i$ uses at most $4^i$ original sets and $2i$ rounds.

Take $0<\epsilon<\min(\delta,\eta,\beta)/20$ and an integer $L>5/\epsilon$. Write $n$ for the actual point count and $q_i$ for the minimum number of $\mathcal S_i$ sets covering at least $(3/4-i/(2L))n$ points. Since $1\le q_L\le q_0\le m^{2+o(1)}$, we have consecutive levels $r=q_i\le q m^\epsilon,\ q=q_{i+1}$. If $q\le m^{2\epsilon}$ one set suffices. Otherwise, as in [1893](1893_constant_seeds_for_interpolation_of_arbitrary_fixed_arity_on_long_rows.md#english), remove more than $2n/q$ remaining points with a single $\mathcal S_{i+1}$ set as long as possible. Fewer than $q$ sets are used. Hence at least $n/(2L)$ points of an optimal $r$-set cover at level $i$ remain. Call them $Y$ and assign each to one covering set to get disjoint groups $B_1,\ldots,B_r$, possibly empty. Each group contains at most $2n/q$ points. By the stopping rule, any four or fewer groups generate at most $2n/q$ points in $Y$ in two rounds, as in (2). There are $Jm^{o(1)}$ long rows with $m^{1+o(1)}$ points of $Y$ each and $I m^{o(1)}$ such incidences by the degree bounds.

### Counting from one or two groups

If $I m^{o(1)}$ incidences occur in groups represented at least twice on their long row, bin by intersection size and then by number of such groups per row. Retain $Jm^{o(1)}$ rows each designating the same number $g$ of repeated groups, still accounting for $I m^{o(1)}$ incidences. One group index is a witness for a row, and we set $b=1$.

Otherwise retain $Jm^{o(1)}$ long rows each with $m^{1+o(1)}$ singleton groups on it. Take distinct pairs of these groups as witnesses, $b=2$, equalizing their number at $g=m^{2+o(1)}$ per row. This dichotomy may be applied on subsequences. In either case the $b$ groups indicated by a witness recover its row.

For each witness $c$ let $L_c$ consist of the rows designating it. There are at most $r^b$ witnesses with $\sum |L_c|\le Jg m^{o(1)}$. For any sets of at most $2n/q$ points $U_c$, (1) and concavity give (3). When $b=1$, first take the group itself as $U_c$. The left side has size $I m^{o(1)}$ and the second term is negligible. If the third term has this order, $g\ge m^{1-o(1)}$, so (4) follows from $q\le P^{2/3}\le m^2$. The first term also gives (4) if dominant.

Now in both cases take $U_c$ to be the points of $Y$ adjacent to at least two rows of $L_c$. The size cap follows from (2). Dividing (3) by $Ig$ gives (5). For $b=1$ the first two terms save a power by $q>m^{2\epsilon}$, $r\le qm^\epsilon$ and $a=m^\beta$. For $b=2$ they are at most $m^{(2\epsilon-2)/3+o(1)}$ and $m^{2\epsilon-\beta+o(1)}$ by $q\le m^2$.

Since all the chosen rows are long, there are at least $Ig m^{-o(1)}$ distinct pairs $(p,c)$ with $p\in Y$ adjacent to exactly one row of $L_c$. Cauchy gives at least $Pa^2g^2m^{-o(1)}$ ordered pairs of witnesses at common points. At most $I g^2m^{o(1)}$ use the same row twice, a negligible fraction. Each remaining point is recovered from at most four groups in two rounds. This gives (6). For $b=1$, (4) forces $a^2\le m^{3\epsilon+o(1)}$, a contradiction. For $b=2$ it forces $P^2=a^2m^4\le q^3m^{4\epsilon+o(1)}\le P^2m^{-3\delta+4\epsilon+o(1)}$, another contradiction. $\square$
