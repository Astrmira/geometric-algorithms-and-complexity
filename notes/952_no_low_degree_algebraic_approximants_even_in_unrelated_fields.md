# 952　各个近似数可以来自互不相关的数域

2026-12-23 · [真实面积档](951_a_common_horizontal_scale_for_many_late_determinants.md#main) · [分批恢复](950_fixed_depth_recovery_in_independent_batches.md#main) · [有理数及逐行射影系数](949_a_near_linear_arithmetic_threshold_for_true_early_ratios.md#main) · [核验](../experiments/handbook_20261223/anchored_growth.py) · [English proof](#english)

<a id="main"></a>

## 1　结论

采用 951 的早期表 $\mathcal E$，仍写 $Q=8/w,\ B=m^{1-o(1)},\ \tau=\max_E H_i$。固定 $0<\gamma<1$，记
$$
             b=m^{1-\gamma},\quad H=Q^b,\quad
             \eta=Q^{10B}\tau.                                    \tag{1}
$$
这里 $H$ 是多项式系数上界，不是行的高度。951 式 (1) 以及 $|Y|,|x|\le1$ 保证 $\eta\le 6Q^{-10B}$。称实数为 $(d,H)$ **受限代数数**，若它是某个次数在 $1$ 与 $d$ 之间、整系数绝对值不超过 $H$ 的非零多项式的根。无需给出最小多项式。

**定理 1。** 存在 $c=c(\gamma)>0$。有 $m^{4-o(1)}$ 个互不共用关联的真实读法 $(i,z,u,v)$，满足 $|x_v-x_u|\ge w$，且
$$
                   \theta=\frac{x_z-x_u}{x_v-x_u}                 \tag{2}
$$
到每个 $(m^c,H)$ 受限代数数的距离都大于 $\eta$。还可取 $m^{3-o(1)}$ 个互不共用任何行或标号的读法。不同读法的近似数无需属于同一个预定数域，彼此之间无任何相容条件。

**定理 2。** 更一般地，先固定正整数 $r$。可取 $c=c(\gamma,r)>0$，使对任意至多 $m^c$ 个实数 $z_j$ 组成的公共表，定理 1 的两种规模结论都成立，排除的近似值扩展为
$$
             \frac{\sum_{j\in S}\alpha_j z_j}
                  {\sum_{j\in S}\beta_j z_j},
                 \qquad |S|\le r,                                \tag{3}
$$
其中分母非零，所有 $\alpha_j,\beta_j$ 都是 $(m^c,H)$ 受限代数数。每次读法可任意另选下标、系数、定义多项式和根。无需任何分母下界。坏读法的集合依赖给定的公共表。取公共表仅含 $1$ 便得定理 1。

这两个结论给出平面弱网逼近指数 $3/2$ 的必要条件。它们排除许多种算术描述，尚未从任意实点集导出这种描述。两个结论用的是 951 重新选的表，没有要求 949 的早期矩阵满足额外条件。

<a id="size"></a>

## 2　只比较有限个根

**引理 3。** 给定固定整数 $K\ge1$，至多 $K$ 个实数 $\alpha_i$ 各是 $(d,H)$ 受限代数数，$H\ge2,\ d\ge1$。令 $P$ 为整系数多项式，总次数和系数绝对值之和均至多 $K$。若 $P(\alpha)\ne0$，则
$$
       \big|\log_Q |P(\alpha)|\big|
               \le C_K d^K \log_Q(2H),\qquad Q\ge2 .               \tag{4}
$$

为每个一元定义式取首项系数 $a_i$ 和次数 $d_i$，按幂基作模该式的乘变量矩阵，维数 $d_i$。它的特征值是各根，因为在任一根求值给左特征向量，且特征多项式正是除以 $a_i$ 的定义式（按伴随矩阵展开）。令各矩阵分别作用在张量积的相应因子上，维数 $N=\prod d_i\le d^K$。代入 $P$ 后，乘 $A=\prod |a_i|^K$ 得整矩阵。每个矩阵在复数域上三角化，各因子的基变换可以分别用，故所得整矩阵有特征值 $A P(\alpha)$，所有特征值绝对值均至多 $A K(1+H)^K$。这里每个根的模至多 $1+H$，由首项与余项的几何级数比较。

即使别的根组合给零，特征多项式的最低非零项系数仍是所有非零特征值之积乘一个符号。其绝对值至少是一。用其他至多 $N-1$ 项的上界，再除去 $A$，即得 (4)。该证明不假设张量积本身是域。$\square$

**引理 4。** 设行向量 $v_i$ 的维数至多固定 $D$。每行的全部分量由至多固定 $K$ 个 $(d,H)$ 受限代数数经上述有界复杂度整系数多项式给出，用到的数允许逐行变化。则对任何固定实列 $y$，非零的 $|v_i y|$ 可由至多 $D$ 个正区间覆盖，每个区间的端点比至多
$$
                       Q^{C d^C(1+\log_Q H)} .                    \tag{5}
$$
$C$ 只依赖 $D,K$。取有限多行即足够。

按值从小到大扫描。每当当前值比上次选中值大过 (5)，就选中该行，首行必选。若某次选中行在先前选中行的张成内，取其中一组至多 $D$ 行的基，在合适的列上用 Cramer 法则。每个系数的分子分母是有界阶子式，由至多 $(D+1)K$ 个这样的数经复杂度有界的整系数多项式给出。由 (4) 并把 $C$ 取大，所有系数绝对值之和小于 (5)。作用到 $y$ 上矛盾。故至多选中 $D$ 行，每次从选中值向上覆盖到该值乘 (5) 即可。$\square$

<a id="read"></a>

## 3　把真实行列式转成有限维求值

固定 $\delta=\gamma/100$，设 950 的深度上界为 $D_0$。允许从 $\mathcal E$ 任删至多 $m^{4-\xi}$ 条关联，$\xi>0$ 固定。反设余下每个 (2) 均可在误差 $\eta$ 内由 (3) 近似。按 951 选读取式，每个内部节点用选取的近似值代替 $\theta$，两个权重仍精确互补。

在相同的树上分别读取真实的 $x,Y$。若一层两个输入的误差至多 $e$，其两个真值的模至多一，下一层误差至多
$$
                       2Q e+2\eta+(1+Q)\tau.
$$
因为真系数的绝对值之和至多 $Q$，且一行内两列分别与某个仿射函数相差零和至多 $\tau$。即使表示式 (3) 的分母很小，所代入的**值**仍在 $\theta$ 的 $\eta$ 邻域内。故输出误差至多 $Q^{O_\delta(1)}(\tau+\eta)$。每档任取一个三元组，按这两个近似输出计算行列式。绝对扰动至多同阶，而真行列式绝对值至少 $Q^{20B}\tau$。于是近似值非零，相对误差趋零，其绝对值依次相隔至少 $Q^3$。

按 950 式 (2)，所有三元组只用 $m^{6\delta+o(1)}$ 种叶表和树形。每组三棵树共至多 $L=3\cdot2^{D_0}$ 个内部节点。因此再记录每个节点用到的至多 $r$ 个公共表下标，一共有至多
$$
                         m^{6\delta+c r L+o(1)}                    \tag{6}
$$
种记录。下标可重复。固定一份记录后，三个输出点所用叶标号的 $x,Y$ 和涉及的公共表项是固定的有界多个实数。

将行列式代入 (3)，用树上的加法和乘法通分。所得数是两个多项式在这些固定实数上的值之商，实际分母非零。多项式总次数、单项式数均由 $\delta,r$ 控制。每个系数都是至多 $2rL$ 个受限代数数经有界复杂度整系数多项式所得。此处直接展开固定棵有限树即可，补权 $1-\theta$ 的分子也只是原分母减原分子。把全部可能的单项式值写成一个固定实列 $y$，则分子、分母分别是引理 4 的求值。

对两者各用一次引理 4，再对区间两两相除。每份记录的全部绝对值落在有界多个区间内，每个区间的 $\log_Q$ 长度至多
$$
                         C' m^{c C'}(1+b),                         \tag{7}
$$
常数 $C'$ 只依赖 $\delta,r$。故相隔至少 $Q^3$ 的值合计至多
$$
                  m^{6\delta+c r L+c C'+1-\gamma+o(1)} .
$$
取 $c>0$ 充分小使 $c(rL+C')<\gamma/3$。这比 951 给出的 $B=m^{1-o(1)}$ 小，矛盾。

最后取一个关联不交的极大坏读法族。若共用掉的关联不超过 $m^{4-\xi}$，删掉它们便与上述结论矛盾。每个读法只用三条关联，$\xi$ 可任取，得第一种规模。每个行或标号最多参与其中 $m^{1+o(1)}$ 个读法，贪心去重得第二种规模。$\square$

## 4　直接推论

即使只考虑 (2) 本身，不允许附加字典，近似数也可以逐项选自次数增长为某个固定正幂的整系数方程。还可以在 (3) 的公共表中预存少量任意实参数的全部固定次数单项式。若每个读法只使用有界多个参数且次数固定，则对足够小的参数指数仍被排除。这里的指数依赖允许的次数和参数个数，不能在它们随 $m$ 增长时照用。

**推论 5（不限单项式个数）。** 固定 $D_1$。若系数均为绝对值不超过 $Q^b$ 的整数，可允许分子、分母是至多 $m^{c_1}$ 个任意实参数的任意总次数不超过 $D_1$ 的多项式，仍有定理 1 的两种规模结论。这里 $c_1>0$ 只依赖 $\gamma,D_1$。无需限制单个多项式涉及的变量数。

只记录三棵树和叶表，损失 $m^{6\delta+o(1)}$。将读取行列式通分后，分子分母使用最多 $s=m^{c_1 C_1+o(1)}$ 个单项式，含有界多个种子坐标，系数为绝对值至多 $Q^{C_1(b+\log_Q m)}$ 的整数。$C_1$ 只依赖 $\delta,D_1$，因为树的规模固定。秩为 $a\le s$ 的子式，其绝对值为零或介于一与 $a!Q^{a C_1(b+\log_Q m)}$ 之间。照引理 4 的贪心法，每个值集可用至多 $s$ 个区间覆盖，$\log_Q$ 长度至多 $O(s(b+\log_Q m))$。相除后至多 $s^2$ 个区间，长度至多加倍。故能容纳的档数至多
$$
                  m^{6\delta+3c_1 C_1+1-\gamma+o(1)} .
$$
取 $3c_1 C_1<\gamma/3$ 即矛盾。余下的删边与去重不变。$\square$

<a id="english"></a>

## English proof

On the early table of Note 951, fix $0<\gamma<1$ and use (1). For some $c>0$ there are $m^{4-o(1)}$ incidence-disjoint separated-input ratios (2) at distance greater than $\eta$ from every root of a nonzero integer polynomial of degree at most $m^c$ and coefficient bound $H$. One may even use (3) with a prescribed dictionary of $m^c$ arbitrary reals and constant support $r$, taking $c$ small enough depending on $r,\gamma$. The defining polynomials and roots can be chosen independently for each coefficient.

For any bounded collection of roots, take the tensor product of their companion matrix spaces. After clearing leading coefficients, evaluating a bounded integer polynomial gives an integer matrix. Its nonzero eigenvalues have product of modulus at least one, even if some other tuples of roots give zero. The root bound gives (4). Thus on rows of fixed dimension, Cramer's rule bounds the coefficients of any minimal dependence by (5). Greedily selected evaluations separated by a larger factor must be independent. This proves Lemma 4 for any fixed evaluation column.

After any allowed deletion, suppose all remaining ratios have the displayed approximations. Use Note 950 with $\delta=\gamma/100$. Reading both coordinates to fixed depth perturbs each selected late determinant by $Q^{O_\delta(1)}(\eta+\tau)$, preserving its relative size by Note 951. Record the at most six batch names, the ordered leaves, tree shapes and dictionary indices. There are at most (6) records. For each, clear denominators in the determinant formula. Its numerator and denominator are evaluations on a common bounded list of monomials in the actual seeds and dictionary entries. Lemma 4 covers their quotients by boundedly many intervals of log length (7). Choosing $c$ sufficiently small contradicts the $m^{1-o(1)}$ separated values. Maximal disjoint packing and the degree bound give both multiplicities.

For Corollary 5 allow dense integer polynomials of any fixed degree in a sufficiently small fixed power of $m$ parameters. After fixing the leaves and clearing denominators, there are at most $s=m^{c_1 C_1+o(1)}$ monomials. Nonzero integer minors have modulus at least one. The same greedy proof now gives at most $s^2$ intervals of log length $O(s(b+\log_Q m))$ for the quotients. A sufficiently small $c_1$ again contradicts (1) of Note 951.
