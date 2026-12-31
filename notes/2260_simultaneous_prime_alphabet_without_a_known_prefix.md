# 2260　选出一个大素数字母表，所有匹配可无前缀地独立读出

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2258](2258_many_pairs_recover_one_common_height.md) · [2259](2259_prescribing_separated_phases_with_one_real_parameter.md) · [有限核验](../experiments/handbook_20261223/common_heights_phase_synchronization_and_modular_rank.py)

<a id="main"></a>

<a id="s1"></a>

## 1　结论

从 [2258](2258_many_pairs_recover_one_common_height.md#s1) 的数据出发。固定整数 $r\ge2$，取正整数 $L=m^{o(1)}$，使
$$
    M+b+s+\ln m=o(L),\qquad (s+1)L=o(G).
$$
有一个素数 $e^L\le p\le e^{2L}$，可保留 $k'=m^{1-o(1)}$ 个匹配，并为每条余边指定一个非零 $\gamma_e\in\mathbb F_p$，具有以下性质。对任意一组独立指定的 $x_i\in\mathbb F_p$，有同一个实数 $t$ 满足
$$
 \left\|t(a_e\cdot Y_u-b_e\cdot Y_v)-\frac{\gamma_e x_i}{p}
                   \right\|_{\mathbb T}\le p^{-r-2}
       \qquad(e=uv\text{ 在第 }i\text{ 个余匹配中}).                 \tag{1}
$$
式中分子取任意整数代表。$t$ 可以依赖全部字母，位置和系数均预先固定。这里 $p$ 是先于字母选好的一个素数，结论不要求适用于任一预给素数。

<a id="s2"></a>

## 2　消去接近零的短关系

令 $H=4(r+3)L$，$J=20(s+1)H$。按 [2259 第 2 节](2259_prescribing_separated_phases_with_one_real_parameter.md#s2) 用 $H$ 保留层，沿用其中的 $\mathcal A$，其中所查整数系数至多 $e^{4H}$。令 $U$ 为以下所有整数行的有理张成
$$
       u\in\mathbb Z^s,\qquad
       \|u\|_\infty\le e^{4H},\qquad |u\cdot\rho|\le 2 e^{-J}.
$$
在这些行中取一组基 $u_1,\ldots,u_a$。每个 $c_e$ 都不在 $U$ 内。否则由非奇异整数小式及 Cramer 法则，$c_e$ 可由这些基用绝对值至多 $\exp(6sH)$ 的系数组合得到，从而 $|c_e\cdot\rho|<1$，与 [2258 式 (1)](2258_many_pairs_recover_one_common_height.md#s1) 矛盾。

可取 $[e^L,e^{2L}]$ 内的素数 $p$，使基的一份非零 $a$ 阶小式和每个加上 $c_e$ 后的一份非零 $a+1$ 阶小式均模 $p$ 非零。空小式为一。因为这些整数的绝对值的乘积对数至多为 $m^{O(1)}$，而区间内素数个数超过 $m$ 的任意固定次幂。这里仅需初等估计，$\binom{2n}n\ge 4^n/(2n+1)$，每个素因子在二项系数中贡献的幂至多 $2n$，因为每个素数幂在阶乘赋值的差中至多贡献一。取 $n=\lfloor e^{2L}/2\rfloor$ 并剔除小于 $e^L$ 的全部整数即可。

因此 $U$ 中的每个整向量模 $p$ 都在这些基的模 $p$ 张成内，用所取基小式解系数便知。在基的公共零空间内选 $w\in\mathbb F_p^s$，使每个 $\gamma_e=c_e\cdot w$ 都非零。每条边只排除 $1/p$ 比例，边数远小于 $p$。

<a id="s3"></a>

## 3　相位可任意指定

用 [2259 第 1 节](2259_prescribing_separated_phases_with_one_real_parameter.md#s1)，取 $D$ 为所留边总数，
$$
 T=e^J/z_1,\qquad w'_e=z_i\lambda_e,\qquad v_e=\gamma_e x_i/p .
$$
若被查的频率 $n$ 满足 $|n\cdot w'|\le e^{-H}/T$，由不同层的十倍分离，逐层有
$$
      u(i)=\sum_{e\text{ 在层 }i} n_e c_e,\qquad
      \|u(i)\|_\infty\le e^{4H},\qquad
      |u(i)\cdot\rho|\le2e^{-J}.
$$
所以 $u(i)$ 模 $p$ 消去 $w$，$n\cdot v$ 恰为整数。由该节得到 $|t|\le e^{J+4H}/z_1$ 及相位误差 $e^{-H}$。由于 $J+4H=o(G)$，用 [2258 式 (1)](2258_many_pairs_recover_one_common_height.md#s1) 换回实际读数，误差至多再加 $\exp(J+4H-G)$。两项之和小于 $p^{-r-2}$，证毕。

本证明只把有限多个近零关系送入有限域。它没有把位置上的实向量直接送入有限域，也没有把模一的编码函数断言成域上的线性函数。
