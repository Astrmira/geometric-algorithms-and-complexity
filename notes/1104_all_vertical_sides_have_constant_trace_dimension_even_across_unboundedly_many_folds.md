# 1104　竖侧上的真实上沿可以任意换面，空迹的指数率不随之变差

2026-12-23 UTC · [凸包分离](1032_linear_vc_dimension_for_disjoint_planar_convex_unions_and_unlabelled_traces.md#main) · [平面同时估计](1033_adaptive_exponential_load_for_disjoint_planar_ranges_after_sampling.md#main) · [末批转真](1053_promotion_after_the_last_batch_fixes_the_entire_wall_set.md#main) · [沿水平段继续](1103_discarding_input_vertices_in_disjoint_pieces_of_a_true_roof.md#proof) · [English proof](#english)

<a id="main"></a>

## 1　只要求侧面内部的空隙

用 1103 的真表 $R$ 与标记表 $L$。对任意一个标记原边 $e$，在其竖平面 $P_e$ 取水平参数 $x$，高度 $z$。考察开凸区域
$$
               F=\{(x,z):x\in I,\ \ell(x)<z<U(x)\}.
$$
$I$ 是开区间，$\ell$ 是至多 $b$ 个仿射式的最大值，$b$ 固定。$U$ 是单面与普通折线拼成的连续真实上沿，只准沿实际截段读，在每个换面处取较低者。其相对内部不许有三面点、原边接点或沿原边终止的一段。包括固定外框。$F$ 不遇任何真面。也准翻转高度。一般位置按 1047，略去墙主自身的边和同一标签的其他边。

在 $P_e$ 上记其他**非真**输入各条边的实际横交点，按原边重数计，$z_e(F)$ 是落在 $F$ 的点数乘 $p=r/n$。要求这些点中没有标记边的点。对每个 $e$ 允许事后选任意多只这样的 $F$，只须在同一平面上开部不交。

**定理 1。** 有只依赖 $b$ 的 $c>0$ 使
$$
  \boxed{\displaystyle
   \mathbb E\sup\sum_{e\ {\rm 标记原边}}\ \sum_F
                     z_e(F)e^{c z_e(F)}=O_b(r^2).}              \tag{1}
$$
上确界允许看完所有资料后一起作选择。无需知道第一道或最后一道换面，不要求标记原边在整条竖侧上方或下方都与其相见。费用中没有折线数，也没有 $\alpha(r)$。

<a id="vc"></a>

## 2　起点在截面内部，支撑也就确定了

给定 $R$、固定 $e$ 的标签在 $L$ 的事件。将非真、非墙主的点按所属三角形的第几条边分为三表。每表每标号至多一项，且各项以 $q=p/(2-p)$ 条件独立入纯标记。各表不要求独立。只看一种高度方向。

对于固定表上的任意 $j$ 个点，任取非空候选迹中的一个点 $(x_0,z_0)$。在 $x_0$ 正上方第一次碰到的实际真片就是 $U(x_0)$，因为 $F$ 中不含真面。此高度及所在的实际支撑从 $R$ 和点本身即知，**不必再从 $|R|$ 张面中选一次**。若正好到达普通折线，较低侧的规则仍固定。由 1103 的开闭论证，任何另一个横坐标一旦落在同一个 $I$ 内，其上沿也唯一。故只需知道 $I$ 在所给点上取哪一段，以及下方的 $b$ 次仿射比较。迹数至多
$$
                           1+j(1+j)^{C_b}.
$$
所以该范围族在实际平面点表上的 VC 维至多 $v_b$。这里先去掉空迹限制来算维数。选择的 $F$ 凸且互不相交，故不同点迹的凸包不交。仅有同平面上互不重复的点迹，并不足以调用 1033。

<a id="sum"></a>

## 3　逐面求和及正反两侧

按 1033 定理 1，每个表在条件分布下同时有
$$
          \mathbb E\sup\sum_F z_{e,j}(F)e^{c' z_{e,j}(F)}
             \le C_b n q\le 2C_b r,
$$
其中 $z_{e,j}$ 只计该表，使用了 $p\le q$。取 $c=c'/3$，用凸函数的 Jensen 不等式将三表相加。再合计两种高度方向。每条原边入 $L$ 的概率至多 $3p$，去条件并对 $3n$ 条边求和即得 (1)。$p=1$ 时各表为空。$\square$

**推论 2。** 取一批开部不交的满维凸父体，它们的开部避开全部真面和标记原边。对其中每个落在 $P_e$ 的面，只计上述形式的相对开部分，按父体位于 $P_e$ 的哪一侧分两批。一次横穿这部分的标记原边会进入父体，因而不存在。同一侧两面若在相对开部重合，沿共同点向内微移就同时进入两父体，矛盾。故这些面的 $z_e$ 自动满足 (1)，常数至多加倍。高度方向上的空隙条件仍须成立。若每个父体只指定常数个这样的侧面，将它们的 $z_e$ 先相加、再代入 (1)，缩小指数率即可。

这一步只付横出的原边。只在四面体内部穿过一个仿射人造上面的原边，或从真实上沿离开的原边，并未靠 (1) 自动消失。

<a id="english"></a>

## English proof

Fix the true sample and condition on the owner of a carrier being marked. In its vertical plane split transverse edge points of other nonreal labels into three lists by edge index. Within each list labels are independent pure marks at rate $p/(2-p)$. Consider a convex open cap above a maximum of at most $b$ affine functions and below an ordinary true roof along an interval. No true face enters the cap.

One hit test point pins down the roof above it by the first upward intersection. Ordinary lower switches then determine the continuation throughout any common interval. On any $j$ test points there are only polynomially many traces, independently of the true sample size and number of switches. Apply Note 1033 to disjoint caps on each list and combine the lists by convexity. Conditional cost is $O_b(r)$ per marked carrier. The expected number of carriers is $O(r)$, giving (1). For sides of interior-disjoint convex parents use two separate families by the inward side of the carrier. A transverse marked edge through a relative-interior point of such a facet would enter the parent.
