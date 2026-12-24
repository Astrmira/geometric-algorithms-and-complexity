# 1293　先消去高度平方，再把网格误差修到二次精度

2026-12-24 UTC · 手册第 2 问 · [两个尺度](1291_quadratic_lifts_with_a_squared_height_two_scales_and_two_exceptional_sets.md#ball) · [只需一次精度时](1287_a_local_piercing_bound_from_the_singular_values_of_the_lost_moments.md#local) · [English proof](#english)

<a id="main"></a>

## 1　局部费用

用 1291 的坐标。只考虑引理 1 中归一化后含半径 $\rho$ 球的测试。取 $\eta\le L\le1$，中心参数 $p_*$，令 $D=K_{p_*,L}$。固定 $a>0$，$1\le j\le k+1$。

**引理 1。** 若
$$
                   g(D)\ge a,\qquad s_j(D)\ge a,                 \tag{1}
$$
则所有 $\|p-p_*\|\le cL$ 的上述测试经原映射投影后总共只需
$$
                          O((L/\eta)^{k+1-j})                     \tag{2}
$$
个刺点。$c>0$ 和隐常数可以只依赖 $a,k,\rho$。对半径 $\eta$ 的参数球，不要求 (1)，只需常数个点。

<a id="solve"></a>

## 2　单位尺度上解一个固定大小的线性方程

作同余 $A_{p_*,L}$，把原映射改为先撤销同余再投影，其核即 $D$。写 $q=(p-p_*)/L$，$\lambda=\eta/L$。对矩
$R=\left(\begin{smallmatrix}S&v\\v^\top&z\end{smallmatrix}\right)$ 令
$$
 C_q(R)=(v-Sq,\ z-2q^\top v+q^\top S q).
$$
归一化时 $S$ 保持不变，将 $C_q$ 的两项分别除以 $\lambda,\lambda^2$。用固定有限网格选中心 $(S_*,e_*,f_*)$，第一块 $(S_*)_{00}=1$，使三块与所含球心的 Frobenius 总距离至多 $\rho/4$。中心及网格的范数均有界。对每一组候选，准备
$$
           R_*=\begin{pmatrix}S_*&\lambda e_*\\
                          \lambda e_*^\top&\lambda^2 f_*\end{pmatrix}.
$$

由 (1)，在 $D$ 上取单位 $H_0$ 使其末对角项至少为 $a$。在 $s_j$ 对应的前 $j$ 个右奇异方向中，取末对角项为零的一个 $(j-1)$ 维子空间 $V$。$C_0(V)=U\times\{0\}$，其中 $\dim U=j-1$，$V$ 到 $U$ 的最小奇异值至少 $a/\sqrt2$。$j=1$ 时取零空间。记
$$
              I(w)=\begin{pmatrix}0&w\\w^\top&0\end{pmatrix}.
$$
用变量 $H\in V+\mathbb R H_0$，$w\in U^\perp$，解
$$
             C_q(H+I(w))= C_0(R_*)-C_q(R_*).                     \tag{3}
$$
在 $q=0$ 时左侧算子有有界逆。先用 $H_0$ 解最后一项，再把余下目标分到 $U,U^\perp$，分别用 $V$ 和 $w$ 解。由连续扰动，对充分小的 $\|q\|\le c$，逆范数仍有只依赖 $a,k$ 的上界。右侧是 $O(\|q\|)$，可使 $\|H\|\le\rho/8,\ \|w\|\le1$。

<a id="repair"></a>

## 3　网格点和精确回调

在 $U^\perp$ 单位球中取半径 $\gamma\lambda$ 的网格，取每个 $w'$ 对应的 $R_*+I(w')$ 的投影为刺点。数量如 (2)。若 $\|w'-w\|\le\gamma\lambda$，最后一项的误差是 $-2q^\top(w'-w)$，其大小一般只有一次精度。取
$$
             \xi=\frac{2q^\top(w'-w)}{(C_q(H_0))_{\rm last}}.
$$
缩小 $c$ 可使分母至少为 $a/2$。因此 $|\xi|\le C_a\gamma\lambda$。取
$$
             R_*+I(w')+H+\xi H_0.
$$
它与预选刺点的原像相差核元。由 (3)，$C_q$ 的末项现与 $\lambda^2 f_*$ 完全相等。首项误差至多 $C_{a,k}\gamma\lambda$，水平块误差至多 $\rho/8+C_a\gamma\lambda$。取固定充分小的 $\gamma>0$，归一化后它在测试所含的球中。这证明 (2)。

最后若 $L=\eta$，则 $\lambda=1$，$\|q\|\le1$。单位尺度下归一化同余及其逆范数均有界，故每份测试本身在共同的有界区域内含定半径球。取固定网格再投影即可。$\square$

<a id="english"></a>

## English proof

Use 1291 and restrict to tests containing the normalized balls there. For $\eta\le L\le1$ put $D=K_{p_*,L}$. If $g(D),s_j(D)\ge a>0$ for $1\le j\le k+1$, a parameter ball of radius $cL$ about $p_*$ costs $O((L/\eta)^{k+1-j})$ points for sufficiently small $c=c(a,k,\rho)>0$. A ball of radius $\eta$ costs a constant without any subspace conditions.

Apply the congruence at $p_*,L$, composing the projection with its inverse. Put $q=(p-p_*)/L$, $\lambda=\eta/L$. For blocks $(S,v,z)$ use $C_q=(v-Sq,z-2q^\top v+q^\top S q)$. Normalization keeps $S$ and divides the two components of $C_q$ by $\lambda,\lambda^2$. Choose a fixed finite mesh approximating the possible centers within $\rho/4$, giving matrices $R_*$ with blocks $(S_*,\lambda e_*,\lambda^2 f_*)$.

Take a unit $H_0\in D$ with final diagonal entry at least $a$. In the leading $j$ right singular directions for the reading of 1291 choose a $(j-1)$-space $V$ on which that entry is zero. Then $C_0$ maps $V$ onto $U\times\{0\}$ with least singular value at least $a/\sqrt2$, where $\dim U=j-1$. Use the zero space for $j=1$. Write $I(w)$ for the matrix with just mixed entries $w,w^\top$. Solve (3) with $H\in V+\mathbb R H_0$, $w\in U^\perp$. At $q=0$ the operator has bounded inverse by first using $H_0$ for the last entry, then splitting the remaining vector into $U$ and $U^\perp$. The inverse stays bounded for small $q$, and the right side is $O(\|q\|)$. Thus $\|H\|\le\rho/8$, $\|w\|\le1$ for a sufficiently small parameter ball.

Use the projected images of $R_*+I(w')$ at a mesh of radius $\gamma\lambda$ in the unit ball of $U^\perp$. Rounding $w$ to $w'$ creates a last-entry error $-2q^\top(w'-w)$, potentially larger than quadratic accuracy. Add the kernel element $H+\xi H_0$ to the proposed representative with $\xi$ as in Section 3. The denominator is at least $a/2$ for small $q$, so $|\xi|=O_a(\gamma\lambda)$. This restores the last component exactly. The mixed error is $O_{a,k}(\gamma\lambda)$ and the change in the horizontal block is at most $\rho/8+O_a(\gamma\lambda)$. For small fixed $\gamma$ the normalized point belongs to the ball. The mesh dimension is $k+1-j$, as required. At $L=\eta$ and $\|q\|\le1$ both the congruence and its inverse are uniformly bounded, so a constant mesh suffices directly.
