# 1817　抽行和抽标号时同时保留全平面深度与平移计数

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [深度装填](1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#main) · [候选行](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#geometry) · [严格凹性](421_strictly_concave_rows_and_rank_separated_chords.md#main) · [幂次判据](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) · [核验](../experiments/handbook_20261223/depth_packing_and_ordered_sampling.py) · [English proof](#english)

<a id="main"></a>

## 1　抽样前的条件

固定 $A\ge2$。写 $L=\log(2R)$，设 $R\le M\le R^{O(1)}$，$1\le K\le R^{O(1)}$，$W=64M$。原表 $P$ 有 $n$ 个标号，每个候选行 $T_i$ 含 $t$ 项，$n/t\le R^{O(1)}$。假设已有 [1816 式 (5)](1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#main) 的三组权界，且对每行至多作一次纵向反射后：

* 该行位于半宽 $H_i/100$ 的仿射带中，$H_i>0$。每个 $p\in T_i$ 向下长 $4H_i$ 的竖段在 $Q_i$ 中。指定位置是向下移 $H_i$ 的点，还原到原坐标再用权界。
* 取 $n_0=\lceil4nKL^2/t\rceil$。独立有放回从 $P$ 均匀抽取 $n_0$ 个位置，按抽样位置编号，允许同一原标号的多份副本。

**引理。** 可从同一反射方向独立有放回按权抽出 $M$ 行，按 $H_i$ 非降排列，另作上述独立标号抽样。每行取样本中属于它的全部位置得到 $S_i$。以下同时成立的概率趋于一，$C$ 可依赖固定参数和多项式次数。
$$
 \begin{aligned}
 &2KL^2\le|S_i|\le6KL^2,\qquad
       \max_u\#\{i:u\in S_i\}\le C(M/R+L),\\
 &\boxed{\ \sup_{z\in\mathbb R^2}\sum_{i=1}^M d_{S_i}(z)
                        \le C(KL^3+(M/R+L)L).\ }                   \tag{1}
 \end{aligned}
$$
对任意行、仿射函数 $g$、$v\ge0$ 和正整数 $b$，还有
$$
 \#\{u\in S_i: |y_u-g(x_u)|\le v,\quad
       \#\{j<i:u\in S_j,\ H_j\ge16v\}\ge b\}
                      \le C(KL^2/b+L).                              \tag{2}
$$
除行长下界外，删行与逐行删项都保留这些上界。抽出的重复行按出现次数计。

## 2　只对抽到的位置取并

取权和 $V\ge W/4$ 的一个方向，归一化为概率。行长结论先给定抽出的行再用二项尾界。给定一个样本位置，其原标号被每次行抽样选中的概率至多 $2AW/(RV)\le8A/R$。由二项尾界和 $n_0$ 项取并即得度数界，记该上界为 $D_0$。

对平面深度先指定至多四个样本位置，并给定其值，取其中一点或两条相应直线的唯一交点 $z$。对一次行抽样，$d_{T_i}(z)/t$ 在 $[0,1]$ 中，期望至多 $1/V$。由独立有界和尾界，以任意预给的多项式小失败率有
$$
                    \sum_{i=1}^M d_{T_i}(z)\le C tL.
$$
固定这些行，每行选一个达到最小值的闭半平面 $B_i\ni z$。令 $a_p$ 记原标号 $p$ 在 $T_i\cap B_i$ 中出现的总次数。则 $\sum_p a_p\le CtL$。其余样本位置的 $\min(a_p,D_0)$ 相互独立，总期望至多 $C n_0tL/n=O(KL^3)$，每项至多 $D_0$。故除多项式小概率外，总和至多 $C(KL^3+D_0L)$，加回已指定位置只增 $4D_0$。对 $O(n_0^4)$ 份指定取并即可。这里**先截断，不对度数事件条件化**。在度数界同时成立时每个样本位置的截断都无效。用 $B_i$ 估计样本深度，再用 1816 的极点论证即得 (1)。

## 3　历史次数用分数权筛选

对正权候选行 $i$ 和原标号 $p$ 记
$$
       h_{ip}(v)=\sum_{j:p\in T_j,\ 16v\le H_j\le H_i}\lambda_j ,
$$
只计已选反射方向，含相等高度。对任意 $c>0$，
$$
   \#\{p\in T_i: |y_p-g(x_p)|\le v,\ h_{ip}(v)\ge c\}\le2t/c.       \tag{3}
$$
若有贡献，$16v\le H_i$。在被计标号的两端横坐标之间，$g(x)-2H_i\le y\le g(x)-2v$ 的四边形在 $Q_i$ 中，因为两端均落在长 $4H_i$ 的竖段上。所计平移全部落入其中。用 1816 的第三组权界即得 (3)，同横坐标或 $v=0$ 亦然。

先对标号抽样的一个位置及行抽样的一次结果条件化，得到 $p,i$。满足 $h_{ip}(v)<b$ 的所有筛选 $\{j:p\in T_j,\ 16v\le H_j\le H_i\}$ 互相嵌套，若非空族则有最大者。其余 $M-1$ 次行抽样进入最大者的次数期望至多 $Mb/V\le b/16$。故 $b\ge C L$ 时，除概率 $\exp(-\Omega(b))$ 外，不会有这样一个筛选提供 $b$ 次先前使用。对位置、抽行次数和 $b\le M$ 取并。在所得事件上，(2) 所计的位置必满足 $h_{ip}(v)\ge b$。

另给定全部所抽行，仍按原独立抽样验证 (3) 的样本版本。固定行 $i$ 和 $b$，给 $p$ 附上一个数，等于 $H_j\le H_i$ 的合格高度按从大到小累积至权 $b$ 时的高度，不足则为 $-1$。于是 $h_{ip}(v)\ge b$ 等价于该数至少 $16v$。与带相交是三维三个半空间的交。给定行内抽中 $s$ 次，行内为独立均匀样本。按 [353 第 3 节](353_counting_all_earlier_translations_in_planar_weak_nets.md#sample) 的双样本论证，由 (3) 同时对所有 $g,v$ 有 $O(s/b+L)$ 的样本上界，常数可使失败率小于任意预给负幂。对 $M$ 行和 $b\le M$ 取并，$b<C L$ 时直接用行长。两次高概率事件取交得到 (2)。$\square$

若用 [370 第 2 节](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#geometry) 的候选行，其他只关于标号样本的结论可先给定抽出的行，照原证明取交。[421](421_strictly_concave_rows_and_rank_separated_chords.md#main) 的上链选择只删项，故可同时取严格凹的 $K$ 元行。证明中没有用原表总大小或候选行总数的多项式上界。

---

<a id="english"></a>

# Carrying depth through ordered row sampling

Let $A\ge2$ be fixed, $L=\log(2R)$, $R\le M\le R^{O(1)}$, $1\le K\le R^{O(1)}$, and $W=64M$. Suppose the three weight bounds of [1816, Theorem 2](1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#english) hold for rows of length $t$ on $n$ labels, with $n/t\le R^{O(1)}$. After a choice of vertical reflection for each row, it lies in a graph strip of vertical half-width $H_i/100$, $H_i>0$, and the vertical segments of length $4H_i$ below its entries lie in $Q_i$. Use the downward translates by $H_i$ as marks, returned to original coordinates when applying the bounds.

**Lemma.** Choose one reflection class of total weight $V\ge W/4$. Draw $M$ independent rows from it proportionally to weight and order by nondecreasing height. Independently draw $n_0=\lceil4nKL^2/t\rceil$ independent uniform labels with replacement, using positions as identities. Let $S_i$ contain all positions belonging to sampled row $i$. With probability tending to one,
$$
 2KL^2\le |S_i|\le6KL^2,\qquad
 \max_u\#\{i:u\in S_i\}\le C(M/R+L),\qquad
 \sup_z\sum_i d_{S_i}(z)\le C(KL^3+(M/R+L)L).
$$
For each affine $g$, width $v\ge0$, positive integer $b$ and row $i$, at most $C(KL^2/b+L)$ entries of that row lie in $|y-g(x)|\le v$ and have at least $b$ earlier occurrences of height at least $16v$. All upper bounds survive arbitrary deletions.

*Proof.* The length bound follows by conditioning on the rows. Given one sampled label, its chance of inclusion per row is at most $2AW/(RV)\le8A/R$. Binomial tails and a union bound give the stated degree bound $D_0$.

Fix up to four sample positions and condition on their values to specify a site or an intersection of two nonparallel lines $z$. Before sampling labels elsewhere, the independent row depths at $z$, divided by $t$, lie in $[0,1]$ with means at most $1/V$. With arbitrarily small polynomial failure probability their unnormalized sum is at most $CtL$. Fix the rows and minimizing halfplanes through or containing $z$. For each original label $p$ let $a_p$ count memberships in rows inside the respective halfplanes. Then $\sum a_p\le CtL$. On the remaining independent sample positions, the truncated counts $\min(a_p,D_0)$ sum to $O(KL^3+D_0L)$ except with arbitrarily small polynomial probability, by their expectation bound $O(n_0tL/n)$ and the bounded summand inequality. Restore at most $4D_0$ from the pinned positions and take a union bound over $O(n_0^4)$ specifications. On the simultaneous degree event the truncations are inactive. This avoids conditioning the label draws on a degree bound. The chosen halfplanes bound the sample depths from above, and the extreme point argument of 1816 handles all other points.

For the history estimate write $h_{ip}(v)$ for the weight of candidate rows in this reflection class containing $p$ with $16v\le H_j\le H_i$. For every positive-weight $i$,
$$
   |\{p\in T_i: |y_p-g(x_p)|\le v,\ h_{ip}(v)\ge c\}|\le 2t/c
                                                                  \quad(c>0).
$$
Indeed, over the horizontal span of the entries counted, the quadrilateral from $g-2H_i$ to $g-2v$ lies in $Q_i$ by the vertical segments at its endpoints. It contains all the marks counted with their weights, including in degenerate cases.

Condition on one label draw and one row draw before sorting, giving $p,i$. The filters defining $h_{ip}(v)<b$ form a nested family of row sets. Its largest member, when present, receives at most $Mb/V\le b/16$ other draws in expectation. Having at least $b$ such draws has probability $\exp(-\Omega(b))$ at most. Take a union bound over the two positions and $CL\le b\le M$. Thus these many prior occurrences require $h_{ip}(v)\ge b$.

Separately condition on all rows drawn, leaving the labels independent. For each $i,b$ attach to each $p$ the height at which the corresponding cumulative weight, in decreasing order below or at $H_i$, reaches $b$, using $-1$ if it never does. The filter is the intersection of three halfspaces in three dimensions. Conditional on $s$ hits in the row these are independent uniform draws from that row. The [double sample estimate in 353](353_counting_all_earlier_translations_in_planar_weak_nets.md#sample) applied to the proportion bound $2/b$ gives $O(s/b+L)$ simultaneously for every strip with arbitrarily small polynomial failure probability. Take a union bound over rows and $b$ and intersect the high probability events. Smaller $b$ use the length bound. $\square$

For the [candidates of 370](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#geometry), the other label sample events apply conditional on the sampled rows. The [upper chain selection of 421](421_strictly_concave_rows_and_rank_separated_chords.md#main) only deletes entries and therefore gives strictly concave rows of length $K$ with all upper bounds intact.
