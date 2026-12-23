# 1018　把分隔格估计放回实际三维分割，闭格原边和自由角都已有总预算

2026-12-23 UTC · [投影四边格](620_slicing_all_interior_roof_vertices_without_a_moment_loss.md) · [同步列](983_synchronizing_both_roof_atlases_without_losing_the_column_moment.md#main) · [三列凸包](984_balanced_boundary_triangulations_with_full_fiber_conflict_moments.md#main) · [分隔格](1017_one_separator_cell_controls_a_whole_adaptive_simplex.md#main) · [English proof](#english)

<a id="main"></a>

## 1　大小两份都有原来的边缘分布

沿用 612 的三维大样本，$p=r/n$，$N=r^2+mp^3$。对 $2\le r\le n/2$，令 $p_0=p/2$。独立按标签进行下列动作。将 $A$ 以一半概率保留为 $A_0$，未保留的从小资料中隐去。在 $B$ 内按比例
$$
                         f=\frac{1-p_0}{2(1-p)}
$$
保留为 $B_0$。未保留的 $B$ 和原来的 $G$ 按同一概率 $f/(2-f)$ 给出 $G_0$，其余隐去。小资料只含三个带下标的集合。写 $R_0=A_0\cup B_0,L_0=R_0\cup G_0$。

$1/2\le f\le3/4$，小表各位概率恰为
$$
           p_0,\quad (1-p_0)p_0/2,\quad (1-p_0)p_0/2 .
$$
因此 620、983、984 可按原参数规则直接使用。小真标签为大真标签。给定小表，把已知真标签去掉，在 $G_0$ 上大真概率 $q_i=(1-f)/(2-f)\ge1/5$。在表外 $q_i\asymp p$，因为未保留的第一批单独已有 $p/2$，表外概率至少 $(1-p)^2$。条件独立仍成立。大权 $\mu_i=p+{\bf1}_{i\in L}$ 在每位的条件均值至多 $C q_i$，并且
$$
           q_i+\mathbb E[\mu_i\mid\mathcal S]\le C\mu_i^0,
                \qquad \mu_i^0=p_0+{\bf1}_{i\in L_0}.              \tag{1}
$$
后文可把已去掉的小真位的 $q_i,\mu_i$ 记为零。每次只须让指定的有界多个大真标签仍为真、大纯标记仍入小表，成功概率就有统一正下界。此处没有声称各分割块也会自动保留。

<a id="rim"></a>

## 2　在闭格上支付原边

在小表作 620 的 $\mathcal Q^*$。取 983 的 $V_Q$ 和 984 的三角剖分。令 $K_{Q\Delta}$ 为 984 的三列凸包。每个凸包都属于相应的 $Q$。取通常的一般位置。由于旧规则只读在场标签，可同时要求不在小表的标签的原边不在任何可能的小格上有意外切触。固定其他标签和方向，排除端点落在面上、直线穿过棱或与面平行等有限个零测事件即可。框可事先固定。

**定理 1。** 不要求小格邻接图有分隔性质，已有
$$
 \boxed{\begin{aligned}
 \mathbb E\sum_Q\left(1+|V_Q|+
       \sum_{i:\partial_{\rm rel}T_i\cap Q\ne\varnothing}q_i\right)&=O(N),\\
 \mathbb E\sum_{Q,\Delta}\exp\left(c\sum_{i:T_i\cap K_{Q\Delta}
                                      \ne\varnothing}\mu_i\right)&=O(N).
 \end{aligned}}                                                     \tag{2}
$$

**证明。** 表外原边遇闭格就进入开格，故按 620 的 $p_0 u_Q$ 计即可。对 $G_0$ 原边 $e$，按 628 第 2 节，其与 $Q$ 的交只投到投影边界。非空时沿 $e$ 取这一闭区间的一端，单点也允许。若投影在角上，该列已列出。正厚边开段上若是原顶点或与小真面相交，也已列出。否则高度严格在开列内且是边内点，投影若穿过该正边就会进入开格，若沿该边就不能是所取区间的端点。零厚边开段只能在两真面之间收缩，纯标记原边不通过无关两真面的交线，框在外部。故每次 $G_0$ 接触都至少命中 $V_Q$ 的一根闭列。按 983 对这些列求和得第一式。

给定小表，第二式中每一凸包已固定。对 $0<c\le1$ 用 $[0,2]$ 上指数割线和 (1)，得到
$$
 \mathbb E\!\left[\exp\left(c\sum_{i:T_i\cap K\ne\varnothing}\mu_i\right)
                 \middle|\mathcal S\right]
       \le\exp\left(C'c\sum_{i:T_i\cap K\ne\varnothing}\mu_i^0\right).
$$
取 $c$ 足够小，应用 984 即得。$\square$

<a id="free"></a>

## 3　自由角可以在整个凸包里移动

在小表的凸格图上，取任一份只依赖小表的子图和 1017 的递归分隔。可同时用若干份，每格出现次数有统一常数界。给大资料一批实际四面体，每只由其中一份子图上连通的格集覆盖。每个角在所用格集内某只 $K_{Q\Delta}$ 里，位置可以任意选，允许不在原来的三根竖列上。按 1017 选第一只分隔格 $C$。记 $r_\sigma$ 为真正进入四面体开部的大真标签数。

**推论 2。** 有随两份资料取值的价格 $V_C\ge1$ 使
$$
 \boxed{\displaystyle
        \mathbb E\sum_C e^{c V_C}=O(N),\qquad
            w_\sigma\le C'(V_C+r_\sigma).}                       \tag{3}
$$
在 $w_\sigma$ 中也可计入已去掉的小真面，因为它们被 $r_\sigma$ 支付。这里对全部合格选择同时成立，角的配对、切割方式和格集均可事后选。

**证明。** 为每个凸包任选一只代表点。对 1017 的每个节点，照搬 1015 的三段路。只改两处。

1. 从代表点到实际角的第一段不需排成前缀，它完全在固定凸包内，实际总权由该凸包的闭接触支付，真数也由该权支付。全部三段路仍是有界 VC 维的同一类，端点固定，允许中间拐点自由变化。
2. 在 1015 式 (2) 对零行比较时，观察差至多 $r_\sigma$。各角到同一内点的中段上，真横穿也至多 $r_\sigma$ 加端点例外。因此全证明只增加 $O(r_\sigma)$。

对第一段只需在每个节点取其全部凸包权的最大值。为验证这一步，给每个凸包赋小表质量
$u_K=\exp(c_0\sum_{i:T_i\cap K\ne\varnothing}\mu_i^0)$，$c_0$ 按 984 足够小。由上节的条件式，最大权扣掉常数倍 $\log(2+\sum_{K\ {\rm 本节点}}u_K)$ 有统一的条件指数矩。把 $u_K$ 作为 1017 的额外名字质量，仍有 $\mathbb E Z=O(N)$。其式 (3) 的求和对任意非负附加质量都适用，故得到 (3)。$\square$

**可直接使用的情形。** 任何预先取出的平面邻接子图都可以按平面分隔定理使用这一结论。更简单的是不作任何邻接假设，将每格单独作为一个节点。此时一只格中所有三列凸包的并可以含有大量分点，任取四角形成的四面体都只用**一份**该格价格。

**仍需证明的量。** 用于任意 $r$，须让实际四面体以足够的概率在小表中符合覆盖和自由角条件，控制归到每个分隔格的四面体负载及 $r_\sigma$。尤其当前没有证明整张三维邻接图有次线性分隔。$r<2$ 可用常数参数超平面切割，$p>1/2$ 已由 590 处理。

<a id="english"></a>

## English proof

The thinning in Section 1 preserves the exact laws of the two layouts at $p$ and $p/2$. Known real labels can be omitted. On a small pure mark the conditional real probability is $(1-f)/(2-f)$, and elsewhere outside the small table it is comparable to $p$. The conditional expected large weight is bounded by a constant times both that probability and the small weight.

For the actual small cells of Note 620, unmarked rims hitting a closed cell enter its interior by genericity. Use the open-cell estimate there. A small pure edge meets a cell only over its projected boundary by Note 628. Take an endpoint of the intersection. At a corner the fibre is recorded. Inside a positive side the endpoint must be an edge vertex or a hit on a real face, also recorded, since otherwise the projection would enter the open cell or continue along the side. A collapsed side requires a nongeneric edge contact with two unrelated faces. Note 983 thus pays the remaining closed rim incidences. Conditional independence and the exponential chord bound on $[0,2]$ transfer Note 984 to actual large weights. This proves (2).

In Note 1017 allow a corner anywhere in a fixed three-fibre hull. Its initial connector stays in that hull and costs at most the entire contact weight. Both the comparison to zero on rim coordinates and the middle segments to the common interior point now pay the actual observed open count. The maximum connector charge in each node has uniform exponential excess after a logarithmic allowance in the sum of small exponential hull weights, by the conditional estimate in Section 2. Add those small weights as mass in the separator summation. Their total expectation is $O(N)$, proving (3). Neither bounded separator loads nor a separator for the entire three-dimensional adjacency graph is assumed to have been proved.
