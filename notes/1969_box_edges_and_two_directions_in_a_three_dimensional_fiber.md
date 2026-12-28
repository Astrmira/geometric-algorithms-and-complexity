# 1969　三维纤维中的盒棱、曲面相交与两个方向的偏导

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [二维纤维的锚点](1370_obtaining_one_plane_curve_per_projected_anchor_by_leaving_a_flat.md#curves) · [分割与有序组](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) · [有限核验](../experiments/handbook_20261223/fiber_edges_and_augmented_orders.py) · [English proof](#english)

<a id="main"></a>

## 1　只需沿两条棱的方向求导

在三维平行六面体
$$
          Z=c+\sum_{\nu=1}^3[-1,1]w_\nu
$$
中，三个 $w_\nu$ 线性无关。给出有限个实 $C^1$ 函数 $P_j$ 及所需符号 $\sigma_j\in\{1,-1\}$。称 $z\in Z$ 弱满足，若每项都有 $\sigma_j P_j(z)\ge0$。假定至少有一个弱满足点。

**引理 1。** 至少有一种情形发生。

1. 一条棱上有弱满足点，且至多一个函数在那里为零。
2. 有弱满足点使两个不同的函数为零。
3. 有弱满足点使某个 $P_j$ 及 $D_{w_1}P_j,D_{w_2}P_j$ 中的一个同时为零。

**证明。** 写 $z=c+\sum u_\nu w_\nu$。在弱满足点上按字典序最大化 $(u_3,u_2,u_1)$。闭集紧，逐项取最大值即可。排除第 2 项。若至少两个坐标在端点，则是第 1 项。否则至少两个坐标在开区间内。取其中下标最小的 $a$ 和最大的 $b$，故 $a\le2$。若各式均严格，可增大 $u_b$。若恰有一个零且其 $u_a$ 偏导不为零，可仅改 $u_a$ 而严格满足该式，其余不等式保持严格。再略增 $u_b$，也与最大性矛盾。$\square$

同一论证在 $k$ 维给出棱、两式同时为零或前 $k-1$ 个方向之一的偏导为零。下面只用三维。弱符号很重要，即使整个棱都在某个零集内也可计数。

<a id="frame"></a>

## 2　长宽比任意时，多只盒共用两个物理方向

在物理空间 $\mathbb R^3$ 固定独立方向 $e_1,e_2$，另给一组未知基 $p_1,p_2,p_3$ 及对偶基 $f_1,f_2,f_3$。各编号 $i$ 给出
$$
        B_i=\sum_{\nu=1}^3[-h_{i\nu},h_{i\nu}]p_\nu,\qquad h_{i\nu}>0.
$$
假定有同一个 $r$ 使对全部 $i$，
$$
        |f_r(e_1)|/h_{ir}=\max_\nu |f_\nu(e_1)|/h_{i\nu}.                 \tag{1}
$$

**引理 2。** 有一个标量 $\theta$，每个 $i$ 都能取平行六面体 $Z_i$ 满足
$$
         B_i\subset Z_i\subset 12 B_i,\qquad
         w_{i1}\parallel e_1,\quad w_{i2}\parallel e_2-\theta e_1.       \tag{2}
$$
第三方向可随 $i$ 改变。所有包含关系对各盒的任意正位似及平移仍成立。

**证明。** 取 $\theta=f_r(e_2)/f_r(e_1)$。把盒送到单位立方体，坐标为 $f_\nu/h_{i\nu}$。按最大范数归一两方向，得 $u,v$。由 (1) 有 $|u_r|=1,\ v_r=0$。取 $s$ 使 $|v_s|=1$，以剩下一个标准坐标向量 $w$ 补基。任一立方体点先按第 $r$ 坐标减去模至多一的 $u$ 倍数，再按第 $s$ 坐标减去模至多二的 $v$ 倍数，剩下模至多四的 $w$ 倍数。故以 $4u,4v,4w$ 为半棱向量的盒满足 (2)。$\square$

**同一主项的选择。** 假定每个有序组内有正数 $U_i(x),g_1(x),g_2(x),g_3(x)$，三个 $g$ 两两的比在组间严格有序。取
$$
                h_{i\nu}=\max_{x\text{ 在组 }i} g_\nu(x)/U_i(x).
$$
则 $h_{i\nu}/h_{i\mu}$ 介于本组 $g_\nu/g_\mu$ 的最小与最大值之间。因而 (1) 的三项两两比较，每对非零项至多交换一次次序。并列时按固定优先次序选取。不论各组的 $U_i$ 是否相同，均可在预留的足够长序列上取一段任意预定固定长度的连续组共用 $r$。也可以先按 $g_\nu/g_\mu$ 确定主项一致的一段，再任意给组分配正分母，删掉跨越等号的至多三组即可。

这里的 $\theta$ 可以从未知数据选取。没有断言一张与盒形无关的固定有限方向表足以满足 (2)。

---

<a id="english"></a>

# Edges, intersections and two directional derivatives in a three-dimensional fiber

## 1. Two test directions

Let $Z=c+\sum_{\nu=1}^3[-1,1]w_\nu$ be a nondegenerate parallelepiped. Prescribe a sign $\sigma_j\in\{1,-1\}$ for each member $P_j$ of a finite list of real $C^1$ functions. A weak solution in $Z$ satisfies $\sigma_j P_j\ge0$ for every $j$.

**Lemma 1.** If there is a weak solution, at least one of the following holds.

1. There is a weak solution on an edge with at most one vanishing function.
2. Two distinct members vanish at a weak solution.
3. At a weak solution one member vanishes together with its derivative along $w_1$ or $w_2$.

**Proof.** In the coordinates $z=c+\sum u_\nu w_\nu$, maximize $(u_3,u_2,u_1)$ lexicographically on the compact set of weak solutions. Exclude case 2. Two endpoint coordinates give case 1. Otherwise let $a,b$ be the least and greatest indices of interior coordinates. We have $a<b$ and $a\le2$. If all inequalities are strict, increase $u_b$. If one is tight and its $u_a$ derivative is nonzero, first move $u_a$ slightly to make it strict, retaining all other strict signs. Then increase $u_b$ slightly. Both alternatives contradict maximality. $\square$

The same argument works in dimension $k$ with the first $k-1$ directions. The weak signs allow an edge contained in a zero set.

## 2. A common choice for several boxes of unrestricted aspect ratio

Fix two independent physical directions $e_1,e_2$ and consider boxes
$$
  B_i=\sum_{\nu=1}^3[-h_{i\nu},h_{i\nu}]p_\nu,\qquad h_{i\nu}>0,
$$
in a common, possibly unknown basis with dual forms $f_\nu$. Assume some index $r$ maximizes $|f_\nu(e_1)|/h_{i\nu}$ for every $i$.

**Lemma 2.** One scalar $\theta$ suffices to choose parallelepipeds $B_i\subset Z_i\subset12B_i$ whose first two edge directions are $e_1$ and $e_2-\theta e_1$. The third direction can vary with $i$.

**Proof.** Take $\theta=f_r(e_2)/f_r(e_1)$. In the coordinates $f_\nu/h_{i\nu}$ normalize the two directions to vectors $u,v$ of maximum norm one. Then $|u_r|=1$ and $v_r=0$. Take $s$ with $|v_s|=1$ and use the remaining standard vector $w$. A point of the unit cube can be reduced to zero by subtracting multiples of $u,v,w$ with coefficients bounded by $1,2,4$ respectively, using coordinates $r,s$ first. The box on $4u,4v,4w$ works. Positive dilations and translations preserve the inclusions. $\square$

For ordered groups carrying three positive functions $g_\nu$ with every pairwise ratio strictly ordered across groups, put $h_{i\nu}=\max_{x\in i}g_\nu(x)/U_i(x)$ with any positive denominator shared by the three functions in the group. Each ratio of maxima lies in the range between the smallest and largest corresponding ratio in the group. Each pair of nonzero candidates for the maximum therefore changes order at most once, using a fixed tie rule. One may even first discard at most three groups straddling a tie, select an arbitrarily long prescribed consecutive run from a sufficiently long sequence, and then assign the denominators. The argument allows an unknown common scalar. It gives no fixed finite set of directions uniform in the boxes.
