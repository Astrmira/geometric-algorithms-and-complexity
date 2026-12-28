# 1993　余量有共同线性表示时，按行方向给出降维的编码

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [任意条件数的主元选择](1992_pivot_rows_of_a_matrix_pencil_without_a_singular_value_bound.md#main) · [移动编码](1990_weak_nets_with_codes_moving_independently_for_each_target.md#differential) · [原判据](1991_two_differential_estimates_for_well_conditioned_projection_directions.md#main) · [有限核验](../experiments/handbook_20261223/row_pivots_and_affine_anchors.py) · [English proof](#english)

<a id="main"></a>

## 1　表示式的系数可以不设上界

设 $a\in\mathbb R^m$，$z\in\mathbb R^e$，$y\in\mathbb R^2$，有
$$
              y-Bz-La=p g+q h,\qquad g,h>0 ,
              \qquad M=\max(\|p\|_\infty g,\|q\|_\infty h).
$$
$p,q$ 为独立方向。假设工作组中同一个物理分量 $o$ 满足 $|(p g+q h)_o|\ge M/2$，且同一项取得 $M$。$h/g$ 逐组按充分大倍率分离。记 $L_o$ 为 $L$ 的第 $o$ 行。

给两个有 $m$ 列的矩阵 $W,V$，各有固定的 $s$ 行，叠起后列满秩。假定有一个线性形式 $D$ 满足下列两项。
$$
\begin{split}
 |(L_o-D)t|&\le C(\|p\|_\infty\|Wt\|_\infty+
                              \|q\|_\infty\|Vt\|_\infty)
                                &&(t\in\mathbb R^m),\\
 \|Va-\rho Wa\|_\infty&\le\epsilon h,\qquad
          C^{-1}h/g\le|\rho|\le C h/g
                                &&(\text{各工作标号}).             \tag{1}
\end{split}
$$
$\rho$ 可以逐标号选取正数或负数。要求 $D$、$B$ 以及 $W,V$ 每行的方向由 $c$ 个公共实参数按固定有限份有界复杂度的半代数公式给出。零行可单列。行向量本身的倍率及 $p,q,L$ 不必用这组参数给出。

**定理。** 若 $2(b+1)\le m,\ b\ge1$，则除去固定个组，可以用编码维数 $m-b$、公共参数数目 $c$ 的 [1989](1989_sample_representatives_for_codes_moving_with_common_parameters.md#main) 预读 (1) 所指的占优行，至共同单位和固定倍数。这里 $\epsilon>0$ 对 $C,m,s$ 充分小，比较常数不涉及任何非零奇异值的下界。若 $b\ge c+1$，则费用指数只需超过 $m-1$。

<a id="proof"></a>

## 2　只保留一个物理分量

对每个标号作 [1992](1992_pivot_rows_of_a_matrix_pencil_without_a_singular_value_bound.md#main) 的选择。由组间倍率及 (1)，每段例外区间最多碰到一组。去掉这些组。可以把全部公共核 $H$ 预列为关于那 $c$ 个参数的有限种公式，不需要知道最大子式的下标或行长。

给所用的 $H$ 选一组满秩的 $m-b$ 行组成 $\pi$，使 $\ker\pi=H$。若 $\pi a=0$，在 1992 式 (1) 取 $t=a,\ \sigma=0$，由本篇 (1) 得
$$
                 |(L_o-D)a|\le C_1\epsilon M .
$$
于是 $(y-Bz)_o-Da$ 的模与 $M$ 可比，直接作为一个编码坐标，余位补零。

若 $\pi a\ne0$，可取 $(\pi a)$ 的一个分量 $\ell(a)\ne0$，其余为 $\pi'a$，令
$$
      u=\left(\frac{\pi'a}{\ell(a)},\
                  \frac{(y-Bz)_o-Da}{\ell(a)}\right).               \tag{2}
$$
这是允许的 $m-b$ 个编码坐标，全部选择均可逐标号列出。用 $\pi$ 的右逆写
$$
           a'=a/\ell(a)=a_0(u)+t',\qquad t'\in H .
$$
在 $H$ 的一组基中，把 $t'$ 的坐标和 $\rho$ 作为隐变量。使用多项式
$$
                 E=Va'-\rho Wa',\qquad Z=u_{m-b}-(L_o-D)a' .
$$
这里 $H,\pi,W,V,L_o-D$ 在 [1990 第 3 节](1990_weak_nets_with_codes_moving_independently_for_each_target.md#differential) 中是允许的目标参数。若逐标号选用不同的公式，一共只有固定多种，可把这些多项式同时列出。

在变化 $(t,\sigma)\in H\times\mathbb R$ 上，用 1992 式 (1) 于 $a'$ 得
$$
             |dZ(t,\sigma)|\le C_2 (M/h)\|dE(t,\sigma)\|_\infty .
$$
故存在实数 $\lambda_j$ 使 $dZ=\sum_j\lambda_j dE_j$ 且 $\sum|\lambda_j|\le C_2M/h$。这是有限维线性泛函的保范延拓，先在 $dE$ 的像上定义即可，无须 $dE$ 单射。于是
$$
            \sum_j|\lambda_j E_j|
                 \le C_2\epsilon M/|\ell(a)|\le 2C_2\epsilon |Z| .
$$
取 $\epsilon$ 足够小，用 1990 得到 $|Z|$ 的读数。所需的 $|\ell(a)|$ 若含移动参数，用 [1984 第 4 节](1984_a_finite_list_from_a_small_logarithmic_differential.md#reading) 的根比较及 [1976 第 4 节](1976_reading_one_of_two_affine_forms_or_their_quotient.md#cones) 即可另读，参数增长指数为 $c$。所用位置有限，例外费用仅相加。恢复 $|(p g+q h)_o|$ 后吸收公共单位即得结论。$\square$

这里可在一个标号的不同候选编码之间选用不同的非零输出检验。若需要把编码分支一并记录，添加有限个取值标签可由有限分表或逐种另作一次预选，无须增加实编码维数。改变 $\rho$ 的符号也不改变结论。

---

<a id="english"></a>

## Moving codes from row directions when the remainder has a common linear representation

Suppose
$$
         y-Bz-La=p g+q h,\quad g,h>0,\quad
                   M=\max(\|p\|_\infty g,\|q\|_\infty h)
$$
for $a\in\mathbb R^m,\ z\in\mathbb R^e,\ y\in\mathbb R^2$. The two directions are independent. On all working groups let a fixed component $o$ have residual of modulus at least $M/2$, the same term attain $M$, and $h/g$ be separated between groups by sufficiently large factors.

Let $W,V$ have $s$ rows, $m$ columns and a stack of full column rank. Assume
$$
\begin{split}
 |(L_o-D)t| &\le C(\|p\|_\infty\|Wt\|_\infty+
                \|q\|_\infty\|Vt\|_\infty)\quad(t\in\mathbb R^m),\\
 \|Va-\rho Wa\|_\infty &\le \epsilon h,\qquad C^{-1}h/g\le|\rho|\le C h/g
\end{split}
$$
with a possibly different signed $\rho$ at every working label. The linear form $D$, matrix $B$ and the individual row directions of $W,V$ must be available by bounded-complexity semialgebraic formulas from $c$ common real parameters and fixed preselected data. Allow zero rows. The row magnitudes and $p,q,L$ are unrestricted.

**Theorem.** If $b\ge1,\ 2(b+1)\le m$, then outside boundedly many groups one can read the dominant row up to a common unit and bounded factors as in Note 1989 with code dimension $m-b$ and $c$ common parameters. Take $\epsilon$ sufficiently small in terms of $C,m,s$. No lower bound on nonzero singular values enters. For $b\ge c+1$ a cost exponent above $m-1$ suffices.

**Proof.** Use Note 1992. Each exceptional interval meets at most one group by the ratio bound. Enumerate all allowed kernels $H$ by the $c$ parameters, without the row lengths or pivot decisions. Choose a matrix $\pi$ of rank $m-b$ with kernel $H$. If $\pi a=0$, use Note 1992 with $t=a,\sigma=0$ to get $|(L_o-D)a|\le C_1\epsilon M$. In this case take $(y-Bz)_o-Da$ as a single code coordinate and pad with zeros.

Otherwise let $\ell(a)$ be a nonzero coordinate of $\pi a$ and write $\pi'a$ for the rest. Use
$$
            u=\left(\pi'a/\ell(a),\ ((y-Bz)_o-Da)/\ell(a)\right).
$$
A right inverse gives $a'=a/\ell(a)=a_0(u)+t'$ with $t'\in H$. Use the coordinates of $t'$ in a basis of $H$, together with $\rho$, as hidden variables in
$$
            E=Va'-\rho Wa',\qquad Z=u_{m-b}-(L_o-D)a' .
$$
The matrices here are allowed target coefficients in Note 1990. There are only boundedly many choices, so their tests may all be listed together.

For variations $(t,\sigma)\in H\times\mathbb R$, Note 1992 applied at $a'$ gives
$$
               |dZ(t,\sigma)|\le C_2 (M/h)\|dE(t,\sigma)\|_\infty.
$$
Extend the functional on the image of $dE$ without increasing its norm to get $dZ=\sum_j\lambda_j dE_j$ with $\sum|\lambda_j|\le C_2 M/h$. Thus
$$
    \sum_j|\lambda_j E_j|\le C_2\epsilon M/|\ell(a)|\le2C_2\epsilon |Z|.
$$
For sufficiently small $\epsilon$ use the differential reading of Note 1990. When $\ell(a)$ involves the moving parameters, read its absolute value separately by the root comparisons of Note 1984 and parameter cones of Note 1976 with growth exponent $c$. Combining the estimates recovers the absolute residual and hence the dominant row up to a common unit. The bounded list of coding branches can be treated separately without an extra real coordinate. $\square$
