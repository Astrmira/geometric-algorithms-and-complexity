# 359　有序仿射带的平衡分解与重复次数

2026-12-17 · [English proof](#english) · [代表线](358_early_line_choices_and_projected_crossing_counts.md#main) · [平移重数](353_counting_all_earlier_translations_in_planar_weak_nets.md#greedy) · [逆定理](360_a_deterministic_inverse_theorem_for_planar_weak_nets.md#main)

<a id="main"></a>

## 1　一个与坐标精度无关的计数定理

沿用 [358 式 (2)](358_early_line_choices_and_projected_crossing_counts.md#main)。每一次出现 $(i,u)$ 都有代表行 $c=c(i,u)\le i$，满足 $u\in S_c$，$\|\ell_i-\ell_c\|\le F H_i$，其中 $F\ge1$，范数是 $[0,1]$ 上的一致范数。称 $(u,c)$ 为一份记录，全表不同记录共 $W$ 份。记录可在多个行使用，同一标号可以对应多份记录。

令 $I=\sum_i |S_i|$。对每行定义
$$
 \begin{aligned}
  d_i(u,w)&=\#\{j<i:u\in S_j,\ H_j\ge16w\},\\
  B_i&=\max_{g,\ w\ge0}
           \sum_{\substack{u\in S_i\\ |y_u-g(x_u)|\le w}}d_i(u,w),
            \qquad B=\sum_i B_i ,
 \end{aligned}                                                     \tag{1}
$$
其中 $g$ 遍历仿射函数。记 $U=\log(2M)\log(2MF)$。

**定理 1。** 有绝对常数使
$$
                     \boxed{ I=O(WU+\sqrt{BWU}). }                 \tag{2}
$$
特别地，若 $B=O(I)$，则 $I=O(WU)$。这里没有按 $\max H_i/\min H_i$ 付费。每行只需要控制一个带内最坏的重复总次数。

<a id="split"></a>

## 2　分开代表行，始终只递归一份当前行

在所有实际担任代表的行上分解，至多 $M$ 个。对不同的两个代表行置
$$
            D(j,k)=\max\{H_j,H_k,\|\ell_j-\ell_k\|\}.
$$
在含 $s\ge2$ 个代表的任一节点，把点对按 $D$ 从小到大逐一接通，遇到等值任意打破并列，记录合并两个不同分支的时刻。这给出二叉合并树。由根沿叶数较多的孩子走，首次叶数至多 $2s/3$ 的子树给出代表集合 $C$，其大小在 $s/3$ 与 $2s/3$ 之间。记 $C$ 与其余代表间最小的 $D$ 为 $\lambda$。则

* $C$ 中每个 $H_c\le\lambda$，且任意两条中心线一致距离至多 $(s-1)\lambda$。
* 若一行在本节点的记录同时使用 $C$ 和补集中的代表，则 $H_i\ge\lambda/(2F)$。

第一项因为 $C$ 形成时已由长度至多 $\lambda$ 的边连通，再沿路用三角不等式。单点 $C$ 直接用定义。第二项取该行两侧各一个代表，二者都在当前线的 $F H_i$ 以内，且代表行高度均不超过 $H_i$。

每个节点把代表分为 $C$ 和补集两边。若当前行残余的记录全在同一边，整份残余递归到该边。否则称它在这里横跨两边，把它属于 $C$ 的出现全部在本节点计费，余下部分只递归到补集。叶节点计入所有到达的出现。于是每次出现恰被计费一次，每行只走一条长度 $O(\log(2M))$ 的路径。在任一层各节点所能使用的不同记录合计不超过 $W$。

<a id="cost"></a>

## 3　两种重复分开计费

在一个内部节点中只考虑横跨两边的行及其在此计费的出现。

**较小高度。** 若 $H_i<16(s+1)\lambda$，按 $H_i$ 的二进档分组。由第 2 节下界共 $O(\log(2MF))$ 档。每个节点、每档、每份记录分别形成一组出现。全树这样的非空组数至多 $O(WU)$。同组内先后两次出现，较早高度大于较晚高度的一半。故对后者所在原行，用 $g=\ell_i,w=H_i/100$ 即可在 (1) 中计入这一次重复。

这里对同一行在不同节点按较小高度计费的出现，用的是**同一条带**。同一行的标号互异，每次出现只计费一次，故这类组内的无序出现对总数至多 $B$，无须乘树高。

**较大高度及叶节点。** 其余横跨行按本节点和记录分组。固定 $c_0\in C$，所有在这里计费的标号均在 $\ell_{c_0}$ 的竖直半宽 $(s+1)\lambda$ 的带内，由第 2 节及各代表行自身的带宽可知。此前同组每一次出现的高度都至少为 $16(s+1)\lambda$，因而都计入这条公共带的重复数。在单个代表 $c$ 的叶节点按记录分组，直接用 $\ell_c$ 和 $H_c/100$，因为先前使用该代表时高度至少为 $H_c$。这些组数合计 $O(W\log(2M))$，组内无序出现对总数至多 $O(B\log(2M))$。这里每行每个访问节点至多用一条带。

若若干非空组大小为 $z_j$，组数为 $q$，组内无序对总数为 $b$，则
$$
                \sum_j z_j\le q+\sqrt{2qb}
$$
由 $\sum_j(z_j-1)^2\le2b$ 得出。对上面两种组分别使用，并用 $\log^2(2M)\le U$，得到 (2)。$\square$

这个分解同时需要代表行的高度次序和同一标号可重复出现的次数。若把 (1) 中 $d_i$ 改成是否为正，最后一项的平方计数就无法照用。

[有理数复算](../experiments/verify_projected_crossing_and_band_charges.py)对 72 张有序行表穷举 34,560 个直线子族，执行 462 次二叉分割，核查 10,219 次出现的唯一计费及 2,006 个组内对的先前高度门槛。程序另核对 5,292 次交点网格符号判别和 720 组高维截面重心系数。有限计算不代替一般证明。

<a id="english"></a>

## English proof

Use the bands of [358, (2)](358_early_line_choices_and_projected_crossing_counts.md#main). Each occurrence $(i,u)$ is assigned to a row $c\le i$ containing $u$, with $\|\ell_i-\ell_c\|\le F H_i$ in the uniform norm on $[0,1]$, $F\ge1$. Call $(u,c)$ a record. There are $W$ distinct records and $I=\sum_i|S_i|$ occurrences. Define $B_i,B$ by (1), with $g$ ranging over affine functions. We prove (2) with $U=\log(2M)\log(2MF)$. In particular $B=O(I)$ implies $I=O(WU)$ without any spread assumption on the heights.

Decompose the at most $M$ representatives actually used. For distinct representatives let $D(j,k)=\max(H_j,H_k,\|\ell_j-\ell_k\|)$. Within a node of size $s\ge2$ add edges in increasing order of $D$, breaking ties arbitrarily. The successive mergers of different components form a binary tree. Starting from its root take the larger child until the first subtree of size at most $2s/3$. Its leaf set $C$ has size between $s/3$ and $2s/3$. Let $\lambda$ be the minimum $D$ across the cut. Since $C$ was connected before any external merger, every height there is at most $\lambda$ and its functions have diameter at most $(s-1)\lambda$. For a singleton use the definition of the cut. If a row currently has records on both sides, its height is at least $\lambda/(2F)$, by comparing a representative on each side through the row function and using the order of the heights.

Recurse on $C$ and its complement. If all remaining occurrences of a row go to one side, send them there. Otherwise charge all its occurrences with representative in $C$ at this node and send only the rest to the complement. At a leaf charge all arrivals. Each occurrence is charged once, each row follows a single path of length $O(\log(2M))$, and at each depth the total number of available records is at most $W$.

Consider charges at internal nodes. When $H_i<16(s+1)\lambda$, group by node, record and dyadic bin of $H_i$. There are $O(\log(2MF))$ bins at a node by the lower bound just proved, hence $O(WU)$ nonempty groups in all. Every earlier occurrence in the same group has height greater than half the current height and is counted by (1) using $g=\ell_i$, $w=H_i/100$. For a given row this is the same band at all nodes. Its charged occurrences have distinct labels. The total number of unordered pairs within these groups is therefore at most $B$.

For the other internal charges group by node and record. Fix $c_0\in C$. All charged labels here are within vertical distance $(s+1)\lambda$ of $\ell_{c_0}$ by the diameter bound and the band of their representative. Each earlier occurrence in the same group has height at least $16(s+1)\lambda$, so use that common band in (1). At a leaf $c$, group by record and use $\ell_c$ and $H_c/100$, since all heights using this representative are at least $H_c$. The number of groups in this second count is $O(W\log(2M))$ and their within-group pairs total $O(B\log(2M))$, as each row needs at most one band per visited node.

If $q$ nonempty groups of sizes $z_j$ contain $b$ unordered pairs within groups, then $\sum_j(z_j-1)^2\le2b$, giving $\sum_j z_j\le q+\sqrt{2qb}$. Apply this separately to the two counts, using $\log^2(2M)\le U$, to obtain (2). $\square$
