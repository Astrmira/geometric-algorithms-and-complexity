# 1863　早段每一条线可以另选方向表，真实点和低次数实画法的联合占用仍有幂次下界

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [实际早段](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main) · [分离](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#main) · [精度分配](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#main) · [有限核验](../experiments/handbook_20261223/real_flag_frames_and_entropy.py) · [English proof](#english)

<a id="main"></a>

## 1　允许沿每条线任意指定一张名单

先只用 [1862](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#main) 的图、保留集、固定标架和记号。令 $D=\min(1,\sum a_j)$，$\beta>0$ 固定。以下名单可以依赖于全部数据。一个矩形是各份画法分别一个盒的直积，第 $j$ 份半径至多 $m^{-a_j+o(1)}$。

**定理 1。** 各种情形下，命中 $E_*$ 的旗数至多为 $m^{4-c}$，其中 $c>0$ 与名单的选法无关。

1. 共给至多 $m^{4D-\beta}$ 个旗标矩形。
2. 对每个行标号 $i$ **分别**给至多 $m^{D-\beta}$ 个矩形。只需列出该行上点的位置。具体地，各份在实际法向的垂直平面上读点方向，盒是射影圆上的角半径至多 $m^{-a_j+o(1)}$ 的区间。可以按行按画法另选角原点和正向，近似旗标先将点正交投影到该行。也可交换点和行，对每点的线束列名单。
3. 共给至多 $m^{2D-\beta}$ 个点位置矩形，用普通射影球即可。按旗数或以至多 $m^{3-c'}$ 个被命中的**活跃点标号**计均可，$c'>0$。行标号同理。

允许各份先作条件数 $m^{o(1)}$ 的射影变换，第 2 项还可以在每条射影圆上单独作这样的变换。这里要求的是上界中的次幂因子在全部名单中一致。命中所有旗时，若各份指数总和恰为一，则给定任一端点后，典型方向格仅剩次幂多个候选邻居。

**证明。** 若第 1 项结论不成立，沿子列在被命中的 $m^{4-o(1)}$ 面旗上均匀抽样。每个矩形只交 $m^{o(1)}$ 个原格元组，故格号熵至多 $(4D-\beta+o(1))\log m$，与 1862 矛盾。这也说明固定幂节省可以对全部名单同时取。第 2 项用给定行的条件熵。确实同一行的两个正交修正旗标的交叉项为零，它们的 $\Delta$ 距离就是两个点方向的正弦距离，按 [1861](1861_volume_and_transport_of_anisotropic_real_flag_boxes.md#main) 调换修正规则只需常数代价。给定点的论证相同。第 3 项若 $\sum a_j>1$，先按比例把指数减到总和一。再用 1862 式 (2)。把点数变为旗数用 [1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#main) 的统一度数下界。条件数的影响由 1861 的换图估计或圆上的正弦距离公式控制。

为严密说明最后的典型断言，仍可在任意 $m^{4-o(1)}$ 面旗的子集上抽样。取原分割或各行用角度等分。给定行后这两种编号能互相确定到常数个候选。设 $N$ 是抽到的行与编号对应的邻居数，均匀抽旗时条件于行与编号仍均匀。故
$$
      \mathbb E\log N=H(p\mid i,C)
                  = H(p\mid i)-H(C\mid i)=o(\log m).
$$
于是 $N\le m^{o(1)}$ 在比例 $1-o(1)$ 的旗上成立。甚至对每个固定 $\eta>0$，$N>m^\eta$ 的旗至多 $m^{4-c_\eta}$ 面。因为每行这样的格至多 $m^{1-\eta+o(1)}$ 个，可用第 2 项。$\square$

<a id="actual"></a>

## 2　把实际旗和精确旗放入同一元组

假设 $\limsup\log f_2(R)/\log R=3/2$。取 [1854 第 1 节](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main) 的早段及后段，先对早段用 [1416](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#main) 取 $G$，再按 1862 取保留旗集 $E_*$。保留规模始终为 $m^{4+o(1)}$。以早段实际割线作第零份实画法。固定 $\sigma>0$。

**定理 2。** 可以同时使用以下各份画法，任意分配非负精度指数。对它们 [1862 式 (1)、(2)](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#main) 及本篇定理 1 全部成立。

* 实际早段。
* $G$ 的任意固定多份两两不射影等价的精确单射实画法，每一份都可以在某个次数至多 $m^{1-\sigma}$ 的数域上定义。各域可以不同。

特别地，可取同一四点标架下的坐标生成域的不同实嵌入，只要该域次数满足上界。若只取精确画法，不放入实际早段，就没有次数限制。这里没有假定图一定存在任何精确画法。

**证明。** 一点须单独处理。精确画法中最小间距可能极小，不能用它的参数放大实际残差。对每份精确画法单独取充分大的 $B_j$，其残差为零。实际画法取 $B_0=m^{O(1)}$，残差 $O(\tau)$。从 [1856](1856_switching_between_real_and_complex_drawings_of_one_hidden_flag.md#main) 至 [1862](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#main) 所有单份估计均逐份使用自己的参数。普通步的信号条件只要求所选那一份达到相同的 $\delta$。对两份精确画法作比较时，可共同放大 $B$，由 [1858](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#main) 的传播和不等价得到分离。

因此只要检验任一好检查点上，实际份和精确份的平衡极限不会酉对应。反酉对应在实输入上相同。若两份的距离经酉变换趋零，取 [1858 第 3 节](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#main) 的典型子图，**只以实际份为基准**。按 [1854 证明定理 2 时的比较](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#independent)，允许对精确份施以任意射影变换。精确份的残差在每次校正后仍为零，故在保留质量 $1-o(1)$ 的标号集上两份距离的下确界至多为实际平衡残差范数乘常数。此处图尺度为 $s\ge m^\epsilon$，各典型标号质量 $s^{-3+o(1)}$。取近极小变换，逐标号损失至多 $m^{O(1)}$，撤销实际平衡仍只损失 $m^{O(1)}$。在某侧 $s^{3-o(1)}$ 个典型标号上已得到误差 $m^{O(1)}\tau$ 的对应。

现在将变换过的精确份保持在实际坐标系中，按 [1858 第 2 节](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#path) 逐步带回原图。每一步取实际表中间距大于 $1/(3m)$ 的两个邻居。已变换的精确份中相应两列各自靠近实际列，故叉积长度在归一化输入下仍有逆多项式下界。由两点求线或两线求交，误差至多为原误差加 $O(\tau)$ 后乘 $m^{O(1)}$，只用实际表参数。经过 $O_\epsilon(1+\log\log(4m))$ 轮，原图全部点的仿射误差至多为
$$
          m^{O_\epsilon(1+\log\log(4m))}\tau < h/m^3 ,
$$
这里 $h$ 是后段的最小高度，$\tau/h\le\exp(-m^{1-o(1)})$。这与 [1854 定理 1](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main) 矛盾。因而 [1835](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#main) 在每个好检查点给出所需的联合独立，后续论证逐字适用。不同实嵌入若在标号上射影等价，四个标准标架点迫使变换为恒等，它们在全部生成元上相同，矛盾。$\square$

**尚未得到的结论。** 这给出了任意固定多份实画法在多项式精度下的联合限制。既没有从早段造出精确画法，也未证明所有画法个数或域次数低于 $m^{1-o(1)}$。平面弱网的主幂仍未确定。

---

<a id="english"></a>

# Separate lists on every early line still require many joint positions of the actual points and low-degree real drawings

## 1. Arbitrary lists chosen row by row

Use the graph, retained set, fixed frames and notation of [Note 1862](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#english). Put $D=\min(1,\sum a_j)$ and fix $\beta>0$. All lists can depend on the entire input. A rectangle is a product of one box per drawing, with radius at most $m^{-a_j+o(1)}$ in drawing $j$.

**Theorem 1.** In each of the following cases the number of flags of $E_*$ hit is at most $m^{4-c}$ for some $c>0$ independent of the lists.

1. At most $m^{4D-\beta}$ flag rectangles in total.
2. At most $m^{D-\beta}$ rectangles **separately for each row label** $i$. Only point positions on this row need be listed. In each drawing read the point direction in the plane perpendicular to the given normal. A box is an interval of angular radius at most $m^{-a_j+o(1)}$ in the projective circle. Angular origins and orientations may depend on the row and drawing. Project approximate points orthogonally onto the row first. One can also interchange points and rows and list directions in the pencil at each point.
3. At most $m^{2D-\beta}$ point rectangles in total, using ordinary projective balls. One also gets at most $m^{3-c'}$ hit **active point labels** for some $c'>0$, and similarly for rows.

One may first make projective changes of condition number $m^{o(1)}$ in each drawing, and in item 2 such changes separately on each projective circle. The subpower factors must be uniform over the lists. For the full table with sum of exponents one, given either endpoint, the typical direction cell has only subpower many candidate neighbors.

**Proof.** A failure of item 1 would give along a subsequence $m^{4-o(1)}$ hit flags. Sample uniformly among them. Each rectangle meets $m^{o(1)}$ original cell tuples, bounding entropy by $(4D-\beta+o(1))\log m$ in contradiction to Note 1862. This also proves uniform power saving over the lists. In item 2 use entropy given the row. Indeed for two flags corrected to the same row both cross terms vanish. Their $\Delta$-distance is precisely the sine distance between the point directions. Switching correction conventions costs a constant factor by [Note 1861](1861_volume_and_transport_of_anisotropic_real_flag_boxes.md#english). The pencil case is identical. In item 3 if $\sum a_j>1$ first reduce the exponents proportionally to sum one. Use Note 1862, (2). To pass from points to flags use the uniform lower degree bound of [Note 1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#english). The condition numbers enter by the coordinate change estimate of Note 1861 or the sine distance formula on a circle.

To justify the typical assertion one may still sample on any subset of $m^{4-o(1)}$ flags. Use the original partitions or equal angular intervals of the indicated scales on each row. Given the row either coding leaves only a bounded number of possibilities for the other. Let $N$ count neighbors with the sampled row and indices. Uniform sampling remains uniform conditional on the row and indices. Thus
$$
         \mathbb E\log N=H(p\mid i,C)=H(p\mid i)-H(C\mid i)=o(\log m).
$$
Hence $N\le m^{o(1)}$ on a proportion $1-o(1)$ of flags. Indeed, for any fixed $\eta>0$, at most $m^{4-c_\eta}$ flags have $N>m^\eta$. There are at most $m^{1-\eta+o(1)}$ such cells per row, so apply item 2. $\square$

## 2. Combining actual and exact flags

Suppose $\limsup\log f_2(R)/\log R=3/2$. Take the early and late stages of [Note 1854, Section 1](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#english), first applying [Note 1416](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#english) to the early stage to get $G$, then choosing $E_*$ as in Note 1862. Each selection retains $m^{4+o(1)}$ flags. Use the actual early secants as real drawing zero. Fix $\sigma>0$.

**Theorem 2.** The following drawings may be used together with arbitrary nonnegative resolution exponents. Equations (1) and (2) of [Note 1862](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#english) and Theorem 1 above all apply.

* The actual early drawing.
* Any fixed number of pairwise projectively inequivalent exact injective real drawings of $G$, each definable over some number field of degree at most $m^{1-\sigma}$. The fields may differ.

In particular one may use distinct real embeddings of the field generated by coordinates in a common four-point frame, subject to the degree bound. For exact drawings alone without the actual early drawing there is no degree restriction. Existence of any exact drawing is not assumed.

**Proof.** There is a parameter issue. Minimum gaps in an exact drawing can be extremely small. Its parameters must not magnify the actual residual. For each exact drawing take its own sufficiently large $B_j$ with zero residual. For the actual one take $B_0=m^{O(1)}$ and residual $O(\tau)$. All single-drawing estimates from [Note 1856](1856_switching_between_real_and_complex_drawings_of_one_hidden_flag.md#english) to [Note 1862](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#english) use each drawing's own parameters. The ordinary signal condition only needs the selected drawing to attain the same $\delta$. For a pair of exact drawings one may enlarge $B$ jointly and use propagation in [Note 1858](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#english) and inequivalence for separation.

It remains to rule out unitary matching of balanced limits of the actual and an exact drawing at any good checkpoint. Antiunitary matching is the same on real inputs. If distance after a unitary change tends to zero, take the typical subgraph of [Note 1858, Section 3](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#english) and use **only the actual drawing as reference**. As in [the proof of Theorem 2 of Note 1854](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#english), allow arbitrary projective changes on the exact side. Its residual remains zero after every correction. Thus on retained label sets of mass $1-o(1)$ the infimum distance is at most a constant times the balanced residual norm of the actual drawing. Here the graph scale is $s\ge m^\epsilon$ and typical labels have mass $s^{-3+o(1)}$. A near-minimizing change costs at most $m^{O(1)}$ to pass to individual labels. Undoing the actual balance costs another $m^{O(1)}$. This gives matching to $m^{O(1)}\tau$ on $s^{3-o(1)}$ typical labels on one side.

Keep the transformed exact drawing in the actual coordinates and propagate back by [Note 1858, Section 2](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#english). At each step take two neighbors with separation above $1/(3m)$ in the actual table. The corresponding two columns in the transformed exact drawing are each close to the actual ones, so the cross product on unit inputs still has an inverse polynomial lower bound. Joining two points or intersecting two lines costs the previous error plus $O(\tau)$ multiplied by $m^{O(1)}$, using only actual parameters. In $O_\epsilon(1+\log\log(4m))$ rounds the affine error at all points of the original graph is at most
$$
              m^{O_\epsilon(1+\log\log(4m))}\tau < h/m^3 ,
$$
where $h$ is the minimum late height and $\tau/h\le\exp(-m^{1-o(1)})$. This contradicts [Note 1854, Theorem 1](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#english). Thus [Note 1835](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#english) gives the necessary joint independence at every good checkpoint, and the later arguments apply unchanged. If two distinct real embeddings were projectively equivalent with labels fixed, the four standard frame points would force the identity. The embeddings would agree on all generators, a contradiction. $\square$

**Limits of the result.** These are joint restrictions at polynomial resolution for any fixed number of real drawings. We have neither constructed an exact early drawing nor bounded the number of drawings or the field degree below the $m^{1-o(1)}$ threshold. The planar weak-net exponent remains open.
