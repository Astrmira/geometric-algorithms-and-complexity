# 2439　两端的平方根有显著重合，所有平移合用的位置数就有上界

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [有限核验](../experiments/handbook_20261223/section_spectra_and_balanced_prefix_cost.py)

<a id="main"></a>

<a id="s1"></a>

## 1　只取每次新用一个位置的子列

设 $G$ 为有限个离散交换群的直积，两端有有限支撑的概率 $\pi,\rho$。取一族平移 $g_j$，每份至多动 $k$ 个位置。用
$$
         T_g f(x)=f(x-g),\qquad
         z_j=\langle\sqrt\pi,T_{g_j}\sqrt\rho\rangle,\qquad
         b=1+\min\{H(\pi),H(\rho)\}.
$$
熵用自然对数。即使起初位置很多，仍有
$$
   \boxed{\quad \left|\bigcup_{j:z_j\ge u}\operatorname{supp}g_j\right|
                          \le C k b/u^4,\qquad 0<u\le1.\quad}       \tag{1}
$$
这里 $\operatorname{supp}$ 只数非零分量。允许在每个 $z_j$ 的和中任意删项。该结论与外推能否解码无关。

在所考虑的标记中，每次选一个尚有新位置的，直到没有。记选出的依次为 $g_1,\ldots,g_m$，各取一个新位置 $v_i$。于是 $g_j(v_i)=0$ 对 $j<i$ 成立，$g_i(v_i)\ne0$。只须估计 $m$。

<a id="s2"></a>

## 2　倒着读这些位置

先用 $\rho$，记
$$
 h_i=H_\rho(X_{v_i}\mid X_{v_{i+1}},\ldots,X_{v_m}),\qquad
                      f=\sqrt\rho .
$$
若 $j<i$，平移 $g_i-g_j$ 不动 $v_{i+1},\ldots,v_m$，却在 $v_i$ 上没有不动点。所以
$$
                      \langle T_{g_i} f,T_{g_j} f\rangle\le2\sqrt{h_i}.    \tag{2}
$$
确实给定后面的读数，先对未指定的其余位置用 Cauchy，只须比较 $v_i$ 上的条件分布 $p$ 与它的非零平移。取最大质量 $1-\eta$ 所在的字母，在这个字母上至多贡献 $\sqrt\eta$，在其余字母上合计至多也为 $\sqrt\eta$。而 $\eta\le-\ln(1-\eta)\le H(p)$。对后面的读数平均即得 (2)。

由所有入选的重合量至少为 $u$，
$$
 \begin{aligned}
 m^2u^2
   &\le\left\|\sum_{i=1}^m T_{g_i} f\right\|_2^2
       \le m+4m\sum_i\sqrt{h_i}
       \le m+4m^{3/2}\sqrt{H(\rho)} .
 \end{aligned}
$$
所以 $m\le 2/u^2+64 H(\rho)/u^4$。交换两端并将所有平移取负，得到用 $H(\pi)$ 的同一上界。各次选出的支撑合起来已覆盖全部位置，这就证明 (1)。$\square$

若每位取模四，至多动 $k$ 位，则互异且重合量至少为 $u$ 的平移总数至多 $C_k(b/u^4)^k$。更重要的是，这些平移**共同**落在 (1) 的同一批位置上。在这些位置之外的分量可以保留在词中，后面作傅里叶估计时无需删去。
