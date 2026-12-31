# 2365　有理横坐标时每个前缀的奇异值有反向界，精度主幂恰为一

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2253](2253_local_activation_from_the_product_of_degrees.md) · [2364](2364_small_positive_singular_values_for_almost_all_late_prefixes.md) · [有限核验](../experiments/handbook_20261223/critical_rectangles_weights_and_vertical_prefixes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　同一张矩阵的上下两端

加上 [2364](2364_small_positive_singular_values_for_almost_all_late_prefixes.md#s1) 的临界假设。若原横坐标都是分子分母位长 $m^{o(1)}$ 的有理数，或者有一次共同仿射变化后如此，则每个前缀都有
$$
                \sigma_{\min}^+(A_j)\ge \exp(-m^{1+o(1)}).          \tag{1}
$$
因此在 [2364](2364_small_positive_singular_values_for_almost_all_late_prefixes.md#s1) 的非例外前缀上，
$$
               \boxed{\quad
                 \ln(1/\sigma_{\min}^+(A_j))=m^{1+o(1)} .
                       \quad}                                     \tag{2}
$$
$A_j$ 始终只对纵坐标取奇异值。两式都以有理横坐标上确实达到 $5/4$ 为前提。下面的反向估计还允许把后段换成任意多项式个相同形式的额外读数。

<a id="s2"></a>

## 2　把全部点读成少量点的组合

由 [2253](2253_local_activation_from_the_product_of_degrees.md#s1) 在 [2364](2364_small_positive_singular_values_for_almost_all_late_prefixes.md#s1) 的早图内取种子行。这里两侧度都是 $m^{1+o(1)}$。对每个固定 $\delta>0$，至多 $m^{1+\delta}$ 条种子行在固定轮内可激活图内全部行。所用的是该篇第 2 节对每个根同时成功的版本，因当前图已满足最小度和固定数种子的闭包条件，无需再剥离。

每条种子行选两个不同点作锚点，合并重复的点，得点集 $S$，$s=|S|\le2m^{1+\delta}$。令 $P$ 是取这些坐标的矩阵。沿固定的激活次序，从两点作仿射插值得 $Y$ 的重建矩阵 $U$，使
$$
             PU=I_s,\qquad \|U\|\le e^{m^{o(1)}},\qquad
               \|Y-UPY\|\le e^{m^{o(1)}}\|A Y\|
                                      \quad\text{对全部 }Y.         \tag{3}
$$
确实，对任意两个不同的已知点作外推，外推残差与按横序的三点读数只差一个横距比，至多 $\exp(m^{o(1)})$。新点以第一次插值为准，已知坐标不改。固定轮内，逐条读法只需要固定个叶子，系数都是 $m^{o(1)}$ 位的有理数，每个输出行还可以在这个预算内统一清分母。转成欧氏范数只损失多项式倍。这里及下文 $o(1)$ 允许依赖固定的 $\delta$。

<a id="s3"></a>

## 3　只在种子列上找非零子式

记 $D_j=A_j U$。每行至多用三行 $U$，清分母后系数和分母的对数仍至多 $m^{o(1)}$。若 $D_j$ 的秩为 $l>0$，选一个可逆的 $l$ 阶子式。逐行清分母，利用非零整数行列式的绝对值至少一以及余子式上界，子阵逆范数至多
$$
                             \exp(l\,m^{o(1)}).
$$
任意 $Z$ 都能改动至多 $l$ 个坐标，得到 $Z'$ 满足 $D_j Z'=0$，且
$$
                        \|Z-Z'\|\le \exp(l\,m^{o(1)})\|D_j Z\|.
$$
若 $l=0$ 可取 $Z'=Z$。

给 $Z=PY$，由 (3) 及 $\|A_j\|\le m^{O(1)}$ 得 $\|D_j Z\|\le e^{m^{o(1)}}\|A_jY\|$。又 $UZ'\in\ker A_j$，所以
$$
           \operatorname{dist}(Y,\ker A_j)
                        \le \|Y-UZ'\|\le
                         \exp(m^{1+\delta+o(1)})\|A_j Y\|.
$$
取右核正交补上的单位向量，令固定的 $\delta$ 任意小，即得 (1)。该证明只需要早矩阵有 (3)，且 $A_jU$ 逐行的有理高度受控。

<a id="s4"></a>

## 4　少数种子上的压缩表也要有极小正奇异值

令 $\delta=\delta_m\downarrow0$ 充分慢，使第 2 节的结论在所取种子上仍有 $s\le m^{1+o(1)}$ 以及 (3) 的界。上面的证明也给出了
$$
       \operatorname{dist}(Y,\ker A_j)
          \le e^{m^{o(1)}}\big(1+\|D_j^\dagger\|\big)\|A_j Y\|,
$$
其中 $D_j^\dagger$ 是 Moore–Penrose 逆，零矩阵时取零。反过来，
$$
                 P\ker A_j=\ker D_j .
$$
一边由 (3)，另一边由 $PU=I_s$。故 $\operatorname{dist}(Z,\ker D_j)\le\operatorname{dist}(UZ,\ker A_j)$。按伪逆的范数定义得 $\|D_j^\dagger\|\le\|A_j^\dagger\|$。

所以在 (2) 成立的前缀，$D_j$ 也有严格正奇异值且
$$
           \ln(1/\sigma_{\min}^+(D_j))=m^{1+o(1)},\qquad
           \operatorname{rank} D_j=m^{1+o(1)} .
$$
后一式用第 3 节的非零子式上界。逐行清分母仍保留这两个主幂。$D_j$ 在每个固定 $\rho>0$ 的 $\exp(-m^\rho)$ 阈值下也至多有 $m^{o(1)}$ 个右奇异值，因为 $U$ 保留种子坐标、不缩短列向量，相关子空间可直接送到 $A_j$。这把必要条件压到接近一次幂阶数的有理矩阵上。
