# 779　从横切源到实际侧线，纯标记边也能一起计数

2026-12-19 · [English proof](#english) · [列和高度](778_vertical_anchors_and_separating_labels_in_a_transverse_section.md#walls) · [真面及纯标记](770_deletion_certificates_for_posts_with_unknown_sources.md#restore) · [零代价来源](771_the_first_filled_direct_wall_survives_joint_thinning.md#joint) · [免费删边](773_free_deletion_of_edge_marks_by_fractional_witness_counting.md#main) · [原表](627_recovering_the_first_roof_changes_from_boundary_points.md#lists) · [端站](612_exponential_wall_costs_for_the_entire_unsampled_population.md#launch)

<a id="main"></a>

## 1　只从原分割取源

取 612、770 的分布，$R=A\cup B$，$L=R\cup G$，$N=r^2+mp^3$。沿用 729 的一般位置。对一个横标 $c$，把 729 第 2 节所列的唯一特殊投影位置称为本横标的原位置。这里也列同一实际原顶点及交点的投影。只有在该位置存在时才用此称呼。

用以下表作 773 的 $\mathcal B$，按空间点合并。它只用 611–620，**不使用本篇增加的任何切口**。

* 用 627 第 2 节小表全部点，包含第 2 类事件和 620 内点事件。补列全部真三面点，含框角。
* 对 612 第 2 节每个端站或起始事件，按该节定义来源的实际高度，取到上下第一张其他 $A$ 面的闭列。略去定义标号，用框截住。列原高度、列端及其中全部实际 $R$ 高度。必要时也列两条相邻直接带的一侧极限。偶合取保留形成端站的实际支撑。

每个点若有不同证据，允许在表中任选一份合法定义。证据下端须包含该份定义的标号，真面定义要求真色。给每个可能点 $o=(c,y_0,z_0)$ 用 773 式 (1) 的 $h_o^0$。固定 $A$ 后全集有限。以下事实同时成立。

1. 对 620 每只梯形的每个投影角的上下端、原内点事件及上述第 2 项各点，$h_o^0=0$。
2. 对 770 第 3 节的各份分布以及后文所需的固定次数再抽薄，存在常数 $C_0,C_1$ 使
$$
         \mathbb E\#\{o:h_o^0\le j\}\le C_0 e^{C_1 j}N.             \tag{1}
$$

第一条用 771 第 2 节开列的常数份保持。补列的实际高度只需指定定义事件及相交真面，$A$ 固定。第二条用 773 定理 1。原小表期望 $O(N)$，补列的三面点按三重交计，站上各高度按 612 第 2 节计。真色概率及再次抽薄的各色概率有常数下界，按 773 第 4 节使用。

<a id="test"></a>

## 2　两种检验共用一个余量

给每个空间源独立的非负整数 $K_o$，与抽样独立，$\Pr(K_o\ge j)\le C\lambda^j$，$\lambda$ 充分小。可用两个不同小公比的独立几何量之和。固定绝对常数 $b\ge 8$。以下统一以 $K_o+b$ 为限。

* **原位置。** 只在 $(c,y_0)$ 就是原位置时检验。对源列上每个 $R$ 和框给出的正长开间隙，取一般内高 $z$。用 $h_o^0+n_o(z)$，其中 $n_o$ 见 778。若源高度在间隙内，该式穿过源高度时不变。
* **侧线。** 每条 $L$ 原边在横标 $c$ 的预定微移，按 778 第 2 节的条件使用，加入同样规定的纯标记边。从实际竖列的每个正长开间隙取内高，在 $c+\sigma\xi$ 同一侧线上读 $P$ 和各单标号片。该高度避开所有实际截高。比较 $h_o^0+d_o(q)$。两种 $\sigma$ 可分别使用。此处用的 $P$ 及竖切资格只取决于 $A$、框、所试原边和方向。侧线避开在 $c$ 处的全部实际原边及换面位置，有限种可能可同时做到。

值不超过所给限额称生效。对一个上高 $H$ 用紧下方的开间隙，下高翻转。等价地可先将 $z$ 取在足够近的内侧，再取 $\xi$。在侧线的一份实际开间隙内，单侧读数一致。原位置只用第一种读法。

**定理 1。** 给每份生效检验记一次，包含所用间隙，有
$$
                \boxed{\displaystyle
      \mathbb E \sum_{\rm 生效} e^{\gamma K_o}=O(N)}               \tag{2}
$$
对某个绝对 $\gamma>0$ 成立。若一律以 $j$ 代替 $K_o$，检验数期望至多 $C e^{Cj}N$。

**证明。** 先用固定 $j$。每个源的原位置有 $O(1+j)$ 份。真实边用 778 定理 2。再看满足限额的一对 $(o,e)$，其中 $e$ 属于 $G$。把 $e$ 的标号升为真。$h_o^0$ 至多多一。对原来合格间隙中的一般内高，新真段至多多贡献一份竖列及一份分隔。可以在旧间隙内避开新增截高，所读旧格不变。因此同一对在限额加三后可由一条真边给出。对固定 $o,e$ 和方向，即使原来为纯标记，合格间隙数也有多项式界。778 第 3 节对给定列的高度计数只用 $O(1+j)$ 份锚点及每个锚点的 $O(1+j)$ 个间隙，没有用列本身为真边。

给定入样集，纯标记升真的前后质量比有常数界。按源和边标号、边号、方向计，给定升真状态和该对只有一份改色前像。故纯标记对数的期望至多是增限后的真边结果的常数倍。乘上固定多项式，代入 (1)，得固定限额的结论。最后对 $K_o=j$ 求和，取 $\lambda$ 充分小即得 (2)。$\square$

<a id="change"></a>

## 3　状态变动

只删纯标记，同一位置的两种检验都不会新生效。要在任意减表时保留一份生效的内高，保留一份最优下端、所试边及余量即可，原来内高仍可用。若需读到原开间隙的两头，另保留两端支撑。确实 $h_o^0$ 用 773，$n_o$ 及每个固定锚的分隔项只会减少。

放回 $J$ 成真，不动高度及其内侧读法时，检验值若严格降低，由一份新最优下端或刚出现的侧线边可报出一张放回者。分隔与竖列计数在固定位置不减。若从实际上高降入原开间隙或高度不动，原有限值至多增 $3|J|$。因为在这一开间隙内可用同一旧读数，$h_o^0$ 多付至多 $|J|$，其余用 778 引理 1。原位置若跨过至多 $u$ 个旧实际截高，另加 $u$。此最后一种宽限不用于侧线跨过旧面。下端对称。

<a id="same"></a>

## 4　一份检验给同截面另一头供给余量

设 $M$ 是 616 的整墙格，$c$ 在其横标开区间内。$M^\circ\cap\{x=c\}$ 是开凸多边形。若一份侧线检验在它内部生效，则同一源、同一 $\sigma$ 在此开截面中用 $d_o$ 读到的值处处相同。确实在两内点间取闭段，微移横标后仍在 $M^\circ$，不碰真面或填满直接墙。逐项用 778 引理 1 即得。对另一处合格侧线，只需它在那里有资格用这一方向。

若一份原位置检验在 $M$ 的闭截面上有正长的开高度接触，取其中一点为锚。该点属于本开截面的每一份所需极限闭包。可从任一开截面内点沿线段趋近它，再作任意小的单侧横移。于是分隔数为零，竖列计数就是原位置的费用。故此时两方向上的任何合格侧线都能使用同一源。这里没有令余量再增加一次。

本结论只涉及同一只整墙格。尚未将检验变成空间切口，也没有从一边转入下一只格的传播规则。

<a id="english"></a>

## English proof

### Sources in the original partition

Use the distributions of 612 and 770, $R=A\cup B$, $L=R\cup G$ and $N=r^2+mp^3$. At each $c$ call the unique special projected position of 729 Section 2, if present, the primary position. Use the following list in 773, merging coincident spatial points. This list uses only 611–620.

* Take the small list of 627 Section 2, including its second class of events and the interior events of 620. Include all real triple points and frame corners.
* At every station and launch of 612 Section 2 take the closed interval from the defining height to the first other $A$ face in each direction, skipping defining labels and stopping at the frame. Include the starting height, endpoints and all actual $R$ heights in this interval. Include one-sided limits along either incident direct belt where necessary.

Allow any valid definition, requiring its defining labels in the lower certificate with true supports real. Write $h_o^0$ for (1) of 773. The universe is finite given $A$. At every original trapezoid corner height of 620, original interior event and point of the second item, $h_o^0=0$. Indeed 771 Section 2 preserves the corresponding columns under all joint reductions retaining a bounded set. For the second item keep the defining event and the intersected real support. Moreover
$$
            \mathbb E\#\{o:h_o^0\le j\}\le C_0 e^{C_1j}N.           \tag{1}
$$
Apply 773 to the original list, using 612 for station heights and the triple count for real vertices. This applies also to the fixed depth of additional thinnings in 770 and 773, with uniform positive bounds for the coloring and thinning probabilities used there.

### Two tests with one reserve

For each possible spatial point $o=(c,y_0,z_0)$ independently take a nonnegative integral reserve $K_o$, independent of sampling, with $\Pr(K_o\ge j)\le C\lambda^j$ for sufficiently small $\lambda$. A sum of two independent geometric variables with distinct small ratios is allowed. Fix an absolute $b\ge8$. Use threshold $K_o+b$.

* If $(c,y_0)$ is primary, in each open positive vertical gap of $R$ and the frame use $h_o^0+n_o(z)$ at an interior height. Passing the source height does not change this value within a gap.
* At a preset parallel probe of an actual $L$ edge at $c$, use the qualification of 778 Section 2 including pure edge marks by the same rule. In each actual positive open gap read an interior height at $c+\sigma\xi$ on the same line. Test $h_o^0+d_o(q)$, allowing the two signs separately. The base polygon and cut qualification use only $A$, the frame, the probed edge and the side at that position. The probe offsets avoid all actual projected edges and roof changes at the finitely many $c$.

A test is active at or below threshold. At an upper height read just below it, reversing for a lower height. Take this interior height before choosing $\xi$. The one-sided readings are constant throughout an actual gap on a probe. Use just the first test at the primary position itself.

**Theorem 1.** Counting each active test with its gap, for some absolute $\gamma>0$,
$$
                   \mathbb E\sum_{\rm active}e^{\gamma K_o}=O(N).   \tag{2}
$$
Replacing all $K_o$ by $j$ gives expected count at most $C e^{Cj}N$.

**Proof.** For fixed $j$ the primary test gives $O(1+j)$ gaps per eligible source. Use 778 for real edges. For a qualifying pair $(o,e)$ with $e$ belonging to a pure mark, promote its label to real. The source cost increases by at most one. An interior test height in the old gap can avoid the new height. The same anchor pays at most one new height and one separator. Thus the same pair qualifies with allowance increased by three. Even for a pure mark there are polynomially many qualifying gaps per pair and direction. The height argument of 778 on a given probe used only $O(1+j)$ anchor representatives and $O(1+j)$ gaps per representative. It did not use real status of the probe.

Given the sampled set, the probability ratio for this change is bounded. Given the promoted table, source, edge label, local edge index and direction there is only one preimage for this change. Thus the expected count of pure pairs is bounded by a constant times the real count at increased allowance. Multiply by the polynomial and apply (1). Summing by $K_o=j$ proves (2). $\square$

### Changes and transfer within a section

Deleting only pure marks cannot activate a new test. Under arbitrary thinning one can preserve an active interior reading by retaining an optimal lower certificate, the tested edge and the reserve. To keep the same gap endpoints retain their supports as well. This follows from 773 and the nonincrease of each fixed-anchor cost.

When $J$ is promoted to real, a strict decrease at unchanged height and inner side yields an inserted label in a new optimal lower certificate or the new probe edge. At fixed position the other terms cannot decrease. Lowering an upper height into its original open gap, or keeping it fixed, increases a finite test by at most $3|J|$ by 773 and Lemma 1 of 778. At a primary position allow an additional $u$ for passing $u$ old actual heights. This allowance does not apply across an old face on a probe. Reverse for the lower direction.

Let $M$ be a full-wall cell of 616 and $c$ interior to its abscissa range. If a probe test is active in the open section at $c$, then for the same source and sign its distance reading is constant throughout that open section. A compact joining segment stays inside $M^\circ$ after a sufficiently small move of the abscissa. It avoids the real faces and filled direct walls, so 778 applies. A second probe need only qualify for the same sign.

If a primary test has positive open height overlap with the closed section, use a point in that overlap as anchor. Approach it from an interior point in the section and then move arbitrarily little to either side. The anchor lies in every required limiting closure. Thus all separator terms vanish and the height count is the original one. Both signs are available at every qualifying probe without increasing the reserve. This transfer concerns a single full-wall cell.
