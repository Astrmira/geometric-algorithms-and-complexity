# 931　变长时刻段和一个连续低位

2026-12-23 · [上一构造](929_multiscale_binary_clocks_for_planar_weak_nets.md#main) · [位置核验](../experiments/handbook_20261223/variable_width.py) · [English summary](#english)

<a id="main"></a>

## 1　再降低一次二重对数以后的损失

沿用 929 的 $X=\log_2\log_2 R$，$T=\log_2 X$。以下对数以二为底。

**定理。** 对所有充分大的实数 $R$，一般平面凸集的弱网最坏值满足
$$
 \boxed{\displaystyle
 f_2(R)=\Omega\left(
       \frac{R(\log R)^4\log\log T}{X^2T\log T}\right).}          \tag{1}
$$
同样的下界适用于总分数刺穿价至多 $R$ 的有限平面凸多边形族的最坏普通刺穿价。证明保留输入外任意刺点的口径。

上一构造每个时刻段都留 $O(T)$ 位。这里先让段长逐层增加，再把额外坐标 $z$ 的最低位做成一个长的整数区间。不同记录对这个区间所需要的预留位置大量重叠。其余三个私有数字在最高位扩充，因而不会使前几个时刻段之间的空隙增大。

## 2　段宽与实际可用平移

置 $\ell=\lceil\log(32 T)\rceil$，$M=2^\ell$，$b_0=4096\ell$，并令
$$
 b_i=\min(2^i b_0,M/4).
$$
只考虑 $M\ge4b_0$ 的充分大情形。取 $A_*=\lceil16X/b_0\rceil$，从 $A_0=1$ 开始，
$$
 N_i=\min\left\{
     \left\lfloor\frac{b_0 A_{i-1}}{256(i+1)^2}\right\rfloor,
     \left\lceil\frac{A_*}{A_{i-1}}\right\rceil\right\},
 \qquad A_i=A_{i-1}N_i.
$$
第一次 $A_k\ge A_*$ 时停，记 $A=A_k$。与 929 引理 1 同一递推给
$$
 N_i\ge2,\quad A_* \le A < 2 A_*,\quad \sum_i N_i=O(X/b_0),\quad
 2^k=O(T/\log b_0),\quad \sum_i 1/N_i=O(1).                      \tag{2}
$$
具体地，非末层有 $N_i\ge c b_0$，且
$\log A_i\ge2\log A_{i-1}+\log b_0-\log(512(i+1)^2)$。
这里 $k=O(\log T)=O(b_0)$，不要求 $k/b_0$ 趋于零。

本层最多允许
$$
 l_i=\left\lceil N_i b_{i-1}/b_i\right\rceil,\quad
 L_i=\prod_{h=1}^i l_h,\quad L_0=1 .
$$
$1\le l_i\le N_i$。由 $b_i/b_{i-1}\le2$，取整每层至多增加因子 $1+2/N_i$，故对所有前缀一致有
$$
 b_0 A_i\le b_i L_i\le C b_0 A_i.                               \tag{3}
$$
第 $i$ 层作最后活动层时，只允许 $m_i=\lceil l_i/(i+1)^2\rceil$ 个选择，唯末层 $m_k=l_k$。记 $a_i=m_i L_{i-1}$。于是
$$
 \sum_i m_i/l_i=O(1),\quad b_k a_k\ge16X,\quad
 256\sum_{i\le j}N_i\le b_0+\sum_{i<j}b_i a_i.                   \tag{4}
$$
最后一式的第 $i>1$ 项使用 $b_{i-1}a_{i-1}\ge b_0 A_{i-1}/i^2$。

## 3　从最低位到最高位的顺序

在 929 §3 的 $k$ 层之前，放一个进制为 $M$ 的数字 $z_* \in[0,M)$，只记入 $z$，不准平移。第 $i$ 层完全采用 929 的一枚三进制二、三枚奇进制数和一枚 $N_i^2$ 进制数，仍记总进制 $Q_i$，记录数 $S_i$，$K_i=2^{N_i}N_i^2$，$Z_{0,i}=3^{N_i}(2^{N_i}N_i-1)^3$。本层平移量是 $x_i+Z_{0,i}u_i$，仅允许 $0\le u_i<l_i$。设 $Q_{[j]}=\prod_{i\le j} Q_i$，$K=\prod_i K_i$。最上面再放三枚进制为奇数
$$
                   \lambda=2\lceil M/(2b_0)\rceil+1\asymp M/b_0
$$
的私有数，分别以负、正、正符号只记入 $a,b',c$，不平移，$t$ 均为零。

拼接后各层起始权为 $M Q_{[i-1]}$，最上三位的起始权为 $M Q_{[k]}$。仍按 929 的 $F=b'+c+z-a$ 与 $I=F-a+t$ 解码。两码模 $M$ 先读 $z_*$，减去后整除，继而逐层读出原记录，最后用奇数进制读取最上三位。各自单射，$J=a-t\le0$。总进制 $B=M Q_{[k]}\lambda^3$。由 (2)、929 式 (4)，
$$
 S=M\lambda^3\prod_i S_i
   \asymp M\lambda^3\frac{K^4}{2^k A^2},
 \qquad \log S,\log B,\log K=o(X).                               \tag{5}
$$

## 4　抗集中不需要从开始就留满宽度

第一段放在 $-b_0$，长 $b_0$。第 $j$ 层的 $a_j$ 段分别取
$$
 U=M\sum_{i\le j} Q_{[i-1]}(x_i+Z_{0,i}u_i),\quad
 u_i<l_i\ (i<j),\quad u_j<m_j,\quad u_i\ge0,
 \qquad\text{起点 } -U-b_j,\quad\text{长度 }b_j .
$$
所有位移都是 $M$ 的倍数，互异，严格在 $0$ 与 $M Q_{[k]}$ 之间。第 $j$ 层位移至少为 $M Q_{[j-1]}$。每段按 929 的办法独立取全部二进数字。依次保留恰好 $p$ 位，$X\le p\le12X$，最后不足一段可只取低端。各段即使将预留加倍也互不相交。最小表内间距至少 $2^{-B}$。

对于半径 $2^{-u}$ 的最大时刻比例，$u<M$ 时首段单独给 $2^{1-u}+2^{-b_0}$。其和为 $O(1)$，包括 $M2^{-b_0}$。在 $M Q_{[j-1]}\le u<M Q_{[j]}$ 时固定第 $j$ 层及以后，前面已有
$$
                   p_j=\min\{p,b_0+\sum_{i<j}b_i a_i\}
$$
个高位，全部在步长 $2^{-M Q_{[j-1]}}$ 的网格上。比例至多 $3\cdot2^{-p_j}$。若 $p_j<p$，则
$\log(M Q_{[j]})\le\ell+8\sum_{i\le j}N_i\le p_j/16$
由 (4) 成立，故这些区间总和为 $O(k\,2^{-15b_0/16})$。用尽位数后以及从 $M Q_{[k]}$ 到任一固定倍数的 $B$，合计 $O(B2^{-p})=o(1)$。最大比例可逐尺度更换记录和中心。

还要独立验证整列的覆盖率。每个活动普通坐标预留每段自身宽度的两倍。不可用偏移的比例合计至多
$$
                2^{-b_0}+\sum_{i=1}^k a_i 2^{-b_i}=o(1).          \tag{6}
$$
事实上 $a_i\le A_i$。在未达上限的层，$A_i\le b_0 A_{i-1}^2$ 蕴含 $\log A_i\le(2^i-1)\log b_0$，远小于 $b_i=2^i b_0$。已达上限的层则 $b_i=M/4\ge8T$ 且 $A_i\le 2 A_*$。即使末段截短仍预留原双倍宽度，损失不增。

## 5　共同位置只有 $O(MK)$ 个

现在**不再**将物理指数乘 929 中的等距倍率。指数为 $e$ 的普通速度在该段使用的预留为 $[e-U-b_j,e-U+b_j)$ 内的整数，第一段取 $U=0$。

* 对 $a,b',c,2a-t,2b'-t,2c-t$ 中任一槽，首段至多 $2b_0\lambda K$。第 $j$ 层预留的数量至多
$$
 2 b_j\lambda K\frac{L_{j-1}m_j}{A_j}
 \le 2 C b_0\lambda K\,\frac{m_j}{l_j}.
$$
  这是因为前 $j-1$ 层的 $N_i$ 种标记位置被 $l_i$ 种平移数字取代，第 $j$ 层只剩 $m_j$ 种。由 (4)，总数 $O(b_0\lambda K)=O(MK)$。
* 对 $z$，所有段的 $e-U$ 都形如 $Mv+z_*$。这里 $v$ 的可能值数至多 $K\prod_i(1+1/N_i)=O(K)$。三枚最高位对 $z$ 的贡献全为零。同一 $v$ 下，允许 $z_*$ 取整个低位区间、允许任意段宽时，所有保留位置都在 $[Mv-M/4,Mv+5M/4)$。因此按每个 $v$ 仅付 $O(M)$，没有再乘段长。
* $t$ 的同一计算把 $\lambda K$ 换成 $A$。连同 $t-h'$ 的修正速度，$0\le h'\le32\lceil S^{1/16}\rceil$，共 $O(b_0 A(1+S^{1/16}))=O(MK)$。具体地 $A^2\le K$，$S\le O(M^4 K^4)$，且 $K\ge M$ 对充分大目标成立。

所有位置绝对值 $O(B)$。以上用同一表容纳所有记录与所有截断长度。

## 6　代回平面几何

用 (5)、(6)、§4 的区间界和 §5 的位置界，逐项满足 929 §5 的条件。取恰好 $W=\lceil c MK\rceil$ 个普通位置，$H=2^{c'B}$。$w=\lceil S^{1/16}\rceil=o(B)$，整数 $F,I$ 的差有界于 $O(B)$。故两轮粗筛、相消处的十六位斜率修正、固定比例整列覆盖和每刺点 $O(q)$ 项的计费均保留。这里 $q=2^{4n+\lceil\log S\rceil}$，在选择外参数 $n$ 时 $S,W$ 不动。与 929 相同的相邻对数比较和分离副本给 $f_2(R)\gtrsim Rq$ 和 $\log R\asymp 2^n W$。代回得
$$
 \frac{q}{(\log R)^4}
 \gtrsim \frac{S}{M^4K^4}
 \asymp \frac{1}{2^k b_0^3 A^2}
 \asymp \frac{1}{X^2\,2^k b_0}
 \gtrsim \frac{\log\log T}{X^2 T\log T}.
$$
这证明 (1)。仍有每层一半的记录损失以及首段长度的费用。未证明 $X^2$ 分母的常数端点，更未确定手册原问的紧阶。$\square$

<a id="english"></a>

## Proof in brief

The bound (1) improves Note 929. Use growing digit widths with cap $M/4$. Translating an initial segment through layer $j$ reduces the number of ordinary positions by the factor $L_{j-1}m_j/A_j$. This pays for their increased widths because $b_j L_{j-1}m_j/A_j=O(b_0m_j/l_j)$ and the ratios are summable, including the last one. In the subset slot fill all $M$ low positions. The extra intervals from all widths around any fixed high part fit in a single interval of length $O(M)$. Use the highest private positions to enlarge the other three data slots, preserving both readings. Thus the common cost is $O(MK)$. The earlier digits still give the concentration estimate of §4. Substituting $2^k\asymp T/\log b_0$ and $b_0\asymp\log T$ in the record count gives (1) by the same real-threshold transfer.
