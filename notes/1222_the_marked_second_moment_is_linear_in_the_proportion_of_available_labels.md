# 1222　任意固定轮数后，标记顶点乘积保留标号比例的一次因子

2026-12-24 UTC · [两点提前](1199_moving_two_vertices_of_one_trace_cell_back_one_round_at_equal_sampling_rates.md#main) · [多轮模型](1200_the_second_moment_of_local_arrangements_after_successive_random_samples_in_any_trace_dimension.md#main) · [标记面偶](1221_a_marked_vertex_pair_derivative_with_exact_dimension_exponent.md#main) · [English proof](#english)

<a id="main"></a>

## 1　多轮结论

在 1200 的一个简单根窗中，人工根壁不计标记。给 $N\ge1$ 位标号，固定 $R\subseteq[N]$，$\omega=|R|/N$。同一位不同轮的抽取独立，入样概率 $0<p_1\le\cdots\le p_J\le1$。每轮只在实际集合进入环境开格时使用其支撑。允许永久禁用任意指定的一部分标号，估计时仍可按原来的 $N,|R|$ 计。根窗有 $g$ 张面。

对任意固定横截 $D$ 维平面 $L$，用 $V^R_D(j,L)$ 表示第 $j$ 轮后在 $L$ 上，各开命中格的闭截格中 $v\,v_R$ 之和的期望。只看截格顶点处的紧约束，标记取自 $R$，不计作为测试空间定义式的墙。

**定理 1。** 存在仅依赖环境维数的 $A>1$，使 $1\le j\le J$ 时
$$
 \boxed{V^R_D(j,L)\le A^{j+1}(2+g)^D\omega\,
  (Np_j)(1+Np_j)^{D-1}[1+\log(1+Np_j)]^{D-1}}\qquad(D\ge1).      \tag{1}
$$
零维取零。若实际名单为空或 $R$ 为空，左端为零。一般位置及横截条件同 1200。

<a id="origin"></a>

## 2　少于一份平均样本的起点

令 $Np_j\le1$，$Z$ 为所有前 $j$ 轮的入样次数，$Z_R$ 为其中在 $R$ 的次数，可以连未启用的也算入。按 1200 式 (2) 的确定性部分，每格顶点平方至多 $C_D(g+Z)^{2\lfloor D/2\rfloor}$，格数至多 $C_D(1+Z)^D$，后一项通过补齐全部已抽平面得到。没有标记入样时费用为零，故
$$
 V^R_D(j,L)
    \le C_D (2+g)^D\,\mathbb E[Z_R(1+Z)^{2D}]
    \le C'_D(2+g)^D\,\omega Np_j\,j(2+j)^{2D}.                 \tag{2}
$$
末步把每一标记入样指示提出，余下独立伯努利和的均值至多 $j$，固定阶矩由阶乘矩展开控制。用 $A^{j+1}$ 吸收该多项式。

<a id="same"></a>

## 3　同强度提前保留标记

在 1199 的两轮比较中，只取第二个顶点至少有一张带标记的紧墙的有序点对。收费资料本来就保存两套紧约束。强制并表 $U$ 提前到第一轮时，见证格保留这两套约束，第二点的标记来自旧壁或 $U$，仍然存在。由见证格和有序点对可恢复原资料，不多乘标号数。因而 1199 式 (2) 对 $v\,v_R$ 逐字成立。这里只在两轮概率相等时使用。

<a id="steps"></a>

## 4　标记不在低维项中丢失

对维数归纳，在同一维数内再对轮数归纳。设 $Np_j>1$，记
$$
        t=p_j,\quad p_0=0,\quad u=\max(p_{j-1},1/N),
                 \qquad \Lambda(z)=1+\log(1+Nz).
$$
把末轮概率改为 $z$，用 1221 的 $Y^R_L(z)$，同时对历史取平均。由 (2) 或第 3 节及同维上轮估计，在 $z=u$ 有
$$
 Y^R_L(u)\le C_D A^j(2+g)^D\,\omega (Nu)^D\Lambda(u)^{D-1}.
$$
若 $u=1/N$，此处的 $A$ 可预先选得足以吸收 (2) 中的多项式。

对 1221 式 (2) 的每个低维项，先在所有轮次都禁用 $i$。有资格用 $i$ 的旧开格，其祖先均有资格，因而 $i$ 在先前各轮均未被抽到。去掉这一要求及本轮的资格限制只会增加上界，见 1200 第 2 节。低维交面所保留的标记不需要来自 $i$，这正是 1221 把紧于 $i$ 的面偶先拿走的作用。故可用低维归纳式，保持相同的 $N$ 和 $\omega$。

$D=1$ 时没有重复项。若 $D\ge2$，积分因子为 $z^{-D}$，故由 1221 及 $Nz\ge1$，终点的顶点乘积至多
$$
 \begin{aligned}
 C_D(t/u)^D Y^R_L(u)
  + C_D A_{D-1}^{j+1}(2+g)^{D-1}
     \omega (Nt)^D\int_u^t\Lambda(z)^{D-2}\,\frac{dz}{z}.
 \end{aligned}                                                     \tag{3}
$$
其中 $A_{D-1}$ 是低维已取好的常数。积分至多 $\Lambda(t)^{D-1}$。先使本维常数充分大以吸收第一项的固定倍数，再使其大于低维常数的充分大倍数，即有 (1)。$\square$

<a id="check"></a>

## 5　与无标记界的关系

当全部输入墙带标记时，(1) 的对数次幂可比 1200 的大。这里要保住的是小标号集合的线性比例，尤其在各母窗的标记比例相差很大时。不能由无标记平方和再乘随机颜色概率得到同一个结论，因为标号的位置和实际集合允许与 $R$ 完全相关。

<a id="english"></a>

## English proof

For $Np_j\le1$, bound the sum of vertex squares by $C_D(2+g)^D(1+Z)^{2D}$ and multiply by the number $Z_R$ of marked draws. Exposing each such indicator gives (2). In the equal-rate comparison of Note 1199 keep ordered pairs with a marked second vertex. Both tight lists survive the promotion, so this restriction costs nothing.

Apply Note 1221 in the last round and integrate from $u=\max(p_{j-1},1/N)$. At the starting rate use (2) or the marked promotion. In every lower-dimensional term label $i$ can be excluded from the start as in Note 1200. The trace mark is inherited from a different tight wall. Dimension induction therefore keeps the factor $\omega$ with the original population bound. The remaining integral is (3). Choosing the constants successively by dimension proves (1).
