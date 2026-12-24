# 1143　只剩触边的小面片时，实交对费用省下一次补抽倍率

2026-12-24 UTC · [完整直线的区域定理](167_colored_slice_criterion_and_local_sums.md#plane) · [可删面](1142_erasing_a_common_polygon_inside_two_unmatched_facets_preserves_convexity.md#main) · [English proof](#english)

<a id="main"></a>

## 1　先定义完整截线，再看原边有没有抽到

给定一份固定的凸格划分及 $n$ 张三角形，相对位置一般。每格的面数至多绝对常数 $d_0$。记 $0<q\le 1$，$1\le b\le1/q$，分别用
$$
 a_P=q\#\{i:T_i\cap P\ne\varnothing\},\qquad
 x_P=q\#\{i:\partial_{\rm rel}T_i\cap P\ne\varnothing\}
$$
计**闭**接触。独立以概率 $\rho=bq$ 补抽每个标号，得同一份样本 $S$。原格还可以有其他禁用规则，但可用原格一定避开 $S$ 的全部原边，闭格也要避开。

固定 $P$ 的一张面 $F$。只在 $P$ 可用时，数同时满足下列条件的原输入对，记为 $J_F$，不可用时置零。

* 两标号都不在 $S$，其实际交段在 $y\in\operatorname{relint} F$ 处普通横穿。
* 在 $F$ 上，含 $y$ 的样本小面片的闭包碰 $\partial_{\rm rel}F$。

**引理 1。** 即使可用性依赖全部样本，仍有
$$
             \boxed{\displaystyle
    q^2\mathbb E J_F\le C_{d_0}\big(b^{-2}+a_P/b+x_P a_P\big).}   \tag{1}
$$
若真实一对有一张原边进闭格，最后一项按整个原格一次计也够。

<a id="line"></a>

## 2　把所测两条直线加入样本

删掉原边进 $P$ 的全部标号。涉及这些标号的所有对先收 $x_Pa_P$。保留原边不进且真实截过 $F$ 的名单。每一位在 $F$ 上给出完整弦，放回所在直线。名单长度 $t\le a_P/q$。在这份固定名单上作原来的独立补抽；当 $P$ 可用时，$F$ 上样本面片正由这份名单给出。下面不再要求 $P$ 可用。

对一对支撑，在相交点 $y$ 处先不看它们的入样状态。若其余样本在 $F$ 上包住 $y$ 的小面片碰边界，强制加入这一对后，$y$ 就是直线排列中一个邻接触边面片的顶点。确实从 $y$ 向原面片的一处触边点连直段，在增加的两条线上只在起点相遇，或沿其中一条走，后一情形取任一侧的闭包。触边位置若恰为角点，一般位置下同一个排列面仍接触一段框边。

$\rho^2$ 是这一对同时入样的概率，与刚才的检验独立。把所有对相加，$\rho^2$ 乘所需的期望对数不超过补抽直线排列中邻接触边面片的不同顶点数的期望。这里可以先略去两者都不在样本的要求。一般位置保证不同对有不同顶点。

给定补抽直线数 $a$，每条框边所在直线的区域复杂度是 $O(1+a)$，见 [Edelsbrunner、Seidel 和 Sharir 的区域定理](https://doi.org/10.1137/0222031) 在二维的情形。只取各框边的并，得到 $O_{d_0}(1+a)$。又 $\mathbb E a=t\rho$。乘回 $q^2/\rho^2$ 得 (1)。$\square$

<a id="local"></a>

## 3　相邻原格可以各算各的

若一段实交线由可用原格普通进入另一只可用原格，且两标号都未补抽，它在换格点不遇第三张样本面。否则将有三重交在固定原格面上。取这点在两岸的小面片。只要两岸都不触边，就满足 1142 式 (1)，可以删去这道接缝。否则至少一岸已经由本篇 (1) 支付。这里初始原格可以在不同侧用任意不同的面划分。无需估计两份棱在公共平面上的交点数。

<a id="english"></a>

## English proof

Charge all pairs involving a rim entering the closed parent by $x_Pa_P$. The other contacting labels furnish full chords on the fixed facet. Sample this deterministic list, dropping eligibility from the estimate. Test a crossing against all sampled lines except its defining pair. If its face cell reaches the frame, inserting both definers makes it a vertex of a cell still reaching the frame. This follows by taking the segment to a frame contact. Independence gives the factor $\rho^2$.

By the planar line zone theorem the expected number of such vertices is $O(1+\rho a_P/q)$ for a constant-size frame. Multiplying by $q^2/\rho^2$ proves (1). At a crossing of two eligible parents, failure of the join criterion is paid on at least one original facet. The overlaid subdivision of these two facets is never charged.
