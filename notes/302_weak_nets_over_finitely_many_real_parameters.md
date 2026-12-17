# 302　实参数生成的坐标在截面传递中保持封闭

2026-12-17 · [English proof](#english) · [平面双尺度定理](301_planar_weak_nets_without_horizontal_spread.md#main) · [退化截面](288_arithmetic_preservation_for_affine_sections.md#span) · [有界维半代数强网](https://arxiv.org/pdf/1702.03676)

**后续。** [357](357_a_cubic_exponent_for_weak_nets_with_one_free_coordinate.md#main) 将保留一个自由坐标的平面指数降至 $1.3532099641\ldots$，在固定维数 $d$ 再加 $d-2$。这里保留原估计和后续引用的证明。

<a id="main"></a>

## 1　限制多少个坐标

固定维数 $d\ge2$。所有受限坐标都是同一组 $b=R^{o(1)}$ 个任意实数的有理函数，整系数分子分母次数有固定上界，每个系数用 $R^{o(1)}$ 位，所有实际分母非零。可先选取仿射坐标。允许支撑上有任意概率权重。

**定理 1。** 对所有凸集作弱 $1/R$ 网，有下列上界。
$$
 \begin{array}{c|c}
  \text{受限坐标个数}&\text{刺点数上界}\\ \hline
  d   &R^{d-1+o(1)}\\
  d-1 &R^{d-2+\sqrt2+o(1)}
 \end{array}
$$
第二行的余下一个坐标可以完全任意。两行都不限制非零单形体积的比值、非零坐标差的比值或参数本身的精度。若这 $d-1$ 个坐标均为 $R^{o(1)}$ 位有理数，[288](288_arithmetic_preservation_for_affine_sections.md#main) 的指数 $d-2+(1+\sqrt{17})/4$ 更小。

## 2　平面两个坐标都受限时

先处理无权标号表。取任意横坐标不同的两个标号 $u,v$，记过它们的直线为 $y=g_{uv}(x)$。对每个标号 $z$ 形成竖直残差 $y_z-g_{uv}(x_z)$。由 [301 第 2 节](301_planar_weak_nets_without_horizontal_spread.md#entropy) 的整数计数，所有非零残差绝对值只占 $B=R^{o(1)}$ 个二进区间，因为分子和分母各为固定次数、$R^{o(1)}$ 位系数的整系数多项式。$B$ 至少取一。先用 $O(R\log(2R))$ 个点命中所有质量至少 $1/(4R)$ 的闭线段。

对任一余下的重子表凸包 $Q$，取其最左、最右的指定标号为 $u,v$，基准弦跨越 $Q$。除去基准线上的标号，某一侧某一档仍有至少 $n/(4RB)$ 个标号。不妨在上方，竖直残差介于 $2^j$ 和 $2^{j+1}$ 之间。用这些标号的两端横坐标作左右界，取
$$
             g_{uv}(x)+2^j/8\le y\le g_{uv}(x)+2^j/4.
$$
该平行四边形在 $Q$ 内，因为在两个端点横坐标从基准弦向上至少有 $2^j$ 的竖段在 $Q$ 中。允许左右界重合。

对每个输入标号，列出两种符号、全部有值档和 $14\le m\le29$ 的整数所给的竖直平移 $\pm m2^j/16$。每个所计标号至少有一份平移落在上式的平行四边形内。确实，取残差除以 $2^j/16$ 的下取整减二，再向下平移。另一侧上下反射即可。故至多 $32 B n$ 个平移记录上取门槛 $1/(128RB^2)$ 的平行四边形强网便足够，费用
$$
                     O\big(R B^2\log(2RB)\big)=R^{1+o(1)}.
$$
只有横坐标受限时，平面结论由 [301 定理 1](301_planar_weak_nets_without_horizontal_spread.md#main) 给出。

<a id="transfer"></a>

## 3　高维递归不增加表达式的深度

说明如何把 [288](288_arithmetic_preservation_for_affine_sections.md#centers) 的递归应用于这里。固定 $b,B,\Delta$，分别限制参数个数、各整数系数位数、分子分母次数，允许在上界范围内任取参数。用 $F_j^{(e)}(R;b,B,\Delta)$ 表示第 $j$ 维至多有 $e\in\{0,1\}$ 个自由坐标时的最坏最小网大小。可使自由坐标排在最后。

对 $d\ge3$，投影到前 $a=d-2$ 个坐标。第 288 篇的常数个中心是固定规模的有界线性系统的顶点所给的坐标。用非零主元子式求解。横截元组使用至多 $a+1$ 个投影点，重心系数也是由非零子式给出。中心的构造和横截元组的系数只使用受限投影。故截面上余下两坐标中有 $2-e$ 个是从原受限坐标经过 $O_d(1)$ 次四则运算得到的。清分母后仍用同一组参数，次数至多 $C_d\Delta$，每个系数位数至多
$$
                  B'=C_d\big(B+\Delta\log_2(2+b+\Delta)\big).
$$
例如每次多项式乘法的每个系数至多对两个单项式表的乘积大小那么多项求和，多用的位数由这两个表长的对数控制。

第 288 篇的分块递归始终只递归到原表的子表，中心和截点不会作为下一层的输入。退化时的取秩和固定张成空间的论证不改变任何原输入坐标。记当前节点的门槛倒数为 $r$，第 288 篇第 4、5 节的非递归代价至多
$$
           C_d r^{d-2}\log(2r)\,F_2^{(e)}(C_dr;b,B',C_d\Delta).
$$
小表直接取标号只需 $O_d(r)$。分块参数为足够大的固定整数 $b_0$，子问题至多 $b_0$ 个，参数 $r/h$，其中 $h=\Omega_d(b_0^{1/(d-2)})$。取 $h\ge2$ 且 $b_0 h^{-(d-2)}/\lfloor h\rfloor\le1/2$。

当 $e=1$ 时，沿自由坐标把 $\lfloor h\rfloor$ 个平面实例的相同副本移到分离的高度带里，不改变受限坐标预算。因此
$$
          F_2^{(1)}(C_d r/h;b,B',C_d\Delta)
              \le F_2^{(1)}(C_d r;b,B',C_d\Delta)/\lfloor h\rfloor
$$
对 $r/h\ge1$ 成立。按层求和至多花根节点代价上界的常数倍。只需在根节点应用平面渐近定理。

当 $e=0$ 时无需作分离拷贝。按照第 2 节对残差档数取一个由 $b,B',C_d\Delta$ 一致控制的上界 $B_*=R^{o(1)}$。在每个递归节点直接用平面上界 $O_d(r B_*^2\log(2rB_*))$。于是每向下一层，合计费用的上界至多为上一层的 $b_0/h^{d-1}\le1/2$ 倍，各层总和仍为根费用上界的常数倍。

最后，对任意有限支撑权重取总变差小于 $1/(2R)$ 的有理逼近，再按分母复制标号使用参数 $2R$ 即可。$\square$

<a id="english"></a>

## Rational expressions in real parameters persist under slicing

[Note 357](357_a_cubic_exponent_for_weak_nets_with_one_free_coordinate.md#english) improves the one-free-coordinate exponent to $d-2+1.3532099641\ldots$. The argument below is retained for reference.

Fix $d\ge2$. In some affine coordinates, suppose the controlled coordinates are rational functions in a common list of $b=R^{o(1)}$ arbitrary real parameters, with integer numerators and denominators of bounded degree, $R^{o(1)}$ bits per coefficient and nonzero evaluated denominators.

**Theorem.** For all convex sets the weak $1/R$-net size is at most $R^{d-1+o(1)}$ if all coordinates are controlled and $R^{d-2+\sqrt2+o(1)}$ if one is completely unrestricted. Both bounds allow arbitrary finitely supported probability weights. No bounds on ratios of distances or simplex volumes are required. For $d-1$ rational coordinates of $R^{o(1)}$ bits the smaller exponent in [288](288_arithmetic_preservation_for_affine_sections.md#english) remains available.

**Planar case.** With one free coordinate use [301](301_planar_weak_nets_without_horizontal_spread.md#english). With both controlled, first take an unweighted table. All nonzero vertical residuals of a label above or below the line through two other labels of distinct abscissae occupy only $B=R^{o(1)}$ bins in absolute value, taking $B\ge1$. This follows from the integer count in 301 after clearing denominators. Use a strong net of $O(R\log(2R))$ points for segments containing at least $n/(4R)$ labels.

For the hull of any missed heavy subtable, the chord through its horizontal extremes spans the hull. Excluding its line, some side and some bin contain at least $n/(4RB)$ designated labels. Suppose the side is above and the bin starts at $2^j$. Take their extreme abscissae and vertical heights $2^j/8$ to $2^j/4$ above the chord. The resulting parallelogram is contained in the hull, since the vertical segments of height $2^j$ at its ends are contained. Coincident ends are permitted.

For each input label list vertical translates by $\pm m2^j/16$ for every occupied bin and $14\le m\le29$ integral. Each counted label has a translate in the parallelogram, by taking the floor of its absolute residual in units of $2^j/16$ minus two and moving toward the chord. There are at most $32Bn$ records. A strong parallelogram net at threshold $1/(128RB^2)$ costs $O(RB^2\log(2RB))=R^{1+o(1)}$.

**Transfer.** Write $F_j^{(e)}(R;b,B,\Delta)$ for the worst minimum with at most $e\in\{0,1\}$ free coordinates, at most $b$ common parameters, coefficient bit bound $B$ and degree bound $\Delta$. Put any free coordinate last. In [288](288_arithmetic_preservation_for_affine_sections.md#english) project to the first $d-2$ coordinates. All centers are obtained by solving constant-size linear systems at vertices of bounded feasible polytopes. The barycentric coefficients of a transverse tuple are obtained from a nonsingular minor using at most $d-1$ projected labels. Thus each controlled planar coordinate uses only $O_d(1)$ arithmetic operations on the original controlled coordinates. The new degree bound is $C_d\Delta$ and the bit bound can be taken as $B'=C_d(B+\Delta\log_2(2+b+\Delta))$. Indeed the logarithms of the monomial counts bound the extra bits from summation in each product.

The recursive calls restrict the original input. Centers and section points are used only for the planar tables and never passed down the recursion. The rank and common-span arguments of 288 apply without changing any input coordinates. At a current parameter $r$ the nonrecursive cost is bounded by
$$
           C_d r^{d-2}\log(2r)F_2^{(e)}(C_dr;b,B',C_d\Delta).
$$
Small inputs cost $O_d(r)$. There are at most $b_0$ recursive calls of parameter $r/h$ with $h=\Omega_d(b_0^{1/(d-2)})$. Take the fixed partition parameter $b_0$ large enough that $h\ge2$ and $b_0 h^{-(d-2)}/\lfloor h\rfloor\le1/2$.

With one free coordinate, put $\lfloor h\rfloor$ copies of any planar instance in disjoint height bands by translating the free coordinate. This preserves the controlled budget and gives $F_2^{(1)}(C_d r/h;b,B',C_d\Delta)\le F_2^{(1)}(C_dr;b,B',C_d\Delta)/\lfloor h\rfloor$ for $r/h\ge1$. The level costs sum to at most a constant times the root bound. Only at the root do we invoke the planar asymptotic estimate.

With both planar coordinates controlled, use a single bound $B_*=R^{o(1)}$ on the residual bin count, depending only on $b,B',C_d\Delta$. At each node use the explicit planar bound $O_d(rB_*^2\log(2rB_*))$. Now the successive level bounds decrease by a factor at most $b_0/h^{d-1}\le1/2$. Finally approximate weights within $1/(2R)$ in total variation by rational weights and use repeated labels at parameter $2R$. $\square$
