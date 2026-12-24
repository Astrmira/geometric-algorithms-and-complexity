# 1223　所有大室的局部截面费用都能退回真实边界质量

2026-12-24 UTC · [两份平方和](1204_two_second_moments_for_interior_and_window_vertices_and_the_cost_of_very_large_cells.md#moment) · [窗壁占优](1206_a_refined_tail_when_a_large_chamber_has_many_window_vertices_or_few_available_rims.md#main) · [标记比例](1222_the_marked_second_moment_is_linear_in_the_proportion_of_available_labels.md#main) · [English proof](#english)

<a id="main"></a>

## 1　不再留下高边界质量旧格数

沿用 1204 的真实局部表、严格内框、$J$ 轮局部插入、分窗条件化和统一极限。$F$ 是旧单形数，$Y_1=q$ 乘按旧开格计重的实际边界面数。$p=sq$，$r=np$，$U=r^{d-1}+mp^d$。

**定理 1。** 任取小常数 $e>0$，按 1204 次序选参数，每只顶点数 $v>w$ 的末室按旗标单形化，$w\ge1$。对任一 $1\le j\le d-2$，设 $Y'_{j,>w}$ 是这些室产生的局部截面量。则
$$
 \boxed{\displaystyle
 \frac{\mathbb E Y'_{j,>w}}{s^{d-1}}
                     \le \frac{s^{1+e}}w Y_1+B_smp^d .}         \tag{1}
$$
$B_s$ 不依赖禁用阈值 $\theta$。特别地，令 $w=s^{1+\kappa}$，原来 1205 各截面行中来自最大段的 $s^{-\kappa+e}F$ 可以全部改为 $s^{-\kappa+e}Y_1$。1206 式 (4) 中的例外也不必保留。

<a id="red"></a>

## 2　只要有一位未到，就能给顶点着色

给定第一批及母窗 $Q$。按 1206 记 $z_Q$ 为各组成旧格的实际边界面数之和乘 $q$，允许重复。置
$$
   R(Q)=\{i:\text{标号 }i\text{ 有实际边界面进入 }Q^\circ\}.
$$
这份颜色表在母窗内的后续抽样之前固定。由紧性和旧格的相对一般，
$$
         q|R(Q)|\le z_Q,\qquad
         \sum_Q z_Q\le C_d(1+\lceil b^2\rceil)^dY_1 .             \tag{2}
$$
在任一严格内框中，若一全新顶点的某张紧墙来自未实际到达该点的标号 $i$，则 $i\in R(Q)$。事实上，$i$ 的实际部分在它启用时进入了相应环境开格。把其中一点在 $H_i$ 内连向所计顶点，离开原片时经过实际边界面，且两端均在 $Q^\circ$。因此所有这种顶点都由 $v_R$ 覆盖。

取母窗名单数 $N\le D_0/q$，末轮率 $\rho=c_dsq\log(2s)$。对 $N>0$，由 1222 式 (1) 的 $D=d$，
$$
 \begin{aligned}
 \mathbb E\left[\sum_{C\text{ 在 }Q}v(C)v_R(C)\mid\text{第一批}\right]
 &\le C_{d,J}(2+G)^d |R(Q)|\rho
        (1+N\rho)^{d-1}[1+\log(1+N\rho)]^{d-1}\\
 &\le s^{d+e/2} z_Q .
 \end{aligned}                                                    \tag{3}
$$
常数已包括只在本窗条件化的因子二。空名单左端为零。$G,D_0$ 只带 $b$ 的固定次幂，$\beta$ 可先取小，给 (2) 的求和再留余量。颜色不必独立于位置。

<a id="tail"></a>

## 3　逐室分配三类账

在严格内框中分三类，再保持分类取极限。

* 有全新顶点为真实 $d$ 重公共点。按 1204 的真实交计数，此类室的期望个数至多 $B_smp^d$。每只室的输出数有只依赖 $s,d$ 的上界，下一输入每个输出单形的局部量由配额封顶。
* $v_o\ge v/2$，即至少半数顶点紧于框壁。用 1206 式 (2)，每只输出单形至多付 $C_ds z_Q$。再用 1204 式 (1) 的逐窗第二式，$v>w$ 时按 $v\le4v_o^2/w$ 计，合计期望至多 $s^{d+e}Y_1/w$，可预留常数。
* 余下情形有 $v_R\ge v-v_o>v/2$。各室的旗标数有上界 $C_dv$。按 1203 式 (1) 及恢复的开配额，每只输出单形对任一级局部量只付维数常数。由 $v\le2vv_R/w$，用 (3) 再用 (2)，仍只付 $s^{d+e}Y_1/w$ 以内的费用。

各处把 $e$ 先缩小一个固定比例再吸收常数。相加除以 $s^{d-1}$ 得 (1)。不同候选可以取不同的分类，但下一输入在全部候选固定后统一选定，见 1188 和 1203。$\square$

<a id="scope"></a>

## 4　还需消掉哪一项

线性大小的大室填充已经不再将 $F$ 直接送回所有局部截面行。对 $v\in(w,2w]$，若另用至多 $C v L$ 只单形的填充，(1) 右端的第一项只多乘 $L$，真实交常数相应放大。故在 $w>s$ 处，可动用的规模因子约为 $w/s$。一直取 1219 中 $x$ 略大于 $w/s$，其规模因子却约为 $(w/s)^{a-1}$。两者不能视作相等。

<a id="english"></a>

## English proof

Before the local rounds of a parent $Q$, mark precisely the labels having a physical rim in its interior. A new vertex missed by an incident input simplex must be marked, by joining it to an actual activation witness inside the parent. The marked estimate of Note 1222 gives (3), including the conditional success cost. The sum of the parent rim bounds is controlled by (2).

A true all-new vertex pays for its whole chamber as an external term. For wall-dominated chambers combine the wall second moment with the cap $C_ds z_Q$ per output simplex. In all remaining chambers at least half the vertices are marked. Use $v\le 2vv_R/w$ and the constant local cap per flag simplex. This proves (1), including parents previously excluded by the high-rim threshold.
