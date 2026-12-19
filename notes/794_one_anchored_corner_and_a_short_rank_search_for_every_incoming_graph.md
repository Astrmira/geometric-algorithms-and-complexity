# 794　每张接入图只须一个已知角和一段有界秩的反向读取

2026-12-19 · [English proof](#english) · [分段](792_a_partition_of_the_outer_chain_by_actual_exits_through_the_roof.md#partition) · [交出图](793_return_to_the_preceding_chord_on_the_same_outer_wall.md#main) · [双端读取](634_reading_sampled_records_with_unknown_gaps_in_sorted_lists.md#main) · [嵌套检验](712_reading_one_moving_end_and_batching_backwards_by_powers_of_two.md#main) · [节点原边](719_an_arbitrary_path_bound_charging_only_reused_extremal_columns.md#edges) · [保留](781_exponential_prices_and_terminal_selection_after_transverse_refinement.md#keep)

<a id="main"></a>

## 1　两种矩形用同一棵树

对 792 的每一轻段按 $w_i=1+d_i-d_{i-1}$ 作连续区间的二叉树。取加权中位项，使其两侧各至多占一半重量。把左边、中位项、右边按此顺序分出，空项略去，用至多两次二分，递归于两侧。二分产生的临时内部节点也算在树上。

对每个节点 $I=[l,r]$ 记
$$
  D_I=P_l\cdots P_r,\quad e_I=\max_{D\in D_I}a_D,\quad
  B_I=V_{D_I}(e_I,d_{l-1}),\quad y_I=x(Y_{D_I}(e_I,d_{l-1})).
$$
$D$ 枚举整块。$B_I$ 是接入图，$A_I$ 是 793 的交出图。$B_I$ 取全高，实际只在 $f$ 以上用。写 $a_I=x(Y_{X_{r+1}}(d_{l-1},d_r))$，交出图为空时 $a_I=\omega(A_I)=0$。

**定理 1。** 对绝对常数 $c>0$，
$$
 \boxed{\displaystyle
   \mathbb E\sum_I \exp\!\big(c(y_I+\omega(B_I)+a_I+\omega(A_I))\big)
                   =O(N).}                                        \tag{1}
$$
即使分段要看实际输入中的所有穿出，此估计也成立。

<a id="bins"></a>

## 2　分档和端点

若 $2^j\le \sum_{i\in I}w_i<2^{j+1}$，置于第 $j$ 档。同一项在一档中至多出现常数次。确实从一次完整分出到下一次递归，重量至少减半，居中的单项成为叶子，临时二分至多补一层。由 792 式 (3)，每档节点数期望 $O(2^{-j}N)$。

$a_I\le x_{r+1}$，交出图用 793 式 (1)。同档内 $l-1,r,r+1$ 三种位置各自有界重，因为相应 $l,r$ 被区间包含。$x_i$ 的指数和由 719 第 2 节及 791 第 5 节给出。

接入图的 $e_I$ 用包含在 $D_I$ 中的极值块。$d_{l-1}$ 用紧邻左侧的 $u_{l-1}$，$l=1$ 时即根的止块。虽然此见证块自身的下端可能高于 $e_I$，其**排**在共墙上覆盖相邻原列全段，见 641 第 3 节，足以用 710。相应端价同档有界重。于是除 $y_I$ 外的各笔费用，包括 $\omega(B_I)\le y_I+C_{e_I}+C_{l-1}$ 中的两端，都有逐档 $O(N)$ 的指数和。

<a id="read"></a>

## 3　从右端往回读，左端不用猜

在 $v=d_{l-1}$ 所在真交段的轴上，取 $D_I$ 的闭蓝边。按空间和局部入射，其同档覆盖重数有绝对上界。确实其下紧邻一行的每个单位确定所属原列。每列在同一方向至多属于一条外链的一个 $P_i$，各方向分开计，且一档中一个 $P_i$ 只用常数次。普通折线上的端点按相邻单位计，和 712 第 2 节相同。

固定真面和两份余量，纯标记减半。小表左端列全部选线在各红侧的记录，包括入射与起步支撑。所需的是 $u_{l-1}$ 最右原列的 $v$ 端。右端列全部同排至多九列的候选原列，对其右侧从末端倒数
$$
                   0,1,\ldots,2^{j+1}
$$
次真换面，至多列到另一头。在每一道到达的折线上按位置、直侧和朝内支撑记录。实际所用的右端是 $u_r$ 的最右原列，其上端为 $d_r$，下端小于 $f$。由于
$$
            0\le d_r-v=\sum_{i=l}^r(w_i-1)<2^{j+1},
$$
它必能报告 $v$。所需两项按 781、782 以统一正概率同时保住。小表总长 $T_j$ 满足 $\mathbb E T_j=O(2^jN)$，不要求小表读回原分组或轻段。

一对有序项确定两侧、同一真交段的区间及起始支撑。在朝内的方向用 712 第 1 节的候选延续，所给两侧之间真实上沿连续凹，无真原边、真三面点，只在普通真换面取低者。所有候选从 $v$ 向内嵌套，含实际 $e_I$。对 $z>0$ 仅检验 $p$ 倍原边名单大小首次达到 $z$ 的那一个。若实际 $y_I\ge z$，此名单无标记。条件于小表，概率至多 $e^{-z/4}$。

轴区间包含超过 $k$ 条记录的成功使用至多 $C T_j/k$，其余候选至多 $C T_j k^2$，固定读法只解释常数份实际使用。按 634 转回大表，
$$
        \mathbb E\#\{I\text{ 在第 }j\text{ 档}:y_I\ge z\}
           \le C2^jN(k^{-1}+k^2 e^{-z/4}).
$$
取 $k=\lceil e^{z/32}\rceil$，积分得到逐档 $O(2^jN)$ 的指数和。这里没有条件于哪张实际三角形在外墙上穿出。

<a id="sum"></a>

## 4　以节点数抵消枚举范围

令 $Z_I$ 为 (1) 指数中的总费用。由凸性，取充分小的 $c>0$，逐档有 $\mathbb E\sum e^{4cZ_I}=O(2^jN)$。对计数和概率的联合测度用赫尔德不等式，得
$$
       \mathbb E\sum_{I\text{ 在第 }j\text{ 档}} e^{c Z_I}
           \le C(2^{-j}N)^{3/4}(2^jN)^{1/4}
           = C2^{-j/2}N .
$$
逐档求和得 (1)。$\square$

<a id="english"></a>

## English proof

### 1. One tree for two families of rectangles

For each light part of 792 form a binary tree of consecutive intervals with weights $w_i=1+d_i-d_{i-1}$. Take a weighted median item with at most half the weight on either side. Separate the left side, the item and the right side in that order using at most two binary splits, omitting empty pieces. Recurse on the two sides. Include the intermediate binary nodes.

For each node $I=[l,r]$ write
$$
  D_I=P_l\cdots P_r,\quad e_I=\max_{D\in D_I}a_D,\quad
  B_I=V_{D_I}(e_I,d_{l-1}),\quad y_I=x(Y_{D_I}(e_I,d_{l-1})).
$$
Here $D$ ranges over blocks. Call $B_I$ the incoming graph and use the outgoing graph $A_I$ of 793. The incoming graph has full height for comparison and is used only above $f$. Put $a_I=x(Y_{X_{r+1}}(d_{l-1},d_r))$, with $a_I=\omega(A_I)=0$ if the outgoing graph is absent.

**Theorem 1.** For an absolute $c>0$,
$$
 \boxed{\displaystyle
   \mathbb E\sum_I \exp\!\big(c(y_I+\omega(B_I)+a_I+\omega(A_I))\big)
                   =O(N).}                                        \tag{1}
$$
The choice of parts may inspect all actual exits.

### 2. Bins and terminals

Put $I$ in bin $j$ if $2^j\le \sum_{i\in I}w_i<2^{j+1}$. Each item occurs a bounded number of times in a bin. Each full median separation halves the weight in the two recursive calls, the median becomes a leaf, and the intermediate split adds at most one level. By (3) of 792 the expected count per bin is $O(2^{-j}N)$.

We have $a_I\le x_{r+1}$ when present. Apply (1) of 793 to $A_I$. Each of the three positions $l-1,r,r+1$ has bounded multiplicity within the bin since the interval contains $l,r$. The exponential sum for $x_i$ follows from Section 2 of 719 and Section 5 of 791.

For the incoming graph use an extremal block in $D_I$ for $e_I$. At $d_{l-1}$ use $u_{l-1}$ immediately to the left, the root stop when $l=1$. The lower end of this witness block might be above $e_I$, but its **run** extends across the entire adjacent original column on the wall by Section 3 of 641. This suffices for 710. These terminal prices have bounded multiplicity in the bin. Thus all charges except $y_I$, including the two prices in $\omega(B_I)\le y_I+C_{e_I}+C_{l-1}$, have exponential sums of order $O(N)$ per bin.

### 3. Reading from the right end

Take the closed blue edge of $D_I$ on the axis of the true intersection segment at $v=d_{l-1}$. In a bin the covering multiplicity is bounded in space with local incidences. Indeed each unit of the row just below identifies its original column. In a fixed direction each column belongs to at most one $P_i$ on one outer chain. Count directions separately. Each $P_i$ occurs a bounded number of times per bin. Count endpoints on ordinary folds by the adjacent units as in Section 2 of 712.

Fix the true labels and both reserves and halve the pure marks. In the small table list all selected folds on each red side as left records, with incidences and initial supports. We need the terminal at $v$ of the rightmost original column of $u_{l-1}$. For right records list all candidates of at most nine consecutive columns of a run. On the right wall count back from the terminal through
$$
                  0,1,\ldots,2^{j+1}
$$
true switches, stopping at the opposite end if necessary. At each fold reached record the position, straight side and inward support. The actual right column is the rightmost original column of $u_r$, with upper end $d_r$ and lower end below $f$. Since
$$
            0\le d_r-v=\sum_{i=l}^r(w_i-1)<2^{j+1},
$$
this reports $v$. Both records survive simultaneously with uniformly positive probability by 781 and 782. The table size $T_j$ satisfies $\mathbb E T_j=O(2^jN)$. Neither the grouping nor the light part needs to be reproduced.

An ordered pair of records specifies the two walls, the interval on one true intersection segment and the starting support. Use the candidate continuations of Section 1 of 712. The true roof between the given sides is continuous and concave, avoids original true edges and true triple points, and takes the lower support at ordinary true switches. The candidates extend inward from $v$ in nested order and include the actual $e_I$. For $z>0$ test only the first whose edge list has size times $p$ at least $z$. If $y_I\ge z$ this fixed list is unmarked, with conditional probability at most $e^{-z/4}$.

Successful uses whose axis interval contains more than $k$ records number at most $C T_j/k$. The rest give at most $C T_j k^2$ candidate readings, each explaining only a bounded number of actual uses. Transfer back to the large table by 634 to obtain
$$
        \mathbb E\#\{I\text{ in bin }j:y_I\ge z\}
           \le C2^jN(k^{-1}+k^2 e^{-z/4}).
$$
Take $k=\lceil e^{z/32}\rceil$ and integrate to get an exponential sum of order $O(2^jN)$ per bin. This never conditions on which actual triangles exit on the outer wall.

### 4. Trading the search range against the count

Let $Z_I$ be the total cost in (1). Convexity gives $\mathbb E\sum e^{4cZ_I}=O(2^jN)$ per bin for sufficiently small $c>0$. Apply Hölder's inequality on counting measure integrated over the outcomes to get
$$
       \mathbb E\sum_{I\text{ in bin }j} e^{c Z_I}
           \le C(2^{-j}N)^{3/4}(2^jN)^{1/4}
           = C2^{-j/2}N .
$$
Summing over bins proves (1). $\square$
