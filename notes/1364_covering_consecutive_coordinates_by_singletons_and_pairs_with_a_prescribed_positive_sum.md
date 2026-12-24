# 1364　用单项与相邻对覆盖可见坐标，预定正组合

2026-12-24 UTC · 手册第 2 问 · [可见坐标](1363_aligning_a_preselected_projection_with_a_positive_order_in_full_dimension.md#main) · [相邻比值](1265_full_proof_of_a_dimension_minus_one_upper_exponent_for_weak_epsilon_nets.md#english) · [English proof](#english)

<a id="main"></a>

## 1　哪些量必须预选

在 1363 的有序组中有 $m$ 个已知线性坐标 $u_0,\ldots,u_{m-1}$ 和每组各相邻比值的预选正区间界，保持 $H$ 倍分离。将下标 $0,\ldots,m-1$ 沿顺序铺成若干块，每块为单项或相邻两项。每块选一组作标记组，其中的标记 $a_B$ 随元组而变。每个下标 $j$ 还选一组作参考组，从中固定一列 $b_j$。所有组互异，块间保持先后次序。在双项块 $\{j,j+1\}$ 内要求
$$
                             b_j<a_B<b_{j+1},
$$
比较的是组序。在单项块内，参考组可放在标记组任一侧。

在每个相邻对 $j-1,j$ 之间规定正数 $s_j$。若两项在同一块，则取 $s_j=u_j(a_B)/u_{j-1}(a_B)$。否则在相邻两块间预先规定门槛，使此前各块的 $u_j/u_{j-1}$ 均小于 $s_j/\sqrt H$，此后各块的相应比值均大于 $s_j\sqrt H$。可用前块最后一组的预选上界与后块第一组的预选下界的几何平均。若另有一参考组 $C$ 位于这个切口内，取 $s_j=u_j(C)/u_{j-1}(C)$ 也满足上述条件，此时 $C$ 表示该组的一列。

定义
$$
 w_0=1,\qquad w_j=s_j w_{j-1},\qquad
 X=\sum_B \frac{w_{\min B}}{u_{\min B}(a_B)}a_B .                    \tag{1}
$$
若只使用预选门槛和块内比值，给定标记就能确定 $X$，不需要知道 $b_j$。对齐次列 $a_B=(1,p_B)$，将 $X$ 除以首项得到输入标记的一个凸组合。

<a id="estimate"></a>

## 2　全维坐标中的余量

沿用 1363 的 $f,n_j,c_j$。写
$$
                 F_j=f_{n_j},\qquad T_j=w_j/c_j,\qquad
                 \mu_B=w_{\min B}/u_{\min B}(a_B).
$$
假定 $H\ge (100D)^4$。则有
$$
 \begin{aligned}
  .98T_j\le \mu_B F_j(a_B)\le1.02T_j&\quad(j\in B),\\
                .98T_j\le F_j(X)\le1.03T_j&\quad(0\le j<m),\\
       \frac{F_l(b_j)/T_l}{F_j(b_j)/T_j}
                        &\le 2/\sqrt H \qquad(l\ne j).
 \end{aligned} \tag{2}
$$
**证明。** 把 $u_j$ 除以 $w_j$。相邻比值变成原比值除以 $s_j$。在标记列上，块中一或两行同为峰值，离开块每步至少降 $\sqrt H$ 倍。参考列则在指定行 $j$ 有单一峰值，因为双项块中的标记夹在两参考列间。于是 $\mu_B u_j(a_B)/w_j$ 在本块为一，其余至多 $1/\sqrt H$。对所有块求和，再用 1363 式 (1) 的 $1/100$ 相对误差即得 (2)。$\square$

在不同块间若还有一列 $C$，并且以其自身比值作此处门槛，则归一化后的 $u(C)$ 在相邻两行同为峰值，其他行只会更小。还可以在所有块之前或之后放一列，此时峰值分别在首行或末行。

<a id="cone"></a>

## 3　什么时候已足以落在同一小凸包

假设为每个全维坐标 $f_i$ 都有一列 $b(i)$，对同一 $X$，
$$
       \frac{f_l(b(i))/f_l(X)}{f_i(b(i))/f_i(X)}
                   \le\frac1{4D}\qquad(l\ne i).                     \tag{3}
$$
则 $X$ 在这些列的正锥中。事实上按 $f_i(X)$ 对各行归一，再把每列对角项化为一，所得矩阵为 $I+E$，$\|E\|_\infty<1/4$（最大行绝对和）。逆矩阵作用于全一向量，所得每项距一小于 $1/3$。全部缩放均为正。逆转变换并取仿射坐标即得凸包结论。

由 (2)，所有可见行相互之间都已满足 (3)。剩下的工作只涉及缺失行。这里允许用依赖于标记的归一化来证明同一组固定的参考列包含各标记结果。

<a id="interpolate"></a>

## 4　门槛只需夹在两种可用选择之间

固定所有标记，在任意一处块间切口让 $s_j$ 变化。式 (1) 中此前各块的系数不变，此后所有系数与 $s_j$ 成正比。因此 $X$ 对 $s_j$ 为仿射函数。若在两个门槛上 $X$ 分别属于两组预定列的正锥，两门槛之间的任何选择都使 $X$ 落在两组并集的正锥中。多处切口同时使用时，逐次插值即可，只需在门槛盒的全部角点成立。这里没有对 $X$ 的仿射化结果作线性假设。$\square$

<a id="english"></a>

## English proof

Tile the ordered visible coordinates by singletons and consecutive pairs. Use one marked group per block and one reference group per visible row, in block order. In a pair the mark lies between the two references. In a singleton either order is allowed. Across blocks use fixed ratio thresholds between separated group bounds, and inside a pair use the ratio of the mark. Form (1). This is a prescribed positive sum of the marks alone.

After division by $w_j$ a marked column peaks equally on its block, whereas each reference peaks at its own row. Each step away drops by at least $\sqrt H$. The relative error of 1363 thus gives (2) for the corresponding full coordinates $F_j=f_{n_j}$. A column in a gap whose own ratio is used for a cut has equal peaks on the two incident rows.

If every full row has a reference satisfying (3), divide the rows by $f_i(X)$ and normalize the reference diagonal to one. The resulting matrix is within $1/4$ of the identity in maximum absolute row sum. Its inverse maps the vector of ones to a strictly positive vector. This proves cone membership, hence convex hull membership after affine normalization. All visible comparisons in (3) follow already from (2).

For fixed marks (1) depends affinely on any one interblock threshold with the others fixed. Hence cone membership at both ends of a threshold interval implies membership in the cone of the union of the references throughout it. Iterate for several cuts. $\square$
