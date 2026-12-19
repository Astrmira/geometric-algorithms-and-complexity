# 698　在随机组界上按单位行检查整道侧层

2026-12-19 · [English proof](#english) · [列端](630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#main) · [边界凭据](673_weighted_records_for_boundaries_with_contained_columns.md#mass) · [超额](674_exponential_tail_for_the_excess_over_observed_contacts_at_weighted_anchors.md#main) · [翻向](692_replacing_the_positive_end_by_either_extreme_of_the_column.md#main)

<a id="main"></a>

## 1　只测会接到另一长列的部分

在 673 的路径上，对第 $j$ 道块间墙固定一岸 $i=i(j)\in\{j,j+1\}$。用这岸靠墙的原列 $D$。允许看完大样本再定岸。对两岸的每个公共行 $y$，记
$$
       W_{j,y}=\{(x,z): x\text{ 在 }D\text{ 的对应闭红单位上},
                                \ b_D(x)\le z\le U(x)\}.
$$
这里 $b_D$ 是 629 的整列底图。取组界时只看被 673 选中的内间隙，记成 $J$。允许预先有界截短。给任何这类闭集，$w$ 数实际碰到的非真面，$g$ 数其中的纯标记，$\omega=pw+g$。$p=r/n$，$N=r^2+mp^3$。

**引理 1。** 对所有所取路径合计，
$$
           \mathbb E\sum_{j\in J}\sum_{y\in I_j\cap I_{j+1}}
                 e^{c(p w(W_{j,y})-8g(W_{j,y}))_+}=O(N).        \tag{1}
$$
行区间的求和只取整数行号。单条墙上出现的测试次数没有固定上界。

**证明。** 固定真面，只将纯标记减半。用 673 的凭据表，在每项报告的那条候选列 $D$ 上列出每一条闭红单位和相应 $W$。单位上的真高度由真支撑给出，整列底弦由该候选列的两端给出。若原项质量为 $w_0$，每份单位记录给 $w_0/h_i$，小表总质量未变。这里 $h_i$ 对读法就是所报候选列高度。允许两岸分别列表。

给定大样本和减半结果，一次确切读法的期望使用数至多 $Cw_0/h_i$，因为一项只给有界多个实际间隙，用 673 式 (1)，且所报行已定。指定记录以统一正概率保留。按 673，也有
$$
    \mathbb E\bigg[\sum_{j\in J}|I_j\cap I_{j+1}|
                         \,\bigg|\,\text{大样本}\bigg]\le C\sum_j L_j=O(P).
$$
用 674 的无查找情形即可。为明确其重数假设，也可以把每个单位记录单独放在一条轴上，所有权至多一。$\square$

<a id="unit"></a>

## 2　每个单位只要试两条相邻折线

给定墙和所用岸。对端点 $f=y,y+1$，若 $a_i<f<b_i$，令
$$
          M_i(f)=B_{\rho_-}+B_{\rho_+}+\eta_i(f)
$$
用 692 的定义；在列端取 $M_i(f)=0$。记
$$
           C_D=1+\omega(V_D)+C'_{q_-}+C'_{q_+}
$$
含该侧两端的价格及原列四角图权。

**引理 2。** 不论这道墙是否选为组界，均有
$$
               g(W_{j,y})\le C\big(C_D+M_i(y)+M_i(y+1)\big).
                                                                    \tag{2}
$$

**证明。** 取一个实际接点，平面记为 $g_0$。已遇底弦者交给 $V_D$。否则接点严格高于底弦。若 $g_0$ 在整侧一头不高于真高度，从接点往这头走；因 $U-g_0$ 凹，一直不高于真高度，至迟在该头实际碰到底弦。这里用 629 的闭层避边。因此两极端都严格为正号。

在所给红单位上真高度仿射，故 $g_0-U$ 在 $y,y+1$ 中至少一处非正。这一处 $f$ 是内部折线。若取等，沿侧从接点到 $f$ 的路在层内，因为 $g_0$ 和底弦之差仿射且端点严格为正，故用该处真行图。若严格为负，往 $f$ 走时若先遇底弦也已付，否则在 $f$ 有实际负号点。往任一列端作两端真高度的短弦，在 $f$ 处平面低于短弦，在列端高于短弦。沿墙走到短弦以前始终不低于底弦、不高于短弦，故有实际交点。它在半列四角图上，应用 692 即得。$\square$

式 (2) 的两个 $M_i$ 都是**本岸**的。若某个邻行没有跨过本墙，它只会在其自身末端额外计一次。699–701 先分离整墙例外，再按实际重叠的行数计算其余费用。

<a id="english"></a>

## English proof

In the paths of Note 673 choose either incident block $i=i(j)$ at each internal block boundary $j$, using the large sample if desired. On its extreme original column $D$ let $W_{j,y}$ be the closed wall layer between the final chord $b_D$ and the true roof $U$ over the closed unit of each common row $y$. Let $J$ be the internal boundaries selected for grouping. Allow a preliminary bounded trim. For actual nonreal and ghost contacts $w,g$, respectively,
$$
      \mathbb E\sum_{j\in J}\sum_{y\in I_j\cap I_{j+1}}
                     e^{c(p w(W_{j,y})-8g(W_{j,y}))_+}=O(N).
$$
All row sums are over integer indices. Indeed, when thinning only ghosts, the ticket table of Note 673 gives a candidate column and hence both the true height on each unit and the column chord. Divide each record of mass $w_0$ among its $h_i$ units at $w_0/h_i$ each. This preserves total mass, allowing both sides. Each exact reading has conditional expected multiplicity at most $Cw_0/h_i$ by Note 673 since the row is specified. Retention has uniformly positive probability and the expected number of units given the large sample is at most $C\sum_j L_j=O(P)$. Apply Note 674 with no other lookups. Each unit record can be assigned its own axis since the masses are at most one.

For an interior endpoint $f$ of such a unit use $M_i(f)=B_{\rho_-}+B_{\rho_+}+\eta_i(f)$ from Note 692. At column extremes put $M_i(f)=0$. Set $C_D=1+\omega(V_D)+C'_{q_-}+C'_{q_+}$ for the two end records on this side. Deterministically,
$$
                   g(W_{j,y})\le C(C_D+M_i(y)+M_i(y+1)).
$$
To see this, take an actual contact and write $g_0$ for its plane. A hit on the bottom chord belongs to $V_D$. Otherwise the contact is strictly above that chord. If either column extreme has $g_0\le U$, follow the wall toward it. Concavity of $U-g_0$ keeps the plane below the roof until an actual hit on the chord, by closed-layer avoidance of marked edges. Thus both extremes are strictly positive.

The roof is affine on the unit, so one endpoint $f=y$ or $y+1$ has nonpositive sign. It is interior to the column. Walk toward $f$ within the layer, stopping if the bottom chord is hit. Equality at $f$ gives a true row contact. Otherwise one has an actual negative point at $f$. The shorter chord from the true height at $f$ to either column extreme crosses this plane. Until crossing, the walk stays above the bottom chord and below the shorter chord, so the hit is actual. It belongs to the graph on that half column. Apply Note 692. Both neighboring rows are taken on the chosen side, even when one of them ends there.
