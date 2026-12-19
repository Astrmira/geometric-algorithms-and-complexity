# 788　放回以后再分配起点的质量

2026-12-19 · [English proof](#english) · [人为边界](787_sharp_three_dimensional_cuttings_on_all_paths_with_a_common_fold.md#left) · [固定格](722_pricing_retained_folds_in_one_fixed_planar_gap_by_the_ratio_of_counts.md#gap) · [同类次序](733_decreasing_prices_at_pairs_of_small_rank_in_observed_classes.md#main) · [逐次删除](763_a_geometric_reserve_for_the_first_observed_stop.md#proof)

<a id="main"></a>

## 1　不必预先知道每个起点的分母

设 $P$ 是一只凸多边形，沿上链取若干严格转向的真顶点 $V$，按横标排序。标记其中 $m$ 个顶点。只考虑 $m>0$。在 $P$ 内加入任意多条互相可以穿过的直弦，均不通过 $V$。一个顶点 $v\in V$ 属于唯一一只细格 $C(v)$ 的闭包。也可把细格看成各弦所给严格侧号的共同取值类。

以下分配只看**加入直弦以后的**细格和原有标记。给每个带标记的顶点质量一。将其余顶点按标记分成最多 $m+1$ 个连续段，含两头。设 $I(v)$ 为未标记顶点所在的段。规定
$$
 \mu(v)=
  \frac{{\bf1}_{\{C(v)\ \text{含至少一处标记}\}}}
       {|\{w\in I(v):C(w)=C(v)\}|}
      \qquad (v\text{ 无标记}).                                    \tag{1}
$$

**引理 1。** 在每一种分割中，
$$
                            \sum_{v\in V}\mu(v)\le 5m+2 .          \tag{2}
$$

**证明。** 每只含标记的格任选其中一个标记。对该格遇到的每个非空段，连到格内该段的一个代表。不同格的线段不交，同格的只共用所选标记。确实各弦的严格侧号在连线上不变，且三个真顶点不共线。把每个未标记的段沿外周缩成一点。可沿边界外侧用不交短路连接同一段各代表再收缩。所得图外平面且简单。因为只用一格的一个标记，同一对标记与段间只有一边。顶点数至多 $2m+1$，边数至多 $4m+2$。每个这样的格段对的未标记总质量恰为一。加上标记点得 (2)。$\square$

<a id="retained"></a>

## 2　只保持一处标记

设原来已经放入一些弦。这时 $a<t<b$ 是同一细格的三个顶点，其中 $a,b$ 有标记。令 $h$ 是这一细格在开段 $(a,b)$ 中所含 $V$ 点数的任一上界。放回一些额外直弦。只要这以后 $t$ 同任意一个标记还在同一细格，就有
$$
                         \mu_{\rm 后}(t)\ge 1/h .                 \tag{3}
$$

确实 $h\ge1$。若 $t$ 自身带标记，立即成立。否则 $I(t)\subset(a,b)$，放回只会缩小原来包含 $t$ 的细格，所以 (1) 中分母至多为 $h$。保住的标记可以在 $(a,b)$ 外。

特别地，将每条直弦的支撑线写成仿射图。在 $t$ 处严格高于上链的所有待放回弦能分成至多两批，在任一批的**任一子集**放回后都有 (3)。因为每条这样的直线在 $a,b$ 中至少一处也严格高于上链。否则在 $t$ 处不高于两端连弦，从而不高于上链。按可以留在同侧的一头分批即可。若某条支撑在 $t$ 处低于上链而在 $a,b$ 都高于上链，它能把 $t$ 与这两头同时分开。这正是方向限制。

<a id="weighted"></a>

## 3　计数引理

以下把 763 中的读取对象记为 $v$，允许额外的有限资料，把这些资料也并入下标。状态有独立坐标、概率和权重如 763 式 (1)，给定先验资料后也可用。随机余量独立于状态。每个下标和状态、余量决定一份非真标签集 $Y_v$、权和 $W_v$ 和非负系数 $a_v$。允许 $a_v=0$。假定对 $q\ge1$ 成立以下要求。

1. 对每张原表、每份余量和每个 $v$，可在余量空间中单射地改动余量，概率损失至多 $L^q$。恒等改动也可。若只对 $a_v>0$ 的余量做，单射也只要求在该范围内。
2. 对每个非空 $J\subset Y_v$，$|J|\le q$，在原状态加 $J$ 后，用 $v$ 和改动后的余量可报告至多 $d$ 个标号，其中至少一个在 $J$。报告规则不读原表。
3. 每个结果可给出质量 $\mu_v$。在放回恰好 $q$ 张后有 $a_v\le\mu_v$，质量在改过余量的结果上计算。零阶用 $a_v\le\mu_v$ 在原表上成立。

则有
$$
 \boxed{\displaystyle
     \mathbb E\sum_v a_v\exp\!\left(\frac{W_v}{2+2dDL}\right)
                         \le 2\,\mathbb E\sum_v\mu_v .}           \tag{4}
$$

**证明。** 对一个 $v$ 先在 $a_v>0$ 的结果中取 $Y_v$ 内一个 $q$ 元子集。改余量再放回这些标号。对结果用第 2 项逐张逆删，记下选项和原状态。只用同一份改过的余量。到达旧状态后，第 1 项的单射足以复原余量。不必沿删除路径控制中间质量。各步概率比乘权求和至多 $dD$，余量另付 $L^q$。按第 3 项，所有这些原像中实际使用的系数都不超过**同一份结果质量**。故 $q$ 阶初等对称和乘 $a_v$ 后的期望至多 $(dDL)^q\mathbb E\mu_v$。零阶同样成立。乘以 $(1+2dDL)^{-q}$ 后对 $q$ 求和，用 763 第 2 节的对数下界，再对 $v$ 求和，即得 (4)。$\square$

对 (1) 所用的分配，$a_t$ 可以是由旧格及作证端点决定的 $1/h$。在 765、769、783 的余量单射中，$Y_t$ 由指定最大值决定。若再从最大值名单取一部分，仍可使用同一报告。仅须保证所用改动在原状态可逆，质量则按放回后的细格计。

<a id="english"></a>

## English proof

### Allocation on a subdivided polygon

Take a finite ordered set $V$ of strictly turning vertices on the upper chain of a convex polygon $P$. Mark $m>0$ of them. Subdivide by any chords avoiding $V$. Write $C(v)$ for the unique closed cell containing $v$, equivalently its side pattern. Give each marked vertex mass one. For an unmarked vertex $v$, let $I(v)$ be its unmarked block between marks, allowing the two end blocks. Give it zero if $C(v)$ contains no mark, and otherwise mass
$$
       \mu(v)=1/|\{w\in I(v): C(w)=C(v)\}|.
$$

**Lemma 1.** The total mass is at most $5m+2$ for every subdivision.

Choose one mark in each cell with a mark. Join it to a representative of each unmarked block meeting the cell. The segments are disjoint between cells by strict side signs. Within a cell they share just their common endpoint since all vertices are extreme. Contract each unmarked block along the outer boundary. One may connect representatives just outside the boundary before contracting. The resulting outerplanar graph is simple since only one mark was used per cell and only one edge to each represented block. There are at most $2m+1$ vertices and at most $4m+2$ edges. Each edge accounts for unit unmarked mass. Add the marks. $\square$

### One surviving mark suffices

In one cell of the initial subdivision take $a<t<b$ in $V$ with $a,b$ marked. Let $h$ bound the number of vertices of this cell strictly between $a,b$. Add more chords. If the new cell of $t$ shares any mark, its final mass is at least $1/h$. This holds at once for marked $t$. Otherwise $I(t)\subset(a,b)$ and the cell shrank. The surviving mark may be outside $(a,b)$.

In particular, take any set of additional nonvertical chords whose lines lie strictly above $t$. Each line is strictly above at least one of $a,b$, since otherwise it would lie at or below the interpolating chord at the abscissa of $t$. Split by one such end. Within either part inserting any subset preserves that mark with $t$. A line below $t$ and above both endpoints can separate it from both.

### Counting with a mass on the output

Use the independent states and weights of (1) of 763, possibly conditional on prior information. The reserves are independent of the states. Each fixed index $v$, possibly carrying extra finite data, has a set $Y_v$ of nonreal labels, weight sum $W_v$ and coefficient $a_v\ge0$ determined by states and reserves. For every $q\ge1$ suppose the following.

1. For fixed index and original states there is an injective change of reserves on the support of $a_v$ with probability loss at most $L^q$. It may be the identity.
2. For any nonempty $J\subset Y_v$ of size at most $q$, given $v$, the changed reserves and the state after inserting $J$, a fixed report lists at most $d$ labels and contains some member of $J$.
3. Each outcome has masses $\mu_v$. After the reserve change and insertion of exactly $q$ labels the resulting mass dominates the original $a_v$. For $q=0$ require $a_v\le\mu_v$ on the original outcome.

Then
$$
   \mathbb E\sum_v a_v\exp\!\left(\frac{W_v}{2+2dDL}\right)
       \le 2\mathbb E\sum_v\mu_v .
$$
Indeed fix $v$ and a subset of $Y_v$ of size $q$ on the support of $a_v$. Change the reserves and insert the subset. Reverse the insertion one label at a time, recording the report index and original label state. Keep the changed reserves throughout. Once the original states are known the injection determines the original reserves. The one-step weighted probability ratios sum to at most $dD$ and the reserves cost at most $L^q$. All preimages use coefficients bounded by the same output mass, without a bound at intermediate states. The expected elementary symmetric sum of order $q$ multiplied by $a_v$ is thus at most $(dDL)^q\mathbb E\mu_v$, also for $q=0$. Multiply by $(1+2dDL)^{-q}$ and sum, using the logarithmic bound in Section 2 of 763. Sum over indices. $\square$

The coefficient $1/h$ may depend on the initial cell and endpoint witnesses. For the reserve injections in 765, 769 and 783 one may also use a subset of the maximizing list, keeping the original report. The injection must still be reversible given the original state. The mass is computed in the final subdivision.
