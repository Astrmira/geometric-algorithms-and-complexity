# 1382　两个尺度反向时，用物理高阶偏导直接读出一行

2026-12-24 UTC · 手册第 2 问 · [两批尺度](1381_removing_the_constant_part_of_an_interpolated_row_at_a_gap.md#shift) · [单项读数](1372_reading_a_hidden_coordinate_from_a_polynomial_and_its_first_derivatives.md#read) · [English proof](#english)

<a id="main"></a>

## 1　按单项式贡献给出读数判据

设实际测试是平面多项式 $C$ 在某个点的值，以及同一点的所有物理坐标纯偏导 $\partial_j^r C$，$j=1,2$，$1\le r\le B$，次数 $\deg C\le B$。这些值的绝对值在非零时可按 1379 式 (4) 用预选函数读到固定倍率内，允许每份有一个全组通用的未知单位。令
$$
               A(X,Y)=C(z+pX+qY)=\sum c_{ab}X^aY^b.
$$
$z,p,q$ 固定但未知，$p,q$ 独立。$X,Y$ 是这个测试点的坐标，允许任意符号。每个标号记
$$
                 M=\max |c_{ab}X^aY^b|>0 .
$$
称贡献至少 $\delta M$ 的项为大项，$\delta=1/(100(B+1)^4)$。只假定被称为真行的量为某个正线性行除以已知的正函数，再乘固定单位与有界正因子。另一量若是已知读数，同样允许单位及有界因子。读出任一真行即可。设跨组分离的倍率充分大，只依赖 $B$ 及这些固定因子。

**引理。** 除去固定数量的组，以下情形都有有限种读法，意味着只需按固定种数给标号着色，单色子表上可读出一行。

1. $|X|$ 递减，$|Y|$ 递增，二者都是真行的尺度。只要有非常数大项即可。
2. 两者一真一已知。若二者反向，或 $|X|,|Y|,|Y/X|$ 都递增，只要有大项含真行变量即可。

交换变量或者反转组序后的版本同样成立。组内不要求可比。

<a id="proof"></a>

## 2　主项并列时选最高阶的偏导

由给定的大项开始，同时包含所有更大的项。用 $N=(B+1)^2$ 及一个只依赖 $B$ 的足够小的 $\eta>0$，不断纳入至少为当前最小入选量 $\eta$ 倍的项。最多 $N$ 步后，入选项都至少为 $\delta\eta^N M$，所有未选项均小于最小入选项的 $\eta$ 倍。因为只做固定次数的求导，$\eta$ 可取到满足 $N 2^{2B}(B+1)!^2\eta<1/100$。

如果只选中一项，$|A|\asymp M$。已知另一个尺度时直接除幂再开根。两个都未知时，纯幂直接开根，孤立混合项用 1372 的一阶梯度论证。具体地，$|X A_X|,|Y A_Y|$ 均在 $M/2$ 与 $2BM$ 之间。记 $p^*,q^*$ 为基 $p,q$ 的对偶行，则梯度为 $A_X p^*+A_Y q^*$。去掉至多一组，可让 $\|p^*\|_\infty/|X|,\|q^*\|_\infty/|Y|$ 之一以超过 $16B$ 倍占优。于是 $|A|/\|\nabla C\|_\infty$ 读出相应尺度。正负号不影响估计。

若选中至少两项，它们的每一对都给出 $|X|^e|Y|^f\asymp c_*$，其中 $e,f$ 为指数差，$c_*>0$ 是共同单位。若 $e=0$ 或 $f=0$，每对只能出现在一组，删去。已知一个尺度时立即读出另一个。余下为反向变化且都未知的情形。若 $e,f$ 异号，也只能在一组出现，删去。因此入选项有同一个严格最大的第一指数和第二指数，记作 $(a_*,b_*)$，两者均正。

用常数 $D_B$ 充分大的比较，再删至多一组，使上述两个对偶尺度之一至少是另一项的 $D_B$ 倍。设 $\|p^*\|_\infty/|X|$ 占优，选 $j$ 使 $|p_j^*|=\|p^*\|_\infty$。作第 $a_*$ 阶物理导数，乘 $(X/p_j^*)^{a_*}$。在归一化多项式 $A(Xx,Yy)$ 上，此等于
$$
        (\partial_x+\theta\partial_y)^{a_*}\ \text{在 }(1,1)
                  \text{ 的值},\qquad
                   \theta=\frac{X q_j^*}{Y p_j^*},\quad
                   |\theta|\le D_B^{-1}.
$$
$\partial_x^{a_*}$ 在入选项中只留下 $(a_*,b_*)$，大小是 $a_*!$ 倍的该项贡献。其余未选项的总作用小于该贡献的 $1/100$。含 $\theta$ 部分的总作用不超过 $N2^{2B}(B+1)!^2 M/D_B$，取 $D_B$ 充分大也小于该贡献的 $1/100$。因此
$$
     |\partial_j^{a_*}C|\asymp
         |p_j^*|^{a_*}|c_{a_*b_*}|\, |Y|^{b_*}.
$$
开根读出 $|Y|$。若另一个对偶尺度占优就改用第二指数。实际读法只需物理偏导的编号、固定幂次和锥的生成向量编号。所有系数及对偶行都吸收入单位。$\square$

<a id="apply"></a>

## 3　回到两批工作组

在 1381 第一批，若 $T(v)$ 主项为真 $h$，用 $i=U$ 不平移的版本。常数项为零，反向真行由引理直接处理。否则 $i=L$ 的 $Y_A$ 为已知尺度，$i=U$ 的 $Y_A$ 可能是已知尺度，也可能是真行，后一种是反向变化。于是，若不能按上述判据读出一行，两份 $A$ 展开都必须满足
$$
               |c_{ab}X_A^aY_A^b|<\delta M_A
                         \quad\text{对所有 }a>0.                    \tag{1}
$$
在第二批两份展开的 $Y_B$ 始终为真行尺度。若不能按判据读出一行，必须满足
$$
               |c'_{ab}X_B^aY_B^b|<\delta M_B
                         \quad\text{对所有 }b>0.                    \tag{2}
$$
两份展开可以有不同的中心，(1)、(2) 分别使用各自展开的系数。第二批的情形包括 $U=K$。对每份多项式把所需偏导全部与函数值一同交给 1379 引理 3。多项式个数增加固定倍数，单个异常表大小仍为 $O_B(n/s)$，参数增长指数仍为 $m-1$。

<a id="english"></a>

## English proof

Consider $A(X,Y)=C(z+pX+qY)$ of degree at most $B$ in an unknown plane basis. We can read the absolute value of $C$ and of each physical pure partial derivative up to order $B$ at the test point via Lemma 3 of 1379. Each reading allows a common unknown unit and bounded multiplicative error on a class of labels. The magnitudes $|X|,|Y|$ are scales, either a true row divided by a known function, or already known, always up to such errors. Set $M=\max|c_{ab}X^aY^b|$, $\delta=1/(100(B+1)^4)$.

We claim a finite set of readings outside a bounded number of groups in the following cases. For two true scales with $|X|$ decreasing and $|Y|$ increasing by sufficiently large factors it suffices that some nonconstant term has contribution at least $\delta M$. For one true and one known scale it suffices that a term involving the true variable has contribution at least $\delta M$, provided both scales change by sufficiently large factors in fixed directions.

Starting from that term and all larger ones, include terms within a factor $1/\eta$ of the smallest currently included contribution until no more qualify. Put $N=(B+1)^2$ and choose $\eta$ with $N 2^{2B}(B+1)!^2\eta<1/100$. Each included term has magnitude at least $\delta\eta^N M$. All excluded terms are smaller than the least included magnitude times $\eta$.

For a single included term the value is comparable to $M$. With one known scale divide by the known power and extract a root. A pure power works directly. For an isolated mixed term with both scales unknown, $|X A_X|,|Y A_Y|$ lie between $M/2$ and $2BM$. The physical gradient is $A_Xp^*+A_Yq^*$ for the dual basis. Outside at most one group, one of $\|p^*\|_\infty/|X|,\|q^*\|_\infty/|Y|$ dominates by more than $16B$. The ratio of the value to the gradient norm reads the corresponding scale.

Two included terms imply $|X|^e|Y|^f\asymp c_*$ for their exponent difference. A zero exponent loses at most one group per pair, which we discard. Thus any known scale gives the other. With two true scales moving in opposite directions, differences of opposite signs also lose at most one group per pair. The remaining support has a unique member $(a_*,b_*)$ strictly largest in both exponents, with both positive.

Discard at most one further group so one dual scale dominates the other by a sufficiently large factor $D_B$. Suppose the first dominates and choose $j$ maximizing $|p_j^*|$. On $A(Xx,Yy)$ take $(\partial_x+\theta\partial_y)^{a_*}$ at $(1,1)$ with $\theta=Xq_j^*/(Yp_j^*)$. This equals $(X/p_j^*)^{a_*}\partial_j^{a_*}C$. Among the included terms the pure $x$ derivative keeps only the largest pair. Excluded terms contribute less than a hundredth of its magnitude, and terms involving $\theta$ contribute at most $N2^{2B}(B+1)!^2 M/D_B$, also less than a hundredth for sufficiently large $D_B$. Thus $|\partial_j^{a_*} C|$ is comparable to $|Y|^{b_*}$ up to a fixed unit. Reverse the roles if the second dual scale dominates. All tests, powers and choices of summand indices give a bounded number of possibilities.

In 1381, when $T(v)$ is dominated by the true row, the unshifted test $i=U$ in the first batch has zero constant term and opposite true scales, so it works. Otherwise $Y_A$ for $i=L$ is known. For $i=U$ it is known or both scales are true and opposite. In the absence of a reading we get (1) for both tests. In the second batch $Y_B$ is always true and the scales move oppositely, giving (2) if there is no reading. All derivatives are included in the original omitted-point cone tests with parameter growth exponent $m-1$. $\square$
