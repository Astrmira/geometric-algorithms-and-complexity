# 1205　多轮后除单点外，只有直线这一列还可能放大低级截面量

2026-12-24 UTC · [正侧递归](1191_a_dimension_dependent_tradeoff_for_simultaneous_expected_flat_visits_and_size.md#main) · [本格标号](1203_using_only_local_active_labels_and_paying_quadratically_for_new_flags_at_merged_seams.md#loss) · [两份平方和](1204_two_second_moments_for_interior_and_window_vertices_and_the_cost_of_very_large_cells.md#tail) · [English proof](#english)

<a id="main"></a>

## 1　一次放大时不再把所有跨级项都写成任意常数

固定 $d\ge6$，记 $a=\lfloor d/2\rfloor$。取
$$
 0<\kappa<1/(4a),\quad 0<e<\kappa/100,\quad
                     \gamma=(a-1)\kappa+e .
$$
仍用 1204 的 $Y_j$，记 $Y_* = Y_{d-2}$ 为直线量，$Y=\sum_{i=1}^{d-2}Y_i$。为了给常数和固定对数次幂留余量，在 1204 的估计中用 $e/10$ 代 $e$，$J$ 足够大，$\beta$ 充分小。保留禁用阈值 $\theta$。

**定理 1。** 有同一份抽样及填充使下面各式成立。$U=r^{d-1}+mp^d$，$B_s$ 可变但与 $\theta$ 无关，$\xi>0$ 只依赖已选的固定参数。
$$
\begin{aligned}
 \frac{\mathbb E F'}{s^{d-1}}
   &\le o(1)F+s^{2e}(s^\gamma Y+\theta^{-1}Y_1)+B_s U ,\\
 \frac{\mathbb E Y'_*}{s^{d-1}}
   &\le s^{-\xi}Y_*+(s^{-\kappa+e}+B_s\theta^2)F+B_sU ,\\
 \frac{\mathbb E Y'_j}{s^{d-1}}
   &\le s^{-\xi}\sum_{i=j}^{d-3}Y_i
          +s^{\kappa+\gamma+e}Y_*
          +(s^{-\kappa+e}+B_s\theta^2)F+B_sU
                                      \qquad (1\le j\le d-3).
\end{aligned}                                                     \tag{1}
$$
这里的期望可读作对逐结果、适用于充分近下一输入的上界求期望。不同开格在同一行的到访可相加。定理没有宣称这些系数已足以同时收缩。

<a id="fill"></a>

## 2　三段填充

每只末轮简单室只使用下列一种方法。

* 若 $v\le s^{1/2}$，按旗标直接切。
* 若 $s^{1/2}<v\le s^{1+\kappa}$，在 1191 中取 $x=s^\zeta\max(1,v/s)$。先取 $0<\zeta\ll e/a$，再取足够小的 $\eta>0$，使
$$
           (a-1)\zeta+\eta(\kappa+\zeta)<e/2,\qquad
                            \eta(\kappa+\zeta)<\zeta/2 .
$$
  只用该文前两行的逐份界。大小至多 $C v s^\gamma$，每条直线至多 $C s^{1-\zeta/2}$ 次。任取一列即可。对其余维数直接用大小，至多 $C s^{1+\kappa+\gamma}$。这对所有截面成立，包括被新支撑切开的截面。
* 若 $v>s^{1+\kappa}$，直接按旗标切。只对这部分使用 1204 式 (7)，对所有局部截面量的贡献按输出数封顶，不再乘任意截面的最坏到访数。

由 $\gamma<1/2$，第一行现在是 1204 式 (6)。最大阈值段的局部表费用除以 $s^{d-1}$ 以后至多 $s^{-\kappa+e}F$。

<a id="labels"></a>

## 3　保留入样概率的次数

对每只旧单形 $P$ 建 1203 的支撑表。对任意 $b_0\le d$ 个不同指定标号，成立
$$
       \Pr\{\text{全部记入}\}\ \le\
                      s^{e/2}\,(sq)^{b_0}.                     \tag{2}
$$
空表时用一。具体地，先指定哪些标号用第一批，每位至多付 $bq$。给定第一批，重叠母窗数至多 $C_d(1+\lceil b^2\rceil)^d$。对其余每位指定一个母窗，按 1201 的联合上界及窗间独立性，每组 $t$ 位至多付 $2(J\rho)^t$。所有指定方法只多维数常数及 $b$ 的固定幂。先取 $\beta$ 足够小，再取 $s$ 大，将这些幂及 $\log(2s)^d$ 吸收在 (2) 中。支持名单依赖于此前位置不影响此上界。

<a id="table"></a>

## 4　读出每一列

取 $k=d-1-j$，按 1203 排除两类漏记，其费用归入 $B_s\theta^2F$。用 1155 式 (4) 逐次增加实际用到的支撑。来自 $i=j+b_0$ 的旧截面项，先前权重为 $q^i$，新权重为 $p^j$。故按 (2) 及维数重数，在乘室内穿越数之前，其费用至多
$$
                         C_d s^{i+e/2}Y_i .                      \tag{3}
$$
这里 $i$ 决定旧截面维数，$j$ 决定需要使用的**新**穿越界，不能混用这两种维数。若 $i=d-1$，按 1203 式 (1) 的单点界收入 $B_sU$。

对 $j\le d-3$，若 $i\le d-3$，把前两段的总数界乘入，除以 $s^{d-1}$ 后至多 $C_d s^{-1+\kappa+\gamma+e/2}Y_i$，严格省幂。若 $i=d-2$，同一计算只给 $s^{\kappa+\gamma+e}Y_*$。对 $j=d-2$，只有 $i=d-2$ 一项需要保留，且 $b_0=0$，无需 (2) 中的损失。此时乘直线穿越界后至多 $C_d s^{-\zeta/2}Y_*$。用共同的较小正数 $\xi$ 吸收常数即得 (1)。

所有候选内框可按 1203 第 4 节预先取极限。对于每种有限结果，单形的配额由 1201 给出；把 $p$ 的常数上限取充分小，再用 1158 第 4 节的闭接触计数，下一份充分近的相对一般输入恢复 $1/p$ 配额。故最高阈值段的直接封顶合法。$\square$

<a id="gap"></a>

## 5　尚未得到的收缩

即使在截面各行中暂时删去 $B_s\theta^2F$ 和全部常数，对一个低级行和直线行，当前上界表仍有如下两项。
$$
      F\ \longrightarrow\ Y'_* :\ s^{-\kappa+e},
      \qquad
      Y_*\ \longrightarrow\ Y'_j :\ s^{\kappa+\gamma+e}.
$$
因此只靠调节权重不能把表中所有系数都变小。这里的相乘得到的是**现有上界**的损失，不能解释为真实算子或原问题的下界。若使用全局截面，第一项无法直接按输出数封顶。若只使用局部截面，就需进一步分开这些项出现的条件。

<a id="english"></a>

## English proof

Use flags for cells up to $s^{1/2}$ vertices. Up to $s^{1+\kappa}$ vertices use the deterministic size and line bounds of Note 1191 at $x=s^\zeta\max(1,v/s)$. Above this second threshold use flags and cap the cost of the active lists by the number of output simplices. Note 1204 gives the first row and the term $s^{-\kappa+e}F$.

With at most $d$ specified labels, the recorded-support probability is (2). A column of index $i$ therefore costs (3) before filling. Every column through $d-3$ saves a power after division by $s^{d-1}$, even with the full size of a medium cell. The last point column is external. In the line column the line row saves a power, but lower rows have the factor displayed in (1). This identifies two interacting terms that the current estimates alone do not absorb.
