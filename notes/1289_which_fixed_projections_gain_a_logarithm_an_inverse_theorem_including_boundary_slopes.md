# 1289　哪些固定投影能多出一个对数，包括斜率盒的边界情形

2026-12-24 UTC · 手册第 2 问 · [投影分类](1288_the_exact_dimension_law_for_all_affine_projections_of_rounded_hyperplane_tests.md#inverse) · [核的取等形式](1284_a_rank_locus_for_spaces_of_affine_gradients_and_its_equality_case.md#read) · [方差计数](1281_a_logarithmic_gain_from_the_one_missing_variance_in_rounded_hyperplanes.md#charge) · [English proof](#english)

<a id="main"></a>

## 1　充要条件

按 1288 固定 $k\ge2$，$1\le t<k$，$d=d_{t+1}-1$，$r=k-t$，$d_i=i(i+3)/2-1$，$0<\delta<1$。设 $\pi$ 是归一化坐标下一个**固定**的仿射映射，记指定测试族的横截数为 $\tau_\pi(M)$。参数可取整个 $P=[0,1]^k$，也可只取第一批 $M$ 个非负的 $1/M$ 倍数组成的网格。

**定理 1。** 下列三项合在一起等价于 $\tau_\pi(M)$ 不为 $O_\pi(M^t)$。成立时有 $\tau_\pi(M)=\Theta_\pi(M^t\log M)$，常数还可依赖 $k,\delta$。

1. 存在维数分别为 $t,r-1$ 的正交子空间 $T,J$，$e_0\in T$。取单位 $w$ 使 $T^\perp=J\oplus\mathbb R w$。存在 $p_*$ 使核为
$$
           K=\{(H,h):H=H^\top,\ H(T)\subseteq J,\ h-Hp_*\in J\}.   \tag{1}
$$
2. $F=(p_*+T)\cap P$ 有维数 $t$。
3. 对 $F$ 的一个相对内点 $q$，在 $w,-w$ 中有一个方向 $w'$ 使 $q+\epsilon w'\in P$ 对所有充分小的 $\epsilon>0$ 成立。

第三条等价于对每个相对内点成立。当 $F$ 在盒的内部有点时它自动满足。若 $F$ 被迫贴在几个边界上，方向符号可以不相容。

<a id="need"></a>

## 2　若不能沿缺少平方的方向离开

前两条的必要性见 [1288 第 4 节](1288_the_exact_dimension_law_for_all_affine_projections_of_rounded_hyperplane_tests.md#inverse)。以下假设这两条。固定 $q\in\operatorname{relint} F$，将 (1) 中的 $p_*$ 换成 $q$ 不改核，因为 $q-p_*\in T$。在 $q$ 处活跃的盒面恰为包含整个 $F$ 的面。对应坐标在 $T$ 的每个向量上为零。令 $\Gamma\subseteq T^\perp$ 为由这些活跃坐标给出的闭锥，取值在零面要求分量非负，在一面要求非正。对 $p\in P$，必有 $n=P_{T^\perp}(p-q)\in\Gamma$。这也解释了第三条与 $q$ 的选择无关。

若 $w,-w$ 都不在 $\Gamma$，则存在 $\kappa>0$ 使
$$
                    \|P_J n\|\ge\kappa\|n\|\qquad(n\in\Gamma),        \tag{2}
$$
因为单位球面上的闭锥部分紧。对 $n\ne0$，下式成立。
$$
                      \sigma_k(W_p)\ge c_\pi\|n\| .                 \tag{3}
$$
证明时给出 $W_p$ 的右逆。写 $p-q=x+n$，$x\in T$。取目标向量 $a+b$，$a\in T,b\in T^\perp$。

* 取 $B:J\to T$ 使 $B(P_J n)=-a$，可用秩一公式达到 $\|B\|\le\|a\|/(\kappa\|n\|)$。用 $B,B^\top$ 作对称矩阵 $H$ 的 $T,J$ 跨块，余项为零。令 $h=Hq+B^\top x$，则 $W_p(H,h)=a$。
* 在 $T^\perp$ 上取对称 $H$ 使 $Hn=-b$，范数至多 $3\|b\|/\|n\|$。可用
$$
         -\frac{bn^\top+nb^\top}{\|n\|^2}
                       +\frac{(b^\top n)nn^\top}{\|n\|^4}.
$$
在其余位置补零，取 $h=Hq$，即得 $b$。

两份选择都在 (1) 内，对目标线性，范数给出 (3)。

置 $\eta=1/M$。对 $\|n\|\le\eta$，用 $O(\eta^{-t})$ 个半径 $\eta$ 的参数球覆盖，因其沿 $T$ 有界、法向厚度 $O(\eta)$。对每个倍增档 $L<\|n\|\le2L,\ L\ge\eta$，同理取 $O_\pi(L^{-t})$ 个半径 $c_1 L$ 的球，中心在档内。用 (3) 和 [1287 引理 2](1287_a_local_piercing_bound_from_the_singular_values_of_the_lost_moments.md#local) 的全部 $k$ 个方向，每球只需常数个点。对 $t\ge1$，几何和为 $O_\pi(M^t)$。加上 [小分母例外](1286_uniform_thickness_of_normalized_moment_hulls_for_every_dense_sublist_of_a_rounded_graph.md#exception) 的线性项，证明第三条必要。

<a id="enough"></a>

## 3　反过来，允许斜向坐标和取整参数

设三条都成立，改 $w$ 的符号使其可用。在 $T$ 内选正交单位基 $e_0,v_1,\ldots,v_{t-1}$。存在常数 $\alpha>0$ 使
$$
      p'=q+\frac1M\left(b e_0+\sum_{i=1}^{t-1} a_i v_i+c w\right)
                          \in P                                  \tag{4}
$$
对 $0\le a_i,b,c\le\alpha M$ 全部成立。因为活跃的坐标只检查 $w$ 的符号，其余坐标有正余量。取 $a_i,b$ 为此范围的整数，$c$ 为其中的2 的非负整数次幂，即 $1,2,4,\ldots$。分别将 $p'$ 按坐标取相距至多 $1/M$ 的合法网格参数 $p$。若靠近盒面一，也可取 $(M-1)/M$。

对原横坐标编号 $j\in[M]_0^{k-1}$，把 $(0,j)$ 在 $v_i,w$ 及 $J$ 的正交单位基上分别写成 $X,Z,V'$。令 $u=(1,j/M)$，$Y=M(y-q^\top u)$。由 [1284 式 (6)](1284_a_rank_locus_for_spaces_of_affine_gradients_and_its_equality_case.md#read)，经过可逆仿射换元与尺度变换，保留的正是
$$
                    (X,Z,Y,XX^\top,XZ,XY,ZY).                      \tag{5}
$$
其中 $V'$ 不直接出现。由 (4) 及两次取整，真实记录上必有
$$
               Y=b+a\cdot X/M+cZ/M+e,\qquad |e|\le k+1.           \tag{6}
$$
不同参数可指到同一记录。以下全按 (4) 的参数记账。

固定刺点，所有表示给出 (5) 中各项的共同均值。以下核对 [1281](1281_a_logarithmic_gain_from_the_one_missing_variance_in_rounded_hyperplanes.md#res) 的计数在三个变化下仍成立。

* 每个 $a,c$ 的整数 $b$ 只有 $O_k(1)$ 种，取 (6) 的均值即可。设 $X$ 的协方差矩阵为 $V$，特征值为 $\sigma_i^2$，每个 $\sigma_i=O_k(M)$。固定 $c$ 后，从 $\operatorname{Cov}(X,Y)-c\operatorname{Cov}(X,Z)/M$ 在这些特征向量的分量，用 $|\operatorname{Cov}(v^\top X,e)|\le(k+1)\sigma_i$，得到至多 $C_k M^{t-1}/\prod_i(1+\sigma_i)$ 种 $a$。这里可先取 $\alpha\le1$。
* 要使沿斜轴的计数也成立，采用带单位惩罚的最小二乘。置
$$
  A=(V+I)^{-1}\operatorname{Cov}(X,Z),\qquad
  U=Z-\mathbb EZ-A^\top(X-\mathbb EX).
$$
即使 $V$ 奇异也有 $\operatorname{Cov}(X,U)=A$。写
$$
  S=\operatorname{Cov}(U,Z)=\mathbb E U^2+\|A\|^2,\qquad
  D=\operatorname{Cov}(U,Y).
$$
其中 $A,D$ 只依赖刺点。$S$ 可因表示改变，但 $0\le S\le\operatorname{Var}Z=O_k(M^2)$，上界由 $S=\operatorname{Var}Z-A^\top(V+I)A$ 得到。取 (6) 与 $U$ 的协方差，
$$
      |D-cS/M|\le (\|a\|/M)\|A\|+(k+1)\sqrt{\mathbb E U^2}
                     \le C_k\sqrt S.                              \tag{7}
$$
设 $c_0$ 是此刺点参与的最小 $c$。由 (7) 先得 $D\le C'_k c_0 M$，再用 $\sqrt S=O_k(M)$ 代回 (7) 得
$$
                \sqrt S\le B_c=C''_k M\sqrt{c_0/c}.
$$
因此 $\sum_c(1+B_c)=O_k(M)$。特别地 $\|A\|\le B_c$，这一步同时控制了剪切量。
* 沿 $X$ 的特征方向按 $\sqrt t\,\sigma_i$ 在均值两边标记，同时要求 $|U|\le\sqrt t\,B_c$。标准化平方和的期望至多 $t$，零方差方向在支撑上恒等于均值。因此每份被刺中测试都含标记。

<a id="lattice"></a>

## 4　旋转后对原格子计数

固定刺点与 $c$。在原来的每个标记整点 $j$ 上放单位半开立方体。旋转到 $(X,Z,V')$ 坐标后，这些立方体仍两两不交，体积均为一。它们的并集沿 $X$ 特征方向的宽度至多 $C_k(1+\sigma_i)$，沿 $V'$ 各坐标宽度至多 $C_k M$。把 $Z$ 换成 $U$ 不改体积。每个立方体内 $U$ 的变动至多 $C_k(1+\|A\|)\le C_k(1+B_c)$。于是标记数至多
$$
                   C_k M^{r-1}(1+B_c)\prod_i(1+\sigma_i).
$$
乘以固定 $c$ 时的 $(a,b)$ 数，再对 $c$ 求和，每个刺点共记至多 $C_k M^{k-1}$ 个位置，含记录重数。每份参数记录却至少要记 $(1-\delta)M^{k-1}$ 个位置，否则未标记的子集就给出漏网测试。共有 $\Omega_\pi(M^t\log M)$ 份参数记录，得到下界。上界见 1288。$\square$

<a id="english"></a>

## English proof

At the critical target dimension $d_{t+1}-1$, with $t<k$ and $r=k-t$, fix a projection of the normalized coordinates in 1288. Its piercing number fails to be $O_\pi(M^t)$ if and only if it satisfies the three conditions in Section 1. Equivalently, the kernel has form (1) for orthogonal subspaces $T,J$ of dimensions $t,r-1$ with $e_0\in T$, the section $F=(p_*+T)\cap[0,1]^k$ has dimension $t$, and one of the two unit directions $w$ of $T^\perp\cap J^\perp$ points into the cube, allowing tangency, at a relative interior point $q$ of $F$. In this case the order is $\Theta_\pi(M^t\log M)$ even for the discrete parameters. Constants can also depend on $k,\delta$.

The first two conditions are necessary by 1288. We may replace $p_*$ by $q$ in (1). The active faces at $q$ contain $F$ and their normals annihilate $T$. Thus every normal displacement $n=P_{T^\perp}(p-q)$ lies in the closed cone $\Gamma$ of displacements in $T^\perp$ respecting those faces. The cone is independent of the relative interior point chosen. If neither sign of $w$ lies in it, compactness gives (2). For $p-q=x+n$, $x\in T$, $n\ne0$, we give a right inverse of $W_p$ of norm $O_\pi(1/\|n\|)$. For a target $a\in T$, use the rank-one block $B:J\to T$ with $B(P_J n)=-a$, its transpose, and zeros elsewhere in $H$, and put $h=Hq+B^\top x$. For a target $b\in T^\perp$ use the symmetric operator displayed after (3) on $T^\perp$, extended by zero, with $h=Hq$. These choices belong to (1) and map to $a,b$, respectively.

For $\eta=1/M$ the tube $\|n\|\le\eta$ has a cover by $O(\eta^{-t})$ parameter balls of radius $\eta$. Each band $L<\|n\|\le2L$, $L=2^j\eta$, $j\ge0$, has a cover by $O_\pi(L^{-t})$ balls of radius $c_1L$ centered on the band. By (3) and 1287 with all $k$ directions each ball costs a constant number of piercing points outside the $O(M)$ cost of the exceptions in 1286. Summing gives the required $O_\pi(M^t)$.

Conversely take a feasible $w$, complete $e_0$ by an orthonormal basis $v_i$ in $T$, and use (4) with integers $a_i,b\in[0,\alpha M]$ and powers of two $1\le c\le\alpha M$. A sufficiently small fixed $\alpha>0$ works by the face conditions. Round each coordinate of this parameter to an allowed grid value within $1/M$. Count with multiplicities. Resolve $(0,j)$ into coordinates $X,Z,V'$ along the $v_i$, $w$ and a basis of $J$. Set $Y=M(y-q^\top u)$. By 1284 the retained coordinates are (5) up to affine equivalence and rescaling. The two roundings give (6).

All representations of a piercing point agree on the means of (5). For fixed $a,c$ the mean of (6) allows $O_k(1)$ values of $b$. Let $V=\operatorname{Cov}(X)$ have eigenvalues $\sigma_i^2$, with $\sigma_i=O_k(M)$. At fixed $c$ the vector $\operatorname{Cov}(X,Y)-c\operatorname{Cov}(X,Z)/M$ equals $Va/M$ up to errors at most $(k+1)\sigma_i$ in the eigenbasis. Each slope coordinate in that basis has range $O_k(M/(1+\sigma_i))$, using the original bounded box for small $\sigma_i$. Thickening by disjoint unit cubes gives at most $C_k M^{t-1}/\prod_i(1+\sigma_i)$ integer choices.

Use the regularized predictor $A=(V+I)^{-1}\operatorname{Cov}(X,Z)$ and residual $U=Z-\mathbb EZ-A^\top(X-\mathbb EX)$. Thus $\operatorname{Cov}(X,U)=A$ and $S=\operatorname{Cov}(U,Z)=\mathbb E U^2+\|A\|^2=\operatorname{Var}Z-A^\top(V+I)A$. Though $S$ may vary, $D=\operatorname{Cov}(U,Y)$ is fixed. Taking covariance in (6) gives (7). At the smallest participating slope $c_0$ this gives $D\le C_k c_0 M$. Since $\sqrt S=O_k(M)$, (7) now gives $\sqrt S\le B_c=C'_k M\sqrt{c_0/c}$ at every participating slope.

Mark labels within $\sqrt t\,\sigma_i$ of the mean along every eigenvector and satisfying $|U|\le\sqrt t\,B_c$. Every represented support contains one by the expectation of the sum of the standardized squares, with constant coordinates handled exactly. Place disjoint unit cubes at the marked original lattice points. In the rotated coordinates their union has widths $O_k(1+\sigma_i)$ along the eigenvectors and $O_k(M)$ along each axis of $J$. Replacing $Z$ by $U$ preserves volume and gives width $O_k(1+B_c)$ since $\|A\|\le B_c$. The mark count is at most $C_k M^{r-1}(1+B_c)\prod_i(1+\sigma_i)$. Multiply by the count of $(a,b)$ and use $\sum_c(1+B_c)=O_k(M)$ to get $O_k(M^{k-1})$ marks per piercing point across all rows. Each of the $\Omega_\pi(M^t\log M)$ rows needs at least $(1-\delta)M^{k-1}$ marks, since a dense unmarked sublist would be missed. This gives the lower bound and 1288 gives the upper bound.
