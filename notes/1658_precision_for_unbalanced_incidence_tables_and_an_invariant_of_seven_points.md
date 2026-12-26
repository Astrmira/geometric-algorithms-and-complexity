# 1658　不平衡近似关联表的精度与七点射影不变量

2026-12-26 UTC · 手册第 2 问 · [不平衡恢复](1657_generating_an_unbalanced_incidence_table_from_one_balanced_block.md#main) · [高度](1656_algebraic_height_and_an_exactness_threshold_for_approximate_incidence_tables.md#main) · [七点检验](1333_a_hereditary_height_obstruction_and_exact_incidence_saving_near_the_early_points.md#small) · [English proof](#english)

<a id="main"></a>
## 1　统一参数

设两侧大小为 $N,J$，旗数至少 $\Delta I$，其中
$$
 I=(NJ)^{2/3},\qquad a=\min(I/N,I/J),\qquad m=\max(I/N,I/J).
$$
两向有割线区间表示。另给实或复近似画法，取第 1656 篇的 $g,\omega,B,\tau$。设 $0<\Delta\le1$，记
$$
       d=1+\log\log(4a)+\log m/\log a,\qquad
       P=(Cg/\Delta)^C,\qquad W=\exp(P+Cd).
$$

**定理 1。** 有绝对常数 $C$，当
$$
       a\ge\max\{P,(\log(4m))^{1000}\},\qquad \tau\le B^{-2Cd}         \tag{1}
$$
时，有只依赖图及参数的诱导子图，其两侧规模及旗数分别至少 $(\Delta/C)^C$ 乘 $N,J,I$。其实际画法在同一射影变换下与一份代数模型逐坐标相差至多 $B^{Cd}\tau$，采用实际各向量的最大分量图。变换及逆的矩阵范数至多 $B^C$。共同数域次数至多 $e^P$，实输入可取实模型。模型中用有界个归一化坐标作固定复杂度的整系数有理求值，所有有定义且非零的结果模至少 $e^{-W}$，常数允许依赖预先选定的复杂度。每条旗的模型读数至多 $B^{Cd}\tau$，因而此量小于 $e^{-W}$ 时全部指定关联精确成立。

**证明。** 取第 1657 篇的底层平衡子表，度数尺度至多 $C_1 a$，密度至少 $c_1\Delta^4$。如有必要先对偶，以系数列表示直线，仿射坐标用 $(s,b)$ 和 $(-x,y)$，误差及分散参数不变。用第 1656 篇的构造，在其选定子图上得到至少 $a^{2.8}$ 个已知点。增大 (1) 中的 $C$ 足以满足所有局部门槛。局部标架可由原图四点或四条线给出，对偶回去不改变条件数界。

按第 1657 篇传播，保留整个已知集的诱导图。误差只需在原图上累计，至多 $O(d)$ 轮。代数计算在同一标架下继续作齐次叉积，故从第 1656 篇第 3 节的一个正则根到任意输出的总展开叶数至多 $\exp(O(d))$，方基变量数至多 $(C_2 g/\Delta)^{C_2}$。在该节的消元中直接代入这些界，得所述次数和高度估计。图的选取只用固定邻居集合，临时选哪一对分离输入不改变生成顶点集。$\square$

## 2　与初始坐标无关的检验

选有序四点标架 $F$。用任一射影变换将它送至三个坐标点和全一向量。将另外三个点 $p,q,r$ 的变换结果各除以一个最大绝对分量，并取所得行列式的模，记为
$$
                             D_F(p,q,r).
$$
允许三点与标架共享标号。对角缩放的自由度由第四点消去，故与先选的坐标无关，平局也不影响模。用前三点为基时，将待测点在基下的三个系数逐个除以第四点对应系数，即得变换结果。因此所需有理式的复杂度绝对有界。

**推论 2。** 在定理 1 的模型中，要么 $D_F(p,q,r)=0$，要么 $D_F(p,q,r)\ge e^{-W}$，增大常数即可。对于精确输入此结论直接在实际点上成立，且与 $B,\omega$ 的值无关。对于近似输入，可将模型点送回原图，在原仿射最大范数下每点移动至多 $B^{Cd}\tau$，然后对这些移动后的点作检验。

**证明。** 先取行列式，再取模，适用第 1 节。返回原图的矩阵及逆有 $B^C$ 界。实际向量稳定落在所需仿射图内，因为其坐标模至多 $B$。在单位代表下，转回仿射坐标的误差只多付 $B$ 的固定次幂，由 (1) 保证分母非零并可将损耗吸收进 $C$。$\square$

精确实点线表有两向割线区间表示，在任意一般仿射图可取 $g=1$，半径可以任意小。对复近似表，仍需另行满足图的两向实割线条件。

<a id="english"></a>
# Precision for unbalanced incidence tables and an invariant of seven points

**Abstract.** We extend the algebraic model to tables of unequal degrees. The height cost of the imbalance is exponential in the ratio of the logarithms of the two degree parameters. A seven-point test removes the dependence on the initial projective chart.

## 1. Parameters

For side sizes $N,J$ and edge count at least $\Delta I$, put
$$
 I=(NJ)^{2/3},\qquad a=\min(I/N,I/J),\qquad m=\max(I/N,I/J).
$$
Assume secant interval representations in both orientations and a real or complex approximate drawing with $g,\omega,B,\tau$ as in [Note 1656](1656_algebraic_height_and_an_exactness_threshold_for_approximate_incidence_tables.md#english). For $0<\Delta\le1$ write
$$
       d=1+\log\log(4a)+\log m/\log a,\qquad
       P=(Cg/\Delta)^C,\qquad W=\exp(P+Cd).
$$

**Theorem 1.** For an absolute $C$ assume
$$
       a\ge\max\{P,(\log(4m))^{1000}\},\qquad \tau\le B^{-2Cd}.         \tag{1}
$$
An induced subgraph chosen by graph and parameters alone has side sizes and edge count at least $(\Delta/C)^C$ times $N,J,I$ respectively. Under one projectivity, the actual drawing there is within $B^{Cd}\tau$ coordinatewise of an algebraic model, normalizing at largest components of the actual vectors. The matrix and inverse have norm at most $B^C$. The joint field degree is at most $e^P$, and real input allows a real model. Every defined nonzero rational evaluation of fixed complexity with integer coefficients in boundedly many normalized model coordinates has modulus at least $e^{-W}$, with constants allowed to depend on the prescribed complexity. The model readings on edges are at most $B^{Cd}\tau$ in modulus, so if this bound is below $e^{-W}$ all prescribed incidences hold exactly.

**Proof.** Use the balanced bottom graph of [Note 1657](1657_generating_an_unbalanced_incidence_table_from_one_balanced_block.md#english), with degree scale at most $C_1 a$ and density at least $c_1\Delta^4$. If necessary dualize, using line covectors and the affine coordinates $(s,b)$ and $(-x,y)$, preserving residual and separation parameters. The construction of Note 1656 on that graph gives at least $a^{2.8}$ known points on its selected subgraph. All thresholds hold on increasing the constant in (1). The local frame can come from four actual points or four actual lines. Dualizing back preserves the condition bounds.

Propagate by Note 1657 and keep the induced graph on all known vertices. Accumulate the error in the original chart for at most $O(d)$ rounds. Continue the algebraic construction with homogeneous cross products in the same frame. The total number of leaves from the single regular root of Section 3 of Note 1656 to any output is at most $\exp(O(d))$, with at most $(C_2g/\Delta)^{C_2}$ variables in the square system. Substitution in the elimination of that section gives the stated degree and height bounds. Only the known neighbor sets determine the induced graph. Which separated input pair one uses does not change the generated vertex set. $\square$

## 2. A test independent of the initial chart

Take an ordered frame $F$ of four points. Send it to the three coordinate points and the all-ones vector. For three other points $p,q,r$, allowing shared labels with the frame, divide each transformed vector by a largest component in modulus. Write
$$
                             D_F(p,q,r)
$$
for the modulus of the resulting determinant. The fourth point fixes the diagonal freedom and ties do not affect the modulus. This is invariant under changes of initial projective coordinates. In the basis of the first three vectors divide the three coefficients of a tested point individually by the corresponding coefficients of the fourth point. This gives the transformed point, so the rational operations have bounded complexity.

**Corollary 2.** In the model of Theorem 1, either $D_F(p,q,r)=0$ or $D_F(p,q,r)\ge e^{-W}$, on increasing the constant. For exact input this holds on the actual points independently of $B,\omega$. For approximate input one can return the model points to the initial chart, moving each actual point by at most $B^{Cd}\tau$ in affine maximum norm, and test the moved points.

**Proof.** Evaluate the determinant before taking its modulus and use Section 1. The return matrix and its inverse are bounded by $B^C$. The actual vectors are in a controlled affine chart since the coordinates have modulus at most $B$. For unit representatives returning to affine coordinates costs only another fixed power of $B$. The threshold (1) keeps denominators nonzero and the loss can be included in $C$. $\square$

Exact tables of distinct real points and lines admit both secant representations and permit $g=1$ in a generic chart with sufficiently small radius. For complex approximate drawings we still assume both real secant representations of the graph.
