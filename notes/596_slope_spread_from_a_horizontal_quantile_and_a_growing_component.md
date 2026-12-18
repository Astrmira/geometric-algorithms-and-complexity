# 596　一个横距分位数同时控制全表斜率和每点的行束

2026-12-18 · [English proof](#english) · [行内传播](579_spectral_multiplicity_at_a_horizontal_quantile_and_growth_at_the_same_scale.md#main) · [局部方向比较](473_constant_relative_transversality_by_local_line_parameters.md#main) · [长行的来源](378_many_long_rows_with_separated_directions_on_arbitrary_inputs.md#main)

<a id="main"></a>

## 1　同一把尺子

给 $N$ 个带坐标 $(x_u,y_u)$ 的标号，$0\le x_u\le1$。有 $J$ 行 $S_i$，每行 $m$ 项，同行横坐标互异。令 $D=Jm/N$。固定 $p>1,G>p$，对每个标号集 $A$ 和 $0<z\le1$ 要求
$$
             \#\{i:|A\cap S_i|\ge zm\}/J\le (|A|/N)^p z^{-G}.        \tag{1}
$$
给 $0<w\le1$ 和 $0<\rho<1$，每行任意至少 $\rho m$ 项的横向跨度至少为 $w$。设有 $s_i\in\mathbb R,e_i\ge0$ 满足
$$
 \left|\frac{y_u-y_v}{x_u-x_v}-s_i\right|\le e_i
      \quad(u\ne v\in S_i),\qquad
 |s_i-s_j|>4\max(e_i,e_j)
      \quad(i\ne j,\ S_i\cap S_j\ne\varnothing).                    \tag{2}
$$
写 $S=\max_i s_i-\min_i s_i$。以下 $J\to\infty,\ \rho\to0$。式 (1) 对 $z=1$ 已迫使全部标号都出现，且行与标号的关联图连通。否则对各分量的标号集用 (1) 相加，得到 $1<1$。所以 $S>0$。

**定理 1。** 有只依赖 $p,G$ 的 $C$。置
$$
              h=\frac{S}{16N}(16/w)^{-C(1+\log\log(4N))}.           \tag{3}
$$
则以下结论同时成立。

1. 任何长为 $h$ 的斜率区间含 $o(J)$ 行，余项对区间一致。更具体地，占比至多 $O_{p,G}(\rho^{p-1}+J^{-(p-1)/2})$。
2. 固定 $\eta>0$。除 $o(N)$ 个标号外，在每个标号处，任一长为 $h$ 的斜率区间含有的关联行均少于 $\eta D$ 条。例外标号上的总关联数为 $o(Jm)$。

不要求斜率有给定的位数，也不假设行内最短横距有下界。与 [473](473_constant_relative_transversality_by_local_line_parameters.md#main) 不同，这里在满足 (1) 的表上工作，允许按 (3) 放大误差，所得方向间隔以全表为单位。

<a id="component"></a>

## 2　找到一条已有许多点靠近的直线

固定斜率区间 $[s,s+h]$，暂只看区间内的行。按共享标号分连通分量。设某个至少两行的分量覆盖超过 $C_0\rho N$ 个标号，其中 $C_0$ 是 [579 引理 1](579_spectral_multiplicity_at_a_horizontal_quantile_and_growth_at_the_same_scale.md#main) 传播所需的常数。每一条分量内的行都有邻行，故 $e_i\le h/4$。置 $z_u=y_u-s x_u$。沿同一行移动，$z$ 的变化至多 $5h/4$。用这个分量中某个标号的值 $b$ 作基准，沿至多 $N-1$ 步的简单路得
$$
                     |z_u-b|\le 2Nh .                             \tag{4}
$$
把该分量的行和标号都标出。设当前标号满足 $|z_u-b|\le t$，每个已标标号在一条已标行上，且每条已标行有 $|s_j-s|,e_j\le t$。初始取 $t=2Nh$。

任何有至少 $\rho m$ 个已标标号的未标行 $i$，在其中两个相距至少 $w$ 的位置上比较，有 $|s_i-s|\le 2t/w+e_i$。又因共享标号而有一条已标行 $j$ 给出
$$
               4e_i\le |s_i-s_j|\le |s_i-s|+t.
$$
从而 $|s_i-s|\le3t/w$，$e_i\le t/w$。在本行从一个已标项走到任意项，$|z_u-b|$ 至多增 $4t/w$。于是把所有这些行和所含标号一起标出，取新门槛 $16t/w$ 即可。**行自身的斜率误差也在这里由共点分离吸收。**

## 3　覆盖全表

相邻两步标号占比为 $a,a'$。未触发的行在旧补集内有至少 $(1-\rho)m$ 项，触发的行全部在新集合中。式 (1) 给
$$
                 1\le(1-a)^p(1-\rho)^{-G}+(a')^p.                 \tag{5}
$$
因此从 $a\ge C_0\rho$ 起，$O_{p,G}(1+\log\log(4N))$ 步覆盖全部标号。具体地，在 $a$ 小时令 $C_0$ 足够大可得 $(a')^p\ge a/2$，在中间紧区间用 $a^p+(1-a)^p<1$，最后用 $1-a'\le2(1-a)^p$，同 [573 §2](573_only_constantly_many_small_singular_directions_under_row_spread.md#growth)。再走一步覆盖全部行。取 (3) 的 $C$ 包含这最后一步，则全表都有 $|s_i-s|\le S/8$，与跨度 $S$ 矛盾。

所以每个非单行分量占比 $a_\nu$ 均不超过 $C_0\rho$。单行分量的标号占比为 $m/N$。由 (2) 两行至多共用一点，故 $Jm(m-1)\le N(N-1)$，有 $m/N\le\sqrt{2/J}$。在各分量的标号集上用 (1) 求和，所选区间对应的行占比至多
$$
             \sum_\nu a_\nu^p\le
                  (C_0\rho+\sqrt{2/J})^{p-1}=:\Delta .             \tag{6}
$$

<a id="pencil"></a>

## 4　把区间转到各个标号

按长度 $h$ 划分斜率轴，用半开区间。若某标号处的某闭区间含至少 $\eta D$ 条关联行，可在其中一个格里找到至少 $\eta D/2$ 条。把每个这样的标号指派给一个合格的格。设格 $j$ 的行占比为 $b_j$，指派标号占比为 $a_j$，总指派占比为 $a$。由 (1) 对比例 $z$ 积分，格内诸行在指派集中的关联数除以 $Jm$ 至多为
$$
       \int_0^1\min(b_j,a_j^p z^{-G})\,dz
                  \le C_G b_j^{1-1/G}a_j^{p/G}.
$$
用 Hölder 及 $\max b_j\le\Delta,\ \sum b_j=1$，
$$
       \eta a/2\le C_G\sum_j b_j^{1-1/G}a_j^{p/G}
                 \le C_G\Delta^{(p-1)/G} a^{p/G}.
$$
所以 $a=o(1)$。再把 (1) 对全部指派集积分，损失关联比例至多 $C_Ga^{p/G}=o(1)$。$\square$

<a id="english"></a>

## English proof

**Theorem.** There are $N$ labels $(x_u,y_u)$ with $x_u\in[0,1]$ and $J$ rows of length $m$, with distinct abscissae within each row. Assume (1) with fixed $G>p>1$, and (2), bounding secant slopes in each row and separating the slopes of incident rows. Any $\rho$ fraction of a row spans at least $w$ horizontally, where $0<w\le1$. Suppose $J\to\infty$ and $\rho\to0$. Put $S=\max s_i-\min s_i$, $D=Jm/N$. The incidence graph is connected, since otherwise summing (1) with $z=1$ over its components gives a contradiction. In particular $S>0$.

For a constant $C=C(p,G)$ define $h$ by (3). Every slope interval of length $h$ contains at most $O_{p,G}(\rho^{p-1}+J^{-(p-1)/2})J$ rows. For fixed $\eta>0$, remove $o(N)$ labels carrying $o(Jm)$ incidences. At each remaining label every such interval contains fewer than $\eta D$ incident rows.

**Proof.** Restrict to the rows in $[s,s+h]$. Suppose a connected component with at least two rows covers more than $C_0\rho N$ labels. Each row has a neighbour there, so $e_i\le h/4$. Along that row $z_u=y_u-sx_u$ varies by at most $5h/4$. A simple label path shows that all labels in the component have $|z_u-b|\le2Nh$ for some $b$.

Mark the component, and maintain $|z_u-b|\le t$ on marked labels and $|s_j-s|,e_j\le t$ on marked rows, starting with $t=2Nh$. Each marked label has a marked row. For any unmarked row $i$ with a marked $\rho$ fraction, two of these labels at horizontal distance at least $w$ give $|s_i-s|\le2t/w+e_i$. A marked neighbour gives $4e_i\le |s_i-s|+t$, hence $|s_i-s|\le3t/w$ and $e_i\le t/w$. Mark all such rows and their labels at once and increase $t$ by a factor $16/w$.

If consecutive marked label fractions are $a,a'$, (1) applied to the old complement and to the new marked set gives (5). For $C_0$ large, we reach all labels in $O_{p,G}(1+\log\log(4N))$ rounds. First $(a')^p\ge a/2$, then the gain is bounded below on compact subintervals of $(0,1)$, and finally $1-a'\le2(1-a)^p$. One more round covers all rows. Taking $C$ to include that round would put all slopes within $S/8$ of $s$, an impossibility.

A one-row component has label fraction $m/N\le\sqrt{2/J}$ since (2) prohibits two shared labels, so $Jm(m-1)\le N(N-1)$. Sum (1) over all the components to obtain (6).

Partition the slope axis into half-open intervals of length $h$. Assign each exceptional label to one bin containing at least $\eta D/2$ of its rows. Denote row fractions by $b_j$, assigned label fractions by $a_j$, and set $a=\sum a_j$. Integrating (1), the incidence fraction between each bin and its assigned labels is at most $C_G b_j^{1-1/G}a_j^{p/G}$. By Hölder, their sum is at most $C_G\Delta^{(p-1)/G}a^{p/G}$ since $\sum b_j=1$ and $b_j\le\Delta$. It is at least $\eta a/2$. Thus $a=o(1)$, and integrating (1) over the union gives a total incidence loss of at most $C_Ga^{p/G}=o(1)$. $\square$
