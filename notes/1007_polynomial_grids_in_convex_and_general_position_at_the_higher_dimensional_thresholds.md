# 1007　高维两档下界同时允许凸位置、一般位置与对数位整点

2026-12-23 UTC · [第一档](265_projecting_flat_queries_and_quadratic_moments.md#main) · [第二档](274_an_encoded_mean_in_quadratic_moment_lifts.md#main) · [余量](1006_quantitative_projection_and_empty_intersections_for_all_subsets.md#clearance) · [Bhore、Browne、Zheng 的富超平面构造](https://arxiv.org/pdf/2610.40982#page=10) · [English proof](#english)

<a id="main"></a>

## 1　同一份点表的三个性质

设 $s\ge1$ 和 $d$ 固定，$d_s=\binom{s+2}{2}$。对一切充分大的 $R$，下列各行均能在 $[-R^{C_d},R^{C_d}]^d$ 内用**凸位置且一般位置的整点**实现。一般位置指每 $d+1$ 个点仿射无关。最后一列既给出样本规模的量级，也给出必须使用的自由刺点数的量级。

| 条件 | 下界与样本数 |
|---|---|
| $d\ge d_s$ | $\Theta_s(R^{1+s/2})$ |
| $d\ge d_{s+1}-1$ | $\Theta_s(R^{1+s/2}\log R)$ |

每个测试都可取满维凸多胞体，对应的指定标号恰为其内部的样本，其余样本严格在外。每坐标的 $O_d(\log R)$ 位数在量级上已最优，因为格盒要容纳全部不同标号。这里的上下同阶只对所构造的各份样本成立。没有给任意样本的上界。

<a id="first"></a>

## 2　第一档把投影限制在严格凸图附近

用 265 的格子 $(x,y)=p$、所有富超平面 $H$ 和每个 $H$ 上的半数子集。取最大偶数 $q\le\sqrt{R/(2(s+1))}$。将 $p$ 映为所有一次与二次单项式 $v(p)$，其每个坐标为 $q^{O_s(1)}$ 量级以内的整数。每个 $H$ 的提升像落在一个至多 $d_s-1$ 维仿射子空间。以所有这些子空间和所有提升单点为表，大小 $q^{O_s(1)}$。

注意 $d_s\ge s+2$。选取整系数的 $T_0$ 将 $v(p)$ 读为
$$
                 (p,\|p\|^2,0,\ldots,0)\in\mathbb R^{d_s}.
$$
每个 $p_0$ 用最后的平方范数分量减去 $2p_0\cdot p$ 严格暴露，任意另一标号的函数值至少高一。由 1006 §1，可取 $L=q^{O_s(1)}$ 足够大，在这些函数值上改动都小于 $1/4$，同时使投影 $T$ 满足 (1) 的原像个数限制。各暴露余量至少 $1/2$。每个投影刺点在相关子空间上至多需要 $d_s$ 个原像，所以 265 的横截数下界保留。统一乘 $L$ 即得整点。

<a id="second"></a>

## 3　第二档在一个平方项中分开同列的标号

用 274 的点 $(x,y,z)$、映射
$$
             \big(x,y,(x_i x_j)_{i\le j},(x_i y)_i,\,y^2+\Lambda z\big),
             \quad \Lambda=q^6,\qquad 1\le z\le L=\lfloor(\log_2 q)/2\rfloor.
$$
此处 $q$ 为不超过 $\sqrt{R/(2(s+2))}$ 的最大偶数。274 的下界先对这份原表使用。原表是整点，坐标绝对值 $B=q^{O_s(1)}$ 以内。把 $x_1^2$ 替成
$$
                       x_1^2+\delta(z-L-1)^2
$$
且只改这一项。取 $\delta$ 为多项式大小正整数的倒数，使 $\delta L^2<\gamma/8$，其中 $\gamma$ 由 1006 §2 对原表给出。全部指定空交保留，因而横截数不降。

对任一 $(x_0,y_0,z_0)$，令 $\lambda=2\delta(L+1-z_0)/\Lambda>0$。在新表上取对角平方项之和，加上 $\lambda$ 倍最后一项，再减去 $2x_0\cdot x+2\lambda y_0 y$。它同在目标标号处的差恰为
$$
           \|x-x_0\|^2+\lambda(y-y_0)^2+\delta(z-z_0)^2.           \tag{1}
$$
因此有逐点暴露，最小余量至少 $\min(1,2\delta/\Lambda,\delta)$。统一清分母后仍是多项式格盒里的整点。这个次序很重要，原有同一 $(x,y)$ 上的 $z$ 序列本来共线，不能直接宣称严格凸位置。

## 4　一般位置及测试的厚度

两档都在需要时补零升至 $d$ 维。此刻的整点有多项式界，暴露函数的系数范数及严格余量的倒数也有同类界。对这份整点表重新用 1006 §2，选一个逆多项式尺度 $\epsilon$，小于新 $\gamma/8$，并使标号各移 $\epsilon$、指定凸包再增厚 $\epsilon$ 时仍严格排除全部未选标号。对每个 $d+1$ 元组排除仿射行列式为零。它们的乘积为非零多项式，总次数 $q^{O_d(1)}$，故可在微小盒内用同一个多项式分母的有理格选出所需一般位置。新凸包加 $[-\epsilon,\epsilon]^d$，全体指定标号在内部。由 1006，横截数不降。最后统一清分母，所得点集和凸多胞体仍在多项式格盒内。$\square$

<a id="english"></a>

## English proof

At each threshold in the table, the lower bound can be realized on integer points in convex and general position with $O_d(\log R)$ bits per coordinate. The tests can be full-dimensional polytopes with exactly the selected labels inside. This is a coordinate and position guarantee for the constructions of Notes 265 and 274.

For the first threshold keep all linear and quadratic monomials of the grid points. Apply Note 1006 to the lifted row flats and the individual points, starting at the map reading $(p,\|p\|^2,0,\ldots,0)$. There are polynomially many flats. Every point has a linear exposing functional with margin one and polynomially bounded norm. A polynomial denominator therefore suffices both to preserve strict exposure and to ensure the projection bound. Collect at most $d_s$ preimages for every piercing point and use Note 265.

For the second threshold first use the lower bound on the original integral data of Note 274. Add $\delta(z-L-1)^2$ only to the first diagonal square, with inverse-polynomial $\delta$ chosen by the all-subsets clearance estimate. The last coordinate already contains $\Lambda z$. Taking its coefficient to be $2\delta(L+1-z_0)/\Lambda$ gives the strictly positive difference (1) away from the chosen label. The old bound survives by Note 1006.

Clear denominators and pad by zeros when necessary. Apply the clearance estimate again and use the exposing margins to choose an inverse-polynomial perturbation radius. Avoid the product of all affine dependence determinants on a common polynomial grid. Thicken each selected hull by a small cube. Every selected label is interior, all others are outside, and any common piercing of new tests can be replaced by a common piercing of their old counterparts. Rescaling once more gives the stated integral bound.
