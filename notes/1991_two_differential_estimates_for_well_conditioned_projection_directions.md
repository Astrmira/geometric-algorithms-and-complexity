# 1991　两次用对数微分，消掉条件良好的几个投影方向

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [第一次估值](1984_a_finite_list_from_a_small_logarithmic_differential.md#main) · [移动编码](1990_weak_nets_with_codes_moving_independently_for_each_target.md#differential) · [锚点梯度](1986_derivatives_at_the_first_endpoint_as_anchor_equations.md#main) · [有限核验](../experiments/handbook_20261223/moving_codes_and_two_differentials.py) · [English proof](#english)

<a id="main"></a>

## 1　一个双向检验

固定维数。用 [1985](1985_recovering_a_scale_by_separated_columns_of_the_gradient_matrix.md#main) 的记号，令 $a\in\mathbb R^m$ 为非零齐次列，$z\in\mathbb R^e,\ y\in\mathbb R^2$。考虑
$$
           y-Bz-L a=p g+q h,\qquad g,h>0,                           \tag{1}
$$
其中 $p,q$ 独立，$L$ 是二行 $m$ 列矩阵。假设某个固定分量 $o\in\{1,2\}$ 满足
$$
          |(p g+q h)_o|\ge M/2,\qquad
          M=\max(\|p\|_\infty g,\|q\|_\infty h).
$$
$B$ 是 $2\times e$ 矩阵。给定一组预选的独立列 $a_1,\ldots,a_b$，$1\le b<m$。另给有界个预选多项式 $F_j(L,B)$，次数有界。下面 $B$ 不参与第一次微分。

取常数 $C\ge1$。给线性映射 $W,V:\mathbb R^m\to\mathbb R^s$，其系数可以是未知实数。写 $w_i=W a_i,\ v_i=V a_i$，设 $w_i\ne0$。对每个 $i$ 要求
$$
  d_L (La_i)_o=\sum_j\lambda_{ij} d_L F_j,\qquad
  \sum_j|\lambda_{ij}F_j|\le
            C(\|p\|_\infty\|w_i\|+\|q\|_\infty\|v_i\|).             \tag{2}
$$
工作标号上各有一个非零实数 $\rho$，允许逐标号选择，满足
$$
 \begin{split}
     C^{-1}h/g\le|\rho|\le C h/g,\qquad
     &\|Va-\rho Wa\|\le\epsilon h ,\\
     \|v_i\|&\le |\rho|\,\|w_i\|/(2bC).
 \end{split}                                                        \tag{3}
$$
无下标的范数为欧氏范数。还要求 $Wa\ne0$，且列
$$
              \frac{w_1}{\|w_1\|},\ldots,\frac{w_b}{\|w_b\|},
                         \frac{Wa}{\|Wa\|}
                                                                         \tag{4}
$$
组成的矩阵最小奇异值至少 $1/C$，这里按定义域取最小值。

**定理。** $\epsilon>0$ 充分小只依赖上述固定界时，(1) 的第 $o$ 个分量可按 [1989](1989_sample_representatives_for_codes_moving_with_common_parameters.md#main) 读到绝对值。编码维数与公共参数数目分别为
$$
                         r=m-b,\qquad c=2e .                         \tag{5}
$$
特别是 $b\ge2e+1$ 时有 $r+c\le m-1$。给定的列和多项式可以从此前的固定有限份预选资料中取。$p,q,W,V,L$ 都不计入移动参数。若同一个物理方向在 $M$ 中占优，就读出了对应的行，至一份共同单位及有界倍数。

这里的条件是充分条件，尤其 (4) 要求定量独立，只知道线性无关还不够。第 4 节说明 (2)、(3) 中的量如何与锚点微分联系。

<a id="code"></a>

## 2　第一次用微分选中心

由 (2) 和 [1984](1984_a_finite_list_from_a_small_logarithmic_differential.md#main)，每个 $i$ 都有一份有限值表，只依赖 $B$ 和预选数据，能选到 $d_i$ 满足
$$
       |(La_i)_o-d_i|\le C_1(\|p\|_\infty\|w_i\|
                                  +\|q\|_\infty\|v_i\|).
$$
令 $D$ 为在各 $a_i$ 上取 $d_i$，在一个预选补空间上取零的线性形式。有限个 $d_i$ 的选择可以同时预列。这些函数的图有一致有界的半代数描述。

取一个核为 $\operatorname{span}(a_i)$ 的预选满秩映射 $\pi:\mathbb R^m\to\mathbb R^{m-b}$。由 (4) 可知 $\pi a\ne0$。在 $\pi a$ 中选非零坐标 $\ell(a)$，其余坐标记为 $\pi' a$。可以逐个图表处理，至多 $m-b$ 个。使用编码
$$
               u=\left(\frac{\pi'a}{\ell(a)},
                   \frac{(y-Bz)_o-Da}{\ell(a)}\right).             \tag{6}
$$
这里把 $B$ 当作公共参数。其余数值仅用原标号及预选数据。有限值函数消元后由有界次方程给出，在实际参数处保留非零的一元方程，故这是 [1988](1988_partitioning_moving_algebraic_codes_and_counting_crossings_on_a_slice.md#main) 允许的编码。若分母为负，可将 $a,z,y$ 同时反号理解，或如下直接用绝对值计误差。

<a id="recover"></a>

## 3　第二次用微分消去未编码坐标

把 $a'=a/\ell(a)$ 写成
$$
                     a'=a_0(u)+\sum_i t_i a_i ,
$$
其中 $a_0$ 是已知的仿射函数，用投影的固定右逆并补回坐标一。以 $t_1,\ldots,t_b,\rho$ 为隐变量，取多项式
$$
          E=V a'-\rho W a',\qquad
          Z=u_r-(L_o-D)a' .
$$
$L_o$ 为 $L$ 的第 $o$ 行。此处 $V,W,L_o-D$ 都可当作不计入 (5) 的目标公共系数。实际值满足
$$
          \|E\|\le\epsilon h/|\ell(a)|,\qquad
                      |Z|\ge M/(2|\ell(a)|).
$$

对 $t_i$ 的微分列是 $v_i-\rho w_i$，对 $\rho$ 的微分列是 $-Wa'$。相应除以 $|\rho|\|w_i\|$ 和 $\|Wa'\|$。按 (3)、(4)，所得矩阵只差列符号和算子范数至多 $1/(2C)$ 的扰动，故最小奇异值至少 $1/(2C)$。将 $dZ$ 也按相同列尺度除。其末项为零，前 $b$ 项的模各至多
$$
 \frac{C_1(\|p\|_\infty\|w_i\|+\|q\|_\infty\|v_i\|)}
                 {|\rho|\|w_i\|}\le C_2 M/h .
$$
所以有 $dZ=\sum_j\mu_j dE_j$，$\|\mu\|\le C_3 M/h$，从而
$$
                 \sum_j|\mu_j E_j|\le 2 C_3\epsilon |Z| .
$$
取 $\epsilon$ 足够小，[1990 第 3 节](1990_weak_nets_with_codes_moving_independently_for_each_target.md#differential) 给出 $|Z|$ 的读数。最后在本标号乘已知的 $|\ell(a)|$。这证明 (5)。$\square$

<a id="source"></a>

## 4　从参数变化得到候选的两个线性映射

这里给一个构造，不断言所构造的列一定满足 (4)。设在 $L$ 的变化空间内有一个满射线性参数化
$$
                  \delta L(\xi)a=p\,\langle Wa,\xi\rangle+
                                   q\,\langle Va,\xi\rangle .
$$
若所有 $\|\xi\|\le1$ 的变化在给定的约束 $|d_L F_j(\delta L)|\le b_j$ 内，且该约束集又包含于这份变化椭球的 $C_4$ 倍中，$|F_j|\le b_j$，则 (2) 成立，常数至多 $C_4$。这是中心对称凸体的线性对偶。事实上支撑函数是 $\min\sum|\lambda_j|b_j$，其中 $\sum\lambda_j d_LF_j$ 给出所求线性形式。椭球的支撑函数正是相应行向量的欧氏范数。若需要先得到有界的约束集，可以加入坐标形式并给出正的足够大界。

在工作标号处，若还有一个物理微分 $N$ 满足对全部 $\|\xi\|\le1$
$$
       |N\delta L(\xi)a|\le\epsilon b_*,\qquad
             |N p|\asymp b_*/g,\quad |Nq|\asymp b_*/h ,
$$
那么取 $\rho=-Np/Nq$ 就得 (3) 的第一行，误差只改变固定倍数。第二行可在 $\|v_i\|/\|w_i\|$ 都远小于工作处 $h/g$ 时得到。该条件针对若干列同时成立。由此可见，除了 [1987](1987_at_most_two_chains_of_projection_rows_after_omitting_three_coordinates.md#main) 的比值链，在使用此法时还须研究标准化以后几乎相关的变化方向。

---

<a id="english"></a>

## Two uses of the differential estimate for well-conditioned projection directions

Use the notation of Note 1985 with $a\in\mathbb R^m$ a nonzero homogeneous column, $z\in\mathbb R^e,\ y\in\mathbb R^2$ and
$$
                       y-Bz-La=p g+q h,\qquad g,h>0 .
$$
Here $p,q$ are independent and $L$ has two rows. Suppose a fixed component $o$ has absolute residual at least $M/2$ where $M=\max(\|p\|_\infty g,\|q\|_\infty h)$. Preselect independent columns $a_1,\ldots,a_b$, $1\le b<m$, and boundedly many bounded-degree polynomials $F_j(L,B)$. Keep $B$ fixed in differentiating $L$.

For linear maps $W,V:\mathbb R^m\to\mathbb R^s$ write $w_i=Wa_i\ne0,\ v_i=Va_i$. Their coefficients may be unknown. For some $C\ge1$ suppose
$$
 d_L (La_i)_o=\sum_j\lambda_{ij} d_L F_j,\qquad
 \sum_j|\lambda_{ij}F_j|\le C(\|p\|_\infty\|w_i\|+\|q\|_\infty\|v_i\|).
$$
Each working label may choose a different nonzero $\rho$ with
$$
 C^{-1} h/g\le|\rho|\le C h/g,\quad
       \|Va-\rho Wa\|\le\epsilon h,\quad
       \|v_i\|\le|\rho|\|w_i\|/(2bC).
$$
Require $Wa\ne0$ and least singular value at least $1/C$ for the matrix with columns
$$
                 w_1/\|w_1\|,\ldots,w_b/\|w_b\|,\ Wa/\|Wa\| ,
$$
taking the minimum on the domain.

**Theorem.** For sufficiently small $\epsilon$ in these fixed bounds the absolute residual in component $o$ is readable as in Note 1989 with code dimension $m-b$ and common parameter count $2e$. Their sum is at most $m-1$ if $b\ge2e+1$. The given columns and polynomials may be chosen from any fixed finite preselection. The directions, $W,V,L$ are absent from the moving parameters. If one physical term always dominates in $M$, this reads the corresponding row up to a common unit and bounded factors.

**First estimate.** By Note 1984 choose $d_i$ from a finite semialgebraic list in $B$ and the preselected data such that
$$
       |(La_i)_o-d_i|\le C_1(\|p\|_\infty\|w_i\|+\|q\|_\infty\|v_i\|).
$$
Let the linear form $D$ take these values on $a_i$ and vanish on a preselected complement. Choose a fixed surjection $\pi$ with kernel spanned by the $a_i$. The singular value condition implies $\pi a\ne0$. In each of the boundedly many charts choose a nonzero coordinate $\ell(a)$ of $\pi a$ and denote the rest by $\pi'a$. Use the code
$$
             u=\left(\frac{\pi'a}{\ell(a)},
                    \frac{(y-Bz)_o-Da}{\ell(a)}\right).
$$
It uses only $B$ as moving parameters. Finite semialgebraic lists give the required root descriptions after elimination.

**Second estimate.** Write $a'=a/\ell(a)=a_0(u)+\sum_i t_i a_i$ using a fixed right inverse of $\pi$. With hidden variables $t_1,\ldots,t_b,\rho$ set
$$
             E=Va'-\rho Wa',\qquad Z=u_r-(L_o-D)a'
$$
where $r=m-b$. The matrices in this display can be arbitrary common coefficients of a target. At the true values $\|E\|\le\epsilon h/|\ell(a)|$ and $|Z|\ge M/(2|\ell(a)|)$. The columns of $dE$ are $v_i-\rho w_i$ and $-Wa'$. Divide them by $|\rho|\|w_i\|$ and $\|Wa'\|$ respectively. Up to signs the new matrix differs from the matrix of unit vectors by an operator of norm at most $1/(2C)$, and has least singular value at least $1/(2C)$. Under the same divisions the last entry of $dZ$ is zero and the other entries have moduli at most
$$
         C_1(\|p\|_\infty\|w_i\|+\|q\|_\infty\|v_i\|)/
                      (|\rho|\|w_i\|)\le C_2 M/h .
$$
Consequently $dZ=\sum_j\mu_j dE_j$ with $\|\mu\|\le C_3 M/h$, giving $\sum_j|\mu_jE_j|\le2 C_3\epsilon|Z|$. Apply Note 1990, Section 3, and multiply the reading by the known $|\ell(a)|$. $\square$

**A source of candidate maps.** Suppose $\delta L(\xi)a=p\langle Wa,\xi\rangle+q\langle Va,\xi\rangle$ parametrizes variations surjectively. Assume the image of the unit ball lies in the body $|d_L F_j(\delta L)|\le b_j$ and the body lies in $C_4$ times this ellipsoid, with $|F_j|\le b_j$. Then the first differential condition follows by linear programming duality. The support function of the body is the minimum of $\sum|\lambda_j| b_j$ under the indicated linear representation, and that of the ellipsoid is the Euclidean norm of the corresponding row. Positive bounds on coordinate forms may be added for boundedness.

At a working label, if $|N\delta L(\xi)a|\le\epsilon b_*$ on the unit ball with $|Np|\asymp b_*/g$ and $|Nq|\asymp b_*/h$, take $\rho=-Np/Nq$ to get the first two estimates involving $\rho$ up to fixed factors. The bound for $v_i$ follows if the reference ratios $\|v_i\|/\|w_i\|$ are sufficiently small compared with $h/g$ at work. This does not guarantee the singular value condition. Near dependence after normalization remains an issue in applying the criterion.
