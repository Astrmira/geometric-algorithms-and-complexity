# 792　沿组外墙按实际穿出真屋面的位置分段

2026-12-19 · [English proof](#english) · [分组](673_weighted_records_for_boundaries_with_contained_columns.md#main) · [真实端价](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#main) · [双向相减](716_a_square_root_bound_for_intermediate_depth_by_subtracting_scans.md#main) · [原来的两树](719_an_arbitrary_path_bound_charging_only_reused_extremal_columns.md#steps) · [在附加切口上的适用性](791_the_single_negative_excursion_at_an_artificial_group_boundary.md#roots) · [有公共折线时](787_sharp_three_dimensional_cuttings_on_all_paths_with_a_common_fold.md#main)

<a id="main"></a>

## 1　只改每棵树的两条外链

考虑三维手册第七问，$p=r/n,\ N=r^2+mp^3$。在 782 的分割 $\mathcal Q_3$ 上取全部 673 的整路径分支，沿路径两端任意折返，不作初次截短。用 673 的等端合块、随机分组和分界折线 $f$，再用 719 的两棵中位树。记全体路径的边界小边数为 $P$。每组最小块高 $H$ 满足
$$
      \sum_{\rm 组}H=O(P),\qquad \mathbb E P=O(N).
$$
每组有至多 $1+H/4$ 块，高均在 $[H,5H/4]$ 内。以下写上树及右端，另三种情形分别反转行序、列序。

根为 $X_0$，取走的中位块为 $u_0$。若有右孩子，沿右孩子一直走到不能再走，记为 $X_1,\ldots,X_k$。令 $X_{k+1}=\varnothing$，记 $u_i$ 为 $X_i$ 所取走的中位块，$O_i$ 为其左孩子，可空。按从左至右的顺序，
$$
 P_i=O_i\,u_i,\quad X_i=P_iP_{i+1}\cdots P_k,\quad
 d_i=t_{X_i}=\min_{D\in X_i}b_D=b_{u_i},\quad
 s_i=s_{X_i}=\max_{D\in X_i}a_D.
$$
$d_i,s_i$ 也用于根。这里 $[a_D,b_D)$ 是块的行区间，$P_i$ 是一串块，与边界计数 $P$ 区分。$s_i<f<d_0\le d_i$，$s_i$ 不增，$d_i$ 不减，允许相等。最右原长列 $E$ 属于 $u_k$，$d_k=b_E$。所有 $X_i$ 共用它的右墙 $W$。在 $W$ 上用实际仿射坐标，行号只标折线的先后。

根用 717。一旦离开两条外链，就不再碰组的两条外墙，其两头均可用 787 第 2 节的端线估计。仍对原树的**所有**节点保留 719 的原边检验及 718 的新行图，见 791 第 5 节。下面只用该节对旧证明的核对，不用 791 的式 (1)–(3)。

<a id="exits"></a>

## 2　同一固定墙上的穿出

对一张非真三角形，写 $g$ 为支撑面的高度，$U$ 为真上沿。若 $g-U$ 在 $W$ 的 $(d_0,d_k)$ 内由负变正，且该等高点在实际三角形内，称其为一次穿出。因 $g-U$ 凸，每张至多一次。折线端的非定义接触按 740 第 2 节排除。令 $\mathcal A$ 只收以下两类有穿出的标签。

* 在 $d_0$ 处 $g<U$。
* 实际碰到 $u_0$ 的 $d_0$ 端线所在普通真交整段 $\widehat{d_0}$。

给每张权 $\mu=p+{\bf1}_G$，并集只算一次。以 $M_i$ 计穿出在 $(d_{i-1},d_i)$ 内的权，$M=\sum_i M_i$。若整段为空，$M=0$。

**引理 1。** 全部非空外链有
$$
                 \mathbb E\sum_{\rm 外链}(1+M)^{3/2}=O(N).        \tag{1}
$$

**证明。** 第二类由 710 的端价 $C_{u_0}$ 支付，每根至多使用常数次。第一类在 $b_E$ 严格为正，因而恰用得上 716 的 $K^+$。这里 $d_0$ 在 $E$ 内部，若已是列端就没有穿出。716 先给出纯标记数的上界。

说明怎样把这个上界用于全部实际三角形。固定真面和两张余量表，将纯标记独立减半。在小表中列出保住的整列候选，按 781 第 4 节及 782 为同排至多九列的并。数目的期望为 $O(N)$。每一候选、每侧、每一内部秩的名单由其几何和全部非真输入决定，不看补回。若大小为 $w$，大表中实测纯标记数为 $g_*$，则
$$
        \Pr\{pw-8g_*>z\mid\text{小表}\}\le e^{-z/32}
$$
由 710 第 2 节同一补回估计。对高 $h$ 的一候选的各秩及两向两侧取并，扣去 $C\log(2+h)$ 后仍有统一指数尾。每条真实原列以统一正概率保持，固定候选在同一大表中的使用重数有界。故这一超额的正部按列有可求和的指数矩，见 619 第 2 节。和 716 合并，对每条 $E$ 有一个 $Z_E\ge0$，使 $\mathbb E\sum_E e^{cZ_E}=O(N)$，第一类总权至多
$$
     C\big(\sqrt{h(\log(2+h)+Z_E)}+\log(2+h)+Z_E\big).
$$
按 717 第 2 节，其 $3/2$ 次方至多 $C'(h+e^{cZ_E})$。每条原列只作常数次外端，所用的 $h$ 之和逐次为 $O(P)$。得 (1)。$\square$

<a id="partition"></a>

## 3　两种分段

将每个 $M_i>1$ 的位置单独作重段。其间从左至右贪心地取权和不超过一的最长非空连续段，称轻段。相邻两轻段若没有重段隔开，其和超过一。故一条外链的段数 $q$ 满足 $q\le C(1+M)$，有
$$
     \mathbb E\sum_{\rm 组}\Big(1+\sum_{\rm 本组外链}q\Big)^{3/2}=O(N).
                                                                    \tag{2}
$$
任意轻段内连续子区间的穿出费也至多一。另记
$$
              w_i=1+d_i-d_{i-1},\qquad
              \sum_{\rm 外链}\sum_i w_i=O(P).                       \tag{3}
$$
(3) 是逐次成立的。$w_i$ 只用来平衡树，和穿出费 $M_i$ 的作用不同。特别是并列处虽无穿出，仍付一个单位。

<a id="english"></a>

## English proof

### 1. The two outer chains of each tree

Use $p=r/n$ and $N=r^2+mp^3$ in dimension three. Take all the whole path components of 673 on $\mathcal Q_3$ of 782, allowing arbitrary reversals of either endpoint. Use no preliminary truncation. Compress adjacent equal intervals, group as in 673, choose the separating fold $f$ there and form both median trees of 719. Write $P$ for the total number of boundary units of the paths. The minimum block height $H$ in each group satisfies
$$
       \sum_{\rm groups}H=O(P),\qquad \mathbb E P=O(N).
$$
A group has at most $1+H/4$ blocks of heights in $[H,5H/4]$. We treat the upper tree and the right end. Reverse the row order, the column order or both for the other three cases.

Write $X_0$ for the root and $u_0$ for its median stop. Follow right children as far as possible, calling them $X_1,\ldots,X_k$. Suppose $k>0$. Put $X_{k+1}=\varnothing$. Let $u_i$ be the stop and $O_i$ the possibly empty left child of $X_i$. In left to right order,
$$
 P_i=O_i\,u_i,\quad X_i=P_iP_{i+1}\cdots P_k,\quad
 d_i=t_{X_i}=\min_{D\in X_i}b_D=b_{u_i},\quad
 s_i=s_{X_i}=\max_{D\in X_i}a_D.
$$
Use $d_i,s_i$ also at the root. Here $[a_D,b_D)$ denotes the rows of block $D$, and $P_i$ is a sequence of blocks. We have $s_i<f<d_0\le d_i$, with $s_i$ nonincreasing and $d_i$ nondecreasing. The rightmost original long column $E$ belongs to $u_k$, so $d_k=b_E$. Every $X_i$ uses its right wall $W$. We use an affine coordinate on the actual wall. Row indices only specify the order of the folds.

Use 717 at the root. Every node off both outer chains avoids both group walls and has the two terminal starts required in Section 2 of 787. Keep the edge tests of 719 and the fresh graphs of 718 at **all** original nodes. We use only the verification of the earlier tools in Section 5 of 791 and do not need estimates (1)–(3) of that note.

### 2. Exits on a fixed wall

For a nontrue triangle let $g$ denote the height of its plane and $U$ the true roof. An exit is a change of sign of $g-U$ from negative to positive inside $(d_0,d_k)$ on $W$, at a point of the actual triangle. Convexity gives at most one exit per label. Use the ordinary corner convention of Section 2 of 740. Keep in $\mathcal A$ the exiting labels satisfying at least one of the following conditions.

* At $d_0$ we have $g<U$.
* The triangle meets the full ordinary true intersection segment $\widehat{d_0}$ containing the terminal of $u_0$ at $d_0$.

Use weight $\mu=p+{\bf1}_G$, counting the union once. Let $M_i$ be the weight exiting in $(d_{i-1},d_i)$, and $M=\sum_i M_i$. Take $M=0$ on an empty range.

**Lemma 1.** Over all nonempty outer chains,
$$
                  \mathbb E\sum_{\rm chains}(1+M)^{3/2}=O(N).     \tag{1}
$$

**Proof.** The second class costs the terminal price $C_{u_0}$ of 710 a bounded number of times per root. In the first class the sign at $b_E$ is strictly positive, so we can use $K^+$ of 716. The index $d_0$ is interior to $E$ whenever exits occur. The estimate of 716 first bounds pure marks.

To include all actual triangles, fix the true labels and both reserve tables and halve the pure marks independently. In the small table list the candidates for a preserved whole column. By Section 4 of 781 and by 782 these are unions of at most nine consecutive columns of a run. Their expected number is $O(N)$. For each candidate, side and interior rank the list is determined by the geometry and all nontrue inputs before replenishment. If its size is $w$ and the large table sees $g_*$ pure marks, the same estimate as in Section 2 of 710 gives
$$
        \Pr\{pw-8g_*>z\mid\text{small table}\}\le e^{-z/32}.
$$
Take a union bound over the ranks, directions and sides of a candidate of height $h$ and subtract $C\log(2+h)$ to retain a uniform exponential tail. Each actual column is preserved with uniformly positive probability. A given candidate has bounded multiplicity in a large table. Thus the positive excess has a summable exponential moment over columns, as in Section 2 of 619. Combined with 716 this gives $Z_E\ge0$ with $\mathbb E\sum_E e^{cZ_E}=O(N)$ and bounds the weight of the first class by
$$
     C\big(\sqrt{h(\log(2+h)+Z_E)}+\log(2+h)+Z_E\big).
$$
As in Section 2 of 717 its power $3/2$ is at most $C'(h+e^{cZ_E})$. Each column is an outer end a bounded number of times and the sum of the heights used is $O(P)$ in every outcome. This proves (1). $\square$

### 3. Partitioning the chain

Make each index with $M_i>1$ a heavy singleton. In each intervening interval greedily take maximal nonempty consecutive parts of weight at most one, called light parts. Two adjacent light parts have combined weight greater than one. Hence the number $q$ of parts in a chain is at most $C(1+M)$, giving
$$
     \mathbb E\sum_{\rm groups}\Big(1+\sum_{\rm chains\ in\ group}q\Big)^{3/2}
                         =O(N).                                    \tag{2}
$$
Every subinterval of a light part also has exit weight at most one. Independently put
$$
              w_i=1+d_i-d_{i-1},\qquad
              \sum_{\rm chains}\sum_i w_i=O(P).                    \tag{3}
$$
This last bound holds in every outcome. These weights balance the tree. They charge a unit even to a tie, which has no exit.
