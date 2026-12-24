# 1126　所有内部蓝线按操作的外侧定价，宽度每增一倍总价折半

2026-12-23 UTC · [换面名字](1085_pricing_each_unselected_ordinary_switch_in_its_own_raw_side.md#main) · [外侧位置](1113_width_discount_for_a_fixed_roof_position_and_for_a_fixed_exterior_carrier.md#orders) · [红拆孩子](1114_a_summable_rim_moment_over_every_width_of_the_entire_insertion_sweep.md#first) · [批根](1115_the_total_leaf_price_at_the_actual_width_and_maximal_extension_of_a_batch.md#main) · [中部费用](1125_a_linear_sum_of_squares_for_pairs_below_any_spliced_roof.md#main) · [English proof](#english)

<a id="main"></a>

## 1　登记全部蓝线，而非只登记被撤掉的线

用 1118 的三维插入，记 $N=r^2+mp^3$，$p=r/n$，$A=1+\alpha(\lceil r\rceil+2)$，$X_0=r^2 A$。蓝并取整个根，红拆取**拆完的两只孩子**。这批矩形用 $B$ 表示。$\mathscr B_W$ 取操作宽度 $W\le w<2W$ 的那些，$W$ 取二进数，红拆仍看旧宽。沿用 $\mu_i=p+{\bf1}_{i\in L}$，所有 $B$ 的完整层均避开标记边，故 1125 的 $x$ 就是 1114 的入边量。记 $d_B=\omega(V_B)$。

对 $B$ 内部的每条蓝线 $\lambda$ 求 1125 的 $P_\lambda$，为便于区分记作 $P_{B\lambda}$。令 $h(B)$ 为原行数。以下有 $h(B)-1$ 条线，不按蓝并的叶数计算。

**定理 1。** 有绝对常数 $c>0$，同时有
$$
 \begin{aligned}
   \mathbb E\sum_{B\in\mathscr B_W} e^{c d_B}&\le C N,\\
   \boxed{\displaystyle
   \mathbb E\sum_{B\in\mathscr B_W}\ \sum_{\lambda\ {\rm 内部}}
                  e^{cP_{B\lambda}}}
                    &\le C X_0/W .                               \tag{1}
 \end{aligned}
$$
第二式还可以对操作宽度至少 $W$ 的所有项求和。第一式只给逐档估计。

<a id="new"></a>

## 2　孩子的底图可以向旧图收账

蓝根和红拆旧块的第一式用 1115。设 $B$ 是红拆孩子，$K$ 是旧块，则
$$
                        d_B\le d_K+x_B .                        \tag{2}
$$
确实，$V_K$ 在孩子四角取真值，且 $V_K\ge V_B$。从一张实际片碰 $V_B$ 的一点出发。若已在 $V_K$ 上或已在原边上即止。否则取 $V_B$ 的一个达到等号的仿射上支撑 $l$，片的平面高度为 $H$。在孩子投影的一角有 $H\ge l$，因为在命中点有等号。朝该角走，沿途 $H\ge l\ge V_B$。在到达角以前，或在角上，必先遇到 $V_K$ 或实际原边。原边停止处在 $V_B$ 和 $V_K$ 之间，属于孩子的完整层。这一论证允许支撑在整段取等。结合 1072 的新旧入边登记，按 Cauchy 缩小指数率，得第一式。

<a id="exterior"></a>

## 3　两道外墙都能以实际高度读取

每个 $\lambda$ 在 $B$ 一侧的端点 $q$，取紧贴 $B$ 的原始正侧 $F$。非条格的同一常规排一直用该侧。带格外侧取外端原始条格，沿此侧从一条零边到另一条。由 1056、1066，所用整段同属该原始侧，端点是普通换面。这里用的是矩形在红侧上的入内方向。

$V_B$ 在该侧连接上下两个蓝端，是一条直弦，故其高度不低于 1085 的整侧端点弦 $\ell_F$。因此
$$
        [V_B,U]|_q\subseteq W_q,\qquad U|_\lambda\subseteq\widehat q.
$$
后一包含因这条蓝线沿真折线直通且无第三真面，闭端取对应闭包。按两端分别取 1085 的价格 $D_{q_e}$，得到
$$
                P_{B\lambda}\le D_{q_1}+D_{q_2}.
$$
给定真实几何及一个这样的定向换面，指定紧邻的一只原单位，和它从该侧向内的一条小边。因一次使用须将这条边作为外侧，1113 第 2 节对旧外侧的必要次序给出该档 $O(1/W)$ 的条件期望重数。若是红拆的新墙，用 1114 第 2 节，固定 $w$ 后至多 $w-1$ 种旧起点，每种须新墙第三，仍为该档 $O(1/W)$。可在换面相邻两行各读一次，同一位置只给有界个局部扇区。给定一只块及局部位置后，所数内部蓝线唯一。

对 $e^{cP_{B\lambda}}$ 用两个 $e^{2cD_{q_e}}$ 的算术平均。在给定几何后先合计每份名字的实际重数，再用 1085 式 (1) 得 (1) 第二行。按档求和证明尾界。$\square$

<a id="remark"></a>

由第二式可用 $O(X_0/W)$ 控制该档全部原行数。一般不能由它在每档直接得到 $O(N)$。实际使用时只取一小部分横线，取的比例可以依赖 $W$。

<a id="english"></a>

## English proof

Use whole merge roots and the two children of a red split, keeping the old width for both children. A face hitting the new lower graph reaches the old graph or its own rim by moving toward a corner above an affine support. Thus (2) and the per-band estimates give the first bound.

At either end of each interior blue line, the original positive side runs along the entire block. Its tip chord lies below the chord of the block. Hence the two prices from Note 1085 cover the two vertical segments and the genuine blue interval. At a fixed oriented switch its use requires this particular small side to be exterior. The old exterior rule and the third-arrival rule for the new wall both cost $O(1/W)$ in the band. Sum the exponential prices before summing bands to obtain (1).
