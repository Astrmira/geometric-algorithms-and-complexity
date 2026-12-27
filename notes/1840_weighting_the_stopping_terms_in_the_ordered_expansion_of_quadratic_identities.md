# 1840　提前给停止展开的项加权，局部二次关系有少数例外时仍保留 $3/7$

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [有序展开](1560_choosing_the_next_tensor_slot_by_a_positive_matrix.md#main) · [对称幂熵增](1561_entropy_of_separated_directions_from_local_quadratic_identities.md#main) · [四阶矩](1562_removing_the_large_components_of_the_fourth_moment_operator.md#main) · [复画法应用](1841_a_conditional_three_eighths_exponent_for_all_complex_drawings.md#main) · [English proof](#english)

<a id="main"></a>

## 1　结论

取 [1561 第 1 节](1561_entropy_of_separated_directions_from_local_quadratic_identities.md#english) 的局部二次关系。具体地，在 $d$ 维实 Hilbert 空间中有单位向量表，不同项的内积绝对值至多 $1-\delta$，$\delta>0$ 固定。每个 $x$ 处有正交分解 $x^\perp=U\oplus G$，$\dim G\le k$ 固定。记 $V=x^\perp$。对 $D=D_x:U\to\operatorname{Sym}^2 V$ 要求
$$
 \langle D,(A\otimes B\otimes C)D\rangle
      \le K\|A\|_{\rm HS}\|B\|_{\rm HS}\|C\|_{\rm HS},\qquad
                \|D\|_{\rm HS}^2\le Kd^{3a},                        \tag{1}
$$
其中权矩阵半正定，$K$ 固定，$0\le a<1/2$。对任意两项 $x,y$，令 $t=\langle x,y\rangle,\ z=y-tx$，要求
$$
                    \|tP_U z-D_x^*(z\otimes z)\|\le d^{-C}.         \tag{2}
$$

**定理 1。** 任给 $\beta>a$，取足够大的固定 $C$ 后，表长的对数为 $O(d^\beta\log(2d))$。允许常数维例外与无例外有同一指数。

**推论。** [1562 定理 1](1562_removing_the_large_components_of_the_fourth_moment_operator.md#english) 的 $6/13$ 可改成 $3/7$，包括固定维数的导数例外及该篇第 5 节的附加标量型。仍需向量两两内积一致趋零，且误差按所求指数取足够高的逆幂精度。

关键是第一次选展开顺序时就计入输出落到 $G\otimes G$ 的费用。此前把这项单列后，再用全部继续展开的项的费用控制它。

<a id="weight"></a>

## 2　带初值的有序展开

记 $R=D_{GG}$ 为输出投到 $G\otimes G$ 的部分。由 (1) 取秩一权矩阵，$\|R\|_{\rm HS}^2\le K k^2$。从以下正定矩阵开始
$$
                 W_0=d^{-2/3}I+R^*R,\qquad
                          \operatorname{tr}W_0^{3/2}=O(1).           \tag{3}
$$
令 $H=\|D\|_{\rm HS}^2$。沿用 [1560 第 2 节](1560_choosing_the_next_tensor_slot_by_a_positive_matrix.md#english) 的正矩阵映射
$$
 \begin{aligned}
    P(W)&=(W^{-1}\otimes I+I\otimes W^{-1})^{-1},\\
    Q(W)&=2D_{UU}^*P(W)D_{UU}+4D_{UG}^*(W\otimes I_G)D_{UG}.
 \end{aligned}
$$
$D_{UG}$ 指投到这个顺序的输出分量。该篇式 (4) 只用 (1) 及常数 $k$，故
$$
      \operatorname{tr}W^{1/2}Q(W)
                  \le C_0(1+H^{1/3})\operatorname{tr}W^{3/2}.
$$
取 $\Lambda=2(C_0+1)(1+H^{1/3})$，递推
$$
                       W_{i+1}=W_0+\Lambda^{-1}Q(W_i).
$$
单调性给出 $W_i\preceq W_{i+1}$。乘 $W_{i+1}^{1/2}$ 取迹，将 $Q(W_i)$ 换成上界 $Q(W_{i+1})$，得
$$
 \tfrac12\operatorname{tr} W_{i+1}^{3/2}
   \le\operatorname{tr} W_{i+1}^{1/2}W_0
   \le(\operatorname{tr}W_{i+1}^{3/2})^{1/3}
                       (\operatorname{tr}W_0^{3/2})^{2/3}.
$$
所以极限 $W$ 存在，$\operatorname{tr}W^{3/2}=O(1)$，且 $W\succeq d^{-2/3} I,\ W\succeq R^*R$。

在 $W$ 的特征基中把 $D_{UU}$ 的两个输出指标 $i,j$ 乘因子 $2w_j/(w_i+w_j)$，再加上 $2D_{UG}$，得到 $L:U\to U\otimes V$。对称化后为 $D-R$，且
$$
              L^*(W\otimes I)L=Q(W)\preceq\Lambda W.
$$
取 $L_1=I_U,\ L_{j+1}=(L\otimes I^{\otimes(j-1)})L_j$。每次展开第一个位置。

还需一个不付维数因子的迹估计。由 (1) 对固定的两个输出指标取秩一测试，$\sum_i|D_{ijk}|^2\le K$，这里 $i$ 是输入指标。因此 $UU$ 项除去常数因子后至多为
$$
 \begin{aligned}
       \sum_{ijk}|D_{ijk}|^2\sqrt{w_jw_k}
          &\le H^{2/3}\left(\sum_{ijk}|D_{ijk}|^2
                                   w_j^{3/2}w_k^{3/2}\right)^{1/3}\\
          &\le H^{2/3} K^{1/3}(\operatorname{tr}W^{3/2})^{2/3}.
 \end{aligned}
$$
$UG$ 项只含一个 $w_j$，同理由 Hölder 估计为 $O(H^{1/3}(k K\operatorname{tr} W^{3/2})^{2/3})$。故 $\operatorname{tr}Q(W)\le C_1(1+H^{2/3})$。

对 $j\ge2$，从第 $j$ 步向回用 $L^*(W\otimes I)L\preceq\Lambda W$，最后一次用迹估计，得到
$$
 \begin{aligned}
       \operatorname{tr}L_j^*(W\otimes I^{\otimes(j-1)})L_j
            &\le\Lambda^{j-2}\operatorname{tr}Q(W)\le C_j d^{ja},\\
       \|L_j\|_{\rm HS}^2 &\le C_j d^{2/3+ja},\\
       \|(R\otimes I^{\otimes(j-1)})L_j\|_{\rm HS}^2
            &\le C_j d^{ja}.                                      \tag{4}
 \end{aligned}
$$
末行对 $j=1$ 也成立。另有 $\operatorname{tr}W=O(d^{1/3})$，故只用 $\Lambda^{j-1}\operatorname{tr}W$ 还给出所有 $j\ge1$ 的原有粗界 $\|L_j\|_{\rm HS}^2\le C_j d^{1+(j-1)a}$。

## 3　代入对称幂

只需取 $a<\beta<1/2$。按 [1561 第 2、3 节](1561_entropy_of_separated_directions_from_local_quadratic_identities.md#english) 取固定展开步数 $l\ge5/(\beta-a)$，取 $C\ge40(l+5)$。在 $d^\beta\le n\le C_2d$，$n$ 次对称幂中插入 $n-j$ 个 $x$，余下 $j$ 个位置都垂直于 $x$。对称化算子范数至多 $\binom nj^{-1/2}$，再作该篇式 (2) 的公共投影 $P_n$ 不增范数。该投影只依赖单位向量表，(2) 给出的误差控制与 $L$ 的选择无关。

因此在 [1561 式 (4)](1561_entropy_of_separated_directions_from_local_quadratic_identities.md#english) 的迹估计中可用如下新的 $b_n$。第一项是初始例外方向，中间的和用 (4) 末行，每次停止后有 $j+1$ 个垂直位置，最后的继续项用 (4) 第二行。各步共同投影的误差仍用 $C_j d^{1+(j-1)a}$ 的平方费用界，合计吸收到末项。
$$
 b_n=C_3\left(\frac1n+
      \sum_{j=1}^{l-1}\frac{d^{ja}}{n^{j+1}}
                +\frac{d^{2/3+la}}{n^l}+d^{-5}\right).            \tag{5}
$$
令 $n_0=\lceil d^\beta\rceil$。因 $\sum_{n\ge n_0} d^{ja}/n^{j+1}=O_j(d^{j(a-\beta)})$，(5) 求和为 $O(d^\beta)$。最后的继续项用 $l(\beta-a)\ge5$。于是 [1561 第 4 节](1561_entropy_of_separated_directions_from_local_quadratic_identities.md#english) 的熵增证明从 $n_0\log d$ 起，给出所述结论。$\square$

对推论，在 [1562 第 2、3 节](1562_removing_the_large_components_of_the_fourth_moment_operator.md#english) 取 $\alpha=3/7$ 去掉公共四阶矩的大分量，超出允许投影的表项至多 $\exp(O(d^\alpha))$ 个。其余的局部关系满足 $3a=3/2-\alpha/2$，即 $a=3/7$。导数的固定维例外纳入 $G$。代入定理 1 即证。

---
<a id="english"></a>

# Weighting the stopping terms preserves the exponent $3/7$ with boundedly many exceptions

## 1　Statement

Take the local identities of [Note 1561, Section 1](1561_entropy_of_separated_directions_from_local_quadratic_identities.md#english). A list of unit vectors in a real $d$-dimensional Hilbert space has pairwise absolute inner products at most $1-\delta$ for fixed $\delta>0$. At each $x$ write $V=x^\perp=U\oplus G$ orthogonally with $\dim G\le k$ fixed. For $D=D_x:U\to\operatorname{Sym}^2 V$ suppose
$$
 \langle D,(A\otimes B\otimes C)D\rangle
      \le K\|A\|_{\rm HS}\|B\|_{\rm HS}\|C\|_{\rm HS},\qquad
                \|D\|_{\rm HS}^2\le Kd^{3a},                        \tag{1}
$$
for positive semidefinite weights, fixed $K$, and $0\le a<1/2$. With $t=\langle x,y\rangle,\ z=y-tx$ require
$$
                  \|tP_Uz-D_x^*(z\otimes z)\|\le d^{-C}              \tag{2}
$$
for all entries $x,y$.

**Theorem 1.** For any $\beta>a$ and sufficiently large fixed $C$ the logarithm of the list size is $O(d^\beta\log(2d))$. A bounded number of exceptional directions costs no loss in the exponent.

**Corollary.** The exponent $6/13$ of [Note 1562, Theorem 1](1562_removing_the_large_components_of_the_fourth_moment_operator.md#english) improves to $3/7$, including the case of boundedly many exceptions to the derivative bound and the extra scalar forms of its Section 5. Uniformly vanishing pairwise inner products and sufficiently high inverse power precision are still required.

We account for the cost of the $G\otimes G$ output when choosing the order of expansion.

## 2　A new initial weight and a trace estimate

Let $R=D_{GG}$ denote the part with both output indices in $G$. The rank-one case of (1) gives $\|R\|_{\rm HS}^2\le K k^2$. Start with
$$
                   W_0=d^{-2/3}I+R^*R,\qquad
                             \operatorname{tr}W_0^{3/2}=O(1).         \tag{3}
$$
Set $H=\|D\|_{\rm HS}^2$. Use the positive matrix map from [Note 1560, Section 2](1560_choosing_the_next_tensor_slot_by_a_positive_matrix.md#english),
$$
 \begin{aligned}
    P(W)&=(W^{-1}\otimes I+I\otimes W^{-1})^{-1},\\
    Q(W)&=2D_{UU}^*P(W)D_{UU}+4D_{UG}^*(W\otimes I_G)D_{UG}.
 \end{aligned}
$$
The subscripts give the ordered output blocks. Equation (4) of that note uses only (1) and the bound on $k$, so
$$
          \operatorname{tr} W^{1/2}Q(W)
                 \le C_0(1+H^{1/3})\operatorname{tr} W^{3/2}.
$$
For $\Lambda=2(C_0+1)(1+H^{1/3})$ iterate
$$
                       W_{i+1}=W_0+\Lambda^{-1}Q(W_i).
$$
Monotonicity gives $W_i\preceq W_{i+1}$. Multiply by $W_{i+1}^{1/2}$ and take traces, bounding $Q(W_i)$ by $Q(W_{i+1})$. This yields
$$
 \tfrac12\operatorname{tr} W_{i+1}^{3/2}
   \le\operatorname{tr} W_{i+1}^{1/2}W_0
   \le(\operatorname{tr}W_{i+1}^{3/2})^{1/3}
                       (\operatorname{tr}W_0^{3/2})^{2/3}.
$$
Thus the limit $W$ exists with $\operatorname{tr} W^{3/2}=O(1)$, $W\succeq d^{-2/3}I$ and $W\succeq R^*R$.

In its eigenbasis multiply the $ij$ output of $D_{UU}$ by $2w_j/(w_i+w_j)$ and add $2D_{UG}$ to obtain $L:U\to U\otimes V$. Its symmetrization is $D-R$ and
$$
             L^*(W\otimes I)L=Q(W)\preceq\Lambda W .
$$
Put $L_1=I_U,\ L_{j+1}=(L\otimes I^{\otimes(j-1)})L_j$.

We need a dimension-free trace estimate. For each pair of output indices the rank-one tests give $\sum_i|D_{ijk}|^2\le K$, with $i$ the input. Up to a constant factor the $UU$ contribution to the trace of $Q(W)$ is bounded by
$$
 \begin{aligned}
       \sum_{ijk}|D_{ijk}|^2\sqrt{w_jw_k}
          &\le H^{2/3}\left(\sum_{ijk}|D_{ijk}|^2
                                   w_j^{3/2}w_k^{3/2}\right)^{1/3}\\
          &\le H^{2/3}K^{1/3}(\operatorname{tr}W^{3/2})^{2/3}.
 \end{aligned}
$$
The $UG$ contribution involves a single $w_j$ and is $O(H^{1/3}(kK\operatorname{tr}W^{3/2})^{2/3})$ by Hölder. Hence $\operatorname{tr}Q(W)\le C_1(1+H^{2/3})$.

For $j\ge2$ iterate the inequality for $L^*(W\otimes I)L$, using the trace estimate at the last step. We get
$$
 \begin{aligned}
       \operatorname{tr}L_j^*(W\otimes I^{\otimes(j-1)})L_j
            &\le\Lambda^{j-2}\operatorname{tr}Q(W)\le C_j d^{ja},\\
       \|L_j\|_{\rm HS}^2 &\le C_j d^{2/3+ja},\\
       \|(R\otimes I^{\otimes(j-1)})L_j\|_{\rm HS}^2
            &\le C_j d^{ja}.                                      \tag{4}
 \end{aligned}
$$
The last bound holds for $j=1$ as well. Since $\operatorname{tr}W=O(d^{1/3})$, the estimate by $\Lambda^{j-1}\operatorname{tr}W$ also gives the old crude bound $\|L_j\|_{\rm HS}^2\le C_jd^{1+(j-1)a}$ for all $j\ge1$.

## 3　Symmetric powers

Take $a<\beta<1/2$, a fixed expansion depth $l\ge5/(\beta-a)$ and $C\ge40(l+5)$ as in [Note 1561, Sections 2–3](1561_entropy_of_separated_directions_from_local_quadratic_identities.md#english). For $d^\beta\le n\le C_2d$, insert $n-j$ copies of $x$ and $j$ perpendicular slots. Symmetrization has norm at most $\binom nj^{-1/2}$ and the common projection $P_n$ of (2) in that note does not increase the norm. The common projection depends only on the list, and its error estimate from the local relations is independent of the choice of $L$.

Thus in the trace bound (4) of Note 1561 we may use
$$
 b_n=C_3\left(\frac1n+
      \sum_{j=1}^{l-1}\frac{d^{ja}}{n^{j+1}}
                +\frac{d^{2/3+la}}{n^l}+d^{-5}\right).              \tag{5}
$$
The first term accounts for the initial exceptional directions. Each stopping term has $j+1$ perpendicular slots and uses the last line of (4). The final continuing term uses the second line. The crude squared cost $C_jd^{1+(j-1)a}$ still bounds the propagated projection errors, which are absorbed in the last term.

For $n_0=\lceil d^\beta\rceil$ each intermediate sum over $n\ge n_0$ costs $O_j(d^{j(a-\beta)})$. Since $l(\beta-a)\ge5$, the sum of (5) in the stated range is $O(d^\beta)$. The entropy argument of [Note 1561, Section 4](1561_entropy_of_separated_directions_from_local_quadratic_identities.md#english) starts from $n_0\log d$ and proves the theorem. $\square$

For the corollary apply [Note 1562, Sections 2–3](1562_removing_the_large_components_of_the_fourth_moment_operator.md#english) with $\alpha=3/7$ to remove large common fourth moment components. At most $\exp(O(d^\alpha))$ entries have excessive projection. On the rest the local relations have $3a=3/2-\alpha/2$, hence $a=3/7$. Put the boundedly many exceptional derivative directions in $G$ and apply Theorem 1.
