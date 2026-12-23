# 957　不预设原边界配额，按三类缺陷计算整支撑补入的费用

2026-12-23 · [三态乘积](946_three_facet_states_and_a_product_at_every_chamber_corner.md#identity) · [不匹配的角](955_full_crossings_charged_to_interfaces_with_an_unmatched_corner.md#mismatch) · [先限制真实截面](956_mixed_corners_and_removable_pairs_in_actual_marked_sections.md#main) · [English proof](#english)

<a id="main"></a>

## 1　给定一份凸分割

固定 $d\ge2$。框、$T_i,H_i,m,p=r/n$ 和 $1/r$ 切割的代价 $\tau$ 同 930。给定一份凸多胞体分割 $\mathcal C$，不要求面相合，内部侧面只用集合 $\mathcal H$ 中的 $h$ 张支撑。$\mathcal H$ 与所有输入支撑及框壁的并删去同名项后简单，输入支撑互异。给每块 $C$ 一份 $\mathcal A_C$，包含所有实际开访客，可以多列，但每张所列支撑都须进 $C^\circ$。记 $L_J=\bigcap_{j\in J}H_j$，$L_\varnothing=\mathbb R^d$。

在细排列上使用 946 的三种侧面值。原块之间取 $D=1$，同一块内按本支撑是否在本块表中取 $A=p$ 或 $Z=0$。即便 $p=1$，状态 $A,D$ 仍有区别。以 $\Phi_p$ 记全部角乘积的和。另给 $\mathcal H$ 中若干实际输入支撑加上原片标记，指标集为 $B$，不标的支撑上记空集。写 $T(H)$ 为支撑 $H$ 的标记，$M_B$ 同 956。标记不改变状态或访客表。

以下三项只读原块及支撑。整个判据不需先控制每块进入的原边界数。

1. 对内部细排列顶点 $v$，若有一张过点支撑的入射原侧面状态不全相同，称为有变化。取所有 $2^d$ 个原室角乘积的最大值 $x(v)$。置
   $$
                         X=\sum_{v\ \text{有变化}} x(v).
   $$
2. 取 $C$ 及非空 $J\subseteq\mathcal A_C$，$|J|\le d$，要求 $L_J$ 进 $C^\circ$。若有某个 $j\in J$ 满足
   $$
                      C\cap L_J\cap T_j=\varnothing,                \tag{1}
   $$
   则给 $U$ 加 $p^{|J|}$，每组一次。使用恰好实际访客时，单标签不收费。
3. 取原来沿 $H$ 相邻的无序块对 $C,D$，令 $P=C\cap H$，$Q=D\cap H$。对 $J\subseteq\mathcal A_C\cap\mathcal A_D$，$0\le |J|\le d-1$，只在以下三个条件同时满足时给 $Y$ 加 $p^{|J|}$。
   * $L_J$ 遇到 $P,Q$ 相对内部的公共部分。
   * 两侧的闭截面相等，$P\cap L_J=Q\cap L_J$。
   * 这个共同截面不遇 $T(H)$。

**定理 1。** 取 $S_*=X+U+Y$，则
$$
 S_*\le O_d(\Phi_p),\qquad
 \tau\le O_d(\Phi_p),\qquad
 \boxed{\displaystyle
   \Phi_p\le O_d\big((1+h+r)^{d-1}+M_B+S_*\big).}                \tag{2}
$$
因此只要 $h=O_d(r)$ 且 $M_B=O_d(r^{d-1}+mp^d)$，达到手册预算的三态价格与三项缺陷和达到预算互为充分必要条件。这是针对给定分割及其补入方法的结论。允许任意非简单辅助支撑的原题仍看 947。

$U$ 可加宽为 $C\cap\bigcap_{j\in J}T_j=\varnothing$。$Y$ 的第三条件也可加宽为 $P\cap T(H)\cap\bigcap_{j\in J}T_j=\varnothing$。下述下界证明完全不使用这两项的缺交条件，故加宽后 (2) 仍成立。

<a id="upper"></a>

## 2　上界

碰框的顶点至少用一道外壁。对任一顶点，所有不在 $\mathcal H$ 或外壁中的紧支撑若有正价格，必须逐一作为 $A$ 出现。因此框上的角乘积和为 $O_d((1+h+np)^{d-1})$。内部有变化者的角乘积和至多 $2^d X$。

余下每点的每张支撑要么在所有方向都为 $D$，要么都为 $A$，要么都为 $Z$。带 $Z$ 的不计。设 $J$ 是全部 $A$ 的指标，$s=|J|$。代价为 $2^d p^s$。在 $L_J$ 内，余下 $d-s$ 个方向全是原块的壁。每个侧别给一块 $C$，其局部锥恰在这些方向固定符号，在 $J$ 的方向完全自由。各块均有 $J\subseteq\mathcal A_C$。

**有一张 $A$ 为虚。** 即某个 $j\in J$ 满足 $v\notin T_j$。像 955 §3 那样在 $H_j$ 上选一条将 $v$ 严格分离到标记外侧的仿射式 $\ell$。每张支撑只预设 $d$ 种，微扰保持所有候选的严格分离，并在所用全部正维截面的棱方向上非常数。将 $\ell$ 限到 $L_J$，取每条出棱朝增加的一侧，得到一块 $C$。$v$ 为 $C\cap L_J$ 的唯一最小点。截面进 $C^\circ$，且全避开 $T_j$，故 (1) 收到这一项。当 $s=d$ 时截面就是原块内点 $v$。给定 $C,J$，只须再选 $j$ 和一道式，重数有界。

**有一张 $D$ 为虚。** 在剩下的点中取一张过点的 $H$ 且 $v\notin T(H)$。在 $H$ 里作同样的分离，空标记只需一个一般式。将它限制到 $H\cap L_J$。取该截面中全增加的角，两侧得到 $C,D$ 及相匹配的侧面角，两个截面都以 $v$ 为唯一最小点。若 $d-s=1$，视零维侧面为一个点即可。两截面相等时以 $Y$ 支付，一对块及一个 $J$ 只需再指定常数种方向。

其余情况在 $L_J$ 内应用 955 引理 2。取 $w$ 为一边有角、另一边无角的共同点。不妨设在 $C\cap L_J$ 侧有角。过 $w$ 的 $s$ 张 $J$ 支撑和 $d-s$ 张紧壁构成一枚细排列顶点。在 $C$ 侧有原室角取值 $p^s$。这用到 $J\subseteq\mathcal A_C$，以及 $L_J$ 真正进入 $C^\circ$。其余紧壁均为 $D$。若在内部且状态全无变化，所有这些紧壁在 $D$ 块方向也会封闭，$D\cap L_J$ 同样有角，矛盾。故 $w$ 由 $X$ 或框上费用支付。每个 $w$ 只关联常数个块，$J$ 也只能从过点支撑中选，重数仍有界。

**全部真。** 各张 $D$ 都带非空标记且含 $v$。所有 $A$ 的原片也含 $v$。令这 $d$ 张输入的指标为 $E$，则 $E\setminus B\subseteq J$，$p^s\le p^{|E\setminus B|}$。每个 $E$ 至多给一个点。相加证明最后一个不等式。

<a id="lower"></a>

## 3　反向只用一个角

显然 $X\le\Phi_p$。对 $U$ 的每一项取 $C\cap L_J$ 任一顶点。它在 $C$ 一侧有一个细排列室角取值 $p^{|J|}$。同样对 $Y$ 的一项取 $P\cap L_J$ 任一顶点。在 $C$ 一侧仍得到这样的角。确实经过该点的紧壁数恰为 $d-|J|$，含 $H$，其余 $J$ 方向进入块内时均付 $p$。截面进入性在 $Y$ 的情形由 $L_J$ 进侧面相对内部且横截 $H$ 给出。每个顶点能指定的 $C,D,J$ 的种数有维数常数界。故 $U+Y=O_d(\Phi_p)$。由 946 给出 $\tau$ 的不等式。$\square$

## 4　区别与适用范围

* $s=d$ 的 $U$ 就是同一原块内的虚整支撑交点。$s=d-1$ 的 $Y$ 是一条公共交线恰好过一道无标记保护的共同墙。两项都不能从公式中直接丢掉。
* 一对完整侧面可以不相等。若两侧经某组共同访客切片才相等，$Y$ 只付相应的幂次。若切后仍不等，完整角的扫描会转到另一个有变化的点。只在一侧的访客不会直接形成此项。
* 这和 956 用的两组截面不同。956 在真实多胞体内计，预先限制边界访客。这里在整仿射包内取截面，访客逐块给定。二者都要求同一个大分割，不能分开挑最便宜的截面。
* $S_*$ 是非负系数、次数至多 $d$ 的多项式。固定状态取 $p=1$ 时仍按原来的状态区别 $D,A$。没有在 $p=1$ 时用数值是否相同来判断变化点。

<a id="english"></a>

## English proof

Use the three facet states of Note 946. Sum the largest incident corner product at each interior vertex where some support changes state. Add $p^{|J|}$ for each visiting set whose flat enters a block and misses at least one generating plate there. Across an interface use only visitors common to both blocks. Charge $p^{|J|}$ when the two facets have identical nonempty sections through their relative interiors and the section misses the mark. This gives $X,U,Y$.

Each term admits a corner of at least its weight, with bounded multiplicity. Conversely, consider an interior vertex with uniform states and positive weight. Restrict to the flat of its paid open directions $J$. All remaining directions are closed. For a missing paid plate, orient a separating linear functional so the vertex minimizes it on one block section. That section misses the plate. For a missing closed mark take the same minimum on two adjacent facet sections. Equal sections are charged once per pair, set and direction. Unequal sections yield a point where only one side has a corner by Note 955. The $J$ directions still have the correct prices there. This point is either on the frame or has a state change. All remaining vertices are genuine marked intersections with the prescribed weight. This proves (2) without a rim quota or a random choice of side.
