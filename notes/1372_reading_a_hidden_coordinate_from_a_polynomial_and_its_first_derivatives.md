# 1372　从一个多项式及其一阶导数读出一行，内部双缺口的相消

2026-12-24 UTC · 手册第 2 问 · [内插测试](1371_interpolating_projected_anchors_and_testing_a_single_omitted_curve.md#test) · [异常表](1369_a_finite_cone_cover_for_polynomial_tests_at_the_parameter_dimension.md#main) · [English proof](#english)

<a id="main"></a>

## 1　目标只需一行，且允许共同的未知单位

说一份预选函数 $W$ **读出** $g$，是指存在同一个 $c>0$，在保留的所有组和标号上
$$
                         C^{-1}c\,g(v)\le W(v)\le C c\,g(v).          \tag{1}
$$
$C$ 只依赖维数、固定次数及本篇的固定门槛。$c$ 可依赖所选组和测试参数，公式不需要知道它。读出 $h$ 同理。以下只在对应锥的非异常标号上工作，使用 1371 式 (4)。一份值的绝对值或梯度最大范数非零时，先取最大项，把 1371 的已知函数代入下文的公式。**若使用同一个最大项编号，取幂、取比值均只改变 (1) 的单位和常数。** 所有这样的编号和下文的指数，选择总数有固定上界。

设 $i$ 是左侧锚点，$\sigma_i$ 为 $\lambda_i$ 在工作组上的固定符号，并令
$$
   X=\widetilde g/|\lambda_i|,\qquad Y=\widetilde h/|\lambda_i|,
   \qquad
   A_i(X,Y)=C_i(\zeta_i+\sigma_i(pX+qY))=\sum_{a+b\ge1} c_{ab}X^aY^b.
$$
这里 $X,Y$ 都是正数，$A_i(X,Y)=C_i(Y_i(v))$。它们在组间连同 $Y/X$ 都至少增加 $H/4$ 倍，由 1371 式 (1)、(2) 得到。对右侧锚点反转组序，同时交换 $X,Y$ 及 $g,h$，得到同一模型。记
$$
             M_i(v)=\max_{a,b}|c_{ab}|X^aY^b>0 .
$$
公式不需要计算 $c_{ab},X,Y,M_i$，它们用于给标号分有限种情形。

<a id="read"></a>

## 2　没有严重相消时

固定 $0<\epsilon<1/2$。考虑 $|A_i(X,Y)|\ge\epsilon M_i$ 的标号。

若一个最大项为纯幂 $X^a$，用 $|\lambda_i|\,|C_i(Y_i)|^{1/a}$ 就读出 $g$，$Y^b$ 同理。若为混合项 $X^a Y^b$，$a,b>0$，先检查有无第二项至少为 $\delta M_i$，其中
$$
                          \delta=1/(100(B+1)^3).
$$
有时，固定这两个指数对。两项的大小之比在 $[\delta,\delta^{-1}]$ 内。若它们在两组都出现，$H$ 足够大时，只可能得到
$$
                     Y\asymp C_* X^\alpha,\qquad \alpha>1,            \tag{2}
$$
其中 $C_*$ 是指数对与系数给出的共同常数，$\alpha$ 为分子、分母至多 $B$ 的正有理数。因为同向指数差使比值严格分离，异向指数差若给出 $\alpha\le1$，则 $Y/X^\alpha=(Y/X)X^{1-\alpha}$ 仍严格分离。只出现于一组的此类指数对至多有定数个，各自所在组可舍去。由 (2)，用
$$
                  |\lambda_i|\,|C_i(Y_i)|^{1/(a+\alpha b)}
$$
读出 $g$。

最后设最大项是混合项，所有其余项均小于 $\delta M_i$。在该点，$X|\partial_X A_i|$ 与 $Y|\partial_Y A_i|$ 均在 $[M_i/2,2B M_i]$，因为其余项即使乘上各自次数，绝对值之和仍小于 $M_i/2$。以 $p^*,q^*$ 表示 $p,q$ 的对偶行，则
$$
           \nabla C_i(Y_i)=\sigma_i
                    \big((\partial_X A_i)p^*+(\partial_Y A_i)q^*\big).
$$
比较 $\|p^*\|_\infty/X$ 与 $\|q^*\|_\infty/Y$。两者在因子 $16B$ 内的标号只能在一组中出现，因为 $Y/X$ 按组增长。舍去该组，梯度的最大范数与 $M_i$ 乘两比值的较大者同阶，常数与两行的夹角无关。于是
$$
                   |\lambda_i|\frac{|C_i(Y_i)|}{\|\nabla C_i(Y_i)\|_\infty}
$$
按占优侧读出 $g$ 或 $h$。这一步允许两个物理方向任意接近平行。

因此，除去固定数量的组，条件 $|A_i|\ge\epsilon M_i$ 下的标号只有固定种读法。对右侧锚点使用交换后的版本。所有常数在 $H$ 充分大后均可保持不变。

<a id="inside"></a>

## 3　内部双缺口的两边都发生相消

现在两侧均有锚点，在 $L,J$ 各用一次测试。若两边的值都小于 $\epsilon M_i$，则每边均有另一项至少达到 $M_i/(2(B+1)^2)$。按前面的指数对论证，舍弃定数个组后，两边分别满足 (2)，指数记作 $\alpha,\beta>1$。由 1371 的行列式估计，在同一种指数对和系数下有
$$
         h/u_L\asymp C_1(g/u_L)^\alpha,\qquad
         g/u_J\asymp C_2(h/u_J)^\beta .
$$
写 $r=u_J/u_L$，消去 $h$ 得
$$
                   g/u_L\asymp C_3 r^{(\beta-1)/(\alpha\beta-1)} .
$$
于是仅用预选坐标就能读出 $g$。不必求两个多项式的根，更不需要知道相消后余下的数值。

**结论。** 在内部情形，若两份测试各自实际锥的异常表并集只删去每组一小部分，取足够多的工作组即可选出任意预定常数组，且每组保留固定正比例的标号，在这些标号上同一预选函数满足 (1)。具体做法是舍去上述有界个例外组，在每组保留数目最多的一种读法，再取具有同一读法的组。需要的组数及保留比例只依赖维数、次数和固定门槛，任意输入共用。$\square$

末端双缺口只给出一侧的 (2)，该关系本身不足以求出 $g$ 的尺度。此处须另作处理。

<a id="english"></a>

## English proof

A known function reads $g$ if it is comparable to $c g$ with a single unknown positive $c$ on all the retained labels, with comparison constants depending only on fixed data. Use the nonexceptional labels in 1371. For any evaluation of nonzero absolute value choose a largest summand there. Using the same summand index across labels, the known function is comparable up to a common unit. This remains true for fixed powers and ratios.

On the left write $X=\widetilde g/|\lambda_i|$, $Y=\widetilde h/|\lambda_i|$. All of $X,Y,Y/X$ increase between groups by factors at least $H/4$. Expand $C_i(\zeta_i+\sigma_i(pX+qY))=A_i(X,Y)$ with $\sigma_i$ the fixed sign of $\lambda_i$. The constant term vanishes. Let $M_i$ be the largest absolute monomial contribution. Fix $0<\epsilon<1/2$. If $|A_i|\ge\epsilon M_i$, a pure leading power reads the corresponding row by taking a root and multiplying by $|\lambda_i|$.

If two terms are comparable within $100(B+1)^3$, fix their exponent pairs. Unless they yield $Y\asymp C_* X^\alpha$ with $\alpha>1$, they can occur in only one group for large $H$. Indeed $X,Y,Y/X$ all grow, and so does $Y/X^\alpha$ for $0\le\alpha\le1$. Discard the bounded number of exceptional groups. For a leading term indexed by $a,b$ we can now use $|\lambda_i|\, |C_i(Y_i)|^{1/(a+\alpha b)}$ to read $g$.

For an isolated mixed maximum, $X|\partial_X A_i|$ and $Y|\partial_Y A_i|$ are both between $M_i/2$ and $2BM_i$. In the physical gradient the two summands are these derivatives times the dual rows $p^*,q^*$ up to sign. Discard at most one group where $\|p^*\|_\infty/X$ and $\|q^*\|_\infty/Y$ are comparable within $16B$. Else one summand dominates even when the dual rows are almost parallel. Hence $|\lambda_i|\,|C_i(Y_i)|/\|\nabla C_i(Y_i)\|_\infty$ reads one row. Reverse the groups and exchange the roles of the two rows on the right.

For an interior gap apply both tests at the nearest anchors. If both values are smaller than $\epsilon M_i$, in each expansion there is a second contribution of size at least $M_i/(2(B+1)^2)$. After bounded exceptions the two comparisons give $h/u_L\asymp C_1(g/u_L)^\alpha$ and $g/u_J\asymp C_2(h/u_J)^\beta$ with $\alpha,\beta>1$. Thus $u_L(u_J/u_L)^{(\beta-1)/(\alpha\beta-1)}$ reads $g$. The powers have a fixed finite menu. Retain the most frequent type and summand choices in each group, then groups making the same choices. From sufficiently many initial groups this gives any prescribed constant length with positive constant fractions retained. $\square$
