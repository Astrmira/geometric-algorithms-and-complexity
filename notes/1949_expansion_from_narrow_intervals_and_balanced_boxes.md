# 1949　从一个窄区间或一个小块恢复到全图

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [球内计数](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#main) · [交替扩张](1883_alternating_unbalanced_cuts_and_the_degree_of_binary_generation.md#step) · [实参数](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#budget) · [分组](1948_group_generation_and_two_inputs_in_either_orientation.md#main) · [有限核验](../experiments/handbook_20261223/boxes_and_short_flag_tests.py) · [English proof](#english)

<a id="main"></a>

## 1　几何切分

假设一般平面弱网主幂为 $3/2$，用 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的固定早图。点 $p=(x,y)$、行 $i=(s,b)$ 各有 $m^{3+o(1)}$ 个，旗有 $m^{4+o(1)}$ 面。坐标有界，$|y-sx-b|\le O(\tau)$，$L=\log(1/\tau)\ge m^{1-o(1)}$。同行 $x$ 与共点 $s$ 间距均至少 $1/m$。以下沿用遗传关联界。根据 [1726 定理 2 的证明](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#main)，半径 $1/m$ 的球两侧都至多含 $m^{1+o(1)}$ 个标号，行侧用的是斜率截距格的估计。覆盖给出半径 $r\ge1/m$ 时的上界 $m^{3+o(1)}r^2$。后续取子图保持这些界。

取 $A=m^a,B=m^d$，$3/8\le a,d\le1$ 固定。写
$$
         X=A/m,\qquad S=B/m,\qquad H_0=XS,\qquad
         N=A^2B,\quad J=AB^2,\quad I=A^2B^2.
$$
把 $x,s$ 分别按长 $X,S$ 分格，左端为 $x_0,s_0$。再按长 $H_0$ 给 $y-s_0x$ 分格。三项合称一个块。指数为一的那一维可合并常数个格，$A=B=m$ 时用全图一个块。$B=m$ 时只切 $x$ 和一条横向宽度为 $O(X)$ 的带，取 $s_0=0$。也可作对偶变换
$$
                (x',y',s',b')=(s,-b,x,-y)
$$
再切分。称 $A=B=t$ 为平衡块。常数倍的宽度改变无关紧要。

**引理 1。** 给任意 $m^{4-o(1)}$ 面旗及固定有限多层上述切分。可保留 $m^{4-o(1)}$ 面旗，使每层每个非空块都有 [1948](1948_group_generation_and_two_inputs_in_either_orientation.md#main) 的规模和逐顶点度数。若一列同向切分的 $A,B$ 均不减，还可用当前块与全部后继块的交作当前层，使层间嵌套。对于单独用的一层，旗在原块中，不要求取交。

<a id="average"></a>

## 2　先按旗平均，再删整个重块

每个点在一个斜率格中只出现一次。固定一行和一个横格时，$y-s_0x$ 的变化为 $O(H_0)$。故点、行副本总数分别至多 $m^{4+o(1)}/B,m^{4+o(1)}/A$。星上间距给出逐点、逐行上界 $O(B),O(A)$。

对旗 $(p,i)$ 计同块可能出现的点 $q$。必有
$$
       |q-p|\le C X,\qquad |y_q-y_p-s_i(x_q-x_p)|\le C H_0.
$$
固定 $p$。距离至多 $1/m$ 的 $q$ 至多 $m^{1+o(1)}$ 个，每个配 $O(m)$ 行。距离在 $[r,2r]$，$1/m\le r\le CX$ 时，有至多 $m^{3+o(1)}r^2$ 个 $q$。每个可配的行数至多 $O(1+m\min(1,H_0/r))$。事实上 $r\gg H_0$ 时必须有 $|x_q-x_p|\gg r$，再用斜率间距。因 $H_0/r\gtrsim1/m$，按二进距离相加得
$$
    \sum_{i\sim p}\#\{q\text{ 可能同块}\}
         \le m^{o(1)}(m^2+m^4 X H_0)\le m^{1+o(1)} N .            \tag{1}
$$
末步只用 $N\ge m$。求和得 $m^{4+o(1)}N$。对偶上同块的行满足 $|\Delta s|\le O(S)$ 和 $|\Delta b+x_0\Delta s|\le O(H_0)$，由两面旗各自的近似关联式即得。因此同理有行数的 $m^{4+o(1)}J$ 总界。

删去点数或行数超过对应标称量乘一个足够大的 $m^{o(1)}$ 因子的整块，按 (1) 可使所失旗少于给定旗的四分之一，合计全部固定层。细块与一个较粗层至多常数个块相交。确实改用粗格的 $s'_0$ 后，深度的新增变化至多 $O(X S')=O(X'S')$。故取交后副本总数只乘常数。同步反复删点度低于 $B/K$ 或行长低于 $A/K$ 的副本上的旗，取 $K=m^{o(1)}$ 足够大，按所有副本总数所失也不足一半。各因子可依给定旗族的次幂损失选择。

非空块若有 $e$ 面旗，点数至多 $Ke/B$、行数至多 $Ke/A$。代入关联界，线性项可略，得 $e\ge I m^{-o(1)}$。结合上界得全部规模。$\square$

<a id="grow"></a>

## 3　用任一保留下来的链放大

**引理 2。** 从指定初层开始，到根为止，每步使两个指数各增加至多 $1/100$，取引理 1 的嵌套版本。初块内已知至少 $Nm^{-1/16}$ 个点或 $Jm^{-1/16}$ 行，则经有界轮两邻居更新可在一侧得到至少 $m^{5/2}$ 个标号。

**证明。** 在一个块里已知 $u\ge Nm^{-z}$ 个点，$0\le z\le1/8$。至少有两已知点的行数 $v$ 满足
$$
        uB m^{-o(1)}-Jm^{o(1)}
                 \le m^{o(1)}((uv)^{2/3}+u+v).
$$
因 $A\ge m^{3/8}$，可吸收减项及线性项。于是 $v\ge Jm^{-z/2-o(1)}$。对偶同理。进入父块只增加至多 $3/100$ 的指数亏损，再更新一次便回到 $1/16$ 以内。逐层应用即可。$\square$

<a id="read"></a>

## 4　不能在许多块中同时作的读取

沿序列使用 [1901 第 2 节](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#budget) 的预算。$D\ge2,\ M=H+\log(2m), H\ge1$。短公式的每个整式次数为 $D^{O(1)}$，对数系数和为 $MD^{O(1)}$ 以内，实参数和局部量词个数有固定界，单值读数可每次换式。$R\le L$ 且对每个固定 $k$ 有 $R/(MD^k)\to\infty$ 称为合格。误差至多 $e^{-R}$ 称可忽略，门槛须对同一批读取一致。写 $R\gg_*S$ 表示 $R/(SD^k)\to\infty$ 对每个固定 $k$ 成立。固定次降低合格门槛是允许的。

**推论。** 固定初层及 $\delta>0$。以下每种情形都不可能占 $m^{4-o(1)}$ 面旗。

* 每块有自己的至多 $N^{2/3}m^{-\delta}$ 组参数，每组固定个实数。本块每个所用点能从其中一组短读两坐标到可忽略误差。
* 每个标号可附固定维标记。从同一行的两已知带标记点可读该行及其任意邻点，从同一点两已知带标记行可读该点，均包括标记。规则只需对所选旗成立。每个输出另可取本块至多 $m^\zeta$ 组中的一组，$\zeta>0$ 为充分小的绝对常数。要求从精确起点出发，用短公式进行 1948 所需的固定轮数后，误差仍可忽略。各步可预留逐次降低的合格门槛。无需标记时可直接取空标记。

两项都可对偶使用。**证明。** 在所选旗上应用引理 1、2。取任一余下初块，交块可沿用原块表。用 [1948](1948_group_generation_and_two_inputs_in_either_orientation.md#main) 及 $\eta=1/32$。第一项直接从固定组读出 $Nm^{-1/32}$ 个点。第二项由固定起点读出这么多点。展开每个输出的计算树，额外用组至多 $K_0$ 次，$K_0$ 由 1948 的第二项统一给出，与公式、误差和后续层数均无关。取 $\zeta K_0<1/64$，固定用组下标的有序表，仍能留下 $Nm^{-1/16}$ 个点，全部起点的实际数据可作公共实参数。若每步要固定个组，先枚举成一组并相应缩小可用指数。

随后可丢掉标记，只做连线求交。间距 $1/m$ 保证每步误差至多为原误差与 $\tau$ 之和的 $m^{O(1)}$ 倍。引理 2 给出 $m^{5/2}$ 个标号，由固定个公共实数短读，违反 [1901 第 1 项](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main)。$\square$

推论从有完整主幂的旗族选链。它没有排除某个孤立小块偶然可读。

---

<a id="english"></a>

# Expanding from a narrow interval or a small box

Assume exponent $3/2$ for general planar weak nets. Use the fixed early graph of [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english). Both sides have $m^{3+o(1)}$ bounded labels, $m^{4+o(1)}$ flags satisfy $|y-sx-b|\le O(\tau)$, $L=\log(1/\tau)\ge m^{1-o(1)}$, and the row abscissae and pencil slopes are separated by $1/m$. We use the hereditary incidence bound. The proof of [1726, Theorem 2](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#english) bounds the number of labels on either side in a ball of radius $1/m$ by $m^{1+o(1)}$, using slope-intercept cells on the row side. Covering gives $m^{3+o(1)}r^2$ at radius $r\ge1/m$.

For $A=m^a,B=m^d$, $3/8\le a,d\le1$, set $X=A/m,S=B/m,H_0=XS,N=A^2B,J=AB^2,I=A^2B^2$. Partition flags by intervals of lengths $X,S,H_0$ for $x,s,y-s_0x$, where $x_0,s_0$ are the first two left endpoints. At exponent one we may merge constantly many intervals, taking $s_0=0$ if $B=m$ and one root if $A=B=m$. The dual coordinates are $(s,-b,x,-y)$. A balanced box has $A=B=t$.

**Lemma 1.** From any $m^{4-o(1)}$ flags keep $m^{4-o(1)}$ so every occupied box at each of finitely many prescribed levels has the sizes and degrees of [1948](1948_group_generation_and_two_inputs_in_either_orientation.md#english). Along a sequence in one orientation with both parameters nondecreasing one may refine each level by all successors to obtain nesting.

**Proof.** Point and row copy totals are at most $m^{4+o(1)}/B,m^{4+o(1)}/A$. A point occurs once per slope interval. On a row in an abscissa interval the third coordinate varies by $O(H_0)$. Maximum degrees are $O(B),O(A)$. For a flag $(p,i)$ another possible point $q$ has distance at most $CX$ and $|y_q-y_p-s_i(x_q-x_p)|\le CH_0$. Fix $p$. Within distance $1/m$ charge $m^{1+o(1)}$ points to $O(m)$ rows each. At dyadic distance $r$ charge $m^{3+o(1)}r^2$ points to $O(1+m\min(1,H_0/r))$ rows each, since for $r\gg H_0$ the horizontal distance is comparable to $r$. As $H_0/r\gtrsim1/m$, the total is at most $m^{o(1)}(m^2+m^4 X H_0)\le m^{1+o(1)}N$. Summing over $p$ gives $m^{4+o(1)}N$. Rows in a box satisfy $|\Delta s|=O(S),|\Delta b+x_0\Delta s|=O(H_0)$, giving the dual bound $m^{4+o(1)}J$.

Discard boxes exceeding either size by a sufficiently large subpower factor. This costs less than a quarter of the given flags across all levels. A fine box meets boundedly many boxes at each coarser level since changing the slope origin adds variation $O(X S')=O(X'S')$. Refinements increase copy totals by a bounded factor. Repeatedly peel copies below degrees $B/K,A/K$ simultaneously, taking $K=m^{o(1)}$ large enough that the cost by copy totals is less than half the given flags. In an occupied box with $e$ flags the side sizes are at most $Ke/B,Ke/A$. The incidence bound absorbs its linear terms and gives $e\ge I m^{-o(1)}$, proving all estimates. $\square$

**Lemma 2.** Increase each exponent by at most $1/100$ per step until the root in the nested version of Lemma 1. Starting from $Nm^{-1/16}$ points or $Jm^{-1/16}$ rows in any surviving initial box, boundedly many two-neighbor updates give at least $m^{5/2}$ labels on one side.

Indeed for $u\ge Nm^{-z}$ known points, $0\le z\le1/8$, the number $v$ of rows with two known neighbors satisfies the inequality in Section 3. Since $A\ge m^{3/8}$, the subtraction and linear terms are negligible, giving $v\ge Jm^{-z/2-o(1)}$. The dual holds too. Passing to a parent adds at most $3/100$ to the loss, so one update restores the bound $1/16$. $\square$

**Reading consequence.** Use the sequence budget of [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english). Short formulas have boundedly many real parameters and local quantifiers, integer degrees $D^{O(1)}$, log coefficient sums at most $MD^{O(1)}$, $D\ge2,M=H+\log(2m),H\ge1$. Each single-valued reading may change formula. An admissible $R\le L$ satisfies $R/(MD^k)\to\infty$ for every fixed $k$. Negligible errors are uniformly at most $e^{-R}$ for such an $R$. Write $R\gg_*S$ when $R/(SD^k)\to\infty$ for every fixed $k$. Finitely many successive relaxations are allowed.

Neither of the following can hold on $m^{4-o(1)}$ flags, in either orientation.

* Each initial box has its own list of at most $N^{2/3}m^{-\delta}$ groups of boundedly many reals, $\delta>0$ fixed. Both coordinates of each point used in the box can be read with negligible error from one group.
* Labels may carry fixed-dimensional marks. Two known marked points on a row give the row and any of its neighbors, while two known marked rows at a point give the point, always with marks. Each output may also use one of at most $m^\zeta$ groups in the box for a sufficiently small absolute $\zeta>0$. Starting from exact seeds, short formulas must give negligible errors over the bounded number of rounds in 1948. Successively relaxed admissible thresholds may be reserved. Marks may be empty.

Apply the lemmas to the successful flags. In any surviving refined initial box use [1948](1948_group_generation_and_two_inputs_in_either_orientation.md#english) with $\eta=1/32$. In the first case boundedly many groups give $Nm^{-1/32}$ points. In the second case boundedly many seeds give as many points, with each expanded computation using at most $K_0$ additional groups by the uniform round bound there. Choose $\zeta K_0<1/64$. Fix an ordered list of group indices, retaining at least $Nm^{-1/16}$ points. Actual seed data are additional common parameters. Boundedly many queries per step can first be combined into a group at a corresponding reduction in the exponent.

Forget marks and join or intersect. Separation bounds each new error by $m^{O(1)}$ times the sum of the old error and $\tau$. Lemma 2 gives $m^{5/2}$ labels from boundedly many common reals, contradicting [1901, part 1](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english). This argument selects a chain after restricting to a family of full exponent. It makes no assertion about one isolated box. $\square$
