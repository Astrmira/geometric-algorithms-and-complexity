# 2151　从选中的斜率中再挑一个共同子表，用有理式恢复其余斜率

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2150](2150_forcing_approximate_directions_from_a_few_batches.md) · [有限核验](../experiments/handbook_20261223/sampled_log_volume_and_direction_recovery.py)

<a id="main"></a>

<a id="s1"></a>

## 1　不把所需位数带进公式

沿用 [2150](2150_forcing_approximate_directions_from_a_few_batches.md#s1) 的检验、选批及删除集。令输入精度 $0<\tau\le1$，输出精度为 $\eta$。给一份有界重画 $V^0$，在全部所选检验上满足
$$
              |L(V^0)|\le \frac{w\tau}{100 N^2},
                  \qquad 0<w\le1 .                                \tag{1}
$$

**结论。** 所选批中存在同一份至多 $2N$ 项的子表 $I$。记这些检验用到的斜率为 $s_I$。对每个在自己那批未删、且 $|X_p^0-X_q^0|\ge w$ 的检验，有整系数有理式满足
$$
                 |s-R_{pq}(s_I)|\le 2\sqrt{2N}\,\eta/w .          \tag{2}
$$
所有式子的分子分母总次数为 $O(N)$，系数和范数的对数为 $O(N\ln(2N))$。不使用 $V^0$ 的任何实分量作系数，也无需把 $\tau,w$ 写进多项式里。可用同一个投影矩阵给出这些式子。

**证明。** 设 $A$ 有所有选中的检验行，$k=2N$，$\kappa=\tau/\sqrt k$。在独立行集 $I$ 上最大化
$$
           \kappa^{-|I|}\sqrt{\det(A_I A_I^\top)},
$$
空集值为一。由加入一行或删掉一行，所有行到所选行空间的距离至多 $\kappa$，而选入的每一行到其余选入行的张成空间的距离至少 $\kappa$。记
$$
                P=I_k-A_I^\top(A_I A_I^\top)^{-1}A_I .
$$
空集时用单位阵。每个对偶基向量（在行空间内）范数至多 $1/\kappa$。因此
$$
        \|(I_k-P)V^0\|_2\le k\,\|A_I V^0\|_\infty/\kappa
                                     \le w/10 .                    \tag{3}
$$
核中的任何有界重画都通过所选整批的检验到 $\kappa\sqrt k=\tau$。

令 $hV=X_p-X_q,\ gV=Y_p-Y_q$。由 (3)，$|hPV^0|\ge w/2$，故 $\|Ph^\top\|_2\ge w/(2\sqrt k)$。将核中向量 $Ph^\top$ 除以自己的欧氏范数，再用 [2150](2150_forcing_approximate_directions_from_a_few_batches.md#s1)，得
$$
           |(g-s h)Ph^\top|\le\eta\|Ph^\top\|_2 .
$$
用 $hPh^\top=\|Ph^\top\|_2^2$ 即可取
$$
                       R_{pq}=\frac{gPh^\top}{hPh^\top}.
$$
将 $P$ 的公共行列式约去，各个 Gram 元次数至多二、系数和有常数上界，行列式及余子式展开便有上述预算。证毕。

<a id="s2"></a>

## 2　选入斜率只有近似值时

若输入改为 $\widetilde s_I$，每项改动至多 $\epsilon$，令 $P'$ 为新投影。原 $A_I$ 的最小奇异值至少 $\kappa/\sqrt{k}$，因为右逆的各列就是 (3) 所用的对偶基。矩阵改动的算子范数至多 $\sqrt{2k}\epsilon$。当 $10 k\epsilon\le\kappa$ 时，新矩阵仍满行秩且
$$
                       \|P'-P\|\le 5k\epsilon/\kappa .
$$
事实上在原核和新核上分别使用对方右逆，把单位向量修正到另一个核，距离分别至多 $2\sqrt2 k\epsilon/\kappa$ 和 $\sqrt2 k\epsilon/\kappa$。再用 $P'-P=(I_k-P)P'-P(I_k-P')$。

若进一步有 $40 k^{3/2}\epsilon\le w\kappa$，则 $\|P'h^\top\|\ge w/(4\sqrt k)$。将第一节最后的不等式中 $Ph^\top$ 换成 $P'h^\top$，左边多至多 $10k\epsilon/\kappa$，右边多至多 $5k\epsilon/\kappa$。从而
$$
                 |s-R_{pq}(\widetilde s_I)|
                   \le \frac{4\sqrt k}{w}
                           (\eta+15 k\epsilon/\kappa).             \tag{4}
$$
(4) 的精度只用到了单行加入或退出时的体积比。整个 Gram 行列式本身可以比这个比值小很多。

<a id="s3"></a>

## 3　没有匹配分批时

某批内可把同一行上的所有对都作检验，行与行之间可以任意重叠。每条行只须留下两个标号便可用 (2) 读出斜率。若一个标号在本批至多参加 $b$ 条行，每条行至少两个标号，则删掉至多 $\delta N$ 个标号对那些不能再读的行造成的**原关联数**损失至多 $2b\delta N$。因此可以先在所有可用行上确定方向，再要求原来的整行通过检验。
