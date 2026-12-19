# 766　无需重现实际截点，换一张独立的检测表

2026-12-19 · [English proof](#english) · [计数引理](763_a_geometric_reserve_for_the_first_observed_stop.md#main) · [条带](765_recovering_a_mark_inside_a_strip_from_two_lateral_scans.md#main) · [终图](745_the_opposite_blue_side_is_free_on_paths_with_a_common_fold.md#main)

<a id="main"></a>

## 1　给每一片累计一个数

在 765 的固定两图上，先只看状态 $T$。令 $W_l$ 为第 $l$ 道公共换面上的同向穿越总权。记 $\mathcal L(T)$ 为可取换面的一个子集。要求每个 $l\in\mathcal L$ 至少满足该篇的第一条几何条件，即前 $l$ 片的实际接触恰为规定的上片。

每个截点名字 $v$ 在其投影和当前拼图高度处有强度 $\mu_v\ge0$，不在所读区域内的记为零。每个名字的来源表至多有 $a$ 个标号。假设对任意放回和仍在读取范围内的同一位置有下列规则。

1. 在高度不变处，若没有新加入的来源，强度不会增加。
2. 新高度不高于旧上高且严格高于旧底高时，若底高与上高的开区间中至多有 $e$ 个旧真截高，则 $\mu'_v\ge\eta^{|J|}\mu_v$，其中 $0<\eta\le1$。此处只需在 765 第 3 节沿证中直段能够作出这种比较的地方成立。

例如 765 的 $\mu_v=c_v\lambda^{h_v}$ 可取 $\eta=\lambda^b$，系数 $c_v$ 预先固定。记完整片 $i$ 的总强度
$$
                       A_i=\sum_{v\text{ 在第 }i\text{ 片}}\mu_v .
$$
接线上的点仍归前片。以下需要在 $l$ 前若干片上，所有正强度位置都有 765 所需的直段与连续底高。具体范围见下式。

**定理 1。** 固定整数 $k\ge0$、常数 $c_0>0$。设每个 $l\in\mathcal L$ 在 $[l-k,l]$ 内的所有正强度位置有上述直段和底高。下标从一开始，超出范围的 $A_i$ 作零。令
$$
       H_l=\sum_{i<l-k}A_i,\qquad B_l=\sum_{l-k\le i\le l}A_i .
$$
则有
$$
 \boxed{\displaystyle
  \mathbb E\sum_{l\in\mathcal L}
              e^{-c_0 H_l}(1-e^{-c_0 B_l})e^{cW_l}\le2(k+1),\qquad
       c=\frac1{2+2(k+a+16)D/\eta}.}                               \tag{1}
$$
特别地，若另一个随机构造在看完 $T$ 后使用第 $l$ 道换面的条件概率至多为
$$
                      C e^{-c_0 H_l}\min(1,B_l),                   \tag{2}
$$
则它所用各换面的 $e^{cW_l}$ 之和期望有常数界。允许该构造在各片上的选择任意相关。若数重数，可把概率改为条件期望次数。

<a id="proof"></a>

## 2　另抽一次，用这一份首点作证

给每个名字另抽独立的单位指数随机数 $E_v$，在 $E_v\le c_0\mu_v$ 时生效。它们与实际选取的随机性无关。以 765 的顺序定首点。在状态和首点名字给定时，使首点通过更严格的检验 $E_v\le c_0\eta^q\mu_v$ 的条件概率至少为 $\eta^q$。因为 $1-e^{-x}$ 是过原点的凹函数。前面的名字不改变此比值。

取首点所在片之后至多 $k$ 步内、含本片且在 $\mathcal L$ 的换面中，权最大的一个。765 第 2、3 节的列举规则仍然适用。新图的其他真实接触仍会提前暴露一张放回者。若到原首点投影尚无接触，规则 2 使原首点通过新测试。若在旧片上有新的生效点，规则 1 迫使它原已生效或其来源中有放回者。于是 763 第 2 节的计数以 $\eta^q$ 代替 $\lambda^{bq}$，给出这个最大值的指数矩至多二。

固定 $T$。首点落在 $[l-k,l]$ 的概率恰为 $e^{-c_0H_l}(1-e^{-c_0B_l})$。同一个首点最多落入 $k+1$ 个所用窗口，故对最大值的结论积分给出 (1)。由 $1-e^{-c_0 x}\ge(1-e^{-c_0})\min(1,x)$ 得 (2) 的推论。$\square$

<a id="shift"></a>

## 3　实际截点可以在下一片

以 $k=0$ 为例。假设实际构造对每份竖列记录独立用概率 $1-\exp(-c_0\mu_v)$ 标出相应层，或在同一竖列按一份共用随机数标出多层。不同名字独立，检查条带时每个名字只读一层。若 $l$ 被使用，必须没有标出前 $l-1$ 片上的任何记录。还必须标出第 $l$ 片上的某份记录，或标出**额外一批**记录中的至少一份。额外一批可以在下一片，甚至在实际扫描区域以外。若它们的名字与前 $l-1$ 片不交、总强度至多 $C A_l$，则独立性和并合界给出 (2)。

尤其只须把额外记录映到第 $l$ 片的检测记录，使每个像的总原像强度至多是像强度的常数倍。此处不要求两份记录都被实际标出。若某个名字还在更早的层上出现，须先检查给定更早的层未标出以后，额外事件的条件概率是否仍有相同上界。用一份共用均匀数和同方向的门槛时，排除先前的成功只能降低今后的成功率。

实际长列可能从带外借起步，扩宽后的前几片可能已经有标记。此时 (2) 中的无标记条件仍须就实际计入的区域证明。

<a id="english"></a>

## English proof

### A bound for the distribution of the selected join

Use the fixed charts of Note 765. Given the states $T$, denote the total weight crossing both chords in the specified direction at join $l$ by $W_l$. Choose any subset $\mathcal L(T)$ satisfying the first geometric condition of that note through each such join.

Assign each name $v$ an intensity $\mu_v\ge0$ at its projected position and the current graph height, with at most $a$ source labels. Off the read region set it to zero. At a position present in both readings impose two conditions under insertion of $J$.

1. At an unchanged height the intensity cannot increase unless a source was inserted.
2. If the new height is at most the old upper height and strictly above the old floor, with at most $e$ old observed heights strictly between floor and old upper height, require $\mu'_v\ge\eta^{|J|}\mu_v$ for a constant $0<\eta\le1$. This condition is needed only at the comparison in Note 765, Section 3.

For example $\mu_v=c_v\lambda^{h_v}$ works with fixed coefficients and $\eta=\lambda^b$ in that note. Let $A_i$ be the summed intensities on complete panel $i$, assigning a join to the preceding panel and using zero outside the index range.

**Theorem 1.** Fix $k\ge0$ integral and $c_0>0$. For each $l\in\mathcal L$ suppose all positive intensity positions on panels $l-k$ through $l$ admit the straight segment and continuous floor required in Note 765. Set
$$
        H_l=\sum_{i<l-k}A_i,\qquad B_l=\sum_{l-k\le i\le l} A_i,
       \qquad c=\frac1{2+2(k+a+16)D/\eta}.
$$
Then
$$
         \mathbb E\sum_{l\in\mathcal L}
           e^{-c_0 H_l}(1-e^{-c_0 B_l}) e^{cW_l}\le2(k+1).
$$
Consequently any construction with conditional expected use counts bounded by $Ce^{-c_0 H_l}\min(1,B_l)$ given $T$ has bounded expected sum of $e^{cW_l}$ over its uses. No independence among uses is required.

**Proof.** Independently of the construction, draw independent unit exponential variables $E_v$ and activate a name when $E_v\le c_0\mu_v$. Order them as in Note 765. Given $T$ and the first active name, that name satisfies $E_v\le c_0\eta^q\mu_v$ with conditional probability at least $\eta^q$, by concavity of $1-e^{-x}$ and independence from the earlier names.

Choose the largest $W_l$ in $\mathcal L$ from the first active panel up to $k$ steps later, or zero if none. The rule of Note 765 still works. Without an earlier contact signal, condition 2 preserves the old first post under the strengthened test. On a retained panel, condition 1 forces a newly active record to report an inserted source. The count of Note 763 thus works with $\eta^q$ in place of $\lambda^{bq}$. The exponential moment of the chosen maximum is at most two.

Given $T$, the probability that the first active panel falls in $[l-k,l]$ is exactly $e^{-c_0H_l}(1-e^{-c_0B_l})$. Each first panel serves at most $k+1$ windows. This proves the bound. Use $1-e^{-c_0x}\ge(1-e^{-c_0})\min(1,x)$ for the consequence. $\square$

### An actual post may lie beyond the join

For $k=0$, suppose the construction marks each level of each record with probability $1-\exp(-c_0\mu_v)$ using independent variables across names, possibly sharing a variable among levels of one name. The graph reads only one level per name. Suppose using join $l$ requires absence of marks on panels preceding $l$ and at least one mark on panel $l$ or in an additional collection, possibly on the next panel or outside the scan. If these extra names are disjoint from those on earlier panels and their total intensity is at most $C A_l$, the conditional use bound follows by independence and a union bound. A map of extra records to test records on panel $l$ with bounded total preimage intensity relative to image intensity suffices. Simultaneous activation is unnecessary. With overlapping names one needs the same bound after conditioning on the earlier failures. Coupling levels by one uniform variable with thresholds in the same direction has this property.

When a scan is widened, absence of earlier marks in the added region still needs justification.
