# 1127　只保留高度受宽度限制的实际交对

2026-12-23 UTC · [两份分段](1116_two_independent_partitions_of_the_same_roof_and_their_cheaper_common_part.md#facets) · [实际原端](1119_charging_an_actual_pair_endpoint_even_inside_overlapping_ancestral_caps.md#main) · [红侧退出](1120_a_reduction_to_repeated_red_exits_of_pairs_with_many_observers.md#main) · [梯形](1125_a_linear_sum_of_squares_for_pairs_below_any_spliced_roof.md#side) · [外侧价格](1126_the_actual_exterior_prices_of_all_internal_blue_lines_over_every_insertion.md#main) · [English proof](#english)

<a id="main"></a>

## 1　不改变原来的插入次序

按 1126 记 $B$。一次蓝并取 $D_B^\circ=\{V_B<z<F_B\}$，$F_B$ 是红拆以后、蓝并以前的叶图。一次红拆的每只孩子取 $D_B^\circ=\{V_B<z<V_{\rm old}\}$，均在投影开部内。$I_B$ 计进入 $D_B^\circ$ 的实际非真交对，每对至多一次，权为 $\mu_i\mu_j$。两只红拆孩子分计。

对 $W=2^i$ 置
$$
                       H_i=\left\lceil
                           \frac{A(1+i)^2}{W}\right\rceil .
$$
在 $\mathscr B_W$ 内将 $B$ 的原行按相邻次序分成不超过 $H_i$ 行的段 $J$。不要求与蓝并原叶对齐。按 1125 取图 $G_B$。令 $I'_B$ 只数在 $D_B^\circ$ 内有一点**严格高于** $G_B$ 的实际交对，仍然每对在 $B$ 中只计一次。

**定理 1。** 每只 $B$ 可选一份这样的分段，使
$$
 \boxed{\displaystyle
      0\le\mathbb E\sum_B (I_B-I'_B)\le C N.}                     \tag{1}
$$
事实上，在每只 $B$ 中独立等概率选一个模 $H_i$ 的剩余类，只在编号属于这类的内部蓝线上切，(1) 在加入这些随机选择的期望下成立。对每个保留的开命中，有
$$
             2\le h(J)\le H_i,\qquad
             w\,h(J)<4 A(1+i)^2.                               \tag{2}
$$
后式的 $w$ 仍为母操作宽度。对同一对和同一 $B$，有命中的 $J$ 至多两只。因此可把余项改用每段分别计数，至多损失因子二。

<a id="proof"></a>

## 2　各档只花一个可求和的比例

切到的内部蓝线集为 $\Lambda_B$。不切时 $G_B=V_B$，无损失。若切过，则按 1125，
$$
 I_B-I'_B
 \le E(Y_B)+
    C\left({\bf1}_{\{\Lambda_B\ne\varnothing\}}(x_B^2+d_B^2)
                  +\sum_{\lambda\in\Lambda_B}P_{B\lambda}^2\right).
                                                                 \tag{3}
$$
若只在 $G_B$ 上碰到，直接付顶图名单，仍由 1125 式 (1) 支付。实际开交段在 $G_B$ 下方的任一点均在 $[V_B,G_B]^\circ$ 中。实际原端和入边平方在所有 $B$ 间的总期望分别用 1119 和 1114，均为 $O(N)$。

每道内线入选的条件概率是 $1/H_i$。用 1126，得到
$$
 \mathbb E\sum_{B\in\mathscr B_W}
                  \sum_{\lambda\in\Lambda_B}(1+P_{B\lambda}^2)
        \le C\,\frac{X_0}{W H_i}
        \le C\,\frac{N}{(1+i)^2}.                              \tag{4}
$$
这里 $X_0=r^2 A$。有过切分的块数期望也有同一上界。与 1126 的第一式合用，在该档把 $d_B$ 于 $C_0[1+\log(2+i)]$ 截断，取 $C_0$ 足够大。小项按块数，大项用指数矩。因此
$$
 \mathbb E\sum_{B\in\mathscr B_W:\,\Lambda_B\ne\varnothing}
                                  d_B^2
           \le C N\,\frac{[1+\log(2+i)]^2}{(1+i)^2}.
$$
各项合计给出 (1)。给定几何和次序，逐块选择损失最少的剩余类即可去掉附加随机性。无需保存这种选择在删样下的可恢复性。

<a id="windows"></a>

## 3　保留原操作的上图

$D_B^\circ$ 的上界是凹的，且不高于 $U$。沿实际交段，严格低于它的部分是一个区间。删掉不高于凹图 $G_B$ 的一个区间，余下至多两段。由于新分界上 $G_B=U$，任一开分支只在一只 $J$ 中。当 $h(J)=1$ 时 $V_J=U$，不可能严格高于 $G_B$。故保留者要求 $A(1+i)^2/W>1$。再用 $w<2W$ 得 (2)。这一论证同时包括红拆，未把旧图放在新图以下。

还可固定非负时刻区间、筛选一部分操作或只数任意一批实际交对。总损失仍不超过 (3) 的总和。若逐步选择剩余类，应按所有对先选，再取子表。用 1120 的定义时先在原操作中固定交段见证，再决定切分。对每一份被丢掉的见证，仍可用 (3) 计一次。本结论对这种预选点也成立，选择剩余类时相应改成最少丢点。$\square$

<a id="scope"></a>

## 4　高度和间隔的差别

这里没有要求一个实际交段的全部长度都在短段中。譬如一条交段可以穿过很多不同的 $B$，每次只有一个命中点落在相应的 $J$ 上方。即使每个 $J$ 的格数只有 (2) 的量级，它们仍可能分别来自同一张很长的原行。按 $J$ 寻找见证以后，不能把 1075 的整对分数幂重新分给每个 $J$。

<a id="english"></a>

## English proof

Use a uniformly random residue class modulo $H_i$ in each block and cut only at dividers with that residue. A pair lost from the original operation has a witness at or below the spliced graph, so (3) follows from Note 1125. Physical endpoints and rim squares have a global linear budget in $N$. The expected number of selected dividers and their squared prices in a band are $O(N/(1+i)^2)$. Only a block with a selected divider needs to pay its original bottom price. Truncating that price at a sufficiently large multiple of $1+\log(2+i)$ gives a convergent series.

The old upper graph is concave for both kinds of operations. Along any actual intersection segment, deleting the portion at or below the new graph leaves at most two intervals. Neither crosses a new divider or visits a one-row piece. This gives (2). The same loss bound holds for one previously selected witness per pair in each block. No resampling of the original geometry is needed.
