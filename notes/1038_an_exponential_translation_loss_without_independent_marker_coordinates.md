# 1038　一般加法表的逐层谱估计，允许借位和任意相关性

2026-12-23 UTC · [前缀条件](1036_a_prefix_packing_bound_for_the_four_exponent_construction.md#main) · [二进制算子](1037_binary_decrement_operators_limit_even_correlated_clock_words.md#main) · [English proof](#english)

<a id="main"></a>

## 1　只要求正向输出可以解码

在交换群 $G$ 中取各层的有限平移表 $x_{i,r}$，长度 $N_i$，写 $A=\prod N_i$，$s_j=\sum_{i\le j}x_{i,r_i}$。有一族 $M$ 条记录 $(z,r_1,\ldots,r_k)$。每一步的状态
$$
          v_i=z-s_i\in Z_i\quad(0\le i\le k),\qquad |Z_i|\le K
$$
可用不同的表。要求输出 $w=z+s_k$ 在全部记录上单射。不要求平移量各占一个数位，也不要求中间表是直积。可以取所有 $Z_i$ 相同。

**定理 1。** 对任意一组层 $I\subseteq[k]$ 和参数 $0<t_i\le1$，有
$$
 \boxed{\displaystyle
  \frac{M}{AK}\le
       \sum_{i\in I}t_i+
       \prod_{i\in I}\min\!\left\{1,\frac1{\sqrt2}
                                    +\frac1{\sqrt{t_i N_i}}\right\}.}       \tag{1}
$$
若有 $b$ 层各有 $N_i\ge b^3\,2^{b/2}$，则 $M/(AK)=O(2^{-b/2})$。确实只取这 $b$ 层，用 $t_i=2^{-b/2}/b$，积中的每项至多 $1/\sqrt2+1/b$。

<a id="norm"></a>

## 2　一次变换的正反两个方向

取长度 $n$ 的一张平移表 $x_1,\ldots,x_n$，在有穷支撑向量上作计算。给每个出发位置 $u$ 允许的步号集 $B(u)\subseteq[n]$。把 $f(u)/n$ 对每个允许步号送到 $u-x_j$，相加定义 $D_-f$。相反送到 $u+x_j$ 定义 $D_+f$。假定每个正向终点至多收到 $L$ 对 $(u,j)$，按步号计重。

**引理 2。** 有
$$
            \|D_-\|_{2\to2}\le\min(1,1/\sqrt 2+\sqrt{L/n}).          \tag{2}
$$

**证明。** 矩阵非负，只需考虑 $f\ge0$，$\|f\|_2=1$。设
$$
              d=\frac1n\sum_u f(u)^2 |B(u)| .
$$
负向每个目标点至多收到 $n$ 项，正向至多 $L$ 项。逐点 Cauchy–Schwarz 后相加得
$$
              \|D_- f\|\le\sqrt d,\qquad
              \|D_+ f\|\le\sqrt{Ld/n}.
$$
令 $T_\pm$ 为所有步均允许时的算子。两者互为伴随，平移交换，故 $T_-T_+=T_+T_-$，从而 $\|T_- f\|=\|T_+ f\|$。对未用步也作第一次估计，
$$
       \|D_- f\|\le\|T_- f\|=\|T_+ f\|
                 \le\sqrt{Ld/n}+\sqrt{1-d}.
$$
按 $d\le1/2$ 和 $d>1/2$ 分开即得 (2)。这里对非负向量只比较了一次大小，交换的是整张平移表，未对受限算子假设正规性。$\square$

<a id="reverse"></a>

## 3　从全局单射转回每层的正向到达数

固定 $i\in I$。第 $i$ 步按 $u=v_{i-1}$ 与所用步号 $j=r_i$ 分组。若组中至少有 $t_i A/N_i$ 条原记录，就允许这一步。未达标的组总共至多丢掉
$$
                        K N_i\, t_i A/N_i= t_i AK
$$
条记录。各层都在原始族中作统计，无需条件独立性。

固定**相反的到达位置** $y=u+x_{i,j}$。所有到这里的原记录的完整输出满足
$$
                      w=y+2s_{i-1}+(s_k-s_i).                      \tag{3}
$$
右侧除了 $y$，只用本步以外的步号，故原记录总数最多为 $A/N_i$。每个允许的 $(u,j)$ 已占其中至少 $t_i A/N_i$ 条，不同组按记录不交。于是此处的允许组数至多 $1/t_i$，正好可以用于 (2)。这个论证没有把完整记录的单射错当成单步单射。

留下同时达标的记录。对 $I$ 中的层用 (2)，其余层用全部平移算子。任意中间位置限制均可用指示函数的乘法算子表示。每条剩余记录从 $\mathbf1_{Z_0}$ 出发，按负向走到 $Z_k$，在归一化矩阵乘积的双线性式中贡献 $1/A$。允许步重新组合形成的新路只会增加该式。由两端指示函数二范数的乘积至多 $K$，再加回未达标记录，得 (1)。$\square$

<a id="scale"></a>

## 4　对变长时刻段的含义

按 931 的 $k,N_i$，保留每层辅助数字为零的前缀记录。固定三个私有数字后，沿用 1036 §3 的读法，输出只须 $F$ 可解码。若可用的 $z$ 位置始终来自一张总容量 $K$ 的表，则
$$
             \frac{M}{A K}
             =O\big(2^{-k/2}\sqrt{1+k}\big).                       \tag{4}
$$
这里 $K$ 是整表容量，不是 931 中单独去掉最低位后的 $\prod K_i$。

确实，非末层有 $\log_2 N_i\ge 2^{i-1}(\log_2 b_0-C)$，由 931 的递推，对数取整损失和 $2\log_2(i+1)$ 在展开后二进可和。略去前 $\lceil\log_2(1+k)\rceil+C'$ 层和末层，余下每层均有 $N_i\ge k^3 2^{k/2}$，故可用第一节结论。若改变低位拼接，只要保留这些实际前缀、总表容量和可解码性，(4) 仍然成立。

与二进制的 $O(2^{-k})$ 相比仍有差距。定理未排除使用完全不同的时间表或不同的几何编码。

<a id="english"></a>

## English proof

At stage $i$ group records by their incoming state $u=z-s_{i-1}$ and their chosen index $j$. Retain groups of size at least $t_i A/N_i$, losing at most $t_i AK$ records. For any fixed reverse destination $y=u+x_{i,j}$, the final output equals $y+2s_{i-1}+s_k-s_i$. It has at most $A/N_i$ possible values. Injectivity bounds the total number of records there by this number. Thus at most $1/t_i$ retained groups have the same reverse destination.

For an allowed family of steps let $D_-$ send each nonnegative unit vector entry divided by the table length $n$ to each allowed negative translate. Let $D_+$ use positive translates. If $d$ is the average allowed fraction weighted by squared entries, then $\|D_- f\|\le\sqrt d$ and $\|D_+f\|\le\sqrt{Ld/n}$ by the respective incoming multiplicities $n,L$. The two full translation averages are commuting adjoints. Their norms on the same vector agree. Positivity and the bound for the unused part now give $\|D_-f\|\le\sqrt{Ld/n}+\sqrt{1-d}$. This proves (2).

The composition of the restricted negative operators counts every retained path with weight $1/A$ and may also count additional paths. Its pairing between the endpoint indicators is bounded by $K$ times the product of the norms. This proves (1), without independence across stages or coordinate separation. In the recurrence of Note 931, all but $\log_2(1+k)+O(1)$ stages have at least $k^3 2^{k/2}$ indices. The stated choice of thresholds yields (4).
