# 1556　在三阶范数受控的子空间内分组，使中心三次矩小

2026-12-25 UTC · 手册第 2 问 · [投影矩阵的谱空间](1552_quasipolynomially_many_complex_drawings_and_a_degree_bound_from_the_graph_alone.md#english) · [English proof](#english)

<a id="main"></a>
## 1　用三次矩分组

设 $E$ 是实 $d$ 维 Hilbert 空间，$J_s:E\to L^3(\Omega)$ 为三张线性映射，算子范数至多常数。考虑有限个
$$
                T(u,v,w)=\int J_1u\,J_2v\,J_3w
$$
之和，系数有界，允许各项用不同概率空间。给单位球中的任意有限分布。对任意固定 $\epsilon,\eta>0$，可把它分成至多
$$
                        \exp(C_{\epsilon,\eta} d^{1/2+\eta})
$$
类，使得在每类减去该类均值后，三次矩的绝对值按类质量平均至多 $\epsilon$。无须分布各点的三阶矩同号。对称化也不影响结论。

## 2　为什么是维数的平方根

若三个输入空间分别限制到维数 $u\le v\le w$，则三阶张量的系数平方和至多 $C\sqrt{uvw}$。沿**最小**的空间取标准高斯线性组合，所得矩阵的两侧方差迹都是这个平方和。把两边特征值超过 $d^{1/2+\eta/2}$ 的方向先拿出来。各自取出的比例至多 $C d^{-\eta/2}$。低方差块用高斯矩阵估计与 Sudakov 分离界。其余块重排三个位置，递归深度只依赖于 $\eta$。

对每个终块，要记录的是后两项的收缩向量。仅记录一次还无法控制中心化产生的混合项。每次按上一轮的类均值先平移再记录。如果新旧类均值相差显著，条件均值的平均平方范数就增加。只需有界轮数便能找到误差足够小的一轮。

以下给出两个高斯估计的短证明。有关高斯宽度与多项式像的不同应用，可参看 [Briët 与 Gopi](https://arxiv.org/abs/1711.05624)。

<a id="english"></a>
# Small centered cubic moments on large classes in a space with bounded third norms

**Abstract.** We partition any finite distribution in a $d$-dimensional unit ball into $\exp(O_\eta(d^{1/2+\eta}))$ classes. For a cubic moment defined by bounded linear maps into $L^3$, the average absolute conditional cubic moment about the class means can be made arbitrarily small. The proof takes a Gaussian combination in the smallest of three subspaces, restricts the other two according to variance, and recenters the distribution after each round of partitioning.

## 1. Statement

Let $E$ be a real Hilbert space of dimension $d\ge1$. Consider a trilinear form $T$ given by a fixed finite sum of terms
$$
                c\int_\Omega J_1u\,J_2v\,J_3w\,d\mu ,               \tag{1}
$$
with real bounded coefficients and linear maps $J_i:E\to L^3(\mu)$ of bounded norm on probability spaces, possibly different for different terms. All constants below may depend on these bounds and the number of terms. In particular $\|T\|$ is bounded on triples of unit vectors by Hölder's inequality.

**Theorem 1.** For $\epsilon,\eta>0$ and any finitely supported random vector $Z$ in the unit ball of $E$, there is a partition $\mathcal P$ into at most
$$
                        \exp(C_{\epsilon,\eta} d^{1/2+\eta})         \tag{2}
$$
classes such that, for $b=\mathbb E[Z\mid\mathcal P]$,
$$
             \mathbb E\left|\mathbb E[T(Z-b,Z-b,Z-b)
                                 \mid\mathcal P]\right|\le\epsilon. \tag{3}
$$
The statement holds on lists with equal values repeated and with arbitrary masses. A fixed bound other than one on the radius changes only the constant. The same partition can be used for a fixed finite number of forms by recording all their tests together.

For related uses of Gaussian width for images of polynomial maps see [Briët and Gopi](https://arxiv.org/abs/1711.05624). We include the two Gaussian bounds used in this proof.

## 2. Rectangular restrictions

Restrict the arguments to subspaces $U,V,W$ of respective dimensions $u,v,w$. For the squared Hilbert–Schmidt norm in orthonormal bases we have
$$
                      \|T|_{U,V,W}\|_{\rm HS}^2\le C\sqrt{uvw}.      \tag{4}
$$
For one term, put $f_i=J_1 e_i$ on an orthonormal basis of $U$. The kernel $K(x,y)=\sum_i f_i(x)f_i(y)$ satisfies
$$
       \|K\|_{L^3(\mu\times\mu)}
                \le \|J_1\|\left\|\Big(\sum_i f_i^2\Big)^{1/2}
                                      \right\|_{L^3(\mu)}
                \le \|J_1\|^2\sqrt u .
$$
The first estimate fixes $x$ and integrates in $y$, and the second uses the triangle inequality in $L^{3/2}$. Expanding the squared coefficient sum gives the integral of the product of the three analogous kernels times $c^2$. Hölder proves (4) for a term, and the triangle inequality gives the general case.

## 3. The Gaussian bounds

For a family of real $v$ by $w$ matrices $A_i$ and independent standard real Gaussians $g_i$, put
$$
               L=\max\left(\|\textstyle\sum_i A_i A_i^{\mathsf T}\|,
                              \|\textstyle\sum_i A_i^{\mathsf T}A_i\|\right)
$$
in operator norm. Then
$$
                  \mathbb E\left\|\sum_i g_i A_i\right\|
                         \le C\sqrt{L\log(2v+2w)}.                   \tag{5}
$$
Indeed use the symmetric block matrices $B_i$ with off-diagonal blocks $A_i$ and $A_i^{\mathsf T}$ and zero diagonal blocks. For $S=\sum g_iB_i$, Gaussian integration by parts gives
$$
     \mathbb E\operatorname{tr}S^{2p}
          =\sum_i\sum_{l=0}^{2p-2}
              \mathbb E\operatorname{tr}(B_i S^l B_i S^{2p-2-l}).
$$
For $p>1$ in an eigenbasis of $S$, bound each eigenvalue product in absolute value by the weighted arithmetic mean of its two absolute powers of degree $2p-2$. Symmetry of $B_i$ makes the resulting trace at most $\operatorname{tr}(B_i^2 S^{2p-2})$. This holds also for $p=1$. Summing gives at most $(2p-1)L\,\mathbb E\operatorname{tr}S^{2p-2}$. Iterate and take the $2p$-th root with $p=\lceil\log(2v+2w)\rceil$ to prove (5).

If a compact subset $K$ of a Euclidean space has Gaussian width $b=\mathbb E\sup_{x\in K}\langle g,x\rangle$, it has a radius-$t$ net of size at most $\exp(C b^2/t^2)$. For completeness choose a maximal $t$-separated family of size $N$. For its centered Gaussian readings $X_i$ the increment variances are at least $t^2$. Hence $\mathbb E\max X_i\ge \mathbb E\max Y_i$ for independent centered normals $Y_i$ of variance $t^2/2$. To see this, interpolate from $Y$ to $X$ by $\sqrt s X+\sqrt{1-s}Y$, taking the vectors independent. Differentiate the expected function $\lambda^{-1}\log\sum_i e^{\lambda x_i}$ by Gaussian integration by parts. The derivative is
$$
        \frac{\lambda}{4}\mathbb E\sum_{ij}p_i p_j
                \left(\mathbb E(X_i-X_j)^2-\mathbb E(Y_i-Y_j)^2\right)
$$
with $p_i=e^{\lambda x_i}/\sum_j e^{\lambda x_j}$ at the interpolated vector. It is nonnegative. Let $\lambda$ tend to infinity. The expected maximum of $N\ge2$ independent standard normals is at least $c\sqrt{\log N}$ by integrating the normal density over $[\sqrt{\log N},\sqrt{\log N}+1/\sqrt{\log N}]$ for large $N$ and using the positive expectation at $N=2$ for bounded $N$. In this estimate the negative part of the maximum has bounded expectation. This gives the stated net bound, including $N=1$.

## 4. A bounded tree of rectangular blocks

Start with $E,E,E$. At a nonzero current block permute the arguments so that $u\le v\le w$, tracking the permutation in the tensor. Write
$$
                   T(x,y,z)=\sum_i x_i\langle y,A_i z\rangle
$$
in orthonormal coordinates on the block. Fix $0<\eta<1$ and let $L_0=d^{1/2+\eta/2}$. On $V,W$ split off the eigenspaces $V_1,W_1$ of $\sum A_i A_i^{\mathsf T}$ and $\sum A_i^{\mathsf T}A_i$ above $L_0$, with complements $V_0,W_0$. By the common trace and (4),
$$
  \dim V_1\le C\sqrt{uvw}/L_0\le C v d^{-\eta/2},
                   \qquad \dim W_1\le C w d^{-\eta/2}.             \tag{6}
$$
The choice of the smallest space for $x$ is used here.

Keep $U,V_0,W_0$ as a final block. Its variance norms are at most $L_0$, since compression in either argument can only reduce the corresponding quadratic form on the other. Recurse on $U,V_1,W$ and $U,V_0,W_1$ when nonempty. This is an exact sum after orthogonal projections of the original inputs. The product of dimensions in either recursive block decreases by a factor at least $d^{\eta/4}$ for sufficiently large $d$. Thus the depth is bounded in terms of $\eta$ since the initial product is $d^3$. For bounded $d$ the theorem follows by a sufficiently fine Euclidean net of the whole ball. There are at most $K_\eta$ final blocks.

In each final block consider the contraction vectors
$$
          \left(\langle y,A_i z\rangle\right)_i\in U,\qquad
                         \|y\|,\|z\|\le 2 .
$$
Their Gaussian width is at most $4C\sqrt{L_0\log(4d)}$ by (5). A radius-$t$ net for these vectors has logarithm of size at most
$$
                    C t^{-2} L_0\log(4d)
                          \le C_{t,\eta}d^{1/2+\eta}.              \tag{7}
$$
The centers may be taken in the set, so they have norm at most $4\|T\|$.

## 5. Centering the classes

In any current class let $c$ be its mean. In each final block project $Z-c$ into the three indicated subspaces and record a nearest center from (7) for the last two arguments. Refine by all the records at once. In a new class with mean $b$, the average of $T(Z-c,Z-c,Z-c)$ has absolute value at most
$$
                         K_\eta(2t+4\|T\|\|b-c\|).
$$
Indeed the first argument has norm at most two and average equal to the projection of $b-c$. Replacing $c$ by $b$ in all three arguments costs at most $12\|T\|\|b-c\|$ by multilinearity. This proves the desired bound up to a term proportional to the change of the means.

Perform $J$ rounds starting with one class. The sum over the rounds of $\mathbb E\|b-c\|^2$ is at most one, by orthogonality of conditional mean increments. At some round the average of $\|b-c\|$ is at most $J^{-1/2}$. First choose $t$ small, then $J$ large in terms of $\epsilon,\eta$ and the norm bounds. At this round (3) holds. The total logarithm of the number of classes is bounded by $J K_\eta$ times the bound in (7). Recording a bounded number of forms just adds their record counts in the logarithm and the same energy argument applies. This proves Theorem 1. $\square$
