# 2284　整数线性形式的倍增长度只付一次有理子空间的高度

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md) · [有限核验](../experiments/handbook_20261223/packed_inputs_rational_heights_and_torus_returns.py)

<a id="main"></a>

<a id="s1"></a>

## 1　行数和环境坐标数均可很大

设 $U\subset\mathbb R^n$ 为维数 $r\ge1$ 的有理子空间，定义
$$
                 H(U)=\ln\operatorname{covol}(U\cap\mathbb Z^n).
$$
余体积在 $U$ 上用欧氏度量计算，且令 $H(0)=0$。给任意 $z\in U$，取任意有限份整数行 $a_i$，$\|a_i\|_2\le e^L$，$L\ge0$。若
$$
               0<|a_1 z|,\qquad |a_{i+1}z|\ge2|a_i z|
                           \quad(1\le i<k),
$$
则
$$
                  k\ln 2\le H(U)+r(L+\ln(2k+1)).                  \tag{1}
$$
不需要先选定一组短坐标，也没有把高度再乘一次维数。$U=\mathbb R^r$ 时可直接与 [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#main) 的更细估计对照。

**证明。** 取 $U\cap\mathbb Z^n$ 的任意整数格基作列阵 $V$。在 $r$ 维的格坐标里，全部 $2^k$ 个子集和
$$
                        \sum_{i\in S} a_i V
$$
都是不同的整数点。否则用 $z=Vt$ 代入，在两份子集的对称差中，最大一项的绝对值严格大于前面所有项的绝对值之和。以下在这份格基的坐标里数整点。

将各个 $a_iV$ 作为行的集合补入全部 $n$ 个坐标行 $e_j^\top V$。从中选 $r$ 行组成矩阵 $D$，使 $|\det D|$ 最大。由 Cramer 法则，每个 $a_i V$ 在这份行基下的各个系数绝对值至多一。因此子集和在该基下的每个系数都属于 $[-k,k]$。这些系数行构成的格 $\mathbb Z^r D^{-1}$ 包含 $\mathbb Z^r$，且模 $\mathbb Z^r$ 只有 $|\det D|$ 个类。每个类在上述盒中至多 $(2k+1)^r$ 个点。另一方面
$$
                       |\det D|\le e^{rL}\exp H(U),
$$
这是把所选的 $r$ 个原整数行投影到 $U$ 上，先作 Hadamard 估计，再乘 $V$ 的外积长度。故
$$
                 2^k\le (2k+1)^r e^{rL+H(U)}.                    \tag{2}
$$
取对数即得 (1)。

<a id="s2"></a>

## 2　高度在几种输入写法下的代价

互不相交的坐标块取直和时，维数与 $H$ 都直接相加。若 $U$ 是整数矩阵的列张成，可取独立列，再用饱和只降低余体积，得到
$$
                 H(U)\le\sum_{\text{所取列 }b}\ln\|b\|_2 .
$$
也可对定义 $U$ 的独立整关系行这样计，因为 $H(U)=H(U^\perp)$。最后的等式取一组格基的本原整数外积，作 Hodge 对偶得到正交补的本原外积，二者范数相同。

例如各输入分别允许乘不同位长的任意整数，取每个输入的全部倍数中实际用到的那些，写为一列。若第 $i$ 个输入使用了至多 $T$ 个倍数，倍数模至多 $e^{L_i}$，这些数据合在一起只花
$$
                     H(U)\le \sum_i (L_i+\tfrac12\ln T)
$$
的预算。最大的 $L_i$ 不需要向所有输入收费。
