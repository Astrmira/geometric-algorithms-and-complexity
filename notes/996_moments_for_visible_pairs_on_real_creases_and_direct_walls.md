# 996　真实交线与原边墙上的可见角对矩

2026-12-23 · [角对表](995_separating_the_fixed_triangle_from_the_three_moving_side_prisms.md#price) · [稀疏标签对](516_direct_switches_outside_a_sparse_list_at_all_sampling_rates.md#main) · [同处两条重交线](883_two_different_heavily_crossed_pairs_at_a_true_triple.md#main) · [English proof](#english)

<a id="main"></a>

## 1　哪几类角对可以直接支付

现在给定一份小表，真实输入为 $S$，$s=1+|S|$。只对 995 中还要查可见事件的角对计费。用 $b_J$ 表示一条角对下的记录数。下文中秩至多一、有固定底高关系的角对已不需要任何 $b_J$。任意上端及其间直弦均先由角对名字固定。

**定理 1。** 设角对共 $P$ 条，有如下三类记录。

1. 所有落在角对投影开段上的原顶点共计 $V$ 次，按出现次数计。
2. 一批角对的投影各落在给定 $h$ 条平面直线上。每个投影原边与直线的孤立交点按至多 $B$ 份角对计。
3. 其余角对的空间弦各在一条真实交段 $f=T_i\cap T_j$ 内。记每条交段用了 $a_f$ 份，每个可见原边交点在其上按至多 $B$ 份计。$x_f$ 为从全部原边到这条交段的直接换面数，按 516 计两个方向。

取 $B\ge1$，令 $L(t)=1+\log(1+t)$。有
$$
             \sum_J L(b_J)^3\le C\left(P+V+Bhs+
             \sum_{f:a_f>0}a_f L(Bx_f/a_f)^3\right).              \tag{1}
$$
例如 $B=O(1)$，$h=O(s)$ 且对固定 $\eta>0$ 有
$$
                          a_f\le C_\eta(1+x_f)^{1-\eta}
                        \qquad(x_f>0)                             \tag{2}
$$
时，右边为 $O_\eta(P+V+s^2)$。此时还有某个 $\rho>0$ 使 $\sum_J(1+b_J)^\rho=O_\eta(P+V+s^2)$。这些结论对每份小样本单独成立，不需要大表中不可见的资料。

<a id="proof"></a>

## 2　按原定义对分摊

原顶点可用 $V$ 直接支付。第 2 类有 $O(Bhs)$ 个孤立交点，投影重合只在端点计。第 3 类在一般位置下，若一条原边在空间弦的严格下方可见，观察该原边的竖平面。两张支撑在原边开投影处的截段有内部横穿，弦上的点正是此横穿。若原边来自定义片，则它在本片上的高度已被固定，不可能严格在下方。若第三片仅以相对边界挡住，投影点还在另一条原边上。这要求两条原边的投影交点在无关的交线投影上，一般位置排除。遇交段端点、原顶点也由一般位置排除或已列作顶点。故有一次 516 的直接换面。上、下方向合计仍由 $x_f$ 控制。

设 $b'_J$ 为第 3 类中不计原顶点的数。对同一 $f$ 有 $\sum b'_J\le Bx_f$。函数 $(3+\log(1+t))^3$ 在 $t\ge0$ 凹，按 $a_f$ 取平均，再将其和 $L(t)^3$ 作常数比较，即得 (1)。对 $0<\rho<1$ 同理使用 $(1+t)^\rho$。

对当前 $S$ 自己使用 516 定理 1，取 $D=t$。名单中 $O(s^2/t)$ 对各截到 $t$，名单外合计至多 $C s^2\mathcal A(t)$，故
$$
            \sum_f\min(x_f,t)\le C s^2\mathcal A(t),\qquad
            \sum_{f:x_f>0} x_f^{1-\xi}=O_\xi(s^2)
                                    \quad(0<\xi<1).               \tag{3}
$$
第二式按 $2^j\le x_f<2^{j+1}$ 求和，$\mathcal A(t)=1+\alpha(\lceil t\rceil+2)$ 的任意正次幂分母已足够。把 (2) 的 $\eta$ 必要时降至小于一，用 $L(t)^3\le C_\rho(1+t)^\rho$。对 $x_f>0$，
$$
 a_f(1+Bx_f/a_f)^\rho
      \le a_f+B^\rho a_f^{1-\rho}x_f^\rho
      \le a_f+C_\eta B^\rho x_f^{1-\eta(1-\rho)}.
$$
零次换面只付长度。结合 (3) 得断言。$\square$

<a id="qualification"></a>

## 3　还不能略去什么

本篇的第 2 类只要求投影支撑相同，不要求所有弦在同一空间高度。第 3 类反而必须真正落在交线上，单有投影重合不足以从可见性推出直接换面。沿同一交线，被很多点切成的互不重叠角对虽有 $B=1$，仍未保证 (2)。这正是多次分片和同一点重用的区别。883 对同一结点两条不同交线同时很重有更强信息，不能拿来给一条孤立重交线随意加切口。对于没有固定底高关系、投影也不在上述支撑内的新对角线，仍须另给估计。

<a id="english"></a>

## English proof

Fix the small sample. Count projected vertex uses directly. On $h$ prescribed projection lines there are at most $O(Bhs)$ isolated edge crossings when each can be used $B$ times. For a spatial chord actually on a real intersection segment, a visible original edge strictly below the chord gives a direct switch in the vertical plane of that edge. The defining labels cannot supply the lower edge. Another intervening edge at the same projection is excluded in general position. Original vertex events are charged separately. Hence on $f$ the nonvertex counts sum to at most $Bx_f$. Average the concave function $(3+\log(1+t))^3$ over the $a_f$ fragments to obtain (1).

Apply Note 516 to this sample itself at degree $t$. The exceptional $O(s^2/t)$ pairs contribute at most $O(s^2)$ after truncation and all others at most $O(s^2\mathcal A(t))$. Dyadic summation gives (3). Under (2) apply concavity to $(1+t)^\rho$ for $0<\rho<1$ and then the last estimate of Section 2. This pays a positive power and therefore the cubic logarithm. The number of fragments per real pair is distinct from multiplicity at a single crossing. Projection onto the same line without the correct spatial height does not give a direct switch.
