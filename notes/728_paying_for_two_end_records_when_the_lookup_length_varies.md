# 728　两端的查找长度可以不定，只须控制没有找到的总列数

2026-12-19 · [English proof](#english) · [整列保留](633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#keep) · [有序表](634_reading_sampled_records_with_unknown_gaps_in_sorted_lists.md#proof) · [弦名单](726_two_unpaired_end_lists_normalize_the_objective_on_each_interval.md#main) · [同墙读取](727_normalized_directional_prices_from_two_readings_on_the_same_wall.md#proof)

<a id="main"></a>

## 1　一个可变长度的充分条件

仍取 727 的原长列 $D$ 和指定红侧 $w$。采用该侧的方向和无原子斜率测度，内部折线 $y$ 的权为
$$
      \sigma^*_D(y)=
      \frac{\nu(I_y)}{\sum_{z\ {\rm 内部}}\nu(I_z)}
$$
（分母为零时全取零）。重数按原列和所用侧计，允许常数种读法。要给这些权乘上 723 的全价 $e^{cF_D(y)}$。

在固定 $A,S$ 后，把 $B$ 减半得 $B_0$。给定大样本，为每个 $D$ 指定有界个应保留的支撑，含两头的真定义对。保留成功时，用两份样本可以给出一个整数 $k_D\ge1$。它可以用到后一次的恢复结果。要求

1. 对每个 $k\ge1$，**只用小样本**可列一张 727 的表，期望长度至多 $Ck^\alpha N$，$N=r^2+mp^3$。表项给侧支撑线、岸和端线的真定义对。
2. 每条成功列在 $k\ge k_D$ 时，两头均有用同一指定侧的表项。对某个 $\beta>0$，
$$
          \mathbb E\#\{D:\text{成功且 }k_D>k\}
                           \le Ck^{-\beta}N.                      \tag{1}
$$

允许把成功定义为保留条件以外还满足若干要求，但要保证对每个 $(D,y)$，给定大样本后成功且另保住 $y$ 两张支撑的概率有统一正下界。

**定理 1。** 在上述条件下，有
$$
      \boxed{\displaystyle\mathbb E\sum_{D,y}
                  \sigma^*_D(y)e^{c F_D(y)}=O(N).}                \tag{2}
$$
指数常数可以依赖于 $\alpha,\beta$ 和保留率。这里 $k_D$ 按整条列取一次。

<a id="proof"></a>

## 2　先恢复真面，再恢复纯标记

先只取 $F_D$ 中的纯标记交数和纯标记负号名单，记其和为 $G_D(y)$。令 $R_j$ 为成功、保住 $y$ 两张支撑且 $2^{j-1}<k_D\le2^j$ 的 $(D,y)$，$j\ge0$。以 $M_j$ 记这批记录的权和。因为每列总权至多一，
$$
                  \mathbb E M_j=O(N2^{-\beta j}).
$$
第零档用原始列数即可。对表长用 $k=2^j$，则
$$
        \mathbb E\sum_{R_j}\sigma^*_D(y)e^{c_0G_D(y)}
                      \le C N2^{\alpha j}.                       \tag{3}
$$

为说明删样顺序，(3) 只对实际成功的记录求和。在这张给定小表上用 727 第 2 节的固定平面格和 726 的上确界。即使只取第 $j$ 档，成功的三个顶点仍在一条上链上。两头给出归一化的分母，内部真折点给出分子，大小表相同。真实格、排和入射给出的重数上界没有变。条件于小表的弦费和从内部点起步的整段费可按表长支付。另用原始端价的可求和指数矩，按每列总权至多一支付。可在每档重复用一次这个 $O(N)$ 界。(3) 不把“恰在此档”用作条件概率的条件。

取 $0<\gamma<1$ 且 $\gamma\alpha<(1-\gamma)\beta$。在样本和记录的联合加权测度上用 Hölder 不等式，
$$
  \mathbb E\sum_{R_j}\sigma^*_D(y)e^{\gamma c_0G_D(y)}
      \le (\mathbb E M_j)^{1-\gamma}(CN2^{\alpha j})^\gamma .
$$
右端可求和。给定大样本，对每个 $(D,y)$ 以保留概率下界转回去，就有纯标记版的 (2)。

现在固定 $A,B$，减半纯标记。按 633 的至多九列之并和 727 第 2 节末段，真实的侧、单位次序、首末片以及所用测度都可保留。**不再需要 $k_D$。** 每个候选并各试两条红侧及朝向，按自身各内部位置给权，总权有常数界。723 第 3 节把纯标记数变成原输入的计数，得到 (2)。$\square$

允许固定半径的初次截短后再作归一化。给每种可能的截短保留所经常数张支撑，按 727 在上链上向内读到新端。所有可选版本一起列，(1) 只多常数倍。

<a id="axis"></a>

## 3　成批传递两头，无须列举两两配对

下述条件可用来取得 $\alpha=\beta=1$。小表上有若干有序轴，每个非空位置 $i$ 放 $m_i$ 份读法，$\mathbb E\sum m_i=O(N)$。每份都是一个蓝端在某条红侧的读法。每个位置的侧支撑及岸由该位置唯一指定，允许有限个副本。已知端线的定义对时，可以把它报到另一位置指定的侧。实际使用时需在该侧得到原列端点，未使用的尝试不需要全都有效。

同位置可直接给出两头的列不用另算。余下成功列各从同轴的两个不同位置读到两头。要求

* 对每一对 $i,j$，共同使用它们的成功列数至多 $C\min(m_i,m_j)$；
* 对固定的两样本，将相同位置对合为一段以后，各轴上闭段覆盖重数至多常数。

置
$$
               M_{ij}=\sum_{\ell\in[i,j]}m_\ell,\qquad
           k_D=\left\lceil M_{ij}/\min(m_i,m_j)\right\rceil
$$
（交换端点使 $i<j$）。则所有成功列的 $k_D$ 之和为 $O(\sum m_i)$，由两项要求直接相乘求和。故有 (1)。另一方面，在第 $k$ 张表中互报每对满足 $M_{ij}\le k\min(m_i,m_j)$ 的位置。把 $j$ 的全部定义对送到 $i$ 的指定侧，反向也送一次。对固定 $i$，任一方向最远抵达位置以内的总质量至多 $km_i$，故接收总数至多 $2km_i$。原表加全部互报的长度至多 $(1+2k)\sum m_i$。

因此，两头分别来自两岸时可以在任一岸用 (2)。这一计数把同一位置上的许多端点一起传送。若先列两位置间的端点笛卡尔积，即使两个位置相邻也可能超支。

<a id="english"></a>

## English proof

For a specified red side of each original long column, take the slope weights of 727 normalized by the full internal mass, using zero when this mass vanishes. Write them as $\sigma^*_D(y)$. Thin $B$ to $B_0$ as in 723. Suppose there is a success event for each column with an integer cost $k_D\ge1$ on success. Conditional on the large sample, success together with retaining the two supports of any given internal fold has probability bounded below. On success both terminal support pairs are retained.

Assume that for each $k\ge1$ a list determined solely by the pilot has expected size $O(k^\alpha N)$ and gives both terminal readings on the specified side whenever $k_D\le k$. Assume also that the expected number of successful columns with $k_D>k$ is $O(k^{-\beta}N)$, where $\beta>0$.

**Claim.** The estimate $\mathbb E\sum_{D,y}\sigma^*_D(y)e^{cF_D(y)}=O(N)$ holds for all these columns. The cost may depend on both samples.

First retain only the ghost contributions $G_D(y)$ to the contact and negative lists. In class $j\ge0$ keep successful records with the internal supports retained and $2^{j-1}<k_D\le2^j$. Their expected mass is $O(N2^{-\beta j})$ by the unit budget per column, using the original column count for $j=0$. Their expected mass weighted by $e^{c_0G_D(y)}$ is at most $CN2^{\alpha j}$ by the pilot list at $2^j$. Indeed the three vertices in 727 have the same two terminal slopes and internal objective interval, with the same bounded multiplicities. Apply the supremum in 726 and the two runs on the internal intersection segment given the pilot. The original endpoint prices cost $O(N)$ in each class. No conditioning on membership in the class is used.

Hölder's inequality on the joint weighted space gives the bound $CN2^{j(\gamma\alpha-(1-\gamma)\beta)}$ with exponent $\gamma c_0$, for $0<\gamma<1$. Choose $\gamma$ small enough to make the series summable. Transfer by the conditional retention probability. Hold the true faces fixed and thin the ghosts. Use 633 to preserve a union of at most nine columns, list both sides and orientations, and normalize each candidate by its own slope span. Each candidate has bounded total weight. Apply the last part of 723 as in 727. This step never needs the cost. Bounded initial trims are included by retaining the intervening supports and reading the new ends along the pilot chain.

**Batched transmission.** Consider ordered lists of positions, each with a specified side and $m_i>0$ terminal records, of total expected size $O(N)$. A record can report its support pair to the side at a different position. Suppose each successful column needing transmission uses two positions on the same list. Suppose each pair $i<j$ serves $O(\min(m_i,m_j))$ such columns and that after identifying equal pairs their closed intervals have bounded multiplicity. Put $M_{ij}=\sum_{i\le l\le j}m_l$ and $k_D=\lceil M_{ij}/\min(m_i,m_j)\rceil$. The sum of the costs on success is $O(\sum m_i)$ by bounded multiplicity. In list $k$ exchange all records between positions with $M_{ij}\le k\min(m_i,m_j)$. For any receiving position $i$, the entire mass up to the farthest sender in each direction is at most $km_i$. The total list size including the original entries is at most $(1+2k)\sum m_i$. This gives both hypotheses with $\alpha=\beta=1$, for either receiving side. $\square$
