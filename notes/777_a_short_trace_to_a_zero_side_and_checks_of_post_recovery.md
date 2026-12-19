# 777　两侧都是横切时，到零厚边的短内线也给出目标阶

2026-12-19 · [English proof](#english) · [两次树扫描](776_no_reuse_charge_at_a_direct_witness_of_the_opposite_extreme.md#main) · [闭端](775_probe_prices_without_conditioning_on_the_random_reserves.md#fixed) · [内线](769_an_interior_trace_to_a_post_beyond_the_target_join.md#trace) · [有限复算](#check)

<a id="main"></a>

## 1　可以让内线的起点随节点而变

取 776 中尚余的 $\mathcal X$。给 $X$ 及一只通过 $[s,t]$ 的本格 $Q$，只要在格内可取从 $t$ 的相对内点穿过 $s$ 开部后到达零厚投影边的直段，就计它在 $s$ 以后的上片数。要求直段在端点以外走在开投影，末点严格在 776 的两条外射线之间。取所有这样数目的最小值 $b_X$，无此段记无穷。允许经过的片不在原排中。下端反向。

**推论 1。** 给定任意固定整数 $b\ge1$，776 式 (1)、(2) 的余项指标均可再限制到 $b_X>b$，常数可依赖 $b$。

**证明。** 该段的下界用 $Q$ 的真实下界。终点处上下界相等，格内没有第三真面提前接触上沿，也没有其他真面穿入开间隙。真屋面的折线在开投影中不交，无内点顶点，沿段只有普通换面。若直段与一道折线有重叠，可在保持穿过 $s$ 的情况下微移起点，或先取端点附近同一零厚边上的一般点。事实上任一这样的重叠要求直段支撑与另一道贯穿直弦同线，便不可能先穿过 $s$ 开部。故 775 第 3 节的零厚端版本给出统一的固定截线估计。用它替换 776 第 3 节的直接侧见证，按相同的重数求和即可。此法对一个节点只计一次，无须枚举穿过的格数。$\square$

例如本排的两条红侧都是 $x=$ 常数，朝前的投影斜边为零厚边。若取两侧横标之间一个 $x$，在该横标上过 $s$ 后只需再读一张上片就到达该边，且终点在所需的开角内，则可取 $b=1$。若内线穿出截线以后才到达零厚端，不能只凭这个例子使用推论。

<a id="check"></a>

## 2　有限状态与有理数复算

运行 [独立复算程序](../experiments/verify_active_posts_and_deletion_costs.py)。

* 对四个标号的三态表取 24 份可以非单调的名单。逐一检查所有候选区间中的每个中间状态，求 770 和 773 的两套最小费用及全部同价下端。共查 62,208 对状态，含 2,508 次放回后费用严格下降。按不同标号用不同的真色概率，其中一个概率为一。核对 65,290 次均分去向和 1,152 份给定入样集与限额的质量守恒及上界。
* 取 12 组三维仿射支撑，由两条不同的竖截面分别用半平面相交求上沿。逐组枚举六张可变面的全部保留状态，另有固定支撑。用有理数在两截面拼得 4,027 处公共换面。在每个截点用多份可替代的证据、实际闭列秩及指定余量。检验 28,492 次首点在目标处或以前的非空放回，以及 7,720 次末点在目标以后的放回。内线固定横向位置，以三维支撑再次求真高度核对。
* 其中 13,229 次放回多张，22,483 次只看末项及不同后继不足，1,171 次其他名字的新增来源提前给出信号。若取消证明中给所选名字增加的余量，8,567 次原读法没有报出放回者。负对照只针对这一读法，不能推断其他办法也必须使用随机余量。

上述数字是枚举的读取次数，允许同一几何图在不同余量、目标或放回集下重复。这里没有枚举完整三维分割、验证全部可能的截段端点或证明渐近上界。前一批 [745 的程序](745_the_opposite_blue_side_is_free_on_paths_with_a_common_fold.md#check) 单独检查有限段竖切及扩宽时的比较。

<a id="left"></a>

## 3　尚未付费的情形

在有公共折线的路径中，776 仍要处理反端极值只来自横侧、且没有上述有界步内线的情形。横侧分点数有界，见 729 引理 2。这是按每只梯形格计数。一个横侧端点仍可在树上成为许多不同节点的反端，不能用同一项重复乘入。

要沿截点法推进，需要在横切位置区分两种来源。真三面点的投影由定义三面固定，放回后可追踪同一竖列。另一种是从对岸特殊片借来的外缘。减少真面后，622 取得的外缘子弦可以换位置。把它的中点当作放回前后同一个截点，会缺少 765 的固定投影条件。

<a id="english"></a>

## English proof

### 1. The starting point of the trace may depend on the node

For a remaining $X\in\mathcal X$ of 776 and any node cell $Q$ spanning $[s,t]$, consider a straight segment from a relative interior point of $t$ in this cell, crossing the open part of $s$ and reaching a zero side. Require open projection except at the endpoints and the final point strictly between the two outer rays of 776. Count the upper panels after $s$, allowing panels outside the original run. Write $b_X$ for the minimum over such choices or infinity if none exist. Reflect at the bottom.

**Corollary 1.** For any fixed integer $b\ge1$ the remainders in both 776 (1) and (2) may be further restricted to $b_X>b$, with constants depending on $b$.

**Proof.** Use the actual lower boundary of $Q$. At the endpoint both heights agree. Inside, no third true face meets the top early and no other true face enters the open gap. The roof folds have no crossings or vertices in the open projection. There are only ordinary switches along the segment. Overlap with a different fold would force collinearity with another complete chord, impossible for a segment crossing the open part of $s$. Now apply the zero end version of 775 Section 3 at fixed probes. Substitute this estimate for the direct witness of 776 Section 3 and sum with the same depth bounds. Each node is charged once regardless of how many cells it traverses. $\square$

For instance suppose both red sides are at constant $x$ and the forward slanted side has zero thickness. At an intermediate $x$ suppose one panel after $s$ suffices to reach that side and the endpoint lies inside the required open angle. Then $b=1$ suffices. Reaching zero thickness after leaving a lateral probe would require a separate argument.

### 2. Finite states and rational arithmetic

Use the [independent verification script](../experiments/verify_active_posts_and_deletion_costs.py).

* Take 24 possibly nonmonotone lists on four ternary coordinates. Inspect all intermediate states of each candidate interval and find the two minimum costs of 770 and 773 with all tied lower certificates. There are 62,208 state comparisons and 2,508 strict drops after restoration. Use different true probabilities by label including one equal to one. Check 65,290 fractional transfers and 1,152 mass conservation and upper bound tests conditional on sampled set and budget.
* For 12 arrangements of affine supports in space, compute the two upper boundaries independently by half-plane intersection in different vertical planes. Enumerate all retained subsets of six varying faces with permanent supports. Rational interpolation gives 4,027 common switches. Use alternative certificates, actual closed column ranks and specified reserves per post. Check 28,492 nonempty restorations with a first post at or before the target and 7,720 with a post beyond. Use a constant transverse parameter on the interior trace and compare its height with the original spatial supports.
* There are 13,229 multiple insertions, 22,483 failures of the last label and different successors alone, and 1,171 signals from newly available sources of other names. Omitting the reserve increment of the proof makes the given read miss every inserted label in 8,567 trials. This negative control concerns only this rule and does not show necessity for other methods.

Counts are reads, possibly reusing geometry with different reserves, targets or inserted sets. These tests cover neither the spatial partition in full nor all possible segment endpoints, and give no asymptotic proof. The [script in 745](745_the_opposite_blue_side_is_free_on_paths_with_a_common_fold.md#check) separately checks endpoint cuts and graph extension.

### 3. Remaining case

On common-fold paths 776 still has opposite extrema witnessed only at transverse sides without the bounded trace above. The bounded transverse marks of 729 Lemma 2 are counted per trapezoid. The same endpoint can witness many different tree nodes.

Two sources at transverse cuts merit separate treatment. A true triple has a projection fixed by its three supports, allowing the same vertical column to be tested after restoration. For an outer fold borrowed from an opposite special face, the subchord in 622 may move as true faces are thinned. Identifying its midpoint across the two samples would leave the fixed projection hypothesis of 765 unverified.
