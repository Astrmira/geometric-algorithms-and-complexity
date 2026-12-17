# 374　每一组三点都合格的多点匹配与同步抽样

2026-12-17 · [English proof](#english) · [时间分组](373_multiple_matchings_at_separated_scales_of_affine_error.md#main) · [公共距离表](371_common_distance_scales_from_local_bins_and_rank_quantiles.md#main) · [平面弱网归约](375_reduction_to_matchings_in_fixed_horizontal_windows.md#main)

<a id="main"></a>

## 1　一个较小的公共标号集

沿用 [373](373_multiple_matchings_at_separated_scales_of_affine_error.md#main) 全部条件。固定整数 $\ell\ge3$。每行还可预先排除至多 $m^2/L^6$ 个无序点对。排除清单可以逐行不同。

**定理 1。** 存在一份至多 $\lceil 16\ell r L^2\rceil$ 个标号的公共子表。在其与 $U$ 的交中，存在若干正闭区间 $[A_b,B_b]$，下一下端至少为上一上端的两倍。每个区间有一个由 $\ell$ 元组组成的匹配，即同区间内各元组互不共用标号。所有区间的元组数之和至少为
$$
                         \Omega_\ell(J/(T L^5)).                    \tag{1}
$$
每个元组取自一个原行，避开该行全部排除点对，横坐标按严格递增排列。它同时满足

1. 任取其中三点，按横序计算的 $e_{uzv}(y)$ 和一切允许的 $e_{uzv}(\widehat y)$ 都在该区间中；
2. 若原行全体点对的真实斜率与某个 $s_i$ 相差至多 $5H_i/w_i$，$w_i$ 为该行横向跨度，则元组内各真实斜率与 $s_i$ 相差至多 $200 B_b/w'$，其中 $w'$ 是元组的横向跨度。

可以要求任意预给常数倍 $F\ge2$ 的区间间隔，只需使 (1) 的常数依赖 $F$。不要求选择高度估计后再抽样。

<a id="proof"></a>

## 2　先在每一行内随机分组

用 373 同一时间差 $w$、保留块及 $V_i$。它们在最终取匹配之前已满足
$$
         \sum_i|V_i|=\Omega(Jm/L),\qquad
         |V_i|\ge m/L^2\quad(V_i\ne\varnothing).
$$
每个标号在每块至多用 $t=\lceil TL^6\rceil$ 次。沿用 $h_b,H_b^+$ 与区间 $[h_b/32,H_b^+/40]$。

在任一非空 $V_i$ 上均匀取 $\ell$ 个互异标号。对任意两项，用通过它们的直线作中心，竖直半宽 $h_b/16$ 的带中由 373 式 (1) 只有 $O(m/L^4+L)=o(|V_i|)$ 项。故以概率 $1-o(1)$ 没有第三项落入任何这样的带。遇到预先排除点对的概率至多
$$
             \binom{\ell}{2}\frac{m^2/L^6}{\binom{|V_i|}{2}}
                                  =O_\ell(L^{-2}).
$$
于是以概率 $1-o(1)$ 为合格元组。三点的上界及估计误差仍用 373 式 (4)–(5)。斜率界用 $H_i\le H_b^+=40B_b$ 及 $w'\le w_i$。不要求估计高度的全部点对也有同一斜率精度。

从 $N$ 项中不放回均匀取 $n'=\lceil16\ell r L^2\rceil$ 项，充分大的 $R$ 下有 $n'\le N$。在每个 $V_i$ 内将抽中的标号均匀随机排序，依次每 $\ell$ 项分一组，丢掉尾部不足一组的项。记抽中数 $Z_i$，则
$$
         \mathbb E Z_i=n'|V_i|/N\ge16\ell,\qquad
         \mathbb E\lfloor Z_i/\ell\rfloor
                    \ge \mathbb E Z_i/\ell-1\ge\mathbb E Z_i/(2\ell).
$$
给定 $Z_i$，每一整组在原 $V_i$ 上仍是均匀 $\ell$ 元子集。由期望线性性，有一份共同样本及行内分组给出
$$
                     \Omega_\ell((n'/N)Jm/L)
$$
个合格元组。跨行不需要独立。

## 3　再在每一块内取匹配

保留行来源。每一块中，每个标号至多属于 $t$ 个候选元组，因为一行分组时只用它一次。贪心取一个元组，删去碰到它的全部候选，每次至多删 $\ell t$ 个。各块分别做，故总匹配数至少为
$$
            \Omega_\ell\!\left(\frac{n'}N\frac{Jm}{Lt}\right)
                         =\Omega_\ell(J/(T L^5)).
$$
对更大的固定 $F$，最后将区间依次编号，按模 $\lceil\log_2 F\rceil$ 取总匹配数最多的一类即可。$\square$

**与三点版本的区别。** 这里每个 $\ell$ 元组中的 $\binom\ell3$ 个误差必须落在同一区间，且这些误差共用同一组真实坐标和同一批估计。若改成各取一组三点，结论会弱得多，见 [376](376_a_quadratic_example_for_matchings_of_affine_errors.md#main)。

<a id="english"></a>

## English proof

Use all assumptions and notation of [373](373_multiple_matchings_at_separated_scales_of_affine_error.md#main). Fix an integer $\ell\ge3$. In each row one may also forbid up to $m^2/L^6$ unordered pairs, with different lists in different rows.

**Theorem 1.** On a common sample of at most $\lceil16\ell r L^2\rceil$ labels there are positive closed intervals $[A_b,B_b]$ with $A_{b+1}\ge2 B_b$ and, in each interval, a matching of $\ell$-tuples in $U$. The sum of matching sizes is at least $\Omega_\ell(J/(T L^5))$. Each tuple comes from a row, avoids its forbidden pairs, and has strictly increasing abscissae. For every three of its labels in horizontal order, both the true error and the errors for all allowed estimates are in that same interval. If the true pair slopes in the source row differ from some $s_i$ by at most $5H_i/w_i$ for row span $w_i$, those in the tuple differ from $s_i$ by at most $200 B_b/w'$ for tuple span $w'$. Any fixed interval separation factor $F\ge2$ is possible with dependence on $F$.

**Proof.** Retain the time gap $w$, blocks and sets $V_i$ of 373 before the matching step. Their total size is $\Omega(Jm/L)$ and each nonempty one has size at least $m/L^2$. Every label occurs at most $t=\lceil TL^6\rceil$ times in a block. Use the same intervals $[h_b/32,H_b^+/40]$.

In a nonempty $V_i$ take a uniformly random $\ell$-subset. For each pair, the vertical band of half-width $h_b/16$ about its joining line contains only $O(m/L^4+L)=o(|V_i|)$ row labels from $V_i$ by (1) of 373. With probability $1-o(1)$ no third selected label lies in any such band. The probability of a forbidden pair is at most $\binom\ell2(m^2/L^6)/\binom{|V_i|}2=O_\ell(L^{-2})$. Thus the tuple qualifies with probability $1-o(1)$. The upper bound and the errors after estimation follow from (4)–(5) of 373. For the true slopes use $H_i\le H_b^+=40B_b$ and $w'\le w_i$. The estimates need not preserve these slope bounds.

Take a uniform sample of $n'=\lceil16\ell r L^2\rceil\le N$ labels without replacement for sufficiently large $R$. Within each $V_i$ permute its sampled labels uniformly and group them in consecutive $\ell$-tuples, dropping an incomplete end. If $Z_i$ is the sample count there, then $\mathbb E Z_i=n'|V_i|/N\ge16\ell$ and $\mathbb E\lfloor Z_i/\ell\rfloor\ge\mathbb E Z_i/(2\ell)$. Given $Z_i$, each full group is still a uniform $\ell$-subset of the original $V_i$. Linearity of expectation yields a common sample and groupings with $\Omega_\ell((n'/N)Jm/L)$ good tuples. No independence across rows is needed.

Keep row identities. Within each block a label belongs to at most $t$ tuples since the grouping within a row uses it only once. Greedy matching discards at most $\ell t$ tuples per choice including the chosen one. This gives $\Omega_\ell((n'/N)Jm/(Lt))=\Omega_\ell(J/(T L^5))$ tuples in all. For larger fixed $F$ retain the heaviest residue class of interval indices modulo $\lceil\log_2 F\rceil$. $\square$

All $\binom\ell3$ errors in a tuple use the same interval and the same coordinates. Taking just one triple per tuple discards a substantial condition, as illustrated by [376](376_a_quadratic_example_for_matchings_of_affine_errors.md#main).
