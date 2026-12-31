# 2286　环面上一段直线在一个小球中停留多久，反推维数和格体积

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2284](2284_one_height_charge_for_lacunary_integral_forms.md) · [有限核验](../experiments/handbook_20261223/packed_inputs_rational_heights_and_torus_returns.py)

<a id="main"></a>

<a id="s1"></a>

## 1　只在确实出现的回返方向上量体积

取 $y\in\mathbb R^n$，$t$ 在长度 $T>0$ 的实区间上均匀。环面 $\mathbb T^n=\mathbb R^n/\mathbb Z^n$ 取欧氏商距离。设半径 $\delta$ 的某个球含 $ty\bmod1$ 的概率为 $\mu>0$。有一个维数 $r$ 的有理子空间 $U$，满足
$$
 \begin{split}
            T\,\operatorname{dist}_2(y,U)&\le 2\delta/\mu,\\
            H(U)+r\ln\frac1{16(r+1)\delta}&\le\ln(1/\mu)
                                             \qquad(r\ge1).         \tag{1}
 \end{split}
$$
$H$ 如 [2284](2284_one_height_charge_for_lacunary_integral_forms.md#s1)。若 $r=0$，只有第一式需要验证。式中出现的是实际维数，不必将 $r$ 一律换成 $n$。

**证明。** 取命中时间集合的闭包，其直径至少为 $\mu T$。相减得到的每段有向位移都在距某个整向量至多 $2\delta$ 的范围内。令
$$
   K=[-T,T]y+\overline B_2(0,2\delta),\qquad
   \Lambda=K\cap\mathbb Z^n,\qquad U=\operatorname{span}_{\mathbb R}\Lambda .
$$
用两端时刻相减得到第一式。若 $T\|y\|_2<2\delta$，可直接改用 $U=0$，以下设 $T\|y\|_2\ge2\delta$，且 $r\ge1$。

固定一次命中，其他每次命中相减后都对应到 $\Lambda$ 中的某个向量。对一个向量，可能的时间长度至多 $4\delta/\|y\|_2$。所以
$$
                      |\Lambda|\ge\mu T\|y\|_2/(4\delta).           \tag{2}
$$
从 $\Lambda$ 取 $r$ 个独立向量。它们的半开平行多面体位于 $r(K\cap U)$ 中。把它按所生成子格的每个陪集分别平移，可得
$$
               |\Lambda|\, e^{H(U)}
                            \le (r+1)^r\operatorname{vol}_r(K\cap U).
                                                                    \tag{3}
$$
具体说，在一个陪集内，用其中落在 $\Lambda$ 的各点去平移这个平行多面体，内部不交，均包含在 $(r+1)(K\cap U)$ 内。对陪集求和出现的子格指数，与该平行多面体体积中多出的指数相消。不要求选到格基。

$K\cap U$ 包含在 $K$ 向 $U$ 的正交投影中。在 $U$ 内取第一轴沿 $y$ 的投影，投影为零时任取一轴。该投影可装入一边长 $2T\|y\|_2+4\delta$、其余边长 $4\delta$ 的盒，所以体积至多 $4T\|y\|_2(4\delta)^{r-1}$。合并 (2)、(3) 给出
$$
                      \mu e^{H(U)}\le 4[4(r+1)\delta]^r .
$$
因为 $4\le4^r$，得到 (1)。

<a id="s2"></a>

## 2　一个直接可用的形式

若 $0<\delta\le(32(n+1))^{-1}$，则
$$
        \dim U +H(U)\le 2\ln(1/\mu),\qquad
             \operatorname{dist}_2(y,U)\le 2\delta/(\mu T).
$$
这也包括 $U=0$ 时的约定。若命中条件用的是每坐标误差至多 $\zeta$，只须取 $\delta=\sqrt n\,\zeta$。
