# 701　三维切割允许同一行经过任意多组，也允许任意大跳幅

2026-12-19 · [English proof](#english) · [两端退回](692_replacing_the_positive_end_by_either_extreme_of_the_column.md#main) · [紧凑操作](693_only_one_turning_charge_per_stopping_block.md#charge) · [合批体](694_one_nested_list_for_each_new_row_of_a_moving_base.md#cost) · [原条件](697_sharp_cuttings_with_high_excursions_and_a_choice_of_either_end.md#main) · [整墙](700_two_endpoints_pay_for_all_mixed_pairs_across_a_tall_seam.md#wall)

<a id="main"></a>

## 1　由逐行上限改为总和

沿用 697 的路径及允许的初次有界截短。记 $P$ 为边界小边总数，$N=r^2+mp^3,\ p=r/n$。每个相邻不同块的间隙上写
$$
 L_j=1+|a_{j+1}-a_j|+|b_{j+1}-b_j|,\qquad
 \nu_j=\min(1,L_j/\min(h_j,h_{j+1})),\qquad K_j=I_j\cap I_{j+1}.
$$
$I_i=[a_i,b_i)$，$h_i=b_i-a_i$。按实际极大行 $\rho$，写
$$
 D_\rho=\sum_{i:\rho\ \text{经过}\ i}1/h_i,\qquad
 T_\rho=\sum_{j:\rho\ \text{经过间隙}\ j}\nu_j .
$$
一行断开后重现应另算。对严格内部的 $f$，$\eta_i(f)$ 为 692 式 (1) 向上下两端中任选一头的最少退回量。定义
$$
 \begin{aligned}
 \mathcal A&=\sum_i h_i^{-1}\sum_{a_i<f<b_i}\eta_i(f)^3,\\
 \mathcal F&=\sum_j \nu_j
       \min_{i\in\{j,j+1\}}
          \sum_{\substack{f\in\overline K_j\\a_i<f<b_i}}\eta_i(f)^2,\\
 \mathcal H&=\sum_\rho
     \big[D_\rho\log^3(2+D_\rho)+(1+T_\rho)\log^2(2+T_\rho)\big].
 \end{aligned}                                                       \tag{1}
$$
$\overline K_j$ 包括重叠部分的两道端线，$f$ 只取整点。

**定理 1。** 对任意所取路径合计，余层连同全部中间部分有期望规模
$$
 \boxed{\displaystyle O\left(N+\mathbb E[\mathcal A+\mathcal F+\mathcal H]\right)}
                                                                     \tag{2}
$$
的切割。开内部两两不交，避开标记集，且各遇原输入至多 $n/r$ 张。$\mathcal A$ 还可换成 697 式 (2) 的整组选线平均。

特别地，若每块的 $\eta_i$ 立方平均一致有界，且
$$
                   \sum_\rho T_\rho^2=O(P),                       \tag{3}
$$
则达到目标阶 $O(r^2+mp^3)$。最大 $T_\rho$ 可以无界。

<a id="sum"></a>

## 2　证明

每个间隙预取 (1) 中使墙项最小的一岸。按 673 分组，按 693 各批降面。用 700 式 (2) 对所选组界 $j\in J$ 求和。

* 同一原列每侧只供应一次全墙记录，所以 699 式 (1) 给所有 $R_D^4$ 的期望和 $O(N)$。单位余项 $Z_{j,y}^2$ 用 699 式 (2)。
* 698 的 $M_i(f)$ 对每道内线每墙最多出现两次，$\eta_i(f)^2$ 用所选岸及 $\Pr(j\in J)\le C\nu_j$，给出 $O(\mathbb E\mathcal F)$。
* 对同一实际行的 $B_\rho^2$，若行过墙，在这道墙上只出现常数次。若行不过墙，却以邻行身份出现，则墙在该行的一个末端。故给定大样本，每条行的期望重数至多 $C(1+T_\rho)$。用 692 式 (2) 和
$$
            (1+a)b^2\le C_c\big((1+a)\log^2(2+a)+e^{cb}\big)
$$
  得这一项的期望为 $O(N+\mathbb E\mathcal H)$。

所以 $\mathbb E\sum_{j\in J}Q_j=O(N+\mathbb E[\mathcal F+\mathcal H])$。695 式 (1) 和 700 式 (3) 付所有 $I_A$。对 693 的 $\mathcal E$，给定分组后一条指定线被一块使用的概率至多 $C/h_i$，故期望可用 $\mathcal A$，整组择优时直接用 697 式 (2)。693 的 $\mathcal D$ 已在 $\mathcal H$ 中。694 的 $A_\rho\le 1+T_\rho$，故其 $\mathcal R$ 亦由 $\mathcal H$ 支付。代入 694 式 (2) 得证。

若每块立方平均有界，$\mathcal A=O(P)$。平方平均也有界，而对任一岸 $\nu_j h_i\le2L_j$，故 $\mathcal F=O(\sum_j L_j)=O(P)$。因 $D_\rho\le 1+T_\rho$，每行对 $\mathcal H$ 的贡献至多 $C(1+T_\rho^2)$。行数为 $O(P)$，$\mathbb E P=O(N)$，得最后的结论。$\square$

<a id="family"></a>

## 3　靠少数行看不出的区别

取 $s\ge2$，共 $2s+1$ 块，从零编号。令
$$
 a_i=i,\qquad b_{2k}=8s\,2^k\quad(0\le k\le s),\qquad
 b_{2k+1}=32s\,2^k\quad(0\le k<s).
$$
下端递增，所有 $\eta_i(f)=0$。行 $2s$ 经过每块，各 $\nu_j=1$，故必经全部 $2s+1$ 组。上端向外的突起和间隙跳幅也都无界。另一方面将 $1+T_\rho$ 写成行经过的块数，展开平方，每对块的公共实际行数至多两者高度的较小值。于是
$$
       \sum_\rho (1+T_\rho)^2
        \le\sum_{i,l}\min(h_i,h_l)
        \le C s\sum_{k=0}^s (1+s-k)2^k=O(s2^s)=O(P).
$$
最后一步用末列高和末端外露。此族说明 (3) 可以严格弱于 697 的逐行条件。这里只比较整数区间条件。

在任意路径上，(2) 仍有三项待控制。比如全路反复伸缩而保留同一很宽的公共行带，会使许多行同时反复跨组。两端同时大幅受阻也会使 $\mathcal A$ 或 $\mathcal F$ 增大。上述估计没有将这些情形、任意分叉或环归入已解范围。

<a id="check"></a>

## 4　有限复算

[复算程序](../experiments/verify_seam_charges.py)用整点处高度 $-x^2$ 的线性插值作不等宽屋面，逐半平面精确裁线。450 道墙计入 134,325 对实际相交截段，其中 47,929 对混合，包含 2,296 对混合重合线。程序逐对核对 700 的端点覆盖，另验 101,628 次换弦、6,267 个点截段、24,644 份达到阈值的嵌套超额，以及 1,692 条短路径上的 16,105 条连通行。对第 3 节另验 $2\le s\le159$。这些计算不代替概率界或渐近证明。

<a id="english"></a>

## English proof

Use the paths and bounded initial trim of Note 697. Let $P$ count boundary units and $N=r^2+mp^3$, $p=r/n$. Write $I_i=[a_i,b_i)$, $h_i=b_i-a_i$,
$$
 L_j=1+|a_{j+1}-a_j|+|b_{j+1}-b_j|,\quad
 \nu_j=\min(1,L_j/\min(h_j,h_{j+1})),\quad K_j=I_j\cap I_{j+1}.
$$
On each actual maximal row $\rho$ let $D_\rho$ sum $1/h_i$ over its blocks and $T_\rho$ sum $\nu_j$ over its internal gaps. Disconnected occurrences count separately. With the two-ended losses of Note 692 put
$$
 \begin{aligned}
 \mathcal A&=\sum_i h_i^{-1}\sum_{a_i<f<b_i}\eta_i(f)^3,\\
 \mathcal F&=\sum_j \nu_j
       \min_{i\in\{j,j+1\}}
          \sum_{\substack{f\in\overline K_j\\a_i<f<b_i}}\eta_i(f)^2,\\
 \mathcal H&=\sum_\rho
     \big[D_\rho\log^3(2+D_\rho)+(1+T_\rho)\log^2(2+T_\rho)\big].
 \end{aligned}
$$
Fold positions are integral and the overlap includes both end folds. The remaining layers of the selected paths and the entire middle part admit a cutting of expected size
$$
                   O(N+\mathbb E[\mathcal A+\mathcal F+\mathcal H]).
$$
The interiors are disjoint, avoid the marks and meet at most $n/r$ inputs each. One can also replace $\mathcal A$ by the group average in (2) of Note 697.

Choose the side minimizing each wall term before grouping as in Note 673. Apply the batches of Note 693. In (2) of Note 700 each original column supplies at most one whole-wall price per side, so (1) of Note 699 pays all $R_D^4$ in expectation. Equation (2) there pays the unit remainders. Each interior fold contributes at most twice per wall to the $M_i$ terms of Note 698, so the squared losses cost $O(\mathbb E\mathcal F)$ by the selection probability bound $C\nu_j$. A row price $B_\rho^2$ occurs a bounded number of times per crossed wall or as a neighboring row at one of its own ends. Thus its expected multiplicity conditional on the large sample is at most $C(1+T_\rho)$. Using (2) of Note 692 and
$$
          (1+a)b^2\le C_c((1+a)\log^2(2+a)+e^{cb})
$$
gives expected total $O(N+\mathbb E\mathcal H)$ for these prices.

This bounds the sum of $Q_j$ over selected boundaries. Combine (1) of Note 695 and (3) of Note 700. The expectation of $\mathcal E$ of Note 693 is controlled by $\mathcal A$ since the conditional point probabilities are at most $C/h_i$ after grouping. Alternatively use the group choice of Note 697. The term $\mathcal D$ of Note 693 is in $\mathcal H$, which also pays $\mathcal R$ of Note 694 since $A_\rho\le1+T_\rho$. Apply (2) of Note 694.

If the mean cubed loss in every block is bounded, so is the mean squared loss. Then $\mathcal A=O(P)$ and $\mathcal F=O(P)$ since $\nu_j h_i\le2L_j$ on either side. As $D_\rho\le1+T_\rho$, each row costs at most $C(1+T_\rho^2)$ in $\mathcal H$. The number of rows is $O(P)$ with $\mathbb E P=O(N)$. Thus $\sum_\rho T_\rho^2=O(P)$ suffices for the sharp order.

For an example of the distinction between these integer conditions, take $s\ge2$ and blocks $0,\ldots,2s$ with
$$
 a_i=i,\quad b_{2k}=8s\,2^k\ (0\le k\le s),\quad
 b_{2k+1}=32s\,2^k\ (0\le k<s).
$$
All losses vanish by increasing lower ends. Every $\nu_j=1$, so row $2s$ meets all $2s+1$ groups. Upper protrusions and jumps are unbounded. Yet each pair of blocks shares at most the smaller height in actual rows. Expanding the square gives
$$
 \sum_\rho(1+T_\rho)^2\le\sum_{i,l}\min(h_i,h_l)
       \le C s\sum_{k=0}^s(1+s-k)2^k=O(s2^s)=O(P)
$$
by the exposed last end. The bound still has extra terms on general paths, including repeated changes across a wide common band or simultaneous large losses at both ends. Arbitrary branching and cycles remain outside this result.

The [exact check](../experiments/verify_seam_charges.py) clips segments against uneven piecewise linear roofs. It tests 134,325 intersecting pairs on 450 walls, including 47,929 mixed pairs with 2,296 coincident supporting lines among them. It also checks 101,628 chord switches, 6,267 point traces, 24,644 positive-threshold chain tests, 16,105 connected rows on 1,692 short paths, and the example for $2\le s\le159$. The probabilistic and asymptotic claims use the proofs above.
