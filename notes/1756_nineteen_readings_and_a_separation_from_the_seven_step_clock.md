# 1756　十九个读数的平移表，与七步表在同一集合上相差任意倍

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [二次型的两个槽](1755_two_slots_in_the_quadratic_form_of_the_planar_weak_net_lower_bound.md#main) · [七步最大值](1747_an_unbounded_same_set_gain_for_the_two_parts_of_the_clock.md#main) · [整数与有理数核验](../experiments/handbook_20261223/quadratic_pair_and_nineteen_readings.py) · [English proof](#english)

<a id="main"></a>

## 1　位置表

在 1755 中令 $D_0=1,\ D_1=1-t$，取
$$
 R_0=P_0=1,\qquad G_0=(t^2+t^3)(1+t)-1\cdot t^2=t^3(2+t).
$$
两个乘积都从二次开始，相减从三次开始。主码为 $F=b+c+z-a+3\delta$，所需的全部读数如下。

| 槽 $x$ | 前段 $x+j\delta$ 的 $j$ | 后段 $x+j\delta-v$ 的 $j$ |
|---|---|---|
| $a,c$ | $0$ | $0,1$ |
| $b$ | $0,2,3$ | $0,1,2,4$ |
| $z$ | $0,1,2$ | $0,2,3$ |

对非空有限整数集 $D$，将前段放进 $D$，对给定主码 $f$ 求单条记录使后段也都在 $D$ 的平移数的最大值，记为 $u_D(f)$，空时为零。只需试 $\delta\in D-D$，由 $a-v,a+\delta-v$ 得到。输出都在 $3D-D$ 中，可用 $b+3\delta,z,c,a$。按 [1747 第 1 个判据](1747_an_unbounded_same_set_gain_for_the_two_parts_of_the_clock.md#main) 的直积与按频数分组，对于 $\beta>0$，本表有 $S_0 M_0^\beta>K_0^4$ 的实例当且仅当有 $D$ 满足
$$
                        \sum_f u_D(f)^\beta>|D|^4.                 \tag{1}
$$
取值集合并时常数改成十九。下文证明同集比较，尚未用 (1) 改进一般下界的分母幂。

## 2　与七步表的逐点和总矩比较

写 $n_D(f)$ 为 1747 的七步最大值。对每个固定 $\beta>0$，
$$
 \sup_{D,f}\frac{u_D(f)}{n_D(f)}=\infty,\qquad
 \sup_D\frac{\sum_f u_D(f)^\beta}{\sum_f n_D(f)^\beta}=\infty.      \tag{2}
$$
第一式只取分母非零者。取自由基 $a,b,c,z,d,v_1,\ldots,v_N$，令 $\delta=d$，$D$ 是这条记录所有前段位置与所有平移 $v_i$ 后的位置的并。于是 $|D|=8+11N$，$u_D(F)\ge N$。除 $d$ 外各坐标只取两个相邻整数中的值，故任何至少三项的等差数列都只能沿 $d$。固定其余坐标后至多有四项，七步表只能用零步长，故在所有输出上 $n_D$ 等于普通四列最大值。

考虑指定 $F$ 的任意普通拆法。看 $a,b,c,z$ 坐标，负项必在 $a$ 槽，三正项各用其余一槽。整体平移保持四个基向量的集合，只能保持各槽。看 $v_i$ 坐标块，称取值 $0,-v_i$ 为各层。负项和正项的层贡献相消，故或全在零层，或负项和恰一正项在同一非零层，余下两项在零层。

* 全在零层时，留在零层只能平移零，由 $a$ 槽可知。若整体进入别层，$d$ 系数共同增加 $s=0$ 或 $1$。$s=0$ 时，原 $b,z$ 系数只可分别属于 $\{0,2\},\{0,2\}$。$s=1$ 时只可分别属于 $\{0,3\},\{1,2\}$。都不能相加得到三。
* 两层并用时，层间非零有向差在这些层上唯一，故各层保持。负项只有两个位置，至多有两种平移。这个数能达到，取负项 $a-v_1$ 和正项 $c-v_1,b+2d,z+d$，全部再加 $d$ 仍可行。

故 $n_D(F)=2$。又十九读数表允许零步长，在这个 $D$ 上逐项有 $u_D\ge n_D$。取 $N\ge3$ 后总矩比严格大于一。两种表在直积上都逐坐标选择极大记录，因而总矩比在笛卡儿幂上乘方。可用一个整数线性型同时保留有限个相等与不等关系压回整数。具体地两表中任何有平移的记录，其步长是两位置之差，各槽基点来自 $D$，平移也来自 $D-D$。只需对这些候选的各式及主码同时保留区别。这证明 (2)。

## 3　什么时候十九个读数已最少

**限定范围。** 固定 $D_0=1,D_1=1-t,R_0=P_0=1$，允许任意有理 Laurent 多项式乘积和 $G_0$。令
$$
 J_x(s)=E_x\cap(L_x-s),\qquad s=0,1.
$$
若 $m=\nu G_0$ 属于 $J_b(s)+J_z(s)$，就能取这两个偏移与原 $a,c$，将所有平移改为 $v-s\delta$，在同一集合上实现普通四列。若 $m$ 避开两个和集，则总读数 $\sum_x(|E_x|+|L_x|)$ **至少十九**。第 1 节恰达此数，两个和集不含三已在第 2 节算出。

**证明。** 外面两槽各至少三个读数。对内部一槽，$U$ 的系数在 $L_x$ 以外不能变化，且在 $E_x$ 外为零。故一组基为
$$
            T_{i,j}=\sum_{i\le k<j}t^k ,
$$
其中 $i,j$ 是 $L_x$ 的相邻元素，$[i,j)\cap\mathbb Z\subseteq E_x$。可只留基所用的区间及端点，这样不会增加读数或和集。若乘积的一槽维数为一，提出该固定因子后，首项为两个区间起点之和，属于 $s=0$ 的和集。于是各槽至少两维，至少两处前段和三处后段。

若某槽恰五处，平移指数后它的基是 $1,t$，两个指数对 $s=0,1$ 都可用。另一槽每个基区间 $[i,j)$ 的贡献为 $(\alpha+\beta' t)T_{i,j}$。可能的首项在 $i,i+1,j$ 中。确实，在各区间开内部系数恒定，别的区间只可能在端点与它重叠。$i,i+1$ 用该区间的起点配 $0,1$，$j$ 用最后一项 $j-1$ 配 $1$，分别取 $s=0,1$ 即可。

若内部共不超过十二处，剩下只有各六处。若某槽前段恰两处，它含两个单项式，两者对两个 $s$ 都可用。另一槽的区间长度至多二，每个位置都是起点或末项，任何乘积支撑位置均可实现。最后两槽各为三处前段和三处后段，各有两个相邻区间，总长三。平移到从零开始后，两组起点是 $\{0,i\},\{0,j\}$，$i,j\in\{1,2\}$。若 $i\ne j$，四对首项互异。若 $i=j$，两个交叉乘积完全相同，去重后三个首项互异。因此首项总能用 $s=0$。这证明下界。$\square$

[有限核验](../experiments/handbook_20261223/quadratic_pair_and_nineteen_readings.py)另在端点零至四间对 289 对标准化区间基做有理消元，最少也是十九。$N=13$ 时有 151 个位置、1182 种指定主码的有序普通拆法，最大平移数是二，新记录有十三个平移。

<a id="english"></a>

# 1756　Nineteen readings and a separation from the seven-step clock

[Chinese proof](#main) · [Quadratic construction](1755_two_slots_in_the_quadratic_form_of_the_planar_weak_net_lower_bound.md#english) · [Seven-step maximum](1747_an_unbounded_same_set_gain_for_the_two_parts_of_the_clock.md#english)

Set $D_0=1,D_1=1-t,R_0=P_0=1$ and use
$$
      G_0=(t^2+t^3)(1+t)-1\cdot t^2=t^3(2+t).
$$
The output is $F=b+c+z-a+3\delta$. The entire input to the criterion of 1755 is

| slot $x$ | offsets of $x+j\delta$ | offsets of $x+j\delta-v$ |
|---|---|---|
| $a,c$ | $0$ | $0,1$ |
| $b$ | $0,2,3$ | $0,1,2,4$ |
| $z$ | $0,1,2$ | $0,2,3$ |

For a nonempty finite integer set $D$, let $u_D(f)$ be the largest number of translations keeping the second part in $D$ for a single record of output $f$ with the first part in $D$. Set the empty maximum to zero. A positive count forces $\delta\in D-D$ by the two translated readings at $a$. All outputs lie in $3D-D$ using $b+3\delta,z,c,a$. By the tensor power and type grouping proof of 1747, with union factor nineteen, a strict table $S_0 M_0^\beta>K_0^4$ exists for a fixed $\beta>0$ exactly when (1) holds for some $D$. The following separation has not improved the numerical exponent of the general lower bound.

**Separation.** For the seven-step maximum $n_D$ of 1747 both suprema in (2) are infinite for every fixed $\beta>0$, taking only nonzero denominators. Choose a free basis $a,b,c,z,d,v_1,\ldots,v_N$. Put $\delta=d$ and take the union $D$ of the first-part readings and the second-part readings with translations $v_i$. Then $|D|=8+11N$ and $u_D(F)\ge N$. Outside the $d$ coordinate every coordinate takes values among two consecutive integers. An arithmetic progression of length at least three can vary only along $d$. Such a fiber has at most four points, forcing a zero step for the seven-step rule. Thus $n_D$ equals the ordinary four-slot maximum for every output.

In any ordinary decomposition of $F$, the negative term has label $a$ and the three positive terms use $b,c,z$, by projection to these four coordinates. Translation preserves the four unit vectors as a set and hence individually. The remaining labels in the $v_i$ coordinates are the layers $0,-v_i$. Cancellation forces all terms into layer zero or puts the negative and exactly one positive term into the same nonzero layer and the rest into layer zero.

* In layer zero only the zero translation stays there by the negative slot. Moving all terms into another layer must increase the $d$ coordinate by $s=0$ or $1$. At $s=0$ the original $b,z$ offsets must be in $\{0,2\},\{0,2\}$. At $s=1$ they must be in $\{0,3\},\{1,2\}$. Neither gives sum three.
* With two layers the nonzero directed layer difference has a unique realization, fixing the layers. The negative slot permits at most two translations. Equality follows from $a-v_1$ and $c-v_1,b+2d,z+d$, which also admit adding $d$ to all four terms.

Thus $n_D(F)=2$. The zero step is allowed for the new rule, so $u_D\ge n_D$ on this example. Fix $N\ge3$ for a strict total moment gain. Both maxima multiply on Cartesian products by coordinatewise optimization, raising the moment ratio to arbitrary powers. An integer linear form preserves all relevant distinctions on these finite examples. For either rule a positive count puts the four base entries in $D$ and the step and translations in $D-D$. Preserve the equalities and inequalities among the readings and outputs of these finite candidate lists.

**Minimality within the stated class.** Keep $D_0=1,D_1=1-t,R_0=P_0=1$ and allow any sum of products as in 1755. For $s=0,1$ put $J_x(s)=E_x\cap(L_x-s)$. If $m=\nu G_0\in J_b(s)+J_z(s)$, use those two offsets with the original $a,c$ and replace every translation by $v-s\delta$ to obtain an ordinary four-slot record on the same set. Avoiding both sumsets requires at least nineteen readings, counting slots, parts and offsets separately. The example above attains this by the two sumset computations.

Indeed the two outer slots require at least six readings. In an inner slot the coefficient sequence of $U$ can change only on $L_x$ and is zero off $E_x$. A basis consists of the sums $T_{i,j}=\sum_{i\le k<j} t^k$ for consecutive $i,j$ of $L_x$ with the integer interval $[i,j)$ in $E_x$. Retain only the actual intervals and endpoints. This cannot enlarge the sumsets or the number of readings. With one slot of dimension one the fixed factor comes out and the least exponent is the sum of two starts. Thus both dimensions must be at least two and each slot costs at least two first-part and three second-part readings.

A slot of cost five has basis $1,t$ after translation, and both exponents work for both $s$. For the other slot, each interval contributes $(\alpha+\beta' t)T_{i,j}$. A first nonzero coefficient can occur only at $i,i+1,j$ for some interval since the coefficients are constant on each open interior and contributions overlap only at endpoints. The first two positions use the start and $0,1$ at $s=0$. The last uses $j-1$ and $1$ at $s=1$.

For total inner cost at most twelve the only remaining case has six readings in each slot. If one first part has two positions, both are monomials working for both shifts. Every interval in the other slot has length at most two, so each position is a start or a last term. This covers the entire product support. Otherwise both slots use three first-part and three second-part readings, giving two adjacent intervals of total length three each. Normalize the starts to $\{0,i\},\{0,j\}$ with $i,j\in\{1,2\}$. For $i\ne j$ all four least exponents differ. For $i=j$ the cross products coincide and the three distinct products have distinct least exponents. Thus $s=0$ works in both cases. $\square$

The [finite check](../experiments/handbook_20261223/quadratic_pair_and_nineteen_readings.py) performs rational elimination on 289 pairs of normalized interval bases with endpoints from zero to four. With $N=13$ it checks 151 positions and 1182 ordered ordinary decompositions of the specified output, giving a maximum of two translations against thirteen.
