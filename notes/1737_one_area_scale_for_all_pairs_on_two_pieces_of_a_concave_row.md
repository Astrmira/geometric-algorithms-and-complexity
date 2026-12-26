# 1737　凹行两段内的所有点对共用一个面积尺度

2026-12-26 UTC · 手册第 2 问 · [前一项面积读数](1715_a_power_saving_for_projective_integer_images_without_a_horizontal_span_bound.md#main) · [有限核验](../experiments/handbook_20261223/concave_turns_and_area_progressions.py) · [English proof](#english)

<a id="main"></a>

此前的两次读数允许同一行的不同移位对应不同整数 $A$。下面选出许多起点，使每个起点在该行只需一个 $A$，并且两个不同移位的和也能读出。先不要求整向量表示。

## 1　输入和结论

在 [1726 定理 2](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#main) 的有序严格凹行表中任取 $m^{4-o(1)}$ 个指定关联。用二进对数，以 $\lessapprox$ 吸收一致的 $m^{o(1)}$ 因子。对各点任给非零实数 $d_p$，令
$$
 V\ge\log_2(32m),\qquad n=m/V,\qquad g(p)=\lfloor\log_2|d_p|/V\rfloor .
$$
设 $n\ge m^\eta$ 且组号 $g$ 不超过 $m^{1-\eta}$ 种，$\eta>0$ 固定。在原坐标中记 $D(p,u,v)=|\det((p,1),(u,1),(v,1))|$，置
$$
 \mathcal M_p=
 \{\lfloor\log_2(|d_ud_v|D(p,u,v))/V\rfloor:D(p,u,v)>0\}
                 +([-8,8]\cap\mathbb Z).
$$
读数可以用全部可用输入点。记 $P_p$ 为 $\mathcal M_p$ 中有序三项等差数列数，允许公差为零。

**定理 1。** 有 $m^{3-o(1)}$ 个不同起点 $p$ 各满足 $P_p\gtrapprox n$。更具体地，可固定 $b,t$ 满足 $b$ 不超过组号总数，$\sqrt b\lessapprox t\lessapprox b$。对每个这样的 $p$ 有 $\gtrapprox n$ 个互异整数 $A$，各来自经过它的一行。每个 $A$ 有两个移位集 $S_A^1,S_A^2$，大小均为 $\gtrapprox t$，并可取相同大小。记 $S_A$ 为并集，它们都取自至多 $b$ 个组号减去 $g(p)$。平移 $\mathcal M_p$ 一次得到 $M_p$，平移量与 $A$ 无关，有
$$
             A+S_A\subset M_p,\qquad A+S_A+S_A\subset M_p .         \tag{1}
$$
第二式允许同一项重复。两段各自对应行内一组横坐标，彼此和到起点的距离均至少 $m^{-o(1)}$。每个移位在相应段内有至少两个不同点。$t$ 至少为 $m$ 的固定正幂时两集可取不交。

## 2　只比较左右两段的斜率下降量

在共用仿射坐标中，行内横距超过 $1/m$，横跨至多一。取任一保留了 $a=m^{1-o(1)}$ 项的严格凹行，顺次写作 $(x_i,y_i)$。以下分数秩按向下取整，段 $(\alpha,\beta]$ 指 $\alpha a<i\le\beta a$。令
$$
 s_i=(y_{i+1}-y_i)/(x_{i+1}-x_i),\qquad \omega_i=s_{i-1}-s_i>0\quad (1<i<a).
$$
允许反向读行并同时把 $x$ 变号。为免奇偶边界，先截掉至多十五项使 $a$ 被十六整除。可选择方向使
$$
            \sum_{a/4\le i\le a/2}\omega_i
               \ \ge\ \sum_{a/2<i\le3a/4}\omega_i .                \tag{2}
$$
确实，若原方向失败，原右段反向对应 $a/4+1$ 到 $a/2$，反向右段对应原 $a/4+1$ 到 $a/2$。

对前八分之一内的起点 $p$（以下也用点名表示其序号），令
$$
              \sigma_p=\sum_{p<i\le a/2}\omega_i .
$$
若 $p<j<k$，$a/2<k\le3a/4$，则共用坐标中的行列式满足
$$
             m^{-2}\sigma_p\le D_{\rm new}(p,j,k)\le2\sigma_p .    \tag{3}
$$
为证此式，在该行上将 $y$ 写成一个仿射函数减去 $\sum_i\omega_i(x-x_i)_+$。对 $p<i<k$，$\omega_i$ 在绝对行列式中的系数是
$$
       (x_{\min(i,j)}-x_p)(x_k-x_{\max(i,j)}) .
$$
其他项贡献为零。系数介于 $m^{-2}$ 与一之间，故 (2) 给出 (3)。若 $p<j<k\le a/2$，上界还可改为 $\sigma_p$。

## 3　读出整段的两两和

用 [1722 第 2 节](1722_incidence_counts_within_denominator_groups_and_projective_integer_images.md#main) 的两次二进分组。在后段保留 $m^{4-o(1)}$ 个关联，固定 $b$ 个总体点数同阶的组，每行每组不超过 $2m/t$ 项，$\sqrt b\lessapprox t\lessapprox b$。其中行组计数的线性项至多 $m^{3+o(1)}(1+b)=o(m^4/m^{o(1)})$，按假设仍可忽略。此处及下文若另删去一些关联，只要求还剩 $m^{4-o(1)}$ 个。

用 [1735 的前驱分块](1735_projective_integer_images_reach_the_dimension_exponent_23_over_113.md#main)，前驱数选充分大的 $m^{o(1)}$。可保留 $m^{4-o(1)}$ 个关联，每行长度 $a=m^{1-o(1)}$。对相应块的高度区间 $[h,H^*]$，每条仿射图像的竖向半宽 $h/16$ 带内只有 $o(a)$ 个保留项。每点每块至多 $m^{o(1)}$ 次，且同一模三余数的对数区间依次排列，内部不交。以第 2 节的方式截尾、定向。

前八分之一中，每组只舍去最后一项，仍有 $\gtrsim a$ 个起点 $p$ 有同段内的同组后继 $u$。在 $(1/4,3/8]$ 取一点到 $pu$ 的竖距超过 $h/16$，由第 2 节最后一句得 $\sigma_p\ge h/(16m)$。又由行内割线斜率范围不超过 $20H^*$，有 $\sigma_p\le20H^*$。

在 $(9/16,10/16]$ 和 $(11/16,12/16]$ 两段内分别丢弃单点组。各损失至多 $b=o(a)$ 项，故各有 $\gtrapprox t$ 组。以组号减 $g(p)$ 为移位。需要两集不交且组数趋于无穷时，先在第一段只取两段组数较小者的三分之一，再从第二段避开已取项选同样多组。行内间隙给出所称的横向分离。

现在有 $m^{3-o(1)}$ 个起点各入选 $m^{1-o(1)}$ 次。对每点取最频繁的模三余数，每块一行，贪心使块的对数区间相距超过 $20V$。由 1726，每点每个 $O(\log m)$ 的对数高度窗中至多 $m^{o(1)}$ 次。故每次最多跳过 $m^{o(1)}V$ 个块，包括至多一个伸出该窗右端的区间。取
$$
                        A=\lfloor\log_2\sigma_p/V\rfloor .
$$
这些 $A$ 两两不同。若 $\lambda$ 是由原坐标到共用坐标的仿射变换线性部分行列式的绝对值，取
$$
              M_p=\mathcal M_p+\lfloor\log_2\lambda/V\rfloor-2g(p).
$$
用 $u$ 和一个指定移位点，或用任意两个指定移位点，按横序排列后均适用 (3)。若移位相同就取该段内两个不同点。由 (3) 和 $V$ 的下界，取整误差连同坐标变换误差小于八档，即得 (1)。共同缩短移位集和行列表只损失 $m^{o(1)}$ 因子。

对 $Y\in S_A^1,Z\in S_A^2$，在 $M_p$ 内计数
$$
                    (A+2Y,\ A+Y+Z,\ A+2Z).                        \tag{4}
$$
给定三项和 $Y$ 就确定 $A,Z$，故重数至多 $b$。由平移不变性
$$
                    P_p\gtrapprox n t^2/b\gtrapprox n.             \tag{5}
$$
这证明定理。下一篇利用两段的空间分离进一步计数。

<a id="english"></a>

# One area scale for all pairs on two pieces of a concave row

Use any $m^{4-o(1)}$ designated flags in the ordered strictly concave table of [1726, Theorem 2](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#english). Write $\lessapprox$ for uniform $m^{o(1)}$ losses. Give each point an arbitrary nonzero real $d_p$, and put
$$
 V\ge\log_2(32m),\quad n=m/V,\quad g(p)=\lfloor\log_2|d_p|/V\rfloor.
$$
Assume $n\ge m^\eta$ and at most $m^{1-\eta}$ different group indices $g$ for some fixed $\eta>0$. In the original coordinates put $D(p,u,v)=|\det((p,1),(u,1),(v,1))|$ and
$$
 \mathcal M_p=
 \{\lfloor\log_2(|d_ud_v|D(p,u,v))/V\rfloor:D(p,u,v)>0\}
                 +([-8,8]\cap\mathbb Z).
$$
All available input points may be used. Let $P_p$ count ordered three-term arithmetic progressions in $\mathcal M_p$, including step zero.

**Theorem.** There are $m^{3-o(1)}$ different anchors $p$ each with $P_p\gtrapprox n$. More precisely, fix $b$ at most the number of group indices and $\sqrt b\lessapprox t\lessapprox b$ as below. At each of these anchors there are $\gtrapprox n$ distinct integers $A$, each from a row through it. Each has two sets $S_A^1,S_A^2$ of shifts of common size $\gtrapprox t$. All shifts belong to a common list of $b$ groups minus $g(p)$. Put $S_A=S_A^1\cup S_A^2$. For a translate $M_p$ of $\mathcal M_p$ independent of $A$,
$$
                A+S_A\subset M_p,\qquad A+S_A+S_A\subset M_p .
$$
Repetitions are allowed in the sum. The two sets are realized on two row pieces with abscissa separations from each other and from $p$ at least $m^{-o(1)}$, with at least two entries per selected group on its piece. If $t$ is at least a fixed positive power of $m$, the sets may be disjoint.

**Proof.** Use the two dyadic bins in [1722, Section 2](1722_incidence_counts_within_denominator_groups_and_projective_integer_images.md#english) on the later stage, retaining $m^{4-o(1)}$ flags. There are $b$ groups of comparable total population, each contributing at most $2m/t$ entries to each row. The incidence argument giving $\sqrt b\lessapprox t\lessapprox b$ still works since the linear terms are at most $m^{3+o(1)}(1+b)$. Further deletions with $m^{4-o(1)}$ flags left are allowed.

Use the predecessor blocks of [1735](1735_projective_integer_images_reach_the_dimension_exponent_23_over_113.md#english) with a sufficiently large subpower number of predecessors, still retaining $m^{4-o(1)}$ flags. All remaining row lengths $a$ are $m^{1-o(1)}$. For a row in a block with height interval $[h,H^*]$ every affine band of vertical half-width $h/16$ contains $o(a)$ entries. Each point occurs $m^{o(1)}$ times at most per block. Within a residue modulo three the log intervals are ordered with disjoint interiors.

Drop up to fifteen entries to make $16\mid a$. In the common chart list the row as $(x_i,y_i)$, $1\le i\le a$, and let $\omega_i$ be the drop in consecutive slopes at the interior vertex $i$. We may reverse the order with $x$ negated to obtain
$$
            \sum_{a/4\le i\le a/2}\omega_i\ge
                        \sum_{a/2<i\le3a/4}\omega_i.
$$
Indeed the reversal exchanges the two ranges with the left endpoint of the first omitted. For an anchor index $p\le a/8$ put $\sigma_p=\sum_{p<i\le a/2}\omega_i$. If $p<j<k$ with $a/2<k\le3a/4$, the absolute determinant in this chart satisfies
$$
                 m^{-2}\sigma_p\le D_{\rm new}(p,j,k)\le2\sigma_p .
$$
Subtracting $\sum_i\omega_i(x-x_i)_+$ from an affine function gives the row ordinates. Thus the coefficient of each $\omega_i$ for $p<i<k$ is $(x_{\min(i,j)}-x_p)(x_k-x_{\max(i,j)})$, between $m^{-2}$ and one by the chart bounds. Other coefficients vanish. For $p<j<k\le a/2$ the upper bound is $\sigma_p$.

All but at most $b$ entries of the first eighth have a later group mate $u$ there. For each such $p$ some entry in ranks $(a/4,3a/8]$ has vertical distance above $h/16$ from $pu$, giving $\sigma_p\ge h/(16m)$ by the last upper bound. The secant slope range gives $\sigma_p\le20H^*$. In each of the rank intervals $(9a/16,10a/16]$ and $(11a/16,12a/16]$ drop all singleton groups. Each loss is at most $b=o(a)$. Both have $\gtrapprox t$ remaining groups. When the smaller group count tends to infinity, choose a third of that smaller count on the first piece and avoid them in choosing as many on the second. Subtract $g(p)$ to obtain the shifts. The gaps give the stated separations.

There are $m^{3-o(1)}$ anchors each chosen $m^{1-o(1)}$ times. At each use a most frequent residue modulo three, one row per block and greedily take log intervals at distance greater than $20V$. By 1726 each $O(\log m)$ log height window has point multiplicities $m^{o(1)}$. Each step skips at most $m^{o(1)}V$ blocks including at most one interval extending past the window. This gives $\gtrapprox n$ different $A=\lfloor\log_2\sigma_p/V\rfloor$. If $\lambda$ is the absolute affine area multiplier from the original coordinates, use
$$
             M_p=\mathcal M_p+\lfloor\log_2\lambda/V\rfloor-2g(p).
$$
The determinant comparison applies to $u$ and any selected entry or to any two selected entries, taken in order. For a repeated shift take two different entries. Comparison and roundings together cost less than eight bins, giving both inclusions. Lists and shift sets may be shortened to common sizes with subpower losses.

For $Y\in S_A^1,Z\in S_A^2$ count $(A+2Y,A+Y+Z,A+2Z)$. The progression and $Y$ determine $A,Z$, so multiplicity is at most $b$. Translation invariance gives $P_p\gtrapprox nt^2/b\gtrapprox n$. $\square$
