# 1348　逐位切换在许多倍增横坐标上同时制造大线束

2026-12-24 UTC · 手册第 2 问 · [逐线排除表](1097_logarithmically_many_exceptional_ratio_bins_for_a_table_of_affine_functions.md#main) · [高维弱网上界中的区间步骤](1265_full_proof_of_a_dimension_minus_one_upper_exponent_for_weak_epsilon_nets.md#english) · [English proof](#english)

<a id="main"></a>

## 1　逐线给出横坐标例外以后，最坏还剩多少条线

有 $M$ 条带标号的仿射函数 $g_i(x)=a_ix+b_i$。对每条线单独指定一张至多 $L$ 个整数的表 $X_i$。以后允许选任意 $x>0,y$，只用 $\lfloor\log_2 x\rfloor\notin X_i$ 的线。每条线还可有两张任意有限表，排除正余高 $h_i=y-g_i(x)$ 及其比值 $d_i=h_i/x$ 所在的二进档。

**定理 1。** 对任意正整数 $h,L$，令
$$
               K=4L,\qquad U=4hK,\qquad M_0=(2U)^h .
$$
只要 $M\ge M_0$，就存在 $M$ 条互异整系数直线，使无论如何选表，都有某个 $x=2^k$（$1\le k\le K$）及 $y_0$，至少 $2^{h-1}$ 条斜率互异的线在此共点且没有排除 $k$。可以保持 $x$ 而把 $y_0$ 换为 $y>y_0$，使这些线全部避开另外两张表且
$$
               |a_i-a_j|>128\max(d_i,d_j)\qquad(i\ne j).           \tag{1}
$$
从而区间 $[a_i,(y-b_i)/x]$ 两两不交。常数 128 可换成任意预定正数。即便把每线的横坐标预算改成前 $M_0$ 条线的总预算 $M_0L$，同一构造仍然成立。

<a id="switch"></a>

## 2　每个位可以把贡献放在斜率或截距里

取整数 $B>2^{U+K+1}$。前 $M_0$ 条线由 $h$ 位字给出，每位从 $2U$ 个符号中选一个。第 $j$ 位对 $g(x)$ 的贡献为
$$
  A_v:\ B^j2^v x,\qquad C_w:\ B^j2^w,\qquad
                  0\le v,w<U,\quad 0\le j<h .
$$
函数值为各位贡献之和。斜率与截距的进位制表示唯一，故没有重线。若需补足条数，任意补不同整系数直线。

对固定 $1\le k\le K$，在 $x=2^k$ 处，$A_v$ 与 $C_{v+k}$ 给出的贡献恰相等。只看每一位均可这样配对的字。这些字在固定向量 $(v_0,\ldots,v_{h-1})\in\{0,\ldots,U-k-1\}^h$ 时组成一个大小 $2^h$ 的组，组内全体共点，斜率按切换位子集互异。每个可配对的字只在一个组内。组的总覆盖比例为
$$
              (1-k/U)^h\ge1-hk/U\ge3/4 .                          \tag{2}
$$
所有 $k$ 合计至少 $3KM_0/4$ 次出现，排除表最多去掉 $LM_0=KM_0/4$ 次。组数至多 $KM_0/2^h$，故余下至少一组有 $2^{h-1}$ 条线。最后把 $y$ 提高一个足够小的正数，此组余高及比值各自一致，二进档可同时低于全部有限表，且保持 (1)。$\square$

<a id="asymptotic"></a>

## 3　自然对数下的系数

设 $M\to\infty$ 且
$$
                 \log\log M=o(\log L),\qquad \log L=o(\log M).
$$
令 $h$ 为满足 $(32hL)^h\le M$ 的最大整数。由 $\log h=O(\log\log M)$ 及相邻两项的比较，
$$
                      h\sim\frac{\log M}{\log L}.
$$
故即使只要求同一点处的线束数上界 $P$，也必须有
$$
                      \log P\ \ge\
                (\log 2-o(1))\,\frac{\log M}{\log L}.               \tag{3}
$$
特别地，若 $L,P$ 均至多 $F$，由 $h$ 的取法或单调性得
$$
                    \log F\ge(\sqrt{\log 2}-o(1))\sqrt{\log M}.
$$

该下界适用于 1097 第 1 项的分离族、该篇第 2 项的区间刺穿数及 1265 第 2 节所用的相应局部问题。它尚不给出一般弱网下界。共点的许多线可以被一个自由刺点同时命中，而凸包子集测试需要另一份论证。

<a id="english"></a>

## English proof

For $M$ labeled lines $g_i(x)=a_i x+b_i$ give each line at most $L$ excluded integer bins for $\lfloor\log_2 x\rfloor$. Also allow arbitrary finite exclusion lists for the positive heights $h_i=y-g_i(x)$ and $d_i=h_i/x$ in their respective dyadic bins. For any positive integer $h$ with $(32hL)^h\le M$, some system of distinct integer lines forces a pencil of at least $2^{h-1}$ distinct slopes at one common nonexcluded abscissa. A small upward motion makes all heights positive, avoids all additional lists and gives $|a_i-a_j|>128\max(d_i,d_j)$.

Let $K=4L,\ U=4hK$ and take an integer $B>2^{U+K+1}$. Use all $M_0=(2U)^h$ words of length $h$ with symbols $A_v,C_w$, $0\le v,w<U$. Digit $j$ contributes $B^j2^v x$ or $B^j2^w$, respectively, to the function. These lines are distinct by uniqueness in base $B$. Pad with distinct lines if necessary. At $x=2^k$, $1\le k\le K$, independently switch $A_v$ with $C_{v+k}$ for $0\le v<U-k$. Fixing the smaller index in each digit gives a pencil of $2^h$ lines with distinct slopes. These disjoint groups cover a fraction $(1-k/U)^h\ge3/4$ of the original words. Over all $k$ at least $3KM_0/4$ occurrences are available, and at most $LM_0$ are excluded. One group retains at least $2^{h-1}$ lines. Raising the ordinate by an arbitrarily small common amount gives the positive-height claim.

For $\log\log M=o(\log L)$ and $\log L=o(\log M)$ the largest admissible $h$ is asymptotic to $\log M/\log L$. This proves (3), and hence the lower bound with leading constant $\sqrt{\log 2}$ when the list and packing budgets are the same. This is a lower bound on the local exclusion problem only. $\square$
