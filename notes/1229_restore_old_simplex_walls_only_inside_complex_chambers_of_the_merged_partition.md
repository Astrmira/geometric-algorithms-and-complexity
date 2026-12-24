# 1229　第二种放大，只在复杂室内恢复旧单形的分界

2026-12-24 UTC · [合并森林](1156_erasing_old_seams_and_counting_actual_line_segments_in_every_fixed_dimension.md#construction) · [补抽与总数](1157_paying_for_all_local_arrangement_vertices_before_the_final_simplicial_fill.md#main) · [旧接缝估计](1226_two_elementary_arrangement_estimates_for_the_two_scale_cutting_argument.md#seam) · [两个归纳量](1227_one_rim_measure_and_two_contact_counts_in_a_single_old_simplex.md#main) · [English proof](#english)

<a id="main"></a>

## 1　目标和参数

沿用 1227 的记号。给定 $d\ge3$，有仅依赖 $d$ 的 $\beta_0>0$，使每个充分大的固定 $s$ 都可以做到
$$
 \boxed{\displaystyle
    \frac{\mathbb E F'}{s^{d-1}}\le
             s^{-\beta_0}F+B_s(Y+U).}                            \tag{1}
$$
下一篇将证明**同一个输出**的边界量至多放大一项多对数，且不产生来自 $F$ 的项。本篇先证明 (1)。

固定
$$
 \beta=1/(1000d^3),\quad b=s^\beta,\quad
 H=\lceil b^2\rceil,\quad D=\lceil b^{d+1}\rceil,\quad
 G=D(d+1+H),\quad \beta_0=\beta/2 .
$$
记 $\ell=\log(2s)$。另有一个阈值 $0<\theta\le1$，在 $s$ 之后选取。未注明的 $B_s$ 在选定 $\theta$ 前均可取与之无关，最后允许把 $\theta^{-1}$ 吸收。

<a id="merge"></a>

## 2　第一批及合并后在旧格上看到的部分

按 1156 以 $bq$ 全局独立抽标号。凡有入样边界面碰闭旧格、实际样本数超过 $H$ 或 $x_P>\theta$，冻结该旧格，不切也不与别格合并。其余称可用格。只用实际进入的入样标号切开可用格。全都是完整支撑截面。按 1156 的严格包含规则删面，用单位点权在森林中断开，使每只母窗 $Q$ 来自至多 $D$ 个小格。冻结旧格另各作一窗。每窗至多 $G$ 张面，实际名单长至多 $2D/q$，$\mathbb E\#\{Q\}\le C_d b^d F$。1226 式 (3) 适用。

**引理 1。** 任一可用 $P$ 与 $Q$ 若有公共开点，则 $P\cap Q$ 恰为一只来自 $P$ 的第一批闭小格。给定 $P$，这些交块与它的第一批小格一一对应。

**证明。** 不能有同一 $P$ 的两个不同小格在同一合并体中。否则在连接两者的树路上最后才删一条指定边。由 1142 和 1156 的任意子集凸合并性质，删边前的两侧凸并恰在该边对应的旧分界面上相接。取两小格各一个开点相连，整段在 $P^\circ$，却必须穿过一张旧分界面，矛盾。其余来自不同旧格的闭小格均不遇 $P^\circ$。再由公共开点处向闭交中的任一点插值，得所述闭交等式。$\square$

<a id="second"></a>

## 3　第二批、例外窗和恢复规则

在每只 $Q$ 按 1157 在实际进入 $Q^\circ$ 的名单上用率 $\rho=c_d p\ell$ 独立补抽，完整延长入样支撑。取 $p$ 充分小使 $\rho\le1$。按每窗成功率至少 $1/2$ 的配额与大小条件分别筛选。为便于分析，可对全部标号预备同率的独立指示，不在名单上的指示不会切任何格。窗间可以独立。

对来自可用格的 $Q$，记 $\mathcal P(Q)$ 为它的组成旧单形表，置
$$
           z_Q=\sum_{P\in\mathcal P(Q)}x_P\le D\theta,\qquad
              \sum_Q z_Q\le C_d(1+H)^dY .                        \tag{2}
$$
若第二批的预备指示中，有一位在某只组成旧单形内有真实边界面并入样，称为例外窗。即使它不在 $Q$ 的实际名单上，也列为例外。条件于第一批，其概率至多 $2\rho z_Q/q$。其余可用窗称为普通窗。在普通窗，第二批每一张实际使用的墙在 $Q$ 内都是完整的真实截面。否则从实际点连向虚点可得一张原边界面遇到开窗。它会碰某一组成旧格的闭包，由相对一般必进该旧开格。

按 1157 用严格一般内框逼近 $Q$。给定第一批，可先固定同一列内框对全部第二批结果取一般位置。对每份结果固定子列，使每只原框末室 $C$ 的对应简单室顶点数 $\widehat v$ 稳定。确实一个开符号对应唯一一室，非空开部最终保留。约束有限，定数子列存在。采用以下规则。

1. 冻结窗 $Q=P$ 直接在原旧单形内用第二批完整排列的旗标划分。
2. 例外窗及普通窗中 $\widehat v\le s^{1/2}$ 的室，用内框旗标划分的极限，每室至多 $C_d\widehat v$ 只单形。例外窗也允许对所有更大的室照此处理。
3. 仅对普通窗中 $\widehat v>s^{1/2}$ 的室 $C$，沿原来的 $P$ 全部切回，分别对每只满维 $C\cap P$ 作旗标划分。

在第 3 项，$C\cap P$ 是旧单形由当前输入支撑切成的简单格，见引理 1 和下一篇第 1 节。其顶点数至多 $C_d\widehat v$。事实上把内框的简单室加上 $P$ 的 $d+1$ 道约束。每个所得顶点来自简单室一张最小面，在该面仿射包内由常数道附加紧约束唯一确定。简单室的面数合计至多 $2^d\widehat v$。交块有公共开点时逼近收敛，用逐点唯一暴露的线性函数，极限顶点数不增加。因此每只大室最多多付 $C_dD\widehat v$。全部开输出仍在第二批的开室中，故满足半配额。固定有限结果后才取共同下一输入，恢复全配额。

<a id="cost"></a>

## 4　计算总数

若暂时全部按每室 $C_d\widehat v$ 付费，1157 第 3 节和 1226 式 (3) 给
$$
 \begin{split}
 \mathbb E\sum\widehat v\ \le C_d\big[
     (s\ell)^{d-2} b^{4d^2}
    +(s\ell)^{d-1}(1+\log b)^{d-2}/b\big]F\\
              {}+B_s((1+\theta^{-1})Y+U).
 \end{split}                                                       \tag{3}
$$
冻结窗直接用原框。为说明最后一项，至少一位为部分标号的支撑交按 $B_s q$ 乘以进入该窗的边界面数计费，合计用 (2) 及冻结旧格的 $x_P$。其余在框壁上的 $d-1$ 元交只有真实交线的至多两个端点，按 1226 式 (3) 支付。框内真实 $d$ 元交按 $m$ 支付。只用至多 $d-2$ 位标号的顶点按选墙数给第一项。上述上界对每列严格内框一致。可在所有第二批结果上取共同子列，或直接用原框身份表中的逐样本上界。

计算第 3 项恢复的额外代价。普通窗中有内框内部顶点时，其 $d$ 位全部实际到达。整个室可用 $B_smp^d$ 一并支付，因为每一真实交点最多在一个开母窗内，给定第一批后联合概率至多 $2\rho^d$，各窗成品大小有统一界。剩余室的顶点全紧于内框壁，故
$$
    {\bf1}_{\widehat v>s^{1/2}}\widehat v
               \le s^{-1/2}\widehat v\,\widehat v_o .
$$
不必在这些室上单独条件化。对全部室用 1226 第一式，计入逐窗成功因子二、$D$ 倍恢复和窗数期望，得到
$$
   C_d D b^d s^{-1/2}(2+G)^d
           (1+2D c_d s\ell)^{d-1}\log^{d-1}(2+2D c_d s\ell)
               F
   \le C'_d s^{d-1-1/2}b^{5d^2}\ell^{3d}F .                       \tag{4}
$$
固定的支撑表和内框保证 (4) 在同一有限实验上求期望。由 $\beta=1/(1000d^3)$，(3)、(4) 除以 $s^{d-1}$ 后 $F$ 的系数合计不超过 $s^{-\beta/2}$，只须 $s$ 充分大。选定 $\theta$ 后即为 (1)。$\square$

<a id="english"></a>

## English proof

Freeze high-rim parents as well as those already excluded by Note 1156. Erase the eligible seams and prune the forest. A merged window meets any old open simplex in at most one first-sample cell, since a tree edge separating two such cells would put an old seam inside that simplex.

Use the second quota sample in each window, with dummy indicators for other labels. A nonfrozen window is exceptional if the second sample includes a label with a rim in any constituent old simplex. In ordinary windows every used support is real throughout its section. Restore old simplex boundaries only in ordinary chambers above $s^{1/2}$ vertices in their simple inner approximation. Each restored piece is simple and costs at most a constant times this vertex count.

The ordinary vertex budget is (3). Pay for chambers with a genuine interior vertex separately. Otherwise the extra cost of restoration is bounded by $D s^{-1/2}$ times the mixed wall product. Its expectation is (4). The resulting power saving in (1) is independent of the final choice of the rim threshold.
