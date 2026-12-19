# 715　一条直线同时截取许多有序表，未查过的遗漏只有对数项

2026-12-19 · [English proof](#english) · [扫描](704_reading_crossings_by_two_descents_or_a_first_closure.md#main) · [横截起步](705_starting_an_interior_scan_from_each_end_of_a_whole_column.md#main)

<a id="main"></a>

## 1　先结束一次自适应查找

给定有限个独立二元标签，成功率至少 $\gamma>0$。可以先作任意有界的自适应查找。给定查找记录后，保留尚未问过的标签。可以用记录及固定资料列出 $b\ge1$ 条平面直线，各有一个出发点，线上放有有限多个带标签的点。每张表内标签不重复，不同表可使用同一标签。允许同坐标，按固定顺序排好。

另取一条直线 $l$，与各支撑线有唯一交点。每张表只取从出发点到该交点的闭段。允许取固定常数 $d$ 条这样的直线所得各段的并。若所取标签全是失败，记其中**不同**标签数为 $W$。

**引理 1。** 条件于已经给出的记录，可对所有这些选择同时取
$$
         W\le C_{\gamma,d}\log(2+b)+Z,\qquad
                    \mathbb E(e^{cZ}\mid\text{记录})\le C_{\gamma,d}.  \tag{1}
$$
可事后选择直线及其交点次序。允许有的直线在表间交叉。

**证明。** 检验 $W\ge k$，$k\ge1$。在各表的每个方向只列最先 $k$ 个标签，起点重合项也从头列。若截取并原有至少 $k$ 个不同标签，则在截短表中仍有至少 $k$ 个。确实只要一侧截到了表外，该侧最先的 $k$ 个已经不同。给定查找记录后，截短表及所有位置都固定。

在一个非竖直直线的斜率、截距平面中，某个表点是否落在指定段上，仅由该直线在表点和出发点处的两种侧号决定，等号也保留。另排除平行的参数。由 $O(bk)$ 条直线的面、边和顶点数，所得不同子集至多 $C(bk)^2$。竖线直接用横坐标或交换坐标。故 $d$ 条的并最多有 $C_d(bk)^{2d}$ 种。每种含至少 $k$ 个不同标签的并全失败，条件概率至多 $(1-\gamma)^k$。乘上计数，平移 $C_{\gamma,d}\log(2+b)$ 后就是统一指数尾。$\square$

这里不能先把各表分别截到第一次成功，再把失败数直接相加。各表中的截取终点必须共同由常数条直线给出。

<a id="scan"></a>

## 2　对所有前缀同时使用

考虑 704 由一个固定起步发出的下降扫描，先给定小真面表，余下可恢复身份独立，恢复率 $1/3$。一次换面给出一条真交段的支撑直线，起步线也给出一条。投影上以扫描横截线和每条折线的交点为出发点。在每条对应空间直线上列出尚未问过的各可恢复标签的实际交点，再投到相应平面表。每标签至多一个交点。普通位置及支撑不满足要求时该份检验可略去。

在完成 $b$ 次普通换面的前缀后（含 $b=0$），用 (1) 估计起步及这 $b$ 道折线。只使用同一普通真交间隔内的部分。凡再给定常数条横截线，使从所扫位置到各新位置都没有第三真面相交，这些蓝段上的全部**未查标签**必为失败。这里的“未查”只指给定前缀内主扫描从未问到。对 $b$ 的检验加上 $C\log(2+b)$，由 $\sum_{b\ge0}(2+b)^{-2}<\infty$ 得到一个与前缀无关的非负量 $Z_0$，条件指数矩有统一上界，且
$$
                  W_b\le C\log(2+b)+Z_0                         \tag{2}
$$
同时成立。主扫描以后仍按原规则走，不将这次检验结果交给它。证明对每个确定的 $b$ 条件化，不对最终采用的前缀条件化。

<a id="balance"></a>

## 3　成功与失败的偏差

给同一个起步的主扫描，在前 $b$ 次换面中，令 $D_b$ 为新问的失败数，$S_b$ 为新问的恢复成功数。已经确定为真的支撑不算。存在另一非负量 $Z_1$，有统一的条件指数矩，且同时对所有普通前缀有
$$
 |D_b-2S_b|\le C\big(\sqrt{b(\log(2+b)+Z_1)}
                                      +\log(2+b)+Z_1\big).       \tag{3}
$$

按实际第一次被问的先后次序，新结果是独立的成功率 $1/3$ 的试验，可用额外独立试验补足。从开始至第 $b$ 个成功前的失败总数是 $b$ 个均值二的几何量之和。对 $s=S_b\le b$，$D_b$ 介于第 $s$ 次和第 $s+1$ 次成功前的失败数之间，零次取零。对单项 $F$，
$$
        \mathbb E e^{u(F-2)}=\frac{e^{-2u}}{3-2e^u},
        \qquad \log\mathbb E e^{u(F-2)}\le C u^2
$$
在零点的固定邻域成立。乘积及指数不等式给前 $j$ 项的双侧偏差超过 $C(\sqrt{jz}+z)$ 的概率至多 $2e^{-z}$，$z\ge1$。取 $z$ 为共同尾参数加 $3\log(2+j)$ 并求和，即得 (3)。

在真实前缀中，普通换面读到的可恢复新真支撑各贡献一次成功。确实先遇到的任何成功都会立即改变支撑，且凹折线上同一个仿射支撑不可能离开以后再回来。这件事使在两条不同横截线上比较 (3) 成为可能。

<a id="english"></a>

## English proof

After a bounded adaptive query history on independent binary labels with success probabilities at least $\gamma>0$, use only unqueried labels. On each of $b$ given lines mark a starting point and a list of labelled points, with no repeated label within one list. All this may depend on the history. A transversal selects, on each line, the closed segment from the starting point to the intersection. Take a union of selections by at most a fixed $d$ transversals. Uniformly over such unions containing failures alone, the number $W$ of distinct labels satisfies
$$
        W\le C_{\gamma,d}\log(2+b)+Z,\qquad
                   \mathbb E(e^{cZ}\mid\text{history})\le C_{\gamma,d}.
$$
To test $W\ge k$, retain only the first $k$ entries in each direction on each line, including ties at the start. A truncated side already gives $k$ distinct labels if the selection went beyond it. In slope-intercept space the side signs at the points and starts, including equality, determine the selected entries. Count all faces of the arrangement of $O(bk)$ lines and treat verticals separately. There are $O_d((bk)^{2d})$ unions. Each with at least $k$ distinct labels fails entirely with conditional probability at most $(1-\gamma)^k$. This proves the bound.

In the downward scan of Note 704, condition on the small true table. After any fixed prefix of $b$ ordinary changes use its initial fold and the $b$ successive folds. At each, use the scan intersection as the start and mark actual intersections of the corresponding spatial support line with as yet unqueried restorable labels. Project these points onto the table line. Segments traced to other transversals inside the same ordinary runs have no third true face, so their unqueried labels must all have failed. A union bound over $b\ge0$, adding a constant times $\log(2+b)$, bounds this number simultaneously by $C\log(2+b)+Z_0$, with a uniform conditional exponential moment. No test results are used by the main scan.

For that scan let $D_b,S_b$ count new failures and new restored successes through $b$ changes. With another remainder having a uniform conditional exponential moment, simultaneously
$$
 |D_b-2S_b|\le C\big(\sqrt{b(\log(2+b)+Z_1)}
                                       +\log(2+b)+Z_1\big).
$$
First queries give independent Bernoulli trials of parameter $1/3$, extendible by fresh trials. If $s=S_b\le b$, the failure count lies between the failure totals before successes $s$ and $s+1$, with initial total zero. Each total is a sum of geometric variables of mean two. For one such variable $F$, $\mathbb E e^{u(F-2)}=e^{-2u}/(3-2e^u)$ has logarithm bounded above by $Cu^2$ near zero. The exponential bound for the first $j$ centered terms gives tail $2e^{-z}$ at $C(\sqrt{jz}+z)$. Add $3\log(2+j)$ to the tail parameter and sum. On a genuine roof every new restorable true support entered contributes one success. A successful query changes the support at once, and a concave envelope never returns to an affine piece after leaving it.
