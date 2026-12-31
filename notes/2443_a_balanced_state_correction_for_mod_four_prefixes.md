# 2443　整个模四词一起解码，稀疏平移仍需原来的前缀费用

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1779](1779_a_truncated_cube_for_one_rotating_positive_slot.md) · [2097](2097_a_terminal_parity_word_pays_for_all_early_square_positions.md) · [2214](2214_optimal_prefix_cost_with_arbitrary_marker_growth.md) · [2438](2438_sharp_prefix_cost_for_multivalued_exit_codes.md) · [2442](2442_biased_cost_from_the_section_spectrum_and_unique_decoding.md) · [有限核验](../experiments/handbook_20261223/section_spectra_and_balanced_prefix_cost.py)

<a id="main"></a>

<a id="s1"></a>

## 1　放宽识别方式

用 [2438 第 1 节](2438_sharp_prefix_cost_for_multivalued_exit_codes.md#s1) 的三列及记号。具体地，$S$ 条记录，$N$ 份标记串，各列两端分别有 $A_j,C_j$ 种读数。标记串与三列移后读数共同确定记录。已知标记串时每列两端互相确定。取
$$
 r=1-\beta_G/3,\quad \ell=1-r,\quad a=1-2r,\quad
 \mathcal E=-r\ln r-\ell\ln\ell,\qquad
             \mathcal D=\ln\frac{N^a\prod_j A_j^rC_j^\ell}{S}.
$$
给定从高到低已读的标记前缀，按均匀记录律 $\nu$，把两个非特殊槽各自给定原位后本层标记的剩余条件熵相加。期望再逐层求和记为 $L$，未收费分支也要指定特殊槽并计这两项。

在收费分支，给定前缀后，从特殊槽的原位和移后读数各自得到一份模四词 $W,B$。要求 $W=B+g_J$，其中 $J$ 是本层标记，$g_J$ 至多用 $k$ 位，$k$ 固定。$B$ 的支持在模二映射下单射，实际用到的各 $2g_J$ 互异。于是外推后可用整个词恢复标记。无须某个数字越界，字母也可以循环。

$b=1+\min(H_\nu(W),H_\nu(B))$ 在该分支计算。以标记串均匀律 $\mu$ 给定同一前缀后本层最大概率的负对数为 $x_*$。另从低到高沿记录更新三列状态 $s_0\ge s_1\ge s_2\ge0$，每次任选一列加上 $0\le x\le x_*$ 再重排，未收费分支用 $x=0$。沿用 [2097 第 3 节](2097_a_terminal_parity_word_pays_for_all_early_square_positions.md#s3) 的 $p,f,\tau$，仍只要求
$$
                 \ln b\le fs+C_0 .                                  \tag{1}
$$
给足够大的固定 $M$，置
$$
       H=M+ps,\qquad F=M+fs,\qquad
       P=H+4\sqrt H+0.1(s_2-0.8s_0)_+ .
$$

**定理。** 存在只依赖固定参数的 $\gamma>0$，使
$$
 \boxed{\quad \frac{\ln\tau}{\mathcal E}(\mathcal D+rL)
       \ \ge\ \mathbb E_\nu\left[
             \ln\frac{P_{\rm end}}{P_{\rm start}}+
                \gamma\sum_{\rm 步}\mathbf1_{\{x>F+\sqrt H\}}\right].\quad}  \tag{2}
$$
初值有界，末值逐条至少为 $n$，$L=O(1)$ 时，前缀费用的最佳主项仍为 $(\mathcal E/\ln\tau)\ln n$。

<a id="s2"></a>

## 2　把近等长的三个数单独计入

用撇号标更新后的值。由 [2214 式 (3)](2214_optimal_prefix_cost_with_arbitrary_marker_growth.md#s2)，
$$
 \begin{gathered}
 H\le F\le1.5H,\qquad H\le H'\le H+1.217x,\qquad
 H'\le\tau H+x-F-(\tau-2)M,\\
 (\tau-1)H-F=(\tau-2)M+(p_1-1)(s_0-s_2)+(p_2-p_1)(s_1-s_2).
 \end{gathered}                                                     \tag{3}
$$
第二行直接由该篇三条系数恒等式相加得到。若仅用 $F\le(\tau-1)H$，在 $x=2F$ 处的上界是 $H'/H\le2\tau-1$。其费用 $(\mathcal E/\ln\tau)\ln(2\tau-1)>1.0004$，略大于 [2442 式 (4)](2442_biased_cost_from_the_section_spectrum_and_unique_decoding.md#s4) 的 $C_2$。

现证明
$$
 \begin{aligned}
  x\le F+\sqrt H       &\quad\Longrightarrow\quad P'/P\le\tau-0.4/\sqrt H,\\
  x\le 2F+\sqrt H      &\quad\Longrightarrow\quad P'/P\le3.555 .
 \end{aligned}                                                       \tag{4}
$$

先看更新后三列接近等长的情况，即 $s'_2>0.8s'_0$。至少两列没有增加，故 $H\ge M+0.8(1+p_1)s'_0$，而 $P'\le M+3.417s'_0+4\sqrt{H'}$。由 $p_1>1.179$，$M$ 足够大时 $P'/P<2.1$，两行都够。

其余情况 $P'=H'+4\sqrt{H'}$。第一行用 $H'\le\tau H+\sqrt H$，$H'\le2.3H$，故 $\tau P-P'\ge[4\tau-1-4\sqrt{2.3}]\sqrt H$。因 $P\le1.1H$，得到所需余量。

第二行用 (3) 得
$$
         H'\le (2\tau-1)H+\sqrt H-2(\tau-2)M-0.179(s_0-s_2).
$$
这里 $H'\le3.6H$。另一方面
$$
  0.179(s_0-s_2)+0.3555(s_2-0.8s_0)_+
          \ge0.0358s_0>(2\tau-1-3.555)\,3.397s_0
$$
最后一个严格号在 $s_0=0$ 时取等。由 $H\le M+3.397s_0$，这就足以支付 $H$ 的线性项，而 $1+4\sqrt{3.6}<4\cdot3.555$ 支付根号项。得到 (4)。

<a id="s3"></a>

## 3　按原三列费用结算

给定分支取 [2442](2442_biased_cost_from_the_section_spectrum_and_unique_decoding.md#s1) 的 $Q_r$，记 $c_*=\mathcal E/\ln\tau$。证
$$
        Q_r\ge c_*\ln(P'/P)+c_*\gamma\mathbf1_{\{x>F+\sqrt H\}} .     \tag{5}
$$
下列常数可用有理区间核验，
$$
 \begin{aligned}
       c_*\ln3.555&<0.9984,\qquad C_2>0.9999,\\
       c_*\ln(\tau+1.5(h-1)+0.01)&<2rh\ln2-0.1\qquad(h\ge3).
 \end{aligned}
$$
后一式检查 $h=3$ 处的值，此后左边导数小于 $0.23$，右边斜率大于 $0.48$。

* $0\le x\le\eta F$。重排后每个有序分量的改变量在 $[0,x]$ 内，所以 $P'\le P+2x$。用 [2442 式 (1)](2442_biased_cost_from_the_section_spectrum_and_unique_decoding.md#s1) 第一行，先取 $\eta$ 充分小再取 $M$ 充分大，便有 (5)。
* $\eta F<x\le F+\sqrt H$。此时 $Q_r\ge\mathcal E-O_\eta(\ln H/H)$，而 (4) 第一行给出至少常数倍 $1/\sqrt H$ 的余量。
* $(h-1)F+\sqrt H<x\le hF+\sqrt H$，$2\le h\le k$。由 (1)，有 $x\ge(h-1)\ln b+\epsilon\sqrt x$，可取 $\epsilon=(2k+2)^{-1/2}$。用 [2442 式 (4)](2442_biased_cost_from_the_section_spectrum_and_unique_decoding.md#s4)。若 $h=2$，用 (4) 末行及 $C_2$。若 $h\ge3$，在 $s'_2>0.8s'_0$ 时仍有 $P'/P<2.1$，其余时候 $P'/P\le H'/H\le\tau+1.5(h-1)+0.01$。两种情形均有固定正余量。
* $x>kF+\sqrt H$。由 [2442 式 (1)](2442_biased_cost_from_the_section_spectrum_and_unique_decoding.md#s1) 末行及 $Q_r\ge2r Q_{1/2}$，可用下界 $c(x-kF)-C$，而 $\ln(P'/P)\le\ln(1+3k)+2(x-kF)/H$。也有固定正余量。

未收费分支在 (5) 左边用零。按 [2438 第 3 节](2438_sharp_prefix_cost_for_multivalued_exit_codes.md#s3) 末尾的链式法则，给定前缀后只需各端的词能从本端读出，就有 $\mathcal D+rL\ge\sum_i\mathbb E_\nu Q_r$。将 (5) 从低到高相加得 (2)。$\square$

[2214 第 4 节](2214_optimal_prefix_cost_with_arbitrary_marker_growth.md#s4) 的轮换仍达到主系数。只取 [1779](1779_a_truncated_cube_for_one_rotating_positive_slot.md) 中每位的高比特，当成模四中的零和一，移后词由奇偶串决定，标记的翻倍向量互异，且每次只动一位。于是最优性在本模型内成立。

没有假设 $W$ 的全部读数都在平移前的小盒内，也没有用越界识别。本篇保留了移后词是一个模四截面、平移支撑大小有界，以及 (1) 三项条件。仅要求最终外推码单射的模型更广。
