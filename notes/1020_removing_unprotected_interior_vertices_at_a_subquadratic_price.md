# 1020　把红内点压到可选比例，抬升费用对倒比例严格低于平方

2026-12-23 UTC · [初始红图](985_a_priced_continuous_separator_on_the_unpunctured_true_atlases.md#main) · [实际试验](1019_unbounded_star_levels_and_a_sampled_test_on_the_original_red_mesh.md#test) · [同时选高](381_removing_lower_vertices_without_creating_tilted_maxima.md#min) · [少一阶](1005_one_less_local_power_after_charging_the_real_common_points_globally.md#local) · [English proof](#english)

<a id="main"></a>

## 1　去点和实际切割一起做

在 985 的上图册或翻转的下图册内取预先给定的分支。也可以先取带边界的红子曲面，要求初始红网相合，沿其边界红边真上界凹，每个分支有边界。记红三角形数为 $M$，边界小边数为 $P$，第一 Betti 数为 $\beta$。指定 $z$ 个内点，包括全部可能的严格峰。要求红三角形共边图有 1017 所用的固定参数分隔，例如各分支亏格一致有界。名单权 $c_T$ 及总期望见 1019 式 (1)。分支及适用条件可以在看完原图册后检查，额外试验尚未进行。

**定理 1。** 对任意 $0<\lambda\le1/4$，存在统一的 $\eta>0$ 和抬升方案，得到新下层 $\widetilde a$，满足
$$
 \begin{gathered}
       a\le\widetilde a\le U,\qquad
       \widetilde a\text{ 的内部严格峰都在原指定集内},\\
       \#\{\text{新红三角形}\}
          \le C\left(1+P+\beta+z+\lambda\sum_T c_T\right).        \tag{1}
 \end{gathered}
$$
新网只用旧顶点。全部抬出的正体积可按原配额切成四面体并避开 $L$，总期望数为
$$
                           \boxed{O(N\lambda^{-2+\eta}).}         \tag{2}
$$
$N=r^2+mp^3$，$\eta$ 与 $\lambda,n,r$ 无关。若无须动手就已满足 (1)，可直接停。至少做过一轮的分支可在外边界各红顶点取 $U$。全图册原来边界等高时仍等高。每个子曲面单独抬升时只对其自身保证连续性，不主张任意切开的两个子曲面都能按不同停法接回。

由 1019 的指数矩，(1) 最后一项期望为 $O(\lambda N)$。本篇可同时对一批内点不交的原红分支操作，常数项按非空分支收取，已由边界数支付。**只有已经抬出的部分**计入 (2)。当原来的 $P+\beta$ 已经与 $N$ 同阶，(1) 并不给出整个原问题所需的规模递降。

<a id="protect"></a>

## 2　保护三角形，不固定新峰

先按 1019 取 $W$。若 $I(T)\cap W\ne\varnothing$ 就把整只原三角形 $T$ 标出，标出的数量为 $D$。于是
$$
           \mathbb E_W D\le\lambda\sum_T c_T.
$$
条件于原资料，限制到 $D\le 2\lambda\sum_T c_T$ 的事件。这一事件概率至少一半，右侧为零时概率为一。下文所有上界先在原试验下对不满足条件者仍执行同一操作，最后限制至此事件只须乘二。

不移除标出三角形的任何顶点。**仍允许这些顶点的高度参与全图的最小化**，不把它们加入指定峰。按 381 的独立删星法，标出三角形始终单独是一片，投影不变。选度数至多固定 $b$、两两不共三角形的可删内点。只要当前三角形数 $m$ 大于 $C_0(P+\beta+z+D+1)$，可以让这一组大小至少 $c_0 m$。确实，把每个边界圈分段后，若有 $i$ 个内点、$t$ 个分支，欧拉公式给 $m=2i+P+2\beta-2t$。故可删内点数至少为 $m/3$，取 $C_0$ 足够大即可。全部顶点度之和按三角形角数计至多 $3m$，先去掉高于固定大常数的，再在余下者中贪心，就保留固定比例。可删内点有完整投影星，381 适用。每删一内点，按同一欧拉公式少两只三角形。第一轮开始后，参与第 $j$ 轮的规模至多 $M\rho^j$，$0<\rho<1$ 固定，轮次从零起算。停下即得 (1)。每次按原指定集用 381 都不添新峰。

标出三角形上的所有历次高度变化，最后统一用初末两个仿射图间的柱体填充。每次只升不降，相邻角同高，故这样合并不与其他正体积重叠。在该原三角形上只需一份 $c_T$，由 997 对单三角形的情形可得。每只未标出的新三角形的正面积原重叠只含未标出的三角形。由 997，下面每只新体的开内部自动避开 $W$。

<a id="rate"></a>

## 3　把试验率显式带入

对全部未标出部分，1019 的证明可以统一应用于权 $\lambda\mu_i$。其条件均值恰为 $q_i$，实际权至多一。节点平均迹数和质量都可用原 $c_T$ 支付，常数与 $\lambda$ 无关。故对任意固定 $t\ge1$，
$$
    \mathbb E\sum_{\sigma\ {\rm 未标出}}
                     (1+\lambda w_\sigma)^t=O_t(N).               \tag{3}
$$
这里求和指局部补切以前的几何四面体，(2) 以前还要省去一个小幂。

另有一份与 $\lambda$ 无关的低阶矩。某轮每只新三角形最多遇到 $B^{j+1}$ 只旧红三角形，反向重数也至多 $B^{j+1}$，$B>1$ 固定，取足够大时计入一步中所有交叠小体的重数。由 997 及 1019 式 (1) 的名单预算，每轮有
$$
          \mathbb E\sum_{\sigma\ {\rm 本轮}} (1+w_\sigma)
                                      \le C B^{j+1}N .
$$
与本轮期望只数 $O(N\rho^j)$ 插值，可取固定 $0<\xi<1$ 使 $\rho^{1-\xi}B^\xi<1$，得
$$
                \mathbb E\sum_\sigma(1+w_\sigma)^\xi=O(N).        \tag{4}
$$
标出部分合并后的一次费用也满足 (3)、(4)。取 $t=4$，令 $s=2+\xi/8$。由两式在含期望的计数测度上再插值，
$$
 \mathbb E\sum_\sigma(1+w_\sigma)^s
      \le C N\lambda^{-4(s-\xi)/(4-\xi)} .
$$
指数 $4(s-\xi)/(4-\xi)<2$。由 1005，局部补切只需这份 $s>2$ 的矩，还需一次真实三重交的全局项 $O(N)$。这给出 (2)。全程限制到第 2 节的事件只乘常数。最后给定原资料可选满足 (1) 且费用不超过条件平均的实现。$\square$

<a id="english"></a>

## English proof

Take the original red complex with the bounded-parameter separators of Note 1017, for instance bounded genus per component, allowing any number of holes. Independently test label $i$ at rate $\lambda\mu_i$. Protect each original triangle whose list sees a test. Their expected count is at most $\lambda\sum c_T$. Restrict at the end to at most twice this bound, costing a factor of at most two.

Never remove a protected vertex, but let it change height in the joint minimization of Note 381. It need not become a specified peak. Whenever the remaining mesh size exceeds a large constant times boundary size, first Betti number, specified peaks, protected count and one, Euler's formula gives a linear number of removable interior vertices. A degree cutoff and greedy selection provide an independent set of linear size. Remove them by Note 381. The mesh shrinks geometrically and stops with (1). Each protected triangle stays intact. Combine all its changes into a single prism, paid by its original list.

All remaining lifted pieces miss the test in their open interiors by Note 997. Apply Note 1019 with weights $\lambda\mu_i$ to obtain (3) uniformly in $\lambda$. Independently the original list inclusion gives total first moment at level $j$ at most $CB^{j+1}N$ via the exponential bound on overlap multiplicities. Interpolation with the geometrically decreasing counts gives a fixed positive moment $\xi<1$ at the target cost, (4). Interpolating this with the fourth scaled moment at $s=2+\xi/8$ gives a power $4(s-\xi)/(4-\xi)<2$ of the reciprocal test rate. The local cutting of Note 1005 then proves (2). Only the lifted volume is paid. Boundary and homology terms remain in the size of the residual mesh.
