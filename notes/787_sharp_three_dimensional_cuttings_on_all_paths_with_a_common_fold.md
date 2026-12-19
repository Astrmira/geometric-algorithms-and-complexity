# 787　有公共折线的整条路径达到三维目标阶

2026-12-19 · [English proof](#english) · [原界](745_the_opposite_blue_side_is_free_on_paths_with_a_common_fold.md#main) · [两棵树](719_an_arbitrary_path_bound_charging_only_reused_extremal_columns.md#steps) · [直接侧](776_no_reuse_charge_at_a_direct_witness_of_the_opposite_extreme.md#trees) · [横切后的费用](781_exponential_prices_and_terminal_selection_after_transverse_refinement.md#main) · [两张先验表](782_two_independent_reserves_and_direct_signals_at_corners.md#prices) · [扩宽内部](785_which_roof_marks_force_a_signal_inside_the_expanded_run.md#inside) · [两条横侧](786_the_opposite_extreme_on_a_run_with_two_transverse_sides.md#main) · [有限复算](#check)

<a id="main"></a>

## 1　结论

考虑三维的 $n$ 张三角形及其 $m$ 个三重交，取 $1\le r\le n$，$p=r/n$，$N=r^2+mp^3$。用 611 的一般位置、612 的抽样、779–782 的附加选择。在最终分割 $\mathcal Q_3$ 上，对上、下端分别取 673 的整条路径分支。这要求每个中间长列的两次相邻分别在两条红侧上。再要求整条路径有一道共同的严格内部折线，记所取的全部路径为 $\mathcal P$。允许两个端点独立反复折返，允许任意并列和包含。单只长列也符合条件。

**定理 1。** 将 631 的全部中间部分及 $\mathcal P$ 的全部余层分成四面体，能做到开内部两两不交，开内部不遇 $L$，每只开内部遇到的原输入数至多为 $1/p$，四面体总数的期望为
$$
                  \boxed{O(r^2+mp^3).}                            \tag{1}
$$
确切地，每条路径直接对原长列用 711 的两棵中位树。对上树节点 $X$，记共同区间为 $[s_X,t_X)$，$s_X=\max_{i\in X}a_i$，$t_X=\min_{i\in X}b_i$。下树对调两端。从 $t_X$ 读向 $s_X$。记 $\omega$ 为 630 的非真面接触权，$x_X$ 为 719 中原边项。则对全高四角图有
$$
             \boxed{\displaystyle
        \mathbb E\sum_X \exp\!\left(c\big(x_X+
                    \omega(s_X)+\omega(V_X(s_X,t_X))\big)\right)
                    = O(N) }                                     \tag{2}
$$
其中 $c>0$ 绝对。每个树节点只算一次。无须对标识 $s_X$ 的列可被多少个节点同时使用加任何限制。

这里在**输出分割**上认路径，计数没有条件于输出具有某种形状。若所有剩余分支都满足上述条件，式 (1) 就给出整个三维切割所需的界。尚未证明这一分割总有该性质。

<a id="proof"></a>

## 2　证明

固定一棵树和一端的方向。写 $s=s_X,t=t_X$。按 $b_i=t$ 的列数在 $[2^j,2^{j+1})$ 分档。第一，每档节点数期望 $O(2^{-j}N)$。第二，各档各道真交线上的起步区间，包括 741 的两条扩宽，都有统一的重数界。前者用中位取走后同一列参与的并列数至少减半，后者按 745 第 2 节。两头的 $t$ 在对岸均是端线。确实，若相邻列在此齐平，取它自己的端线。否则这道墙在紧邻 $t$ 的一行上外露，取对岸单格。641 的整排延续给出一直通过 $s$ 的截线。在混合排借用直接侧，其他依 782 的约定。能作这个选择是因为 782 的两张先验表在同一条实际截线上起步。

用 741 式 (1)，把一张图的费用分给下列各项。

* $x_X$ 用 712 的一次嵌套检验，两岸的逐项保持用 781、782。所借两格的 $p u_Q$ 和 $\omega(\widehat t)$ 由 782 第 4 节逐起步计。
* 实际红弦名单差和负起步用 775、782。这些连同第一项已经足以控制 $\omega(s)$。
* 剩下两道红弦上共同出现的正起步权。若任一达到 $s$ 的列有直接红侧，用 785 第 3 节及 776 的内线。若所有达到 $s$ 的列都用两条横侧，恰是 786 定理 1。两类均给逐档期望 $O(N)$ 的指数和。

这里每种条件实验只取给定先验表后有统一指数矩的量。两种余量所给的价格分别求和，最后用凸性合并，未要求它们条件独立。写 $Z_X$ 为 (2) 指数中的三项之和。取足够小的 $c$，前述估计对 $2c$ 成立。故
$$
 \mathbb E\sum_{X\text{ 在第 }j\text{ 档}} e^{cZ_X}
 \le \left(\mathbb E\#\{X\text{ 在第 }j\text{ 档}\}\right)^{1/2}
      \left(\mathbb E\sum_{X\text{ 在第 }j\text{ 档}}e^{2cZ_X}\right)^{1/2}
 =O(2^{-j/2}N).
$$
加总两向各档和上、下端得 (2)。

每个新行段包括根的公共带，在整路径上均为极大行，恰好计入一次。用 776 第 5 节的外露行估计取得各批新图。它只用到 781、782 保留的 630–633 及两岸单格的读取。公共折线两边共用根的同一张全高图。接批、红拆、止列改端和在公共折线处的裁开按 719 第 3 节，每次只收常数份图及原边项的立方，每份使用次数有界。用 (2) 及 781 的中间部分估计得 (1)。$\square$

<a id="check"></a>

## 3　有限复算

运行[有理数程序](../experiments/verify_transverse_probes_and_short_traces.py)。

* 在六组菱形截面中，枚举六张可选截段的全部状态和指定探针的开高度间隙。检查 99,264 次单标号放回、15,744 次将指定纯边改真、9,445 对共享锚点的间隙和 12,792 次夹入竖切。另取源低于所用开格的例子，验证竖列秩与分隔费用确可同时多一。
* 用两列指定换面次序构造 12 组空间仿射支撑，枚举七张可选面的全部状态。做 13,020 次非空放回，含 3,820 次多张放回。对长侧线和短内线采用相同的终止横标，4,310 次侧线比内线多走至少六片。用另一条内线核对 108,840 次支撑高度。若把 783 中的方向信号删掉，仍用内线的短步数，在 1,950 次中这份报告找不到放回者。

这些数字包括同一图上的不同目标和放回集。复算只涉及有限截段的分隔和整张仿射支撑上有固定侧线终点的读取。未覆盖完整三维分割、随机余量的尾界或一般输入的几何实现。

<a id="left"></a>

## 4　下一道障碍

如果整条路径没有公共折线，673 可以分组，但人为组界上的 $t$ 可能在邻列内部。此时仍有真实换面，两条探针的局部推理仍可使用。缺的是把**所有这类起点**纳入 782 第 3 节的先验计数。每个邻列直接列全体换面会多出该列的行数。更一般的分叉、闭环和高维也未由本定理解决。

<a id="english"></a>

## English proof

### Scope

Take $n$ triangles in three dimensions with $m$ triple points in the general position of 611, $1\le r\le n$, $p=r/n$, $N=r^2+mp^3$. Use the sampling of 612 and the refinement of 779–782. On the final subdivision $\mathcal Q_3$, separately at the top and bottom, take all whole path components as in 673, entering and leaving every intermediate long column on different red sides, with a common strictly interior fold. Denote the collection by $\mathcal P$. Both ends may turn back independently, with arbitrary ties and containments. An isolated long column qualifies.

**Theorem 1.** All the middle parts of 631 and all the residual layers of $\mathcal P$ admit a cutting of expected size $O(r^2+mp^3)$ into tetrahedra with disjoint open interiors, each open interior avoiding $L$ and meeting at most $1/p$ original inputs. More precisely, use both median trees of 711 directly on the original long columns of each such path. For an upper node $X$ let $s_X=\max_X a_i$, $t_X=\min_X b_i$ and read from $t_X$ towards $s_X$. Interchange ends in the other tree. With the nonreal contact weight of 630 and original edge term of 719, the full four-corner graphs satisfy
$$
  \mathbb E\sum_X\exp\!\left(c\big(x_X+\omega(s_X)
                        +\omega(V_X(s_X,t_X))\big)\right)=O(N)
$$
for some absolute $c>0$. Each node counts once and the multiplicity of its opposite witness is unrestricted.

Path membership is tested on the output. There is no conditioning on its shape. This would give a cutting of the entire domain if every remaining component had this property. We do not have such a guarantee.

### Proof

Fix a tree direction and write $s=s_X,t=t_X$. Classify by the number of ties at $t$ in $[2^j,2^{j+1})$. Each class has $O(2^{-j}N)$ nodes in expectation. The starting intervals including both extensions of 741 have bounded depth on each actual intersection axis within the class. These are median halving and Section 2 of 745. At either outside wall $t$ is a terminal of the opposite run. A neighbor tying there supplies its own terminal. Otherwise there is an exposed unit adjacent to $t$ and we use the opposite singleton. Section 3 of 641 gives a scan of the run through $s$. At mixed runs take the direct side, following 782 elsewhere. Both priors of 782 allow this same actual scan.

Apply (1) of 741. For $x_X$ use the nested test of 712 and individual retention by 781 and 782. Charge $p u_Q$ for each borrowed cell and $\omega(\widehat t)$ per start by Section 4 of 782. The symmetric difference of the actual chord lists and their negative starts are covered by 775 and 782. Together these already pay for $\omega(s)$.

For the remaining common positive starts, if some witness attaining $s$ has a direct side use Section 3 of 785 and the interior trace of 776. If every witness has two transverse sides apply Theorem 1 of 786. Both give exponential sums of expectation $O(N)$ per class. Each conditional estimate uses its own prior. Combine the resulting costs by convexity, with no requirement of conditional independence. Write $Z_X$ for the sum of the three terms in the exponent before multiplication by $c$. Choose $2c$ small enough for these estimates. By Cauchy–Schwarz,
$$
  \mathbb E\sum_{X\text{ in class }j} e^{c Z_X}
 \le \left(\mathbb E\#\{X\text{ in class }j\}\right)^{1/2}
      \left(\mathbb E\sum_{X\text{ in class }j}e^{2cZ_X}\right)^{1/2}
 =O(2^{-j/2}N).
$$
Sum over the classes, directions and both roofs.

Each incoming row including those of the common root band is a whole maximal row on the path and is introduced once. Use the exposed-row argument of Section 5 of 776. Its use of 630–633 and of the two opposite singletons is preserved by 781 and 782. Use the same full root graph on both sides of the common fold. Joining the batches, splitting along red sides, resetting stopped columns and clipping at the common fold use Section 3 of 719. They charge the cubes of boundedly many graph and edge terms per operation with bounded use of each. The exponential sum and the middle part estimate of 781 give the result. $\square$

### Checks and remaining issue

The [rational checks](../experiments/verify_transverse_probes_and_short_traces.py) test 99,264 one-label changes, 15,744 edge promotions, 9,445 pairs of gaps at common anchors and 12,792 intervening cuts. A separate example places the source below the cell and charges both terms. Twelve families of affine supports give 13,020 nonempty insertions with a fixed lateral stop, 3,820 of them multiple. The lateral scan takes at least six more steps than the trace in 4,310 trials. There are 108,840 checks of support heights. Omitting the direction signal of 783 while using the short trace length makes this particular report miss every inserted label in 1,950 trials. Counts include repeated diagrams with different targets and inserted subsets. These tests cover local comparisons only.

On a path without a common fold the grouping of 673 can put $t$ inside a neighboring column at an artificial boundary. The same local comparisons are available there. Listing all such starts in the prior of 782 Section 3 would charge the column height. Controlling these starts, branching components, cycles and higher dimensions remain open here.
