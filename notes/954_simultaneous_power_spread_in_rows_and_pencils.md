# 954　同一份早期表上的横坐标与斜率都能分散到任意固定正幂

2026-12-23 · [按秩选宽度](953_a_light_child_at_every_prescribed_rank_in_a_true_row.md#thresholds) · [仿射传播](746_polynomial_values_on_expanding_tables_of_approximate_lines.md#main) · [端点弦归一化](758_retaining_two_spread_parameters_and_the_five_time_intervals.md#scale) · [核验](../experiments/handbook_20261223/light_child.py) · [English proof](#english)

<a id="main"></a>

## 1　从比例趋零到次数至多任意小的幂

在 953 的条件下，取固定个数的 $0<\alpha_j<1$，另可加 $\alpha=1$ 来保证高度增长。用 953 的五段、$w_j,Q_j,B_j^*$，写
$$
         \omega_j=(2m/w_j)^{-\log^2(2m)} .
$$
早期行 $i$ 的方向 $s_i$ 以下取该行端点弦的斜率。$N,J$ 分别为早期表中的标号数和行数，$n=N+J$。

**定理 1。** 可以取一份早期子表，使 $N,J=m^{3+o(1)}$，所有度 $m^{1+o(1)}$，保有 758 的双侧密度条件和正纵向缩放、剪切、平移后的坐标界。写 $\tau,\tau_1$ 为变换后 $E,W$ 的高度上界，取整段最大值。对每个 $\alpha_j<1$ 同时有

* 每一行中任一跨度小于 $w_j$ 的横区间至多有 $4m^{\alpha_j}$ 个位置。
* 每个标号上任一长度 $\omega_j/4$ 的斜率区间至多有 $m^{\alpha_j+o(1)}$ 条关联行。
* 有 $|Y|,|b_i|\le O(n),\ 0\le s_i\le1$，且
  $$
       |Y_u-s_i x_u-b_i|\le\tau\quad ((u,i)\in\mathcal E),\qquad
       \tau\le Q_j^{-9B_j^*},\qquad
       \min_F H_i\ge Q_j^{10B_j^*}\tau_1
                       \ge Q_j^{20B_j^*}\tau .                     \tag{1}
  $$
  若已添加 $\alpha=1$，(1) 的高度关系也对这个指数成立。

在 $W,F$ 中，仍各有 $m^{3+o(1)}$ 行，每行有三组横向依次排列的早期标号，每组 $m^{1+o(1)}$ 项。组间横距至少为 $\max_{\alpha_j<1}w_j$。在每行各组三点的弓高上可使用 [751 §2](751_a_single_positive_singular_direction_carries_all_late_errors.md#late) 的分档和不交匹配结论。

**推论 2。** 沿对角子序列，可使每行及每束内的短区间最多含 $m^{o(1)}$ 项，统一短区间长度为某个 $\omega>0$。同时
$$
        (\tfrac{n}{\omega})^{\log^D(2m)}\tau
                  =o(\min_W H_i)
                           \quad\text{对每个固定 }D>0.             \tag{2}
$$
而且 $\min_F H_i/\tau_1$ 仍至少是 $2^{m^{1-o(1)}}$。短区间长度本身可以极小。

<a id="large"></a>

## 2　制造一份连通的早期表

从 953 的 $U$ 和 $E$ 的指定出现出发。按 758 §2 在大子表上最大化，指数取 $q=19/30$。其证明只用子集关联上界与总量，所以得到一张 $G$，两侧及所有度仍有定理的量级，任意两侧占比 $a,b$ 的边占比至多
$$
                   (ab)^{11/20},\qquad (ab)^{19/30}+o(1).          \tag{3}
$$
沿用 [749 式 (1)](749_several_ordered_row_sets_sharing_a_dense_set_of_labels.md#main) 的带线性项界，其计数形式写作 $I(X,Y)\le h((|X||Y|)^{2/3}+|X|+|Y|)$，$h=m^{o(1)}\to\infty$。可让 $h$ 支配所有规模与度的双向因子。由第一式，$G$ 连通。

$G$ 的全部标号在 $W,F$ 中各仍有至少 $m^{1-o(1)}$ 次指定出现。故各段均有 $m^{3+o(1)}$ 行允许剪到相同的 $l=m^{1+o(1)}$ 项。它们的任意 $l/\log^4(2m)$ 项都有所有所需横距，因为每个 $\alpha_j<1$ 固定。由 751 §2 取三组及大弓高。用其中一个 $W$ 的弓高照 758 §3 归一化。具体地，令 $S$ 为 $G$ 中端点弦方向的极差，先减最小斜率乘 $x$。沿连通路径，纵向振幅至多为 $n(S+2\tau_{\rm old})$，这里下标表示缩放前。已知某个弓高至少为 $\min_W H_{i,\rm old}/32$，故
$$
             S\ge \min_W H_{i,\rm old}/(64n).
$$
纵坐标平移后除以 $S$，得 (1) 的前三项坐标界与各个高度界。对每个 $j$，$Y$ 到 $\operatorname{span}(1,x)$ 的一致距离至少为 $w_j/4$，因为有两行斜率相差一，且两条端点弦的横距都至少为 $w_j$。

## 3　极窄的方向分量不能含太多标号

固定 $j$，记 $\alpha=\alpha_j,\ w=w_j,\ \omega=\omega_j$。在一个长度至多 $2\omega$ 的方向区间内，把行按共用标号分成连通分量。每个这种分量的标号数至多
$$
                              m^{2+\alpha+o(1)}.                   \tag{4}
$$

取区间左端 $s$。沿同行移动，$Y-sx$ 改变至多 $2\omega+2\tau$。故任一分量上的 $Y-sx$ 到某个常数的距离至多 $2n(\omega+\tau)$。若该分量最初有至少 $m^{2+\alpha} h^5$ 个标号，则可传播到全表。下面补上从小比例出发的步骤。

记已标标号的占比为 $a$。它们至少承担 $(11/20)a$ 比例的关联。也可直接用最小度，起初至少有 $m^{3+\alpha}h^4$ 次关联。不足或等于 $4m^\alpha$ 个已标位置的行合计至多有 $4h m^{3+\alpha}$ 次这类关联。故可以选出有两个相距至少 $w$ 的已标位置的所有行，它们与已标标号的关联至少占全表 $a/4$。记这些行的占比为 $b$。由 (3) 得
$$
                  a/4\le(ab)^{11/20},\qquad
                  b\ge 4^{-20/11}a^{9/11}.
$$
把这些行全部标出，再把其邻标号全部标出，后者占比至少 $(11/20)b$。每次也保留旧标号。因此 $O(1+\log\log m)$ 步可达某个固定正比例。所用数值传播是两点插值，每轮至多把旧误差加上 $2\tau$ 再乘 $8/w$。这一段结束时误差至多 $(2n/w)^{O(1+\log\log n)}(\omega+\tau)$。

现在用 746 引理 1，或按该引理继续插值同样量级的轮数。由 (1) 和 $\log^2(2m)\gg\log\log n$，最终全表误差为 $o(w)$。这与一致距离下界矛盾，故有 (4)。界对所有区间和分量一致。

<a id="incidences"></a>

## 4　从方向分量再收一次关联费

每个分量中若有 $A$ 个标号和 $D$ 条行，则
$$
         Dm/h\le h((AD)^{2/3}+A+D),\qquad
         D\le m^{o(1)}(A^2/m^3+A/m)\le m^{1+2\alpha+o(1)}.          \tag{5}
$$
将方向轴按长度 $\omega$ 分成半开区间，再按分量切开。每条行只用一次。固定 $0<\lambda<1-\alpha$，在每个分量内标出度至少 $k=m^{\alpha+\lambda}$ 的标号。这些标号在本分量中的总关联数至多
$$
                             m^{o(1)}(D^2/k^2+D).
$$
这是对它们及本分量的 $D$ 条行再次用关联上界，吸收标号侧线性项后分两种情形即得。合计使用 $\sum D=J$ 以及 (5)，需去掉的关联数至多
$$
                            m^{4-2\lambda+o(1)}+m^{3+o(1)}=o(I).
$$
在同一格内，一个标号的所有关联若非空，必在同一分量。去掉所标关联后，任一闭区间长 $\omega$ 至多遇两格，故每束在其中至多 $2k$ 条。可对 $\lambda\downarrow0$ 缓慢对角选择，仍只去掉 $o(I)$ 次。对所有固定多个指数一起处理。

最后照 758 §4，用 $p=63/100<19/30$ 在剩余大子表上再最大化。两侧和关联均留下 $1-o(1)$ 的比例，最小度至少是原平均度的一半。归一化的边占比界为 $(ab)^{27/50}$ 和 $(ab)^{63/100}+o(1)$。重算端点弦的方向改变至多 $2\tau/w_j=o(\omega_j)$。再作 $Y\mapsto Y/2+x/4$ 并重算端点弦，$\omega_j/4$ 的终区间在原方向轴上可放进一个长 $\omega_j$ 的区间。高度全体同比缩放。对最终标号集再在 $W,F$ 上取一次 751 的长行即可。$\square$

## 5　同一组坐标上作多次连线和求交

推论 2 取 $\alpha_1=1/k$ 及 $\alpha_2=1$，$k\ge2$，先固定 $k$ 再令 $m$ 足够大。置 $\omega=\omega_1/4$。由于 $\log(n/\omega)=O(\log^3(2m)\log Q_1)$，$m^{1/k-o(1)}$ 支配对任意固定 $k$ 所需的对数幂。对第 $k$ 步同时保证 $D\le k$、短区间内项数至多 $m^{2/k}$ 及第二段增长至少 $2^{m^{1-1/k}}$，即可对角取列。

在此表上，从真实早期点开始，轮流用两点连线和两线求交，只在实际早期关联处选输入，并要求两点横距或两线斜率差至少 $\omega$。输出以两点定一条早期行，或两行定一个早期标号。允许不同表达式给出同一目标。对于深度至多任意固定对数幂的全部表达式，所得点坐标或直线的斜率、截距误差仍为 $o(\min_W H_i)$。

事实上真坐标绝对值为 $O(n)$，每一步的除数至少为 $\omega$，真关联的竖直误差至多 $\tau$。在输入误差 $e\le\omega/4$ 时，先把真实的两个点或两条线直接代入公式，再用 $|1/u-1/v|=|u-v|/|uv|$，新误差至多 $(n/\omega)^C(e+\tau)$，$C$ 为绝对常数。对数幂轮内始终可用此界，因为 $\tau$ 本身满足 (1)，且 (2) 中的对数幂次可再提高。这只保证可以自由选足够分开的输入，尚未控制从多少个初始点就能给出全部推导。$\square$

<a id="english"></a>

## English proof

Use the common sites of Note 953. Maximizing the incidence objective of Note 758 gives (3) and a connected early table. A large bow height from the next interval normalizes the slope range to one and bounds $\tau$ by (1). The distance of $Y$ to affine functions of $x$ is at least $w_j/4$ for each fixed exponent below one.

Fix one such exponent $\alpha$ and a direction interval of length $2\omega$. Inside a connected component the oscillation of $Y-sx$ is at most $2n(\omega+\tau)$. If it had $m^{2+\alpha}h^5$ sites, rows having at most $4m^\alpha$ marked sites could account for only a small fraction of marked incidences. The other rows allow interpolation. Their fraction is at least a constant times $a^{9/11}$ for marked fraction $a$ by (3). This reaches constant density in $O(1+\log\log m)$ rounds. Note 746 then finishes propagation, contradicting the affine distance bound. This proves (4).

The incidence bound first gives (5) on each component. Applying it a second time to the sites of degree at least $m^{\alpha+\lambda}$ within each component shows that their total incidence mass is $o(I)$ after summing over disjoint slope bins. Delete these flags and repeat the density maximization with a slightly smaller exponent. Recomputing endpoint chords moves their slopes by $o(\omega)$. A diagonal choice of exponents gives subpower occupancy on both sides with (2). The last assertion follows by direct perturbation of the join and meet formulas at separated inputs.
