# 2482　对所有需要的导数同时避根，控制分割边界附近的旗数

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2453](2453_a_weighted_vector_of_all_derivatives_of_the_cutting_polynomial.md) · [2481](2481_brackets_span_both_polynomial_lifts_at_every_position.md) · [有限核验](../experiments/handbook_20261223/brackets_partitions_and_merging_of_flag_potentials.py)

<a id="main"></a>

<a id="s1"></a>

## 1　分离条件与结论

仍取 [2481](2481_brackets_span_both_polynomial_lifts_at_every_position.md#s1) 的曲线和 $D=2+r$。两侧坐标模至多 $\exp(Wm^{o(1)})$，其中 $W\ge\ln(2m)$。每面旗满足
$$
       |y_p-s_ix_p-b_i|,\quad
       \|u_p-v_i-\mathbf f(x_p,s_i,b_i)\|_\infty\le e^{-Wm^\rho}.
$$
$\rho>0$ 固定。同行不同邻点的横距、共点不同邻行的斜率差都至少为 $e^{-W}$。图可任意取子图。

取 $0<c<\rho/8$ 固定，$F$ 为提升点空间中次数 $n\le m^{c+o(1)}$ 的非零多项式，最大系数模为一。标出满足
$$
                       |F(P)|\le e^{-Wm^{\rho/3}}                 \tag{1}
$$
的点。若图有 $N$ 个点、$L$ 条行，则接触标出点的旗数至多
$$
             m^{o(1)} N+m^{(D+1)c+o(1)}L .                        \tag{2}
$$
反向也有此界，交换 $N,L$。对偶误差中 [2481](2481_brackets_span_both_polynomial_lifts_at_every_position.md#s1) 的次幂损失不影响以下证明。

<a id="s2"></a>

## 2　一次避根供全部微分使用

列出 $F$ 的全部普通偏导 $G=\partial^\alpha F$，$0\le|\alpha|\le n$。对每个 $G$，再施以 [2481](2481_brackets_span_both_polynomial_lifts_at_every_position.md#s3) 的全部后缀，所得多项式记为 $H$，包括 $G$。一共至多 $m^{Dc+o(1)}$ 份。各 $H$ 与一阶、二阶偏导的次数至多 $m^{c+o(1)}$，在坐标界扩大两倍的盒上模至多 $\exp(Wm^{c+o(1)})$。确实，普通偏导最多付 $n!$，其后只有 $O(d+1)$ 层，每层以次数 $O(d+1)$、系数和至多 $\exp((2d)^{O(1)})$ 的多项式乘一次微分。

固定一条行 $i$，将每个 $H$ 限制到它的曲线 $\gamma_i$ 上。除去恒零限制，每个限制次数至多 $m^{c+o(1)}$。删去横坐标距任一复根小于 $e^{-W}/3$ 的旗，每根至多删一面。合计每行至多删 $m^{(D+1)c+o(1)}$ 面。在余旗的横坐标 $x$ 上，由对数导数公式
$$
         |(H\circ\gamma_i)'(x)|\le 3e^W m^{c+o(1)}
                                      |(H\circ\gamma_i)(x)| .
$$
恒零与常数限制也满足此式。

沿曲线微分等于作用 $D(s_i)$。把函数值与导数移回实际点 $P$，用上面的模界及关联误差，得到
$$
           |D(s_i)H(P)|\le B(|H(P)|+\epsilon),
       \qquad B=\exp(Wm^{o(1)}),\quad \epsilon=e^{-Wm^{\rho/2}}.    \tag{3}
$$
以下 $B$ 可逐次增大。若一个点还剩至少 $J+1$ 个邻行，用它们中任意 $J+1$ 个斜率在 (3) 作一元插值。斜率间距至少 $e^{-W}$，模至多 $\exp(Wm^{o(1)})$，$J=4d+2$。因此将左方改为任一 $|D_jH(P)|$ 后仍成立。

<a id="s3"></a>

## 3　从复合微分回到普通偏导

对一个串从右向左用上式，每步的输入已在后缀表中。串长为 $m^{o(1)}$，故把最后的模用 $|G(P)|+\epsilon$ 控制，倍率仍为 $\exp(Wm^{o(1)})$。由 [2481](2481_brackets_span_both_polynomial_lifts_at_every_position.md#s2) 的表示式与展开系数界，对每个普通坐标 $z$ 有
$$
                 |\partial_z G(P)|\le B(|G(P)|+\epsilon).
$$
若此点还满足 (1)，迭代至多 $n$ 次，所有 $G(P)$ 都至多为 $\exp(Wm^{c+o(1)})e^{-Wm^{\rho/3}}$。再用 Taylor 公式恢复 $F$ 在原点的系数，代价也至多 $\exp(Wm^{c+o(1)})$。与归一化矛盾。因此每个标出点删后至多剩 $J$ 面旗，加回逐行删除量即为 (2)。$\square$

这里没有对分割多项式的零集取光滑部分。即使某些曲线整条落在零集上，同一张偏导表仍能检验后续各阶。
