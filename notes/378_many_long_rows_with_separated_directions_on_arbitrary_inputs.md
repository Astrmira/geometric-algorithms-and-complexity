# 378　一般平面输入若需要大网，就有方向分离的长行

2026-12-17 · [English proof](#english) · [全表共用尺度](371_common_distance_scales_from_local_bins_and_rank_quantiles.md#main) · [选择代表](377_row_sampling_and_separated_slopes_at_each_label.md#directions) · [匹配](379_reduction_to_linear_matchings_and_separated_directions.md#main) · [交叉次数](380_crossings_and_partitions_for_separated_affine_rows.md#main)

<a id="main"></a>

## 1　同时控制共用标号、斜率和行长

固定 $0<a<1/2$，$0<\eta<1/10$，整数 $A\ge1$，$L=\log(2R)$，$E=\exp(\sqrt L)$，$F=\exp(L^A)$。若沿一列 $R\to\infty$ 有平面输入需要超过 $R^{1+a+2\eta}$ 个弱网点，使用 [375 第 2 节](375_reduction_to_matchings_in_fixed_horizontal_windows.md#proof) 的行表，记 $N=rm$，$J$ 行，$T=K/m$。此时
$$
 R^{\eta/8}\le r\le R^{1+o(1)},\qquad m\ge L^{20}r^a,\qquad
                        J/T\ge R^{\eta/2}r^{1+a}.                  \tag{1}
$$
这里沿用 375 在引入待证匹配上界**以前**的推导，故没有用到匹配猜想。

**定理 1。** 设原表中指定了固定正比例的行，每个指定行标出至少固定正比例的项。可从指定行中选出 $J_*$ 行，每行只在标出项中选 $m_*$ 项，满足
$$
          J_*\ge J/(TE^{O(1)}),\qquad
          m_*=\lfloor m/L^{A+10}\rfloor,\qquad
          r_*=N/m_* = r L^{O(1)} .                                \tag{2}
$$
所有入选标号的横坐标经同一正仿射变换落在 $[0,1]$。在新坐标中，各行有中心线 $\ell_i(x)=s_i x+b_i$，使用原来的 $H_i$，有
$$
 \begin{aligned}
     |y_u-\ell_i(x_u)|&\le H_i/100,\\
     \left|\frac{y_u-y_v}{x_u-x_v}-s_i\right|&\le 10H_i
                     &&(u,v\in S_i,\ u\ne v),\\
     |s_i-s_j|&>F\max(H_i,H_j)
                     &&(i\ne j,\ S_i\cap S_j\ne\varnothing).
 \end{aligned}                                                     \tag{3}
$$
所以两行至多共享一个标号。并且 [373 式 (1)](373_multiple_matchings_at_separated_scales_of_affine_error.md#main) 保留，参数换为 $m_*,T_*=m/m_*$。仍可在每行排除至多 $m_*^2/L^6$ 个无序点对，使其余点对服从 371 式 (2) 的共同表，精度为 $1/E$。这里保留原 $N$ 作上界，包括未使用的标号。

<a id="proof"></a>

## 2　一个共同横向区间

先应用 [371](371_common_distance_scales_from_local_bins_and_rank_quantiles.md#main)，仍有固定正比例的指定行，在每个这样的行中有至多 $m^2/E$ 个坏点对。按标出项的横序从最前和最后各四分之一中各选一项，要求二者形成好点对。两边各有 $\Omega(m)$ 项，故能选到。用公共表的两个横坐标 $z<z'$ 逼近它们。若原距离为 $d$，则 $|z'-z-d|\le2d/E$。区间
$$
          [z-(z'-z)/4,\ z'+(z'-z)/4]
$$
包含两项之间所有标出项，宽度 $W\le2d$，故至多为该行原跨度的两倍。按所取 $z,z'$ 分组，最多 $E^{O(1)}$ 种。保留最多的一组，每行只留区间里的标出项，其长度仍为 $\Omega(m)$。

把共同区间线性变成 $[0,1]$，纵坐标不变。在 [370 第 2 节](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#geometry) 中，窄带的中心线就是平移的基线，斜率约束用的也是同一基线。横向变换把所有斜率乘以 $W$，由 $W$ 至多为该行原跨度的两倍得到 (3) 前两式。任意半宽的仿射带和相对于距离的逼近精度都在变换下保留。

对该组用 [377 引理 1](377_row_sampling_and_separated_slopes_at_each_label.md#main)。由 (1) 可抽取至少 $J/(TE^{O(1)})$ 行，并使 373 式 (1) 的参数为 $m,1$。对抽出行用 [377 引理 2](377_row_sampling_and_separated_slopes_at_each_label.md#directions)，其中 $P=O(L^{A+7})$，再保留 $\Omega(1/P)$ 比例的行，每行取 $m_*$ 个代表出现。得到 (3) 末式。两行若共享两项，则它们的斜率差至多 $10(H_i+H_j)$，与 (3) 矛盾。

最后 $T_*m_*=m$，而删行删项只减少先前计数，故重数条件成立。各行原来的坏点对至多 $m^2/E\le m_*^2/L^6$，因为 $A$ 固定。$\square$

<a id="balanced"></a>

## 3　还可以把标号数压到小于行数

**推论 2。** 若不要求保留末尾的坏点对清单，可再抽标号，取得
$$
    m_1=\lfloor r^a/L^{A+12}\rfloor,\qquad
    N_1=O(r^{1+a}L^{O(1)}),\qquad
                  J_*\ge N_1 R^{\eta/3}
$$
的表。各行恰有 $m_1$ 项，(3) 原样保留，373 式 (1) 的新参数 $T_1=L^{O(1)}$。

**证明。** 只考虑使用过的标号。每标号独立以概率 $\rho=2m_1/m_*\le1$ 保留。每行期望 $2m_1$ 项，$m_1$ 至少为 $R$ 的固定正次幂。因此以概率趋于一各行均至少有 $m_1$ 项，总数至多 $2\rho N$。对每行每个 $t\le J_*$，以标号在该行前的第 $t$ 大使用高度作为第三坐标，不足 $t$ 次时取负一。原来满足 373 式 (1) 筛选的项是三个半空间的交，只有 $R^{O(1)}$ 种迹。由二项尾界，同时使每份原大小 $b$ 的迹在抽样中至多有 $2\rho b+O(L)$ 项。代入 $b\le C(T_*m_* L^2/t+L)$，可取 $T_1=T_*$，只变绝对倍数。再剪到 $m_1$ 项不增加计数。最后由 (1)–(2) 得行数与标号数的比较。$\square$

<a id="english"></a>

## English proof

Fix $0<a<1/2$, $0<\eta<1/10$, an integer $A\ge1$, $L=\log(2R)$, $E=\exp(\sqrt L)$ and $F=\exp(L^A)$. Suppose some planar inputs along a sequence $R\to\infty$ require more than $R^{1+a+2\eta}$ net points. Take the table from [375, Section 2](375_reduction_to_matchings_in_fixed_horizontal_windows.md#proof) with $N=rm$, $J$ rows and $T=K/m$. The part before any assumption on matching growth gives
$$
               R^{\eta/8}\le r\le R^{1+o(1)},\quad
               m\ge L^{20}r^a,\quad J/T\ge R^{\eta/2}r^{1+a}.
$$

**Theorem 1.** Designate a fixed positive fraction of the rows and mark a fixed positive fraction of each designated row. Among these rows and marks one can select
$$
                 J_*\ge J/(TE^{O(1)}),\qquad
                 m_*=\lfloor m/L^{A+10}\rfloor
$$
rows and entries per row, respectively. Thus $r_*=N/m_*=rL^{O(1)}$. After a common increasing affine horizontal change all selected labels have abscissae in $[0,1]$. For centers $\ell_i(x)=s_i x+b_i$ and the original $H_i$ the vertical errors are at most $H_i/100$, every pair slope in row $i$ is within $10H_i$ of $s_i$, and rows sharing a label have slope difference greater than $F\max(H_i,H_j)$. In particular two rows share at most one label. The multiplicity bound [373, (1)](373_multiple_matchings_at_separated_scales_of_affine_error.md#main) persists with $m_*,T_*=m/m_*$. Forbidding at most $m_*^2/L^6$ pairs per row suffices for the remaining pairs to have the common approximations of 371 at precision $1/E$. Count unused labels toward the upper bound $N$.

**Proof.** By [371](371_common_distance_scales_from_local_bins_and_rank_quantiles.md#main) a positive fraction of all rows are designated with at most $m^2/E$ bad pairs per row. In each choose a good pair from the first and last quarters of its marked entries in horizontal order, possible since each quarter has size $\Omega(m)$. Take common-list approximations $z<z'$ to these endpoints. For true separation $d$ we have $|z'-z-d|\le2d/E$. The interval $[z-(z'-z)/4,z'+(z'-z)/4]$ includes all intermediate marks and has width $W\le2d$, at most twice the original row span. Keep the largest group with the same $z,z'$ among $E^{O(1)}$ choices. Keep only marks inside this interval, still $\Omega(m)$ per row.

Rescale the interval to $[0,1]$ without changing heights. The center line in [370, Section 2](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#geometry) is a translate of the very baseline giving the slope bound. The slope multiplier $W$ gives the first two assertions of (3). Arbitrary affine bands with their vertical half-widths and relative distance approximations are preserved.

Apply [Lemma 1 of 377](377_row_sampling_and_separated_slopes_at_each_label.md#main), retaining at least $J/(TE^{O(1)})$ rows with multiplicity parameters $m,1$. In [Lemma 2 of 377](377_row_sampling_and_separated_slopes_at_each_label.md#directions) we have $P=O(L^{A+7})$. Retain a fraction $\Omega(1/P)$ of rows and $m_*$ representative occurrences in each. This gives the last assertion of (3). Two common entries would give slope difference at most $10(H_i+H_j)$, a contradiction. Deletions only reduce earlier counts and $T_*m_*=m$. The original bad pair bound is $m^2/E\le m_*^2/L^6$ for fixed $A$. $\square$

**Corollary 2.** If the exceptional pair list is not needed, a further sample gives row length $m_1=\lfloor r^a/L^{A+12}\rfloor$, label count $N_1=O(r^{1+a}L^{O(1)})$, and $J_*\ge N_1R^{\eta/3}$. The slope and band conditions persist, and the new multiplicity parameter is $T_1=L^{O(1)}$.

**Proof.** Sample each used label independently with probability $\rho=2m_1/m_*\le1$. Each row expects $2m_1$ entries with $m_1$ at least a fixed positive power of $R$. With probability tending to one all rows have at least $m_1$ entries and the total is at most $2\rho N$. For each original row and $t\le J_*$ use the $t$-th largest height of a previous use as a third coordinate, or $-1$ if absent. The filters of 373 are intersections of three halfspaces, with only $R^{O(1)}$ traces. A binomial tail bound ensures simultaneously that each original trace of size $b$ retains at most $2\rho b+O(L)$ entries. Substituting $b\le C(T_*m_*L^2/t+L)$ permits $T_1=T_*$ with a changed constant. Trimming to $m_1$ cannot increase counts. The comparison of row and label counts follows from (1)–(2). $\square$
