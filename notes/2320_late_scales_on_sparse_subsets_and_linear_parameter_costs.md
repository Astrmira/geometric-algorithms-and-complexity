# 2320　稀疏点集的后段弓高与线性参数所能支持的档数

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md) · [1884](1884_division_free_determinants_of_subpower_seeds_with_many_doubling_values.md) · [2194](2194_reading_from_a_subpower_table_above_the_least_late_height.md) · [有限核验](../experiments/handbook_20261223/activation_colors_late_exponents_and_directional_derivatives.py)

<a id="main"></a>

<a id="s1"></a>

## 1　从超过平方的点集中直接取层

假设一般平面主幂为 $3/2$，用 [1854](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main) 的早段、后段与 $\tau,h,H_*$，并取 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的固定早段子图。下文调用后段时仍用原后段，早段子图中的每个原点在原后段有 $m^{1+o(1)}$ 次出现。同点的斜率差与同行的横距均大于 $1/m$，坐标有绝对界。特别有
$$
                \tau/h,\ H_*\le \exp(-m^{1-o(1)}) .
$$

任取 $n=m^{2+\lambda+o(1)}$ 个原点，$0<\lambda\le1$。它们的后段同行三元组中有 $m^{\lambda-o(1)}$ 个，可排列为竖直弓高绝对值从 $h/16$ 以上开始，每步至少增大三倍。若用仿射行列式的模，仍有这么多个从 $h/(16m)$ 以上开始、每步至少增大三倍。两种选择可不同。

**证明。** 与 [1884 第 3 节](1884_division_free_determinants_of_subpower_seeds_with_many_doubling_values.md#main) 相比，这里改两处截断。固定 $0<\eta<\lambda$，只在所给点中数旗。删掉其上不足 $m^{\lambda-\eta/2}$ 点的行，因后段只有 $m^{3+o(1)}$ 行，留下的旗数仍为 $nm^{1+o(1)}$。取 $t=\lceil m^{1-\lambda+\eta}\rceil$。按高度非降，累计至少 $2nt$ 面旗就结束一块，整块至多有 $3nt$ 面，故有 $m^{\lambda-\eta+o(1)}$ 个整块。

每块中略去每点最初 $t$ 次使用，但保留历史。至少有一行还剩其块内所计位置的一半以上。若块首尾高度为 $h_0,h_1$，对余项两端的弦用 [1818 式 (2)](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main)，半宽 $h_0/16$ 内至多有 $m^{\lambda-\eta+o(1)}$ 个余项。另取一个带外点，竖直弓高的模在 $(h_0/16,h_1/50]$。相邻整块给出的倍率至少 $50/16>3$。对行列式再乘横距，损失至多 $m$ 倍和绝对常数，每隔 $\lceil C\ln(2m)\rceil$ 项取一项即可。最后令 $\eta$ 充分慢地趋零。

若每个所用点的两个坐标分别有误差至多 $h\exp(m^\theta)$，其中 $0\le\theta<\lambda$，上述行列式列中略去最初 $\lceil 5 m^{\theta'}\rceil$ 项，$\theta<\theta'<\lambda$，余下按读数计算仍逐项至少翻倍。因行列式的误差至多是坐标误差的常数倍，所略去的项数足以吸收初始的 $m$ 倍差距。

<a id="s2"></a>

## 2　外加很多线性参数时只付一次秩

给一张实数表 $\Theta$，凡称短有理式，都指分子分母总次数至多 $D$、整系数一范数至多 $\exp(m^{\rho+o(1)})$、实际分母非零，其中
$$
          D=m^{o(1)},\quad 0\le\rho<1,\quad
          \binom{|\Theta|+\lceil D^c\rceil}{|\Theta|}=m^{o(1)}
                  \quad\text{对各固定 }c>0 .                       \tag{1}
$$
可取 $D\ge2$。给另一批 $Z$，含 $s\le m^{\kappa+o(1)}$ 个任意实数，$\kappa\ge0$。考虑任意有限批读数
$$
                        Q(\Theta,Z)/A(\Theta) .                    \tag{2}
$$
分母不含 $Z$，实际值非零。分子关于 $Z$ 次数至多固定 $d$。两式关于 $\Theta$ 的次数至多 $D^{O(1)}$，整系数一范数至多 $\exp(m^{\rho+o(1)})$。所有非零读数的模占据的二进档总数至多
$$
                              m^{d\kappa+\rho+o(1)} .              \tag{3}
$$
档号取 $\lfloor\log_2|z|\rfloor$。允许各式独立选择，实际分母大小不受限制。

说明位数为何只付一次。若 $q$ 个固定实数的整数线性形式，系数模至多 $e^B$，其值的模逐项至少翻倍，共有 $l$ 项，则把每行调号成正值，所有子集和互异。每个子集和有一份系数表，故
$$
                          2^l\le(1+2le^B)^q .
$$
所以 $l=O(q(B+\ln(2q)+1))$，例如除以 $q$，把 $\ln(l/q)$ 用线性项吸收。取隔档子列即可用此式数档。$Q$ 用的单项式至多为 $q=m^{d\kappa+o(1)}$，得到所需界。

若直接乘以分母的档数，会多付一次 $m^\rho$。改用 [2194 第 1 节](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s1) 的区间计数。分母的对数模只在 $m^{o(1)}$ 个长度至多 $m^{\rho+o(1)}$ 的区间内。对分子也要在这样的宽度上计数。具体地，取 $B_1=m^{\rho+o(1)}\ge1$ 盖住系数对数预算和分母区间长度。将分子模按对数间距 $B_1$ 贪心取代表，得到 $l'$ 项。将代表同号化，若每步倍率至少 $\exp(2B_1)$，则每个代表的系数可以独立取 $0,\ldots,\lfloor e^{B_1}\rfloor$，所有和仍互异。因此
$$
             l' B_1\le q\ln(1+2l'e^{2B_1}),\qquad
                             l'\le q\,m^{o(1)} .
$$
使用两类交错的代表可把间距从 $2B_1$ 改回 $B_1$。两组区间相减后只需 $m^{d\kappa+o(1)}$ 个长 $O(B_1)$ 的区间，得 (3)。

<a id="s3"></a>

## 3　两个常用的次数

仍给第 1 节的 $n$ 个原点。假如各点的坐标用 (2) 读到误差 $h\exp(m^\theta)$，$\theta<\lambda$，并且每个三点仿射行列式由读数计算后都是关于 $Z$ 至多 $d$ 次的 (2)，则
$$
                           d\kappa+\rho\ge\lambda .                 \tag{4}
$$
这只须对第 1 节的三元组成立。例如若两个坐标的分母均不含 $Z$，关于 $Z$ 的分子均为仿射，可取 $d=2$。若横坐标不含 $Z$，可取 $d=1$。每个行列式只需固定次短式运算。数层时直接使用行列式，避免竖直弓高中的横距分母引入 $Z$。
