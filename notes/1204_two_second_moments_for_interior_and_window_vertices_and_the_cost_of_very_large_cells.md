# 1204　窗上与窗内的两份平方和，分开支付复杂室

2026-12-24 UTC · [合并](1156_erasing_old_seams_and_counting_actual_line_segments_in_every_fixed_dimension.md#main) · [多轮平方和](1200_the_second_moment_of_local_arrangements_after_successive_random_samples_in_any_trace_dimension.md#main) · [一阶费用](1202_a_local_first_moment_with_the_actual_line_count_and_the_rim_count_separated.md#main) · [局部截面](1203_using_only_local_active_labels_and_paying_quadratically_for_new_flags_at_merged_seams.md#local) · [English proof](#english)

<a id="setup"></a>

## 1　一个放大步骤

用 1203 的局部表及禁用阈值 $\theta$。旧单形数为 $F$，开配额 $1/q$，$u=nq\ge1$。令 $p=sq$，$r=np$，$b=s^\beta$。先按 1156、1203 得到 $\mathcal Q$。每只 $Q$ 有至多 $G=C_d b^{d+3}$ 张旧面，进入开部的原片数至多 $D_0/q$，$D_0=2\lceil b^{d+1}\rceil$。取严格一般位置内框逼近。在每个内框中用 1202 的 $J$ 轮局部插入，按 1201 条件化，终轮概率 $\rho=c_d p\log(2s)\le1$。窗间分别筛选，末尾按 1203 第 4 节取极限。下列 $v(C)$ 等均在严格内框中计算。

对 $Q$ 将 $q$ 乘以进入 $Q^\circ$ 的实际边界面数，记为 $x_Q$。这里同一 $\theta$ 可小到任意程度。固定小量 $e>0$，以下先取 $J$ 使 $1/J<e/10$，再取 $\beta>0$ 充分小，最后取 $s$ 充分大。各式中 $s^e$ 可吸收仅依赖 $d,J$ 的常数、固定对数次幂以及出现的有限次 $b$ 幂。$B_s$ 与 $\theta$ 无关。

<a id="moment"></a>

## 2　两份平方和

记 $v_o(C)$ 为至少紧一张内框墙的顶点数，$v_n(C)=v(C)-v_o(C)$。有
$$
  \boxed{\mathbb E\sum_{Q,C} v(C)^2\le s^{d+e} F,\qquad
         \mathbb E\sum_{Q,C} v_o(C)^2\le s^{d-1+e} F.}          \tag{1}
$$
第一式按 1200、1201 逐窗计，乘入 $\mathbb E|\mathcal Q|\le C_d b^d F$。注意此时只对**同窗内**的入样做一次成功条件化，不取所有窗同时成功的概率倒数。

第二式要在固定窗壁上看 1200 的证明。先取该壁在其支撑上的相对内点区域作为根窗，维数 $d-1$。决定启用名单仍在环境开格中进行。每个壁面开块都有唯一内侧环境格。若一道启用支撑不进入该壁面开块，不改变其细分。壁面上产生的所有紧等式仍横截。1199 中把标号送回母窗时，实际进入的是环境开格，因而它在上轮仍然可以启用。1200 第 2 节删去过去未被抽中的标号同样有效。故该壁上的顶点平方和可用 (1) 第一式的逐窗论证降一维计算。每个紧旧墙的顶点在相应壁面格中也是顶点，由 Cauchy 不等式至多付 $G^2$ 倍，仍可吸收。该论证没有要求未进入壁面的真片在壁面内有非空迹。

因此令 $w\ge1$，立即有
$$
 \begin{aligned}
   \mathbb E\sum_{v>w}v&\le s^{d+e}F/w,\\
   \mathbb E\sum_{v>w,\ v_o\ge v/2} v&\le 4s^{d-1+e} F/w.
 \end{aligned}                                                    \tag{2}
$$
特别是第二行涵盖了含少量全新顶点的室。

<a id="first"></a>

## 3　同时保留一阶费用

第一轮合并时，对本身来自禁用旧格的 $Q$ 直接按该旧格的 $x_P$ 计价。其余组成格只使用了本格内实际进入的第一批支撑。原边界面每多遇一个小格，按 1155 式 (3) 取一次本格启用的支撑子表。其标号全在该格的实际名单，若母标号也入样且边界面进入，则此格正是禁用的。由此
$$
               \mathbb E\sum_Q x_Q
              \le C_d\sum_{i=1}^{d-1} b^{i-1}Y_i .              \tag{3}
$$
这里并未在合并之后另把远处标号都加入旧截面表。开合并体内一个被测边界面有相对开片避开旧墙。若该边界面完全在某道新墙上，则这道墙的标号必须为母标号，一般位置及禁用已排除。

置 $Y=\sum_{i=1}^{d-2}Y_i$，$U=r^{d-1}+mp^d$。由 1202 第 3 节的计数及 (3)，只数全新顶点有
$$
                 \mathbb E\sum v_n\le s^{d-1+e}Y+B_s U.          \tag{4}
$$
其中 $d$ 个真实标号的公共点只在一只开窗内，边界上的这类点不计作全新内点。计全部顶点时按 1202 式 (1) 和 1156 的真实交段估计，得到
$$
    \mathbb E\sum v
       \le o(s^{d-1})F+s^{d-1+e}(Y+\theta^{-1}Y_1)+B_sU .       \tag{5}
$$
具体地，$F$ 的两项至多为
$$
       C_{d,J}\big(s^{d-2}\log^d(2s)b^{4d^2}
                     +s^{d-1}\log^{d-1}(2s)/b\big)F .
$$
因此不能先将 $1/b$ 吸收到一个正幂损失中再要求收缩。式 (4) 没有 $\theta^{-1}$，因为那一项只用于真实交段。$\square$

<a id="tail"></a>

## 4　只在大室上增加开销

若 $v\le s^\alpha$ 时每室花 $O_d(v)$，其余室至多花 $O_d(vs^\gamma)$，其中 $\alpha>\gamma\ge0$，则先取 $e<\alpha-\gamma$，由 (2)、(4)、(5) 有
$$
    \mathbb E F'\le o(s^{d-1})F+
       C_d s^{d-1+e}\big(s^\gamma Y+\theta^{-1}Y_1\big)+B'_s U . \tag{6}
$$
在 $v_o\ge v/2$ 的额外费用按 (2) 第二行付，在 $v_o<v/2$ 的情形用 $v<2v_n$。对 $v>s^{1+\kappa}$ 的所有室若只按旗标切开，每只单形产生的任一固定级**局部**截面量至多为维数常数，前提是下一份输入已经恢复 $1/p$ 配额。于是来自这些室的每级局部量至多
$$
                  C_d s^{d-1+e-\kappa}F                         \tag{7}
$$
（按期望）。这节没有为 (7) 乘上递推权重。权重的增长仍须另算。

<a id="english"></a>

## English proof

After merging and local sampling, apply Note 1200 in each window. For the second bound in (1), restrict to a designated window facet. Its open pieces have unique interior-side owners. Activation still takes place in the ambient cells. The promotion and exclusion arguments work there without requiring any actual input trace on the facet. The two tail estimates follow by division.

Rim visits during the initial merge are counted using active labels only, giving (3). The interior term in Note 1202 then gives (4), while actual segment visits and the lower-order terms give (5). For cells above $s^\alpha$, a multiplicative cost $s^\gamma$ with $\gamma<\alpha$ can be paid separately on the two vertex types. Equation (7) is an unweighted estimate for the local flags on the largest cells.
