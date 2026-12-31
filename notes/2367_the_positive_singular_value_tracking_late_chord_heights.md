# 2367　依次加入后段弦高，只有一个正奇异值跟着升高

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1884](1884_division_free_determinants_of_subpower_seeds_with_many_doubling_values.md) · [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md) · [有限核验](../experiments/handbook_20261223/critical_rectangles_weights_and_vertical_prefixes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　任取一批后段读数

继续 [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md#s1) 的一般平面临界早图 $H$，记 $A,V,W,y_0,Q$ 如该处。给一个实际矩阵 $B$，有多项式量的行，$\|B\|\le m^{O(1)}$，并且 $BV=0$。写
$$
              D=\binom{A}{B},\qquad R_B=\|B y\|.
$$
只考虑 $h/m^{O(1)}\le R_B\le m^{O(1)} H_*$。所有固定多项式界统一选择。

**定理。** 右核仍是 $V$，有且仅有一个小于 $Q^{-C}$ 的严格正奇异值，$C$ 充分大而固定。该值满足
$$
                Q^{-C} R_B\le \sigma_{\min}^+(D)
                                      \le Q^C R_B .                \tag{1}
$$
其单位右奇异向量选符号后，距 $y_0/\|y_0\|$ 也至多 $Q^{O(1)}R_B$。这对所有允许的 $B$ 同时成立。

**证明。** 用 $y_0$ 得上界，因 $\|Ay\|\le m^{O(1)}\tau$，$\tau/h\le\exp(-m^{1-o(1)})$。追加行不缩小任何右奇异值，且 $DV=0$，故 [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md#s1) 的核与第二正奇异值下界保持。取 $V^\perp$ 中最小方向 $v$，令 $\sigma=\|Dv\|$，选取符号使
$$
                v=c\, y_0/\|y_0\|+z,\qquad
                c\ge0,\quad z\perp W.
$$
由 [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md#s1) 式 (1)，$\|z\|\le Q^{O(1)}(\sigma+\tau)$，已知上界使 $c=1-o(1)$，也给出向量距离结论。于是
$$
        (1-o(1))R_B/\|y_0\|
                      \le \sigma+\|B\|\,\|z\|\le Q^{O(1)}(\sigma+\tau).
$$
吸收 $\tau$ 即得 (1)。由于 $H_*\le \exp(-m^{1-o(1)})$，统一放大 $C$ 不影响小值的存在。

<a id="s2"></a>

## 2　一个方向能取多少个读数

在 $H$ 的原点集中用 [1884](1884_division_free_determinants_of_subpower_seeds_with_many_doubling_values.md#raw) 第 3 节。这里有 $m^{3+o(1)}$ 个点，后段保留出现次数的条件由原早图继承。得到 $m^{1-o(1)}$ 个有序后段三元组，其竖直弦高的绝对值从 $h/16$ 以上开始，依次至少增大三倍，且不超过 $H_*$。每隔 $\lceil(\ln m)^2\rceil$ 个取一项，记所得三点读数为 $b_j$。数目仍为 $m^{1-o(1)}$。

令 $B$ 只含 $b_j$，或者取前 $j$ 条 $b_i$ 全部。两种方式均有
$$
                    |b_j y|\le R_B\le 2|b_j y|.
$$
由 (1)，所得最小正奇异值的对数相对 $\ln|b_j y|$ 只相差 $O(\ln m\,\ln\ln m)$。所以在同一张早矩阵上，只有一个正奇异值进入这个尺度区间，却可依次取到 $m^{1-o(1)}$ 个至少翻倍的值。

<a id="s3"></a>

## 3　任意一次微调横坐标

也可以把每个三点读数都改由另一列 $x'$ 计算，若 $\|x'-x\|_\infty\le h\exp(-m^\epsilon)$，其中任意固定 $\epsilon>0$。所有所用的横距至少 $1/m$，故整矩阵的算子范数变动至多 $m^{O(1)}h\exp(-m^\epsilon)$，远小于第 1 节的下界。这里 $B$ 取第 2 节的三点读数。由奇异值的极小极大表述，逐个奇异值的变化不超过算子范数变化。新的核包含 $\langle 1,x'\rangle$，所以同样有两个零值和唯一一个跟随弦高的小正值，仍满足 (1)（允许放大常数）。

该稳定性说的是加入后段三点读数的矩阵。单看早矩阵，其最小正奇异值还可能小得多。
