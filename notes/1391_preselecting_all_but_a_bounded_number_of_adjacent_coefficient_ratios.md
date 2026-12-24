# 1391　多投影同时抽取，五维只剩一个相邻系数比

2026-12-24 UTC · 手册第 2 问 · [第一份证明 I](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) · [双内缺口 II](1386_weak_nets_from_dimension_six_on_via_two_internal_gaps_and_complex_projections.md#english) · [相邻块](1387_adjacent_blocks_need_only_ratios_between_two_visible_row_growth_rates.md#main) · [English proof](#english)

<a id="main"></a>

## 1　未读出的行按切口计数

取整数 $3\le t\le d-2$，令 $q=t+2,\ D_0=d+1$。要处理的是原始列 $v=(1,x)$ 上一个秩为 $D\le D_0$ 的子表。原列有正的有序坐标 $F_0,\ldots,F_{D-1}$。组间分离可要求超过任意固定常数，每组大小至少为重子表的固定正比例。下文的读数指在保留标号上与某行只差一份未知正单位和固定倍数误差的预选函数，如 I 式 (15)。

把 $D$ 行按 1387 分成相邻两行块，奇数时在一端留单项。一个切口的右行编号为 $j$，牵涉行 $j-1,j$。**不同切口涉及的行互不相交**，因为唯一可能的单项在外端。称至少一行没有读数的切口为未定切口。

**结论。** 在下述递归中的四类子表均不达到各自门槛时，可以做到：

* 若 $D\le t+1$，无未定切口。
* 若 $D=t+2$，至多一个未定切口。
* 若 $D\ge q+1$，至多 $D-q$ 个未定切口。

因此总可将未定切口数限制在 $d-t-1$ 以内。特别地，$d=5,\ t=3$ 时，六行配成三块，两个系数比至多有一个未定。已定切口均只用预选标量，不另用标号。此结论对任意点表成立，不需要体积比条件。

<a id="sim"></a>

## 2　抽取时保留原表的秩

仍以 $k=\lceil n/R\rceil$ 为门槛。对一个 $k$ 项子表，先反复限制到有至少 $\alpha$ 比例的齐次真超平面，直至不存在或秩为一。$\alpha>0$ 只依赖固定数据，至多损失因子 $\alpha^d$。秩一时同一点至少出现 $\alpha^dk$ 次，直接取全表中所有达到这一重数的点，费用 $O_d(R)$。以下原秩均指限制后秩 $D\ge2$。设需要跟踪一份额外的线性映射，其像秩亏至多一，可在限制之前就固定。它可以依赖重子表，限制后秩亏仍至多一。

在全表上固定一个到 $q$ 维的仿射投影及各级前缀投影。要求每份原来仿射独立的标号，只要个数不超过投影维数加一，就在相应投影下仍仿射独立。有限多个非平凡代数条件可同时避开。按 $D$ 选取以下系统：

1. $D\ge q+1$ 时，取上述 $q$ 维投影及其 $t$ 维前缀。
2. $D\le q$ 时，取维数 $p=\min(D-1,t)$ 的前缀。

在限制后的重子表上，对这些系统、原空间和可选的额外映射同时作 I 引理 4 的抽取。具体做法与 [1388 第 2 节](1388_one_free_coordinate_and_a_local_volume_ratio_give_half_the_homogeneous_dimension.md#groups) 相同。各次都只取子序列。像中的真超平面在原张成空间中的逆像仍是真超平面。先固定所有分离倍率、预留的组数与样本长度，再令 $\alpha$ 足够小，故独立性及区域放大都有保证。若额外映射有非零体积比界，可同时保留其坐标区间。任取一份这样的映射即可，不要求预选。所有组的大小下界写成 $c k$，已包含秩下降的损失。

**扰动的范围。** 只扰动上面固定的全表 $q$ 维投影及其前缀，作为工作数据。原点与最终组合完全不动。每个 $k$ 项子表只固定一套成功抽取，必要时连同额外映射。可先要求各工作坐标在未扰动表上按 $4H$ 分离。符合要求的投影工作表可任意小地扰动到 I 第 4、5 节所需的一般位置。有限多个已选坐标在其有限多个组上的正值仍可各自改变不足千分之一。因此在工作表上仍有 $H$ 分离和原来的组大小。对 $q$ 维或单独的 $p$ 维系统，在**未扰动**时用 I 式 (8) 将其对准原表的 $F$ 行，保留足够长的一段。扰动仅再改变固定比较因子。下文预选重置的是 $t$ 维或 $p$ 维图表，绝不假定任意重置的图表在两个数据表上接近。

<a id="pre"></a>

## 3　预选只在工作表进行

对第一种情形，按 I 第 5 节在 $q$ 维工作表做全维分割，在 $t$ 维前缀做投影分割。这里
$$
                          t/q<1-1/t
$$
严格成立。先在工作表上把重置的 $t$ 维图表对准 $q$ 维工作行。由上节，那些工作行又分别对准原表的不同行。两份比较相乘仍是一份读数。现在在 $q+1$ 个工作行中有两个缺口：

* 连续时由 I 第 6–9 节读出其中一个。
* 分开且均内部时由 II 第 2–7 节读出其中一个。
* 分开且至少一个在外端时，不需要进一步读数。

前两种情形，工作行共读出 $q$ 行，至多缺 $D-q$ 个原行。第三种情形共读出 $q-1$ 行，但至少有一个原表端行没有读出。事实上，若首个工作行未读，则原第零行要么对应它，要么被投影略去，末行同理。在有未读端行时安排一个这样的端行与相邻行配对，这个端行便不触及任何切口。故未定切口仍至多 $D-q$ 个。

对第二种情形，不需任何全维分割、曲线或参数锥。只做 I 第 5 节的投影分割，维数 $p\le t$。预选图表有 $p+1$ 个读数。为避免图表重置与原表降秩冲突，先在工作表中把重置图表对准**未重置的同维工作行**。两套系统均有 $p+1$ 行，故次序对应必为恒等。再转到原表已有的对准关系，所得 $p+1$ 个读数留下至多一行。每个维数只需一批预选。工作表上的全部图表与测试只用于给原标号计算数值和递归子表。

每种可能的读数对都按 I 第 11 节排序、分块、记录端值。若各个小块不含达到门槛的重子表标号，则对每个已定切口，在块间预留一整组及两侧空组。某个记录值落在该组读数比的最小值与最大值之间。未知单位消去后，门槛与两侧块的真实行比均有足够的分离余量。用 1387 式 (1) 即可选系数比。无需知道这个记录值对应的原标号是否在重子表中。

<a id="cost"></a>

## 4　递归规模

固定全维分割基数 $b_*$、常数深度 $J$、$t/q<\beta<1-1/t$ 和 I 第 12 节的门槛比例。设投影分割参数 $r$，锥参数 $s$，排序分块数 $v_0=\lceil(rs)^{B_0}\rceil$。以 $C,A$ 分别吸收固定常数和固定次幂。下表列出子表数、子表大小除以应达到的标号数的上界。未够门槛的子表可跳过。
$$
\begin{array}{c|c|c}
 &\text{子表数}&\text{比值}\\ \hline
 \text{全维叶}&(C_q b_*^q)^J&2R/b_*^{qJ(1-\beta)}\\
 \text{前缀连通室}&C r^p &C R/r\quad(1\le p\le t)\\
 \text{单个锥的异常表}&C r^A s^t\log^A(2s)& C R/s\\
 \text{标量小块}&C(rs)^A v_0&C R/v_0
\end{array}                                                         \tag{1}
$$
取 $n$ 至少为 $b_*^{qJ},r^t,v_0$，$k$ 足够大。前缀维数 $p$ 的门槛为 $\lambda k/r^{p-1}$。其余门槛同 I 第 12 节，均用原始 $k$。全维叶路径数界 (7) 的目标比例应小于 $c/10$，在选定 $c$ 后增大 $J$。其余丢弃的比例也依次相对 $c$ 与剩余保证选小。用额外映射及固定次抽取改变 $c$ 但不改变分割多项式次数。每份锥异常表单独计数。全部局部公式数在未定系数比尚未选择前为 $(rs)^{O_d(1)}$。这些操作在全表上预选，计算公式时只需原标号及其工作表数据。$\square$

这里的结论是一个归约。剩下的切口若没有办法设定，仍不能把 $R^t$ 当作已证上界。

<a id="english"></a>

## English proof

Fix $3\le t\le d-2$ and put $q=t+2$. We use I (1379) and II (1386). Subject to the four recursive tests in (1), a heavy list has ordered groups in its original span of rank $D$ after restriction, and preselected readings for all but at most $d-t-1$ cuts in the pairing of 1387. A cut uses two rows and is determined if both have readings. The two-row sets of distinct cuts are disjoint, since any singleton is at an end.

Repeatedly restrict to a fraction $\alpha$ on a proper homogeneous hyperplane until impossible. Rank one is handled by all points occurring at least $\alpha^dk$ times. Fix an affine projection to dimension $q$ with all prefixes preserving every independent tuple up to their respective ranks, possible by finitely many generic conditions. For $D\ge q+1$ use the projections to dimensions $q,t$. For smaller $D$ use only the prefix of dimension $p=\min(D-1,t)$. Perform simultaneous ordered extraction in these systems and the original span. One extra linear map of rank loss at most one, chosen on the heavy list before restriction, is allowed. As in 1388, impose any bounds on its sample coordinate intervals during enlargement. The concentration cutoff $\alpha$ is chosen after the sample sizes. Each final group has size at least $ck$.

Fix one successful extraction for each heavy list under consideration. Perturb only the projected working table into the required general positions. Starting with separation $4H$, keep every positive value in the finitely many fixed working groups and coordinates within relative error one thousandth. Separation $H$ persists. Before perturbation align the $q$-dimensional system, or the sole $p$-dimensional system, with distinct original rows using I, (8). The fixed working readings after perturbation still satisfy the resulting comparisons. We never transfer an arbitrarily replaced chart across a perturbation.

For $D\ge q+1$ apply I, Section 5, on the working table, with full dimension $q$ and projection dimension $t$. Align the replaced chart with the $q+1$ working rows. For two consecutive gaps I, Sections 6–9, read one more row. For two separate internal gaps II gives the same result. Thus at most $D-q$ original rows are unread. If the gaps are separate and at least one is exterior, retain the $q-1$ readings without recovery. At least one exterior original row is then unread, since the first or last working row is skipped. Pair that original endpoint with its neighbor to save one cut. There are again at most $D-q$ undetermined cuts. For $D\le q$ use only the projected partition in dimension $p$. Align the replaced chart with the fixed working chart in the same dimension. The increasing correspondence of $p+1$ rows with $p+1$ rows is the identity. Thus the readings transfer to the aligned original rows and miss at most one, none for $D\le t+1$.

On every pair of readings use the sorted lists of I, Section 11. An extreme value of some part lies between the extreme reading ratios of an entire reserved group, whenever no part reaches threshold. This gives a cut threshold with large margins to both neighboring blocks and the units cancel as in 1387. The recursive counts and ratios are (1) by I, Section 12, adding the prefix partitions at thresholds $\lambda k/r^{p-1}$. The full tree is permitted because $t/q<1-1/t$. Choose its depth only after the final group fraction is fixed. All formulas before specifying the remaining cuts number $(rs)^{O_d(1)}$. Their output combinations are always made on the original labels. $\square$
