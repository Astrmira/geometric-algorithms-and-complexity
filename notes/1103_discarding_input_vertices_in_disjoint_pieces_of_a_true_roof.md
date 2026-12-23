# 1103　真实上沿下的互不重叠区域，输入顶点可以全局支付

2026-12-23 UTC · [抽样](1053_promotion_after_the_last_batch_fixes_the_entire_wall_set.md#main) · [事后选择](1033_adaptive_exponential_load_for_disjoint_planar_ranges_after_sampling.md#main) · [变面数父体](1034_all_short_slice_terms_above_a_quadratic_budget_are_summable.md#cost) · [两端同时移动](1071_one_interior_crease_tests_both_unknown_blue_ends.md#main) · [English proof](#english)

<a id="main"></a>

## 1　只看一张真面就能认出测试点所在的上沿

用 1053 的一般位置，$p=r/n$，$1\le r\le n$，末批转真概率为 $1/2$。$R$ 为真标签，$L$ 为全部标记。允许固定常数张外框面。考虑以下开体 $D$。

* 投影是至多 $b$ 边的开凸多边形，$b$ 为常数。下图由至多 $b$ 个仿射式取有限次最大、最小得到。也允许只用其中一个仿射式。
* 上图 $U$ 连续，在投影内由实际真面组成，任一点或者在一张真面的相对内部且没有别的真面达到此点，或者是两张实际真面的普通折线点，局部取低者。投影内不许有真原边碰上图或三面点。取下图与 $U$ 严格夹住的开部。
* 也可用同样规则翻转高度，或直接用有界面数的任意开凸多胞体。

记 $v(D)$ 为在 $D$ 内有一个原顶点的输入标号数乘 $p$，同一标号在同一体内只算一次。要求 $D$ 内没有 $L$ 的原顶点。取所有这类 $D$ 的 $v(D)$ 上确界 $V$。则对每个固定 $s\ge1$，
$$
       \mathbb E(1+V)^s\le C_{b,s}(1+\log(2+r))^s .             \tag{1}
$$
因此对事后选取的任意有限开部不交族，逐样本及取期望分别有
$$
 \boxed{\displaystyle
   \sum_D v(D)\le 3r,\qquad
   \mathbb E\sum_D v(D)^s
       \le C_{b,s} r(1+\log(2+r))^{s-1}=O_{b,s}(r^2).}           \tag{2}
$$
(1) 不按真折线条数取并。其实在给定真集后的测试点计数只需要一张真面作为起点。

<a id="proof"></a>

## 2　给定真面后计算迹数

给定 $R$，暂不看纯标记。对不在 $R$ 的每个标号，成为纯标记的条件概率为 $p/(2-p)$，各自独立。这里用了 1053 的前两批都未入真和末批独立二选一。若 $p=1$ 则结论直接成立。

在任取的 $j$ 个非真标号的至多 $3j$ 个顶点上计数。任何非空命中迹选一个被命中的顶点及在其水平位置达到 $U$ 的真面。由于一般位置，非真顶点的投影不在任何真交线或真原边投影上。对另一个投影落在所选多边形内的顶点，沿这两个投影的连线从起点走。所用的折线两面都取低者，不能自行改道。更精确地，若有两种读法，它们在共同线段上给出相同高度的参数集合闭、含起点，在每个相等处又因单面或普通折线的局部唯一性相对开。故到达高度相同。下图可以中途高于上图，这不影响沿投影的读法。

因此固定起点与支撑以后，只须在测试点上决定投影包含和下图比较。半平面和仿射高度比较的符号表数为 $(1+j)^{O_b(1)}$，固定数量布尔组合保有同阶。向下翻转同理。有界面数凸体直接作符号比较。从顶点取并回到标签，迹总数至多
$$
                       C_b(1+|R|)(1+j)^{C_b}.                  \tag{3}
$$
换言之，只要起点和测试点都在投影内，真实高度的读法就与投影边在哪里及其间经过几道真折线无关。

另抽一份与纯标记同分布的条件独立副本。若 $V\ge u$，先按原资料选一份达到门槛的空迹。由二项下尾，当 $u$ 大于绝对常数时，副本以至少一半概率取到其中至少 $u/4$ 个标签。给定两表的并集，各标签属于原表的条件概率独立且至少一半。由 (3) 和取并界，
$$
  \Pr(V\ge u\mid R)
      \le C_b(1+|R|)(1+r)^{C_b}\exp(-c u).
$$
这里副本和原表的并集大小的任意固定次矩为 $O_b((1+r)^{O_b(1)})$，由阶乘矩直接可得。平均后与一取小再积分得 (1)。开部不交使每个实际顶点至多被用一次，故总和不超过 $3pn$。乘 $V^{s-1}$ 即得 (2)。$\square$

<a id="charge"></a>

## 3　哪一项可以删去

若各体还带费用 $d_D\le C(1+|L|+r)$，则
$$
                 \mathbb E\sum_D d_D v(D)=O(r^2).               \tag{4}
$$
特别是面数为 $O(1+|R|)$ 的真上沿父体，其入边费中按面数乘**一次**顶点量的部分已经有总预算。进入开部的总标签权不超过 $|L|+r$，也可作 $d_D$。对数项如 $\mathcal A(1+C(1+|R|)^2)v(D)^2$ 同样可求和到 $O(r^2)$，由 (2) 的逐样本证明、Cauchy 不等式和 $\mathcal A(x)=O(1+\log(2+x))$ 即得。

这个结论不允许把 $v(D)$ 换成包含 $D$ 的任意重叠大区域上的顶点数。特别在一批嵌套矩形中，实际顶点数应在本次取出的开体上计，或另证重数界。顶点只落在区域的边界上也不在 (2) 内。

<a id="english"></a>

## English proof

Condition on the true set. Each remaining label is purely marked independently with probability $p/(2-p)$. Consider open sets between a bounded-complexity lower graph and a real roof on a convex polygon of bounded complexity, with only ordinary two-plane folds on the roof over the open polygon. On $j$ test labels choose a hit input vertex and the true plane above it. At any other test projection in the polygon this fixes the roof height. Indeed on the joining segment two admissible continuations agree on a relatively open and closed set containing the start. Only polygon membership and boundedly many affine comparisons remain. This gives (3), even when the number of folds is unbounded.

For any empty trace of scaled size $u$, a second independent sample sees at least $u/4$ hits with probability at least one half for large enough $u$. Given the union, membership in the first sample is independent with probabilities at least one half. Bound the trace count by (3) and take the polynomial moment of the union size. This gives an exponential tail with a polynomial prefactor in $1+r$, proving (1). In any disjoint family each input vertex occurs at most once. The sum of the scaled counts is at most $3r$, proving (2) and (4). Boundary incidences and overlapping parent domains require separate estimates.
