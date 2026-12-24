# 1300　取整超平面的所有定次分片有理提升，最坏横截数的完整维数分类

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [下界](1290_piercing_affine_projections_of_rounded_hyperplanes.md#english) · [跨尺度引理](1295_packing_moving_semialgebraic_graphs_by_excluding_a_smaller_scale_projected_ball.md#main) · [多项式维数](1297_exceptional_linear_factors_in_an_arbitrary_linear_system_of_forms.md#main) · [横向限制](1298_restricting_forms_at_a_regular_direction_forces_an_extra_dimension.md#main) · [局部网格](1299_local_piercing_for_bounded_degree_rational_maps_via_a_full_dimensional_cone.md#local) · [English proof](#english)

<a id="main"></a>

## 1　定理

固定整数 $k\ge2,d\ge1,h\ge2,m\ge1$ 和 $0<\delta<1$。$[M]_0=\{0,\ldots,M-1\}$。在样本
$$
        j\in[M]_0^{k-1},\quad u=(1,j/M),\qquad y\in[kM]_0/M
$$
上取任意映射 $\Phi$ 到 $\mathbb R^d$，可随 $M$ 变化。要求有至多 $m$ 片，每片的坐标为 $(j/M,y)$ 的实多项式之商，分子分母总次数分别至多 $h$，分母只须在所属片上非零。分片是样本的任意划分，甚至不要求有界描述复杂度。

每个 $p\in[0,1]^k$ 确定一行 $y=\lfloor M p^\top u\rfloor/M$。指定测试为该行任意至少 $\delta M^{k-1}$ 个位置的像凸包，取全部行。记 $\tau_\Phi(M)$ 为刺穿测试的最少点数。也可只用参数 $p\in[M]_0^k/M$。

**定理 1。** 记 $d_i=i(i+3)/2-1$，$t=\max\{i\le k:d_i\le d\}$。在以上两种参数范围中，均有
$$
 \sup_\Phi\tau_\Phi(M)=
 \begin{cases}
    \Theta_{k,h,m,\delta}(M^t\log M),&t<k,\ d=d_{t+1}-1,\\
    \Theta_{k,h,m,\delta}(M^t),&\text{其余情形}.
 \end{cases}                                                       \tag{1}
$$
允许系数任意大、任意接近退化，分母也无须远离零。下界只需单片二次多项式，且可令样本像互异。

这把 [1296 的二次分类](1296_the_sharp_dimension_law_survives_all_quadratic_lifts_of_rounded_hyperplanes.md#main) 推广到任意固定次数。上界只针对指定取整测试，不对任意重子集的凸包作上界断言。次数或分片数随 $M$ 无界时也不在定理中。

<a id="normalize"></a>

## 2　把例外阈值放到多项式空间中

**证明。** 下界见 1290。若 $d\ge d_k$ 取全部样本。否则 $t<k$。先固定一个分片并通分。所有分子和公分母的次数至多 $H=dh$，用常数变量齐次化到 $H$ 次。取包含它们的 $n=d+1$ 维齐次多项式空间 $V$，如有线性相关任意补足。由于 $H\ge2$，环境空间至少有 $d_k+2$ 维，足够补足。按 [1299 观察 1](1299_local_piercing_for_bounded_degree_rational_maps_via_a_full_dimensional_cone.md#main)，每份测试先选同片同号的至少 $\delta/(2m)$ 比例位置，只需在每个分片的 $V^*$ 内刺穿相应的截断锥。甚至可在整张行表的这一密度上取全部截断锥。下文用 $g,s_j,V(p,L)$ 表示 1299 的读数、缩放空间。

写 $\eta=1/M,\ j_0=n-t,\ a=1/4$。注意 $j_0\ge1$。取闭例外族
$$
          \mathcal B_V(L)=\{p\in P:\min(g(V(p,L)),s_{j_0}(V(p,L)))\le a\},
             \qquad P=[0,1]^k .
$$
小分母行由 1299 引理 2 先用 $O(M)$ 点处理。这里的 $\mathcal B_V$ 与分母算术条件无关。全部读数对 $V,p,L$ 在 $L>0$ 处连续且为半代数函数。

从尺度 $l$ 改为 $L\ge l$ 时，$Y$ 次数为 $i$ 的系数层乘 $(L/l)^i$。对 $s_j$ 用零层与其余层之比，对 $g$ 用前两层与更高层之比。任一向量的前者和后者均不增，且只要分母非零，都缩小为至多原来的 $l/L$ 倍。由极小极大公式，两项读数随 $L$ 非增，若某项在 $l$ 时至多 $a$，则在 $L$ 时至多
$$
                              \frac{a}{\sqrt{1-a^2}}\frac lL .     \tag{2}
$$
这里对 $s_j$ 是在余维至多 $j-1$ 的子空间上用比值，对 $g$ 只需要一个向量。因此 $\mathcal B_V(L)$ 随 $L$ 扩大。

在尺度一，写 $\ell_p=Y-p^\top X$。则
$$
       g(V(p,1))=0\iff[\ell_p]\in G_V,\qquad
       s_{j_0}(V(p,1))=0\iff\dim V_{\ell_p}\ge t+1 .              \tag{3}
$$
因为前两层同时为零即被 $Y^2$ 整除，零层为零即被 $Y$ 整除。故若 $V_i\to V$，$p_i\to p$ 且 $\min(g,s_{j_0})$ 在 $V_i(p_i,l_i)$ 上至多 $a$，$l_i\to0$，则 $[\ell_p]\in E_t(V)$。

<a id="cover"></a>

## 3　覆盖及第一轮求和

由 $n=d+1\le d_{t+1}$ 和 [1297 定理 1](1297_exceptional_linear_factors_in_an_arbitrary_linear_system_of_forms.md#main)，$\dim E_t(V)\le t$。于是对 $0<L\le u_0\le1$，任意中心 $p_*$，
$$
          N_L(\mathcal B_V(2L)\cap\overline B(p_*,u_0))
                               \le C(u_0/L)^t .                    \tag{4}
$$
这里 $N_L$ 为半径 $L$ 的最小覆盖球数。详细地，用 [1294 第 2 节](1294_a_uniform_covering_bound_for_the_two_quadratic_exceptions.md#graph) 的分片。在每张维数 $b>t$、底导数有界的图上，不能有半径 $u_i$ 的底球满足 $u_i/L_i\to\infty$。否则在中心的图上点 $p_i$ 处放大，取 $V_i(p_i,u_i)$ 的极限 $W$。对每个单位底球内点，放大图上对应点 $q_i$ 有界。因
$$
            V_i(p_i+u_i q_i,2L_i)=
                         \big(V_i(p_i,u_i)\big)(q_i,2L_i/u_i)
$$
及 (2)、(3)，每个聚点 $q$ 都满足 $[\ell_q]\in E_t(W)$，与其维数矛盾。于是可向低维边缘移动 $O(L)$，反复至维数至多 $t$，每次都在同一闭集内。由 [1285 第 2 节](1285_uniform_linear_scale_coverings_of_the_small_singular_value_sets.md#cells) 得到整盒界。再在中心 $p_*$ 以 $u_0$ 缩放即得 (4)，放大后在一个固定有界盒内应用同一证明。

从 $L=1$ 起逐次减半，止于最后一个 $L\ge\eta$。选择两项读数都大于 $a$ 的首档。始终未成功的参数由最细尺度的 (4) 及 1299 引理 3 用 $O(M^t)$ 点。首档即成功者同样只用 $O(M^t)$ 点。其他成功参数属于 $\mathcal B_V(2L)$，需 $O(L^{-t})$ 个充分小常数乘 $L$ 的球，球心可选在成功者中。用 1299 引理 3 中的 $j=j_0$，每球 $O((L/\eta)^t)$ 点，得到所有维数中 $O(M^t\log M)$ 的上界，已处理 $d=d_{t+1}-1$。

<a id="sum"></a>

## 4　非临界时消掉对数

设 $n\le d_{t+1}-1$。令 $E_V(L)=\mathcal B_V(2L)$，并取
$$
 A_{V,b}(L)=\{p\in E_V(L):g(V(p,L)),s_{j_0}(V(p,L))\ge a,\
                              s_{j_0+1}(V(p,L))\le b\}.
$$
这里 $0<b<a$。两族闭、有界、半代数，(4) 给出 [1295 引理 1](1295_packing_moving_semialgebraic_graphs_by_excluding_a_smaller_scale_projected_ball.md#main) 的局部条件。

**断言。** 存在固定 $b>0$，使
$$
              \sup_V\sum_{L=1,1/2,\ldots} L^t N_L(A_{V,b}(L))
                                       <\infty .                  \tag{5}
$$
否则取 $b_i\to0$ 及相应的 $V_i$，令和趋于无穷。用 [1298 引理 2](1298_restricting_forms_at_a_regular_direction_forces_an_extra_dimension.md#threshold) 和 1295，沿子列存在 $p_i\in A_{V_i,b_i}(L_i)$，$L_i\to0$，$l_i/L_i\to0$，使 $E_{V_i}(l_i)$ 减去 $p_i$ 再除以 $L_i$ 后，在一个固定球内投影包含 $t$ 维单位开球。取 $W_i=V_i(p_i,L_i)\to W$。由定义
$$
                   g(W),s_{j_0}(W)\ge a,\qquad s_{j_0+1}(W)=0.
$$
即 $[Y]\notin E_t(W)$ 且 $\dim W_Y=t$。对上述投影球每个底点取有界原像 $q_i$。由于 $W_i(q_i,2l_i/L_i)=V_i(p_i+L_i q_i,2l_i)$，其每个聚点 $q$ 满足 $[\ell_q]\in E_t(W)$。故 $\dim E_t(W)\ge t$。由 [1298 定理 1](1298_restricting_forms_at_a_regular_direction_forces_an_extra_dimension.md#main) 得 $\dim W\ge d_{t+1}$，与 $n\le d_{t+1}-1$ 矛盾。

对 (5) 中的部分仍取 $j=j_0$，费用 $O(\eta^{-t})$。其余成功参数可取 $j=j_0+1$，总费用
$$
        O\left(\sum_{L\ge\eta}L^{-t}(L/\eta)^{t-1}\right)
                                        =O(\eta^{-t}).
$$
每次按所用读数要求细分覆盖球并在相应集合内重新取中心即可。最后对至多 $m$ 片取并，按 1299 式 (1) 回到目标空间，得到 (1)。$\square$

<a id="english"></a>

## English proof

Fix $k\ge2,d\ge1,h\ge2,m\ge1$ and $0<\delta<1$. Use the samples and rounded hyperplane tests of 1290. Allow arbitrary partitions of the finite sample into at most $m$ pieces, and on each piece arbitrary rational coordinates of numerator and denominator degrees at most $h$, with nonvanishing denominators there. Coefficients and partitions may depend on $M$. The worst piercing number is exactly of the orders (1), for the full cube or the discrete parameters. Only the designated tests are considered.

The lower bounds use a single quadratic polynomial map by 1290. For $d\ge d_k$ use all samples. Otherwise put $t=\max\{i\le k:d_i\le d\}$, $d_i=i(i+3)/2-1$. Clear denominators separately on each piece and homogenize to degree $H=dh$ using $X_0=1$. Extend the numerators and denominator to an $n=d+1$ dimensional space $V$ of forms. There is room because $H\ge2$ and $d<d_k$. By 1299 it suffices to pierce the truncated evaluation cones on all sublists of density $\delta/(2m)$ for each such space. First pay $O(M)$ for the simultaneous small denominator rows in the sense of 1286.

Use the readings of 1299 with $j_0=n-t$ and $a=1/4$. Let $\mathcal B_V(L)$ consist of the parameters in the cube where at least one of $g,s_{j_0}$ on $V(p,L)$ is at most $a$. Increasing $l$ to $L$ multiplies the coefficients of height degree $i$ by $(L/l)^i$. The ratio of degree zero to the higher layers and that of degrees at most one to the higher layers both decrease by a factor at least $L/l$ when finite. The min-max formula on subspaces of codimension at most $j_0-1$ for $s_{j_0}$, and on a single direction for $g$, gives (2) and nesting. At scale one their zero conditions are exactly (3) for $\ell_p=Y-p^\top X$. Hence limits of exceptional parameters at vanishing scale belong to the exceptional set of the limiting space in 1297.

By 1297 that set has dimension at most $t$ since $n\le d_{t+1}$. The argument of 1294 gives (4). Indeed, a graph of dimension above $t$ with bounded base derivatives cannot have base balls of radius $u_i$ with $u_i/L_i\to\infty$. Above their centers $p_i$ take the limit of $V_i(p_i,u_i)$. The bounded rescaled graph points over every point of the unit base ball have limit points in the exceptional set of that limit by the composition rule and (2) at relative scales $2L_i/u_i$. This violates dimension. Moving high-dimensional graphs to their lower-dimensional frontiers within $O(L)$ gives the whole-box bound. Rescaling again at the specified center gives the local bound (4).

Take the first dyadic scale $L$ from one down to $\eta=1/M$ where both readings exceed $a$. Finest failures and initial successes cost $O(M^t)$ by (4) and 1299. On each later successful scale the parameters lie in $E_V(L)=\mathcal B_V(2L)$. Cover by $O(L^{-t})$ small constant multiples of $L$ centered on the relevant parameters. Each costs $O((L/\eta)^t)$ by 1299 with $j=j_0$. This proves the critical bound.

Now assume $n\le d_{t+1}-1$. Use the closed sets $A_{V,b}(L)$ of Section 4. There is some fixed $0<b<a$ with (5). Otherwise take $b_i\to0$ and spaces with sums tending to infinity. By 1295 and its sequential form in 1298 there are $p_i\in A_{V_i,b_i}(L_i)$ with $L_i\to0$, $l_i/L_i\to0$ such that the $l_i$ sets $E_{V_i}(l_i)$ translated by $-p_i$ and scaled by $1/L_i$ project inside a fixed ball onto a unit $t$-ball. Pass to a limit $V_i(p_i,L_i)\to W$. We have $g(W),s_{j_0}(W)\ge a$ and $s_{j_0+1}(W)=0$. Thus $[Y]\notin E_t(W)$ and $\dim W_Y=t$. For each base point the bounded rescaled witnesses have limit points $q$ satisfying $[\ell_q]\in E_t(W)$ by (2) at relative scales $2l_i/L_i$. Consequently $\dim E_t(W)\ge t$. The restriction theorem of 1298 forces $\dim W\ge d_{t+1}$, a contradiction.

Use $j=j_0$ on the summable part (5). On the other successes use $j=j_0+1$ in 1299. Their total cost is $O(\sum_{L\ge\eta}L^{-t}(L/\eta)^{t-1})=O(M^t)$ over dyadic scales. Combining the pieces and dehomogenizing as in 1299 proves (1).
