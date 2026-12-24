# 1296　取整超平面允许任意二次提升，所有维数的最坏横截数仍为同一精确阶

2026-12-24 UTC · 手册第 2 问 · [下界和部分矩分类](1290_piercing_affine_projections_of_rounded_hyperplanes.md#english) · [模型](1291_quadratic_lifts_with_a_squared_height_two_scales_and_two_exceptional_sets.md#main) · [例外秩](1292_a_rank_bound_and_a_transverse_quadratic_span_at_the_zero_height_locus.md#main) · [局部费用](1293_local_piercing_after_eliminating_the_squared_height_at_quadratic_accuracy.md#main) · [覆盖](1294_a_uniform_covering_bound_for_the_two_quadratic_exceptions.md#main) · [跨尺度计数](1295_packing_moving_semialgebraic_graphs_by_excluding_a_smaller_scale_projected_ball.md#main) · [English proof](#english)

<a id="main"></a>

## 1　精确阶

固定 $k\ge2$，$d\ge1$，$0<\delta<1$。在 $j\in[M]_0^{k-1},y\in[kM]_0/M$ 上，用 $d$ 个任意总次数至多二的多项式作坐标，可随 $M$ 变化。对每个 $p\in[0,1]^k$ 取一行
$$
         y=\lfloor M p^\top(1,j/M)\rfloor/M.
$$
指定测试为每行所有至少 $\delta M^{k-1}$ 个位置的像凸包。也可只取 $p\in[M]_0^k/M$。写 $\tau_\Phi$ 为刺中所有这些测试的最少点数。$[M]_0=\{0,\ldots,M-1\}$。

**定理 1。** 令 $d_i=i(i+3)/2-1,\ t=\max\{i\le k:d_i\le d\}$。有
$$
           \sup_\Phi\tau_\Phi=
           \begin{cases}
           \Theta_{k,\delta}(M^t\log M),&t<k,\ d=d_{t+1}-1,\\
           \Theta_{k,\delta}(M^t),&\text{其余情形}.
           \end{cases}                                             \tag{1}
$$
可要求 $\Phi$ 在样本上单射，且作为全部非恒定至多二次单项式的仿射映射达到最大可能秩。

这里比 1290 多出的自由是所有坐标均可混入 $y^2$。特别地，允许在原始样本空间先做任意仿射换元再用 1290 的坐标，最坏幂次和所有对数断点仍不变。结论只对指定测试有效。

<a id="proof"></a>

## 2　去掉非临界维数的对数

**证明。** 下界见 1290。额外的最大秩要求可用该文第 8 节的有限空交保持论证，在完整二次空间中作任意小的扰动。$d\ge d_k$ 时直接取全部样本。以下令 $r=k-t\ge1,\ \eta=1/M$，用 1291 的核 $K$、同余缩放及读数 $g,s_j$。对 $d=d_{t+1}-1$，1294 的直接推论已经给出 (1)。故只须考虑
$$
           d\le d_{t+1}-2,\qquad \dim K>d_k-d_{t+1}+2.             \tag{2}
$$

取 $a=1/4$。设 $\mathcal B_K(L)$ 为 1294 的闭例外集，条件是两项读数 $g,s_{r+1}$ 至少一项不超过 $a$。取 $0<b<a$ 足够小，满足 [1292 引理 2](1292_a_rank_bound_and_a_transverse_quadratic_span_at_the_zero_height_locus.md#uniform)。小分母行合计用 $O(M)$ 个点。对其余参数按 $L=1,1/2,\ldots,\ L\ge\eta$ 由大到小找首个两项读数都大于 $a$ 的尺度。若没有，由 1294 及 1293 最后一项，最细尺度例外合计花 $O(M^t)$。首档 $L=1$ 成功的部分由 1293 用 $O(M^t)$ 点处理。

以下每个成功尺度的相应参数都属于
$$
                       E_K(L)=\mathcal B_K(2L).
$$
若 $s_{r+2}(K_{p,L})>b$，用 1294 给出的 $O(L^{-t})$ 个小常数乘 $L$ 的参数球覆盖，中心取在该部分中。取 1293 的 $j=r+2$，总费用
$$
             O\left(\sum_{L\ge\eta} L^{-t}(L/\eta)^{t-1}\right)
                                 =O(M^t),                         \tag{3}
$$
其中 $L$ 按倍增取值，$t=1$ 时每球费用为常数。

余下成功参数属于下列闭半代数子族。
$$
       A_K(L)=\{p\in E_K(L):g(K_{p,L})\ge a,\
                     s_{r+1}(K_{p,L})\ge a,\ s_{r+2}(K_{p,L})\le b\}.
$$
$E_K(L)$ 满足 [1295 式 (1)](1295_packing_moving_semialgebraic_graphs_by_excluding_a_smaller_scale_projected_ball.md#main)，见 1294。下面证明 1295 式 (3) 不成立。

否则取其中序列，$D_i=(K_i)_{p_i,L_i}\to D$，经过子列固定维数。因 $p_i\in A_{K_i}(L_i)$，有 $g(D)\ge a,\ s_{r+2}(D)\le b$，且维数满足 (2)。由 1292 引理 2，$\dim G_D<t$，由其定理 1，$\dim Z_D<t$。但任一 $\|q\|<1$ 的投影底点都有有界的原像 $v_i$，满足 $p_i+L_iv_i\in E_{K_i}(l_i)$。由同余合成，
$$
        (K_i)_{p_i+L_iv_i,2l_i}=(D_i)_{v_i,2l_i/L_i}.
$$
相对尺度趋于零。按 1291 第 4 节，$v_i$ 的每个聚点都在 $G_D\cup Z_D$。于是该并集投影含 $t$ 维开球，矛盾。

现在用 1295，得到 $\sum_L L^t N_L(A_K(L))=O(1)$。可将每个覆盖球细分为常数个小球并在集合内重取中心。由 1293 的 $j=r+1$，这一批的总费用为
$$
                    O\left(\sum_L N_L(A_K(L))(L/\eta)^t\right)
                                  =O(M^t).
$$
联合 (3) 证明 (1)。$\square$

<a id="limits"></a>

## 3　这个上界限制了哪一类改进

以 $M$ 为 $R$ 的固定小常数倍，原测试可以给一般凸集弱网提供下界。即使允许所有二次多项式组合，固定 $k$ 下仍不能靠这组测试在三维达到 $R^{3/2}$，或在五、六维达到超二次量级。要超过 (1)，至少要改变提升的函数族、原始样本与行的关系、参数规模随 $M$ 的变化、测试子集的密度假设等条件之一。这里的上界不控制原点表上其他重子集的凸包。也未断言不同二次提升逐个等价。

<a id="english"></a>

## English proof

On the rows of 1290 allow all polynomial coordinates of total degree at most two in $j/M,y$, including the squared height. The worst piercing number is still given by (1), uniformly in the coefficients even when they depend on $M$. This applies to all rows or just the discrete parameters and to maps injective on the sample and of maximal possible rank in the full quadratic space.

The lower bounds and the perturbation argument for the rank and injectivity requirements follow from 1290. Take all samples if $d\ge d_k$. For $r=k-t\ge1$, 1294 proves the critical upper bound. Assume (2) henceforth. Use the normalized subspaces of 1291 at $\eta=1/M$ and the exceptional sets of 1294 with threshold $a=1/4$. Choose $0<b<a$ by 1292, Lemma 2.

Pay $O(M)$ for the small denominator rows and take for each remaining parameter the first dyadic scale $L$ from one down to $\eta$ where both $g,s_{r+1}$ are above $a$. The finest failures cost $O(M^t)$ by 1294 and the radius-$\eta$ assertion of 1293. The first scale costs $O(M^t)$ directly. Each later successful scale has its parameters in $E_K(L)=\mathcal B_K(2L)$. Where $s_{r+2}>b$ use $O(L^{-t})$ small constant multiples of $L$ centered on the relevant part by 1294. The local estimate of 1293 with $j=r+2$ gives (3).

For the remaining part use the closed sets $A_K(L)$ of Section 2. These and the nested $E_K(L)$ satisfy the hypotheses of 1295. To exclude the sequence (3) there, suppose it exists and take limits of $D_i=(K_i)_{p_i,L_i}$ of fixed dimension. The limit $D$ satisfies (2), $g(D)\ge a$ and $s_{r+2}(D)\le b$. Both $G_D$ and $Z_D$ have dimension below $t$ by 1292. Yet each base point of a unit $t$-ball has bounded preimages $v_i$ with $p_i+L_i v_i\in E_{K_i}(l_i)$. The subspace at this last point and scale $2l_i$ equals $(D_i)_{v_i,2l_i/L_i}$. By 1291 every limit point of the $v_i$ belongs to $G_D\cup Z_D$ since the relative scale tends to zero. This contradicts dimension under projection.

Consequently $\sum_L L^t N_L(A_K(L))=O(1)$ by 1295. Subdivide the covering balls a bounded number of times and recenter on the sets. The local bound of 1293 with $j=r+1$ now costs $O(M^t)$ in total. This proves (1) for the designated tests. Arbitrary heavy convex sets on the same sample are outside the scope of the upper bound.
