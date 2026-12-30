# 2190　达到系数位长的间隔下，定维可逆仿射和射影配对都有一次对数紧阶

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1885](1885_common_approximate_eigenvectors_over_number_fields_and_the_cost_of_multiplication.md) · [2164](2164_a_matching_count_across_disjoint_absolute_precision_intervals.md) · [2165](2165_support_locality_and_repeated_charges_for_fixed_ratios.md) · [2189](2189_splitting_vertices_at_exceptional_scales_for_invertible_maps.md) · [有限核验](../experiments/handbook_20261223/inverting_walks_and_counting_matrix_layers.py)

<a id="main"></a>

<a id="s1"></a>

## 1　换元矩阵可以逐对改变

有 $N\ge2$ 个位置，$[l_i,u_i]$ 为正区间，$l_{i+1}\ge e^g u_i$，$g\ge1$。每层放一个匹配，给每条边任选方向 $p\to q$。全体矩阵在带一个固定复嵌入的数域 $K_0$ 上，$d=[K_0:\mathbb Q]$。记 $h_+$ 为 [1885 第一节](1885_common_approximate_eigenvectors_over_number_fields_and_the_cost_of_multiplication.md) 中的绝对对数高度，把全部矩阵元和一放在一起计算。取 $H\ge1$。

* 仿射情形，每个位置放任意 $z_p\in\mathbb C^r$。每条有向边给可逆仿射变换 $T$，其增广矩阵 $M$ 满足 $h_+(M)\le H$。要求 $\|Tz_p-z_q\|\in[l_i,u_i]$。
* 射影情形，每个位置放任意 $z_p\in\mathbb P^{r-1}(\mathbb C)$。每条有向边给由可逆矩阵 $M$ 表示的射影变换 $T$，$h_+(M)\le H$。要求 $Tz_p$ 与 $z_q$ 的射影正弦距离在 $[l_i,u_i]$。距离是两个单位代表外积的范数，也是两条复直线的正交投影之差的算子范数。

**定理。** $r$ 固定，匹配边数之和满足
$$
           \boxed{\quad \sum_i |E_i|\ll_r
                        N\ln(2N)(1+dH/g).\quad}                    \tag{1}
$$
不要求 $z_p$ 是代数点。用仿射一维时，还可直接把读数改为
$$
               |a_e z_p+b_e z_q+c_e|,\qquad
              a_e b_e\ne0,\quad h_+(a_e,b_e,c_e)\le H .
$$
即使两个端点的读数各自还有平移也可以。对 [2164](2164_a_matching_count_across_disjoint_absolute_precision_intervals.md) 的单标量、非零短整数倍读数，这给出不带低次附加项的界。

<a id="s2"></a>

## 2　很长的间隔只须按秩计

固定任意 $Y\in\mathbb C^n$，给任意多条 $K_0$ 上的行 $a$，每条 $h_+(a)\le B,\ B\ge1$，$n$ 固定。对 $|aY|>0$ 的自然对数，至多 $n$ 个长 $O_n(dB)$ 的区间就能覆盖。

事实上若读数逐项相隔因子 $\exp(C_n dB)$，按读数增序的行必线性无关。否则在第一次出现依赖时选一个可逆子式。各个表示系数由至多 $n$ 行的子式比给出，高度 $O_n(B)$，在当前嵌入下模至多 $\exp(O_n(dB))$。新读数不能超过这些项的绝对值之和。故从最小者起贪心覆盖有限表即可。本篇只用有限表。

<a id="s3"></a>

## 3　把两条路同时作用在同一个点上

每步也给反向边取逆变换。逆矩阵由伴随矩阵和非零行列式给出，高度 $O_r(H)$。长度至多 $2k$ 的合成矩阵及其逆均有高度 $O_r(kH)$。这是逐处用矩阵乘法，有限处取最大值，无穷处每步至多再乘固定维数。故在所选嵌入的算子范数均至多 $\exp(O_r(dkH))$。单步和逆单步的 Lipschitz 常数均可取 $K=\exp(C_r dH)\ge2$。射影情形用外积上界和两份像长的下界。

仿射情形，两份合成在同一输入上的差逐坐标为 $(1,z_p)$ 的线性形式，系数高度 $O_r(kH)$。射影情形，用固定的单位代表 $z$，两份合成矩阵为 $A,B$，距离为
$$
                     \frac{\|Az\wedge Bz\|}{\|Az\|\|Bz\|}.
$$
分子各坐标是 $z\otimes z$ 的线性形式，系数高度 $O_r(kH)$。分母对数的绝对值至多 $O_r(dkH)$。在两种情形下选出模最大的分量，用第 2 节即得 [2189](2189_splitting_vertices_at_exceptional_scales_for_invertible_maps.md#s1) 所需的 $O_r(1)$ 个区间，各长 $O_r(dkH)$。

每步反向误差在原误差的 $[1/K,K]$ 倍以内。一维另给的读数取 $Tz=-(a_e z+c_e)/b_e$，非零系数及倒数的模也有相同界，增大 $C_r$ 即可。各层两端分别除以和乘以 $K$，再按原层号顺序模 $1+\lceil(\ln 16+4\ln K)/g\rceil$ 分组。每组的实际间隔对数可用 $\ln(16K)$，取 $k=\lceil\ln(2N)\rceil$，用 [2189 式 (2)](2189_splitting_vertices_at_exceptional_scales_for_invertible_maps.md#s1) 后相加，得到 (1)。

<a id="s4"></a>

## 4　两个因子可以同时达到

在一维双端线性读数、有理系数情形，$H,g\ge1$ 时最坏阶为
$$
                            N\ln(2N)(1+H/g).
$$
取 $n=\lfloor\log_2 N\rfloor$，前 $2^n$ 个位置标以二进串。令 $b=\lceil g/\ln 2\rceil$，$s=1+\lfloor H/(b\ln 2)\rfloor$。串 $\epsilon$ 上的实数为
$$
                      z_\epsilon=\sum_{j=0}^{n-1}\epsilon_j 2^{bsj}.
$$
对每个 $0\le j<n,\ 0\le a<s$，把只差第 $j$ 位的串配成一层，读 $2^{ba}|z_\epsilon-z_{\epsilon'}|$。读数是 $2^{b(sj+a)}$，各用单点区间，系数高度满足要求。这证明一维双端线性读数的紧阶。

若用变换本身的误差且 $g\ge H$，在有理系数下同样有一次对数紧阶。仿射空间用恒等变换及上述 $a=0$ 的各层。射影空间维数至少一时，将 $g$ 先换成 $g+\ln 2$，使所有串值统一缩入 $[0,1]$ 再送到 $[1:z]$。距离在缩放后绝对差的 $[1/2,1]$ 倍之间，取相应的层区间。这里未求 $g\ll H$ 时仅用变换误差的紧阶。

可逆性不可任意删去。射影直线上若只读两个单位代表在一个秩一双线性型下的模，每个无序点对就能各占一层。取第 $j$ 个单位代表的第一分量为 $\exp(-g2^j)$，第二分量补足单位长度，只乘两个第一分量。不同点对的二幂和各异，给出 $\binom N2$ 个分离读数，所用系数只有零和一。
