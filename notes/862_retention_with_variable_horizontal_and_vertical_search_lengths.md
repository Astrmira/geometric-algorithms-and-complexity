# 862　横向与竖向搜索距离都可变化的抽薄估计

2026-12-19 · [English proof](#english) · [有序表](634_reading_sampled_records_with_unknown_gaps_in_sorted_lists.md#main) · [一面墙](801_no_transverse_crossing_of_an_old_column_seam_by_a_small_table_side.md#test) · [图与弦](806_two_ways_to_read_a_chord_and_a_moving_wall_from_one_record.md#transfer) · [成对](852_both_endpoint_records_on_either_outer_wall_of_a_stack.md#opposite) · [预算](860_cutting_part_of_a_blue_contact_from_a_single_original_end.md#radius) · [候选](861_reading_a_distant_column_end_by_the_next_stop_in_a_neighbor.md#main)

<a id="main"></a>

## 1　让距离跟着实际取到的记录走

用 860 的长段及单行段。每个实际端角 $q$ 带入射段 $D(q)$，记 $a(q)=a_{D(q)}$。一份入射记录只用一只墙角和一个行方向。指向对岸的使用若需要给出另一岸的轴，按 861 第 2 节保留。令 $x_H,\gamma_H$ 为 806 中的拆后原边费和墙上直弦，$A$ 为被检验矩形的四角图。

**定理 1。** 有非负记录价 $Z_q$ 和段价 $Z_D$，对某个 $c=c(\eta)>0$ 有
$$
                \mathbb E\left(\sum_q e^{c Z_q}+
                              \sum_D e^{c Z_D}\right)=O_\eta(M_\eta).
$$
下述起步读法同时有效。

1. 从 $q$ 在本墙或紧邻墙以秩 $b$ 读两个角，或沿真折线读到包含指定第一行的一只段 $D'$ 的所求端及其一侧 $H$。后者以 $b$ 计横过的原列数，到达 $D'$ 的一侧即可。写 $A_b=2+b$，横向读法再加 $a_{D'}$。则
$$
  x_H\le Z_q+C\log A_b,\qquad
  x_H+\omega(\gamma_H)\le9|G(A)|+Z_q+C\log A_b.                \tag{1}
$$
此处 $G(A)$ 依 806 计纯标记。
2. 852 式 (1) 的对端短秩仍成立，右端用 $Z_D+C\log(2+b)$。
3. 对按格、排、侧和方向计开区间覆盖深度有界的一批同墙区间，两角各由该墙的实际端角给出，则
$$
                           \mathbb E\sum e^{c' x_H}
                                   =O_\eta(M_\eta)              \tag{2}
$$
其中常数还可依赖覆盖深度。

不要求把一个新端角当作原选线。作为几何见证的用法另见 863。

<a id="tail"></a>

## 2　先付候选数，再把固定指数调小

**证明。** 按 $2^i\le a(q)<2^{i+1}$ 分档，段价用 $a_D$。实际对象数的期望至多 $C M_\eta 2^{-\eta i}$。对第一项再以 $2^j\le A_b<2^{j+1}$ 分档，第二项用 $2+b$。在每个大表起点和档内先指定一次超过阈值的使用，才作保留。由 861，固定小表时全部候选数至多
$$
                         C L_0 2^{C(i+j)} .
$$
对端读法先在该墙取得成对记录，再由另一端在原排上走所需的 $b$ 步以内。横向读法从所给折线定位远段的所需端后，另一角在指定墙上也已知。保住检验矩形两侧及有关原列可与起步同时进行。候选只需给出墙、两角、支撑和局部方向。

对每份资料按 801 推论 2 检验两向原边费，按 806 第 2 节检验直弦固定名单的 $p\,\#\{\text{实际非真接触}\}-8\,\#\{\text{纯标记接触}\}$。纯标记弦接触属于 $G(A)$，见 806 引理 1。故两项超额的条件尾界均可取 $C e^{-c_0 u}$，常数可调整。固定读法在大表能对应的起点有界重，成对记录固定了段的整条侧。先算成功对象再除以保持概率，得任一超额大于 $u$ 的期望对象数至多 $C N 2^{C(i+j)}e^{-c_0 u}$。

取 $u=z+C'(1+i+j)$ 后对 $j$ 求和，多余部分有每档 $O(N)$ 的某固定指数和，加上对象数的零项也可取 $O(M_\eta)$。因此扣去 $C''\log A_b$ 后的正部最大值，在第 $i$ 档有 $O(M_\eta 2^{C_1 i})$ 的某个指数和。与本档对象数期望用 Hölder 不等式，取指数的比例 $\theta<\eta/(\eta+C_1)$ 即可按 $i$ 求和。第二项同理。

<a id="lists"></a>

## 3　只有两个单端记录时

对 (2) 按两端的最大 $a(q)$ 分档。每个端角在这批中至多用常数次，故对象数仍有 $2^{-\eta i}$ 因子。小表列出范围 $2^{i+1}$ 的单端候选及墙轴位置，表长 $T$ 的期望为 $O(N 2^{C i})$。成功时保留所用原墙格及端点记录。按 852，同一轴上的成功区间重数有界。超过 $k$ 个表项的成功区间数至多 $CT/k$。其余候选至多 $CTk^2$ 份，各用 801。固定 $k=\lceil e^{u/64}\rceil$ 得
$$
             \mathbb E\,\#\{x_H\ge u\text{ 且在第 }i\text{ 档}\}
                           \le C N 2^{C i}e^{-c_1u}.
$$
同样减小指数后求和。$\square$

取 $c$ 更小，$\log(2+a_D)$ 可以一并放进段价。以上按所有起点的联合期望计算，不在给定放大倍数或给定过墙次数后重新取抽样概率。

<a id="english"></a>

## English proof

An incident corner record $q$ carries the scale $a(q)=a_{D(q)}$ of its piece in 860. Use the split edge charge $x_H$ and chord $\gamma_H$ of 806 for a graph $A$. There are prices $Z_q,Z_D$ with expected exponential sum $O_\eta(M_\eta)$ for a sufficiently small positive exponent, satisfying the following simultaneous bounds.

* Use a rank read of at most $b$ changes on the incident or immediately opposite wall, or travel horizontally over $b$ original columns to a target piece $D'$ containing the specified first row. Set $A_b=2+b$, adding $a_{D'}$ in the horizontal case. Then $x_H\le Z_q+C\log A_b$ and $x_H+\omega(\gamma_H)\le9|G(A)|+Z_q+C\log A_b$.
* The opposite-end read of 852 costs $Z_D+C\log(2+b)$.
* On a family of wall intervals with bounded overlap by cell, run, side and orientation, each endpoint given by a record there, the expected exponential sum for $x_H$ is $O_\eta(M_\eta)$.

For the first two claims use scales $2^i\le a(q)<2^{i+1}$ or the corresponding $a_D$, and $2^j\le A_b<2^{j+1}$ or $2+b$. Expected start count at scale $i$ is $O(M_\eta 2^{-\eta i})$. In the large table first designate a violating use per start and scale. By 861 the smaller table has at most $C L_0 2^{C(i+j)}$ candidates. For the opposite-end read use the paired record and walk from its other end. In a horizontal read the reached fold and the starting fold give both corners on the requested wall. Retain the actual extreme columns of the tested rectangle as well.

Apply Corollary 2 of 801 in both directions and the fixed chord test of 806 for $p$ times the actual nontrue count minus eight times the pure mark count. The chord marks belong to $G(A)$ by Lemma 1 of 806. Adjusting constants gives conditional tails $C e^{-c_0 u}$ for the excesses. A fixed read identifies boundedly many actual starts and a paired record identifies the entire interval on its side. Count successes and divide by the retention lower bound to obtain expected violation count at most $CN2^{C(i+j)}e^{-c_0u}$.

Substitute $u=z+C'(1+i+j)$ and sum in $j$. After deducting $C''\log A_b$ or $C''\log(2+b)$ the maximum positive excess at scale $i$ has some exponential sum bounded in expectation by $C M_\eta 2^{C_1 i}$. Apply Hölder with the expected start count, using a fraction $\theta<\eta/(\eta+C_1)$ of this exponent, then sum in $i$.

For the third claim take the larger endpoint scale. Each endpoint has bounded use. List the single-corner candidates through $2^{i+1}$ with their actual wall axes. Expected table size is $O(N2^{Ci})$. On each axis the successful intervals have bounded overlap by 852. At most $CT/k$ successes contain more than $k$ items in a table of length $T$. Try the other $CTk^2$ candidate pairs by 801. With $k=\lceil e^{u/64}\rceil$ the expected count at scale $i$ with $x_H\ge u$ is at most $CN2^{Ci}e^{-c_1u}$. Reduce the exponent as before. One can also include $\log(2+a_D)$ in the piece price by taking a smaller exponent. $\square$
