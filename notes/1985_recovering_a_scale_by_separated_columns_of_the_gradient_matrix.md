# 1985　在两行之间恢复绝对量级，按梯度中能分开的列计参数

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [对数微分估值](1984_a_finite_list_from_a_small_logarithmic_differential.md#main) · [两端的多项式](1974_two_endpoint_taylor_tables_give_a_length_or_a_direction.md#main) · [在组上选锚点](1986_derivatives_at_the_first_endpoint_as_anchor_equations.md#main) · [有限核验](../experiments/handbook_20261223/logarithmic_differentials_and_ordered_columns.py) · [English proof](#english)

<a id="main"></a>

## 1　两种方向上的系数不需要知道

以 $U_1,\ldots,U_m$ 为 $\mathbb R^m$ 的已知可逆线性坐标。标签写成 $(a,z,y)\in\mathbb R^m\times\mathbb R^e\times\mathbb R^2$，其中 $a$ 可为齐次列。设
$$
      L(a)=\sum_{i=1}^m U_i(a) C_i,\qquad
      y-Bz-L(a)=p g+q h.                                             \tag{1}
$$
列 $C_i\in\mathbb R^2$ 和矩阵 $B\in\mathbb R^{2\times e}$ 未知。$p,q$ 是两个不必知道的独立方向，$g,h>0$。以下 $e_1=(1,0)^\top=\alpha p+\beta q$。必要时交换两方向及两正数，使 $\alpha\ne0$。

给 $m$ 个位置中的一组 $I$，记 $s=m+|I|$。选 $s$ 个锚点，每个给出已知的投影列 $a_j$、一个已知的定次多项式 $P_j(Y,B)$，以及只在证明中使用的正数 $g_j,h_j$。在 $Y=L(a_j)$ 处令 $N_j$ 为 $P_j$ 关于 $Y$ 的微分。假设有 $b_j>0$ 使
$$
 \begin{split}
 |P_j(L(a_j),B)|&\le C b_j,\\
 |N_j p|&\asymp b_j/g_j,\qquad |N_j q|\asymp b_j/h_j,\\
 |N_j e_1|&\asymp b_j|\alpha|/g_j .                                 \tag{2}
 \end{split}
$$
比较常数至多 $C$。各处的 $U_i$ 都为正。工作标号使用 (1) 中本标号的 $g,h$。要求下列 $s+1$ 个数表能按一个次序排列
$$
       \frac{U_i}{g}\ (1\le i\le m),\qquad
       \frac{U_i}{h}\ (i\in I),\qquad 1 .                           \tag{3}
$$
按该次序后项与前项的比，在先后两列数据之间增长至少 $H$ 倍。列数据的次序为锚点的一个排列，在其中插入工作标号。若 (3) 中常数一排第 $k$，把工作标号也插在第 $k$。允许同时处理所有可插在该处的工作标号，每次只插一列。若 $I\ne[m]$，在工作标号上还要求 $|\beta|/h\le C|\alpha|/g$。

**定理。** 当 $H$ 足够大，可以用
$$
                         2e+m-|I|                                   \tag{4}
$$
个公共实参数，对每个这样的工作标号读到
$$
                          \|y-Bz-L(a)\|_\infty                        \tag{5}
$$
的固定倍数估计，假设 (5) 至少为 $\max(\|p\|_\infty g,\|q\|_\infty h)/2$。使用一份固定有界的多项式表，读数是非零绝对值之比的有界次方根。全部界只依赖 $m,e,C$ 和多项式次数上限。各锚点的多项式系数、投影列及 $U_i$ 当作给定数据，公式和次数界对它们一致。实际使用的未知数只有 $B$ 和 $i\notin I$ 时 $C_i$ 的第二坐标。方向、$b_j,g_j,h_j$ 以及隐藏的 $g,h$ 均不作为参数。

<a id="minor"></a>

## 2　替换一行的代价

设有 $s+1$ 个正函数，含一列常数一。按行给出 $s+1$ 份数据，行列均按 (3) 的次序。记正矩阵为 $W$。任两行 $a<b$ 和任两列 $i<j$ 都有
$$
                    W_{ai} W_{bj}\ge H W_{aj}W_{bi}.
$$
因此恒等排列的乘积最大，任一非恒等排列至多是它的 $1/H$。消去相邻逆序即可。删去第 $k$ 行和常数列后，这个乘积不变，剩下的对角仍以同样的余量占优。

设 $A$ 是该子阵逐项乘模在 $[1/C,C]$ 内的数所得，允许负号。另给行 $v$，其各项的模至多是被删行对应项的 $C$ 倍，不含常数列。则
$$
                 A\text{ 可逆},\qquad
                 \|v A^{-1}\|_1\le C_{s,C}/H .                      \tag{6}
$$
事实上设原对角积为 $D$，取 $H$ 充分大，$|\det A|\ge D/(2C^s)$。将其中任一行换成 $v$，每个乘积补回常数一，给原先被换掉的行分配常数列。这样得到的排列一定不是恒等排列，因为常数列没有分配给第 $k$ 行。故替换行列式的模至多 $s! C^s D/H$。Cramer 法则给出 (6)。这一步没有估计 $A^{-1}$ 自己的范数。

<a id="proof"></a>

## 3　锚点的微分控制工作处的值

把 (4) 中所列数据留作未知公共参数，其余 $s$ 个坐标作为 [1984](1984_a_finite_list_from_a_small_logarithmic_differential.md#main) 的自变量。取
$$
          F_j=P_j(L(a_j),B),\qquad
          Z_r=(y-Bz-L(a))_r,\quad r=1,2.
$$
只为估计微分，对 $i\in I$ 把 $C_i$ 的变化在 $p,q$ 基中表示，对 $i\notin I$ 按 $e_1/\alpha$ 方向变化。这是自变量空间的可逆基变换，丝毫不改变等式 $dZ_r=\sum_j\lambda_j dF_j$ 的系数。

将每个 $dF_j$ 的行除以 $b_j$，它的各项来自 $U_i(a_j)N_j$ 在上述相应方向上的值。由 (2)，得到的正是 (6) 的矩阵 $A$。将 $dZ_r$ 除以
$$
                         M=\max(\|p\|_\infty g,\|q\|_\infty h).
$$
对于双坐标位置，两个方向的模分别至多 $M/g,M/h$。单坐标位置还须注意 $1/|\alpha|$ 可能很大。若在工作标号上也有
$$
                   |\beta|/h\le C |\alpha|/g ,                       \tag{7}
$$
则由 $e_1/\alpha=p+(\beta/\alpha)q$ 得 $\|e_1/\alpha\|_\infty\le(1+C)M/g$。这是定理对单坐标位置的额外要求。在 [1986](1986_derivatives_at_the_first_endpoint_as_anchor_equations.md#main) 中，(2) 的末项与 (7) 来自同一个方向比较。

于是 (6) 给出 $\sum_j|\lambda_j| b_j\le C' M/H$。应用 [1984 式 (1)](1984_a_finite_list_from_a_small_logarithmic_differential.md#main)，对每一 $r$ 能从公共参数及工作标号得到有限多个备选值，其中有一个与 $Z_r$ 相差至多 $C''M/H$。对模最大的分量取 $H$ 充分大，误差至多其模的一半。按该篇 (4) 估计这个非零值即得结论。只需逐标号有一个合格读数，不需知道是哪一个。$\square$

若 $\|p\|_\infty g$ 与 $\|q\|_\infty h$ 之一至少是另一个的两倍，则 (5) 的附加下界自动成立，读出的数除去一份未知公共单位即为占优行的固定倍数。这一条件不限制 $p,q$ 的夹角。

---

<a id="english"></a>

## Counting parameters by separated columns of the gradient matrix

Let $U_1,\ldots,U_m$ be known invertible linear coordinates on $\mathbb R^m$. Labels $(a,z,y)$ lie in $\mathbb R^m\times\mathbb R^e\times\mathbb R^2$. Write
$$
              L(a)=\sum_i U_i(a)C_i,\qquad y-Bz-L(a)=p g+q h
$$
with unknown columns $C_i$, an unknown $2\times e$ matrix $B$, independent vectors $p,q$ and positive $g,h$. Write $e_1=(1,0)^\top=\alpha p+\beta q$, interchanging the roles if necessary so $\alpha\ne0$.

Choose $I\subseteq [m]$, $s=m+|I|$. Each of $s$ anchors has a known column $a_j$ and a known bounded-degree polynomial $P_j(Y,B)$, and positive numbers $g_j,h_j$ used only for the estimates. Write $N_j$ for the differential in $Y$ at $Y=L(a_j)$. Assume for some positive $b_j$
$$
   |P_j(L(a_j),B)|\le Cb_j,\qquad
   |N_jp|\asymp b_j/g_j,\quad |N_jq|\asymp b_j/h_j,\quad
   |N_je_1|\asymp b_j|\alpha|/g_j
$$
with constants at most $C$. All $U_i$ are positive on the data. Consider the $s+1$ functions
$$
                U_i/g\ (1\le i\le m),\qquad U_i/h\ (i\in I),\qquad 1 .
$$
Assume they can be ordered so each consecutive ratio increases by at least $H$ between any earlier and later data rows. Insert the working label among the ordered anchors in exactly the position of the constant column. We can treat many labels separately using the same slot. On each working label require $|\beta|/h\le C|\alpha|/g$ if $I\ne[m]$ and
$$
         \|y-Bz-L(a)\|_\infty\ge M/2,\quad
                        M=\max(\|p\|_\infty g,\|q\|_\infty h).
$$

**Theorem.** For sufficiently large $H$, up to a bounded factor the norm on the left can be read from $2e+m-|I|$ real parameters, namely $B$ and the second coordinates of the $C_i$ for $i\notin I$. The readings are roots of bounded order of absolute ratios of nonzero polynomial values from a bounded menu. All bounds depend only on $m,e,C$ and the degree bound. The given columns, $U_i$ and polynomial coefficients are data. The directions and the scale factors are absent from the parameters.

**Minor estimate.** Let $W$ be the positive square matrix above, the constant column at $k$. Each $2\times2$ ordered diagonal product dominates the opposite product by at least $H$. Sorting adjacent inversions shows that every nonidentity product is bounded by the main product $D$ divided by $H$. Delete row and column $k$, and multiply entries by arbitrary real factors of moduli in $[1/C,C]$ to obtain $A$. Let $v$ be bounded in modulus entrywise by $C$ times the deleted row, omitting the constant column. Then $|\det A|\ge D/(2C^s)$ for large $H$, while replacing any row by $v$ gives determinant of modulus at most $s! C^s D/H$. Indeed assign the constant column to the replaced row in the full matrix, giving a nonidentity permutation. Hence $\|v A^{-1}\|_1\le C_{s,C}/H$.

**Proof.** Keep the stated parameters and use the other $s$ coordinates as the variables in Note 1984. Set $F_j=P_j(L(a_j),B)$ and $Z_r=(y-Bz-L(a))_r$. To estimate the differential only, vary $C_i$ along $p,q$ for $i\in I$ and along $e_1/\alpha$ otherwise. This is a change of basis in the variable space, leaving the coefficients of $dZ_r=\sum_j\lambda_j dF_j$ unchanged. Divide the rows $dF_j$ by $b_j$ to obtain $A$. Divide $dZ_r$ by $M$ to obtain a row of type $v$, since
$$
 \|p\|_\infty\le M/g,\qquad\|q\|_\infty\le M/h,\qquad
              \|e_1/\alpha\|_\infty\le (1+C)M/g
$$
where the last bound uses the working-label assumption for the single-coordinate positions. Thus $\sum_j|\lambda_j|b_j\le C'M/H$. The estimate of Note 1984 gives a finite list approximating each $Z_r$ to absolute error at most $C''M/H$. For a largest component this is at most half its modulus for large $H$. Apply the polynomial reading in that note. $\square$

If one of $\|p\|_\infty g,\|q\|_\infty h$ is at least twice the other, the norm assumption holds automatically and we read the dominant row up to a common unit and a bounded factor. No angle bound on $p,q$ is needed.
