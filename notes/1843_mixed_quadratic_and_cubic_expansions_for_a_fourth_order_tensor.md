# 1843　二次与三次关系混合展开，四阶张量与单个输入固定后的计数估计

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [停止项](1840_weighting_the_stopping_terms_in_the_ordered_expansion_of_quadratic_identities.md#main) · [对称幂](1561_entropy_of_separated_directions_from_local_quadratic_identities.md#main) · [二次型方差](1842_quadratic_variance_at_sharp_pairing_and_a_finite_spectral_window.md#main) · [复画法的标量方程](1844_a_positive_spectral_band_test_for_complex_drawings_at_vanishing_accuracy.md#main) · [有限核验](../experiments/handbook_20261223/quadratic_variance_and_mixed_slots.py) · [English proof](#english)

<a id="main"></a>

## 1　从同一个四阶张量出发

在 $d$ 维实 Hilbert 空间上取实对称四线性型 $T$，记 $M(h,u,v)$ 为其前三个输入确定的向量。设对任意半正定权矩阵有
$$
          \langle T,(\bigotimes_{i=1}^4 A_i)T\rangle
                       \le K\prod_{i=1}^4\|A_i\|_{\rm HS}.           \tag{1}
$$
有一张单位向量表，任意不同项的内积绝对值至多 $1-\delta$，$\delta>0$ 固定。每个表项 $x$ 都满足
$$
                    M(x,x,x)=\gamma_x x,\qquad
                       0<c\le\gamma_x\le C .                       \tag{2}
$$
假定在 $x^\perp$ 上 $h\mapsto 3M(x,x,h)-\gamma_x h$ 至多有 $k$ 个奇异值小于 $c$。所有以上常数固定。

**定理。** 若对某个固定 $0<\sigma\le1/2$ 有
$$
     \|T\|_{\rm HS}^2=O(d^{2-\sigma}),\qquad
     \sup_x\|T(x,\cdot,\cdot,\cdot)\|_{\rm HS}^2=O(d^{3/2-\sigma/2}),
$$
其中只在所取表项上求上确界，则
$$
                 \log \#\{\text{表项}\}\le d^{1/2-\sigma/6+o(1)}.   \tag{3}
$$
(1) 自动给出 $O(d^2)$ 和 $O(d^{3/2})$。这里要求在两个量级上都有固定幂的节省。乘子 $\gamma_x$ 可逐项不同。

<a id="local"></a>

## 2　增加一个标量位置

令 $a=1/2-\sigma/6$。若只有第一个系数界，可在寻找 (2) 的解**之前**先压缩空间。取 $u\mapsto T(u,\cdot,\cdot,\cdot)$ 的 Gram 算子特征值超过 $d^{3a}$ 的投影 $P$，则
$$
                    \operatorname{rank}P=O(d^{1/2-\sigma/2}).
$$
在 $P^\perp$ 上限制 $T$，立即有两个系数界。压缩后须对限制的型重新求解 (2)，原来的解一般不再合用。[1844](1844_a_positive_spectral_band_test_for_complex_drawings_at_vanishing_accuracy.md#main) 会在应用中完成此步。

将 $x$ 换成单位向量 $X=(x,\sqrt{\gamma_x})/\sqrt{1+\gamma_x}$，用公共三次方程
$$
               B((u,s),(u,s),(u,s))=M(u,u,u)-s^2u=0.               \tag{4}
$$
$B$ 按极化取对称三线性映射。新表仍有固定的射影分离。在 $X^\perp$ 上，$3B(X,X,\cdot)$ 有统一奇异值下界，允许 $k+1$ 个例外，由原来的 $x^\perp\oplus0$ 即得。在 $Y=tX+z$ 处有
$$
        3t^2 B(X,X,z)=-3tB(X,z,z)-B(z,z,z).                         \tag{5}
$$
按奇异值阈值取截断左逆，令 $X^\perp=U\oplus G$ 分别为保留和例外输入方向。则 $\dim G\le k+1$，有输出对称的 $D_r:U\to (X^\perp)^{\otimes r}$，$r=2,3$，使
$$
             t^2 P_U z=tD_2^* z^{\otimes2}+D_3^* z^{\otimes3}.
                                                                    \tag{6}
$$
$H_2=\|D_2\|_{\rm HS}^2=O(d^{3a})$，$H_3=\|D_3\|_{\rm HS}^2=O(d^{2-\sigma})$。两者都有 (1) 的相应 $r+1$ 元加权界。确实，固定一项可用秩一权矩阵，有界线性算子的预合成通过共轭权矩阵实现。附加的 $s^2 u$ 及固定一项后的式子是单位阵配上标量读数或是秩一张量，平方费用均为 $O(d)$，加权界用两矩阵的 Hilbert–Schmidt 内积即可。

<a id="order"></a>

## 3　两种展开共用一个正定矩阵

令 $R_r$ 为 $D_r$ 输出全部在 $G$ 的部分。由秩一测试和固定维数，两者的 Hilbert–Schmidt 范数都为 $O(1)$。从
$$
                   W_0=I+d^{2/3}(R_2^*R_2+R_3^*R_3)
$$
起步。对 $U$ 上的正定 $W$，在 $U,G$ 的适配基中使 $W$ 对角。对一个有序的 $r$ 个输出指标元组 $\mathbf j$，设 $S$ 为在 $U$ 中的位置集。在 $S\ne\varnothing$ 上置
$$
          p_{\mathbf j}=\left(\sum_{l\in S}1/w_{j_l}\right)^{-1},
$$
空集时取零。将这个对角算子记为 $P_r(W)$，令
$$
            Q_r(W)=rD_r^*P_r(W)D_r .
$$
它是单调的，因为在每个非空块上是相应位置的 $W^{-1}$ 的张量插入之和再取逆。令 $L_r$ 的输出第一项在 $U$，把这种顺序的 $D_r$ 分量乘 $r p_{\mathbf j}/w_{j_1}$，其余置零。平均所有顺序并用 $D_r$ 的对称性，得
$$
           \mathcal S L_r=D_r-R_r,\qquad
            L_r^*(W\otimes I^{\otimes(r-1)})L_r=Q_r(W).              \tag{7}
$$

写 $B_0=\operatorname{tr}W^{3/2}$。我们证明
$$
           \operatorname{tr} W^{1/2} Q_r(W)
                       \le C_1 d^{(r-1)a} B_0.                    \tag{8}
$$
对 $r=2$ 正是 [1560 式 (4)](1560_choosing_the_next_tensor_slot_by_a_positive_matrix.md#english)。对 $r=3$，若三个输出都在 $U$，用 $p_{\mathbf j}\le(w_jw_kw_l)^{1/3}$，再用 Hölder 与 (1)，将常数因子略去得
$$
 \begin{aligned}
 \sum_{ijkl}|(D_3)_{ijkl}|^2 w_i^{1/2}(w_jw_kw_l)^{1/3}
   &\le H_3^{1/3}\left(\sum_{ijkl}|(D_3)_{ijkl}|^2
                 w_i^{3/4}(w_jw_kw_l)^{1/2}\right)^{2/3}\\
   &\le C H_3^{1/3} B_0^{1/3}\operatorname{tr}W\\
   &\le C d^{1-\sigma/3} B_0 .
 \end{aligned}
$$
若两个输出在 $U$，固定余下指标，用二输出估计给出 $O((1+H_3^{1/3}) B_0)$。只有一个输出在 $U$ 时，固定两个例外指标，所剩矩阵算子范数有界，平方分量的行列和都为 $O(1)$。用 $w_i^{1/2}w_j\le(w_i^{3/2}+2w_j^{3/2})/3$ 即可。这就证明 (8)。

取 $\Lambda=4(C_1+1)d^a$，按
$$
               W_{i+1}=W_0+\Lambda^{-1}Q_2(W_i)
                                   +\Lambda^{-2}Q_3(W_i)
$$
迭代。单调性与 (8) 同 [1840 第 2 节](1840_weighting_the_stopping_terms_in_the_ordered_expansion_of_quadratic_identities.md#weight) 给出
$\operatorname{tr} W_{i+1}^{3/2}\le2^{3/2}\operatorname{tr}W_0^{3/2}=O(d)$。故有极限 $W\succeq W_0$，$\operatorname{tr}W=O(d)$，且 $Q_r(W)\preceq\Lambda^{r-1} W$。

## 4　一次增加一个或两个垂直位置

从 $I_U$ 开始，在首项任意依次使用 $L_2$ 或 $L_3$。以 $j$ 为垂直位置的当前总数，将所得映射记作 $L_{\rm path}$。由 (7) 对最后一步先套上界，向回迭代，得
$$
 \begin{aligned}
   \|L_{\rm path}\|_{\rm HS}^2 &\le C_j d^{1+(j-1)a},\\
   \|(R_r\otimes I^{\otimes(j-1)})L_{\rm path}\|_{\rm HS}^2
                          &\le C_j d^{1/3+(j-1)a}.                 \tag{9}
 \end{aligned}
$$
因为每个 $L_r$ 增加 $r-1$ 个位置，所以指数只依赖当前总数。

取 $a<\beta<1/2$，在次数 $d^\beta\le n\le C_2 d$ 的对称幂中令 $P_n$ 为全表 $Y^{\otimes n}$ 的张成空间投影。此处关系精确，无需谱截断。对
$$
                 P_n(X^{\otimes(n-1)}\otimes h),\qquad h\in U,
$$
用 (6) 把 $h$ 及两个 $X$ 位置换成 $(D_2h)\otimes X$ 与 $D_3h$ 之和。$D_r$ 的所有输出位置均在 $X^\perp$。这在 $P_n$ 下是等式，因为和表内每个 $Y^{\otimes n}$ 取内积均为等式。换成 $L_r+R_r$ 不影响对称化。含 $R_r$ 的项停止，其他项继续展开第一项，直到总数首次达到或超过固定 $l\ge5/(\beta-a)$。$n$ 足够大保证每步还有两个 $X$ 可用。总项数只依赖 $l$。

有 $j$ 个垂直位置的项在对称化时范数至多乘 $\binom nj^{-1/2}$，见 [1561 第 3 节](1561_entropy_of_separated_directions_from_local_quadratic_identities.md#english)。初始 $G$ 部分只花 $O(1/n)$ 的平方费用，轴向花一。用 (9)，在该篇的迹估计
$$
                   \operatorname{tr}P_n(M_{n-1}\otimes I)\le1+b_n
$$
中可以取
$$
 b_n=C_l\left(\frac1n+
    \sum_{j=1}^{l-1}\sum_{r=2,3}
        \frac{d^{1/3+(j-1)a}}{n^{j+r-1}}+
    \sum_{j=l}^{l+1}\frac{d^{1+(j-1)a}}{n^j}\right).               \tag{10}
$$
这里 $M_j$ 为全表 $X^{\otimes j}$ 的平均外积。因为 $a\ge5/12$，$1/3-2\beta<0$，中间各项的总和为 $O_l(d^\beta)$。最后两项用 $l(\beta-a)\ge5$。和 [1561 第 4 节](1561_entropy_of_separated_directions_from_local_quadratic_identities.md#english) 一样，投影支撑全部 $M_n$，对数和不等式给出熵增至多 $\log(1+b_n)$。次数 $\lceil d^\beta\rceil$ 处熵为 $O(d^\beta\log d)$，在 $C_2d$ 附近由固定分离性和二阶矩估计，熵至少是表长对数减常数。令 $\beta$ 趋近 $a$ 即得 (3)。$\square$

---
<a id="english"></a>

# Mixed quadratic and cubic expansions for a fourth order tensor with bounds on its slices

## 1　Statement

Let $T$ be a symmetric real four-linear form on a real Hilbert space of dimension $d$, with $M(h,u,v)$ the vector obtained by fixing its first three arguments. For all positive semidefinite weights assume
$$
       \langle T,(\bigotimes_{i=1}^4 A_i)T\rangle
                   \le K\prod_{i=1}^4\|A_i\|_{\rm HS}.               \tag{1}
$$
Take a list of unit vectors with pairwise absolute inner products at most $1-\delta$ for fixed $\delta>0$. At each entry assume
$$
                 M(x,x,x)=\gamma_x x,\qquad 0<c\le\gamma_x\le C .   \tag{2}
$$
On $x^\perp$ the operator $h\mapsto3M(x,x,h)-\gamma_x h$ has at most $k$ singular values below $c$. All the constants above are fixed.

**Theorem.** Suppose for some fixed $0<\sigma\le1/2$ that
$$
     \|T\|_{\rm HS}^2=O(d^{2-\sigma}),\qquad
     \sup_x\|T(x,\cdot,\cdot,\cdot)\|_{\rm HS}^2=O(d^{3/2-\sigma/2}),
$$
with the supremum over the list. Then
$$
                      \log|\text{list}|\le d^{1/2-\sigma/6+o(1)} .   \tag{3}
$$
The automatic bounds from (1) are $O(d^2)$ and $O(d^{3/2})$. Here a fixed power saving on both is required. The multipliers may vary with the entries.

## 2　One scalar slot

Put $a=1/2-\sigma/6$. Given only the first coefficient bound one can compress **before** finding solutions to (2). Let $P$ be the projection on eigenvalues above $d^{3a}$ of the Gram operator of $u\mapsto T(u,\cdot,\cdot,\cdot)$. Then
$$
                     \operatorname{rank}P=O(d^{1/2-\sigma/2}).
$$
Restriction to $P^\perp$ gives both bounds. The solutions must be found afresh for the restricted form, as in [Note 1844](1844_a_positive_spectral_band_test_for_complex_drawings_at_vanishing_accuracy.md#english).

Replace $x$ by $X=(x,\sqrt{\gamma_x})/\sqrt{1+\gamma_x}$ and take the common cubic equation
$$
                   B((u,s),(u,s),(u,s))=M(u,u,u)-s^2u=0 .          \tag{4}
$$
Use symmetric polarization. The new list has fixed projective separation. On $X^\perp$ the map $3B(X,X,\cdot)$ has a uniform singular value lower bound with at most $k+1$ exceptions, by restriction to $x^\perp\oplus0$. For $Y=tX+z$ we have
$$
          3t^2 B(X,X,z)=-3tB(X,z,z)-B(z,z,z).                       \tag{5}
$$
Take the truncated left inverse at the singular value threshold and write $X^\perp=U\oplus G$ for the retained and exceptional input directions. Thus $\dim G\le k+1$ and for maps $D_r:U\to(X^\perp)^{\otimes r}$ with symmetric outputs,
$$
               t^2P_U z=tD_2^*z^{\otimes2}+D_3^*z^{\otimes3}.       \tag{6}
$$
We have $H_2=\|D_2\|_{\rm HS}^2=O(d^{3a})$ and $H_3=\|D_3\|_{\rm HS}^2=O(d^{2-\sigma})$. Both satisfy the respective $(r+1)$-slot versions of (1). Fixing an input uses a rank-one weight and bounded precomposition acts by conjugation on the weights. The $s^2 u$ terms and their slices are identity matrices with scalar readings or rank-one tensors. They have squared cost $O(d)$ and the weighted bound follows by the Hilbert–Schmidt inner product of two matrices.

## 3　One positive matrix for both expansions

Let $R_r$ denote the part of $D_r$ with outputs entirely in $G$. Rank-one tests and the fixed dimension bound give bounded Hilbert–Schmidt norms. Start with
$$
                   W_0=I+d^{2/3}(R_2^*R_2+R_3^*R_3).
$$
For positive definite $W$ on $U$ choose an adapted basis diagonalizing $W$. For each ordered tuple of $r$ output indices $\mathbf j$ let $S$ be the positions in $U$. Set
$$
             p_{\mathbf j}=\left(\sum_{l\in S}1/w_{j_l}\right)^{-1}
$$
when $S$ is nonempty and zero otherwise. Call the diagonal operator $P_r(W)$ and let $Q_r(W)=rD_r^*P_r(W)D_r$. It is monotone since each nonzero block uses the inverse of the sum of the indicated tensor insertions of $W^{-1}$. Define $L_r$ with first output in $U$ by multiplying those entries of $D_r$ by $r p_{\mathbf j}/w_{j_1}$, setting the others to zero. Averaging over orders and using symmetry of the output gives
$$
          \mathcal S L_r=D_r-R_r,\qquad
                 L_r^*(W\otimes I^{\otimes(r-1)})L_r=Q_r(W).        \tag{7}
$$

Write $B_0=\operatorname{tr}W^{3/2}$. We claim
$$
           \operatorname{tr} W^{1/2} Q_r(W)
                         \le C_1d^{(r-1)a}B_0.                     \tag{8}
$$
For $r=2$ this is [Note 1560, (4)](1560_choosing_the_next_tensor_slot_by_a_positive_matrix.md#english). For $r=3$ with three outputs in $U$, bound $p_{\mathbf j}$ by $(w_jw_kw_l)^{1/3}$ and apply Hölder and (1), up to constant factors,
$$
 \begin{aligned}
 \sum_{ijkl}|(D_3)_{ijkl}|^2 w_i^{1/2}(w_jw_kw_l)^{1/3}
   &\le H_3^{1/3}\left(\sum_{ijkl}|(D_3)_{ijkl}|^2
                 w_i^{3/4}(w_jw_kw_l)^{1/2}\right)^{2/3}\\
   &\le C H_3^{1/3}B_0^{1/3}\operatorname{tr}W\\
   &\le C d^{1-\sigma/3}B_0 .
 \end{aligned}
$$
For two outputs in $U$ fix the remaining index and use the two-output estimate, costing $O((1+H_3^{1/3}) B_0)$. For one output in $U$ fix the two exceptional indices. The remaining matrix has bounded operator norm, hence its squared entries have bounded row and column sums. Use $w_i^{1/2}w_j\le(w_i^{3/2}+2w_j^{3/2})/3$. This proves (8).

Set $\Lambda=4(C_1+1)d^a$ and iterate
$$
              W_{i+1}=W_0+\Lambda^{-1}Q_2(W_i)
                                 +\Lambda^{-2}Q_3(W_i).
$$
Monotonicity and (8) as in [Note 1840, Section 2](1840_weighting_the_stopping_terms_in_the_ordered_expansion_of_quadratic_identities.md#english) give
$\operatorname{tr} W_{i+1}^{3/2}\le2^{3/2}\operatorname{tr}W_0^{3/2}=O(d)$. Thus there is a limit $W\succeq W_0$ with $\operatorname{tr}W=O(d)$ and $Q_r(W)\preceq\Lambda^{r-1}W$.

## 4　Adding one or two perpendicular slots

Starting from $I_U$ apply any sequence of $L_2,L_3$ to the first output. Let $j$ denote the current number of perpendicular slots and $L_{\rm path}$ the resulting map. Iterating (7) backwards from the last step gives
$$
 \begin{aligned}
       \|L_{\rm path}\|_{\rm HS}^2&\le C_j d^{1+(j-1)a},\\
       \|(R_r\otimes I^{\otimes(j-1)})L_{\rm path}\|_{\rm HS}^2
                           &\le C_jd^{1/3+(j-1)a}.                  \tag{9}
 \end{aligned}
$$
Each $L_r$ adds $r-1$ slots, so the exponent depends only on the current number.

Take $a<\beta<1/2$. In degree $d^\beta\le n\le C_2 d$ project by $P_n$ onto the span of all $Y^{\otimes n}$ in the list. Exact identities allow this without a spectral cutoff. In
$$
                  P_n(X^{\otimes(n-1)}\otimes h),\qquad h\in U,
$$
replace $h$ and two copies of $X$ by the sum of $(D_2h)\otimes X$ and $D_3h$ using (6). Every output of $D_r$ is in $X^\perp$. This is an equality after $P_n$ since it holds against every $Y^{\otimes n}$. Use $L_r+R_r$ in place of $D_r$ by symmetry. Stop at terms involving $R_r$ and otherwise continue at the first output until the number of perpendicular slots first reaches or exceeds a fixed $l\ge5/(\beta-a)$. Large $n$ leaves two copies of $X$ available at each step. The number of terms depends only on $l$.

For $j$ perpendicular slots the norm factor under symmetrization is at most $\binom nj^{-1/2}$ by [Note 1561, Section 3](1561_entropy_of_separated_directions_from_local_quadratic_identities.md#english). The initial $G$ part costs $O(1/n)$ in squared norm and the axis costs one. Using (9), the trace estimate of that note
$$
                    \operatorname{tr}P_n(M_{n-1}\otimes I)\le1+b_n
$$
holds with
$$
 b_n=C_l\left(\frac1n+
    \sum_{j=1}^{l-1}\sum_{r=2,3}
        \frac{d^{1/3+(j-1)a}}{n^{j+r-1}}+
    \sum_{j=l}^{l+1}\frac{d^{1+(j-1)a}}{n^j}\right).               \tag{10}
$$
Here $M_j$ is the average outer product of the $X^{\otimes j}$. Since $a\ge5/12$ and $1/3-2\beta<0$, the middle terms sum to $O_l(d^\beta)$. For the last two terms use $l(\beta-a)\ge5$. As in [Note 1561, Section 4](1561_entropy_of_separated_directions_from_local_quadratic_identities.md#english), the projection supports all of $M_n$ and the log-sum inequality bounds the entropy increment by $\log(1+b_n)$. The entropy in degree $\lceil d^\beta\rceil$ is $O(d^\beta\log d)$. Near $C_2d$ it is at least the log list size minus a constant by fixed separation and the second moment estimate. Letting $\beta$ approach $a$ proves (3). $\square$
