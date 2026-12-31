# 2441　模四截面上，稀疏方向数每多越过一个维数的幂，平均平移的二范数再折半

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2431](2431_random_exposure_for_local_independence.md) · [2439](2439_few_active_positions_for_large_translation_overlaps.md) · [2440](2440_information_cost_of_conditional_fourier_peaks_on_sections.md) · [有限核验](../experiments/handbook_20261223/section_spectra_and_balanced_prefix_cost.py)

<a id="main"></a>

<a id="s1"></a>

## 1　估计的对象

取 [2440](2440_information_cost_of_conditional_fourier_peaks_on_sections.md#s1) 的群 $G$、截面、非负单位函数 $f$ 及相应字符分布 $\nu$。只对平移限制位置数，$f$ 可以用任意多的其他位置。给一族 $N$ 个不同的非零 $g$，各自至多动 $k$ 位，合起来至多动 $D$ 位，$D\ge2$。固定 $1\le h\le k$ 和 $0<\delta\le1$。

**定理。** 若 $N\ge D^{h-1+\delta}$，则对任意 $|a_g|\le1$，
$$
 \boxed{\quad
    \left\|\frac1N\sum_g a_g T_g f\right\|_2
     =\left\|\frac1N\sum_g a_g\chi(g)\right\|_{L^2(\nu)}
                          \le 2^{-h}+C D^{-c}.\quad}               \tag{1}
$$
平移约定见 [2439](2439_few_active_positions_for_large_translation_overlaps.md#s1)。常数 $C,c>0$ 只依赖 $k,h,\delta$。不要求各 $2g$ 互异。等号由字符正交性得到。

常数 $2^{-h}$ 可达。取截面 $\{0,1\}^D$ 上的归一化常值函数，方向为所有 $h$ 元集的指示向量，$a_g=1$。每份平移与 $f$ 的内积都是 $2^{-h}$，故左边至少为 $2^{-h}$。对任意固定 $\delta<1$，方向数满足条件。

<a id="s2"></a>

## 2　选出频率最低的一批位

按 $k$ 归纳。$k=1$ 时下面的证明不调用归纳假设。可设 $D$ 充分大。先给每个平移的非零分量按位置排序，记位次为 $1,\ldots,m$，$m\le k$。位次 $i$ 所用的位置记为 $v_i$。先按 $m$ 及这些非零的模四系数分组。再根据**最初均匀抽平移**时各 $v_i$ 和各 $(v_i,v_j)$ 的概率，把每一项概率按二倍区间分组。对位次不存在的平移不计相应事件。每组内有数 $s_i,s_{ij}$ 使相应概率落在
$$
             [D^{-s_i}/2,D^{-s_i}],\qquad
             [D^{-s_{ij}}/2,D^{-s_{ij}}].
$$
总组数至多 $C_k(1+\ln D)^{k^2}$，因为 $N\le C_k D^k$。以下按组估计 (1) 的平均，末了用三角不等式。

固定 $T=20(k+1)$，$K=1000(k+1)^2$。在 $(0,\delta/(10k)]$ 内预设 $k^2+k+1$ 个互不相交的开区间 $(a,b)$，$b=Ka$，令 $a_0$ 是这些左端点的最小值。略去初始概率小于 $D^{-a_0}$ 的组，合计只占 $O(D^{-a_0/2})$。在一份余下的组中，写 $s=\max_i s_i$。由每个位置至多有 $D$ 种选择、每种在本组的原概率至多 $D^{-s_i}$，
$$
                         s\le1+a_0 .
$$
又因本组至少有 $D^{h-1+\delta-a_0}$ 个平移，且第 $i$ 位至多有 $2D^{s_i}$ 种选择，所以 $s\ge\delta/(2k)$。于是可以从预设区间中挑一对，使所有 $s-s_i$ 和 $s_{ij}-s$ 都不在 $(a,b)$。

称 $s_i\ge s-a$ 的位次为稀位，至少有一个。余下位次用到的位置总数至多 $2kD^{s-b}$。在稀位间，当 $s_{ij}\le s+a$ 时连边，取连通分量为块，共有 $r$ 块。这个划分对本组所有平移相同。给块中各位次指定实际出现过的一组位置，称为一项块读数，读的是这些位置上带原系数的字符乘积。不同块用不同的清单。

设所有块读数的下标为 $C$，相应平移为 $u_C$。按本组均匀抽平移，取各块实际用到的下标集合为 $e$，记 $p_C=\Pr(C\in e)$。则
$$
 \begin{aligned}
 \#\{C\}&\le C_k D^{s+2ka},&
 \max_v\#\{C:v\in\operatorname{supp}u_C\}&\le C_k D^{2ka},\\
 \max_C p_C&\le D^{-s+2a},&
 \max_{C\ne C'}\Pr(C,C'\in e)&\le D^{-s-b+a_0}.                    \tag{2}
 \end{aligned}
$$
确实，沿块内一条边，固定一端位置后另一端至多有 $2D^{2a}$ 种选择，因为每个位置对的原概率至少 $D^{-s-a}/2$，固定位置的原概率至多 $D^{-s+a}$。从块内任一位沿生成树补齐即可。最后一个不等式对同块不同项显然，对不同块，取各一位就有 $s_{ij}\ge s+b$，再除以组概率。第一个不等式也适用于只列某个块的读数。

<a id="s3"></a>

## 3　少量观察同时完成两件事

令 $S$ 是本组中 $a_g\chi(g)$ 的平均。把下列信息合成 $Y$：

* 所有非稀位可能使用的位置上的字符；
* $S$ 的实部和虚部各取到网格 $D^{-a}$。

令 $Z_C=\chi(u_C)$。清单上每项独立以概率 $q=D^{-Ta}$ 纳入 $R$，给定观测 $A=(Y,R,Z_R)$。$R$ 与字符及平移均独立。实际抽取的平移也与字符独立。先证
$$
 \mathbb E_{e,A}\left\|\mathcal L(Z_e\mid A)-
                \bigotimes_{C\in e}\mathcal L(Z_C\mid A)\right\|_1
                           \le C D^{-c}.                             \tag{3}
$$
直接在给定 $Y$ 后用 [2431](2431_random_exposure_for_local_independence.md#s3) 中的总相关估计。对固定 $C$，两次抽取在都含 $C$ 的同时还共用别的下标，其未归一概率至多为 $p_C kD^{-s-b+a_0}$，因为给定第一次的其他下标后可用 (2)。故该篇的
$$
         D_1\le k\#\{C\}D^{-s-b+a_0}\le C_k D^{2ka-b+a_0}.
$$
只需其中含 $D_1$ 的项。因 $kTa+2ka+a_0<b$，相对熵有固定幂节省，一范数也有，得到 (3)。

再令 $M_C=\mathbb E(Z_C\mid A)$。有
$$
 \begin{aligned}
 I(\chi;A)&\le C_k(D^{s-b}+\ln D+qD^{s+2ka}),\\
 \sum_C p_C\,\mathbb E (|M_C|-1/2)_+^2
      &\le C_k D^{-s+2a+2ka}
                 (D^{s-b}+\ln D+qD^{s+2ka})\le C D^{-c}.             \tag{4}
 \end{aligned}
$$
第一行只计给定 $R$ 后的读数，第二行用 [2440 式 (3)](2440_information_cost_of_conditional_fourier_peaks_on_sections.md#s3) 和 (2)。最后用了 $s\ge\delta/(2k)$、$b=Ka$ 及 $T>4k+2$。因此可以把 $M_C$ 径向截到模长至多 $1/2$ 的闭盘，只付固定幂误差。特别地，先读掉其余各位的全部字符仍不妨碍这一步。不能一开始就把出现频率相差很大的位置全部按同一比例先读，再要求所有位置的条件均值都小。

<a id="s4"></a>

## 4　固定稀位后，在留下的和上再用一次

把稀位的实际位置元组记为 $z$，组内概率为 $w_z$，相应块下标集合记为 $e_z$。固定 $z$ 后，将未取稀位的部分记为 $g'$，写 $S_z$ 为该份中 $a_g\chi(g')$ 的平均。因已读所有非稀位，$S_z$ 由 $A$ 决定。有
$$
                 S=\sum_z w_z S_z\prod_{C\in e_z} Z_C .
$$
由网格读数，$\|S-\mathbb E(S\mid A)\|_\infty\le2D^{-a}$。在条件期望中用 (3) 将每个乘积的期望换成各条件均值的乘积，再用 (4) 将各均值截到模长 $1/2$。前一步的一范数误差按 (3) 计，后一步逐因子相减后用 $\sum_C p_C\le k$ 与 Cauchy。两种误差的模长均有常数上界，故二范数仍有固定幂节省。三角不等式给出
$$
                  \|S\|_2\le2^{-r}\sum_z w_z\|S_z\|_2+C D^{-c}.      \tag{5}
$$

若 $r\ge h$，直接用 $\|S_z\|_2\le1$。若 $r<h$，由 (2)，可能的 $z$ 至多
$$
        C_k D^{r(s+2ka)}\le C_k D^{r+\delta/4}.
$$
因此含有少于 $D^{h-r-1+\delta/2}$ 个平移的小份，合计概率至多 $C_k D^{-\delta/4+a_0}$。在其余每份中，去掉固定稀位后平移仍然互异，支撑大小至多 $k-r$，仍然在原来的至多 $D$ 个位置内。若没有剩余位，这份至多有一项，已在小份中。于是按 $h-r,\delta/2$ 作归纳，得到 $\|S_z\|_2\le2^{-(h-r)}+C D^{-c}$。这里用的是原字符律下的二范数，未对 $A$ 条件化。代回 (5)，再合计各组即证。$\square$

<a id="s5"></a>

## 5　越过的幅度可以随维数趋于零

取预设区间的端点为 $\delta$ 乘只依赖 $k$ 的固定常数。在证明中，$s,b$ 的各下界、(2) 至 (4) 的负幂余量及小份的负幂余量，都至少是 $\delta$ 的固定倍数，且归纳至多 $k$ 次。用到的倍数常数不必依赖 $\delta$。因分组和熵估计中的附加因子只有 $1+\ln D$ 的固定幂，只要
$$
              \delta\ln D\ge C_k\ln(2+\ln D),
$$
把各处的固定幂误差统一写成 $C_k\exp(-c_k\delta\ln D)$ 即可。归纳中把 $\delta$ 换成 $\delta/2$ 时，在原条件中把 $C_k$ 取到足以覆盖后面至多 $k$ 次放大。这给出 (1) 的同一误差界，尤其允许 $\delta$ 与 $1/\sqrt{\ln D}$ 同阶。
