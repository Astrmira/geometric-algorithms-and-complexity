# 427　从行块恢复得到一个坐标自由时的平面弱网上界

2026-12-18 · [English proof](#english) · [行块恢复](426_activating_line_blocks_by_alternating_incidence_steps.md#main) · [原题](https://arxiv.org/pdf/1702.03676#page=21) · [先前上界](357_a_cubic_exponent_for_weak_nets_with_one_free_coordinate.md#main)

<a id="main"></a>

## 1　上界与适用范围

令 $R=1/\varepsilon\to\infty$。若一组数可写成同一批 $R^{o(1)}$ 个任意实参数的有理函数，分子、分母为次数有固定上界、每个系数用 $R^{o(1)}$ 位的整系数多项式，且所有实际分母非零，称其有短表示。

**定理 1。** 平面有限支撑概率测度在某组仿射坐标中横坐标有短表示，纵坐标任意。对全部质量至少 $1/R$ 的凸集，有大小至多
$$
                  \boxed{R^{24/19+o(1)}}                            \tag{1}
$$
的弱网。固定维数 $d\ge2$，有 $d-1$ 个坐标合在一起有短表示，另一个任意，则相应上界为 $R^{d-1+5/19+o(1)}$。

平面指数约为 $1.26316$。对照 [357](357_a_cubic_exponent_for_weak_nets_with_one_free_coordinate.md#main) 的约 $1.35321$，以及 [287](287_ordered_strips_and_planar_weak_nets_with_one_rational_coordinate.md#main) 在有理短横坐标等情形的约 $1.28078$。这里没有横向间距比限制。**对任意实点集，以下得到的是必要条件。手册第 2 问的一般紧阶仍开放。**

<a id="inverse"></a>

## 2　任意平面点表的行和估计

置 $a=5/19,\ p=1+a$，固定充分小的 $\eta>0$。假设沿一列 $R\to\infty$ 有平面等权标号表需要超过 $R^{p+3\eta}$ 个刺点。先不作任何算术假设。

**命题 2。** 可取 $N=rm$ 个原点的抽样标号，允许重复、横向正仿射变换及纵向共同反射，其中 $R^{c_\eta}\le r\le R^{1+o(1)}$、$m\ge r^a$。在标号子集 $U$ 上有高度估计 $\widehat Y$，只用
$$
               s\le r^{a-\nu}
$$
个真实高度和真实横坐标作固定深度的两点仿射插值或外推。$\nu>0$ 固定。按 [373](373_multiple_matchings_at_separated_scales_of_affine_error.md#main) 的定义，真实与估计高度同时允许同一批三点组、同一组相继相隔至少二倍的正误差区间。区间内三点组不复用标号，总匹配大小至少
$$
                       N r^a R^{\eta/4}.                            \tag{2}
$$
特别需要至少 $r^a R^{\eta/4}$ 个非空区间。深度可依赖 $\eta$。

**第一次选表。** 以 $a+\eta$ 和 $\eta$ 应用 [378 定理 1](378_many_long_rows_with_separated_directions_on_arbitrary_inputs.md#main)，指定全部行和项，取其 $A=1$。将结果重新记为 $n_0=r_0K$ 个标号、$M$ 行、每行 $K$ 项。用 $L=\log(2R)$。由该篇式 (1)、(2) 有
$$
 R^{\eta/8}\le r_0\le R^{1+o(1)},\qquad
 K\ge L^{20} r_0^a,\qquad M\ge R^{\eta/3}r_0^p .
$$
确实 $K\ge r_0^{a+\eta} L^{-O(1)}$，$r_0$ 的固定正次幂吸收对数。所有表规模均为 $R^{O(1)}$。坐标在 $0\le x\le1$，行序按 $H_i>0$ 非递减，每行在半宽 $H_i/100$ 的仿射带内，行内全部割线斜率位于 $[s_i-10H_i,s_i+10H_i]$。共标号行的区间不交，因此两行至多共一个标号。[373 式 (1)](373_multiple_matchings_at_separated_scales_of_affine_error.md#main) 以行长 $K$ 和 $T_0=L^{O(1)}$ 成立。

**再作一次密度选择。** 以 $a,p$ 对此表使用 [354 引理 1](354_density_selection_and_spread_over_recovery_blocks.md#main)，得 $N=rm$ 个标号、$J$ 行、行长 $m\ge L^{20}r^a$。置 $D=J/r$、$T=T_0 K/m$，则
$$
     D/T\ge r^a R^{\eta/3}/T_0 .
$$
这里 $T m=T_0 K$，故 373 式 (1) 仍成立。由 $J\binom m2\le\binom N2$，有 $D\le2r$，从而 $r\ge R^{c_\eta}$。又 $r\le r_0$ 可由密度极大性看出，因行数、行长均未增。用 354 得 423 的密度假设，用 [397 定理 1](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#main) 得另一假设。重新选择的作用是让这些估计使用分离后的实际行数。

<a id="heights"></a>

## 3　前半行的高度，后半行的匹配

令 $\tau=H_{\lfloor J/2\rfloor}$。先由 [371 引理 1](371_common_distance_scales_from_local_bins_and_rank_quantiles.md#main) 取得全表共用的 $R^{o(1)}$ 个横距档号。其密度条件用 354 的 $G=p^2/a$。逐中心条件继承自 [370 命题 1](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#main)，因为只删行删项，公共横向仿射变换至多使一档变两档。取 $E=\exp(\sqrt{\log(2R)})$。除 $o(J)$ 行外，每行至多 $m^2/E$ 对横距未覆盖。

对前半行的其余各行用 [300 第 2 节](300_two_horizontal_scales_for_stable_interpolation.md#patch) 选择三个位置。具体地，从横序两端各取 $\lfloor m/\log(2r)\rfloor$ 项，各选一点，再从中段选一点。只保留三个横距都在公共档中的三元组。损失至多 $3m^3/E$，故仍有 $m^3 r^{-o(1)}$ 份选择。300 的选盒论证只需这个数和公共档号。按近距 $d_0$、总跨度档 $W_0$ 分成 $r^{o(1)}$ 组，每个位置有 $m r^{-o(1)}$ 项。

用 426 得 $s\le r^{a-\nu}$ 个种子高度，已计入每个种子行提供两个高度，可略减 $\nu$。在每组内用 [300 第 3 节](300_two_horizontal_scales_for_stable_interpolation.md#precision) 的精度传递。该处斜率参数取 $10\tau$ 即可，因为本行跨度至多一。前两个位置按 $d_0/W_0$ 倍、第三个位置按普通精度传递。每个已激活行的中段均有误差至多 $C_*\tau$ 的估计，$C_*$ 固定。一个标号有多份时只固定一份普通估计。记这些中段之并为 $U$，固定深度由 426 给出。

用 354 的密度估计，因 $(1/2-o(1))J$ 行均有 $(1-o(1))m$ 项在 $U$，得
$$
                 |U|/N\ge 2^{-1/p}-o(1).
$$
若近整行比例 $\lambda$ 低于 $w^{a/p}$，则 $w=1-o(1)$，同样足够。因 $2\cdot 2^{-1/p}>1$，在后半行里至少有固定比例的行在 $U$ 中有固定比例的项。否则对补集用同一估计即矛盾。更明确地，取小常数 $\beta>0$ 使 $(1-2^{-1/p})^p(1-\beta)^{-p-1}<1/2$，估计在补集至少有 $(1-\beta)m$ 项的行数即可。

现在用 [373 定理 1](373_multiple_matchings_at_separated_scales_of_affine_error.md#main)。后半行高度至少 $\tau$，总匹配至少 $\Omega(ND/(TL^7))$，故充分大时有 (2)。$\square$

<a id="short"></a>

## 4　何处才需要短表示

最后才假设横坐标有短表示。正仿射变换至多添加两个实参数。由 [301 第 2 节](301_planar_weak_nets_without_horizontal_spread.md#entropy)，估计高度的非零三点误差至多占 $sR^{o(1)}$ 个二进档。确实，清分母后分子是种子高度乘有界次参数单项式的整系数组合，分母不含种子。系数位数和单项式数都是 $R^{o(1)}$。对于 $b$ 个固定数的整系数组合，系数绝对值至多 $A$，取有值档号较多的一种奇偶性，每档取一个正绝对值。这些值的子集和互异。若共取 $l$ 个，则 $2^l\le(2lA+1)^b$。分别用于分子和分母再取商即得。

不同误差区间中的值必在不同档，与 (2) 矛盾。任意小的 $\eta$ 给出平面等权结论。有限支撑权重用总变差小于 $1/(2R)$ 的有理近似，复制标号，以 $2R$ 作网。高维用 [302 第 3 节](302_weak_nets_over_finitely_many_real_parameters.md#transfer)，截面至多增加固定次数的四则运算，沿自由坐标作分离副本的递归只在根代入平面估计，乘上 $O_d(R^{d-2}\log(2R))$。这就证明定理 1。$\square$

<a id="english"></a>

## English proof

### 1. Statement

Put $R=1/\varepsilon\to\infty$. Call a list of numbers short if they are rational functions of the same $R^{o(1)}$ arbitrary real parameters, with integer numerators and denominators of bounded degree, $R^{o(1)}$ bits per coefficient and all evaluated denominators nonzero.

**Theorem 1.** For a finitely supported probability measure in the plane, suppose the first coordinate in some affine coordinate system is short. The second coordinate is unrestricted. There is a weak net of size
$$
                           R^{24/19+o(1)}                            \tag{1}
$$
for all convex sets of mass at least $1/R$. In fixed dimension $d\ge2$, if $d-1$ coordinates are jointly short and the last coordinate is unrestricted, the bound is $R^{d-1+5/19+o(1)}$.

The planar exponent is about $1.26316$, compared with about $1.35321$ in Note 357 and about $1.28078$ in Note 287 for special cases including short rational first coordinates. Horizontal spread is unrestricted. For general inputs the argument gives a necessary condition. The general tight order in Handbook Problem 2 remains open.

### 2. A consequence for arbitrary planar inputs

Set $a=5/19$, $p=1+a$. Fix a sufficiently small $\eta>0$ and suppose that along a sequence $R\to\infty$ planar tables with equal weights require more than $R^{p+3\eta}$ piercing points. No arithmetic hypothesis is used yet.

**Proposition 2.** There is a sample of $N=rm$ labels from the input, allowing repetitions, a common positive affine change of the horizontal variable and a common vertical reflection. Here $R^{c_\eta}\le r\le R^{1+o(1)}$, $m\ge r^a$. On a label subset $U$ there are estimates $\widehat Y$ obtained by bounded-depth affine interpolation or extrapolation from pairs using the true abscissae and only
$$
                              s\le r^{a-\nu}
$$
true ordinates, for a fixed $\nu>0$. In the terminology of Note 373, the true and estimated ordinates admit the same triples in the same positive error intervals, successive intervals separated by at least a factor two. The triples are label-disjoint within each interval. Their total matching size is at least
$$
                              N r^a R^{\eta/4}.                     \tag{2}
$$
In particular at least $r^a R^{\eta/4}$ intervals are nonempty. The depth may depend on $\eta$.

**Initial selection.** Apply Note 378, Theorem 1, with parameters $a+\eta,\eta$, all rows and entries marked, and $A=1$. Write the output as $n_0=r_0K$ labels and $M$ rows of length $K$. With $L=\log(2R)$, (1) and (2) there give
$$
 R^{\eta/8}\le r_0\le R^{1+o(1)},\qquad
 K\ge L^{20}r_0^a,\qquad M\ge R^{\eta/3}r_0^p .
$$
Indeed $K\ge r_0^{a+\eta} L^{-O(1)}$ and a fixed power of $r_0$ absorbs the logarithms. All sizes are polynomial in $R$. The entries have $0\le x\le1$. With $H_i>0$ nondecreasing, each row belongs to an affine strip of vertical half-width $H_i/100$ and its secant slopes lie in $[s_i-10H_i,s_i+10H_i]$. The intervals are disjoint for rows sharing a label, hence two rows share at most one label. The strip count (1) of Note 373 holds with length $K$ and $T_0=L^{O(1)}$.

**Select again by density.** Use Note 354, Lemma 1, with $a,p$. The resulting $N=rm$ labels support $J$ rows of length $m\ge L^{20}r^a$. Set $D=J/r$ and $T=T_0K/m$. Then
$$
                       D/T\ge r^a R^{\eta/3}/T_0 .
$$
Since $Tm=T_0K$, the strip count persists. By $J\binom m2\le\binom N2$ we have $D\le2r$, giving $r\ge R^{c_\eta}$. Density maximality also gives $r\le r_0$ since neither the row count nor the length increased. Note 354 gives the first hypothesis of Note 423, and Note 397, Theorem 1, gives the second. This second selection ensures that both estimates concern the actual number of rows after direction separation.

### 3. Recover from the first half and match in the second half

Let $\tau=H_{\lfloor J/2\rfloor}$. Apply Note 371, Lemma 1, to get a common list of $R^{o(1)}$ dyadic horizontal distance bins. Its density hypothesis follows from Note 354 with $G=p^2/a$. The per-center property follows from Note 370, Proposition 1, since we only deleted rows and entries and the common horizontal change sends one bin into at most two bins. For $E=\exp(\sqrt{\log(2R)})$, all but $o(J)$ rows have at most $m^2/E$ uncovered pairs each.

On each remaining first-half row choose the three positions of Note 300, Section 2. Take one entry from each end segment of length $\lfloor m/\log(2r)\rfloor$ in horizontal order, and one entry from the middle. Retain only triples with all distances covered. At most $3m^3/E$ choices are lost, leaving $m^3r^{-o(1)}$. The box selection of Note 300 needs only this count and the common bins. Group by the short and long scales $d_0,W_0$. There are $r^{o(1)}$ groups and each position has $m r^{-o(1)}$ entries.

By Note 426 take $s\le r^{a-\nu}$ seed ordinates, allowing two per seed row by decreasing $\nu$. Within each group use the precision propagation of Note 300, Section 3, with tolerance parameter $10\tau$ since every row has span at most one. Positions one and two carry the extra factor $d_0/W_0$ in the tolerance and position three uses ordinary precision. The whole middle of each activated row has estimates of error at most $C_*\tau$ for a fixed $C_*$. Where there is a choice, retain one ordinary estimate per label. Let $U$ be the union of these middles. The depth is bounded by Note 426.

Since $(1/2-o(1))J$ rows have $(1-o(1))m$ entries in $U$, the density inequality of Note 354 gives
$$
                         |U|/N\ge 2^{-1/p}-o(1).
$$
If the near-one fraction $\lambda$ is below $w^{a/p}$, then $w=1-o(1)$ already. Since $2\cdot2^{-1/p}>1$, a positive fraction of second-half rows have a fixed positive fraction of entries in $U$. Indeed take $\beta>0$ small enough that $(1-2^{-1/p})^p(1-\beta)^{-p-1}<1/2$ and apply the same inequality to the rows with at least $(1-\beta)m$ entries in the complement.

The second-half rows have heights at least $\tau$. Note 373, Theorem 1, gives total matching size $\Omega(ND/(TL^7))$, which implies (2) for sufficiently large $R$. $\square$

### 4. Where short descriptions enter

Now suppose the abscissae are short. The common affine change needs at most two extra parameters. By Note 301, Section 2, the nonzero three-point errors of the estimates occupy at most $sR^{o(1)}$ dyadic bins. Indeed after clearing denominators each numerator is an integer combination of seed ordinates times bounded-degree parameter monomials. Denominators do not involve seeds. Both the bit lengths of coefficients and the number of monomials are $R^{o(1)}$. For integer combinations of $b$ fixed numbers with coefficients of magnitude at most $A$, take the more numerous parity of occupied bins and one positive absolute value per such bin. Their subset sums are distinct. For $l$ representatives this gives $2^l\le(2lA+1)^b$. Apply this to numerators and denominators separately and take ratios.

Values in different error intervals occupy different bins, contradicting (2). Taking arbitrarily small $\eta$ gives the unweighted planar conclusion. For finite support approximate the weights rationally within total variation $1/(2R)$, replicate labels and use $2R$. For higher dimensions apply Note 302, Section 3. Sections add a bounded number of arithmetic operations and the recursion on separated copies along the free coordinate uses the planar estimate only at the root, with a factor $O_d(R^{d-2}\log(2R))$. This proves Theorem 1. $\square$
