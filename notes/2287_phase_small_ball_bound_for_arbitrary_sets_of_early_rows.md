# 2287　任一小批整行的纵坐标相位，同时落进预给短弧的概率

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2285](2285_rational_subspace_cost_for_early_prediction.md) · [2286](2286_torus_returns_in_their_actual_rational_span.md) · [有限核验](../experiments/handbook_20261223/packed_inputs_rational_heights_and_torus_returns.py)

<a id="main"></a>

<a id="s1"></a>

## 1　可逐点改平移和伸缩

在 [2285](2285_rational_subspace_cost_for_early_prediction.md#s1) 的条件下固定 $\theta,W$，公共表费用至多 $m^{1-\gamma}$。取任意固定 $0<\epsilon<1$。对各点允许独立取短系数，组成
$$
       z_p=a_p y_p-\sum_j b_{pj}W_j,\qquad
                      e^{-M}\le |a_p|\le e^M,\quad M=m^{o(1)} .
$$
系数为公共参数的有界次整系数有理式，同一点共用一个分母，分子分母的整数系数一范数之和至多 $e^M$。可以取 $z_p=y_p$。

有一份只删去少一固定幂的点和行的余图，每行仍有 $m^{1+o(1)}$ 个点，满足下列一致估计。取
$$
           T\ge\tau^{-1}\exp(-m^{1-\epsilon}),\qquad
           t\text{ 在任意长度 }T\text{ 的区间内均匀}.
$$
取任意余点集 $S$ 及其中任意多条余整行，记行数为 $J$。给每点任意一个圆上中心 $\beta_p$，写
$$
        \mu=\Pr\{\|t z_p-\beta_p\|_{\mathbb T}\le m^{-10}
                                      \text{ 对所有 }p\in S\}.
$$
则有
$$
              1+\ln(1/\mu)\ \ge\
           m^{-\epsilon}\min\big(m,\ \max(J,|S|/m)\big) .          \tag{1}
$$
特别是固定 $0<x\le1$，取 $m^{x+o(1)}$ 条余行的全部点，最大命中概率至多 $\exp(-m^{x-o(1)})$，这里按 $\epsilon$ 对角趋零，$T\ge1/\tau$ 即可。可在删点、删行后选 $S$、系数及各个中心。所考虑的早段有正宽度。

<a id="s2"></a>

## 2　体积给出可直接当作输入的一张表

只须证 $\mu>0$。若 $S$ 为空没有问题。对向量 $z_S$ 用 [2286 第 2 节](2286_torus_returns_in_their_actual_rational_span.md#s2)，取 $\delta=\sqrt{|S|}m^{-10}$。因 $|S|\le m^{5+o(1)}$，半径满足要求。得到有理子空间 $U$ 和 $Z\in U$，使
$$
         c(U)\le1+2\ln(1/\mu),\qquad
              \|z_S-Z\|_2\le 2\delta/(\mu T).
$$
若 $1+\ln(1/\mu)\ge m^{1-\epsilon}$，则 (1) 自动成立。否则 $c(U)\le 2m^{1-\epsilon}$，逐点反解
$$
                   y_p\simeq \frac{Z_p+\sum_j b_{pj}W_j}{a_p}
$$
的误差至多 $2\delta e^M/(\mu T)\le\tau\exp(m^{1-\epsilon/2})$。这些读法可在 [2285](2285_rational_subspace_cost_for_early_prediction.md) 中使用，取该文的固定预算指数小于 $\min(\gamma,\epsilon/2)$。先按该文用容差 $\epsilon/2$ 选好余图，就有
$$
               \max(J,|S|/m)\le m^{\epsilon/2}c(U) .
$$
代入费用上界并吸收常数二即得 (1)。这里用的 $U$ 可随 $S$、所有系数和命中事件而变，删点及删行都在这一步以前完成。
