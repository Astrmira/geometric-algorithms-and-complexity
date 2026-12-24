# 1235　单位置时钟不需要随参数增长的短表

2026-12-24 UTC · 手册第 2 问 · [每线选择自由位](1234_selecting_the_first_free_digits_and_separating_their_suffixes_with_one_integer_coordinate.md#main) · [统一删重](1216_compressing_all_marked_layers_with_one_collision_deletion.md#main) · [末层三路平移](1207_one_third_markers_and_even_shifts_on_the_three_private_axes.md#shifts) · [English proof](#english)

<a id="main"></a>

## 1　所需的表

以下对数以二为底。取充分大的实数 $X$，令 $T=\log X$，$\eta=\log 3-2/3$。位置按四进制幂编号。称一份记录为五个整数 $a,b,c,z,t$ 和一组候选时刻位置 $1\le U_1<\dots<U_m\le B$。

**定理。** 存在 $S$ 份记录、一套共用的 $W$ 个普通位置 $\mathcal W$、一个界 $B$ 和指定前缀，使
$$
 B\asymp S,\qquad \log S+\log W=o(X),\qquad
        \boxed{\displaystyle\frac{S}{W^4}\asymp\frac1{X^2 T^\eta}}.       \tag{1}
$$

* $a,b,c,z,t$ 与全部普通位置的绝对值为 $O(B)$。$a-t\le0$，$F=b+c+z-a$ 与 $I=F-a+t$ 各自在全部记录上单射。
* 令 $w=\lceil S^{1/16}\rceil$。对同一记录的每个 $U_i$，下列每个 $e$ 均有 $e-U_i\in\mathcal W$：
$$
       e\in\{a,b,c,z,t,2a-t,2b-t,2c-t\}
                  \cup\{t-d:0\le d\le32w,\ d\in\mathbb Z\}.         \tag{2}
$$
* $m=O(X)$，满足 1234 式 (2)，可取 $J=100$，$X\le p\le12X$ 为任意整数。令 $\mu(u)$ 为满足该篇指定前缀下界的所有 $p$ 位选法、所有记录、所有中心下，半径 $2^{-u}$ 的闭区间所占的最大比例。对每个固定 $C>0$，
$$
                    \sum_{0\le u\le CB,\ u\in\mathbb Z}\mu(u)=O_C(1).
                                                                    \tag{3}
$$

这里不再要求与标号无关的一张 $2^p$ 元时刻表覆盖正比例。覆盖由 1234 给出。下文验证每个位置、每一段跨度及整张表的大小。

<a id="parameters"></a>

## 2　把首段固定为绝对常数

为使概率与尺度的裕量可逐项核对，取 $d_0=2^{512}$，$C_0=2^{128}$，$M=4d_0$。令 $A_0=1$，$Y=\lceil\sqrt X\,T^3\rceil$。依次选
$$
 N_i=\max\left(256,\ \min\left(
     \left\lfloor\frac{d_0 A_{i-1}}{C_0(i+1)^2}\right\rfloor,
     \left\lceil\frac Y{A_{i-1}}\right\rceil\right)\right),
 \qquad A_i=A_{i-1}N_i .
$$
首次达到 $A_i\ge Y$ 时记 $i=k-1$。另置
$$
       L=\lfloor2^{k/3}\rfloor,\qquad
       N_k=\left\lceil\frac{C_0 X}{d_0 A_{k-1} L}\right\rceil,
                  \qquad A=A_{k-1}N_k .
$$
于是
$$
\begin{gathered}
  Y\le A_{k-1}<256Y,\quad 2^k\asymp T,\quad N_k/L^2\longrightarrow\infty,
             \qquad C_0 X\le d_0 A L\le2C_0 X,\\
 256\le N_i\le\frac{d_0 A_{i-1}}{C_0(i+1)^2},\qquad
 \sum_{i=1}^k\frac1{N_i}=O(1),\qquad \sum_{i=1}^k N_i=o(X).          \tag{4}
\end{gathered}
$$
确实，在截短前，$\log A_i$ 在
$2\log A_{i-1}+383-2\log(i+1)$ 与 $2\log A_{i-1}+384$ 之间。除以 $2^i$ 求和，利用 $\sum_{i\ge1}2^{-i}\log(i+1)\le2$ 得 $\log A_i\asymp 2^i$。在首次达到 $Y$ 的那一步仍有上侧递推，且截短给出所称超出量。故 $2^k\asymp\log Y\asymp T$。末层取整前的值至少是常数乘 $\sqrt X/T^{10/3}$，且它与 $A_{k-1}$ 的比为 $O(T^{-6})$。这给出末层各界。除至多一次截短外，倒数和由几何级数控制。最后 $\sum_i N_i\le 2A=O(X/L)=o(X)$。

<a id="code"></a>

## 3　固定重量和三个独立整数

令
$$
 w_i=\lfloor(N_i-2)/3\rfloor,\quad Z_i=\binom{N_i}{w_i+1},\quad
 K_i=N_i^2 Z_i,\quad K=\prod_i K_i,\qquad
 P_j=\prod_{i\le j}(w_i+1)K_i .
$$
对 $N_i$ 个位置的全部重量 $w_i+1$ 词应用 1216 定理，使用该篇的 $x_i,z_i,p_i,q_i$。具体地 $q_i=256\min(i,k+1-i)^2 P_i$，$p_i=q_i/N_i^2$，$x_i$ 是一枚被标记位置的权，$z_i$ 是整词的权和模 $p_i$ 的剩余加 $p_i\zeta_i$，$0\le\zeta_i<N_i^2$。保留 $\asymp P_k$ 条使 $\sum_i(x_i+z_i)$ 模 $16q_k$ 单射的记录。注意 $q_k=256P_k$。令
$$
 V=16q_k,\qquad D=\text{不超过 } K/A\text{ 的最大奇数},\qquad
                     B=4MV D^3 .
$$
因 $K\ge A^2$，有 $D\asymp K/A$ 及 $D\ge A/2$。给每条保留记录独立加上 $0\le\alpha,\beta,\gamma<D$，置
$$
 t=M\sum_i x_i,\qquad z=M\sum_i z_i,\qquad
 a=t-MV\alpha,\quad b=t+MVD\beta,\quad c=t+MVD^2\gamma .
$$
将两码各除以 $M$，模 $V$ 先恢复原记录并扣除其整数贡献。接下来的三个数位依次恢复 $\alpha,\beta,\gamma$。在 $I$ 中第一步读 $2\alpha\bmod D$，用 $D$ 奇数性，然后减掉真实的 $2\alpha$ 再读下一位。故两码各自单射。$a-t\le0$。由 (4) 有
$$
 \begin{aligned}
         P_k&\asymp KA/3^k,\\
         S&\asymp P_k D^3\asymp\frac{K^4}{3^k A^2}\asymp B,\qquad
         \log B=O(1+\textstyle\sum_i N_i)=o(X).
 \end{aligned}                                                       \tag{5}
$$
这里 $\prod_i(3(w_i+1)/N_i)$ 两侧有绝对常数界，因为每因子为 $1+O(1/N_i)$。

<a id="times"></a>

## 4　候选位置

先用 $U=1,\ldots,d_0$。第 $j$ 组在 $\prod_{i\le j}\{0,\ldots,N_i-1\}$ 中预先选任意
$$
 H_j=\begin{cases}
     \lceil A_j/(j+1)^2\rceil&j<k,\\
     \lceil A/L^2\rceil&j=k
 \end{cases}
$$
个不同的向量 $(u_i)$，各记录共用。非末组只用 $h_1=h_2=h_3=0$，末组取所有 $0\le h_1,h_2,h_3<L$。每个选择放入 $d_0$ 个位置
$$
 U=M\left(\sum_{i\le j}(x_i+p_i u_i)
                     +2V(h_1+D h_2+D^2 h_3)\right)+r,\qquad
                         1\le r\le d_0 .                            \tag{6}
$$
1216 的前缀分离、$M>d_0$、$L<D$ 和 $V=16q_k$ 保证每张表的各位置互异且按组分开。非末组上界为 $3M q_j$，末组上界为 $B$。各组长度为 $d_j=d_0 H_j$（$j<k$）及 $d_k=d_0 H_k L^3$。所以
$$
          C_0 X\le m=\sum_{i=0}^k d_i=O(X).
$$
指定第 $j$ 组以前的前缀长度 $m_j=\sum_{i<j} d_i$（$1\le j\le k$），再指定全长 $m$。$N_i\ge256$ 给 $m_j\ge d_0 2^{j-1}$。于是 1234 式 (2) 的前缀要求对 $\pi=2^{-100}$ 成立。

## 5　真实占用位置

按 (2) 逐一扣除 (6) 或初段的 $U$。各位置的绝对值为 $O(B)$。

* 对 $a,b,c,2a-t,2b-t,2c-t$，初段每槽至多 $d_0 D A$ 种。第 $j<k$ 组已去掉标记前缀，故每槽至多 $d_0 D(A/A_j)H_j$ 种。按 $\sum_{j<k}H_j/A_j=O(1)$ 合计 $O(K)$。末组对每个固定 $(u_i)$，与本槽相应的私人位和同轴偶数平移合计至多 $D+2L$ 种，系数为二时用相同奇偶性。另两轴各付 $L$，故至多 $d_0 H_k (D+2L)L^2=O(K)$ 种。
* 对 $z$，第 $i$ 位一旦被平移，1216 给出至多
$$
           \binom{N_i}{w_i}(N_i^2+N_i)
                    \le K_i(1+1/N_i)/2
$$
种结果，已经包含所有 $u_i$ 及借位。初段及各非末组合计至多 $O(d_0K)\sum_{j\ge0}2^{-j}$。末组再乘 $L^3$，仍由 $2^{-k}L^3\le1$ 控制。
* $t$ 的初段和非末组用前六槽的估计去掉因子 $D$。末组直接用 $d_0 H_k L^3$。连同所有 $t-d$，至多 $O(d_0 A L(1+S^{1/16}))=O(K)$。最后用 $S=O(K^4)$，$K\ge A^2$，$L=O(T^{1/3})$ 及 $A\asymp X/L$。

普通位置取并，可以在 $[-B,B]$ 内补到 $W\asymp K$ 个，因为 $B/K\to\infty$。由 (4)、(5)，
$$
             \frac S{K^4}\asymp\frac{L^2}{3^k X^2}
                       \asymp\frac1{X^2 T^\eta}.
$$

<a id="windows"></a>

## 6　短区间的总和

令 $E_0=d_0$，$E_j=3M q_j$（$j<k$ 且 $j\ge1$），$E_k=B$。所有第 $j$ 组以前的位置都不超过 $E_{j-1}$。由 $q_j$ 的公式与 $D\le K$，
$$
     \log(2 E_j)\le 2^{10}+8\sum_{i\le j}N_i
         \le 2^{10}+8m_j/C_0
         \le\pi m_j/4 .                                             \tag{7}
$$
第二步对 $i$ 应用 (4) 的上界，并用 $d_{i-1}\ge d_0 A_{i-1}/i^2$。首项为常数，$m_j\ge d_0$。最后一组的 $D^3$ 已计入系数八。

在 $2E_{j-1}\le u<2E_j$ 上，由 1234 式 (4) 可用 $3\cdot 2^{-\min(p,\pi m_j/2)}$。若尚未截到 $p$，这段的和由 (7) 至多 $3\cdot 2^{-\pi m_j/4}$，可求和。截到 $p$ 后直至 $CB$ 总共只要 $O_C(B2^{-p})=o(1)$。$u<2E_0$ 只含绝对常数项。此即 (3)。$\square$

<a id="english"></a>

## English proof

Write $T=\log_2 X$, $\eta=\log_2 3-2/3$. We construct $S$ records of five integer exponents and candidate positions $U_i$, with $B\asymp S$, satisfying (1)–(3). The signs and the two injective codes are as in Section 1. The constant initial block is possible because we only need one position per translated digit.

Use the recurrence of Section 2, with $d_0=2^{512}$ and $C_0=2^{128}$. Until truncation the logarithm of $A_i$ doubles up to an additive term between $383-2\log_2(i+1)$ and $384$. Summing after division by $2^i$ proves $\log_2 A_i\asymp 2^i$ up to the last untruncated step. The next product is between $Y$ and $256Y$. The terminal factor before rounding exceeds a constant times $\sqrt X/T^{10/3}$ and is $O(A_{k-1}/T^6)$. These observations imply (4).

Apply [the simultaneous collision deletion](1216_compressing_all_marked_layers_with_one_collision_deletion.md#main) with all subsets of weight $w_i+1$ at level $i$. Keep the records with distinct outputs modulo $V$, and attach three independent private digits in base $D$ as in Section 3. Both $F/M$ and $I/M$ recover the original record modulo $V$. Subtraction then recovers the private digits since $D$ is odd. The bounded reciprocal sum in (4) makes $\prod_i 3(w_i+1)/N_i$ bounded above and below, giving (5).

Use the initial positions and (6). The original prefix sums for level $j$ lie between $p_j/2$ and $2q_j$, separated across levels. Choices in one level are distinct by the last differing digit. The final private translations are distinct multiples of $2V$ and the lowest digit has range smaller than $M$. Thus the position lists have the asserted lengths and bounds. Prefix lengths before successive groups are at least $d_0 2^{j-1}$. The full length is between $C_0 X$ and a constant times $X$, so the prefix conditions of Note 1234 hold.

For each of the six ordinary exponents involving a private digit, the initial and nonterminal groups together cost at most $d_0 D A(1+\sum_{j<k} H_j/A_j)=O(K)$ positions after translation. The last group costs at most $d_0 H_k(D+2L)L^2=O(K)$ because the translation in its own digit is even. For $z$ the number of possible values after subtracting a marked position and any auxiliary shift at level $i$ is bounded by $K_i(1+1/N_i)/2$, including a possible borrow. The geometric sum and $2^{-k}L^3\le1$ give $O(K)$. The uncorrected $t$ costs $O(d_0 A L)$ positions. Multiplication by $1+32\lceil S^{1/16}\rceil$ still leaves $O(K)$ by $K\ge A^2$ and (4)–(5). Padding gives $W\asymp K$ and hence (1).

For the interval estimate, use the endpoints $E_j$ in Section 6. The factor $D^3$ in the last endpoint is included in (7). On the precision interval from $2E_{j-1}$ up to $2E_j$, the preceding chosen digits give the bound (4) of Note 1234. Before saturation the total over that interval is at most $3\cdot 2^{-\pi m_j/4}$. After saturation the whole remaining sum is $O_C(B2^{-p})$. The first $2d_0$ terms cost an absolute constant, proving (3).
