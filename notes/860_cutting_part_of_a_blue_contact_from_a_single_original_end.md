# 860　从原蓝接触的一头只打开一组，另一头可以在接触内部

2026-12-19 · [English proof](#english) · [继续配对](653_weak_contacts_can_break_cycles_and_narrow_dominoes_can_be_removed.md#erosion) · [端线](656_shortening_horizontal_contacts_even_when_both_rows_continue.md#ends) · [延长](830_extending_every_rectangular_band_after_symmetric_horizontal_trimming.md#main) · [列组](851_opening_a_blue_contact_between_two_original_stops.md#main) · [交替孔排](858_a_uniform_bound_on_dilated_staggered_holes.md#alternating)

<a id="main"></a>

## 1　允许只在一侧停止

用 851 的整高列组，$J_G$ 是组的原行区间，$d_G$ 是原宽。选一些组内真横线 $t$，要求原蓝接触至少在 $G$ 的一面外墙停止。选一面这样的墙作来源。由 656、641，来源处有真实原记录，允许紧邻排。将每条所选横线在 $G$ 内的**整个宽度**打开，保留该蓝接触在其他组中的原配对，除非也在那里另选。选线集记 $T$，按 $(G,t)$ 计。所有组先在原曲面上选好，再同时开缝。允许一条蓝接触在两头各开一组，不得由新缺口继续起步。

按各组中的选线切成段 $D$，包括单行段。接触的另一面墙若原来同样停止，就以所在位置直接作证。否则称该端在这面墙上须借用来源，记这一面为 $H$。

**外侧条件。** 一条原邻列在 $H$ 对岸与 $G$ 相配，且其行区间包含紧贴 $t$ 的任一行时，要求该邻列的整个行区间都能沿 $H$ 与 $G$ 配对。换言之，所需原邻列在这个方向没有超过 $G$ 的伸出段。只对须借用来源的墙角要求此条件。用原行单位及其扇区判断。

<a id="radius"></a>

## 2　从给定一行找到所需横线

给每个 $(G,t)\in T$ 指定整数 $r_t\ge0$。下述全部行距均按原行数。

**读回条件。** 从 $t$ 旁任一新段 $D$ 的另一端或内部的任一原行界 $v\ne t$ 向 $t$ 走。令 $y$ 为从 $v$ 进入的第一行。要求至少满足下列一项。

* $|v-t|\le r_t$。
* 在 $G$ 的某面外墙对岸有一条含 $y$ 的原长列，在朝 $t$ 方向以 $u$ 为端，$u$ 位于 $v$ 与 $t$ 之间，允许 $u=t$，且 $|t-u|\le r_t$。

墙和所用的邻列可随 $v$ 改变。这里只需通过已知的第一行去找一个靠近目标的端，不需要预知目标的竖向秩。对两岸停止也统一要求上述条件时才用本组结果；851–857 的双侧规则可以另用。

固定 $0<\eta\le1$。以
$$
          M_\eta=N+\mathbb E\sum_{(G,t)\in T}
                            (1+d_G+r_t)^\eta,\qquad
                      N=r^2+m(r/n)^3                             \tag{1}
$$
计预算，隐常数允许依赖 $\eta$。记 $a_D$ 为 $1+d_G$ 加上 $D$ 两端的 $r_t$ 之和，原端按零。每个实际段端角记上所用组、墙、方向和位置。同一来源供有界个这样的角，因为沿一条原接触的一头只走到第一只列组为止。故
$$
           \mathbb E\sum_D a_D^\eta=O(M_\eta),\qquad
           \mathbb E\sum_D(1+\log d_D)^4=O_\eta(M_\eta).          \tag{2}
$$
第一式将组的首次费用交给原宽，以后每切一次多付一组宽度，两端参数各付至多两次。第二式用 $(1+\log d)^4=O_\eta(d^\eta)$。

<a id="graph"></a>

## 3　新的红接触

现在允许一条组间红接触被新角截成几段。相邻的是实际长段 $D,D'$ 时，取其完整公共接触。两岸都继续时，原配对也继续；在新接触端至少有一段到头。每次组内开缝至多使两面的红接触各多一段。删掉单行段后，外露红单位面对原单格或新单行段，剩下极大行数至多为原行数加所删段数。按段为列的周长期望仍为 $O(N)$，因为每条原蓝接触至多提供两次开缝。

在原组内所有旧分隔仍直接贯穿，不作为新的列间接触。所有横向比较只使用整段的宽度。所有竖向读回在真正的原墙和排上进行。

<a id="english"></a>

## English proof

Use the full groups $G$ of 851 with original row interval $J_G$ and width $d_G$. Choose internal true lines $t$ whose original blue contact ends on at least one outer wall of $G$. Choose a stopping wall as source, with an original record by 656 and 641. Open the entire width of $G$ on $t$ only. Elsewhere keep the pairing unless separately selected. All choices $T$ of pairs $(G,t)$ are made simultaneously on the original surface. A contact can supply its first group at either end. A new tip cannot be used as another source.

The cuts partition each group into pieces $D$, including height-one pieces. If the other wall also has a genuine stop, use its local witness. Otherwise require the following condition there.

**Exterior condition.** Each original column across that wall paired with the group on a row immediately next to $t$ has its whole interval paired with $G$. This is checked only at a corner needing the remote source.

**Reading condition.** Assign $r_t\ge0$ to each chosen line. From any other original row boundary $v$ in either incident piece, including the opposite end, let $y$ be the first row toward $t$. Require either $|v-t|\le r_t$ or an original long column on the opposite bank of one of the two group walls containing $y$ and ending in that direction at $u$ between $v$ and $t$, with $|t-u|\le r_t$. Equality $u=t$ is allowed. The choice of witness can vary with $v$. The two-sided theorem of 851–857 is separately available without this reading condition.

For fixed $0<\eta\le1$ put $M_\eta=N+\mathbb E\sum_T(1+d_G+r_t)^\eta$. Write $a_D=1+d_G$ plus the two endpoint radii of $D$, with zero at original ends. Each original source supplies boundedly many corners: a direction on an original contact serves just its first group. The first copy per group is paid by its original width, each further copy by a cut, and each radius occurs at most twice. Thus $\mathbb E\sum_D a_D^\eta=O(M_\eta)$ and $\mathbb E\sum_D(1+\log d_D)^4=O_\eta(M_\eta)$.

A contact between groups may now be divided. Use the full common contact between any adjacent pieces. Matching continues when both pieces continue, and at least one ends at a new contact end. Each cut adds at most one division on each wall. After deleting height-one pieces the exposed units face original singletons or deleted pieces. The row count increases by at most the deletion count. The perimeter in piece units has expectation $O(N)$ since each original contact supplies at most two cuts. Internal separators still go straight through. Horizontal comparisons take whole piece widths, and vertical reads use actual original walls and runs.
