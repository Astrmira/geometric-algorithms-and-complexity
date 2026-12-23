# 1037　共用比特也不能把二进制标记的逐层一半损失摊薄

2026-12-23 UTC · [前缀装填](1036_a_prefix_packing_bound_for_the_four_exponent_construction.md#main) · [零一词构造](931_variable_digit_widths_and_a_dense_low_coordinate.md#main) · [English proof](#english)

<a id="main"></a>

## 1　总表可以稀疏，坐标组也可以相交

考虑一张有限表 $Z\subseteq\{0,1\}^d$，允许另有一个完全不变的附加坐标。每层先指定 $N_i$ 个互异比特及各自允许的翻转方向，可从一翻到零，也可从零翻到一。不同层可用同一比特并更换方向。选一条长度为 $k$ 的路，每步在该层翻一个允许的比特，起终点都在 $Z$。中段无须在 $Z$，但每步均为合法二进制变化。按起点和逐层选择计重。

**定理 1。** 路数 $M$ 满足
$$
     \boxed{\displaystyle
      M\le |Z|\prod_{i=1}^k\sqrt{\left\lfloor
                                      (N_i+1)^2/4\right\rfloor}.}  \tag{1}
$$
若 $\sum_i1/N_i=O(1)$，则 $M=O(2^{-k}|Z|\prod_i N_i)$。不要求任何输出单射。也允许每个固定附加坐标分别选各层比特和翻转方向。

**证明。** 在全立方的计数测度上，对第 $i$ 步写邻接矩阵 $D_i$，行是出发点。按组外的比特和附加坐标分块，给允许上翻的位取补，得到 $N=N_i$ 位的向下邻接。恰有 $j$ 个一的行只通往 $j-1$ 层，行和为 $j$，列和为 $N-j+1$。由 Cauchy–Schwarz，该矩形块的二范数至多
$\sqrt{j(N-j+1)}$，常向量取等。不同 $j$ 的输入和输出支撑分别正交，故全矩阵的二范数恰为
$$
         \max_{1\le j\le N}\sqrt{j(N-j+1)}
              =\sqrt{\lfloor (N+1)^2/4\rfloor}.
$$
路数为 $\langle{\bf1}_Z,D_1\cdots D_k{\bf1}_Z\rangle$。取范数积即证，不需要这些矩阵可交换。若还要求中间点也在某些表中，插入相应的对角投影即可。最后用 $\prod_i(1+1/N_i)\le\exp(\sum_i 1/N_i)$。$\square$

不同起终表时 (1) 的 $|Z|$ 换成几何平均。对没有附加约束的相异位组、全立方和全部向下翻转，路数恰为 $|Z|\prod_i(N_i/2)$，逐组的正向三进制输出仍单射。因此 (1) 在所述渐近条件下达到常数倍。

<a id="multiple"></a>

## 2　一层同时标记几个位置

在该层的 $N$ 位里一次向下翻转恰好 $s$ 位，所有 $\binom Ns$ 种选法都可用。相同证明给出精确算子范数
$$
      \max_{j\ge s}
          \sqrt{\binom js\binom{N-j+s}s}
      =\sqrt{\binom{\lfloor(N+s)/2\rfloor}s
                   \binom{\lceil(N+s)/2\rceil}s}.                  \tag{2}
$$
右端来自相邻比。与全部选择数相比，$s$ 固定且 $N$ 趋于无穷时为 $2^{-s}(1+O_s(1/N))$。若只用其中一部分选择，(2) 仍是上界，不能自动把 $\binom Ns$ 换成所用个数作分母。

<a id="scope"></a>

## 3　对应到时刻表时无需逐位容量假设

在 931 中只检查各层取 $u_i=0$ 的前缀，把 $z$ 的各枚零一词合成一个立方，把其他不动的 $z$ 数字作为附加坐标。固定三个私有量。每次减去该层的三进制标记，恰好把一个一变成零。保留任意稀疏相关词表时，(1) 直接按**实际总表大小**收费，并不按各层投影大小的乘积收费。于是即便各层改为复用比特，若每一前缀仍如此翻转，单靠压缩位置表不能把 $2^{-k}$ 换成渐近更大的比例。

这里每个变化位都必须可恢复该步选择。允许多个不计价的私有码字对应同一次变化会增加路径重数。跨数位借位或一次同时改变由当前状态决定的一串比特不再是定理 1 的算子。对非二进制的加法表仍可用 1036 式 (2)。

<a id="english"></a>

## English proof

Use counting measure on the whole Boolean cube. A layer allows one directed flip in a prescribed set of $N$ distinct coordinates, with arbitrary sign per coordinate. By taking complements the matrix is a direct sum of ordinary downward matrices. From level $j$ to level $j-1$ the block is biregular of degrees $j$ and $N-j+1$. Its operator norm is the square root of the product, by Cauchy–Schwarz and the constant vectors. Different level blocks have orthogonal domains and ranges. Multiplying these norms between the two indicators gives (1). Intermediate restrictions are contractions. Overlapping coordinate groups and arbitrary sparse endpoint tables are allowed.

For $s$ simultaneous flips the same argument uses the two binomial degrees in (2). Consecutive ratios locate the maximum. In Note 931 use just the zero auxiliary offset at every prefix. After fixing private digits and keeping the unchanged part of the high counter as an auxiliary coordinate, every prefix step is one such flip. The loss is forced relative to the size of the joint table even before requiring an injective output code.
