# 1133　按实际走了几条连线来选叶室深度，不必设全局长度上限

2026-12-24 UTC · [抄近路](1129_convex_shortcuts_make_the_walk_bound_exponential_in_the_number_of_links.md#count) · [实际红侧](1130_both_observed_input_faces_reach_the_real_roof_in_the_same_active_leaf.md#cap) · [相邻横穿](1131_the_observed_paths_to_the_roof_have_disjoint_links_on_each_nonreal_triangle.md#main) · [English proof](#english)

<a id="main"></a>

## 1　两种长度

按 1130 选红侧退出 $x$ 并独立观察。对 $x$ 上的两张非真片，在竖平面内各沿候选的一向走，高度减红侧的下沿不减。若有两种取法，预先约定一种。每条直路在实际截段端或第一次碰到真上沿时停止。以开段经过的其他 $H$ 普通横穿数加一记长度，令 $l\ge1$ 为两条直路长度的最大值。不用树决定 $l$。一条这种直路在 1129 中只算**一步**，在 1132 中可能有 $l$ 条连线。

令 $W$ 仍是母操作的二进宽度。任取固定 $a>0$，给 $(W,l)$ 使用一棵深度
$$
                       k=\left\lceil(2+W+l)^a\right\rceil
$$
的树。树按 $H$ 给定，不根据有哪些命中来选择。$N$ 及逆 Ackermann 函数按 1126。

**定理 1。** 存在绝对数 $\epsilon>0$，使 1130 的同室结论仍然成立，允许改用上面的树，行走步数可取
$$
             j(W,l)=1+\left\lfloor\epsilon[\log(2+W)+l]\right\rfloor .
$$
删除记录的期望总数仍为 $O_a(r^2)$。更精确地，在 $(W,l)$ 一档中只须删除期望
$$
      O_a\left(r^2 W^{-3/4}e^{-c_1 l}\log(2+W+l)\right)            \tag{1}
$$
份，$c_1>0$ 是绝对常数。删去后两条所选直路都到达真上沿。

<a id="proof"></a>

## 2　另留一份独立颜色检验起点附近的长空段

固定 $W,l,H$，先不看优先数。把初始样本表示成三份独立样本的并，每份概率 $1-(1-\theta)^{1/3}\ge1/12$。前两份分别完成 1129 证明中的反向起点估计和跳过位置检验。只列出按那一证明能够达到的坏起点，候选表不读第三份颜色。其期望长度至多
$$
                 C_0^{j+1}|H|^2\mathcal A(c^k).
$$
这里 $C_0$ 可增大为绝对常数。特别是表中已略去用原资料检验凸区存在性的步骤。

一个能在这一档中实际发生的起点，沿两张定义片的四个可能方向之一，随后的前 $l-1$ 个普通交点的另一标号必须都不在初始样本。理由是实际直路在终点以前严格在真空隙里。若有不足 $l-1$ 个交点，该向不能用。每个方向上的另一标号相异，只查第三份颜色即给出额外因子
$$
                          4(11/12)^{l-1}.
$$
这次检验不要求识别所选的 $J$ 或所用的实际操作。对最终的每个候选起点，沿实际红侧给定位置的档内期望重数仍为 $O(1/W)$，见 1130 第 3 节。因为候选表只用几何资料及附加颜色，优先数独立，可以最后积分。

逆 Ackermann 函数只须粗界 $\mathcal A(t)=O(1+\log\log(3+t))$，该界由定义中固定一行的双指数增长即得。于是 $\mathcal A(c^k)\le C_a\log(2+W+l)$。选 $\epsilon$ 使 $\epsilon\log C_0<\min(1/4,\tfrac12\log(12/11))$，再用 $\mathbb E|H|^2=O(r^2)$，得 (1)。对整数 $l$ 及二进 $W$ 求和。$\square$

<a id="why"></a>

若只用全体横穿数的上界，能给长空段的估计是 $O(r^2 A e^{-c l})$。在此处先把失败的可能起点从所有横穿中筛出，再用独立颜色检验同一位置的直路长度。故无需令 $l$ 超过 $\log A$ 才开始获得衰减。选择树时仍须对每个整数 $l$ 另行计数，不能在观察到哪一棵树最有利之后只付其中一项。

<a id="english"></a>

## English proof

The number of observed crossings skipped on one straight ray is distinct from the number of links in the shortcut argument. Use a separate tree for every width band and every maximum observed length $l$. Split the initial sample into three independent parts. The first two enumerate all possible bad starts as in Note 1129. At a start actually used at length $l$, one of four rays must skip its first $l-1$ distinct labels. The third part tests this requirement independently of the enumeration. The conditional multiplicity of the physical exterior position is still $O(1/W)$. The logarithm of the tree depth controls the inverse Ackermann factor. A sufficiently small constant times $\log(2+W)+l$ turns leaves the summable bound (1).
