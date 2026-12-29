# 1924　先乘上行的伸缩因子，保留第一次弯曲而不展开倒数

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [形式级数模型](1820_moving_both_coordinates_and_the_cost_of_varying_slope_jets.md#main) · [横向的秩](1830_horizontal_coefficients_must_span_almost_all_row_functions_before_first_bending.md#main) · [反复读取斜率](1923_feeding_slopes_back_to_the_sites_over_many_rounds.md#terminal) · [取消公共阶数](1925_how_early_the_horizontal_coordinates_must_depart_from_affine_motion.md#main) · [有限核验](../experiments/handbook_20261223/projected_velocities_and_slopes_on_stopped_rows.py) · [English proof](#english)

<a id="main"></a>

## 1　可以先扣掉每行一份已知的斜率

给点的实形式幂级数 $X_p,Y_p$ 和行的 $S_i,B_i$，$x_p=X_p(0)$ 在每行互异。行有自己的正整数 $n_i$，对其每个点要求
$$
            Y_p-S_i X_p-B_i=T^{n_i} f_i(p)+O(T^{n_i+1}).            \tag{1}
$$
每行的 $(x_p,f_i(p))$ 中任一直线至多含 $B$ 项。令 $b_p$ 是同一阶 $n_i$ 上使用点 $p$ 的最多行数。

允许每面旗给一份猜测 $G_{pi}(T)$，它和 $S_i$ 在某个 $0\le\beta_i\le n_i$ 以下一致。猜测在 $\beta_i$ 以后不必同行相同。要求在固定点，所有猜测的系数直到最大使用阶，都是固定个逐旗参数的次数至多 $(\log(2I))^C$ 的有理式，分母在该点共用且非零，$I$ 是关联总数，$C$ 固定。总可用 $G=0,\beta_i=0$，也可用 $G=S_i(0)$，让 $\beta_i$ 直到第一个非常数项或 $n_i$。

**定理。** 固定 $0<\epsilon<1$。设有一个公共正整数 $K$。在每行，$X_p$ 的所有 $K$ 阶以下的系数各为 $x_p$ 的仿射函数，且对某个正整数 $r$ 有
$$
   n_i-\beta_i<rK,\qquad
       r\le(1-\epsilon)\frac{\log\log(2I)}{\log\log\log(2I)}.         \tag{2}
$$
当 $I$ 趋于无穷，
$$
        \boxed{\quad I\le I^{o(1)}
                    [BJ+(\max b_p)(J+|P|)].\quad}                  \tag{3}
$$
没有对 $K$ 或最大使用阶的上界。$K$ 阶起横向系数可任意，同点的不同邻行也可以有完全不同的斜率级数。

<a id="multiply"></a>

## 2　逐轮增加 $K$ 阶精度

在行上写
$$
      X_p=C_i+D_i x_p+E_{pi},\qquad
       \deg C_i,\deg D_i<K,\quad D_i(0)=1,\quad E_{pi}=O(T^K).       \tag{4}
$$
单项行可取 $D_i=1$，再由本点值决定 $C_i$。第一轮在固定点给出 $(x_p,[T^1]X_p,\ldots,[T^{K-1}]X_p)$，取全部斜率。这样每面旗都知道 $D_i$，由本点值还知道 $C_i$。在 $K$ 阶及以后两者均按零填。若 $K=1$，它们直接取零和一。

令 $A^{(0)}_{pi}=G_{pi}$，保持如下性质
$$
        A^{(j)}_{pi}=D_i^j S_i+O(T^{q_{ij}}),
         \qquad q_{ij}=\min(n_i,\beta_i+jK).
$$
给出下一份读数
$$
             Z^{(j)}_{pi}=D_i^j Y_p-A^{(j)}_{pi}E_{pi}.              \tag{5}
$$
直接代入，得到
$$
 \begin{split}
  Z^{(j)}_{pi}={}&D_i^j(B_i+S_i C_i)+D_i^{j+1}S_i x_p\\
      &+D_i^j(Y_p-S_iX_p-B_i)
               +(D_i^j S_i-A^{(j)}_{pi})E_{pi}.                     \tag{6}
 \end{split}
$$
因此 $q_{i,j+1}$ 阶以下逐项仿射，斜率给出所求的 $D_i^{j+1}S_i$ 的前缀。对 $0\le j<r-1$，读这些斜率作下一轮的 $A^{(j+1)}$，尾部任意。列按 $T^0,T^1,\ldots$ 排列。最后 $j=r-1$ 时，$q_{ij}+K>n_i$，末项连本阶也为零。因 $D_i(0)=1$，本阶读数与 $f_i$ 仅差一个 $x_p$ 的仿射函数。

所有计算只需截至最大使用阶。在固定点，$E_{pi}$ 是已知量的仿射函数，(5) 只用次数 $O(r+1)$ 的多项式，最初的 $G$ 若有分母只需清一次。全部读数均允许此前任意合法的补值。一次读取 $D_i$，再读 $r-1$ 次，最后作弯曲检验，正好可用 [1923 第 3 节](1923_feeding_slopes_back_to_the_sites_over_many_rounds.md#terminal)。这就证明 (3)。$\square$

**为什么不用除法。** 即使 $D_i=1-u_iT$，倒数的第 $v$ 项也是 $u_i^v$，而使用阶没有上界。(6) 每前进一步仅多乘一次 $D_i$，最后还原弯曲只用常数项一。这也是允许 $\beta_i$ 很大的原因。

---

<a id="english"></a>

# 1924　Multiplying by the row dilation preserves the first bend without expanding its reciprocal

Give the sites real formal series $X_p,Y_p$ and the rows $S_i,B_i$. The abscissae $x_p=X_p(0)$ are distinct within each row. Row $i$ has its own positive integer $n_i$, with
$$
             Y_p-S_iX_p-B_i=T^{n_i}f_i(p)+O(T^{n_i+1})
$$
on its flags. No line contains more than $B$ pairs $(x_p,f_i(p))$ in a row. Let $b_p$ be the largest number of rows through $p$ at the same order $n_i$.

Allow a guess $G_{pi}$ at every flag, agreeing with $S_i$ below some $0\le\beta_i\le n_i$. The tails need not agree across a row. At a site all guessed coefficients through the largest order used must be rational functions of a fixed number of flag parameters, of degree at most $(\log(2I))^C$ with a common nonvanishing denominator, $I$ being the total number of flags and $C$ fixed. One may always use zero with $\beta_i=0$, or $S_i(0)$ up to the first nonconstant term or $n_i$.

**Theorem.** Fix $0<\epsilon<1$. Suppose a common positive integer $K$ has the following property. On each row the coefficients of $X_p$ below order $K$ are affine in $x_p$, and for some positive integer $r$,
$$
              n_i-\beta_i<rK,\qquad
      r\le(1-\epsilon)\frac{\log\log(2I)}{\log\log\log(2I)} .
$$
Then as $I\to\infty$,
$$
              I\le I^{o(1)}[BJ+(\max_p b_p)(J+|P|)] .
$$
There is no upper bound on $K$ or the largest order used. The horizontal coefficients from order $K$ onwards are unrestricted.

**Proof.** On each row write
$$
 X_p=C_i+D_i x_p+E_{pi},\qquad \deg C_i,\deg D_i<K,\qquad
 D_i(0)=1,\qquad E_{pi}=O(T^K).
$$
On a singleton choose $D_i=1$ and determine $C_i$ from its value. In the first round return all slopes of the coefficients of $X_p$ from order one through $K-1$ against $x_p$. This supplies $D_i$, and the value at the site then gives $C_i$. Extend both by zeros starting at order $K$. For $K=1$ they are simply zero and one.

Start with $A^{(0)}_{pi}=G_{pi}$. Maintain
$$
           A^{(j)}_{pi}=D_i^jS_i+O(T^{q_{ij}}),\qquad
             q_{ij}=\min(n_i,\beta_i+jK).
$$
The next readout has the identity
$$
 \begin{split}
  Z^{(j)}_{pi}
      &=D_i^jY_p-A^{(j)}_{pi}E_{pi}\\
      &=D_i^j(B_i+S_iC_i)+D_i^{j+1}S_i x_p\\
      &\quad +D_i^j(Y_p-S_iX_p-B_i)
                  +(D_i^j S_i-A^{(j)}_{pi})E_{pi}.
 \end{split}
$$
Every coefficient below $q_{i,j+1}$ is affine with the required slope from $D_i^{j+1}S_i$. For $0\le j<r-1$ take these slopes as the prefix of $A^{(j+1)}$, with arbitrary tails. Order the columns by $T^0,T^1,\ldots$. At $j=r-1$ we have $q_{ij}+K>n_i$, so the last term vanishes even at order $n_i$. Since $D_i(0)=1$, the terminal readout at that order differs from $f_i$ only by an affine function of $x_p$.

All calculations truncate at the largest order used. At a site $E_{pi}$ is affine in known data. The readout uses polynomials of degree $O(r+1)$, with one common denominator if needed for the initial guess. Every legal tail completion works. Reading $D_i$ once and the updated slopes $r-1$ times, then testing for bending, gives the claim by [1923](1923_feeding_slopes_back_to_the_sites_over_many_rounds.md#english). $\square$

Already for $D_i=1-u_iT$, the coefficient of order $v$ of the reciprocal is $u_i^v$. Multiplication here introduces only one more factor of $D_i$ per round. Recovering the bend uses just the constant coefficient.
