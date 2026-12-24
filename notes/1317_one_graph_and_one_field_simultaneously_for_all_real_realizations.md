# 1317　所有实实现同时适用的子图及按密度选择的数域

2026-12-24 UTC · 手册第 2 问 · [两次合并](1316_a_common_number_field_for_extremal_real_point_line_configurations.md#main) · [交比相容](1315_global_projective_agreement_from_the_cross_ratios_of_individual_rows.md#propagate) · [压缩后的正则根](1308_subpower_logarithmic_counts_of_real_projective_realizations_and_approximate_models.md#count) · [English proof](#english)

<a id="main"></a>

## 1　先定数域，再定图，再选实现

沿用 1316 的 $I,d$。母图具有至少一份两侧单射的实射影实现，允许指定关联之外有额外关联。

**定理。** 给定 $\eta>0$，存在 $c>0,T_0$，并有一列只依赖 $\eta,T$ 的实数域 $K_T$，满足
$$
                       [K_T:\mathbb Q]\le \exp(\exp(T^\eta)).
$$
若 $T_0\le T\le d$ 为整数且母图有至少 $T^{-c}I$ 条关联，则可只按关联关系选一张子图 $G$，其点数、线数、边数分别至少为 $T^{-1/10}$ 乘 $N,J,I$。在 $G$ 的**任何**两侧单射实射影实现中，都能选一个共同标架使全部坐标在 $K_T$ 内。未要求该实现能延拓到母图。可以恢复所选顶点间所有原指定关联。

固定密度 $\Delta>0$ 时可固定 $T$。令其为至少 $T_0$ 和 $\Delta^{-1/c}$ 的最小整数即可，无需随总规模增长。数域次数估计允许很大的常数，未给出统一的坐标高度界。

<a id="library"></a>

## 2　定义数域的有限清单

取 $\rho=\min(\eta/10,1/10)$ 和 $b=\lfloor T^\rho\rfloor$。列出至多 $b$ 个变量的全部整系数正方系统，每式的次数及系数绝对值之和分别不超过 $b$。令 $K_T$ 为所有正则实根分量在有理数上生成的域。每个多项式可写成至多 $b$ 个有符号单项式，每项最多 $b$ 个带编号因子。因此系统数至多 $\exp(O(b^3\log(2b)))$。每系统正则根数及任一根生成的数域次数由 1306 都不超过 $(b+1)^b$。复合域次数至多是各次扩张次数的乘积，故有定理的界，充分大即可。

<a id="array"></a>

## 3　比固定比例小，但不损失固定幂

若不存在所需常数，取 $c=1/j,\ T\ge j$ 的失败列。原密度至少 $T^{-o(1)}$，以下为整列的渐近估计，允许 $d$ 远大于 $T$。用 1315 第 2 节的最大化选择 $G$，把 $p$ **固定**为 $3/5$。在 $xy\ge d^{-1/8}$ 上，线性项被吸收，$e/(xy)^p\le C'(xy)^{1/15}$。于是最优处 $x,y,e\ge T^{-o(1)}$。两侧最小度至少为各自平均度的 $3/5$。记相对 $G$ 的矩形占比为 $u,v,f$。除上述截断以下仍有 (2) 的 $o(u+v)$ 界外，在截断以上恒有 $f\le(uv)^{3/5}$。

取 $G$ 的任意一份实实现。其自身的最小度标度 $d_G\ge d T^{-o(1)}$，关联数除以自身尺度 $I_G$ 至少为 $T^{-o(1)}$。为避免 $T$ 接近 $d$ 时局部标度反超，令 $S=\lfloor T^{1/2}\rfloor$。先在这个实现中找到一份两侧及边比例皆至少 $T^{-o(1)}$、共同换图后在 $K_T$ 中的子表。下面核对 1316 的每项预算。

以较大侧为点，写两侧为 $M^2a,Ma^2$，$M\ge a=d_G\ge S$。用 1305 取两种局部度 $S$，冲突参数 $10\log(2T)$，损失 $O(I_G\log(2T)/S)+O(T^{-4}|G|)$，其中 $|G|$ 表边数。所得原块至多 $O((M/S)^2)$ 个，每块至多 $T^{o(1)}S^2a$ 点、$T^{o(1)}Sa^2$ 行。小表总数至多 $O(I_G/S^4)$，各自两侧至多 $S^{3+o(1)}$。

去掉关联数低于剩余总量除以小表数两倍的表，余下每表至少有 $S^{4-o(1)}$ 条关联。用 1307 和 1308，各留一份两侧规模 $S^{3+o(1)}$、边数 $S^{4+o(1)}$ 的子表。在自己标架中，该子表只需 $O(S^\rho)$ 个种子变量及固定复杂度方程，因 $O(S^\rho)< b$，所用真实坐标全在 $K_T$。这里取精确实现，误差为零。各估计对同时选取的全部表一致成立，否则挑出失败的一列小表即可。总关联数仍为 $I_G T^{-o(1)}$ 以上，因为每表最多有 $S^{4+o(1)}$ 条关联。

再把剩余总量除以原块数两倍作门槛，保留的原块各有至少 $T^{-o(1)} S^2a^2$ 条关联。取整数上界作填充，可用两侧大小分别为 $\lceil B S^2a\rceil,\lceil B Sa^2\rceil$ 的表，其中 $1\le B=T^{o(1)}$。故最小度标度为 $S^{1+o(1)}$，相对密度为 $S^{-o(1)}$。用 1315 的变密度形式，按整行归属传递 $K_T$ 坐标。每块仍有 $T^{-o(1)}S^2a^2$ 条关联，合计至少 $T^{-o(1)}I_G$。再按整点归属转置并用 1315。由于 $a\ge T^{1-o(1)}$，$T^{-o(1)}$ 的密度下界满足 $a^{-o(1)}$ 门槛。为保证返回的是 $T^{-o(1)}$ 的比例，最后一次在 1315 第 2 节固定 $p=3/5$，和本节开头相同，故三个比例确实都至少为 $T^{-o(1)}$。

<a id="whole"></a>

## 4　沿给定图扩到所有顶点

在得到的标架中，把所有能用 $K_T$ 坐标表示的点、线标为蓝色。非蓝点至多接一条蓝线，非蓝线至多接一个蓝点，因为两次不同关联的叉积在同一域内。故跨色边数占比至多
$$
                  (N_G+J_G)/|G|\le d^{-1}T^{o(1)}.
$$
设蓝色两侧占比为 $u,v$。由最小度和 $u,v\ge T^{-o(1)}$，蓝色矩形内的边占比至少为 $c_0(u+v)$，$c_0>0$ 固定。按 1315 第 2 节，两侧占比都有固定正下界。由该篇第 3 节的两块不等式，蓝色两侧占比均趋一。若还有非蓝顶点，其内部边占比由最小度及每顶点至多一条跨色边得到同一类型的线性下界，必须占固定正比例，矛盾。

因此整张 $G$ 都可用 $K_T$ 坐标表示。若有任意未通过的实实现，逐项选择它们重做第 3–4 节即可导致相同矛盾。子图选择在这一步以前已经完成。$\square$

<a id="english"></a>

## English proof

For every $\eta>0$ there are $c>0,T_0$ and fields $K_T\subset\mathbb R$ of degree at most $\exp(\exp(T^\eta))$ depending only on $\eta,T$. For integers $T_0\le T\le d$, a realizable table with at least $T^{-c}I$ prescribed incidences has one graph-selected subtable retaining at least $T^{-1/10}$ of both side sizes and of the incidence scale. In every sidewise injective real realization of the subtable, all its coordinates can be put in $K_T$ by a single projective transformation, without requiring extension to the original table.

Let $\rho=\min(\eta/10,1/10)$ and $b=\lfloor T^\rho\rfloor$. Take all integer square systems with at most $b$ variables and each degree and coefficient one-norm at most $b$. Generate $K_T$ by the components of their regular real roots. Each polynomial can be written as at most $b$ signed monomials with at most $b$ factors each. There are at most $\exp(O(b^3\log(2b)))$ systems. By 1306 each has at most $(b+1)^b$ regular roots and the same bound on each root field degree. Multiplying these bounds on degrees over the list gives the claimed estimate.

Suppose there are failures for $c=1/j$ and $T\ge j\to\infty$. Select $G$ as in Section 2 of 1315, keeping $p=3/5$ fixed. Above the cutoff $xy\ge d^{-1/8}$ we have $e/(xy)^p\le C'(xy)^{1/15}$. Thus $x,y,e\ge T^{-o(1)}$. Minimum degrees are at least $3/5$ of the averages. The relative rectangle bounds are those of 1315. An arbitrary real realization of $G$ has $d_G\ge d T^{-o(1)}$ and density at least $T^{-o(1)}$ at its own scale $I_G$.

Use the two cuts of 1316 at $S=\lfloor T^{1/2}\rfloor$ with conflict parameter $10\log(2T)$. With larger side $M^2a$ and smaller side $Ma^2$, $M\ge a=d_G\ge S$, the loss is $O(I_G\log(2T)/S)+O(T^{-4}|G|)$, writing $|G|$ for the number of edges. There are $O((M/S)^2)$ first blocks of side sizes at most $T^{o(1)}S^2a,T^{o(1)}Sa^2$. In all there are $O(I_G/S^4)$ small tables of side sizes at most $S^{3+o(1)}$.

Drop tables below half the average count. Each remaining table has at least $S^{4-o(1)}$ edges. By 1307 and 1308 keep one subtable with $S^{4+o(1)}$ edges, realized over $K_T$ in its own frame. The system has $O(S^\rho)<b$ variables and fixed complexity per equation, using exact realizations. Estimates are uniform over the tables by selecting a failing sequence if necessary. The total is at least $I_GT^{-o(1)}$ since every small table originally has at most $S^{4+o(1)}$ edges by 1303.

Drop first blocks below half the new average. Each remaining block has at least $T^{-o(1)} S^2a^2$ edges. Pad the sides to $\lceil BS^2a\rceil,\lceil BSa^2\rceil$ with $1\le B=T^{o(1)}$. The smaller degree scale is $S^{1+o(1)}$ and density is at least $S^{-o(1)}$. Apply 1315 using unique row assignment within the block. This retains at least $T^{-o(1)}S^2a^2$ incidences per block and at least $T^{-o(1)}I_G$ in total. Transpose using unique point assignment and apply 1315 once more. Keep $p=3/5$ fixed here to retain $T^{-o(1)}$ fractions even if $a$ is much larger than $T$. This gives a common frame with at least $T^{-o(1)}$ of both sides over $K_T$.

Color all vertices with coordinates over $K_T$ in this frame blue. Each nonblue vertex has at most one blue neighbor by the cross product rule. Crossing edges have fraction at most $(N_G+J_G)/|G|\le d^{-1}T^{o(1)}$. The minimum degrees give a linear lower bound in the blue side fractions on the internal blue edge fraction. By 1315 these fractions are bounded below by a positive constant. Its two-block argument forces them to tend to one, and any remaining nonblue block has the same linear internal lower bound, a contradiction. Thus every vertex of $G$ is over $K_T$. Choosing any exceptional realization at each index would give the same contradiction. $\square$
