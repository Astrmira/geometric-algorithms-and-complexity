# 2152　逐批另给参数时，压低上端点所需的读取量

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1892](1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md) · [2141](2141_linear_elimination_outside_a_cover_of_first_coordinates.md) · [2150](2150_forcing_approximate_directions_from_a_few_batches.md) · [2151](2151_a_common_projector_recovers_the_remaining_slopes.md) · [有限核验](../experiments/handbook_20261223/sampled_log_volume_and_direction_recovery.py)

<a id="main"></a>

<a id="s1"></a>

## 1　按旗的分布给各批定价

假设一般平面凸集弱网的上极限主幂为 $3/2$。取 [1892](1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md#orders) 的早图小块，尺度 $T=m^{o(1)}\to\infty$，满足 [1882](1882_superpolynomial_realization_degree_from_orders_in_one_subpower_block.md#main) 的尺度条件。在其中任取 $I=T^{4-o(1)}$ 面旗，去掉只剩一个点的行。以后 $I$ 按去掉后的数算。点数 $N$、行数均不超过 $C T^3$。本篇同时允许对偶版本，只需在交换后仍使用原来保序禁画法所在的坐标盒。

把行任意分批。设
$$
  b_{pB}=\#\{i\in B:p\text{ 在行 }i\},\qquad
  \mathcal A=\inf_{\pi}\frac1I\sum_B a_B\max_p\frac{b_{pB}}{\pi_p},
       \quad \pi_p>0,\quad\sum_p\pi_p=1.                           \tag{1}
$$
给定 $a_0$ 个公共实数，各批 $B$ 再各给 $a_B$ 个私有实数。每个斜率 $s_i$ 可以用本批和公共实数的整系数有理式读出，分母实际非零，次数至多 $T^{O(1)}$，对数系数和至多 $m^{o(1)}$，误差至多 $\exp(-m^\gamma)$，$\gamma>0$ 固定。

**定理。** 必有
$$
       \boxed{\qquad a_0+(1+\ln T)^2\mathcal A
                           \ \gtrsim_\gamma\ \frac{\ln m}{\ln T}.\qquad}       \tag{2}
$$
常数还可依赖次数的固定幂。参数组可随批数一起增多。用平均分布即得
$\mathcal A\le(N/I)\sum_B a_B\max_p b_{pB}$。例如每批内各行不交且覆盖至少 $\delta N$ 个点，各有至多 $a$ 个私数，则 $\mathcal A\le a/\delta$。若 $a_0=0$，必有
$$
                        a\gtrsim_\gamma \delta\frac{\ln m}{(1+\ln T)^3}.
$$
这里要求的是每批都能读出自己的斜率。若其中只有部分能读，先把表缩到这些行上再算 (1)。

<a id="s2"></a>

## 2　无需把每批的参数都交给消元

取任意 $\pi$。将标号 $p$ 复制 $c_p=\lceil N\pi_p\rceil$ 份，总数 $N'\le2N$。每行检验所有不同原标号之间的全部副本对，斜率相同。可预先把真实横纵坐标和斜率用绝对常数的有理缩放归一到模至多一，横距仍至少 $w=c/m$。副本使用完全相同的原位置。

取 $0<\beta<\min(\gamma,1)/4$，
$$
                    \eta=e^{-m^\beta},\qquad \tau_0=e^{-m^{2\beta}}.
$$
这满足 [2150](2150_forcing_approximate_directions_from_a_few_batches.md#s1) 对两档精度 $\tau_0,\eta$ 的要求，真实画法也满足 [2151 式 (1)](2151_a_common_projector_recovers_the_remaining_slopes.md#s1)，因为旗残差至多 $e^{-m^{1-o(1)}}$。令
$$
              H=\sum_B a_B\max_p(b_{pB}/\pi_p).
$$
无私数的批全部预选。若 $H=0$ 已可直接用 [2141](2141_linear_elimination_outside_a_cover_of_first_coordinates.md#s2)。否则照 [2150](2150_forcing_approximate_directions_from_a_few_batches.md#s1) 的贪心，在批 $B$ 中仍有端点数至少
$$
                             N I a_B/(8H)
$$
的可违反匹配时加入该批。阈值超过副本总数时直接跳过。不同批的阈值不必相同，[2150 式 (2)](2150_forcing_approximate_directions_from_a_few_batches.md#s1) 按匹配端点总数计费。故新选批的私数合计至多
$$
                        C(1+\ln T)^2 H/I .                         \tag{3}
$$

对每个未选批删去一个极大可违反匹配的端点。只在一个原标号的所有副本都被删掉时才算丢掉该标号。在该批中这些原标号占用的旗数至多
$$
       \frac{I a_B}{8H}\max_p (b_{pB}/\pi_p).
$$
合计至多 $I/8$，故没有两个不同原标号留下的行，全部原旗至多 $I/4$。选中批的所有检验本来就在输入精度内，无须删。对每条余行在两个不同原标号上各选一份保留副本，用 [2151 式 (4)](2151_a_common_projector_recovers_the_remaining_slopes.md#s2) 读该行斜率。每条选入斜率的输入误差为 $O(e^{-m^\gamma})$，故输出误差至多 $\exp(-m^\beta/2)$。余行的原旗可全部使用。

<a id="s3"></a>

## 3　合成以后仍是短有理式

共同子表至多 $2N'$ 项。用 [2151](2151_a_common_projector_recovers_the_remaining_slopes.md#s1) 的分子分母，把所用输入的分母乘起来再取 $O(N')$ 次幂来通分。次数仍为 $T^{O(1)}$，对数系数和仍为 $m^{o(1)}$，由多项式系数和范数的次乘性即得。实际分母非零已由投影扰动估计保证。

于是给出公共实数和 (3) 中的私数即可读余下所有行的斜率。[2141](2141_linear_elimination_outside_a_cover_of_first_coordinates.md#s2) 以这些行为顶点覆盖，给出
$$
           a_0+C(1+\ln T)^2 H/I\gtrsim_\gamma \ln m/\ln T .
$$
取下确界即得 (2)。对偶时 $x,s$ 互换，另两个坐标相应变号。最终精确化直接在原画法的分离小盒内用 [2141](2141_linear_elimination_outside_a_cover_of_first_coordinates.md#s1)，用读出的横坐标覆盖所有旗。这样保持的是原横序。

**剩下的问题。** (2) 对每批只有常数个参数的情形有时仍不足以给出矛盾。比如只知 $\ln T=o(\ln m)$，未必有 $(\ln T)^3=o(\ln m)$。一般表还没有这样的低参数分批。这个判据没有压低 $3/2$。
