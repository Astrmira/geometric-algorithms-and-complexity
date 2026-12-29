# 2038　每两列作一次仿射插值的平面下界

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [五条平行线](2037_subquadratic_rapid_incidences_on_five_parallel_lines_and_polar_blowup_trees.md#main) · [三列一组](2045_interpolation_in_triples_for_both_pivots_of_rapid_rank_four_tables.md#interpolate) · [有限核验](../experiments/handbook_20261223/five_parallel_lines_and_paired_microclone_trees.py) · [English proof](#english)

<a id="main"></a>

## 1　四列可达二次，五列和六列可达 $3/2$ 次幂

取 [2037](2037_subquadratic_rapid_incidences_on_five_parallel_lines_and_polar_blowup_trees.md#main) 的竖差、增长和共标号分离要求，固定 $K\ge3$，设 $E\ge15+\log_2 K$。在 $x_t=t$ 上可构造每列至多 $S$ 个实数、行数至少
$$
                     c_K S^{1+1/(\lceil K/2\rceil-1)}
$$
的表。最早一列的某个深度还可以任意大。三至四列由三标号单射只能直接推出三次界，但 [2037 第 1 节](2037_subquadratic_rapid_incidences_on_five_parallel_lines_and_polar_blowup_trees.md#main) 的三列颜色数与第一标号相乘给出 $O(S^2)$，故这两种情形达到二次。

令 $d=\lceil K/2\rceil,\ m=\lfloor S^{1/(d-1)}\rfloor$。位置按顺序分成 $d$ 组，每组两个，末组可只有一个。写 $r(t)$ 为所在组。每行是一个数字向量 $s\in\{1,\ldots,m\}^d$。对每个位置和数字指定正数 $z_{t,i}$，其负二进对数落在
$$
                 (W_t+3iE,\ W_t+3iE+1),\qquad
                 W_{t+1}=W_t+(3m+101)E .
$$
每组 $r$ 每个数字 $i$ 取仿射函数 $H_{r,i}$，在该组位置 $t$ 上值为 $z_{t,i}$。若是单点组，补一个 $x=K+1$ 的零值。

位置 $t$ 按除 $s_{r(t)}$ 外的数字编号，存入
$$
          y_t(s)=\sum_{r\ne r(t)} H_{r,s_r}(t),\qquad
          l_s(x)=\sum_{r=1}^d H_{r,s_r}(x).
$$
前式给每列至多 $m^{d-1}$ 个数，残差恰为 $-z_{t,s_{r(t)}}$。同列不同编号可同时使纵坐标互异。确实，选一个不同的外组数字，该组的某个插值数据在两表达式之差中系数非零，单点组也因补零点在表外而成立。有限个真超平面不覆盖开盒。于是共标号只可能改变漏掉的数字，满足 $E$ 分离。相邻位置间满足 $98E$ 增长。共有 $m^d$ 行。$\square$

同组两位置允许共享同一对标号。五条和六条平行线得到的区间为 $[3/2,11/6]$。这是模型中以每列标号数为底的指数。一般平面弱网使用 $R=1/\varepsilon$ 为底，行长和行数条件也不同。

---

<a id="english"></a>

# Planar lower bounds by affine interpolation in pairs of columns

Fix $K\ge3$ and $E\ge15+\log_2 K$ in the vertical residual model of [2037](2037_subquadratic_rapid_incidences_on_five_parallel_lines_and_polar_blowup_trees.md#main). Use integer abscissae $t$ and group consecutive slots in pairs, with a possible singleton. Put $d=\lceil K/2\rceil$ and $m=\lfloor S^{1/(d-1)}\rfloor$. Index rows by $d$ digits from $1$ to $m$. Choose the positive interpolation data in the open intervals for their negative logarithms in §1. Each group and digit supplies an affine function interpolating its entries. Complete a singleton with value zero at $K+1$.

At slot $t$ sum the functions for the other groups, so there are at most $m^{d-1}$ labels. Take the sum of all functions as the reference line. The residual is precisely the negative data value for the omitted digit. Distinct external digit lists have distinct values after avoiding finitely many proper hyperplanes in the open box, since a changed digit contributes a nonzero interpolation coefficient. Thus sharing a label forces different omitted digits. Both separation requirements follow. There are $m^d$ rows. For three and four slots the linear color count for one triple gives a matching quadratic upper bound. For five and six slots the resulting interval of exponents is $[3/2,11/6]$ in $S$. These exponents concern the auxiliary model alone.
