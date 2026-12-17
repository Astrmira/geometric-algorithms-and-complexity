# 366　只在当前标号处比较斜率的有序带计数

2026-12-17 · [English proof](#english) · [平衡分解](359_a_balanced_decomposition_of_ordered_affine_bands.md#main) · [区间选择](365_joint_slopes_and_intercepts_for_sparse_horizontal_bins.md#main) · [弱网应用](367_finitely_many_baselines_and_nets_for_dispersed_rows.md#main)

<a id="main"></a>

## 1　行内横距比例完全任意

给定 $x_u>0$，$y_u$ 任意。$M$ 行 $S_i$ 中各行的标号互异。设 $0<H_1\le\cdots\le H_M$，每行有 $\ell_i(x)=a_i x+b_i$ 使
$$
                      0\le y_u-\ell_i(x_u)\le H_i/100 .
$$
用 [359 式 (1)](359_a_balanced_decomposition_of_ordered_affine_bands.md#main) 定义 $B_i,B$。令 $I=\sum |S_i|$，$L_M=\log(2M)$。

**引理 1。** 若每次出现 $(i,u)$ 可指向一行 $c=c(i,u)\le i$，使得
$$
                 u\in S_c,\qquad x_u|a_i-a_c|\le H_i,              \tag{1}
$$
记不同的 $(u,c)$ 共 $W$ 份，则
$$
               I=O\big(WL_M^3+L_M^2\sqrt{WB}\big).                 \tag{2}
$$
特别地 $B=O(I)$ 时 $I=O(WL_M^4)$。此处只在标号自己的横坐标上作比较。(1) 不控制两条线在其他横坐标上的差。

<a id="proof"></a>

## 2　先固定一条中间斜率

在不同的 $a_i$ 上建中位数搜索树。给每次出现取一个键 $q$，位于 $a_i$ 和 $a_c$ 之间，且同时在它们各自的搜索路径上。两者相等时就取该键自身，否则取首次分叉或先停止处。每行涉及至多 $O(L_M)$ 个键，每份 $(u,c)$ 也涉及至多 $O(L_M)$ 个键。

固定 $q$，各行只留下分给此键的出现。若 $z_u=y_u-q x_u$，则
$$
                         |z_u-b_i|\le 2H_i .                       \tag{3}
$$
对每个出现过的标号 $u$，取它在此键的首次出现行 $j=j(u)$ 为新代表。此后同键使用它时，$H_j\le H_i$ 且 $|b_i-b_j|\le4H_i$。具有同一新代表的标号都在直线 $q x+b_j$ 两侧竖直半宽 $2H_j$ 的带中。

写 $I_q$ 为该键的出现数，$W_q$ 为其不同标号数，$B_q$ 为在该键有出现的原行的 $B_i$ 之和。断言
$$
                   I_q=O\big(W_q L_M^2+L_M\sqrt{W_qB_q}\big).       \tag{4}
$$

沿用 [359 第 2–3 节](359_a_balanced_decomposition_of_ordered_affine_bands.md#split)，在**新代表行**上取
$$
               D(j,k)=\max(H_j,H_k,|b_j-b_k|)\qquad(j\ne k).
$$
含 $s$ 个代表的节点同样分出 $s/3$ 至 $2s/3$ 个代表的集合 $C$。设最小割边权为 $\lambda$。$C$ 内每个 $H_j\le\lambda$，截距直径至多 $(s-1)\lambda$。跨两边的行有 $H_i\ge\lambda/8$。只在本节点计入跨行中属于 $C$ 的标号，其余递归到补集。未横跨的当前行整份进入一边。

* 低于 $16(s+1)\lambda$ 的横跨行按节点、标号、$H_i$ 档号计。全树共 $O(W_q L_M^2)$ 组。同一组内的先后对都由当前行原来的 $\ell_i,H_i/100$ 计入 $B_i$，无须用 (3) 的宽带。同键各节点合计至多 $B_q$ 对。
* 其余横跨行按节点和标号计。取 $j_0\in C$，由 (3) 及截距直径，使用 $q x+b_{j_0}$ 和半宽 $(s+1)\lambda$ 即可。组内每个先后对都计入所在行的 $B_i$，对每行每个节点只用一条公共带。
* 叶节点只有一个新代表 $j$。将 $H_i<32H_j$ 的出现按标号和二进档归到第一种计数，只有常数档。将 $H_i\ge32H_j$ 的出现按标号归到第二种计数，用 $q x+b_j$ 和半宽 $2H_j$。

第二种组至多 $O(W_q L_M)$ 个，组内对合计 $O(B_q L_M)$。每组大小的总和至多组数加上两倍组数与组内对总数乘积的平方根，故 (4) 成立。这里用原行 $B_i$ 作上界，原表中较早的出现即使不属于本键也不会降低这个上界。

由搜索路径，
$$
          \sum_q W_q=O(W L_M),\qquad \sum_q B_q=O(B L_M).
$$
对 (4) 求和并用 Cauchy–Schwarz 得 (2)。$\square$

<a id="bins"></a>

## 3　横坐标分散的情形

**推论 2。** 令 $R$ 充分大，$E=\exp(\sqrt{\log(2R)})$。若 $M\le R^5$，每行有 $m$ 项，任一横坐标二进档在每行内至多含 $m/E^6$ 项，且 $B\le M m$，则
$$
                              M m\le n E^{C}                       \tag{5}
$$
对绝对常数 $C$ 成立。

**证明。** 对各行的 $\ell_i$ 用 [365 定理 2](365_joint_slopes_and_intercepts_for_sparse_horizontal_bins.md#main)，在第 $i$ 行删除满足 $[x_u]\in X_i$ 的项，至多删 $m/E^2$ 项。对每个标号按时间排序。已有代表 $c$ 满足 (1) 时任选一份沿用，否则新取当前行为代表。两不同代表 $c<i$ 必有 $x_u|a_i-a_c|>H_i$，因两次高度误差均至多 $H_i/100$，必满足 365 式 (3)。故每标号至多有 $E^{O(1)}$ 份代表。删项后 $I\ge Mm/2$，新的 $B$ 至多为原值，应用引理 1 即得 (5)。$\square$

<a id="english"></a>

## English proof

For positive abscissae take $M$ rows with distinct labels in each row, nondecreasing positive $H_i$ and $0\le y_u-\ell_i(x_u)\le H_i/100$ for $\ell_i(x)=a_i x+b_i$. Use the repetition costs $B_i,B$ of [359, (1)](359_a_balanced_decomposition_of_ordered_affine_bands.md#main). Let $I$ count all occurrences and $L_M=\log(2M)$. Suppose each occurrence has a representative $c\le i$ as in (1), with $W$ distinct records $(u,c)$. We prove (2), which gives $I=O(WL_M^4)$ if $B=O(I)$. The slope comparison uses only the current abscissa.

Build a median search tree on the distinct slopes. Assign each occurrence to a key $q$ between $a_i$ and $a_c$ shared by both search paths, using the first divergence or earlier stop. Each row and each record is assigned to at most $O(L_M)$ different keys. Fix one such key and retain only the occurrences assigned to it. For $z_u=y_u-q x_u$ we have (3). Take the first row $j(u)$ using each label at this key as its new representative. At any later use $H_j\le H_i$ and $|b_i-b_j|\le4H_i$. All labels assigned to representative $j$ lie in the band of half-width $2H_j$ around $qx+b_j$.

Let $I_q,W_q$ count occurrences and distinct labels at the key. Write $B_q$ for the sum of original $B_i$ over rows represented at this key. We prove (4) by the balanced decomposition of [359](359_a_balanced_decomposition_of_ordered_affine_bands.md#split) on the new representatives, with $D(j,k)=\max(H_j,H_k,|b_j-b_k|)$ for distinct rows. In a node of size $s$, split off $C$ of size between $s/3$ and $2s/3$, with minimum cut weight $\lambda$. Its heights are at most $\lambda$ and its intercept diameter at most $(s-1)\lambda$. A row meeting both sides has $H_i\ge\lambda/8$. Charge its labels on the $C$ side and recurse only on its remainder in the complement. A row on just one side follows that side.

For crossing rows below $16(s+1)\lambda$ group charged occurrences by node, label and dyadic height bin, giving $O(W_q L_M^2)$ groups. Their within-group pairs cost at most $B_q$ in all, using each original narrow band $\ell_i,H_i/100$ at every node visited by the same row. For the other crossing rows group by node and label, using the common band $q x+b_{j_0}$ of half-width $(s+1)\lambda$ for $j_0\in C$ by (3) and the intercept diameter. At a leaf $j$ add heights below $32H_j$ to the first count by label and bin, only constantly many bins. Add larger heights to the second count by label, using $q x+b_j$ and half-width $2H_j$. The second count has $O(W_q L_M)$ groups and $O(B_q L_M)$ within-group pairs, using at most one band per row per node. The group size inequality of 359 gives (4).

The search paths give $\sum W_q=O(W L_M)$ and $\sum B_q=O(B L_M)$. Summing (4) and applying Cauchy–Schwarz proves (2).

Now let $M\le R^5$ for large $R$, $E=\exp(\sqrt{\log(2R)})$. Suppose each row has size $m$, at most $m/E^6$ entries per dyadic abscissa bin, and $B\le Mm$. Use [365, Theorem 2](365_joint_slopes_and_intercepts_for_sparse_horizontal_bins.md#main) to delete occurrences in the exceptional bins $X_i$ of each row, losing at most $m/E^2$ entries in it. For each label in order reuse a representative whenever (1) allows, otherwise take the current row. Two representatives $c<i$ then satisfy $x_u|a_i-a_c|>H_i$. Both actual errors are at most $H_i/100$, so 365, (3) applies and gives at most $E^{O(1)}$ representatives per label. After deletion $I\ge Mm/2$ and the repetition cost cannot increase. This proves (5). $\square$
