# 1299　有理函数坐标的局部刺穿，分母可变号且不要求有一致下界

2026-12-24 UTC · 手册第 2 问 · [取整后的联合分布](1286_uniform_thickness_of_normalized_moment_hulls_for_every_dense_sublist_of_a_rounded_graph.md#regular) · [齐次多项式空间](1297_exceptional_linear_factors_in_an_arbitrary_linear_system_of_forms.md#main) · [English proof](#english)

<a id="main"></a>

## 1　用齐次坐标作一次转换

固定 $k\ge2,\ h\ge2$。记 $X=(X_0,\ldots,X_{k-1})$，另有变量 $Y$。设 $\mathcal P_h$ 是这些变量的 $h$ 次实齐次式空间，各单项式作正交单位基。其对偶以相同基度量。取 $V\subseteq\mathcal P_h$，$\dim V=n$。在 $u=(1,j/M)$ 和高度 $y$ 处记单项式求值为 $\operatorname{ev}(u,y)\in\mathcal P_h^*$。令 $D,F_1,\ldots,F_d\in V$，在用到的样本上取
$$
            \Phi(u,y)=(F_1(u,y),\ldots,F_d(u,y))/D(u,y).
$$
$D$ 只须在用到的样本上非零。常数和低次项用 $X_0$ 补足次数。写 $\eta=1/M$，用 [1291 的取整行](1291_quadratic_lifts_with_a_squared_height_two_scales_and_two_exceptional_sets.md#main)。

给一行内一批位置 $I$，令
$$
 \mathcal C_I=\left\{\sum_{j\in I} a_j\operatorname{ev}(u_j,y_j):
                    a_j\ge0,\quad 1/2\le\sum a_j\le 3/2\right\}.
$$
**观察 1。** 若 $I$ 上 $D$ 同号，则任意 $z\in\mathcal C_I|_V$ 都满足 $z(D)\ne0$，且
$$
               (z(F_1),\ldots,z(F_d))/z(D)
                     \in\operatorname{conv}\Phi(I).              \tag{1}
$$
取权 $a_j D(u_j,y_j)/z(D)$ 即可。因此只需在 $V^*$ 中用有限点刺中这些截断的锥。分母异号时先选同号的半数。若有常数个分片，每个分片的公式固定但分片规则任意，可同时先选一片及一个符号。每片独立用自己的点集。所有未产生合法分母的候选点删去即可。

<a id="ball"></a>

## 2　为什么可用满维球

对参数 $p$ 及尺度 $L>0$，写
$$
 T_{p,L}F=F(X,p^\top X+L Y),\qquad V(p,L)=T_{p,L} V .
$$
于是 $T_{q,l} T_{p,L}=T_{p+Lq,Ll}$。在取整行中写 $e=(y-p^\top u)/\eta$。在 $(u,e)$ 上构造的截断锥经 $T_{p,\eta}^*$ 回到 $\mathcal C_I$。

**引理 2。** 固定 $\delta>0$。除 [1286 式 (1)](1286_uniform_thickness_of_normalized_moment_hulls_for_every_dense_sublist_of_a_rounded_graph.md#main) 对某个固定界 $B$ 的小分母行外，每行任意 $|I|\ge\delta M^{k-1}$ 的 $(u,e)$ 截断锥在 $\mathcal P_h^*$ 内含一个半径 $\rho>0$ 的满维球。中心范数有界。全部小分母例外在 $V^*$ 中只需 $O_{k,h,\delta}(M)$ 个点。

**证明。** 取反例序列使 $B\to\infty,\rho\to0$。由 1286 的等分布论证，$(j/M,e)$ 的全表经验分布趋于积体积。选中位置按原质量取极限仍有质量至少 $\delta$，且受体积控制。令 $X_0=1$ 后，$h$ 次齐次单项式变成全部次数至多 $h$ 的互异单项式。没有非零多项式在正体积集上为零。故可从像支撑选一组**线性基**。取该基向量的严格正组合，系数和为一。在小邻域任选各一个向量，所得可逆矩阵的逆一致有界。允许系数和从 $1/2$ 到 $3/2$ 变化，故这些组合都覆盖一个共同正半径球。每个邻域最终均有选中点，矛盾。

对例外行按 1286 第 3 节分为 $O_{k,h,\delta}(M)$ 张候选表，某表含该子集的固定正比例位置。在每张表上 $y$ 是 $u$ 的线性函数。对水平齐次单项式在 $X$ 上用刚才的截断锥论证，任何占全格固定正比例的位置都给出有界区域中的定半径球，对充分大 $M$ 成立。因此每张表先在水平单项式空间放常数网格，再按该表的线性函数代入并映到 $V^*$。即使代入后秩下降，原命中关系仍保留。有限个小 $M$ 取全部求值。$\square$

<a id="local"></a>

## 3　零阶强方向，一阶弱方向

用 $P_0,P_{\le1}$ 分别投到 $Y$ 次数为零、至多一的单项式。对 $n$ 维子空间 $W$ 记
$$
        s_j(W)=\sigma_j(P_0|_W),\qquad
        g(W)=\sigma_n(P_{\le1}|_W).
$$
以下按定义域补零。$s_j$ 是从大到小的第 $j$ 个，$g$ 是第二种映射的最小奇异值。这里使用的是多项式空间上的投影，不沿用 1291 的矩空间记号。

**引理 3。** 设 $\eta\le L\le1$，$W=V(p_*,L)$ 满足
$$
                     g(W),s_j(W)\ge a>0,\qquad 1\le j\le n.
$$
则对所有 $\|p-p_*\|\le c L$ 的非例外行，上述重子集的截断锥在 $V^*$ 上只需
$$
                             O((L/\eta)^{n-j})                    \tag{2}
$$
个点。常数及 $c>0$ 只依赖 $k,h,\delta,a$。对半径 $\eta$ 的参数球不需奇异值条件，只要常数个点。

**证明。** 通过 $T_{p_*,L}|_V$ 的对偶先在 $W^*$ 中找点。置 $q=(p-p_*)/L,\ \lambda=\eta/L$，要刺中的集合包含引理 2 的球经
$$
                  B^*=(T_{q,\lambda}|_W)^*:\mathcal P_h^*\to W^*
$$
所得的像。把 $W$ 和 $W^*$ 用内积识别。令 $U\subseteq W$ 为 $P_0|_W$ 的前 $j$ 个右奇异方向。因 $T_{q,\lambda}$ 是先作 $T_{q,1}$ 再用 $\lambda^i$ 乘 $Y$ 次数为 $i$ 的层，且 $T_{q,1}$ 在小 $q$ 时一致接近恒等，有
$$
       \|Bw\|\ge (a/2)\|w\|\quad(w\in U),\qquad
       \|Bw\|\ge (a\lambda/2)\|w\|\quad(w\in W).
$$
此外 $\|B\|$ 一致有界。

全部像球中心在一个固定有界球中。在 $U$ 方向取足够小的固定半径网格。对任何球心 $z$，将 $B^*z$ 的 $U$ 分量移到网格上只需把 $z$ 移动至多 $\rho/4$，因为 $P_U B^*=(B|_U)^*$ 的右逆范数至多 $2/a$。在这个新中心周围仍有半径 $\rho/2$ 的原像球可用。其像含半径 $\rho a\lambda/4$ 的满维球。故只需在 $U^\perp\cap W$ 方向搭配半径 $\rho a\lambda/4$ 的网格，得到 (2)。网格在两方均覆盖足够大的固定有界球，且对同一参数球中所有行通用。

当 $L=\eta$ 时 $\lambda=1$，在 $\|q\|\le1$ 上 $T_{q,1}^{-1}$ 一致有界，全维常数网格即可。$\square$

<a id="english"></a>

## English proof

Let $\mathcal P_h$ be the space of homogeneous forms in the horizontal variables $X$ and one height variable $Y$, with its monomials orthonormal. Homogenize with $X_0=1$. Use an $n$-dimensional subspace $V$ containing all numerators $F_i$ and the common denominator $D$. On each selected set $I$ use the truncated cone of nonnegative combinations of evaluations with coefficient sum in $[1/2,3/2]$. If $D$ has one nonzero sign on $I$, each point of its restriction to $V$ gives a point in the desired convex hull by (1), with weights $a_jD(u_j,y_j)/z(D)$. Taking a single piece and sign first reduces density by at most twice the number of pieces. Points with zero denominator are discarded.

Write $T_{p,L}F=F(X,p^\top X+L Y)$ and $V(p,L)=T_{p,L}V$. The composition rule is $T_{q,l}T_{p,L}=T_{p+Lq,Ll}$. At resolution $\eta=1/M$, use $e=(y-p^\top u)/\eta$. The truncated cone of the normalized evaluations at $(u,e)$ maps back under $T_{p,\eta}^*$. Except for the simultaneous bounded denominator condition of 1286, every subset of a fixed positive density has a normalized truncated cone containing a full ball of fixed positive radius $\rho$. Indeed, in a counterexample sequence with the denominator cutoff tending to infinity and $\rho\to0$, the same equidistribution proof as 1286 gives a selected limit of positive mass dominated by volume. The homogeneous monomials become all distinct monomials through degree $h$ upon setting $X_0=1$. The image support therefore contains a linear basis. The sum constraint has slack around a positive combination with sum one. Nearby bases give a common ball by bounded inverses. This is a contradiction. For the $O(M)$ exceptional lists from 1286, the height is affine, so a constant mesh in the horizontal monomial space, mapped separately for each list, works by the horizontal version of the same proof. Bounded $M$ can use all evaluations.

Write $P_0,P_{\le1}$ for projection to height degrees zero and at most one, and $s_j(W)=\sigma_j(P_0|_W)$, $g(W)=\sigma_n(P_{\le1}|_W)$ with zeros appended. If $W=V(p_*,L)$ satisfies $g(W),s_j(W)\ge a>0$, all nonexceptional parameters within $cL$ of $p_*$ cost $O((L/\eta)^{n-j})$ points at $\eta\le L\le1$. Work in $W^*$ before mapping back to $V^*$. Let $q=(p-p_*)/L$, $\lambda=\eta/L$, $B=T_{q,\lambda}|_W$ and let $U$ be the leading $j$ right singular space of $P_0|_W$. The relevant sets contain the images under $B^*$ of the normalized balls above. Since $T_{q,1}$ is uniformly close to identity for small $q$ and the layer of height degree $i$ is then scaled by $\lambda^i$, the least singular values of $B|_U$ and $B$ are at least $a/2$ and $a\lambda/2$, respectively.

Identify $W$ with $W^*$. Move each image center to a constant mesh in its $U$ coordinates by moving its preimage by at most $\rho/4$, using a right inverse of $P_U B^*$ of norm at most $2/a$. A remaining preimage ball of radius $\rho/2$ maps onto a set containing a ball of radius $\rho a\lambda/4$. Thus a mesh at this last radius in the complementary $n-j$ directions suffices. All centers are uniformly bounded in these coordinates. At $L=\eta$ and $\|q\|\le1$, the inverse of $T_{q,1}$ is uniformly bounded, giving constant cost without the singular value assumptions.
