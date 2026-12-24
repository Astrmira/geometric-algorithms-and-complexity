# 1292　末坐标平方完全不动时的维数，以及离开这批参数后的额外秩

2026-12-24 UTC · 手册第 2 问 · [二次提升](1291_quadratic_lifts_with_a_squared_height_two_scales_and_two_exceptional_sets.md#zero) · [原切向计数](1284_a_rank_locus_for_spaces_of_affine_gradients_and_its_equality_case.md#bound) · [English proof](#english)

<a id="main"></a>

## 1　两个例外集合

取 1291 的 $N=k+1,\ n(p)=(-p,1),\ d_i=i(i+3)/2-1$。下文 $1\le t<k,\ r=k-t$。任意 $K\subseteq\mathcal V$ 满足
$$
                    \dim K\ge d_k-d_{t+1}+2 .                     \tag{1}
$$
当 $d_t\le d<d_{t+1}$ 时，任一到 $d$ 维的二次提升都满足 (1)。在全部参数空间写
$$
 \begin{aligned}
   G&=\{p:n(p)^\top Hn(p)=0\quad\forall H\in K\},\\
   Z&=\{p:\dim K n(p)\le r\}\setminus G .
 \end{aligned}
$$

**定理 1。** $\dim G,\dim Z\le t$。若 (1) 严格，$\dim Z<t$，而且
$$
   \dim G=t\quad\Longrightarrow\quad
            \dim K n(p)\ge r+2\quad\text{对每个 }p\notin G.         \tag{2}
$$
右边比排除 $Z$ 还多一个方向。结论 (2) 不要求 $G$ 平坦。

<a id="z"></a>

## 2　当末坐标可动

若 $\dim Z\ge m$，取固定秩 $j\le r$ 的 $m$ 维光滑片。记其中一点对应的向量为 $n$，该片在 $n$ 处的切空间为 $T\subseteq e_y^\perp$，$J=Kn$。因为点在 $G$ 外，$\dim(J\cap n^\perp)=j-1$。对满足 $Hn=0$ 的 $H\in K$，沿曲线求导得到
$$
                         HT\subseteq J\cap n^\perp.
$$
第一份包含由固定秩下像空间连续得出，第二份由对称性得出。$T$ 与 $n$ 线性独立。给定 $HT$ 后，仅余 $(\mathbb Rn+T)^\perp$ 上的对称方块。故
$$
                 \dim K\le j+m(j-1)+\binom{k-m+1}2 .             \tag{3}
$$
在 $m=t+1,t$ 时右端依次至多 $d_k-d_{t+1}+1$ 和 $d_k-d_{t+1}+2$。这证明 $Z$ 的两项断言。

<a id="span"></a>

## 3　先去掉给定方向，再数独立二次式

以下正交补 $K^\perp$ 取在**全部**对称 $N$ 阶矩阵中，包括常数矩。由 (1)
$$
                      \dim K^\perp\le d_{t+1}.                    \tag{4}
$$
若 (1) 严格，(4) 也严格。给定维数 $b$ 的半代数集在某个仿射图中，齐次坐标向量为 $v$，则相应 $vv^\top$ 的线性张成至少有 $\binom{b+2}2$ 维。事实上可取 $b$ 个仿射坐标使投影含开集，再取这些坐标的所有至多二次单项式。改变齐次向量的非零倍率不影响张成。用于 $G$ 的 $n(p)n(p)^\top\in K^\perp$ 得 $\dim G\le t$，因为 $\binom{t+3}2=d_{t+1}+2$。

以下设 $\dim G=t$，取任意 $p_0\notin G$，$n_0=n(p_0)$。把 $n(p),p\in G$ 投影到商空间 $\mathbb R^N/\mathbb R n_0$ 并取射影方向。**维数仍为 $t$。** 每个方向对应参数空间中经过 $p_0$ 的一条直线。取 $H_0\in K$ 使 $n_0^\top H_0 n_0\ne0$，则这条直线上 $n(p)^\top H_0 n(p)$ 是不恒为零的至多二次多项式，每条线至多有两个原像。因此维数不降，见[半代数纤维维数定理](https://www.fields.utoronto.ca/programs/scientific/08-09/o-minimal/geometry/Starchenko2.pdf)或直接用有限纤维胞腔分解。

对称矩阵也沿该商投影，即以线性满射 $P$ 且 $\ker P=\mathbb R n_0$ 取 $D\mapsto PDP^\top$。由上一段的单项式计数，$K^\perp$ 的像维数至少为 $\binom{t+2}2$。但 $K^\perp$ 还包含
$$
           \{n_0 v^\top+v n_0^\top: v\in(Kn_0)^\perp\}.
$$
这些矩阵在商下均为零，且 $v$ 到矩阵的映射单射。若 $\dim Kn_0\le r+1$，这一部分至少有 $N-r-1=t$ 维。相加得到
$$
                  \dim K^\perp\ge\binom{t+2}2+t=d_{t+1}.
$$
这与严格的 (4) 矛盾。$\square$

<a id="uniform"></a>

## 4　固定正阈值下的紧性

若 $D$ 是满足严格 (1) 的某个子空间，$g(D)\ge a>0$，且 $G_D$ 的维数为 $t$，则 $s_{r+2}(D)>0$。后面要同时处理一列子空间。这里给出需要的**一致加强**。

**引理 2。** 给定 $a>0$，存在 $b=b(k,a)>0$，使每个满足严格 (1)、$g(D)\ge a$、$s_{r+2}(D)\le b$ 的子空间 $D$ 都有 $\dim G_D<t$。

**证明。** 不能直接用极限保留半代数集的维数。改用张成空间。若结论不成立，取 $D_i\to D$ 维数固定，$g(D_i)\ge a$，$s_{r+2}(D_i)\to0$，$\dim G_{D_i}=t$。需要避免第 3 节中对称矩的张成在极限中降维。下一节先证明 $G_{D_i}$ 必含仿射 $t$ 维平面，之后用整块平面取极限。

<a id="plane"></a>

## 5　维数达到 $t$ 时必有一块仿射平面

选择 $G$ 的一个 $t$ 维光滑片，经仿射换元后局部写成以 $x\in\mathbb R^t$ 为底变量的图。由光滑半代数分解可取 $C^2$。若任一额外坐标函数在某点有非零 Hessian，平移并减去该点切平面后，得到坐标 $f(x)=Q(x)+o(\|x\|^2)$，其中 $Q$ 为非零齐次二次式。此时 $n n^\top$ 的坐标张成的函数包含
$$
            1,\quad x_i,\quad x_i x_j\ (i\le j),\quad
                          x_i f(x),\quad f(x)^2 .
$$
按最低次非零齐次项，前三组独立，第四组的首项为 $x_i Q(x)$，彼此独立，第五组首项为 $Q(x)^2$。总数为
$\binom{t+2}2+t+1=d_{t+1}+1$，违反 (4)。所以每个 Hessian 恒为零，局部图是仿射的。二次多项式在相对开片上为零，因此在整个仿射平面上为零。

对上述 $D_i$，取相应仿射平面的齐次张成 $E_i$，维数 $t+1$，则 $\operatorname{Sym}^2 E_i\subseteq D_i^\perp$。取收敛子列 $E_i\to E$。有 $\operatorname{Sym}^2 E\subseteq D^\perp$。由 $g(D)\ge a$ 知 $e_y\notin E$。即使平面在仿射图中走向无穷远，其齐次极限 $E$ 仍保留维数。故商去 $e_y$ 后，$\operatorname{Sym}^2 E$ 仍给出 $\binom{t+2}2$ 个维数。又 $s_{r+2}(D)=0$ 提供至少 $t$ 个在商下为零的独立矩阵。同第 3 节矛盾。引理 2 得证。$\square$

<a id="english"></a>

## English proof

For the spaces of 1291 assume (1), with $1\le t<k$ and $r=k-t$. Write $G$ for the common quadratic zero set and $Z$ for the locus outside $G$ at which $\dim K n(p)\le r$. Both have dimension at most $t$. Under strict (1), $\dim Z<t$, and if $\dim G=t$ every point outside $G$ has rank at least $r+2$.

On an $m$-dimensional constant rank piece of $Z$, let $n=n(p)$, $T$ the tangent space in the horizontal coordinates, $J=Kn$ of dimension $j$. For $Hn=0$ in $K$, differentiation along curves gives $HT\subseteq J$ by continuity of the image spaces. Symmetry also puts $HT$ in $n^\perp$. Since $p\notin G$, these images lie in a space of dimension $j-1$. Only the symmetric block on $(\mathbb R n+T)^\perp$ remains free after prescribing these restrictions. This gives (3). Taking $m=t+1,t$ proves both assertions about $Z$.

Take orthogonal complements in the full symmetric matrix space. We have (4), strict under strict (1). For a semialgebraic set of projective dimension $b$, its symmetric squares span at least $\binom{b+2}2$ dimensions. Choose a chart and $b$ coordinates projecting onto a set with interior and use all monomials through degree two. Applying this to the points of $G$ proves $\dim G\le t$.

If $\dim G=t$, project the vectors $n(p)$ with $p\in G$ to the quotient by $\mathbb R n_0$ for $n_0=n(p_0)$ with $p_0\notin G$ and take projective directions. Every fiber has size at most two, since a quadratic from $K$ nonzero at $p_0$ stays nonzero as a polynomial on every line through that point. Hence the projected squares in the image of $K^\perp$ span at least $\binom{t+2}2$ dimensions. In addition, $n_0v^\top+vn_0^\top$ for $v\perp Kn_0$ lie in $K^\perp$ and vanish under the quotient. If $\dim Kn_0\le r+1$ these contribute at least $t$ independent dimensions, contradicting strict (4).

For uniformity we prove that $\dim G=t$ forces $G$ to contain an affine $t$-plane. Take a local $C^2$ graph over $t$ coordinates. If any other coordinate has a nonzero Hessian somewhere, subtract its affine Taylor polynomial there and translate to get $f(x)=Q(x)+o(\|x\|^2)$ with $Q$ nonzero homogeneous quadratic. The monomials of degree at most two in $x$, the $x_i f(x)$ and $f(x)^2$ are independent by their leading terms. The count is $\binom{t+2}2+t+1=d_{t+1}+1$, impossible by (4). Thus the graph is locally affine and the equations vanish on the full plane.

Consequently for each $a>0$ there is $b=b(k,a)>0$ such that strict (1), $g(D)\ge a$ and $s_{r+2}(D)\le b$ for a subspace $D$ imply $\dim G_D<t$. Otherwise take convergent subspaces $D_i\to D$ of fixed dimension with $g(D_i)\ge a$, $s_{r+2}(D_i)\to0$ and $\dim G_{D_i}=t$. The homogeneous spans $E_i$ of the planes just found have dimension $t+1$ and $\operatorname{Sym}^2 E_i\subseteq D_i^\perp$. A subsequential limit $E$ retains this inclusion for $D$ and cannot contain $e_y$ since $g(D)\ge a$. Modulo $e_y$ its symmetric squares therefore still give $\binom{t+2}2$ dimensions. But $s_{r+2}(D)=0$ supplies $t$ more in the kernel of that quotient, the same contradiction.
