# 2478　固定七项后，例外二次画法在一个有限数域内成为正则孤立解

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1324](1324_a_height_contraction_for_the_relative_scales_on_one_projective_line.md) · [2471](2471_seven_infinitesimal_motions_of_an_exceptional_quadratic_drawing.md) · [2475](2475_separating_first_and_second_order_motion_by_height.md) · [2477](2477_rational_recovery_of_quadratic_drawings_without_root_choices.md) · [有限核验](../experiments/handbook_20261223/seven_motions_of_quadratic_incidence_drawings.py)

<a id="main"></a>

<a id="s1"></a>

## 1　选一份有理的归一条件

取 [2477](2477_rational_recovery_of_quadratic_drawings_without_root_choices.md#s1) 的 $K$。对 [2471 式 (1)](2471_seven_infinitesimal_motions_of_an_exceptional_quadratic_drawing.md#s1) 的画法作共同变换
$$
           X'=\frac{aX+b}{cX+d},\qquad
           Z'=\frac{\lambda Z+g(X)}{(cX+d)^2},
           \qquad ad-bc\ne0,\quad\lambda\ne0,\quad\deg g\le2 .       \tag{1}
$$
只要求分母在各点处非零。每条行仍是次数至多二的多项式图像。对行系数而言这是共同的可逆仿射变换，故也保持 [2477](2477_rational_recovery_of_quadratic_drawings_without_root_choices.md#s1) 的两种恢复规则。求导给出 [2471 式 (3)](2471_seven_infinitesimal_motions_of_an_exceptional_quadratic_drawing.md#s1) 的全部运动。反变换仍是同型，且每面旗的方程只乘一个非零因子，故正则性可在任一套坐标下检查。

可将一条行上三点的 $x$ 变成三个互异的有理数，位长 $O(\ln m)$。并且 $a,b,c,d$、逆矩阵分量、各个 $1/(cx_p+d)$ 都有 $m^{O(1)}$ 上界。先送到 $0,1,\infty$，使用原横距，矩阵与逆都有这种界。此时每点有一份齐次代表 $(A_p,B_p)$，范数及其倒数均至多 $m^{O(1)}$。再送到 $B_p/(A_p-j B_p)$。从 $2,3,\ldots,2|P(K)|+3$ 可选一个整数 $j$ 使全部分母模至少为固定负幂。若 $B_p$ 很小，直接用 $A_p$ 的下界，其余每点至多排除一个整数。

这三点还可同时把 $z'$ 指定为零，再选第四点指定 $z'=1$。先用原 $x$ 插值减去前三点的二次式。至少还有一点的差模大于固定负幂。确实 [2472 第 1 节](2472_three_internal_height_bands_for_a_quadratic_drawing.md#s1) 的 $F_0$ 在模去纯 $X$ 项后仍有固定负幂的系数下界，在 $K$ 上用 [2369](2369_complex_polydiscs_from_separated_stars.md#s1) 即可。取这点作第四点，可使 $\lambda,\lambda^{-1}$ 和 $g$ 的系数也在 $m^{O(1)}$ 以内。

固定这七项以后，七维运动全部消失。一个在三处为零的二次以下横向速度恒零。纵向速度再由前三处的零值要求消去 $g$，由第四处消去缩放。在 [2475](2475_separating_first_and_second_order_motion_by_height.md#s4) 的方程组上添此七项，即得列满秩的 Jacobian。选独立行就是有理系数的正则方程组。

<a id="s2"></a>

## 2　先让有理运算的次数足够小

用 $X_p,Z_p,Q_i$ 表示归一以后的各点与曲线。由 [2477 第 4 节](2477_rational_recovery_of_quadratic_drawings_without_root_choices.md#s4)，只须把 $s=m^{o(1)}$ 个种子分量当作变量 $\xi$，其余全部分量均可写为 $\xi$ 的有理式，分母在当前值不为零。每一步只对固定多个输入作有界次有理运算，系数均为固定小整数。总深度为 $o(\ln m)$。所以各式可用次数、系数一范数的对数均至多 $m^{o(1)}$ 的整数分子、分母表示。把所有原方程和七个归一条件代入，每条方程只清本身的分母，同一预算仍够。

此时在 $\xi$ 上的 Jacobian 仍列满秩。若有一个种子方向给全部方程零导数，沿上述有理式求导就给归一后的全部分量一份零运动，而种子分量正是原参数。清分母只乘非零因子。因此能选 $s$ 个整系数方程 $f_i$，在当前 $\xi$ 处有非零 Jacobian 行列式。

<a id="s3"></a>

## 3　次数与绝对对数高度的上界

记 $D=m^{o(1)}$ 为 $s$、各 $f_i$ 的次数和系数一范数对数的共同上界，取 $D\ge2$。由隐函数定理，
$$
                  f_i(X)+t X_i^{D+1}=0,\qquad 1\le i\le s
$$
在充分小的实 $t$ 上有一支解趋于 $\xi$。取单项式表 $0\le\alpha_i\le D$，长度 $N=(D+1)^s$。以某个 $X_j$ 乘表中一项，凡有 $X_i^{D+1}$ 就代为 $-f_i/t$。每次总次数严格下降，沿任一路至多 $sD+1$ 步。因此有 $N$ 阶矩阵，元素为 $t^{-1}$ 的整系数多项式，次数、系数一范数的对数都是 $m^{o(1)}$。对这支解求值，单项式列是非零特征向量，对应特征值就是该解的第 $j$ 个坐标。此处没有用到单项式在商环中独立。

取特征多项式。它在特征值变量上首一，取关于 $t^{-1}$ 的最高非零系数，便得一个非零整系数多项式，在 $\xi_j$ 为零。只需乘回合适的 $t$ 次幂再令 $t\to0$。其次数至多 $N$，系数一范数的对数至多 $N(\ln N+m^{o(1)})$。由各处乘积公式或整数多项式的根高度界，$\xi_j$ 的绝对对数高度至多 $\exp(m^{o(1)})$。合并 $s$ 个种子的域次数至多 $N^s$，再沿生成计划每轮只把高度加一放大固定倍。故在某个有限数域 $L\subset\mathbb R$ 中有
$$
         [L:\mathbb Q],\quad
         \max_p h_0(X_p),\quad\max_p h_0(Z_p),\quad
         \max_{i,j} h_0([X^j]Q_i)
                             \le \exp(m^{o(1)}) .                  \tag{2}
$$
这里 $h_0(a)=h_0([1:a])$，用 [1324](1324_a_height_contraction_for_the_relative_scales_on_one_projective_line.md) 的绝对对数射影高度。三个锚点给出的横坐标交比和 $X_p$ 只差一份有理分式线性变换，因而所有有定义的横坐标交比都在 $L$ 内。(2) 的右边可能超过 $m$ 的任意固定次幂。
