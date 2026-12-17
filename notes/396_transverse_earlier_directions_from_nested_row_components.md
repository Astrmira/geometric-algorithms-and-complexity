# 396　由嵌套的行连通分量找到两组可用的早期方向

2026-12-17 · [English proof](#english) · [方向分离的长行](378_many_long_rows_with_separated_directions_on_arbitrary_inputs.md#main) · [公共横距表](371_common_distance_scales_from_local_bins_and_rank_quantiles.md#main)

<a id="main"></a>

## 1　以目标方向为准衡量交角

给 $J\ge2$ 个行 $S_i$，总出现次数 $I=\sum_i|S_i|$。标号 $u$ 对应实际点 $(x_u,y_u)$，行内横坐标互异。各行给定方向 $s_i$ 和误差 $e_i\ge0$，满足
$$
 \left|\frac{y_v-y_u}{x_v-x_u}-s_i\right|\le e_i
       \quad(u\ne v\in S_i),\qquad
 |s_i-s_j|>4\max(e_i,e_j)\quad(i\ne j,\ S_i\cap S_j\ne\varnothing).
                                                               \tag{1}
$$
每个标号上独立指定一个关联行的全序。给一份 $B$ 个正数的公共表 $\mathcal D$，令 $b_i$ 为行内横距不在 $\bigcup_{w\in\mathcal D}[w,2w)$ 中的无序点对数。记
$$
 L=\lceil\log_2(2J)\rceil,\qquad
 P=2^p,\qquad p=\lceil\log_2(256J^2)\rceil.
$$
取整数 $t\ge 4h\ge4$。

**定理 1。** 除至多
$$
      O\left((B+1) I L^2 h/t+J L^2+
                              L\sum_i\sqrt{b_i}\right)              \tag{2}
$$
次出现 $(i,u)$ 外，下述结论对每个半径 $d>0$ 同时成立。若 $u$ 处排在 $i$ 之前的行中至少 $t$ 个满足 $|s_j-s_i|\le d$，则在 $|s_j-s_i|\le8d$ 的先前行中可以选两个不交的 $h$ 元组，对跨组任意 $j,k$ 有
$$
                |s_j-s_k|\ge
           \frac{\max(|s_j-s_i|,|s_k-s_i|)}{P}.                    \tag{3}
$$
两组到 $s_i$ 的距离可以相差任意倍。若把两条直线的交点用于计算方向 $s_i$ 上的投影，(3) 控制的是这个计算的误差放大倍数。这里只需 (1) 的常数分离，也不要求行长相同。

<a id="center"></a>

## 2　失败时众多先前方向挤在一处

对每次失败选择一个见证半径 $d$。把 $8d$ 内全部先前方向从小到大排好，取第 $h$ 小和第 $h$ 大的数 $a,c$。若它们夹住 $s_i$，最左和最右各 $h$ 个方向就满足 (3)。若在同侧，跨组的相对间隔至少是
$$
          (c-a)/\max(|a-s_i|,|c-s_i|).
$$
这是因为同侧时该比值等于一减去近距与远距之比，异侧时至少为一。因此闭区间 $[a,c]$ 的宽度小于 $q/P$，其中 $q=\max(|a-s_i|,|c-s_i|)>0$。它包含除至多 $2h-2$ 条以外的全部所列方向。其内至少有一条距离不超过 $d$，故 $q\le d/(1-1/P)$。令
$$
                2^{b-1}<q\le2^b .                                  \tag{4}
$$
取区间内距 $s_i$ 最远的一个行 $j$。称区间内这些先前行为本次的见证行，至少有 $t-2h+2$ 个。

<a id="count"></a>

## 3　逐层合并与两种计数

先固定标号子集 $W$，只看 $u\in W$ 的失败出现。在全体 $J$ 行上，对每个整数 $a'$，将两行在 $W$ 内有共同标号且斜率差至多 $2^{a'}$ 时连边，取连通分量。随 $a'$ 增加分量只合并。对 (4) 的出现，全体见证行在第 $b-p$ 层同一分量 $C$ 中。它们和 $i$ 在第 $b$ 层同一分量 $A$ 中。由于 $C$ 的斜率直径至多 $J2^{b-p}<2^{b-1}$，故 $i\notin C$。

**小分量。** 若 $|C|\le|A|/2$，把本次出现计给见证行在 $u$ 处的各次出现。固定 $b,C,u$，最多有 $2h$ 次失败能这样计入。取其中在 $u$ 处最晚的一次，任一更早目标的方向与当前目标的方向相差至多
$$
               2\cdot2^b+J2^{b-p}<8d.
$$
最后的不等式来自 (4) 及 $d\ge(1-1/P)q$。更早目标在当前清单中，但不在 $C$，故不在当前见证区间。它们合计至多 $2h-2$ 次，连同当前至多 $2h-1$ 次。下文统一用 $2h$。

固定一条见证行，每当发生上述小分量计费，它的分量从 $b-p$ 层到 $b$ 层至少增大一倍。按 $b$ 模 $p$ 分组，每组至多 $\log_2 J$ 次不同的层端点。因每次有至少 $t/2$ 条见证行，小分量计费的总次数至多
$$
                   O\left(L^2(h/t)\sum_j |S_j\cap W|\right).       \tag{5}
$$

**大分量。** 若 $|C|>|A|/2$，则 $i$ 自己的分量在同样的层区间内至少增大一倍，因为起初不含 $C$。故对固定 $i$，这类出现至多占用 $O(L^2)$ 个不同的 $b$。而给定 $i,b,W$ 时，大分量 $C$ 只有一种可能，因为它在同一 $A$ 内占过半数。

<a id="space"></a>

## 4　只用一次公共横距表

取 $W$ 为全表，另对每个 $w\in\mathcal D$ 取长度 $4w$ 的半开区间分割以及平移 $2w$ 的第二份分割，每个区间取其横坐标落入其中的标号为 $W$。每份分割内的标号集不交。删去在任一次计数中属于小分量的失败出现，由 (5) 共付出 (2) 的第一项。

固定一行 $i$ 和同一 $b$ 的两次剩余失败 $u,v$。若 $w\le|x_v-x_u|<2w$，有某个宽 $4w$ 的区间同时含它们。用其 $W$，两次失败必有同一个大分量 $C$。记 $s_j$ 为 $u$ 处第 2 节取的最远见证方向。沿 $C$ 内从 $j$ 到 $v$ 处一条见证行的简单路径，每次用公共标号换行。路径至多用 $J$ 行，所有中转点横坐标均在该区间内。$C$ 至少含两行，所以其中每条行都有邻边，由 (1) 可知 $e_\ell\le2^{b-p}/4$。其方向与 $s_j$ 相差至多 $J2^{b-p}$。故
$$
       |y_v-y_u-s_j(x_v-x_u)|\le 4wJ(J+1)2^{b-p}.
$$
但由目标行上的 (1)，左边至少为 $3q w/4>3w2^b/8$，矛盾。

所以同一 $i,b$ 中的剩余失败两两都是表外横距。设其个数为 $n_b$，由全表的大分量计数，非空组至多 $O(L^2)$ 个，且 $\sum_b\binom{n_b}{2}\le b_i$。故 $\sum_b n_b=O(L^2+L\sqrt{b_i})$。对各行求和即得 (2)。$\square$

<a id="english"></a>

## English proof

On $J\ge2$ rows with $I$ incidences assume (1), with distinct abscissae within each row. Order the incident rows independently at each label. Let $b_i$ count the unordered pairs on row $i$ whose horizontal distances miss a common list of $B$ intervals $[w,2w)$. Set $L=\lceil\log_2(2J)\rceil$, $p=\lceil\log_2(256J^2)\rceil$, $P=2^p$ and $t\ge4h\ge4$ integral.

**Theorem.** Outside the number of incidences in (2), the following holds simultaneously at every radius $d>0$. If at $(i,u)$ at least $t$ predecessors have directions within $d$ of $s_i$, there are two disjoint sets of $h$ predecessors each within $8d$ such that every cross pair satisfies (3).

Choose one failing radius per exception. Among all predecessors in the larger interval take the $h$-th direction from either end, $a\le c$. The extreme groups work if the endpoints straddle $s_i$. On the same side, moving the endpoints farther apart can only increase the relative separation, which is one minus the ratio of nearer to farther distance. Hence, with $q=\max(|s_i-a|,|s_i-c|)$, the witness interval $[a,c]$ has length less than $q/P$. It contains all but at most $2h-2$ listed directions, so $d\ge(1-1/P)q$. Choose $b$ by (4).

Fix a label set $W$ and consider failures in $W$. At integer level $l$, join rows sharing a label in $W$ with slope gap at most $2^l$. All witness rows belong to the same component $C$ at level $b-p$. This component and $i$ belong to the same component $A$ at level $b$. The slope diameter of $C$ is at most $J2^{b-p}<q$, so it excludes $i$.

If $|C|\le |A|/2$, charge every witness occurrence there. For fixed $b,C,u$, take the last such failure at $u$. All preceding targets of this group lie within $2\cdot 2^b+J2^{b-p}<8d$ of that target in slope. They are outside $C$ and hence outside its witness interval. There are at most $2h-2$ of them. Each witness occurrence can be charged for at most $p\log_2 J$ levels $b$, since its component doubles from $b-p$ to $b$ and one can count separately in each residue class modulo $p$. There are at least $t/2$ witnesses per charge, proving (5). If $|C|>|A|/2$, the target row's component doubles instead. This gives $O(L^2)$ possible levels per target, and at most one such $C$ for given $i,b,W$.

Use the full label set, and for each listed $w$ use both partitions into intervals of length $4w$ shifted by $2w$ relative to one another. Take the labels in each interval as $W$. Discard failures charged in any of these tests, at cost $O((B+1)I L^2 h/t)$ by disjointness within each partition.

Two remaining failures on row $i$ at the same level $b$ cannot have horizontal distance in $[w,2w)$. Otherwise some interval of length $4w$ contains both labels $u,v$, and both witness groups belong to the same large component in that interval. Take the farthest witness $j$ of $u$ within its witness interval. Walk from $u$ to $v$ using a simple path of at most $J$ rows of $C$ and shared labels inside the interval. Every row in $C$ has a neighbor, so its error is at most $2^{b-p}/4$ by (1). Its slope differs from $s_j$ by at most $J2^{b-p}$. Summing along the path gives an error relative to $s_j$ of at most $4wJ(J+1)2^{b-p}$. On $i$ the error relative to $s_j$ is at least $3qw/4>3w2^b/8$, a contradiction. The full-set test allows only $O(L^2)$ groups by level on each row. Their internal pairs total at most $b_i$, so Cauchy–Schwarz bounds their combined size by $O(L^2+L\sqrt{b_i})$. This proves (2). $\square$
