# 1975　消掉平坦子空间内的自由变量，次数不随分割树深度增长

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [两端偏导](1974_two_endpoint_taylor_tables_give_a_length_or_a_direction.md#main) · [实消元](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) · [有限核验](../experiments/handbook_20261223/endpoint_steps_and_pure_derivatives.py) · [English proof](#english)

<a id="main"></a>

## 1　任意长符号表，单次只比较两条根表

固定 $j,B$。给任意有限多个关于自由变量和 $j$ 个待消变量的至多 $B$ 次实多项式，取其三值符号的任意布尔条件，再对待消变量作存在量化。

**引理。** 结果可由一份自由变量多项式的符号表决定，表中每个多项式次数仅依赖 $j,B$。原表的长度不受限制。原多项式的系数也可作为自由变量，初始次数上界相应增加一。

**证明。** 消去最后一个实数 $z$。记下各式关于 $z$ 的系数符号，确定恒零情形、实际次数和首项符号。对每式确定依序的不同实根数和各根重数。对每对非零式，确定两列根之间的全部比较，包括相等。单式记录和每一对比较，均由固定个实变量及有界次整式组成的公式描述。例如可列出至多 $B$ 个有序实根，用各阶导数给出重数，额外量化一个实数检验没有遗漏实根。把两个系数列作自由变量，用固定维实消元。这一步的公式、次数和系数上界仅依赖 $B$。

合并根序以后，整条实线上的所有符号型均已确定。由正无穷端的首项符号起，在每个根处置零，越过奇重根时变号。因此可以由所列比较的结果直接判断任意布尔条件有无解。代入各系数原来的多项式，所得新表的单项次数仍有只依赖 $B$ 的界。迭代 $j$ 次即可。$\square$

<a id="translate"></a>

## 2　余维二的一个平坦子空间

设 $d=t+k$，$k\ge2$。在 $\mathbb R^d$ 中给出两个仿射函数 $g,h$，其线性部分独立。重排坐标成
$$
          a\in\mathbb R^t,\qquad z\in\mathbb R^{k-2},\qquad
          y\in\mathbb R^2 ,
$$
使最后两坐标对应的二阶子式非零。可写
$$
          y=L(a)+Bz+U w,\qquad w=(g,h)^\top,                       \tag{1}
$$
其中 $L$ 仿射，$U$ 可逆，$B$ 有 $k-2$ 列。这里的矩阵 $B$ 与第 1 节的次数参数不同。

给输入标号 $x=(a,z,y)$ 及一串定次物理多项式要求的严格符号，均在 $x$ 处满足。若平坦子空间 $g=h=0$ 没有满足这些符号的点，且 $g(x)h(x)\ne0$，则存在第 1 节所得测试之一，可用 [1974](1974_two_endpoint_taylor_tables_give_a_length_or_a_direction.md#main) 的两端比较。其两张 Taylor 系数表有以下限制。

* 在零端，表项只依赖 $a$ 及全套参数 $L,B,U$。
* 在标号端，表项依赖 $a,z,y$，但在未知参数中**只用 $B,U$ 的 $2k$ 个数**。特别不含 $L$。

系数都是定次多项式，次数只依赖 $d$ 和物理多项式的单项次数界。所有测试可在给出 $g,h$ 前预制，坐标排列可以全列。

**证明。** 先引入自由变量 $y'$ 和 $B$，对物理符号在
$$
                    (a,\zeta,y'+B\zeta)
$$
上同时成立作存在量化，消去 $\zeta\in\mathbb R^{k-2}$。由引理得一组检验式 $Q(a,y',B)$。现在令
$$
                  P(w)=Q(a,L(a)+Uw,B).
$$
在 $w=0$ 处存在命题为假，在 $w=(g(x),h(x))^\top$ 处以 $\zeta=z$ 为证为真。故至少一个 $P$ 符号不同。计算两处 Taylor 系数时只需分别取下列两式关于 $\xi$ 的系数：
$$
        Q(a,L(a)+U\xi,B),\qquad
        Q(a,y-Bz+U\xi,B).                                          \tag{2}
$$
第二式使用 (1) 代换，$L$ 因而完全消失。若 $k=2$，按空量词解释，结论不变。$\square$

**推论。** 这两张系数表只要能各自读到固定倍数和有限种公共单位，就能逐标号读 $|g|,|h|,|g/h|$ 中至少一项。若只能走 1974 的第二项，$|g/h|$ 在两端各可独立读取。这个比值本身不提供 $g$ 或 $h$ 的绝对量级。

---

<a id="english"></a>

# Eliminating the free variables along a flat with degree independent of tree depth

## 1. Long sign lists

Fix $j,B$. Take any Boolean condition on ternary signs of arbitrarily many real polynomials of degree at most $B$ in free variables and $j$ existential real variables. The result depends on signs of polynomials in the free variables of degree bounded solely by $j,B$. Original coefficients can be free variables, increasing the initial degree bound by one.

**Proof.** Eliminate the last scalar $z$. Record the coefficient signs to detect the zero polynomial, the degree and the leading sign. For each nonzero polynomial record its ordered distinct real roots by multiplicity. For each pair record the order comparisons, including equalities, between all their roots. These records can be determined by quantifier elimination on one or two lists of coefficients in fixed dimension. For instance list up to $B$ real roots in order, impose multiplicities by derivatives, and quantify one additional real to exclude any missing root. Formula size and degrees for these individual decisions depend only on $B$.

The resulting joint root order and signs at positive infinity determine signs in all intervals and at every root, by changing signs at odd multiplicities. They decide existence for any Boolean condition. Substitution of the original coefficient polynomials gives a degree bound depending only on $B$. Iterate $j$ times. $\square$

## 2. A flat of codimension two

Write $d=t+k$, $k\ge2$. For affine forms $g,h$ with independent linear parts, permute coordinates into blocks $a,z,y$ of respective lengths $t,k-2,2$, using an invertible minor in the last two. Then
$$
       y=L(a)+Bz+Uw,\qquad w=(g,h)^\top
$$
with $L$ affine and $U$ invertible. Here $B$ denotes the two-row matrix of coefficients of $z$.

Suppose a label $x=(a,z,y)$ satisfies a list of strict polynomial signs of bounded degree. Suppose $g(x)h(x)\ne0$ and no point of $g=h=0$ satisfies the list. A test from Section 1 admits the comparison of [Note 1974](1974_two_endpoint_taylor_tables_give_a_length_or_a_direction.md#main) with the following two Taylor tables. The zero-end table uses only $a$ and $L,B,U$. The label-end table can use the full label but only the $2k$ unknown entries of $B,U$. All entries have bounded degree in terms of $d$ and the individual input degrees, independently of the length of the list.

**Proof.** Use free variables $a,y',B$ and eliminate $\zeta\in\mathbb R^{k-2}$ from the simultaneous sign conditions at $(a,\zeta,y'+B\zeta)$. Let $Q(a,y',B)$ run over the resulting tests. Substitute $y'=L(a)+Uw$. Existence fails at $w=0$ and holds at $w=(g(x),h(x))^\top$ with witness $\zeta=z$. Some test thus changes sign. Its two Taylor tables are the coefficients in $\xi$ of
$$
         Q(a,L(a)+U\xi,B),\qquad Q(a,y-Bz+U\xi,B).
$$
The latter follows by direct substitution and removes $L$ entirely. The argument also applies when $k=2$ with no elimination. $\square$

Hence fixed-factor readings of the two tables with boundedly many common units give, at each label, a reading of at least one of $|g|,|h|,|g/h|$. In the direction case of Note 1974 the quotient can be read independently at both ends. This alone does not supply either absolute size.
