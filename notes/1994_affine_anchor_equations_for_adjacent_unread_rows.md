# 1994　仿射锚点方程完全消去相邻缺口，不要求任何角度或条件数下界

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [两行测试](1986_derivatives_at_the_first_endpoint_as_anchor_equations.md#main) · [主元编码](1993_moving_codes_from_the_row_directions_of_two_linear_maps.md#main) · [投影分割](1976_reading_one_of_two_affine_forms_or_their_quotient.md#common) · [有限核验](../experiments/handbook_20261223/row_pivots_and_affine_anchors.py) · [English proof](#english)

<a id="main"></a>

## 1　仿射性只要求在末两维成立

令 $m=t+1$，物理标号为 $(a,z,y)$，$a$ 是一个 $t$ 维点的齐次列，$z$ 有 $e$ 个坐标，$y\in\mathbb R^2$。给定
$$
                    y-Bz-L a=p g+q h,\qquad g,h>0                  \tag{1}
$$
且 $p,q$ 独立。考虑已有的有序组，每组占目标的固定正比例，$h/g$ 在组间按充分大的倍率增长。可以像 [1987 第 3 节](1987_at_most_two_chains_of_projection_rows_after_omitting_three_coordinates.md#parameter) 那样在长段上固定占优的物理项和模最大的分量，后者逐组取正比例同色部分即可。

预选有限多份测试
$$
                  T(a,Y;\theta)=N(a,\theta)Y+d(a,\theta) ,
                         \qquad Y\in\mathbb R^2                       \tag{2}
$$
其中 $N$ 是二元行。$N,d$ 的系数可用定复杂度半代数函数给出，允许有限多值，在实际参数处所选值要存在。$c_0$ 个公共参数 $\theta$ **已经包括给出 $B$ 的数据**。$L$ 不作为 (2) 的输入参数。假设每个待用标号能选一个测试及一个 $b>0$ 使
$$
 \begin{split}
     |T(a,La;\theta)| &\le\epsilon b,\\
        C^{-1}b/g\le|Np|&\le Cb/g,\qquad
                 C^{-1}b/h\le|Nq|\le Cb/h .                          \tag{3}
 \end{split}
$$
$C$ 固定，$\epsilon>0$ 充分小。$b$ 及测试编号可以逐标号不同。

**定理。** 若
$$
                           m\ge2(c_0+4),                              \tag{4}
$$
则在 [1978](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#main) 的局部框架内，按任意 $P>t$ 的新增子表预算可以读出占优行。除原来已有的费用，新增子表可使子比值都至多 $R/2$、子比值的 $P$ 次幂之和占 $R^P$ 的任意小比例。只需足够多的有序组。读数单位数、比较因子及所需组间倍率只依赖固定复杂度、$m,e,c_0,C$，不依赖分割深度及方程总表的长度。

实际用途是 $e=1,\ c_0=2$。这时 $d=t+3\ge14$ 即可。在少投影三维的局部二分中，若每对余下相邻行都可在所取组上使用 (3)，就能处理这些缺口，且费用指数只需超过 $d-3$。这项附加条件不要求所有物理变量上的分割多项式都是一次式。

<a id="select"></a>

## 2　先选投影代表，再为矩阵空间选基

把 $2\times m$ 矩阵看作 $2m$ 维向量。用 [1976 第 3 节](1976_reading_one_of_two_affine_forms_or_their_quotient.md#common) 的 $t$ 维投影分割，每个非空部有一个代表。保留实际 $L,\theta$。对每个代表 $a'$、每个测试及其合格取值，给出线性形式
$$
                 A(X)=N(a',\theta) X a' .
$$
给这种形式一个正权重分母 $b'$，允许它遍历满足 $|T(a',L a';\theta)|\le\epsilon b'$ 的一段闭区间。为免无穷，先用一份正的共同下限和有限上限，包住实际全部 $b$。上下限只用于选择。再加上 $2m$ 个坐标形式，其常数项为零，各给足够大的正分母也满足同一残差要求。可以限于实际会用的有限值分支。若公式的取值有多种，各代表的值集在此是有限集。

从这些 $A/b'$ 中选行列式模最大的一组基，紧性和坐标形式保证能取且行列式非零。记基为 $A_i/b_i$，$1\le i\le2m$，相应常数项未经缩放记为 $d_i$。定义矩阵 $L_0$ 和对偶基 $Z_i$：
$$
                    A_i(L_0)+d_i=0,\qquad
                    A_j(Z_i)=\mathbf1_{i=j}.                         \tag{5}
$$
它们只依赖选中的未缩放形式，不用 $b_i$。特别地，给出代表、测试和分支后，$L_0,Z_i$ 可由 $\theta$ 用有界复杂度公式给出。可先将全部有限选择列出。由 (3) 在该基上的残差界，
$$
              L-L_0=\sum_i \sigma_i b_i Z_i,\qquad |\sigma_i|\le\epsilon .
                                                                         \tag{6}
$$

给定某个 $i$ 和某一测试，考察是否存在合格分支及上述区间内的 $b'$，使
$$
             |T(a,La;\theta)|\le\epsilon b',
              \qquad |N(a,\theta)\, b_i Z_i a|>b'.                  \tag{7}
$$
此检验在每个代表处为假，否则用该行替换基的第 $i$ 行就能增加行列式模。它只关于 $a$，其余作为系数，故在除去 $O(v^{t-1})$ 个投影部后也对全部标号为假，其中 $v$ 是投影分辨率。对所有测试及 $i$ 取并，计数常数可依赖原表长。取足够小的门槛常数 $\xi$，投影部递归门槛为 $\lceil\xi K/v^{t-1}\rceil$。如无达标部，每组只损失预定的小比例。对余标号的实际选择有
$$
                       |N b_i Z_i a|\le b\qquad(1\le i\le 2m).      \tag{8}
$$
最大化及 (7) 的判定都没有要求用者预知 $L$。它们只用来证明某份预选方案合格。

<a id="calibration"></a>

## 3　投影代表给出的中心能同时控制全部方向

以 $p^*,q^*$ 表示 $p,q$ 的对偶基。构造各有 $2m$ 行的矩阵
$$
            w_i=b_i p^* Z_i,\qquad v_i=b_i q^* Z_i,\qquad W=(w_i),\ V=(v_i).
$$
叠起后列满秩，因为 $Z_i$ 张成全体矩阵。取 $D=(L_0)_o$，由 (6) 对任意 $t'\in\mathbb R^m$ 同时有
$$
       |(L_o-D)t'|\le 2m\epsilon
        \big(\|p\|_\infty\|Wt'\|_\infty+\|q\|_\infty\|Vt'\|_\infty\big).
$$
由 (8) 及 (3)，取 $\rho=-Np/Nq$，则 $|\rho|\asymp h/g$ 且 $\|Va-\rho Wa\|_\infty\le C h$。把 $W,V$ 都乘 $\epsilon$，恰得 [1993 式 (1)](1993_moving_codes_from_the_row_directions_of_two_linear_maps.md#main)，常数只依赖 $m,C$，末项误差因子为 $C\epsilon$。

每个行方向只需 $Z_i$ 及相应对偶基向量的方向，$b_i$ 消去。两个对偶方向各用一个实参数，选非零坐标归一即可。故公共参数数目为 $c=c_0+2$，取 1993 中可消的列数 $c+1=c_0+3$，(4) 恰保证其条件。所得编码维数加参数数目为 $m-1=t$。该篇及 [1989](1989_sample_representatives_for_codes_moving_with_common_parameters.md#main) 给出结论。$v$ 先取充分大以支付投影子表的 $O(v^t)(C'/v)^P$，再为每一固定选择取 1989 的分辨率。预选总数只影响后一步常数，不改变次数及单位数。$\square$

<a id="polynomials"></a>

## 4　哪些多项式会直接给出 (3)

在 [1986 式 (1)](1986_derivatives_at_the_first_endpoint_as_anchor_equations.md#main) 的仅余方向情形，若 $Q(a,Y,B)$ 对 $Y$ 的总次数至多为反对角线阶数 $n$，则
$$
               \partial_{Y_1}^{\,n-1}Q(a,Y,B)/(n-1)!
$$
关于 $Y$ 仿射。用该篇固定物理方向的选择，其梯度有 (3) 的双向界。常数项的界可任意收紧。确实该式在 $La$ 的值若大于 $\epsilon b$，则至少一个 $i+j=n-1$ 的原缩放项 $|c_{ij}|g^i h^j$ 达到 $c'\epsilon A$。与 $|c_{i+1,j}|g^{i+1}h^j$ 比较，直接由两个零端系数读出 $g$，比较倍数允许依赖预定的 $\epsilon$。因此可以只保留满足 (3) 的分支。

取 $c_0=2e$，条件 (4) 为 $m\ge4e+8$。对这样的维数，在 [1987](1987_at_most_two_chains_of_projection_rows_after_omitting_three_coordinates.md#main) 的两链等余留情形中，还能要求每个未读行对的测试在反对角线以上有更高次数。若有足够多的组在最高次就出现反对角线，可直接用本篇。具体操作是每组先按是否为最高次取多数类，再取同类的长组序列。若某对仍不读，保留的就是非最高次类，对其余各对依次做同样选择。各多项式对 $Y$ 的次数可按实际参数专门化后判定，若全局次数更高，使用预选的逐标号截断式亦可。**此处只省去实际消失的高次项。** 高次项很小而非零时，还不能据此把它们删去。

---

<a id="english"></a>

## Affine anchor equations handle an adjacent gap with no conditioning assumption

Write $m=t+1$ and use homogeneous $a$ from a $t$-dimensional projection, with $z\in\mathbb R^e,\ y\in\mathbb R^2$. Suppose $y-Bz-La=p g+q h$ for independent $p,q$ and positive $g,h$ with $h/g$ strongly separated between ordered groups of fixed positive relative size. As in Note 1987 one can retain a long sequence with common dominant physical term and largest component $o$.

Preselect finitely many tests $T(a,Y;\theta)=N(a,\theta)Y+d(a,\theta)$ affine in the last two variables. Their coefficients may use bounded-complexity semialgebraic formulas with finite value sets. The $c_0$ common real parameters include the data for $B$. The tests do not take $L$ as an input parameter. Each working label may use a different test and $b>0$ satisfying
$$
     |T(a,La;\theta)|\le\epsilon b,\qquad
             |Np|\asymp b/g,\qquad |Nq|\asymp b/h
$$
with comparison factor $C$ fixed and $\epsilon>0$ sufficiently small.

**Theorem.** For $m\ge2(c_0+4)$ a common dominant row is readable in the local framework of Note 1978, with additional sublist costs at any power $P>t$. The new sum of powers can be made an arbitrarily small fraction of $R^P$ and each subratio at most $R/2$. Start with sufficiently many groups. The bounds on units, comparison factors and necessary separation do not depend on partition depth or the length of the test list. For $e=1,\ c_0=2$ this works at $d=t+3\ge14$.

**Choosing the basis.** Partition the $t$-dimensional projection as in Note 1976, Section 3. With the actual $L,\theta$ fixed, at each representative $a'$ and test value form the linear functional $A(X)=N(a',\theta)Xa'$ on the space of two-row matrices. Allow positive denominators $b'$ between a common strictly positive lower and finite upper bound including all actual $b$, requiring $|T(a',La';\theta)|\le\epsilon b'$. Add the $2m$ coordinate functionals with zero constant term and sufficiently large denominators satisfying the same residual requirement. Select a maximum absolute determinant basis $A_i/b_i$ from this compact collection. Write $d_i$ for the corresponding unscaled constants and define
$$
          A_i(L_0)+d_i=0,\qquad A_j(Z_i)=\mathbf1_{i=j}.
$$
These use only the unscaled data. Given the selected indices, $L_0,Z_i$ are bounded-complexity functions of $\theta$. All finite choices can be listed in advance. The residual bound gives
$$
               L-L_0=\sum_i \sigma_i b_i Z_i,\qquad|\sigma_i|\le\epsilon.
$$

For each $i$ and test ask whether there exists a branch and allowed $b'$ satisfying the residual bound and $|N(a,\theta)b_i Z_i a|>b'$. This is false at every representative by determinant replacement. It is a semialgebraic test of $a$ alone, with actual parameters as coefficients. At projection resolution $v$ it is therefore false outside $O(v^{t-1})$ parts. Take the union over tests and $i$ and use threshold $\lceil\xi K/v^{t-1}\rceil$ with sufficiently small $\xi$. If no subthreshold is reached each group loses only a prescribed small fraction. For the actual choice at every remaining label,
$$
                            |N b_i Z_i a|\le b .
$$

**One center for all directions.** Let $p^*,q^*$ be the dual basis. Set $w_i=b_i p^*Z_i,\ v_i=b_i q^*Z_i$ to form $W,V$. The stack has full column rank since the $Z_i$ span all two-row matrices. For $D=(L_0)_o$ we have simultaneously for every $t'\in\mathbb R^m$
$$
 |(L_o-D)t'|\le2m\epsilon
       \big(\|p\|_\infty\|Wt'\|_\infty+\|q\|_\infty\|Vt'\|_\infty\big).
$$
Taking $\rho=-Np/Nq$ gives $|\rho|\asymp h/g$ and $\|Va-\rho Wa\|_\infty\le C h$. Scale both matrices by $\epsilon$ to obtain Note 1993, equation (1), with constants independent of $\epsilon$ and error factor $C\epsilon$.

A row direction uses just $Z_i$ and the direction of the corresponding dual vector. The $b_i$ are immaterial. Each of the two dual directions costs one parameter after choosing a nonzero coordinate for normalization. Use $c=c_0+2$ and eliminate $c+1$ columns in Note 1993. The dimension assumption is precisely what is required. Code dimension plus common parameter count is $m-1=t$. First take $v$ sufficiently large for the projection sublists, then choose the resolutions in Note 1989 separately for the preselected possibilities. This proves the claim. $\square$

**Application.** In the direction case of Note 1986, suppose the degree of $Q(a,Y,B)$ in $Y$ is at most the antidiagonal order $n$. Then $\partial_{Y_1}^{n-1}Q/(n-1)!$ is affine in $Y$ and the physical derivative estimates there give the required gradient bounds. If its value at $La$ exceeds $\epsilon b$ in modulus, some order $n-1$ scaled entry $|c_{ij}|g^ih^j$ is at least $c'\epsilon A$. Comparison to the order $n$ entry indexed by $(i+1,j)$ reads $g$ directly using two first-endpoint coefficients. Thus the residual requirement can be enforced with any fixed small $\epsilon$.

With $c_0=2e$ the dimension requirement is $m\ge4e+8$. For each remaining unread pair in Note 1987 one can then require a degree strictly above the antidiagonal order. Retain a majority type in each group and a common type on a long subsequence, applying the theorem to the top-degree type and repeating for the bounded number of pairs. A specialized polynomial of smaller degree may use a prelisted truncation when the higher coefficients vanish exactly. Small nonzero higher terms cannot yet be deleted by this argument.
