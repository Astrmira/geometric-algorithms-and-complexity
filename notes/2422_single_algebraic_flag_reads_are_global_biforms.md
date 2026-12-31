# 2422　只有一个额外旗读数时，低次近似方程迫使它来自全局双次数多项式

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2372](2372_a_common_taylor_polynomial_on_all_good_directions.md) · [2373](2373_merging_neighboring_centers_and_extending_to_all_labels.md) · [2420](2420_finite_contact_jets_by_divisibility_at_zero_and_one.md) · [2421](2421_tracking_higher_derivatives_of_nearby_algebraic_branches.md) · [有限核验](../experiments/handbook_20261223/two_thresholds_contact_jets_and_implicit_derivatives.py)

<a id="main"></a>

<a id="s1"></a>

## 1　单个读数的判别

沿用 [2421](2421_tracking_higher_derivatives_of_nearby_algebraic_branches.md) 的图和参数 $K$。令 $d,e\ge0$，$n\ge1$，$J=K+n+d+e+2$，且
$$
                     J^{100}\le\min(m,L),\qquad \tau\le e^{-L}.
$$
给每点一个次数至多 $e$ 的实多项式 $A_p(S)$，每行一个次数至多 $d$ 的实多项式 $D_i(X)$。每面旗有一个实数 $w_{pi}$，模至多一，两端各自的拟合误差至多 $e^{-L}$。假定还有一个复多项式 $H(X,Y,S,Z)$，总次数至多 $n$、最大系数模为一，且
$$
                      |H(x_p,y_p,s_i,w_{pi})|\le e^{-L}
                        \qquad(p\sim i).                           \tag{1}
$$
则存在实 $F\in\mathcal H_{d,e}$，使两端多项式到
$$
             F(x_p,y_p,S,y_p-Sx_p),\qquad F(X,s_iX+b_i,s_i,b_i)
$$
的系数误差全部至多 $\exp(-L/J^{10})$，且 $\|F\|_{\rm rep}\le m^{O_C(1+d+e)}$。

若输入关联与两端拟合以及 (1) 都精确，结论也精确。可以让 $L$ 任意大，再用有限维像空间闭合。注意 (1) 使用的是三个自由坐标，不能拿原来的关联等式充当它。

<a id="s2"></a>

## 2　先从两条纤维得到两个导数

记 $z=(X,Y,S)$，$z_0=(x_p,y_p,s_i)$。若 $H$ 不含 $Z$，由 [2421 式 (3)](2421_tracking_higher_derivatives_of_nearby_algebraic_branches.md#s2) 立刻矛盾。对 $H$ 作系数模小于 $e^{-2L}$ 的扰动使其关于 $Z$ 在 $\mathbb C(z)$ 上无重根，最高次不变，再令最大系数模为一。可沿 $Z^k-1$ 方向取一般扰动，$k$ 为原来的 $Z$ 次数。于是 (1) 右侧至多改为 $2e^{-L}$。

用邻居插值得 $\|D_i\|,\|A_p\|\le m^{O_C(1+d+e)}$。将 $H$ 限制到行上并代入 $D_i$，即看
$$
                   H(X,s_iX+b_i,s_i,D_i(X)).
$$
次数至多 $n(d+1)$，在所有邻居的实际横坐标上至多为 $e^{-L+O_C(J^2\ln m)}$。同理，点端代入 $A_p$ 得到次数至多 $n(e+1)$ 的一元式。两端分别插值，系数都小于 $e^{-L/2}$。

取 $\lambda=\exp(-L/J^3)$ 用 [2421](2421_tracking_higher_derivatives_of_nearby_algebraic_branches.md#s1)，称该文留下的旗为好旗。固定一面好旗，将行平移到精确过中心，考察两条复直线
$$
    (x_p+t,y_p+s_it,s_i),\qquad (x_p,y_p,s_i+t),
                    \qquad |t|\le R=e^{-J^{11}} .
$$
沿它们分别取 $D_i(x_p+t)$ 和 $A_p(s_i+t)$。平移和代入只损失 $\exp(O_C(J^2\ln m))$ 倍并增加这个倍率乘 $\tau$，所以 $H$ 的模都小于 $e^{-L/3}$。由 [2371 式 (2)](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md#s3) 与 [2421](2421_tracking_higher_derivatives_of_nearby_algebraic_branches.md#s1) 的非小系数，沿各条直线处处到某个根的距离至多 $e^{-L/(4J)}$。两种读数在中心之差至多 $2e^{-L}$，故可取**同一个**中心根 $h$，使它在两盘内到相应读数的距离都至多 $e^{-L/(5J)}$。此处用 [2371 第 4 节](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md#s4) 的根差比较，允许沿路最近根的编号发生变化。

由于两个拟合式的次数上限分别为 $d,e$，在中心用 Cauchy 估计即得
$$
               |P^{d+1}h(z_0)|+|Q^{e+1}h(z_0)|
                                     \le e^{-L/(6J)} .
$$
损失至多 $2J! R^{-J}$，这里 $J!$ 可取为 $\lceil J\rceil!$。这一步只给出了纯方向导数。[2421 式 (2)](2421_tracking_higher_derivatives_of_nearby_algebraic_branches.md#s1) 进一步给出在**整个三重圆盘**上
$$
              |h|\le8,\qquad |P^{d+1}h|+|Q^{e+1}h|
                                           \le 10e^{-L/J^3}.        \tag{2}
$$
因此对它们求混合导数也有余量。

<a id="s3"></a>

## 3　把同一根的有限展开换成全局读法

移到 [2420 第 3 节](2420_finite_contact_jets_by_divisibility_at_zero_and_one.md#s3) 的中心坐标 $(\xi,\nu,\zeta)$，用半径 $R$ 的盘。取权次上限 $N=4J^2$，向上取整。对 (2) 作 Cauchy 估计，再用 [2420 式 (1)](2420_finite_contact_jets_by_divisibility_at_zero_and_one.md#s1)。得到一个复多项式 $F_f\in\mathcal H_{d,e}$，下标 $f$ 是该旗，在代入 $B=Y-SX$ 以后有
$$
            \|[h]_{\le N}-F_f\|_{\rm coeff}
                             \le e^{-L/J^4},\qquad
            \|F_f\|_{\rm rep}\le\exp(J^{16}).
$$
第一项在中心坐标中算。事实上读到 $N$ 阶只花 $R^{-N}\exp(O(N))$，换回原代表的损失也在后一上界内。

沿两条过中心的纤维，限制多项式的次数分别至多 $d,e$。在中心坐标中分别令 $\nu=\zeta=0$ 或 $\xi=\nu=0$ 就是这些限制。用第 2 节的读数比较再取一元系数、平移回去，并把行移回原截距，得
$$
              \|(F_f)_p-A_p\|,\ \|(F_f)_i-D_i\|
                                             \le e^{-L/J^5}.       \tag{3}
$$
这里下标 $p,i$ 表示第 1 节的两种限制。还有更重要的全域系数式
$$
                 \|H(z,F_f(z))\|_{\rm coeff}\le e^{-L/J^5},         \tag{4}
$$
简写 $F_f(z)=F_f(X,Y,S,Y-SX)$。事实上代入式的权次至多 $2n(1+d+e)\le N$。只比较到 $N$ 阶，就可用 $[h]_{\le N}$ 代掉 $F_f$，再用 $H(z,h(z))=0$。所有系数乘积和坐标平移的代价至多 $\exp(O_C(J^{19}))$，由 $L\ge J^{100}$ 吸收。此处必须先在复系数上证明 (4)，不能提前取实部。

<a id="s4"></a>

## 4　合并好旗

两面相邻好旗 $f,g$ 共享点或行。由 (3)，在 $g$ 的中心，两份 $F_f,F_g$ 的值之差至多 $e^{-L/J^6}$。若共享的是行，先代入该行的精确位置，再用 $\tau$ 和系数上界回到实际点。在这个中心的整个 [2421 式 (1)](2421_tracking_higher_derivatives_of_nearby_algebraic_branches.md#s1) 圆盘内，由 (4) 及非小系数，两份多项式均距某个根至多 $e^{-L/J^7}$。再用 [2371 第 4 节](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md#s4) 比较两份近根，整个盘上差至多 $24k e^{-L/J^7}$。按三元 Cauchy 估计、平移和 [2418 第 3 节](2418_singular_counts_with_growing_flag_bidegrees.md#s3) 的代表恢复，
$$
                       \|F_f-F_g\|_{\rm rep}\le e^{-L/J^8}.
$$

好旗保留 $1-o(1)$ 比例。由 [2373 第 1 节](2373_merging_neighboring_centers_and_extending_to_all_labels.md#s1)，有一个连通分量在两侧各占 $1-o(1)$ 的顶点。用其中一面旗的多项式作公共读法，沿简单路径只损失多项式倍。现在可取实部，(3) 给出该分量内两端的系数误差上界 $e^{-L/J^9}$。用 [2373 第 2 节](2373_merging_neighboring_centers_and_extending_to_all_labels.md#s2) 的传播，门槛改为 $d+e+1$，轮数至多 $O(K^3\ln m)$。每轮作一次插值，增加的误差至多为 $\tau\exp(O_C(J^{17}))$ 加原拟合误差，再乘 $m^{O_C(J)}$。因此全图误差至多 $e^{-L/J^{10}}$。公共读法在实际旗上有界，最后由 [2418 式 (4)](2418_singular_counts_with_growing_flag_bidegrees.md#s3) 收紧代表系数上界。
