# 1961　固定两端的长游走，少一个实输入就不能短读全部自由坐标

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [七步](1958_five_free_coordinates_of_a_seven_step_walk_with_fixed_ends.md#main) · [消元](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) · [三步预测](1962_one_private_real_per_end_and_a_new_formula_on_every_three_step_path.md#main) · [有限核验](../experiments/handbook_20261223/fixed_end_paths_and_cycle_selections.py) · [English proof](#english)

<a id="main"></a>

## 1　七步之外每步多读一个数

假设一般平面弱网主幂为 $3/2$，仍用 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的固定早段。固定 $l\ge7$，指定相容侧别的起止标号。对一条 $l$ 步游走，依次取前 $l-7$ 步每步新到标号的第一坐标（点取 $x$，行取 $s$）。余下七步按 [1958 式 (1)](1958_five_free_coordinates_of_a_seven_step_walk_with_fixed_ends.md#main) 取五项，必要时反向读这七步。记所得 $l-2$ 项为 $Z$。

**定理。** 固定非负整数 $b_0,d_0$。存在 $C,\sigma>0$，当 $m$ 充分大且
$$
             2\le D\le m^\sigma,\quad H\ge1,\quad
             B=D^C(H+\log(2m))\le L
$$
时，可以先排除至多 $m^{3-\sigma}$ 个起止标号。对任意一对未排除的端点，给这一对至多 $m^\sigma$ 组任意实参数，每组至多 $b_0$ 项。在连接这对端点的游走中，下列两类各至多 $m^{l-3-\sigma}$ 条。

1. 对所选组及整式，代参后 $P\ne0$ 且 $|P(Z)|\le e^{-B}\|P\|_\infty$。
2. 允许给**每条游走另选任意 $l-3$ 个实数**作为输入。一次使用同一组公共参数和这些输入，以单值公式把 $Z$ 的全部 $l-2$ 项读到误差 $e^{-B}$。

允许逐路另选组及公式，公式至多 $d_0$ 个局部量词，所用整式在代入前总次数至多 $D$，系数绝对值和至多 $e^H$。排除集可以依赖 $D,H$，与各对的表无关。第二项不要求游走私有输入是有界函数或事先可计算。

<a id="induct"></a>

## 2　一步一步移去前缀

**第一项的证明。** 七步用 1958。对 $l>7$ 归纳。若结论不成立，取 $C\to\infty,\sigma\downarrow0$ 的反例列，$M=H+\log(2m)$，则 $D$ 和组数是 $m^{o(1)}$，$B$ 合格。选合格 $B\gg_*S$。

先排除 $l-1$ 步结论对放宽后参数维数 $b_0+1$ 的坏端点，至多 $m^{3-\delta}$ 个，$\delta>0$ 固定。再排除有超过 $m^{1-\delta/2}$ 个邻居在其中的起点，按最大度计至多 $m^{3-\delta/2+o(1)}$ 个。对其余起点，第一步进坏标号后任意延伸，因末端固定，按 [1942 式 (3)](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#split) 至多有
$$
                     m^{1-\delta/2}m^{l-4+o(1)}
$$
条这样的游走。

对剩余情形，将整式按最后 $l-3$ 项展开。若代入第一项后，每个系数模至多 $e^{-S}$ 倍代参后原系数范数，取含最大系数的那个一元系数式。由 [1901 第 3 项](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main)，除至多 $m^{3-\delta'}$ 个起点外，每个起点至多 $m^{1-\delta'}$ 个邻居能通过这样的检验，某个 $\delta'>0$ 固定。具体地，先对每个起点取所有允许的表中命中邻居最多的表，正是 1901 允许的私表。总组数折为每表的实数个数仍为 $m^{o(1)}$。该定理给出 $m^{4-2\delta'}$ 的总界，按起点计数即可。这一步也包括对各个末端分别挑过的表。每个这样的首步同样至多有 $m^{l-4+o(1)}$ 个延伸。

否则在剩余坐标上得到非零式，归一化残差至多 $e^{-B+S}$。固定第一步，把第一项加入每组，再用归纳假设。各首步选择总数至多 $m^{1+o(1)}$，每步至多 $m^{l-4-\delta}$ 个延伸，必要时减小固定 $\delta$。归纳与 1901 的固定精度门槛均可满足。合并所排除标号并略减固定指数，三项合计仍有固定幂节省，与反例列矛盾。$\square$

<a id="image"></a>

## 3　输入数比输出少一

固定一条路的全部公式，对第一层的公共参数先保留为自由变量并在实际取值上考察。让 $l-3$ 个游走私有实数任意变动。将各分量的单值条件合取，得到一个定义域可以不满的半代数映射，其像在 $\mathbb R^{l-2}$ 内没有内点。确实把输入放在输出之前，固定公共参数后每个输出层只能是根层，图维数至多 $l-3$，投影不增加维数。

再按 [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) 将公共参数放在前，输出在中，消去私有输入和局部变量。因为像无内点，含有实际输出的输出格至少有一层是根层。取该层的定义式，代入公共参数后是非零的输出多项式，且在所读向量处为零。非零性由其在实际前序坐标处为非零一元式保证。次数为 $D^{O(1)}$，对数系数和至多 $MD^{O(1)}$，均不计私有输入的大小。实际坐标在固定有界盒中，故归一化残差至多 $e^{-B}\exp(D^{O(1)})$。沿反例列这仍符合第一项的门槛。合并两个结论的排除集即得定理。$\square$

---

<a id="english"></a>

# One fewer real input cannot recover all free coordinates of a long walk with fixed ends

Assume exponent $3/2$ and use the fixed early graph of [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english). Fix $l\ge7$. On a walk with prescribed endpoints, read the first coordinate of the newly reached label at each of the first $l-7$ steps, abscissa for a point and slope for a row. Take the five entries of [1958](1958_five_free_coordinates_of_a_seven_step_walk_with_fixed_ends.md#english) on the last seven steps, reading that segment in reverse if necessary. Denote the $l-2$ entries by $Z$.

**Theorem.** Fix $b_0,d_0\ge0$. There exist $C,\sigma>0$ such that for sufficiently large $m$, $2\le D\le m^\sigma,H\ge1,B=D^C(H+\log(2m))\le L$, one can exclude at most $m^{3-\sigma}$ endpoints. For any remaining pair give this pair any list of at most $m^\sigma$ groups of at most $b_0$ arbitrary reals. Each of the following classes has at most $m^{l-3-\sigma}$ walks joining the pair.

1. For a chosen group and polynomial, after substitution $P\ne0$ and $|P(Z)|\le e^{-B}\|P\|_\infty$.
2. All $l-2$ entries of $Z$ can be read within $e^{-B}$ by single-valued formulas from the same chosen group and any $l-3$ extra real inputs selected separately for that walk.

Groups and formulas may change per walk, with at most $d_0$ local quantifiers per formula, integer polynomials of degree at most $D$ and coefficient sum at most $e^H$ before substitution. Exclusions may depend on $D,H$ and are independent of the lists. The private inputs can be unbounded.

**Proof of part 1.** Start with 1958 and induct on $l$. On a counterexample sequence $C\to\infty,\sigma\downarrow0$, $D$ and list lengths are subpower. Put $M=H+\log(2m)$ and take admissible $B\gg_*S$. Exclude the at most $m^{3-\delta}$ bad endpoints for $l-1$ with group dimension $b_0+1$, and the at most $m^{3-\delta/2+o(1)}$ starts having more than $m^{1-\delta/2}$ neighbors among them, by the maximum degree bound. First steps into the excluded suffix endpoints now cost at most $m^{1-\delta/2}m^{l-4+o(1)}$ walks by the fixed-end count of [1942](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#english).

Expand the polynomial in the last $l-3$ entries. If after inserting the first entry all coefficient values have modulus at most $e^{-S}$ times the original specialized norm, test the univariate coefficient containing a maximal coefficient. By [1901, part 3](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english), except for at most $m^{3-\delta'}$ starts, at most $m^{1-\delta'}$ neighbors per start can pass, for some fixed $\delta'>0$. Indeed give each start a list maximizing the count over all allowed lists. Its total length in reals remains subpower. The bound $m^{4-2\delta'}$ over all starts applies, including lists optimized for particular terminals. Each such step has at most $m^{l-4+o(1)}$ continuations.

Otherwise the remaining polynomial is nonzero with normalized residual at most $e^{-B+S}$. Fix the first step and append its first coordinate to each group. Induction gives at most $m^{l-4-\delta}$ continuations per step after reducing $\delta$ if needed. Sum over at most $m^{1+o(1)}$ steps. All required precision thresholds fit the admissible budgets, and the combined bounds and exclusions save a fixed power, a contradiction.

**Proof of part 2.** Fix the formulas of a single walk. Vary its private inputs freely at the actual common parameters. The image of this partial semialgebraic map has empty interior in $\mathbb R^{l-2}$. Indeed with inputs first every output layer in the graph is a section, so the graph has dimension at most $l-3$, and projection cannot increase dimension.

Use [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english) again with common parameters first and outputs next, eliminating private inputs and local variables. At least one output layer of the actual output cell must be a root section. Its defining polynomial is nonzero after common parameter substitution, since it is nonzero as a univariate polynomial at the actual preceding coordinates. It vanishes at the read vector, with degree $D^{O(1)}$ and log coefficient sum at most $MD^{O(1)}$ independently of the private inputs. The true coordinates are bounded, so the normalized residual is at most $e^{-B}\exp(D^{O(1)})$, within part 1 along a counterexample sequence. Combine the excluded sets. $\square$
