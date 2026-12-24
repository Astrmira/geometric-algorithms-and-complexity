# 1291　任意二次提升也允许高度平方，两个尺度和两种例外

2026-12-24 UTC · 手册第 2 问 · [少一个高度平方的分类](1290_piercing_affine_projections_of_rounded_hyperplanes.md#english) · [归一化](1286_uniform_thickness_of_normalized_moment_hulls_for_every_dense_sublist_of_a_rounded_graph.md#main) · [English proof](#english)

<a id="main"></a>

## 1　问题

记 $[M]_0=\{0,\ldots,M-1\}$，$\eta=M^{-1}$。固定 $k\ge2$，用
$$
      j\in[M]_0^{k-1},\quad u=(1,j/M),\quad y\in[kM]_0/M.
$$
参数 $p\in P=[0,1]^k$ 给出行 $y=\eta\lfloor Mp^\top u\rfloor$。指定测试为每行任意至少 $\delta M^{k-1}$ 个位置的像凸包，$0<\delta<1$ 固定。像坐标这次允许为 $(j/M,y)$ 的任意总次数至多二的实多项式。它们同时用于整张表，系数可随 $M$ 变化。由下列完整矩的任意仿射映射 $\pi$ 得到所有这种取法。
$$
             Q=\binom{u}{y}\binom{u}{y}^{\!\top}.
$$
下方 $\binom{u}{y}$ 均指上下拼接向量。写 $e_0$ 为常数坐标，$e_y$ 为末坐标，$N=k+1$，$d_i=i(i+3)/2-1$。矩空间的差空间为
$$
       \mathcal V=\{H=H^\top\in\mathbb R^{N\times N}:H_{00}=0\}.
$$
$\dim\mathcal V=d_k+1$。用 Frobenius 内积。设 $K=\ker\pi_{\rm lin}\subseteq\mathcal V$。下文 $d$ 为目标维数，$t=\max\{i\le k:d_i\le d\}$。需要解释为何比 [1290](1290_piercing_affine_projections_of_rounded_hyperplanes.md#english) 多一个高度平方也不增加最坏幂次。

<a id="ball"></a>

## 2　归一化与局部坐标

对 $L>0$ 用
$$
 A_{p,L}=\begin{pmatrix}I&0\\-p^\top/L&1/L\end{pmatrix},\qquad
 K_{p,L}=A_{p,L}K A_{p,L}^\top .
$$
记 $n(p)=(-p,1)$ 为列向量。这一可逆同余变换满足
$$
              (K_{p,L})_{q,l}=K_{p+Lq,Ll}.                         \tag{1}
$$
它始终保留 $H_{00}=0$。在局部参数坐标 $q$ 中，行上高度变成 $q^\top u+(\eta/L)e$，$-1<e\le0$。

**引理 1。** 除了 [1286 的式 (1)](1286_uniform_thickness_of_normalized_moment_hulls_for_every_dense_sublist_of_a_rounded_graph.md#main) 中某一固定小分母条件的行，每份投影前测试经过 $Q\mapsto A_{p,\eta} Q A_{p,\eta}^\top$ 后都含半径 $\rho>0$ 的球。球在 $Q_{00}=1$ 的对称仿射空间内，中心有界。所有例外合计可用 $O_{k,\delta}(M)$ 点刺穿。两个常数都与 $\pi$ 无关。

**证明。** 由 1286 第 2 节，若小分母界趋于无穷而例外条件仍不成立，$(j/M,e)$ 联合分布趋于积体积。任意重子表按原质量取弱极限，质量至少为 $\delta$，且受体积控制。此处增加的单项式正是 $e^2$。全部不重复单项式仍线性无关，故像支撑内的仿射基及其小邻域给出统一正半径球，详见 1286 的反证。小分母行按 1286 第 3 节分成 $O(M)$ 张候选表。每张表上高度是 $u$ 的线性函数，故增加的 $y^2$ 也只是 $uu^\top$ 的线性函数，原来的常数网仍可用。$\square$

<a id="measure"></a>

## 3　在缩放后的核上读数

把 $H\in\mathcal V$ 写成
$$
 H=\begin{pmatrix} B&b\\b^\top&z\end{pmatrix},\qquad
 C(H)=(\sqrt2\,b,z).
$$
在任一子空间 $D\subseteq\mathcal V$ 上令
$$
           s_j(D)=\sigma_j(C|_D),\qquad
           g(D)=\max_{H\in D,\ \|H\|\le1}|z|.
$$
奇异值按递减排列，不足补零。$C$ 的像维数等于 $D e_y$ 的维数。$g$ 测量末坐标平方本身能否在核内改变。$C$ 的归一化使
$\|H\|^2=\|B\|^2+\|C(H)\|^2$。

**引理 2。** 对固定 $K,p$，$s_j(K_{p,L}),g(K_{p,L})$ 都随 $L$ 非增。若 $0<l\le L$，$0<a<1$，$s_j(K_{p,l})\le a$，则
$$
          s_j(K_{p,L})\le\frac{a}{\sqrt{1-a^2}}\frac lL.             \tag{2}
$$
将 $s_j$ 都换成 $g$ 同样成立。

**证明。** 从小尺度到大尺度的变化把 $(B,b,z)$ 变成 $(B,\lambda b,\lambda^2 z)$，$\lambda=l/L$。每个非零向量的 $\|C(H)\|/\|H\|$ 和 $|z|/\|H\|$ 都不增。对前者用极小极大，对后者取最大即可。若前者至多 $a$，则 $\|C(H)\|\le a\|B\|/\sqrt{1-a^2}$。在使这一条件成立的余维至多 $j-1$ 的子空间上施行变换即得 (2)。对 $g$，以 $(B,\sqrt2 b)$ 为分母块，该块范数缩小到原来的至少 $\lambda$ 倍，分子缩小成 $\lambda^2$ 倍。$\square$

<a id="zero"></a>

## 4　尺度趋零时的精确例外

在任一固定有界参数盒中，$\dim K$ 固定且 $K$ 在 Grassmann 流形上变化时，各读数均为半代数函数，$L>0$ 时连续。用正交基作参数即可。注意 $L=1$ 时
$$
 \begin{aligned}
 s_j(K_{p,1})=0&\iff\dim K n(p)<j,\\
 g(K_{p,1})=0&\iff n(p)^\top H n(p)=0\quad(\forall H\in K).
 \end{aligned}                                                       \tag{3}
$$
这是因为 $A_{p,1}^\top e_y=n(p)$。若 $K_i\to K$，$p_i\to p$，$l_i\to0$，在 $(K_i)_{p_i,l_i}$ 上两个读数之一至多固定 $a<1$，则由 (2) 及子列，(3) 至少有一项在极限成立。

这把原先一个降秩集合换成两个集合的并。纵向的第二个例外不能删去。若所有核元的 $z$ 均为零，纵向误差仍须控制到平方精度，仅有一次精度的网格不会自动命中。

<a id="english"></a>

## English proof

Allow all polynomials of total degree at most two in the sample coordinates of 1290. Every such map is an affine image of $Q=(u,y)(u,y)^\top$ with the height appended to $u$. The difference space is $\mathcal V$ of Section 1. Write $K$ for the kernel of the linear part. The congruence $A_{p,L}$ of Section 2 replaces the height by $(y-p^\top u)/L$. Direct multiplication gives (1). In particular nearby slopes $p+Lq$ become $q$ at rounding scale $\eta/L$.

The uniform ball lemma of 1286 holds in the larger space with the same type of $O_{k,\delta}(M)$ exceptional cost. In its equidistribution proof the only new normalized monomial is $e^2$, still independent of the others. In the exceptional lists the height is affine, so its square is a linear function of the horizontal moments already retained.

Use the two readings $s_j,g$ of Section 3. The factor $\sqrt2$ accounts for the two occurrences of the mixed entries in the Frobenius norm. For $l\le L$, going from $K_{p,l}$ to $K_{p,L}$ multiplies the mixed block by $\lambda=l/L$ and the last diagonal entry by $\lambda^2$. Thus the two ratios $\|C(H)\|/\|H\|$ and $|z|/\|H\|$ decrease weakly on each vector. Apply the min-max formula and the maximum respectively. If the first ratio is at most $a<1$, the numerator is at most $a/\sqrt{1-a^2}$ times the norm of the horizontal block. Apply the scaling on a subspace of codimension at most $j-1$ to get (2). For the second ratio the complementary block retains at least $\lambda$ of its norm and the numerator retains $\lambda^2$, giving the same estimate.

Both readings are continuous semialgebraic functions of the subspace at positive scales. Equation (3) follows from $A_{p,1}^\top e_y=n(p)$. Hence for converging subspaces of fixed dimension and converging parameters, if at scales tending to zero at least one reading stays below a fixed threshold $a<1$, the limiting pair satisfies at least one of (3), by (2) at scale one.
