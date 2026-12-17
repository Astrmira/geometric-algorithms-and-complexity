# 458　降低几何恢复的种子指数，只需控制一个局部三次和

2026-12-18 · [English proof](#english) · [局部几何恢复](455_small_local_tables_at_every_power_scale.md#main) · [重叠抽样](457_sampling_overlapping_tables_by_a_cubic_moment.md#weighted) · [全表传递](419_simultaneous_third_power_recovery_with_exponential_accuracy.md#main)

<a id="main"></a>

## 1　用行段数给表加权

取 455 的条件、块 $D$ 和小表 $C$。固定 $0<b<1$，$k=m^b$，$d=1-b$。在块 $D$ 内写 $r_C(u)$ 为经过 $u$ 且分在 $C$ 中的行段数。定义
$$
  \chi_D(u,v)=
     \min\left(1,\frac{\sum_{C\subset D} r_C(u)r_C(v)}{mk}\right).
                                                                    \tag{1}
$$
$C\subset D$ 在此表示本块的小表，逐表计数，不要求支撑互异。只需要分表的大小和行段性质，允许另选符合这些条件的分表。

**定理 1。** 假设 $\max(0,3b-2)\le e\le1$，对每个块及其标号有
$$
                 \sum_{v\in D}\chi_D(u,v)^3\le m^{e+o(1)} .       \tag{2}
$$
允许先去掉 $o(I)$ 次关联，只对其余项计数，仍要求各非空行段长度介于 $\Omega(\log m)$ 与 $m^{o(1)}$ 之间。置
$$
                     \theta=\frac{2-2b+e}{3}.
$$
对任意固定 $\epsilon>0$，在每块内选择至多 $m^{\theta+\epsilon}$ 个种子点，仍能在全表除 $o(I)$ 次以外的出现上得到 455 式 (1) 的估计，深度有固定上界。若 $0\le x\le1$，每个给出估计的行段都有一条可向整行外推的线。

* $b>1/2$ 且 $e<2b-1$ 时，优于 400 的 $1/3$ 指数。
* $b=2/3$ 且三次和为 $m^{o(1)}$ 时，得到 $2/9$。
* 仅凭集合大小不能在此处代入 $e=0$。行段不重对给 $r_C(u)\le k m^{o(1)}$，$\sum_C r_C(u)\le m^{1+o(1)}$。又 $\sum_v r_C(v)\le k^2 m^{o(1)}$。直接估计 $\sum_v\chi_D(u,v)^3\le\sum_v\chi_D(u,v)$ 仅得 $e=b$。

<a id="switch"></a>

## 2　先在副本上做，再把标号合回去

**证明。** 先按 455 逐表选至多 $k^{1/3+\epsilon/4}$ 个种子，暂不支付总成本。固定其能给出式 (1) 的出现。它们的缺失数是 $o(I)$。后续仍在相同的固定行段内计算半径。

将标号 $(u,C)$ 合回 $u$。在各块内，经过同一点的行可以来自不同小表。照 455 第 3 节在**合回后的全表**上取两份先前清单。这次只有 $N=m^{3+o(1)}$ 个标号，所以可以取 $T=m^{1-o(1)}$ 使 $NT=o(I)$，进而清单长度 $h=m^{1-o(1)}$。仍对同一标号按 $H_i w_{iu}$ 排序，半径取 455 最后一轮的半径。只在有线估计的出现上排序。于是除了 $o(I)$ 次出现，每个目标 $(i,u)$ 都有两份各 $h$ 条先前行的清单。各均匀独立抽一行，对应两条线的交点按 [398 引理 2](398_stable_join_and_intersection_at_local_horizontal_radii.md#meet) 满足
$$
        |\delta y-s_i\delta x|\le m^{A'}H_i w_{iu},\qquad
                         |\delta x|\le m^{A'}w_{iu}/F.             \tag{3}
$$
每条线只依赖自己行段的表。清单中任意一份抽中表 $C$ 的概率至多
$$
                r_C(u)/h\le m^{-d+o(1)}\,r_C(u)/k.                \tag{4}
$$
特别地，无需从同一小表找到两条方向合适的线。

<a id="sample"></a>

## 3　让较大的树调用两份较小的推导

把 (3) 当作点叶位的可用精度。按 455 第 4 节再作 $t$ 轮，始终在合回的标号上换行，每轮的半径比例不减，并按该节吸收前轮缺失。对块内任一有树的目标，点孩子仍在同一原行段，因而在本块中。每次选行有 $h=m^{1-o(1)}$ 个选择，行段长至多 $m^{o(1)}$。所有可选路径都给出有效的几何估计。先抽这棵大树，给定路径后各叶处独立作 (4) 的两次末端选择。

在 [457 推论 2](457_sampling_overlapping_tables_by_a_cubic_moment.md#weighted) 中用 $n=m$ 和 $A(u,C)=r_C(u)/k$。其三次和恰由 (1)、(2) 控制。令 $t$ 足够大，选至多
$$
                    m^{\,d-(1-e)/3+\epsilon/4}
$$
张表就能同时完成本块中所有指定目标。对每块分别选择，所需种子数至多
$$
        m^{\,d-(1-e)/3+\epsilon/4}k^{1/3+\epsilon/4}
            \le m^{\theta+\epsilon}.
$$
再从点估计作一次连线，取足够慢趋零的半径比例，即得结论。先前的种子只支付最后选中的小表，固定轮数确保误差因子仍是 $m$ 的固定次幂。$\square$

<a id="transfer"></a>

## 4　回到平面弱网

**推论 2。** 若 [419](419_simultaneous_third_power_recovery_with_exponential_accuracy.md#main) 的表满足定理 1 的分表条件，则该篇的种子上界可取 $m^{\theta+\epsilon}$，其余结论保留。特别地，在 $b=2/3,e=0$ 的条件下，[420](420_the_sixth_power_matching_reduction_and_log_rank_below_cubic.md#main) 匹配表的参数门槛从 $1/6$ 降为 $1/9$，仍须严格超过门槛。

**证明。** 仍用 400 的原块及 [417](417_counting_pencils_by_the_cells_crossed_by_intermediate_rows.md#use) 的穿块上界。除缺失 $o(I)$ 次外，定理 1 已给出 [418 引理 1](418_one_local_chord_and_subpower_many_evaluation_cells.md#main) 所需的整行线估计。把给不出线的整个行段计作缺失即可。418 每套取 $m^{o(1)}$ 个原块，套数 $m^{2-o(1)}$ 且块不交。在定理 1 中先用一半的 $\epsilon$，吸收这一因子。419 的同批求交、指数精度和共同三元组只用线估计的固定多项式精度及有界深度。匹配有 $m^{2+o(1)}$ 个标号，故参数指数除以二。$\square$

这里没有对一般平面点集证明 (2) 的改进值。即便获得较少的种子，仍需限制由这些种子生成的误差层数，才能改进一般弱网上界。

<a id="english"></a>

## English proof

### Weights and local criterion

Use the hypotheses and the original blocks $D$ of [455](455_small_local_tables_at_every_power_scale.md#english). Fix $0<b<1$, $k=m^b$, $d=1-b$. Let $r_C(u)$ count row portions assigned to local table $C$ through label $u$. Put
$$
        \chi_D(u,v)=\min\left(1,\frac{\sum_{C\subset D}r_C(u)r_C(v)}{mk}\right),
$$
summing over indexed tables of the block. Any assignment with the table sizes and whole portion property of 455 is allowed.

**Theorem 1.** Suppose $\max(0,3b-2)\le e\le1$ and $\sum_{v\in D}\chi_D(u,v)^3\le m^{e+o(1)}$ for every block and label. We may first discard $o(I)$ incidences, keeping every nonempty portion between $\Omega(\log m)$ and $m^{o(1)}$ in size. For fixed $\epsilon>0$, at most $m^{\theta+\epsilon}$ true seeds per original block suffice for the bounded-depth estimates of 455 on all but $o(I)$ incidences, where
$$
                    \theta=(2-2b+e)/3 .
$$
For $x\in[0,1]$ each portion with estimates again gives a line usable on the entire original row.

This improves on $1/3$ if $e<2b-1$. For $b=2/3,e=0$ it gives $2/9$. By pair uniqueness $r_C(u)\le k m^{o(1)}$, $\sum_C r_C(u)\le m^{1+o(1)}$ and $\sum_v r_C(v)\le k^2 m^{o(1)}$. Bounding the cubic sum by the first moment therefore gives only $e=b$.

### Returning from copies to original labels

Precompute the choice of at most $k^{1/3+\epsilon/4}$ seeds per table in 455. Only eventually selected tables will be paid for. Retain the incidences with local line estimates and use their final local radii. Reidentify $(u,C)$ with $u$. At the original labels, applying 455, Section 3, now uses $N=m^{3+o(1)}$ labels, so we can take $T=m^{1-o(1)}$ with $NT=o(I)$ and list length $h=m^{1-o(1)}$.

Order the available incidences by $H_i w_{iu}$ at each label. Apart from $o(I)$ exceptions each target $(i,u)$ admits two lists of $h$ earlier rows. Draw independently and uniformly from the two lists. Their estimated lines intersect with errors
$$
        |\delta y-s_i\delta x|\le m^{A'}H_i w_{iu},\qquad
                        |\delta x|\le m^{A'}w_{iu}/F
$$
by [398, Lemma 2](398_stable_join_and_intersection_at_local_horizontal_radii.md#english). Each line uses only its own table. Each terminal table probability is at most
$$
               r_C(u)/h\le m^{-d+o(1)} r_C(u)/k .
$$
The two transverse lines may come from different tables.

### A larger tree

Treat these point estimates as leaves and carry out $t$ further rounds of 455 with reidentified labels and nondecreasing local radius fractions absorbing the previous losses. Each point child remains in the same original portion and hence in the same block. Each row choice has $h=m^{1-o(1)}$ options, and all portions have at most $m^{o(1)}$ labels. All paths preserve the estimates. Sample this larger tree first and then the terminal pairs independently given the paths.

Use [457, Corollary 2](457_sampling_overlapping_tables_by_a_cubic_moment.md#english) with $n=m$ and $A(u,C)=r_C(u)/k$. Its capped kernel is exactly $\chi_D$. For sufficiently large fixed $t$, a choice of at most $m^{d-(1-e)/3+\epsilon/4}$ tables per block suffices for all targets with trees. The product of this budget and $k^{1/3+\epsilon/4}$ is at most $m^{\theta+\epsilon}$. One additional join using a sufficiently slowly vanishing radius fraction gives the line estimates. Fixed depth keeps the error loss polynomial. $\square$

### Transfer to the full table

**Corollary 2.** On tables of [419](419_simultaneous_third_power_recovery_with_exponential_accuracy.md#english) admitting these assignments, the seed bound there becomes $m^{\theta+\epsilon}$ with all other conclusions unchanged. At $b=2/3,e=0$ the parameter threshold in the matching reduction of [420](420_the_sixth_power_matching_reduction_and_log_rank_below_cubic.md#english) becomes $1/9$, still with strict inequality.

Indeed we retained the original blocks and hence [417](417_counting_pencils_by_the_cells_crossed_by_intermediate_rows.md#english). Count a whole portion without any estimate as missing. This still costs $o(I)$. The extrapolating lines now suffice for [418](418_one_local_chord_and_subpower_many_evaluation_cells.md#english), which takes $m^{o(1)}$ blocks per copy and $m^{2-o(1)}$ disjoint copies. Start with half the slack to absorb the block count. The rest of 419 uses only bounded depth and polynomial precision of these lines. There are $m^{2+o(1)}$ labels in the matching, halving the parameter exponent. $\square$

An improved cubic sum for general inputs remains open. A smaller seed set alone still leaves the problem of bounding the number of error layers generated by those seeds.
