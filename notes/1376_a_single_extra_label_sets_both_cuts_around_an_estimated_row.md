# 1376　一列选择两个门槛，读数的未知比例相消

2026-12-24 UTC · 手册第 2 问 · [块和与参考锥](1375_two_isolated_missing_rows_and_one_unknown_scale_in_a_block_sum.md#sum) · [末端读数](1374_one_parameter_saved_by_a_tangent_condition_at_a_terminal_double_gap.md#menu) · [English proof](#english)

<a id="main"></a>

## 1　只剩一个孤立缺口，一行没有预选区间

在 1375 的设置中有 $n$ 个可见行，其中一行 $i$ 的读数由 1372 或 1374 给出。这个特殊读数只在标号上与相应全维坐标相差一个固定因子及共同单位。吸收单位后，直接沿用 1375 的比较常数 $C$。其余行都有预选的相邻比值区间。全维中另有一个未读出的缺口。按照 1375 先指定一个单项，其余尽量配对。

双项块内的比值由标记自身给出。若切口的两行都普通，就用 1375 第 4 节。若只有一个块间切口与 $i$ 相邻，在该切口空档取一组，增加一个独立任选标号，用它的两行读数比值为门槛。该组前后各留一个固定参考组。实际邻行比值在组间增长超过 $H$ 倍，足以盖过 $C^2$ 的误差并夹住门槛。若该切口恰有缺口，即用两固定参考组内插。这列额外标号只控制门槛，不在正组合 1375 式 (2) 中单独加项。

<a id="two"></a>

## 2　两道门槛都涉及特殊读数

此时 $i$ 必为内侧的单项块。设
$$
          A=F_i/F_{i-1},\qquad B=F_{i+1}/F_i.
$$
两者在组间分别增长至少 $H$ 倍。它们的乘积近似两个普通读数之比，而且这两行在删去特殊读数后相邻。故可在两组中间预选其乘积的门槛 $M$，以前一组比值上界与后一组比值下界的几何平均给出。对中心切分前后一切列 $v$ 分别有
$$
               A(v)B(v)\le C^2M/\sqrt H,\qquad
               A(v)B(v)\ge M\sqrt H/C^2 .                            \tag{1}
$$

预留较早列 $p$ 和较晚列 $q$，都从固定列中选。中心切分在它们之间。前一块在 $p$ 以前，后一块在 $q$ 以后。两侧都留足许多空组。下面比较只用来证明存在一份合适的预选公式。

若 $M\le A(p)B(q)$，取下列组序，其中 $T$ 为任取的一列，$E$ 占用两组容纳第 $i$ 行的标记和参考，次序按原要求。$x_0,x_1$ 与 $y_0,y_1$ 都表示固定列。
$$
           p<x_0<T<x_1<E<y_0<\text{中心切分}<q<y_1 .
$$
任何相邻位置之间都可以插入空组，前后相邻的别块在这些位置以外。取
$$
      s_i=v_i(T)/v_{i-1}(T),\qquad s_{i+1}=M/s_i .
$$
第一道夹在 $A(x_0),A(x_1)$ 间。由 (1) 与 $A(T)<A(y_0)/H$，
$$
     s_{i+1}\ge M/(C^2 A(T))\ge H^{3/2}B(y_0)/C^4 ,
     \qquad s_{i+1}\le C^2 A(p)B(q)/A(T)\le C^2 B(q)/H .
$$
第二道也夹在 $B(y_0),B(y_1)$ 间。

若 $M>A(p)B(q)$，则取
$$
           x_0<p<\text{中心切分}<x_1<E<y_0<T<y_1<q .
$$
令 $s_{i+1}=v_{i+1}(T)/v_i(T)$ 和 $s_i=M/s_{i+1}$。后一道夹在 $B(y_0),B(y_1)$ 间。因 $T>x_1$ 及 $T<q$，
$$
        s_i\le C^2M/B(T)\le C^4 A(x_1)/H^{3/2},\qquad
        s_i\ge M/(C^2 B(T))\ge H A(p)/C^2.
$$
前一道夹在 $A(x_0),A(x_1)$ 间。

两种布局都给足 1375 所需的余量。若某一道跨过缺口，就以对应固定参考对作内插，另一道取已经算出的数值，内插时不再要求乘积等于 $M$。供 1375 式 (1) 使用的比较位置与这里的 $p,q$ 是两套选择，可分别预留。两种位置均不影响 1375 的齐次比较颜色。

<a id="price"></a>

## 3　计数

若指定单项在 $j$，标记数为 $1+\lceil j/2\rceil+\lceil(n-1-j)/2\rceil$。加上至多一个额外标号，总元数不超过
$$
                         \lceil n/2\rceil+2 .                        \tag{2}
$$
以 $d$ 为仿射维数，原投影有 $m=d-1$ 行。缺两行时，若二者不相邻，用 1375 式 (4) 得 $2+\lfloor d/2\rfloor$。若二者相邻，读出一行后 $n=d$，用本篇 (2)。两种情形统一得到 $b=\lceil d/2\rceil+2$。在 $d\ge8$ 时 $b\le d-2$，在 $d\ge10$ 时严格小于 $d-2$。每一元即使只决定门槛，也有正比例组中全部独立标号可选。每种布局有一批固定大小的参考列，所有元组的仿射结果都在这些列的同一个凸包中。$\square$

<a id="english"></a>

## English proof

After reading one of two consecutive missing rows there is a single gap among $n$ visible rows. The new reading, indexed by $i$, has no preselected interval bounds. Absorb its common unit into the actual row. Its pointwise factor is bounded by $C$. Make one singleton as required in 1375. Thresholds inside pairs come from their marks. A block cut with ordinary readings uses the preselected bounds. For a single remaining cut take an extra label from an intervening group and use its reading ratio, bracketed by two fixed references in distinct surrounding groups.

If both cuts at $i$ need values, it is an interior singleton. Put $A=F_i/F_{i-1}$, $B=F_{i+1}/F_i$. Their product is comparable to a ratio of adjacent ordinary readings after omitting $i$. Its preselected geometric mean threshold $M$ satisfies (1). Fix columns $p,q$ on opposite sides of the central split. All other blocks are outside the reserved window.

If $M\le A(p)B(q)$ take the first layout of Section 2 with one freely chosen label $T$ and two slots $E$ for the singleton in the required order. Set $s_i$ to the reading ratio at $T$ and $s_{i+1}=M/s_i$. The first lies between $A(x_0)$ and $A(x_1)$. The second is at least $H^{3/2}B(y_0)/C^4$ by (1) and $T<y_0$, and at most $C^2B(q)/H$ since $T>p$. It lies between $B(y_0)$ and $B(y_1)$. Otherwise use the second layout and take $s_{i+1}$ from $T$ and $s_i=M/s_{i+1}$. Then $H A(p)/C^2\le s_i\le C^4 A(x_1)/H^{3/2}$, while the other cut is directly bracketed. Leave extra positions for the comparison columns in 1375. For any cut containing the gap, interpolate there with the other cut fixed at the computed value. The product constraint is only used to find the thresholds.

Thus at most one extra label suffices. Including the marks gives at most $\lceil n/2\rceil+2$ arguments. For two missing rows in affine dimension $d$, the separated case costs $2+\lfloor d/2\rfloor$ by 1375, and the consecutive case after reading one row costs $\lceil d/2\rceil+2$ here. Every argument has independent choices from a positive-mass group. All outputs are in one fixed small convex hull. The maximum arity is at most $d-2$ for $d\ge8$ and strictly smaller for $d\ge10$. $\square$
