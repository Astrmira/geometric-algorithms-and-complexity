# 2189　沿路反向换元，每个顶点只在少数误差区间处分开

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2183](2183_counting_increasing_walks_from_their_last_error.md) · [2164](2164_a_matching_count_across_disjoint_absolute_precision_intervals.md) · [有限核验](../experiments/handbook_20261223/inverting_walks_and_counting_matrix_layers.py)

<a id="main"></a>

<a id="s1"></a>

## 1　给反向边使用真正的逆映射

$N\ge2$ 个顶点，允许重边，不许自环。每层每点至多接 $b$ 条边。每个顶点有度量空间和状态 $z_p$。每条边给一个双射 $T_{pq}$，另一方向用逆映射。两者的 Lipschitz 常数均至多 $K\ge2$。设层 $i$ 给出正区间 $[l_i,u_i]$，
$$
   l_{i+1}\ge e^g u_i,\qquad g\ge\ln(16K),\qquad
         l_i\le d(T_{pq}z_p,z_q)\le u_i                             \tag{1}
$$
对两方向均成立。

令 $k=\lceil\ln(2N)\rceil$。在每个固定的起点 $p$，考虑从它出发、终点相同的两条长度各至多 $2k$ 的路，允许空路、回退和重复，层号次序不限。将各自的合成作用在 $z_p$，只对两个结果之间的正距离取自然对数。设对每个 $p$，这些数能用至多 $B$ 个长至多 $A$ 的区间覆盖。

**定理。** 有绝对常数使
$$
         |E|\ll b N\left((B+1)k+B\,\frac{A+k\ln K}{g}\right).       \tag{2}
$$
例如 $B$ 有界，$A=O(k\ln K)$ 时，边数为 $O(bN\ln(2N))$。直接将档数用于 [2183](2183_counting_increasing_walks_from_their_last_error.md) 还可能多付一次对数。

<a id="s2"></a>

## 2　按顶点切开区间

令 $R=(8K)^{4k}$，把每个顶点的覆盖区间向两端各扩展 $\ln R$。若一条边的对数层段 $[\ln l_i,\ln u_i]$ 与某端点的扩展区间相交，则删去该边。每个顶点为此至多付
$$
                         b B(1+(A+2\ln R)/g)
$$
条边。把此点按余下的至多 $B+1$ 个空档拆成副本，余边接到对应空档。各副本用相同真值和度量。

有一个直接推论。在同一个副本接到的层中取 $i\le j$。若第 1 节的某次距离至多 $R u_j$，则必小于 $l_i/R$。距离若为正，在这两数之间就会使整段 $[\ln l_i,\ln u_j]$ 碰到扩展覆盖。即使中间有许多未使用的层，结论也不变。

<a id="s3"></a>

## 3　两条路的末层必须一样

在拆点图上走层号严格递增的路，长度 $1\le a\le k$。两条路只要起点的原标号相同，终点的原标号相同，就不能有不同的末层。

反设第一条的末层较大。令第一条为 $p_0,\ldots,p_a$，各边层号 $i_1<\cdots<i_a$，第 $t$ 个转移为 $T_t$。至 $p_t$ 的前缀合成为 $F_t$，余下后缀为 $G_t$。第二条的合成为 $U$。定义
$$
      D_t(z)=d(G_t z,U F_t^{-1} z),\qquad
                    D_{t-1}(z)=D_t(T_t z).
$$
此处在拆点前的原图上接路，允许前缀倒走回原起点后再用另一份副本出发。两结果的路长均至多 $2k$，$D_t$ 的 Lipschitz 常数至多 $2K^{2k}$。记 $z_t=z_{p_t}$。

从共同起点的真值出发，任一前缀在它的末层 $i$ 过后误差至多 $2u_i$，且至少 $7l_i/8$，见 [2183 第二节](2183_counting_increasing_walks_from_their_last_error.md#s2)。于是
$$
                    D_0(z_0)\ge 3l_{i_a}/4 .                        \tag{3}
$$
另一方面 $D_a(F_a z_0)\le2u_{i_a}$，故
$D_a(z_a)\le (2+4K^{2k})u_{i_a}<R u_{i_a}$。由第 2 节，它小于 $l_{i_a}/R$。

若 $D_t(z_t)<l_{i_t}/R$，则
$$
           D_{t-1}(z_{t-1})\le l_{i_t}/R+2K^{2k}u_{i_t}<R u_{i_t}.
$$
在 $p_{t-1}$，层 $i_t$ 与 $i_{t-1}$ 落在同一个空档。故 $t>1$ 时右边的比较迫使左边小于 $l_{i_{t-1}}/R$。当 $t=1$ 时直接用 $i=j=i_1$，得 $D_0(z_0)<l_{i_1}/R$，与 (3) 矛盾。

<a id="s4"></a>

## 4　计数

固定原起点和一个终点副本。第 3 节使末层唯一，末边最多 $b$ 种。逐次向前，长度 $k$ 的路至多 $b^k$ 条。终点固定，起点的原标号至多 $N$ 种。由 [2183 第二节](2183_counting_increasing_walks_from_their_last_error.md#s2) 的同步删除，每轮每点标最早的 $\lfloor bN^{1/k}\rfloor+b$ 条边，$k$ 轮必删完。副本数至多 $N(B+1)$，加回第 2 节删去的边即得 (2)。
