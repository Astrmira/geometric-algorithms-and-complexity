# 2363　后加一行读数突然变大时，正奇异值乘积要付多少

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2362](2362_simultaneous_approximation_of_products_on_the_point_side.md) · [有限核验](../experiments/handbook_20261223/critical_rectangles_weights_and_vertical_prefixes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　先只保留几乎为零的方向

给实矩阵 $A$，右奇异值小于等于 $\epsilon>0$ 的子空间 $F$ 维数为 $r$，包含右核。后续有同样列数的实矩阵 $B_1,\ldots,B_L$。记
$$
            A_j=\begin{pmatrix}A\\ B_1\\\vdots\\ B_j\end{pmatrix},
                  \qquad A_0=A,\qquad \|A_L\|\le M,\quad M\ge1 .
$$
假设有列 $Y$ 和 $g>\ln 4$，使每一步
$$
             \|B_jY\|\ \ge\ e^g(1+M/\epsilon)\,\|A_{j-1}Y\|,
                                  \qquad \|B_jY\|>0 .              \tag{1}
$$
均用欧氏范数。不限制 $Y$ 的大小。把 $A_j$ 限制在 $F$ 上记作 $C_j$，令 $v$ 为 $Y$ 在 $F$ 的正交投影。由于 $\|Y-v\|\le\|A Y\|/\epsilon$，
$$
                 \|C_jv\|\ge (e^g-1)\|C_{j-1}v\|,\qquad
                 \|C_jv\|>0\quad(j\ge1).                          \tag{2}
$$
确实 $\|B_jv\|\ge\|B_jY\|-(M/\epsilon)\|A Y\|$，而 $\|C_{j-1}v\|\le(1+M/\epsilon)\|A_{j-1}Y\|$。若 $\|AY\|=0$ 则 $v=Y$。

<a id="s2"></a>

## 2　秩不变期间的乘积

令 $w_j$ 为 $C_j$ 全部正奇异值之积，空积为一。只要 $\operatorname{rank} C_j=\operatorname{rank} C_{j-1}$，就有
$$
                           w_j\ge(e^g-1)w_{j-1}.                   \tag{3}
$$
两者有共同右核，限制到它在 $F$ 中的正交补上，两个 Gram 矩阵 $H_0,H_1$ 正定且 $H_1\ge H_0$。于是 $H_0^{-1/2}H_1H_0^{-1/2}$ 的全部本征值至少一，最大值由 (2) 至少为 $(e^g-1)^2$。取行列式即得 (3)。秩相同且为零与 (2) 的严格正值不相容。

因此，给定正整数 $s$，除至多 $(r+1)s$ 个下标 $0\le j\le L$ 以外，$A_j$ 都有一个严格正的奇异值，且
$$
             \boxed{\quad \sigma_{\min}^+(A_j)
                             \le M(e^g-1)^{-s/r} .\quad}           \tag{4}
$$
假设 $L\ge1$，则 $r\ge1$。把下标按 $C_j$ 秩不变分成最多 $r+1$ 个区间，每区间去掉最后 $s$ 个下标。对余下各 $j$，$w_{j+s}\le M^{\operatorname{rank}C_j}$，故 $C_j$ 的最小正奇异值满足所需上界。由
$$
                   \ker A_j\ \subset\ \ker A\ \subset F
$$
可知 $C_j$ 的核就是 $A_j$ 的全部核，因而限制空间中找到的正奇异值上界也适用于 $A_j$。被去掉的下标包含全部可能的零秩段。

第 1 节中的投影是固定的。若直接在全矩阵上算乘积，(4) 的分母会换成很大的原列数。

<a id="s3"></a>

## 3　只要求以前各批几乎为零的任意检验向量

还可只在给定前缀之前统一选一次子空间。具体地，设有 $p$ 个不同批次 $i$，每批有自己的单位列 $v_i\in F$，满足
$$
                  \|B_i v_i\|\ge b,\qquad
                  \|B_j v_i\|\le c\quad(j<i).
$$
取 $0<c\le b\le M$。若
$$
                        (r+1)!\,c M^r<b^{r+1},                    \tag{5}
$$
则 $p\le r$。若有 $r+1$ 批，按顺序各在 $B_i$ 的输出上取一个单位泛函，在 $v_i$ 上读到至少 $b$。用这些行与这些列配对，所得方阵对角项的乘积至少 $b^{r+1}$，每个其他置换乘积都有一个严格上三角项。因此行列式非零，与 $F$ 的维数矛盾。

这条变式需要明显的相对分离，(4) 则允许原列本身极大，也不要求每批出现不同的原列。
