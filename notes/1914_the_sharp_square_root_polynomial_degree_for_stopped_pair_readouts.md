# 1914　依次停读的两位置匹配，近似情形的多项式次数恰有平方根主幂

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [逆序基](1913_removing_ends_after_the_first_difference_with_a_reverse_basis.md#drop) · [完整词](1911_projection_growth_for_pairs_with_approximately_equal_prefixes.md#main) · [精确前缀](1907_first_differences_of_pairs_and_local_polynomial_evaluation_ranks.md#main) · [有限核验](../experiments/handbook_20261223/projection_growth_and_stopped_readouts.py) · [English proof](#english)

<a id="main"></a>

## 1　哪些条件决定次数

令 $m\to\infty$，有 $N=m^{O(1)}$ 个位置，端点数 $I=Nm^{1+o(1)}$，同层同位置至多 $m^{o(1)}$ 个端点。每端有一个实或复参数 $s_f$，模至多一。同一位置的不同参数相距至少 $m^{-O(1)}$。每个位置 $p$ 和每个读数时刻 $i$ 可以选一个次数至多 $k$ 的单变量多项式 $P_{p,i}$。在需要读数处置 $z_i(f)=P_{p,i}(s_f)$，要求 $|z_i(f)|\le1$。

每对在第 $\ell$ 处相差至少 $\rho=m^{-o(1)}$，在所有 $i<\ell$ 处相差至多 $\tau=m^{-\omega(1)}$。允许 $\tau=0$。参数、系数、一对的两个位置、层次全可协同选择。

**定理。** 分下列情形。

1. 每个端点只需读到自己的 $\ell$，则必有 $k\ge m^{1/2-o(1)}$。
2. 若全部时刻都要在所有端点上给出有界读数，仍只检查每对到自己分开时为止，则必有 $k\ge m^{1-o(1)}$。本项不需要参数间距。
3. 若 $\tau=0$，即使只读到自己分开的时刻，也必有 $k\ge m^{1-o(1)}$。本项不需要参数间距，也不需要任一大小界，只须本层不同。

以上三个主幂都能达到，允许每层全覆盖、位置间每对至多出现一次、每个位置的参数按层递增。

**上界工具给出的次数下界。** 设 $I\le m^C$。第 1 项对每个固定 $D$ 用 [1913 式 (4)](1913_removing_ends_after_the_first_difference_with_a_reverse_basis.md#examples) 得
$$
                      m^{1-o(1)}\le m^{C/D}(k+1)^2 .
$$
可只考虑 $k\le m$。让 $D$ 依次取任意大的常数。第 2 项改用 [1911](1911_projection_growth_for_pairs_with_approximately_equal_prefixes.md#main)，每个位置 $R_p(D)\le kD+1$，故右边只用 $k+1$ 的一次幂。第 3 项把多项式照常用于截止后的所有端点，允许任意大的尾部。用 [1907](1907_first_differences_of_pairs_and_local_polynomial_evaluation_ranks.md#main)，同样有 $R_p(D)\le kD+1$。三种次数下界得证。

<a id="example"></a>

## 2　每步在尚未截止的参数中分开一个端点

取两个大小均为 $m$ 的位置集。第 $j$ 层 $1\le j\le m$ 将左侧 $u\in\mathbb Z/m$ 配给右侧 $u+j$。在每个位置用参数 $s_j=j/m$。右侧恒取零读数，左侧在自己的当前层读一。若允许次数 $m-1$，按 $m$ 个节点作 Lagrange 插值，在第 $i$ 个时刻只对第 $i$ 层取一，其他层取零。满足第 2、3 项。

第 1 项在时刻 $i$ 只需控制 $s_i,\ldots,s_m$。当 $i\le m-2$ 时令 $A_i(s)$ 为把 $[s_{i+1},s_m]$ 递增映到 $[-1,1]$ 的仿射式，置
$$
               P_i(s)=\frac{T_k(A_i(s))}{T_k(A_i(s_i))},\qquad
               k=\left\lceil\sqrt m\,\log^2(2m)\right\rceil ,
$$
其中 $T_k$ 为 Chebyshev 多项式。因 $A_i(s_i)=-1-2/(m-i-1)$，
$$
              |T_k(A_i(s_i))|\ge \tfrac12\exp(c k/\sqrt m).
$$
这由 $T_k(\cosh u)=\cosh(ku)$ 和 $\operatorname{arcosh}(1+2/m)\gtrsim m^{-1/2}$ 即得。在当前参数上读一，以后各层参数读数模至多 $2\exp(-c\log^2(2m))$。倒数第二个时刻用一次插值，最后一个时刻用常数一。全部需读的值模至多一。已截止的参数上可以很大。这样第 1 项以 $m^{1/2+o(1)}$ 次达到，且以前各步的误差比任何固定负幂都小。$\square$

若只要求 $\tau\le m^{-C_1}$，同一例子的次数 $O_{C_1}(\sqrt m\log(2m))$ 足够。它说明在多项式间距下，极小的非零误差配合逐次停读就能改变主幂。这里的例子是读数匹配，没有给出平面弱网下界。

---

<a id="english"></a>

# 1914　The sharp square-root degree exponent for approximate pairs with stopping times

## 1　Three regimes

As $m\to\infty$, take $N=m^{O(1)}$ sites, $I=Nm^{1+o(1)}$ ends and at most $m^{o(1)}$ ends at any site in any one layer. Give each end a real or complex parameter $s_f$ of modulus at most one. At a given site distinct parameters are separated by at least $m^{-O(1)}$. At each site $p$ and each time $i$ one may choose a univariate polynomial $P_{p,i}$ of degree at most $k$. Wherever a readout is required, set $z_i(f)=P_{p,i}(s_f)$ and require $|z_i(f)|\le1$.

Each pair differs by at least $\rho=m^{-o(1)}$ at its layer $\ell$ and by at most $\tau=m^{-\omega(1)}$ at all $i<\ell$. We allow $\tau=0$. The parameters, coefficients, pairs and layers can be designed together.

**Theorem.**

1. If each end is read only through its own layer $\ell$, then $k\ge m^{1/2-o(1)}$.
2. If bounded readouts are supplied at all ends at all times, still comparing each pair only through its own layer, then $k\ge m^{1-o(1)}$. No spacing assumption is needed here.
3. For $\tau=0$, even if each end stops at its own layer, $k\ge m^{1-o(1)}$. There is no need for any spacing or size bounds in this case, only a difference at the specified layer.

All three exponents can be attained with every layer covering every site, no repeated pair of sites, and the parameters at each site increasing with the layer.

**Lower bounds on degree.** Write $I\le m^C$. In the first case [1913, equation (4)](1913_removing_ends_after_the_first_difference_with_a_reverse_basis.md#english) for each fixed $D$ gives
$$
                       m^{1-o(1)}\le m^{C/D}(k+1)^2 .
$$
It suffices to consider $k\le m$. Take $D$ arbitrarily large and fixed. In the second case use [1911](1911_projection_growth_for_pairs_with_approximately_equal_prefixes.md#english) with $R_p(D)\le kD+1$, so only the first power of $k+1$ is needed on the right. In the third case evaluate the polynomials on all ends even after stopping, allowing arbitrarily large tails. Apply [1907](1907_first_differences_of_pairs_and_local_polynomial_evaluation_ranks.md#english), again with $R_p(D)\le kD+1$.

## 2　Separating the first remaining parameter at each step

Take two sides of $m$ sites each. In layer $j$, $1\le j\le m$, match left $u\in\mathbb Z/m$ to right $u+j$. At every site use $s_j=j/m$. Use zero on the right and one on the left at the current layer. With degree $m-1$, Lagrange interpolation on the $m$ nodes at time $i$ gives one only on layer $i$ and zero elsewhere on the left. This achieves cases 2 and 3.

In case 1 at time $i$ control is needed only at $s_i,\ldots,s_m$. For $i\le m-2$ let $A_i$ map $[s_{i+1},s_m]$ increasingly and affinely to $[-1,1]$. Use
$$
               P_i(s)=\frac{T_k(A_i(s))}{T_k(A_i(s_i))},\qquad
               k=\left\lceil\sqrt m\,\log^2(2m)\right\rceil ,
$$
where $T_k$ is the Chebyshev polynomial. Since $A_i(s_i)=-1-2/(m-i-1)$,
$$
           |T_k(A_i(s_i))|\ge\tfrac12\exp(c k/\sqrt m)
$$
by $T_k(\cosh u)=\cosh(ku)$ and $\operatorname{arcosh}(1+2/m)\gtrsim m^{-1/2}$. At the current node the value is one, and at future nodes the modulus is at most $2\exp(-c\log^2(2m))$. For the penultimate time use linear interpolation and for the last use the constant one. Every required readout has modulus at most one. Values at expired nodes can be very large. This attains case 1 in degree $m^{1/2+o(1)}$ with earlier errors smaller than any fixed negative power. $\square$

For a prescribed $\tau\le m^{-C_1}$ requirement, degree $O_{C_1}(\sqrt m\log(2m))$ suffices in the example. At polynomial spacing a tiny nonzero error together with stopping can change the exponent. This is an example for matched readouts and supplies no planar weak-net lower bound.
