# 666　单调带中的两次随机选择，先分组再取公共折线

2026-12-19 · [English proof](#english) · [整列成块](658_a_triangle_has_at_most_one_regular_continuation_across_each_side.md#main) · [按概率读表](665_weighted_decoding_of_random_intervals_with_one_short_lookup.md#main)

<a id="main"></a>

## 1　允许一条公共边反复经过不同的块

在 633 的曲面上取一整个分支。每条长列作一个顶点，沿红侧的连续接触作边。假定图是一条路径，沿路径在每条中间列都从一侧入、另一侧出。逐次对齐整数行区间。选好两种方向后，假定各列的上下端都不减。将两端相同的连续列按 658 合为极大块，记成
$$
              I_i=[a_i,b_i),\quad h_i=b_i-a_i\ge2,\quad
              i=1,\ldots,m.
$$
于是 $a_i\le a_{i+1}<b_i\le b_{i+1}$，每步至少一端严格移动。这里 $m$ 仅计本带的块。整块宽度不限。称这样的分支为单调带。一条行出现的块序号连续，因为上下端同向移动，且 653 的配对在两列都继续时不会先断。按行 $y$ 指 $[y,y+1)$。

给每个间隙 $i$ 赋值
$$
     L_i=1+(a_{i+1}-a_i)+(b_{i+1}-b_i),\qquad
     v_i=L_i/\min(h_i,h_{i+1})\qquad(1\le i<m).
$$
约定 $L_0=h_1,L_m=h_m$，带端是必选边界。端点每移一格，恰有一条暴露红小边，故 $\sum_{i=0}^m L_i=O(P)$，$P$ 为边界小边数，包含带两端。

<a id="choice"></a>

## 2　分组边界的两点估计

**引理 1。** 可将各块随机分成连续组，使任一组 $[l,r]$ 在每个结果下均满足
$$
       r-l+\sum_{l\le i<r}\big((a_{i+1}-a_i)+(b_{i+1}-b_i)\big)
                  \le H/4,\qquad H=\min_{l\le i\le r}h_i.       \tag{1}
$$
任意两个不同间隙同时成为边界的概率至多各自边界概率的积。单个内间隙的概率至多 $C\min(1,v_i)$。尤其对该间隙任一相邻块 $k$，此界可换成 $C' L_i/h_k$。

**证明。** 取 $\eta=1/64$。凡 $v_i\ge\eta$ 就直接选。在余下每串从左到右积累，第一次达到 $\eta$ 就结束一小批，清零重来。每个满批总值在 $[\eta,2\eta)$ 内，独立按 $v_i$ 的比例选一个间隙。末尾未满批略去。同批互斥，异批独立，故概率要求成立。对相邻两高有 $|h_i-h_{i+1}|\le L_i$，当高者大于低者两倍时 $L_i$ 至少是高者的一半，给出最后的改写。

在两个连续边界之间，未选间隙总值不超过 $4\eta$。其来源至多为两端满批的一部分，或一个满批余下部分及末尾未满批。设组内最大高度为 $H'$。则
$$
                H'-H\le\sum_{l\le i<r}L_i\le 4\eta H' .
$$
所以这段总和至多 $H/15$，足以给出 (1)。$\square$

对每组从 $a_r<f<b_l$ 的整点中均匀选一条公共蓝线，给定边界后各组独立。至少有 $H/4$ 种选择，因为公共高度不小于 $3H/4$，$H\ge2$。组内任一块 $i$ 所用指定分界的条件概率至多 $C/h_i$。

<a id="density"></a>

## 3　同一条行被许多组碰到时用平方和

对每行写
$$
                     D_y=\sum_{i:y\in I_i}\frac1{h_i}.
$$

**引理 2。** 不限制移动幅度，有
$$
                        \sum_y D_y^2\le C m .                   \tag{2}
$$

**证明。** 对第一个块以外的各块，若下端严格增加，就指定其第一行，否则指定其末行。指定为第一行的各行互异，指定为末行的也互异。第一个块另付一份。固定 $I_i$，长度至多 $h_i$ 且相交的各区间均含在将它向两边各延长 $h_i$ 的区间内。按指定行，至多 $6h_i+1$ 个。展开平方时，每个这样的 $I_j$ 给
$$
                       |I_i\cap I_j|/(h_i h_j)\le1/h_i .
$$
每对按较长者计，两个次序都计入即得。$\square$

若每步两端移动及带首末高度均有固定上界，两条边界概率还给出以下估计。任一行 $y$ 所遇组数期望至多 $1+C D_y$。确实在这行出现的连续区间中，每多一组就要有一处选中的间隙，按相邻块高度求和即可。该行所遇各组中，若每组给每块一次使用，且仅在分界为 $y$ 或 $y+1$ 时才记，则期望使用次数最多 $C D_y$。后者只用给定边界后的均匀选择。

以下将让整批操作共用一个分界。式 (2) 控制同一条行在不同组中反复使用的费用，组内的使用相关性并不需要消除。

<a id="english"></a>

## English proof

### 1. Monotone strips

Take a whole component of 633 whose column contact graph is a path traversing every intermediate column from one red side to the other. Align the integer row coordinates along it. Suppose the two ends are nondecreasing in suitable orientations. Group consecutive columns with identical ends into maximal blocks. Write their row intervals as $I_i=[a_i,b_i)$, of heights $h_i\ge2$, for $1\le i\le m$. Here $m$ counts blocks in the strip. We have $a_i\le a_{i+1}<b_i\le b_{i+1}$, with at least one end moving in each step. A row $y$ denotes $[y,y+1)$. Its blocks are consecutive and it continues across their seams by 653.

Set $L_i=1+(a_{i+1}-a_i)+(b_{i+1}-b_i)$ and $v_i=L_i/\min(h_i,h_{i+1})$ at internal gaps. Use $L_0=h_1,L_m=h_m$ at the mandatory ends. Every unit of displacement accounts for an exposed red side, so $\sum L_i=O(P)$ including both ends, with $P$ the boundary size.

### 2. Random groups

**Lemma 1.** Partition the blocks into consecutive groups so that for each group $[l,r]$ we have $\sum_{l\le i<r}L_i\le H/4$, where $H$ is its minimum height. The probability of choosing two distinct boundaries is at most the product of their probabilities. Each internal gap has probability $O(\min(1,v_i))$, hence $O(L_i/h_k)$ for either adjacent block $k$.

Take $\eta=1/64$. Select gaps of value at least $\eta$. Within each remaining run accumulate values from the left until first reaching $\eta$, then start again. Each full batch has value in $[\eta,2\eta)$. Choose one gap proportionally to value in each full batch independently. Ignore the last incomplete batch. Distinct gaps are mutually exclusive within a batch and independent across batches. Since adjacent heights differ by at most $L_i$, the bound in terms of either height follows by considering whether their ratio exceeds two.

Consecutive chosen boundaries enclose at most $4\eta$ total unselected value from two partial batches or one partial batch and a remainder. For the largest height $H'$ this gives $H'-H\le\sum_{l\le i<r}L_i\le4\eta H'$. The sum is at most $H/15$. $\square$

Independently for each group conditional on all boundaries, choose a uniform integer $a_r<f<b_l$. There are at least $H/4$ choices since the common height is at least $3H/4$ and $H\ge2$. For any member $i$ the conditional probability of a prescribed fold is $O(1/h_i)$.

### 3. A sum of squares

**Lemma 2.** Put $D_y=\sum_{i:y\in I_i}1/h_i$. Then $\sum_y D_y^2=O(m)$ for arbitrary jumps.

Except for the first block assign its first row to each block whose lower end increases, and its last row otherwise. Each assignment type uses distinct rows. For fixed $i$, intervals no longer than $I_i$ that meet it lie in its extension by $h_i$ on both sides. There are at most $6h_i+1$ by the assignments. Each contributes $|I_i\cap I_j|/(h_i h_j)\le1/h_i$ to the square expansion. Charge to the longer interval and allow both orders. $\square$

For bounded jumps and bounded first and last heights, a row meets at most $1+O(D_y)$ groups in expectation by counting selected gaps between its consecutive blocks. Giving one use per incident block only when $f=y$ or $f=y+1$ costs $O(D_y)$ in expectation by conditional uniformity. All operations of a group can share the choice of fold.
