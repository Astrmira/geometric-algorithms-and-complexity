# 1833　从真实早段读出后段的全部定次斜率多项式弓高比

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [幂次判据](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) · [共用坐标](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#main) · [双次数稳定性](1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md#main) · [有限核验](../experiments/handbook_20261223/flag_polynomial_transfer.py) · [English proof](#english)

<a id="main"></a>

## 1　对实际弯曲量作归一化

假设 $\limsup\log f_2(R)/\log R=3/2$。取 [1818 第 4 节](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) 进入 [1726 定理 2](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#main) 的表，同时保留早段 $E$ 与后段 $W$。每段有 $m^{4-o(1)}$ 条指定旗，两段原先的活跃点相同，每点每段有 $m^{1+o(1)}$ 条旗。同行横距和同点割线斜率差大于 $1/m$，横纵坐标和所有割线斜率绝对值至多一。令
$$
       \tau=\max_E H_i,\qquad h=\min_W H_i,\qquad H_*=\max_W H_i.
$$
有 $G=m^{1-o(1)}$ 使 $\tau/h,H_*\le e^{-G}$。用的是两段的实际坐标，允许早段关联误差非零。

固定非负整数 $b$。以下将早段先取子图，仍记为 $E$，点集记为 $S$。每行选两点作割线 $s_i X+q_i$。早段取子图前选全行最左、最右点，端点不必保留。后段先限于 $S$，再取余下的最左、最右点 $u_i,v_i$。对后段内点写
$$
 \begin{aligned}
   r_{pi}&=y_p-s_i x_p-q_i,\\
   Z_{pi}(A)&=A_p(s_i)-
       \frac{x_{v_i}-x_p}{x_{v_i}-x_{u_i}}A_{u_i}(s_i)-
       \frac{x_p-x_{u_i}}{x_{v_i}-x_{u_i}}A_{v_i}(s_i).
 \end{aligned}                                                     \tag{1}
$$
每个 $A_p$ 是任意单独选取的至多 $b$ 次实多项式。令
$$
 \begin{aligned}
  M&=\inf_{\deg C,\deg D\le b}\ \max_{p\in S}
                      \|A_p-C-x_pD\|_{\rm coeff},\\
  \epsilon&=\max_{i\in E}\ \inf_{a,c\in\mathbb R}
                \max_{p\sim i\ {\rm in}\ E}|A_p(s_i)-a x_p-c|.
 \end{aligned}                                                     \tag{2}
$$
两项都不受减去公共的 $C+x_pD$ 影响。后者对 (1) 也没有贡献。

定义固定的三元多项式空间
$$
               \mathcal R_b=\partial_Y\mathcal H_{1,b},\qquad
                       \dim\mathcal R_b=(b+1)^2,                   \tag{3}
$$
其中 $\mathcal H$ 见 [1832 式 (1)](1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md#main)。确实，写 $H$ 为 $(X,Y)$ 各齐次项之和，超过一次的项被 $Y-SX$ 整除，因而对 $Y$ 求导的核恰为 $C(S)+XD(S)$。例如
$$
        \mathcal R_0=\langle 1\rangle,\qquad
        \mathcal R_1=\langle 1,S,X,2Y-SX\rangle .
$$

**定理。** 可以只由表与 $b$ 先选早段子图 $E$ 和后段内点旗集 $W'$，有 $|S|=m^{3+o(1)}$，$|E|,|W'|=m^{4+o(1)}$（按旗计），且 $h/16<r_{pi}\le H_*/50$ 于 $W'$。有只依赖 $b$ 的常数 $C_b$ 使下列结论成立，以下 $m^{O_b(1)}$ 的幂均不超过增大后的 $C_b$。

1. 每份 $A$ 有一份 $R\in\mathcal R_b$，$\|R\|_{\rm coeff}\le m^{O_b(1)} M$，同时对全部 $W'$ 满足
$$
  \left|\frac{Z_{pi}(A)}{r_{pi}}-R(x_p,y_p,s_i)\right|
          \le m^{O_b(1)}\big(\epsilon/h+ e^{-G}M\big),\qquad
  M\le m^{O_b(1)}(\|R\|_{\rm coeff}+\epsilon).                       \tag{4}
$$
反向，任意 $R$ 有这样的读数实现，$M\le O_b(\|R\|_{\rm coeff})$，$\epsilon\le O_b(\tau\|R\|_{\rm coeff})$，比值误差至多 $O_b(H_*\|R\|_{\rm coeff})$。
2. 若 $M>0,\ \epsilon\le m^{-C_b}hM$，则除至多 $O_b(|S|+J_W)$ 条旗外，
$$
                    |Z_{pi}(A)|\ge m^{-C_b} M r_{pi}.              \tag{5}
$$
$J_W$ 为原后段行数。例外上界为 $m^{3+o(1)}$。归一化比值同时受控制，即使不同行的真实弓高相差超多项式倍。
3. 从 $W'$ 任意预选超过 $C_b(|S|+J_W)$ 条旗，可先在其中选出 $(b+1)^2$ 个三元组，行互异、三元组顶点互不重复，组成 $\mathcal B$。对以后任意给的 $A$，
$$
        M\le m^{C_b}\left(\epsilon/h+
                  \max_{(p,i)\in\mathcal B}|Z_{pi}(A)/r_{pi}|\right). \tag{6}
$$
即使将早段误差限制为 $\epsilon\le\sqrt{\tau h}\,M$，少于 $(b+1)^2$ 个这样的标量检验也不足以保证 (6)。

<a id="select"></a>

## 2　早段子图及后段的可用弓高

早段用两极端点的割线。用行自身半宽 $H_i/100$ 的带和内插，整行对割线的误差至多 $\tau/50$，割线截距绝对值至多二。指定图满足 [1832](1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md#main) 的关联界，由 [1412 第 1 节](1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md#main) 所用的两向割线界，或直接用 [1303](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#main)。取 $\omega=1/m,\ g=1,\ B=m^{O(1)}$，对次数 $(1,b)$ 用 1832 取 $E,S$。

只计后段在 $S$ 的旗，仍有 $m^{4-o(1)}$ 条。由 [1818 式 (2)](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) 的历史条件，给定厚度 $h/16$ 的任意仿射带，若在后段内已出现过至少 $t$ 次，每行这样的带内项至多 $K(m/t+1)$，$K=m^{o(1)}$。共同变换保留这个条件，因为竖向误差和高度同比缩放。先把每点在后段的前 $t$ 次使用排除出内点候选，仍算作历史。其余若 $r_{pi}\le h/16$，就在本行所选弦的带内，包含端点情形。严格凹性使内部 $r_{pi}>0$，插值与自身带宽给出 $r_{pi}\le H_i/50$。不足三项的行每行损失至多二。取 $t=m^{o(1)}$ 足够大，使 $|S|t+J_W(K(m/t+1)+2)$ 是所计旗数的小量。这给出 $W'$。选弦时保留原端点供 (1) 使用。

<a id="transfer"></a>

## 3　从早段读数求导

先从 $A$ 减去 (2) 的一份最优公共项，仍用原字母。有限维闭子空间保证取得最小值。$\epsilon\le (b+1)M$。各早段行上取最优仿射函数，用两相隔至少 $1/m$ 的位置估计，其系数为 $O_b(mM)$，只有一项时用常数。由 [1832 式 (2)](1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md#main) 有 $H\in\mathcal H_{1,b}$，范数至多 $m^{O_b(1)}M$，且
$$
        \max_{p\in S}\|A_p(S')-H(x_p,y_p,S')\|_{\rm coeff}
                              \le m^{O_b(1)}(\epsilon+\tau M).       \tag{7}
$$
取 $R=H_Y$。在任一后段弦上，$X\mapsto H(X,s_i X+q_i,s_i)$ 为仿射式。两端是真实端点，所以它们的 $H$ 值恰好给出整个仿射式。内点的差商为
$$
 \frac{H(x_p,y_p,s_i)-H(x_p,y_p-r_{pi},s_i)}{r_{pi}}
       =\int_0^1 R(x_p,y_p-u r_{pi},s_i)\,du .                       \tag{8}
$$
与 $R(x_p,y_p,s_i)$ 相差至多 $O_b(H_*\|R\|_{\rm coeff})$。式 (7) 的三项代价至多是其右边的 $O_b(1)/h$ 倍，得到 (4) 第一式。

在固定维数中给 $\partial_Y$ 选一个线性右逆，范数只依赖 $b$。去掉导数核以后，$H$ 的系数至多为 $O_b(\|R\|_{\rm coeff})$。代入 (7) 并吸收 $m^{O_b(1)}\tau M$，得 (4) 第二式。反向从 $R$ 经右逆取 $H$，直接用 $A_p=H(x_p,y_p,\cdot)$，式 (8) 无须支付 (7) 的误差。早段在原先选定的割线上用同一仿射式作比较，误差至多 $O_b(\tau\|R\|_{\rm coeff})$。

<a id="small"></a>

## 4　非零多项式的小值及基底

对任一固定总次数上界 $d$，有常数 $C(d)$。若 $\|P\|_{\rm coeff}=1$，则 $W'$ 中
$$
                   |P(x_p,y_p,s_i)|\le m^{-C(d)}                    \tag{9}
$$
的旗至多 $(d+2)(|S|+J_W)$ 条。否则在这些旗构成的图中反复剥去度小于 $d+2$ 的顶点，仍有非空余图。每个余点以 $d+1$ 个斜率插值，得到 $P$ 的每个 $S$ 次幂的系数多项式 $Q(X,Y)$ 在这些点上都很小，损失 $m^{O_d(1)}$。选含有模一系数的一个 $Q$。每条余行以 $d+1$ 个横坐标插值，$Q(X,s_iX+q_i)$ 的系数都很小。将误差写为 $\eta$，这一步的上界为 $m^{O_d(1)}(\eta+H_*)$，因为点到弦的竖向误差至多 $H_*/50$。沿行求导再移回余点，$Q_X+s_iQ_Y$ 同样很小。每点有两个相隔至少 $1/m$ 的斜率，故两个偏导都很小。反复至多 $d$ 次，在任一余点 Taylor 展开得
$$
                  1\le m^{O_d(1)}(m^{-C(d)}+H_*),
$$
矛盾。这一证明不需要小值位置组成很稠的子图。

由 (4) 得 $\|R\|_{\rm coeff}\ge m^{-O_b(1)} M$，只要 (5) 的前提中 $C_b$ 足够大。对 $R/\|R\|_{\rm coeff}$ 用 (9)，再放大 $C_b$ 吸收 (4) 的误差，得 (5)。

最后按序选取求值行。若未满秩，选一份范数一、在已选位置为零的 $R$，再选一处不满足 (9) 的旗，求值行距先前张成空间至少 $m^{-O_b(1)}$。每次禁用已选各顶点涉及的所有三元组。一个点是至多 $m^{1+o(1)}$ 行的端点，每行至多 $m^{1+o(1)}$ 项，另有作为内点的出现，故禁用代价至多 $m^{2+o(1)}$。由 (9) 可继续至满秩。各求值行有界、维数固定，行列式和逆矩阵有相应幂界。用 (4) 估计 $M$，吸收 $m^{O_b(1)}e^{-G}M$，即得 (6)。

若检验数较少，取一份范数一的 $R$，令 (8) 在指定的每个检验上精确为零。这是少于维数的齐次线性方程。反向构造得到 $A$。此处 $M$ 可能随 $m$ 变化。由 (9) 和 (8)，至少有一个后段归一化值的模大于 $m^{-O_b(1)}$。要给 $M$ 下界不用乘回很小的弓高。对早段应用 (9) 的同一剥离论证，测试
$$
                    H(x_p,y_p,s_i)-C(s_i)-x_pD(s_i).
$$
这一多项式的系数范数至少为一个只依赖 $b$ 的正常数，因为 $Y$ 偏导范数为一。其在全部早段旗上的模至多 $(b+1)M$（取最优 $C,D$）。故 $M\ge m^{-O_b(1)}$，给出 $\epsilon/h\le m^{O_b(1)}e^{-G} M$，任何固定幂损失仍不够。这份输入也满足所称的 $\epsilon\le\sqrt{\tau h}\, M$。$\square$

**范围。** 归一化用的是实际弓高，已经消除了同一条行通过两个端点的仿射自由度。此处没有把给定的实点换成精确级数，未证明有一个新的逐点多项式能在全部早段边上吻合。定理也没有给不共用顶点的三角形族找公共内部点。

---

<a id="english"></a>

# Reading all fixed-degree slope polynomial chord ratios from a real early table

## 1. Statement

Suppose the upper limiting exponent of the planar weak-net function is $3/2$. Use the table of [Note 1818, Section 4](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#english) at the point where [Note 1726, Theorem 2](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#english) applies, keeping both stages $E,W$. Each has $m^{4-o(1)}$ prescribed flags. Initially the same sites are active and each has $m^{1+o(1)}$ occurrences in each stage. Abscissas along a row and secant slopes through a site are separated by more than $1/m$. Coordinates and secant slopes have absolute value at most one. With the original height parameters write
$$
           \tau=\max_E H_i,\quad h=\min_W H_i,\quad H_*=\max_W H_i .
$$
For $G=m^{1-o(1)}$ we have $\tau/h,H_*\le e^{-G}$. No exact incidences in the early stage are required.

Fix a nonnegative integer $b$. We will restrict the early graph, retaining the notation $E$, and write $S$ for its sites. Use secants $s_i X+q_i$ through the extreme sites of early rows before restriction. Their endpoints need not remain. In the later stage first restrict to $S$, then use the extreme remaining sites $u_i,v_i$. For an interior site put $r_{pi}=y_p-s_i x_p-q_i$. Give every site its own polynomial $A_p$ of degree at most $b$. Let $Z_{pi}(A)$ be $A_p(s_i)$ minus the linear interpolation of $A_{u_i}(s_i),A_{v_i}(s_i)$ at $x_p$. Define
$$
 \begin{aligned}
 M&=\inf_{\deg C,\deg D\le b}\max_{p\in S}\|A_p-C-x_pD\|_{\rm coeff},\\
 \epsilon&=\max_{i\in E}\inf_{a,c\in\mathbb R}
                      \max_{p\sim i\ {\rm in}\ E}|A_p(s_i)-a x_p-c|.
 \end{aligned}
$$
Use the maximum absolute coefficient norm. Set $\mathcal R_b=\partial_Y\mathcal H_{1,b}$ with the space of [Note 1832, (1)](1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md#main). Its dimension is $(b+1)^2$: the kernel is exactly $C(S)+XD(S)$ since terms of degree above one in $X,Y$ are divisible by $Y-SX$. For instance $\mathcal R_1$ has basis $1,S,X,2Y-SX$.

**Theorem.** One can first choose the early subgraph and later interior flags $W'$ depending only on the table and $b$, with $m^{3+o(1)}$ sites, $m^{4+o(1)}$ flags in each stage and $h/16<r_{pi}\le H_*/50$ on $W'$. For a sufficiently large constant $C_b$ the following hold.

* For every input there is one $R\in\mathcal R_b$ of coefficient norm at most $m^{O_b(1)}M$ such that simultaneously on $W'$
$$
 \left|\frac{Z_{pi}(A)}{r_{pi}}-R(x_p,y_p,s_i)\right|
          \le m^{O_b(1)}(\epsilon/h+e^{-G}M),\qquad
 M\le m^{O_b(1)}(\|R\|_{\rm coeff}+\epsilon).                        \tag{10}
$$
Conversely every $R$ is realized with $M=O_b(\|R\|_{\rm coeff})$, $\epsilon=O_b(\tau\|R\|_{\rm coeff})$ and ratio error $O_b(H_*\|R\|_{\rm coeff})$.
* If $M>0,\ \epsilon\le m^{-C_b}hM$, then
$$
                |Z_{pi}(A)|\ge m^{-C_b} M r_{pi}
$$
outside at most $O_b(|S|+J_W)$ flags, where $J_W$ is the original number of later rows.
* From any prescribed collection of more than $C_b(|S|+J_W)$ flags of $W'$ one can select $(b+1)^2$ triples in distinct rows, sharing no vertices, before seeing $A$, such that
$$
             M\le m^{C_b}\left(\epsilon/h+
                      \max_{\rm selected}|Z_{pi}(A)/r_{pi}|\right). \tag{11}
$$
Fewer such scalar tests do not suffice even if $\epsilon\le\sqrt{\tau h}\,M$.

## 2. Proof

The extreme early secants have residual at most $\tau/50$ by interpolation within the original bands of half-width $H_i/100$. Intercepts are bounded by two. The graph satisfies the incidence hypothesis of [Note 1832](1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md#english) by the secant bound used in [Note 1412](1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md#english), see also [Note 1303](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#english). Apply Note 1832 with $\omega=1/m$, multiplicity one, $B=m^{O(1)}$ and degrees $(1,b)$ to obtain $E,S$.

The later flags on $S$ still number $m^{4-o(1)}$. By the history bound in [Note 1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#english), within any band of half-width $h/16$ a later row has at most $K(m/t+1)$ sites with at least $t$ previous later uses, $K=m^{o(1)}$. The common chart scales all vertical residuals and heights by the same factor. Omit the first $t$ later uses of each site as candidates, still counting them in the history. Remaining sites with $r_{pi}\le h/16$ are in the band around the selected chord, including endpoints. Interior residuals are positive by strict concavity and at most $H_i/50$ by interpolation. Rows of length below three cost at most two sites each. A sufficiently large $t=m^{o(1)}$ makes $|S|t+J_W(K(m/t+1)+2)$ negligible compared with the number of flags considered. Keep the resulting $W'$ and retain the original chosen endpoints for the tests.

Subtract an optimal $C+x_p D$ from the inputs. This is possible by closedness of a finite-dimensional subspace and changes neither the errors nor the chord readings. Now $\epsilon\le (b+1)M$. Choose best affine fits in the early rows. Two separated abscissas bound their coefficients by $O_b(mM)$, with a constant fit sufficient for singleton rows. By Note 1832 there is an $H\in\mathcal H_{1,b}$ of norm at most $m^{O_b(1)}M$ such that
$$
      \max_{p\in S}\|A_p-H(x_p,y_p,\cdot)\|_{\rm coeff}
                    \le m^{O_b(1)}(\epsilon+\tau M).
$$
Take $R=H_Y$. Along a later secant, $X\mapsto H(X,s_iX+q_i,s_i)$ is affine. Its two endpoint readings therefore give it exactly. For $H$ the normalized test equals
$$
                      \int_0^1 R(x_p,y_p-u r_{pi},s_i)\,du .        \tag{12}
$$
This differs from $R(x_p,y_p,s_i)$ by $O_b(H_*\|R\|_{\rm coeff})$. The three approximation errors cost at most $m^{O_b(1)}(\epsilon+\tau M)/h$, proving the first estimate in (10). A fixed bounded linear right inverse to $\partial_Y$ controls $H$ modulo its kernel by $O_b(\|R\|_{\rm coeff})$. Absorb $m^{O_b(1)}\tau M$ to obtain the second. Conversely lift $R$ by that inverse and use $A_p=H(x_p,y_p,\cdot)$ directly. Equation (12) now holds exactly. Comparing to the chosen early chords gives the asserted early error.

For every fixed degree bound $d$ there is $C(d)$ such that a polynomial $P$ of coefficient norm one and degree at most $d$ satisfies
$$
                       |P(x_p,y_p,s_i)|\le m^{-C(d)}                \tag{13}
$$
on at most $(d+2)(|S|+J_W)$ flags of $W'$. Otherwise repeatedly deleting vertices of degree below $d+2$ leaves a nonempty subgraph. At each site interpolate in $s_i$ on $d+1$ slopes. The coefficients of powers of the slope are polynomials in $X,Y$ with small evaluations, losing a factor $m^{O_d(1)}$. Choose one, $Q$, with coefficient norm one. If its site values are bounded by $\eta$, interpolation at $d+1$ abscissas in each row bounds every coefficient of $Q(X,s_i X+q_i)$ by $m^{O_d(1)}(\eta+H_*)$. Differentiate and return to the sites to bound $Q_X+s_i Q_Y$ by the same type of expression. Two separated slopes at each site now control both partials. Iterate at most $d$ times and expand at any surviving site to get
$$
                   1\le m^{O_d(1)}(m^{-C(d)}+H_*),
$$
a contradiction. This argument uses only a constant minimum degree in the small-value subgraph.

By (10), $\|R\|_{\rm coeff}\ge m^{-O_b(1)}M$ under the stated small-error assumption. Apply (13) to the normalized polynomial and increase $C_b$ to absorb the errors. For (11), choose evaluation rows successively. While they do not span, take a unit polynomial in $\mathcal R_b$ vanishing at the previously chosen positions. A position outside (13) gives a row at distance at least $m^{-O_b(1)}$ from the previous span. Forbid all triples touching selected vertices. Each site can be an endpoint in at most $m^{1+o(1)}$ rows of size at most $m^{1+o(1)}$ and an interior point in at most $m^{1+o(1)}$ rows. The additional cost is $m^{2+o(1)}$, so the selection can continue to full rank. Bounded row norms, fixed dimension and the determinant bound give a polynomially bounded inverse. Use (10) and absorb $m^{O_b(1)}e^{-G}M$.

For fewer tests choose a unit $R$ making (12) exactly zero at each selected triple, a homogeneous linear system with fewer equations than unknowns. Use the converse construction. To bound $M$ below, apply the proof of (13) on the early graph to $H(X,Y,S)-C(S)-XD(S)$ with optimal $C,D$. Its coefficient norm is bounded below by a positive constant depending only on $b$ since its $Y$-derivative has norm one. All its early evaluations are bounded by $(b+1)M$, so $M\ge m^{-O_b(1)}$. Consequently $\epsilon/h\le m^{O_b(1)}e^{-G}M$, and also $\epsilon\le\sqrt{\tau h}\,M$ for large $m$ by $\epsilon=O_b(\tau)$ and $\tau/h\le e^{-G}$. This contradicts (11) for any fixed exponent. $\square$

These are readings of actual chord errors. They do not require an exact formal expansion of the point coordinates. The result does not force a new polynomial assignment to fit the early table, or a common interior point of the selected triangles.
