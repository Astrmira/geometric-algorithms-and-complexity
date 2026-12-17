# 473　局部比较斜率和截距，把换方向的损失压到绝对常数

2026-12-18 · [English proof](#english) · [先前的连通分量法](396_transverse_earlier_directions_from_nested_row_components.md#main) · [求交误差](398_stable_join_and_intersection_at_local_horizontal_radii.md#meet)

<a id="main"></a>

## 1　对所有局部排序有效

给定 $J\ge2$ 行，关联数 $I$，标号 $u$ 有真实坐标 $(x_u,y_u)$。同行的横坐标互异。各行 $i$ 的割线斜率都在 $[s_i-e_i,s_i+e_i]$ 中，共用标号的异行满足
$$
                |s_i-s_j|>4\max(e_i,e_j).
$$
在每个标号处任意排列关联行。给 $B$ 个公共区间 $[w,2w)$，$w>0$。行 $i$ 的表外无序横距对数为 $b_i$。写 $L=\lceil\log_2(2J)\rceil$。

**定理 1。** 固定整数 $t\ge4h\ge4$。除至多
$$
 O\left((B+1)ILh/t+JL+\sqrt L\sum_i\sqrt{b_i}\right)             \tag{1}
$$
次出现 $(i,u)$ 外，对任意 $d>0$，若 $u$ 处有至少 $t$ 条在 $i$ 前面的行满足 $|s_j-s_i|\le d$，则在距 $s_i$ 至多 $8d$ 的先前行中有两组各 $h$ 条，组间不交，且任取跨组的 $j,k$ 都有
$$
       \boxed{\max(|s_j-s_i|,|s_k-s_i|)\le4096\,|s_j-s_k|.}        \tag{2}
$$

[396](396_transverse_earlier_directions_from_nested_row_components.md#main) 在 (2) 中使用 $O(J^2)$。此处直接比较两条参考行在一段横向窗口内的参数，免去沿长路径逐步累加的损失。方向本身仍可以任意接近。

<a id="witness"></a>

## 2　失败点的见证

为每次失败固定一个 $d$。在半径 $8d$ 的先前行中按斜率排序，取第 $h$ 小和第 $h$ 大的斜率 $a,c$，令 $q=\max(|s_i-a|,|s_i-c|)$。若 $[a,c]$ 夹住 $s_i$，两端各取 $h$ 个便能满足 (2)。在同一侧时，跨组斜率差除以两者到 $s_i$ 的较大距离，最小值至少为 $(c-a)/q$。于是
$$
       c-a<q/4096,\qquad q\le d/(1-1/4096).
$$
第二式因为区间中至少有一个半径 $d$ 内的方向。区间内的先前行称为见证，至少有 $t-2h+2$ 条。取 $Q=2^b$ 使 $Q/2<q\le Q$。每个见证 $j$ 满足
$$
       Q/3< |s_j-s_i|\le Q,\qquad e_j< Q/16384.                    \tag{3}
$$
误差界用到同点的另一条见证。

固定 $(j,u,b)$，至多 $2h$ 次失败能使用这个见证。看其中在 $u$ 最晚的目标。其他目标比它早，方向离它至多 $2Q<4q\le8d$，又离 $s_j$ 超过 $Q/3$，故都在它的见证区间外。这样的行至多 $2h-2$ 条。

<a id="balls"></a>

## 3　只计邻域大小翻倍的尺度

在同一批行上考虑以下距离。先只用斜率差的绝对值。另对每个 $w$，把横轴分成半开长 $4w$ 的窗口，再用平移 $2w$ 的第二份分割。每个窗口只用有项在其中的行。给定窗口中心 $z$，对每条这样的行选其中一项 $v$，记
$$
         p_i=(s_i,(y_v-s_i(x_v-z))/w).
$$
用这些参数的极大范数距离。代表项在本窗口的全部计算中固定。距离为零时保留不同行的身份。对窗口内任一项 $u$，
$$
         |p_{i,2}-(y_u-s_i(x_u-z))/w|\le4e_i.                      \tag{4}
$$

以下论证对斜率距离和每个含 $u$ 的窗口都做一次。写 $B_j(r)$ 为当前距离下以 $j$ 为心的闭球，按行计数。由 (3)–(4)，所有见证都距 $i$ 至多 $7Q/2$，彼此距离小于 $Q/512$。后者用 $8/16384+2/4096<1/512$。若某见证 $j$ 满足
$$
                   |B_j(Q/256)|\le |B_i(4Q)|/2,
$$
就舍弃此次失败。此时每个见证 $k$ 都满足
$$
           |B_k(Q/512)|\le |B_i(4Q)|/2\le |B_k(8Q)|/2             \tag{5}
$$
这里 $Q/512+Q/512=Q/256$。固定距离和 $k$，这样的 $b$ 至多 $O(L)$ 个，按 $b$ 模 $12$ 分组即可。由第 2 节，每个 $(k,u,b)$ 只付 $O(h)$ 次，每次舍弃有至少 $t/2$ 个见证。各分割的窗口互不相交。因此全部舍弃次数至多 $O((B+1)ILh/t)$。

<a id="incompatible"></a>

## 4　剩余失败在同一尺度只能有表外距离

对其余失败，斜率距离下任何一个见证的小球都在 $B_i(4Q)$ 中，大小超过其一半，且与 $B_i(Q/4)$ 不相交。因此每个目标行 $i$ 只剩 $O(L)$ 个 $b$。

若同一 $i,b$ 还有两个失败点 $u,v$，满足 $w\le|x_v-x_u|<2w$，必有一个窗口同时含它们。两处各取一条见证 $j,k$。在本窗口的参数距离下，两个半径 $Q/256$ 的球都在 $B_i(4Q)$ 中且过半，所以 $p_j,p_k$ 相距至多 $Q/128$。用 (4) 在 $u,v$ 各一次，
$$
   |y_v-y_u-s_j(x_v-x_u)|
     \le w(4e_j+4e_k+3Q/128)<wQ/16 .
$$
但行 $i$ 上的割线给出下界 $w(|s_i-s_j|-e_i)>wQ/4$，矛盾。故对同一 $i$ 各档剩余次数 $n_b$ 有 $\sum_b\binom{n_b}{2}\le b_i$。柯西不等式给出 $\sum_b n_b=O(L+\sqrt{L b_i})$，即 (1)。$\square$

在 (5) 中当前球的计数范围由窗口确定。把相互不见面的行放在一条长连接路径上，不能得到这里的绝对常数。

<a id="english"></a>

## English proof

**Theorem.** The secant slopes in row $i$ belong to $[s_i-e_i,s_i+e_i]$, with distinct abscissae within each row. Rows sharing a label satisfy $|s_i-s_j|>4\max(e_i,e_j)$. There are $I$ incidences on $J\ge2$ rows. Put $L=\lceil\log_2(2J)\rceil$. Let $b_i$ count the unordered pairs in row $i$ whose horizontal distances miss a given common list of $B$ intervals $[w,2w)$. Order the rows through each label independently in any way. For integers $t\ge4h\ge4$, outside (1) incidences, the following holds simultaneously for all $d>0$. Whenever at least $t$ earlier rows through the label have slopes within $d$ of the target slope $s_i$, two disjoint groups of $h$ earlier rows each can be found within $8d$ such that all cross pairs satisfy (2).

Fix one failing radius per failure. Let $a,c$ be the $h$-th smallest and $h$-th largest earlier slopes within $8d$, and put $q=\max(|s_i-a|,|s_i-c|)$. Taking the two extreme groups works if $s_i\in[a,c]$. Otherwise the separation divided by the larger distance to $s_i$ is at least $(c-a)/q$ across the two groups. Thus $c-a<q/4096$. Some earlier slope within $d$ lies in this interval, giving $q\le d/(1-1/4096)$. Call all earlier rows in the interval witnesses. There are at least $t-2h+2$, and each satisfies (3) for the dyadic $Q=2^b$ with $Q/2<q\le Q$, using a second witness to bound its error. A fixed witness, label and $b$ serve at most $2h$ failures. For the last of them the other targets are earlier, within $2Q<8d$, and outside the witness interval by (3).

Use absolute slope difference on all rows. Also, for each $w$, take two partitions into half-open intervals of length $4w$ offset by $2w$ from one another. In each window of center $z$ use only rows meeting it, with a representative $v$ per row. The max distance on the vectors $(s_i,(y_v-s_i(x_v-z))/w)$ satisfies (4) at every incident label inside. Count rows with multiplicity even for identical vectors. In each of these distances applicable at a failure, all witnesses are within $7Q/2$ of the target and within $Q/512$ of each other by (3), (4) and $8/16384+2/4096<1/512$.

Discard a failure if in any such distance a witness has at most half the population of $B_i(4Q)$ in its own $Q/256$ ball. Every witness $k$ then satisfies (5) by inclusion. For fixed $k$ and distance this can happen on $O(L)$ scales, by doubling in each residue class modulo $12$. Charge every witness and use the bound of $2h$ per witness, label and scale. Each partition uses every incidence in just one window. This pays the first term of (1).

For remaining failures, in slope distance the $Q/256$ ball of any witness is contained in $B_i(4Q)$, exceeds half its size and misses $B_i(Q/4)$. Each target row therefore has only $O(L)$ remaining scales. If on the same row and scale two failures had horizontal distance in $[w,2w)$, a common window would contain them. In its parameter distance the two witness balls both occupy more than half of $B_i(4Q)$ and must meet. The two witness parameters differ by at most $Q/128$. Evaluating at the two labels by (4) bounds the absolute residual in the first witness direction by $w(4e_j+4e_k+3Q/128)<wQ/16$, while the target secant gives more than $wQ/4$. Hence $\sum_b\binom{n_b}{2}\le b_i$ for the remaining counts per row. Cauchy–Schwarz finishes (1). $\square$
