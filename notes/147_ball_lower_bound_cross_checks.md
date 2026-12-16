# 147　第 8 问的交叉核验与更短的离散化

2026-12-16 · [主证明](146_sharp_ball_approximation_lower_bound.md) · [体积定理](145_stein_frame_volume_obstruction.md) · [任意间隔点集与随机输入](148_ball_discrepancy_on_random_samples.md)

[笔记 146](146_sharp_ball_approximation_lower_bound.md)给出定量结论。本篇逐段替换其证明。§1 用普通薄壳和正交性替代消失矩，§2 用现有的小球概率判据替代高阶分部积分，§3–4 用体积和多进制装箱替代余项舍入。各替换的前提不同，下面列明哪些能直接连用。

| 需要核验的部分 | 第一种做法 | 独立做法 |
|---|---|---|
| 二阶下界 | 中心平滑、薄壳作差、对角占优 | §1 单薄壳的 Fourier 频带，使用规则网格 |
| 最大投影与体积 | [笔记 145](145_stein_frame_volume_obstruction.md)有限阶分部积分 | §2 用 [Lei 引理 2.2](https://arxiv.org/pdf/2611.08455#page=6)，使用二阶**上**界 |
| 连续体积到离散样本 | [笔记 146 §7](146_sharp_ball_approximation_lower_bound.md#binary)独立二进制位和任意余项舍入 | §3–4 用体积半径、投影和随机余项直接数低偏差字 |
| 整体贯通 | 作差、分部积分、任意余项 | 作差、Lei、任意余项，或单薄壳、分部积分、随机余项 |

§1 的能量下界和 §2 的二阶上界**不能**不经补证就串在一起。两条几何路线都使用薄壳重叠的角带估计。以下不表示已有外部合作者独立审阅这些新推导。

<a id="fourier"></a>

## 1　普通薄壳和一个频带就够

用[主证明 §2](146_sharp_ball_approximation_lower_bound.md#shell)的 $G,\Delta,n,I$。改用边长 $a_0>0$ 的小立方体上均匀的中心 $c$，仍与在 $I$ 上均匀的 $s$ 独立。保持所有 $D_x(c)=\|x-c\|^2$ 与区间端点之间的固定余量。取 $h=\theta\Delta$，$0<\theta<a_0/4$。只取两个同心球的差，
$$
v(c,s)_x=(nh)^{-1/2}\mathbf1_{\{0<s-D_x(c)\le h\}}.
$$
主证明 (6)–(8) 只用支撑和系数上界，直接适用。

给任意实向量 $z$，写 $f_c(s)=\sum_{x\in G}z_x\mathbf1_{\{0<s-D_x(c)\le h\}}$。在 $I$ 上取频率 $\xi=j/|I|$，只用 $1/(4h)\le\xi\le1/(2h)$，共有 $\Omega(1/h)$ 个。相应复指数除以 $\sqrt{|I|}$ 后正交归一，并且
$$
\int_I f_c(s)e^{-2\pi i\xi s}\,ds
 = e^{-2\pi i\xi\|c\|^2}
  \left(\int_0^h e^{-2\pi i\xi u}\,du\right)
  \sum_{x\in G}z_x e^{-2\pi i\xi\|x\|^2}e^{4\pi i\xi\langle c,x\rangle}.
$$
括号内的积分绝对值为 $|\sin(\pi\xi h)|/(\pi\xi)\ge c_0 h$。末项和的模平方在每个球心坐标上的周期为 $T=1/(2\xi\Delta)\le 2\theta<a_0$，因为格点差均为 $\Delta$ 的整数倍。任意一个完整周期立方体内的平均恰好为 $\sum_x z_x^2$。中心立方体每个坐标至少有一半长度可由完整周期铺满，剩余贡献非负。因此对 $c$ 取平均后，模平方的均值至少 $2^{-d}\|z\|^2$。

先对 $s$ 用 Bessel 不等式，再对 $c$ 平均，得
$$
\mathbb E\langle v,z\rangle^2
=\frac1{n h |I|}\mathbb E_c\int_I |f_c(s)|^2\,ds
\ge \frac{c}{n h |I|^2}\frac1h h^2 \|z\|^2
\ge\frac{c'}n\|z\|^2 .
$$
这是规则网格的另一条二阶下界。单薄壳非负，对常向量有明显偏置，因此这里只用到[笔记 145](145_stein_frame_volume_obstruction.md#volume)的一侧二阶条件。

<a id="lei"></a>

## 2　用现成高斯小球概率定理复核体积

这一节回到主证明的差分壳。由其逐行绝对和计算，同时有
$$
(a/n) I_n\preceq \mathbb E vv^\top\preceq (b/n) I_n,\quad
\|v\|\le L,\qquad \mathbb E_{v,w}|\langle v,w\rangle|^{p_0}\le C n^{-1-\gamma}
$$
其中 $p_0>2(d+1)$ 为固定偶数，$\gamma=1/d$，两条壳独立。取 $\mathcal G=\{\|v\|^2\ge a/2\}$，其概率至少为 $a/(2L^2)$。以下在这批向量上条件化，归一为 $u=v/\|v\|$，两个独立归一向量的内积为 $r$。

写 $Q=\mathbb E uu^\top$。有 $\operatorname{tr}Q=1,\ \|Q\|_{\mathrm{op}}\le C'/n$，故 $\mathbb E r^2=\operatorname{tr}(Q^2)\le C'/n$。条件化只付常数，$\mathbb E |r|^{p_0}\le C'n^{-1-\gamma}$。利用 Hölder 插值及 $|r|\le1$，对所有 $j\ge4$ 有
$$
\mathbb E |r|^j\le\mathbb E |r|^4\le C'' n^{-1-\delta},\qquad
\delta=2\gamma/(p_0-2)>0.
$$
取 $p$ 为不超过 $\min(\delta/2,1/2)\ln n$ 的最大偶数。则
$$
\sum_{\substack{2\le j\le p\\j\ {\rm even}}}
 \frac{p^j}{j!}\mathbb E r^j
\le C'\frac{p^2}{n}+C''n^{-1-\delta} e^p
=O(p^2/n).
$$
这正是 [Yuhao Lei，*Tusnády's problem and online two-sample thinning*，引理 2.2 的式 (2.4)](https://arxiv.org/pdf/2611.08455#page=6)。取该引理的投影为恒等，向量族为条件化的 $v$，长度下限为 $\sqrt{a/2}$，像集有限，$2\le p\le\log_2 n$。对每个固定 $A>0$，引理给出一个 $c_A>0$，使标准高斯 $g$ 满足
$$
\Pr\{\sup_{v\in\mathcal G}|\langle v,g\rangle|\le c_A\sqrt{\ln n}\}
\le e^{-A n}.
$$
把 $\mathcal G$ 换成全族只让事件变小。立方体 $[-1,1]^n$ 上标准高斯密度至少 $(2\pi e)^{-n/2}$，预先取 $A>D+\ln(2\pi e)/2$，就得到[主证明 (9)](146_sharp_ball_approximation_lower_bound.md#volume)。这一条路不调用笔记 145。Lei 的预印本研究轴平行盒，这里使用其抽象判据，球的 (5)、(8) 仍需自行证明。

<a id="projection"></a>

## 3　不截立方体的体积与任意投影

还可以加强主证明中的体积步骤。假设[笔记 145 的 (1)](145_stein_frame_volume_obstruction.md#volume)成立，并且向量种类数至多 $n^b$，$b$ 固定。球迹有多项式种，每个向量是固定个数球迹的组合，所以两种壳都满足。写
$$
K=\{x\in\mathbb R^n:\sup_v|\langle v,x\rangle|\le1\},
\qquad W=\sqrt{\ln(2n)}\,K.
$$
存在仅依赖上述常数的 $C\ge1$，使任意子空间 $E\subseteq\mathbb R^n$ 的正交投影满足
$$
\operatorname{vol}_{\dim E}(\pi_E W)\le C^n. \tag{1}
$$
这里和下文的零维体积约定为一。

**全体积。** 由二阶下界 $K\subseteq\sqrt{n/a}\,B_2^n$。令 $X$ 为标准高斯条件于 $K$，保留笔记 145 的记号。(4)–(8) 仍成立，因为只需凸性、中心对称和 $\mathbb E\|X\|^2\le n$，最后一项来自 (4) 逐坐标使用。对每个方向用该文 (7) 及插值估计，这次 $B=1$，不必挑单一好方向。得到
$$
\mathbb E_\mu\langle v,X\rangle^2
\le J_p(T^{-1}+T^{p-2}R(v)e^T).
$$
由 $\mathbb E_\nu R^2\le C' n^{-\gamma}$，取 $T=(\gamma/4)\ln n$ 后对 $v$ 平均。再用二阶下界得
$$
\frac an\mathbb E_\mu\|X\|^2\le O(1/\ln n).
$$
因此至少一半条件质量落在半径 $C_1\sqrt{n/\ln n}$ 内。笔记 145 §2 的高斯球质量上界给 $\Pr\{g\in K\}\le (C_2/\sqrt{\ln n})^n$。在 $K$ 上标准高斯密度至少 $(2\pi)^{-n/2}e^{-n/(2a)}$，故 $\operatorname{vol}_n(W)\le C_3^n$。

**截面。** 令 $F=E^\perp$，$f=\dim F$。标准高斯 $g_F$ 在每个给定方向上方差至多 $L^2$。至多 $n^b$ 个方向并合给 $\Pr\{g_F\in C_4 W\}\ge1/2$，故 $\operatorname{vol}_f(W\cap F)\ge c_4^n$，可取 $0<c_4\le1$。

**投影。** 对任意 $y\in\pi_E W$，取某个 $x\in W$ 投到 $y$。由凸性，投到 $y/2$ 的纤维包含 $(x+(W\cap F))/2$。积分得
$$
\operatorname{vol}_n(W)\ge 2^{-n}\operatorname{vol}_{\dim E}(\pi_E W)
                              \operatorname{vol}_f(W\cap F),
$$
结合前两步即为 (1)。这里只用了凸性，没有假设坐标投影后各方向仍有原来的相关性。

<a id="words"></a>

## 4　直接数落在任意平移内的离散字

取 $s$ 个坐标的投影 $\pi$。任给 $\epsilon>0$ 和整数 $q\ge2$，存在 $c_\epsilon>0$，使任意 $y\in\mathbb R^s$ 都有
$$
\#\big(\{0,\ldots,q-1\}^s\cap(y+c_\epsilon\pi W)\big)\le e^{\epsilon n}. \tag{2}
$$
常数还依赖 (1) 的数据与 $q$。中心 $y$ 可以任意偏移，$s$ 从零到 $n$ 一致。

**证明。** 设左边字集为 $\mathcal A$。取正整数 $l$，令 $c_\epsilon=q^{-l}$。在这 $s$ 个坐标上均匀取 $Y\in[-1/2,1/2]^s$，其余坐标补零。独立有界和的指数尾界及多项式个方向的并合给出一个体积至少 $1/2$ 的子集，使 $Y\in C_5\pi W$。每个有序 $l$ 元组 $(a_1,\ldots,a_l)$ 来自 $\mathcal A$，考虑
$$
\sum_{j=1}^l q^{-j}a_j+q^{-l}Y .
$$
不同元组的中心不同，来自网距 $q^{-l}$ 的格子，故相应平移小块内部不交，边界可忽略。由凸性和 $\sum q^{-j}\le1$，全部小块落在 $(1+C_5)q^{-l}\pi W$ 的同一个平移里。由 (1)，
$$
\frac12|\mathcal A|^l q^{-ls}
\le C^n (1+C_5)^s q^{-ls}.
$$
取固定 $l$ 足够大即得 (2)。证毕。

**二进字。** 设 $\mathcal V x=(\langle v,x\rangle)_v$，$T$ 为任意给定的一批坐标，$\pi$ 忘掉这些坐标。给定任意偏置 $b$，满足
$$
z\in\{0,1\}^{n-|T|},\qquad
\exists x,\ \pi x=z,\quad
\|\mathcal Vx-b\|_\infty\le(c_\epsilon/2)\sqrt{\ln(2n)} \tag{3}
$$
的不同 $z$ 至多 $e^{\epsilon n}$。若有一个可行提升，其他提升减去它即在 $c_\epsilon W$ 内。再用 (2)。被忘掉的位置完全可以有任意实数，并不限于零一。

**三进字。** 令 $s=n,q=3$，再把字母平移为 $\{-1,0,1\}$，得到至多 $e^{\epsilon n}$ 个有
$\|\mathcal Vx-b\|_\infty\le(c_\epsilon/2)\sqrt{\ln(2n)}$ 的三值向量。$b$ 同样任意。

## 5　用 (3) 直接证明比第 8 问更强的结论

给定网格 $G$ 和固定 $0<\delta<1$，独立等概率保留各点得到 $P$。以 $1-\exp(-\Omega_\delta(n))$ 的概率，任意在 $P$ 内支撑至多 $(1-\delta)|P|$ 个点的实权，其频率误差都严格大于 $c_\delta F(n)/n$。其中 $F(n)=n^{(d-1)/(2d)}\sqrt{\ln(2n)}$。常数可依赖几何邻域。证明如下。

以二项尾界限制 $|P|\le(1/2+\delta/8)n$，于是支撑 $T\subseteq P$ 满足 $|T|\le(1/2-\delta/4)n$。对一个给定的 $T$，若有好的实权，令 $x=\mathbf1_P-|P|w$。由薄壳表示，$\|\mathcal Vx\|_\infty$ 至多 $C c_\delta\sqrt{\ln(2n)}$。在 $T$ 外，$x$ 就是 $P$ 的零一指标。在 $T$ 内，$P$ 的指标已知全为一。故由 (3)，选小 $c_\delta$ 后，每个 $T$ 至多允许 $e^{\epsilon n}$ 个 $P$。取 $\epsilon<\ln2-H(1/2-\delta/4)$，其中 $H$ 为自然对数下的二元熵。对支撑数至多 $\exp(nH(1/2-\delta/4))$ 种求和，再除以 $2^n$，结论成立。

这条证明只用 §1、[笔记 146 §4](146_sharp_ball_approximation_lower_bound.md#overlap)的角带计数、[笔记 145 §3–4](145_stein_frame_volume_obstruction.md#integration)和本篇 §3–4，**无需预先有带对数的着色上界**。相反，主证明 §7 的转换也不依赖此处的投影体积估计。允许固定 $\delta$ 任意小的代价是 $c_\delta$ 随之变小。
