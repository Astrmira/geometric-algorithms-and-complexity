# 726　同一个凸格中只须两端各有记录，不必预先配对

2026-12-19 · [English proof](#english) · [二元预测](607_vertex_prices_for_unsampled_differences_of_local_binary_patterns.md#main) · [固定平面格](722_pricing_retained_folds_in_one_fixed_planar_gap_by_the_ratio_of_counts.md#gap) · [线性目标](723_exponential_prices_at_internal_folds_chosen_by_a_linear_objective.md#main) · [负载](725_exact_marginals_for_both_trees_and_a_relative_load_bound.md#theorem)

<a id="main"></a>

## 1　任意选择许多子链

给定若干有界凸多边形，分别指定朝上的方向和横坐标。在每只的上凸链标出若干顶点，全部共 $n_0$ 份。每只多边形内给一组有标号的完整弦，由直线切出。每标签在同一只多边形内至多一条弦，允许不同多边形使用相同标签。假定弦不经过所用的上链顶点。以固定概率 $\theta>0$ 独立观察每标签，跨多边形共享同一结果。

观察以后可选若干记录 $(a,b,q)$，三者在同一条上凸链上按 $a<q<b$ 排列，$a,b$ 为标记顶点，$q$ 为二者间严格内部的任意顶点。令 $c_{aq}$ 为分开 $a,q$ 的弦标签集。要求其中没有被观察标签。相同 $(a,b)$ 的所有选择算作一段，允许有界份副本。规定

1. 每个标记顶点作为段的左端至多 $d$ 次；
2. 每个顶点 $q$ 在同一只多边形中作为所选第三项至多 $d$ 次。

各段可嵌套或交错。给斜率轴任一预定无原子概率测度 $\nu$，可逐多边形不同。按上链从左向右，边斜率递减。令 $I_{ab}$ 为从 $a$ 以后的第一条边到 $b$ 以前的末条边之间的开斜率区间，$I_q$ 为 $q$ 两侧斜率之间的开区间。只用 $\nu(I_{ab})>0$ 的段。

**定理 1。** 对所有这些选择的上确界，有
$$
    \boxed{\displaystyle
      \mathbb E\sup\sum_{(a,b,q)}
          \frac{\nu(I_q)}{\nu(I_{ab})}\,e^{c |c_{aq}|}
              \le C_{\theta,d} n_0 .}                            \tag{1}
$$
$c>0$ 只须依赖 $\theta$。可把指数中的 $|c_{aq}|$ 换为 $|c_{aq}|+H_q$，其中每份预定顶点的 $H_q$ 有统一指数矩，允许依赖全部观察结果。此时常数还依赖该矩。不要求给定各段或知道段的宽度次序。

<a id="density"></a>

## 2　总质量取决于端点表的长度

先固定一只多边形。将全部标记顶点的两侧斜率列到一条轴上，无穷端可忽略。分出的各开区间记为 $E$，仅保留有正测度的。记
$$
                    w(q)=\sum_E\frac{\nu(I_q\cap E)}{\nu(E)}.
$$
不论候选顶点有多少，都有
$$
       \sum_q w(q)\le 1+2\#\{\text{本链标记顶点}\},\qquad
       \frac{\nu(I_q)}{\nu(I_{ab})}\le w(q)
                           \quad (a<q<b).                         \tag{2}
$$
第一项由 $I_q$ 互不交。第二项因 $I_q\subseteq I_{ab}$，且与它有正质量相交的 $E$ 必整个包含在 $I_{ab}$ 内。没有标记的链不用列。式 (2) 允许各 $I_{ab}$ 在同一位置有无界重数。

<a id="proof"></a>

## 3　用两端分别预测而不枚举所有可能的起点

给每个上链顶点一行，按各弦的侧号记录，不在本多边形的标签全记零。两点的异或就是 $c_{aq}$。这些行的 VC 维有绝对上界。例如任取 $k$ 条弦，沿上链每条弦只引起至多两次变号，所以最多 $2k+1$ 个不同型。对各多边形单独用 607，不要求跨多边形的一张共同表。

由 607 存在价格 $b(q)$，每顶点都有统一指数矩，且每一对观测差为空的点同时满足 $|c_{aq}|\le C_\theta\max(b(a),b(q))$。减小指数后可用
$$
    e^{c(|c_{aq}|+H_q)}
                  \le e^{c' b(a)}+e^{c'b(q)}+e^{c' H_q}
$$
其中 $c'$ 可任意预先取足够小。给定一段时 $I_q$ 互不交，归一化权重之和至多一，若在同段重复则至多 $d$。故左端项合计由 $d^2\sum_a e^{c'b(a)}$ 支付，只对标记顶点求和。其余两项由 (2) 和每个 $q$ 的使用重数，至多
$$
                  d\sum_q w(q)\big(e^{c'b(q)}+e^{c'H_q}\big).
$$
右端已与所选的段和位置无关。取期望即得 (1)。$\square$

若有些标签的弦经过上链顶点，只要每个所用顶点的额外入射数有统一上界，可在该点任选符号并另付入射常数。沿一条凸链的型数仍为 $O(k)$，取每条过点弦的两个端点及相邻区间即可。

<a id="note"></a>

## 4　归一化的限制

用给定一只多边形的左端算一份总概率，只能得到 723 型的未归一化权重。这里允许把整份概率压缩到任何两个已登记端点之间，即使这段原质量任意小。关键是两端都落在同一份固定表中，并且每个实际使用的内部折点也在同一只多边形上。若两端只能从不相交的截面读出，不能把两条上链上的秩直接对齐。

<a id="english"></a>

## English proof

On the upper chains of fixed bounded convex polygons mark $n_0$ vertices in total. Give each polygon complete chords, at most one per label per polygon. Observe labels independently at rate $\theta>0$, sharing the result wherever a label occurs. First suppose the chords avoid the vertices used. After observation choose triples $(a,b,q)$ on a single chain with marked ends $a<q<b$. Let $c_{aq}$ be the set of labels separating $a$ and $q$, all required to be unobserved. Equal end pairs form one interval, allowing bounded copies. Each marked vertex starts at most $d$ intervals. Each vertex in a given polygon is used at most $d$ times as $q$. Intervals may cross or nest.

Fix an atomless slope law $\nu$ per polygon. Let $I_q$ be the open interval of slopes between the edges incident to $q$ and $I_{ab}$ the open interval between the first edge after $a$ and the last before $b$. Use only positive denominators.

**Theorem.** Uniformly over all these choices,
$$
  \mathbb E\sup\sum_{(a,b,q)}
          \frac{\nu(I_q)}{\nu(I_{ab})}
                     e^{c(|c_{aq}|+H_q)}=O_{\theta,d}(n_0),
$$
where $H_q$ may be zero or any quantity with a uniform exponential moment per fixed vertex. In the latter case the constants also depend on this moment.

Cut the slope line at both incident slopes of every marked vertex, ignoring infinite ends. For the positive-mass open pieces $E$ put $w(q)=\sum_E\nu(I_q\cap E)/\nu(E)$. On a chain with $k>0$ marks, $\sum_q w(q)\le 1+2k$ by disjointness. For every admissible triple $\nu(I_q)/\nu(I_{ab})\le w(q)$ because each relevant piece is contained in $I_{ab}$. Ignore unmarked chains.

Take a separate binary table for each polygon, with the signs at every vertex relative to the chord lines, and zeros for absent labels. Any $l$ chords give at most $2l+1$ patterns along the chain, hence bounded VC dimension. The differences are the separating sets. By 607 we have vertex prices $b(q)$ with bounded exponential moments and simultaneously $|c_{aq}|\le C_\theta\max(b(a),b(q))$ on all observed-empty pairs. Choose $c$ sufficiently small to dominate the exponential in the theorem by the sum of small exponentials in $b(a),b(q),H_q$ separately. The normalized masses sum to at most $d$ per interval counting repetitions. Thus the first term is bounded by $d^2\sum_a e^{c'b(a)}$ over marked vertices. The other two terms are bounded by $d\sum_q w(q)(e^{c'b(q)}+e^{c'H_q})$. These bounds hold before taking the supremum. Take expectations. $\square$

A bounded number of extra incidences per vertex can be charged separately with arbitrary tie signs. Pattern growth remains linear by counting the chord endpoints as well as the intervening intervals. Normalization requires both registered ends and the tested vertices on the same fixed polygon. Separate unreconciled transversals do not by themselves give this conclusion.
