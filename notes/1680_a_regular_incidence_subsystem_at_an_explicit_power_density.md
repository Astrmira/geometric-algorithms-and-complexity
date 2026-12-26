# 1680　实近似点线表在明确的幂密度下存在正则关联子系统

2026-12-26 UTC · 手册第 2 问 · [定量运动引理](1679_a_weighted_core_and_a_numerical_cubic_test_for_projective_motions.md#main) · [同时切分](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main) · [两轮增长](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#main) · [代数高度](1656_algebraic_height_and_an_exactness_threshold_for_approximate_incidence_tables.md#main) · [English proof](#english)

<a id="main"></a>

## 1　只对保留子图取正则根

用 1679 引理 1 的图，$\kappa=2^{-308}$。在旗上有 $|y-sx-b|\le\tau$，坐标 $x,y,s,b$ 为实数，模至多 $B$。同行横距及共点斜率差均至少 $\xi\in(0,1]$，$B\ge 10t^3/\xi$。下文 $B^{O(1)}$ 中的指数有绝对常数界。

**定理 1。** 取充分大的绝对常数 $C$。若 $\tau\le B^{-C}$，则有一个诱导子图，两侧各至少 $t^{2.85}$ 个顶点，至少 $t^{3.9}$ 条旗。在其中以四个实际点定射影标架，矩阵及逆的范数至多 $B^{O(1)}$。固定这四点，其他齐次列各取一个最大模分量归一为一，在此仿射图中选 $2n'-8$ 条指定旗，$n'$ 为保留顶点总数，其方程
$$
                           f_{ij}=l_j^\top p_i=0
$$
在距原坐标至多 $B^{O(1)}\tau$ 处有正则实根。这里未声称未选的全部方程在根上也精确成立。

**证明。** 先取 1679 引理 1 的边概率。原列为 $(x,y,1),(-s,1,-b)$ 的单位化。对任一单位列 $w$，点侧条带 $|w^\top u|\le B^{-20}$ 内标号的边缘质量为 $o(1)$。每行至多一个带内邻点的部分至多收 $t^3$ 条旗。有两个时，二点的单位楔积长度至少 $\xi/(4B^2)$。将 $w$ 和该行法向投影到二点的张成平面，长度均至多 $O(B^2(B^{-20}+\tau)/\xi)$，由两个读数解得。所以所有这些法向与 $w$ 的射影距离在此量级内。用第二分量还原斜率再付 $O(B^2)$，总斜率跨度小于 $\xi$，每点只付一次。乘单旗质量上界得证。

在行列式一的实矩阵 $A$ 中最小化 $\mathbb E\ln|Au|$。若 $\|A\|=D$，则处处 $|Au|\ge D^{-2}$，除一条上述条带外有 $|Au|\ge DB^{-20}$。与恒等比较得到极小者且 $D\le B^{40}$，$\|A^{-1}\|\le B^{80}$。左乘无迹对称矩阵的指数并取变分，在点用 $A$、行用 $A^{-\top}$ 后各自单位化，得 $\mathbb E uu^\top=I/3$，旗上 $|v^\top u|\le B^{O(1)}\tau=o(1)$。

用 1679 定理 2 取保留集。由两个原子界，两侧各至少 $t^{2.85}$ 个、内部旗至少 $t^{3.9}$ 条。去掉短于三项的行只损失至多 $2t^3$ 条，故两条长行有一个共同点。各选另外两点，它们互异，因为共用第二点会给出斜率差至多 $4\tau/\xi<\xi$。将两条线平移至经过中心，再将各二点竖移到相应线上，移动至多 $2\tau$。四点中任取三点的仿射行列式模至少 $\xi^3$，是两个横距和方向差的乘积。还原时误差 $O(B\tau)$，故实际四点可取为标架，各子式模至少 $\xi^3/2$。标架变换将这四点依次送至三个坐标点及全一向量，克拉默法则给出所称范数界。

在标架图取自由变化 $w'$，将它在上述平衡图中写成切向量 $h=(a,b)$。对四个标架点取零。两个坐标变换的微分及逆在每个标号的切平面上均有 $B^{O(1)}$ 界，因为只用条件数有 $B$ 幂界的矩阵和最大分量图。平衡图内一条旗的单位读数为标架图的 $f_{ij}$ 除以两个变换后列长的乘积。因而
$$
  \|v^\top a+b^\top u\|_\infty
   \le B^{O(1)}(\|Df\,w'\|_\infty+\tau\|w'\|_\infty).              \tag{1}
$$
这里 $f$ 包括全部保留旗。

以原边缘的平方和范数正交投影 $h$ 到矩阵运动 $h_D$，选 $\operatorname{tr}D=0$。矩阵运动在四个标架点上的最大长度至少 $B^{-O(1)}\|D\|$。事实上将矩阵共轭回标准标架，前三点的运动控制全部非对角项，全一向量的运动控制对角差，迹为零。四点原边缘质量均至少 $t^{-6}$，故 $\|D\|\le B^{O(1)}\|w'\|_\infty$。矩阵运动的边读数为
$$
                  (v^\top D^\top v-u^\top Du)\, v^\top u ,
$$
所以 (1) 对 $h-h_D$ 仍成立。由 1679 式 (2) 及质量下界，这个余项的逐点最大范数受 (1) 右端控制，允许多付 $B$ 的固定幂。因 $h$ 在标架点为零，余项在那里等于 $-h_D$，再用标架的矩阵估计即可控制整个 $h_D$。还原 $w'$，增大 $C$ 吸收含 $\tau$ 的项，得
$$
                       \|w'\|_\infty\le B^{O(1)}\|Df\,w'\|_\infty. \tag{2}
$$

取 $Df$ 中绝对行列式最大的满秩方阵 $J$，换行可知每行用方阵行展开的系数模至多一。由 (2) 和 $n'\le2t^3$，$\|J^{-1}\|_\infty\le B^{O(1)}$。对相应方程 $F$ 取映射 $z\mapsto z-J^{-1}F(z)$，初始位移至多 $B^{O(1)}\tau$，初始微分为零，二阶导数至多 $B^{O(1)}$。若位移非零，在以初始点为心、两倍位移为半径的球内为压缩自映射且方阵仍可逆。位移为零时初始点即所求根。$\square$

## 2　大表上只恢复必要数量的点

令 $M\to\infty$，$L_M=\log_2(4M)$，$\gamma=2^{-314}$，$\ell=1+\log_2 L_M$。有两向割线区间表示的图两侧各至多 $M^3$ 个顶点，旗数至少 $\Delta M^4$，$L_M^{-\gamma}\le\Delta\le1$。另给第 1 节的实画法及间距，$B\ge 10M^3/\xi$。

**定理 2。** 若 $\tau\le B^{-C\ell}$，$C$ 为充分大的绝对常数，则可以选至少 $M^{2.7}$ 个点和其中一个四点标架。每点在原图中移动至多 $B^{O(\ell)}\tau$ 后，标架位置不变，原四个仿射子式的模均至少 $\xi^3/2$。在这一标架中将每个移动后点列除以一个最大模分量，则任意三个归一列的行列式非零时模至少为
$$
                         \exp(-\exp(O(L_M^{3/4}))).                 \tag{3}
$$

**证明。** 取 $T=L_M^{1/4}$。直接在原图上按 1652 第 3 节同时切分，层次 $T,T^{5/4},\ldots$ 到 $M$ 并补根。该节的门槛可以直接由损失式检查。固定指数尾的初始常数使其损失至多 $\Delta M^4/8$，其余切分和同时剪枝总共只需 $O(M^4 T^{-0.01})=o(\Delta M^4)$。底层另剥至最小度 $c\Delta T$ 再损失至多 $\Delta M^4/8$，因为底层副本数 $O(M^4/T)$。于是沿任一保留旗的嵌套块，尺度 $s$ 上两侧至多 $s^{3.01}$ 个顶点，最小度至少 $s^{0.99}$。底层两侧还至多 $C_0T^3$ 个顶点。这里不用先在顶层选扩张图。

底层两侧规模至少 $c'\Delta^3 T^3$，由最小度及 1303 的关联上界对较大一侧计数即得，故有至少 $c''\Delta^4T^4$ 条旗。令 $t=C_2 T$ 使两侧至多 $t^3$。删去原度超过 $t^{1.04}$ 的顶点。用 1303，任侧高次旗数 $A'$ 满足 $A'\lesssim(A't^3/t^{1.04})^{2/3}+A'/t^{1.04}+t^3$，故损失 $O(t^{4-0.08}+t^3)$。由于
$$
          \Delta^4\ge T^{-16\gamma},\qquad 16\gamma=\kappa/4 ,
$$
余旗至少 $t^{4-\kappa}$。用定理 1 得到正则根和每侧至少 $t^{2.85}$ 个已知顶点。标架点在模型中固定。

逐级回到根，仍用剪去底层高次顶点**以前**的各父块。由 1653 第 3 节，父块尺度 $s$ 时，子块带回的已知点至少 $s^{2.16}$ 个。若已知一侧有 $u$ 个，对侧有两个已知邻居的顶点至少有 $c\sqrt u\,s^{1.485}$ 个，因为只有一个的合计损失至多 $s^{3.01}$ 旗。两轮分别得到至少常数倍的 $s^{2.565},s^{2.7675}$ 个，足以带回 $s^{2.7}$ 个点。在根停下。因此每次连线、求交有两个间距合格的输入，传播共 $O(\ell)$ 轮。在原坐标中单位楔积至少 $\xi/(4B^2)$，每轮使此前误差加 $\tau$ 再乘 $B^{O(1)}$。增大 $C$ 即保持独立且有定理所称的移动界。

计算模型时在同一标架中用齐次叉积，只在末尾归一。方基的变量数 $d_0=O(t^3)$，次数至多二，系数一范数有常数界。每个生成列展开至多 $q=2^{O(\ell)}$ 个叶子。按 1656 第 3 节先对行列式的分子和分母分别作三次形变消元，单项式数为 $3^{d_0}$，定义多项式系数对数至多 $O(3^{d_0}(d_0+q+1))=\exp(O(L_M^{3/4}))$。分母非零，分子非零时用两向根界即得 (3)。$\square$

这里的小表正则根可以只满足部分真实旗。传播时用原表给出每一步的两个输入。最终检验只需要同一份移动后的点集，不要求重新实现原表的全部旗。

<a id="english"></a>
# A regular real incidence subsystem at an explicit power density

## 1. A regular root on the retained subgraph

Use the graph of [Note 1679 Lemma 1](1679_a_weighted_core_and_a_numerical_cubic_test_for_projective_motions.md#english), with $\kappa=2^{-308}$. Give real affine data of moduli at most $B$, with $|y-sx-b|\le\tau$ on edges. All differences of abscissae in a row and of slopes in a pencil have modulus at least $\xi\in(0,1]$. Assume $B\ge10t^3/\xi$.

**Theorem 1.** If $\tau\le B^{-C}$ for a sufficiently large absolute $C$, an induced subgraph has at least $t^{2.85}$ vertices per side and at least $t^{3.9}$ edges with the following property. Fix a frame of four actual points by a projectivity with matrix and inverse norms at most $B^{O(1)}$. Normalize every other homogeneous column at a largest component. On these charts some $2n'-8$ of the edge equations $f_{ij}=l_j^\top p_i=0$, with $n'$ the retained vertex count, have a regular real root within $B^{O(1)}\tau$ of the given coordinates. The remaining equations need not be exact there.

**Proof.** Take the law of Note 1679 Lemma 1 and unit representatives of $(x,y,1),(-s,1,-b)$. Every strip $|w^\top u|\le B^{-20}$ for unit $w$ has point marginal mass $o(1)$. Rows with at most one neighbor there contribute at most $t^3$ edges. With two, the two unit columns have wedge length at least $\xi/(4B^2)$. Projecting $w$ and the row normal onto their span gives lengths $O(B^2(B^{-20}+\tau)/\xi)$ by the two readings. Thus all such normals lie projectively this close to $w$. Reading slopes costs $O(B^2)$ by the second component, so these slopes span less than $\xi$ and each point contributes at most once. Apply the edge mass bound.

Minimize $\mathbb E\ln|Au|$ for real matrices of determinant one. For $\|A\|=D$ we have $|Au|\ge D^{-2}$ everywhere and $|Au|\ge DB^{-20}$ outside one such strip. Comparison with the identity gives a minimizer with $D\le B^{40}$ and $\|A^{-1}\|\le B^{80}$. Left variation by exponentials of traceless symmetric matrices gives $\mathbb E uu^\top=I/3$ after applying $A,A^{-\top}$ and renormalizing. On edges $|v^\top u|\le B^{O(1)}\tau=o(1)$.

Retain the sets of Note 1679 Theorem 2. The atom bounds give at least $t^{2.85}$ vertices per side and $t^{3.9}$ internal edges. Rows with fewer than three entries cost at most $2t^3$ edges, so two long rows share a center. Take two other sites from each. They are distinct since a second shared point gives slope gap at most $4\tau/\xi<\xi$. Translate the lines through the center, moving the four sites vertically onto those lines by at most $2\tau$. Each triple determinant has modulus at least $\xi^3$, the product of two horizontal gaps and the slope gap. Undoing the shifts costs $O(B\tau)$, leaving all four minors at least $\xi^3/2$ in modulus. Send this frame to the three coordinate points and the all-ones vector. Cramer's rule gives the norm bounds.

For a free variation $w'$ in the frame charts write $h=(a,b)$ for its balanced unit tangent vectors. The four frame points have zero variation. The chart differentials in both directions are bounded by $B^{O(1)}$ on the respective tangent spaces, by the matrix bounds and largest-component normalization. Each balanced reading is $f_{ij}$ divided by the product of two transformed column lengths. Thus for the full list $f$ of retained equations,
$$
   \|v^\top a+b^\top u\|_\infty
   \le B^{O(1)}(\|Df\,w'\|_\infty+\tau\|w'\|_\infty).                \tag{1}
$$

Project $h$ onto the matrix motions in the original marginal inner products, writing the projection as $h_D$ with $\operatorname{tr}D=0$. The maximum length of this motion at the frame points is at least $B^{-O(1)}\|D\|$. Indeed conjugate to the standard frame. The first three motions control the off-diagonal entries and the fourth controls diagonal differences, with zero trace. Each frame mass is at least $t^{-6}$, so the projection norm bound gives $\|D\|\le B^{O(1)}\|w'\|_\infty$. Its linearized edge reading equals
$$
                  (v^\top D^\top v-u^\top Du)\,v^\top u.
$$
Consequently (1) also holds for $h-h_D$. Apply Note 1679 (2) and the minimum mass to control the maximum length of this remainder by the right side of (1) times a fixed power of $B$. At the frame the remainder is $-h_D$. Use the same matrix bound again to control all of $h_D$. Return to $w'$ and absorb the term involving $\tau$ by increasing $C$. We have
$$
                       \|w'\|_\infty\le B^{O(1)}\|Df\,w'\|_\infty. \tag{2}
$$

Take a maximal absolute full-rank minor $J$ of $Df$. By row replacement all rows have coefficients of modulus at most one in this basis. By (2) and $n'\le2t^3$ this gives $\|J^{-1}\|_\infty\le B^{O(1)}$. With the selected equations $F$ the map $z\mapsto z-J^{-1}F(z)$ has initial displacement at most $B^{O(1)}\tau$, zero initial differential and second derivative bounded by $B^{O(1)}$. Unless the initial point is already a regular root the map contracts the ball of twice the displacement into itself with the differential of $F$ still invertible there. $\square$

## 2. Propagating only to the required size

Let $M\to\infty$, $L_M=\log_2(4M)$, $\gamma=2^{-314}$ and $\ell=1+\log_2 L_M$. A graph with secant interval representations in both orientations has at most $M^3$ vertices per side and at least $\Delta M^4$ edges, $L_M^{-\gamma}\le\Delta\le1$. Also give the real data and gaps of Section 1 with $B\ge10M^3/\xi$.

**Theorem 2.** Suppose $\tau\le B^{-C\ell}$ with sufficiently large absolute $C$. There are at least $M^{2.7}$ points with a frame among them such that, moving each point by at most $B^{O(\ell)}\tau$ in the original coordinates, the frame stays fixed with all four original affine minors of modulus at least $\xi^3/2$. In this frame, normalize each moved column at a largest component. Every nonzero determinant of three such columns has modulus at least
$$
                          \exp(-\exp(O(L_M^{3/4}))).                \tag{3}
$$

**Proof.** Set $T=L_M^{1/4}$. Apply Note 1652 §3 directly to the initial graph at scales $T,T^{5/4},\ldots$ through $M$, appending a root. Check the threshold from its loss formulas. Choose the initial tail constant for loss at most $\Delta M^4/8$. All other cuts and simultaneous pruning cost $O(M^4T^{-0.01})=o(\Delta M^4)$. Enforce minimum degree $c\Delta T$ at the bottom for another cost at most $\Delta M^4/8$, since there are $O(M^4/T)$ bottom vertex copies. Follow any surviving edge. In its nested blocks at scale $s$ both sizes are at most $s^{3.01}$ and minimum degree at least $s^{0.99}$. At the bottom both sizes are at most $C_0T^3$.

The bottom sizes are at least $c'\Delta^3T^3$ by applying the incidence bound of Note 1303 with minimum degree on the larger side. Thus there are at least $c''\Delta^4T^4$ edges. Take $t=C_2 T$ bounding sizes by $t^3$. Delete vertices of original degree above $t^{1.04}$. On either side the charged count satisfies $A'\lesssim(A't^3/t^{1.04})^{2/3}+A'/t^{1.04}+t^3$, so this costs $O(t^{4-0.08}+t^3)$. Since $\Delta^4\ge T^{-16\gamma}$ and $16\gamma=\kappa/4$, at least $t^{4-\kappa}$ edges remain. Theorem 1 gives the regular root and at least $t^{2.85}$ known vertices on each side, with the frame fixed.

Use the parent blocks as they were before the bottom degree cap. As in Note 1653 §3, at parent scale $s$ the child returns at least $s^{2.16}$ known points. With $u$ known vertices on one side, at least $c\sqrt u\,s^{1.485}$ opposite vertices have two known neighbors, as the others cost at most $s^{3.01}$ edges. Two rounds give at least constant multiples of $s^{2.565}$ and $s^{2.7675}$, sufficient to return $s^{2.7}$ points. Stop at the root. Every join or meet uses separated inputs and the number of rounds is $O(\ell)$. In the original chart unit wedges are at least $\xi/(4B^2)$. Each round amplifies the previous error plus $\tau$ by at most $B^{O(1)}$. Increasing $C$ preserves independence and gives the claimed displacement.

For algebraic evaluation use homogeneous cross products in the same frame, normalizing only at the end. The regular system has $d_0=O(t^3)$ variables, degree at most two and bounded coefficient one-norms. Each generated column uses at most $q=2^{O(\ell)}$ expanded leaves. Apply the cubic deformation of Note 1656 §3 separately to the determinant numerator and denominator. There are $3^{d_0}$ monomials and the logarithmic coefficient bound is $O(3^{d_0}(d_0+q+1))=\exp(O(L_M^{3/4}))$. The denominator is nonzero, so the two root bounds give (3) when the numerator is nonzero. $\square$
