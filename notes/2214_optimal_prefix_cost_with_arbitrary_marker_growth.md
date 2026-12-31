# 2214　把词长改成实际用词数，任意快慢的排层仍有同一个临界费用

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2093](2093_optimal_rotation_and_stability_for_three_gaussian_prefix_columns.md) · [2097](2097_a_terminal_parity_word_pays_for_all_early_square_positions.md) · [2213](2213_conditional_bit_readings_in_adaptive_marker_layers.md) · [有限核验](../experiments/handbook_20261223/conditional_bit_changes_matching_weights_and_prefix_growth.py)

<a id="main"></a>

<a id="s1"></a>

## 1　让标记数量自由超过可写的位数

对 [2097 第三节](2097_a_terminal_parity_word_pays_for_all_early_square_positions.md#s3) 不带平方限制的连续预算，令 $f,p,\tau$ 为该节的两个行向量和临界增长率。取 $r=1-\beta_G/3$，$\mathcal E=-r\ln r-(1-r)\ln(1-r)$。过去直接限制下一层标记数的对数 $x\le fs$。如果每个标记可以同时翻动许多位，或写在很长却只用极少不同词的表中，标记数可以超过词长。这里改成只约束两端**熵较小的一端**，加到状态中的量可以任意大。

取 [2213](2213_conditional_bit_readings_in_adaptive_marker_layers.md#s1) 的联合编码及该篇的 $\mathcal D,L,Q,b$，按记录均匀取样。对每条记录另走一遍从低到高的过程。初始有三个非负实数，按大小降序排成列向量 $s$，沿途随时按数值重新排序。第 $i$ 层可按该记录的 $P_i$ 选特殊槽，允许换槽。记
$$
 x_i=-\ln\max_z\mu(J_i=z\mid P_i).
$$
取任一列 $j\in\{0,1,2\}$，给它加 $x\in[0,x_i]$ 后重排为 $s'$。不收费的分支取 $x=0$。设每个收费分支满足
$$
                           \ln b\le fs+C_0 .                         \tag{1}
$$
$C_0$ 为固定常数。状态和加量可以再依赖整条记录，不要求读标记的顺序与更新状态的顺序相同。列 $j$ 通常为特殊槽所在的列，证明甚至允许另选。这里的 (1) 可由连续预算给出。确实，去掉平方约束后输入三列置换对称，按当前大小给三列依次放置 [2097](2097_a_terminal_parity_word_pays_for_all_early_square_positions.md#s3) 的三个系数，对任意可行试验都有同一个上界 $fs$。若预算支付的是词长 $d$ 的对数，则 $b\le1+d\ln2$ 自动给出 (1)。本文还允许 $d$ 完全不受控。

**定理。** 存在 $M\ge1,\ \gamma>0,\ K_0>0$ 只依赖以上固定参数，写
$$
 H=M+ps,\quad F=M+fs,\quad u=x/F.
$$
在每一步取更新前的 $H,F$ 计算
$$
 T_i=\min(1,x)\left(|1-u|+\frac{M+s_j-s_2}{H}\right)
                     +{\bf1}_{\{x\ge\ln b+K_0\}},
$$
不收费处置零。初末势分别为 $H_0,H_g$。则
$$
 \boxed{\displaystyle
   \frac{\ln\tau}{\mathcal E}(\mathcal D+rL)
      \ \ge\ \mathbb E_\nu\ln(H_g/H_0)+
                         \gamma\mathbb E_\nu\sum_i T_i .}            \tag{2}
$$

特别是初值有界、末值逐条至少为 $n$、$L=O(1)$ 时，须付
$\mathcal D\ge(\mathcal E/\ln\tau)\ln n-O(1)$。没有规定层数、最小增长量或相邻尺寸比。对只差常数达到该费用的表，满足 $x\ge\ln b+K_0$ 的层数期望有界。也不可能在大量有效层上持续选取明显大于最小列的列，或让加量与 $F$ 持续相差固定比例。

<a id="s2"></a>

## 2　重排后有两条同时成立的势估计

由 [2097](2097_a_terminal_parity_word_pays_for_all_early_square_positions.md#s3) 的有理区间，
$$
 \begin{gathered}
 2.28<\tau<2.29,\quad p=(1,p_1,p_2),\quad
 1.179<p_1<1.180,\quad 1.216<p_2<1.217,\\
 1.09<f_0<1.11,\quad 1.47<f_1<1.49,\quad 1.77<f_2<1.79,\\
 p_1+f_0=\tau,\quad p_2+f_1=\tau p_1,\quad 1+f_2=\tau p_2 .
 \end{gathered}
$$
特别 $H\le F\le1.5H$。降序重排使 $ps'$ 在所有排列中最小。保持旧顺序或把被选列放到第一位而其余顺序不变，分别给
$$
 \begin{aligned}
 H'&\le H+1.217x,\\
 H'&\le\tau H+(x-F)-(\tau-2)M-0.17(s_j-s_2).                    \tag{3}
 \end{aligned}
$$
第二式在选最小列时直接由三条等式得到。若选第零列，额外减去
$(p_1-1)(s_0-s_2)+(p_2-p_1)(s_1-s_2)$，若选第一列则减去 $(p_2-1)(s_1-s_2)$。因而无需假定每次新增的列恰为最大。

<a id="s3"></a>

## 3　小量、一次翻动和大幅跨越

以下在给定 $P_i$ 的条件律上计算 $q=Q/\mathcal E$，同一条件律下不同记录允许使用不同的 $x,F$。由 [2213 式 (2)、(3)](2213_conditional_bit_readings_in_adaptive_marker_layers.md#s2) 以及 $x\le x_i$，调整正的常数 $c,C,K$ 后有
$$
 q\ge c\min(1,x),\quad q\ge 1-C e^{-cx},\quad
 q\ge\frac{x-C}{fs+K},\quad
 q\ge 2-C\exp[-c(x-\ln b)] .                                      \tag{4}
$$
第三式取 $\lambda=fs+K$，$K$ 吸收了 (1) 中的 $C_0$。末式只在 $x$ 大于 $\ln b$ 时使用。

先证
$$
 q\ln\tau-\ln(H'/H)\ge
       c'\min(1,x)\big[|1-u|+(M+s_j-s_2)/H\big]                     \tag{5}
$$
对某个固定 $c'>0$ 成立。取足够小的固定 $\epsilon>0$，再取足够大的 $M\ge K+C$。

* $x\le\epsilon F$ 时，由 (3) 第一式，$\ln(H'/H)\le1.217x/H$。当 $x\le1$ 时增大 $M$，当 $x>1$ 时用 $F/H\le1.5$ 和 $\epsilon$ 的选取，都至多为 $c\min(1,x)\ln\tau/2$。括号有界，得 (5)。
* $\epsilon F<x\le F$ 时，对 (3) 第二式在 $\tau$ 处用对数切线，得到
$$
 q\ln\tau-\ln(H'/H)
 \ge \frac{F-x+(\tau-2)M+0.17(s_j-s_2)}{\tau H}-C e^{-c\epsilon H}\ln\tau .
$$
因 $H\ge M$，增大 $M$ 后，最后一项至多用去正项中 $M$ 部分的一半。
* $x\ge F$ 时，由 $M\ge K+C$ 得 $(x-C)/(fs+K)\ge x/F$。再用同一条切线，右端差额至少为
$$
        (\ln\tau-1.5/\tau)(u-1)
                    +\frac{(\tau-2)M+0.17(s_j-s_2)}{\tau H}.
$$
$\ln\tau-1.5/\tau>0$，故得 (5)。

最后取 $K_0>1$ 使 $x\ge\ln b+K_0$ 时 (4) 给 $q\ge1.8$。若 $|u-1|\ge1/4$，(5) 已有固定正余量。若 $|u-1|<1/4$，由 (3) 有 $\ln(H'/H)\le\ln\tau+1.5/(4\tau)<1.8\ln\tau$。因此减小 $c'$ 后可添上指标项。逐条相加再平均，用 [2213 式 (1)](2213_conditional_bit_readings_in_adaptive_marker_layers.md#s2) 得 (2)。$\square$

<a id="s4"></a>

## 4　常数可达及适用范围

取 [2097](2097_a_terminal_parity_word_pays_for_all_early_square_positions.md#s3) 的正右向量 $d$，从足够大的固定倍数开始，每步选最小列，加理想量 $f s_{\rm ideal}$，使理想向量每步乘 $\tau$。实际用独立的 [1779](1779_a_truncated_cube_for_one_rotating_positive_slot.md) 盒，标记数和位数均为 $m_i=\lceil\exp(f s_{\rm ideal})\rceil$。以 $\ln m_i$ 更新同一物理列。实际三列逐一覆盖理想值，重排后仍覆盖，所以 (1) 只需固定加数。标记支持为笛卡尔积，另外两槽均能读出标签，$L=0$。按该盒计数，每层费用至多 $\mathcal E+O(1/m_i)$，误差可和。实际末态与理想末态的总量只差常数，故 $\ln(H_g/H_0)=g\ln\tau+O(1)$。这证明 (2) 的主系数恰好。

这里得到的是**联合编码在给定前缀预算中的最优费用**。它不能排除改变前缀预算、令多个槽分担同一标签而留有大量歧义、或没有二进差投影的构造。特别是它没有给原题的 $f_2(R)$ 增加一条上界。
