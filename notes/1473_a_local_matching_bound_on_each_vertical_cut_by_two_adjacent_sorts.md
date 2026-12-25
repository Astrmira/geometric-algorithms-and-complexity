# 1473　两次相邻排序把矩形选边数分摊到每条竖直割线上的匹配

2026-12-25 UTC · 手册第 2 问 · [矩形第二选择](1429_the_second_selection_lemma_for_axis_parallel_rectangles_at_every_density.md#english) · [单端熵估计](1471_a_one_sided_entropy_bound_for_rectangle_selection_with_a_triply_logarithmic_loss.md#main) · [English proof](#english)

<a id="main"></a>

## 1　按割线求和

设有 $n$ 个标号，分为起点和终点。两条全序记为 $x,y$。取一批互异的起终点对 $p z$，每对的起点在两条全序中都排在终点之前。第 $i$ 个横坐标间隙和第 $j$ 个纵坐标间隙的交点所覆盖的边，正是
$$
           p\in A_i\cap B_j,\qquad z\notin A_i\cup B_j,
$$
其中 $A_i,B_j$ 是两个序的前 $i,j$ 个标号。记这些边的最大匹配数为 $k(i,j)$，允许两侧的空前缀与满前缀。

**定理 1。** 若边数为 $m$，则
$$
                       m\le 2\sum_{i=1}^{n-1}\max_{0\le j\le n} k(i,j).
$$
更强地，存在一个排列，其逆序数至少为 $m$，第 $i$ 道割线处向一侧移过这道割线的元素数至多为 $\max_j k(i,j)$。还可以同时指定一个由排序确定的 $j=j(i)$，满足相应的逐割线上界。

这里采用 [Milojević 等人第 4 节](https://arxiv.org/pdf/2611.21416v4#page=15) 用禁用比较器研究相交边的思路。矩形允许直接通过两个坐标序。我们在中间的纵坐标序读取割线，用二值前缀计数的等式反推一列集合，证明逐割线的匹配结论。以下证明独立于一般直线图的相交边界。

## 2　逐割线证明

先把标号的 $x$ 序用相邻交换变成 $y$ 序，再把 $y$ 序变成 $x$ 序的逆序。两次都只交换相对于目标次序逆序的相邻对。每一对标号恰好交换一次。所有选边都在第二次交换，且起点在交换前排在终点前面。

另在这 $n$ 个位置放入数值 $n,\ldots,1$。每次标号交换时，在相同的两个位置将数值从小到大排列，惟选边所对应的比较器停用。标号仍照常交换。最后数值的逆序数至少是 $m$，因为只有 $\binom n2-m$ 次有效比较。

固定 $1\le i<n$，将最大的 $i$ 个数染成 $1$，其余染成 $0$。第 $t$ 步后前 $a$ 位的 $1$ 数记为 $c_t(a)$。若该步在位置 $a,a+1$ 做有效比较，
$$
                 c_t(a)=\max(c_{t-1}(a-1),\,c_{t-1}(a+1)-1).
$$
别的前缀不变。停用时所有前缀不变。从最后时刻 $N$ 的 $a_N=n-i$ 出发，按上式选取达到最大值的前驱 $a_{t-1}$，在不变处取 $a_{t-1}=a_t$。设 $d_i=c_N(n-i)$，则
$$
              i-d_i=(i-a_0)_++\#\{t:a_{t-1}=a_t+1\}.             \tag{1}
$$

观察各时刻标号序的前 $a_t$ 个元素组成的集合。在有效比较处集合只增一个、减一个或不变。在停用比较处，若标号交换跨过了前缀边界，则出去一个起点，进来它的终点。称之为一次转移。先把 $A=A_i$ 调整到初始前缀，按每删一个元素计一次，增加免费。此后只计有效比较的删除。总次数就是 (1)。中间的集合为 $B=B_j$，最后为 $A^c$。

第一次排序没有转移，至少花掉 $|A\setminus B|$ 次删除。第二次中 $A\cap B$ 的每个标号都必须出去。设其中有 $u$ 个没有付费删除过。它们是起点，各选一次使它们出去的转移。记 $r_z$ 为这样选出的进入终点 $z$ 的次数。终点只能经付费删除出去。因此每个终点在第二次排序中至少要付
$$
             \max(0,{\bf1}_{z\in B}+r_z-{\bf1}_{z\notin A})
$$
次。这已经包含了当 $z\in A\cap B$ 时必须支付的一次。在基数 $|A\cap B|-u$ 之外，至少还需支付
$$
              u-|\{z\notin A\cup B:r_z>0\}|
$$
次。每个后一集合中的终点各保留一条选出的转移，起点互不相同，形成大小至多为 $k(i,j)$ 的匹配。合计 $i-d_i\ge i-k(i,j)$。

最后，每个值从原定的递增位置到实际位置的正向位移之和为 $\sum_i d_i$，反向亦同。若逆序对的数值为 $a>b$，位置为 $u<v$，则在 $v\le a$ 时将它记在 $a$ 移过的位置 $v$，在 $v>a$ 时记在 $b$ 移过的数值 $a$。两种计数各自都无重复，故逆序数至多 $2\sum_i d_i$。这证明了定理。

若原来有相同坐标，在每条轴上把同值的起点排在同值的终点前面，组内任意破同。把间隙映回原轴时，可取相邻两值之间的任意一点，值相同时取该值。由此保留闭矩形的公共点。

<a id="english"></a>

# A local matching bound on each vertical cut by two adjacent sorts

**Abstract.** We bound the size of a bipartite graph of comparable pairs in two total orders by twice the sum, over vertical cuts, of the largest matching whose rectangles pass through one point on the cut. The proof tracks the displacement at each cut of a single permutation. It uses two adjacent sorts and a binary prefix recurrence.

## 1. Statement

Let $n$ labels be divided into sources and targets, with two total orders $x,y$ on the labels. Each of $m$ distinct edges $pz$ goes from a source to a target later in both orders. Write $A_i,B_j$ for the first $i,j$ labels in the respective orders. Put
$$
            k(i,j)=\text{maximum matching size on edges with }
                       p\in A_i\cap B_j,\quad z\notin A_i\cup B_j .
$$
These are precisely the edges whose rectangles contain the meeting point of gaps $i,j$ on the two axes. Allow the empty and full prefixes.

**Theorem 1.** There is a permutation with at least $m$ inversions such that for every $1\le i<n$, at most $\max_j k(i,j)$ of its largest $i$ entries are in the first $n-i$ positions. In particular
$$
                           m\le 2\sum_{i=1}^{n-1}\max_j k(i,j).       \tag{1}
$$

We use the idea of disabling comparators from [Section 4 of Milojević, Morawski, Pach, Sadhu, Sudakov, Tardos, Tomon and Zeng](https://arxiv.org/pdf/2611.21416v4#page=15). For boxes we pass directly through the second coordinate order, read a separate gap there for each first-coordinate cut, and count entries and exits of individual labels. We include the full argument. No crossing bound for straight-line graphs is needed.

## 2. Two sorts

Sort the labels from $x$ order to $y$ order, then from $y$ order to reverse $x$ order. In each sort exchange adjacent pairs inverted with respect to its destination until sorted. Every unordered pair exchanges exactly once overall. All edges exchange in the second sort with the source preceding the target immediately before the exchange.

Independently put numbers $n,n-1,\ldots,1$ on the positions. At each exchange of labels compare the numbers at the same positions, placing the smaller first, except that comparisons corresponding to edges are disabled. The labels still exchange at disabled gates. The final number permutation has at least $m$ inversions since only $\binom n2-m$ comparisons can remove inversions and each removes at most one.

Fix $1\le i<n$ and color the largest $i$ numbers one, all other numbers zero. At time $t$ let $c_t(a)$ count ones in the first $a$ positions. At an active comparison on positions $a,a+1$,
$$
                    c_t(a)=\max(c_{t-1}(a-1),c_{t-1}(a+1)-1).
$$
All other prefix counts are unchanged. A disabled gate changes none of the prefix counts.

Let $N=\binom n2$, set $a_N=n-i$, and put $d_i=c_N(a_N)$. Trace the recurrence backwards. At a changed rule use either maximizing predecessor for $a_{t-1}$. At an unchanged rule put $a_{t-1}=a_t$. Since $c_0(a)=\min(i,a)$,
$$
               i-d_i=(i-a_0)_++|\{t:a_{t-1}=a_t+1\}|.              \tag{2}
$$
The recurrence is used whenever the active gate straddles the specified prefix boundary, even if the numerical count stayed the same.

## 3. A matching on the intermediate cut

Follow the sets of labels in the first $a_t$ positions. At active gates a set can gain one label, lose one, or stay fixed, by the predecessor rule and the exchange of adjacent labels. At a disabled gate straddling the boundary a source leaves and its target enters. Call this a transfer. Other disabled gates leave the set unchanged.

Start at $A=A_i$ and adjust to the first prefix at cost one per deletion with free insertions. Subsequently count only deletions at active gates. The total cost is (2). The set between the sorts is $B=B_j$ for a particular $j$, and the final set is $A^c$.

There are no transfers in the first sort, so it costs at least $|A\setminus B|$. In the second sort all members of $A\cap B$ must leave. Let $u$ of them have no paid deletion there. These are sources. Select one departure by transfer for each. For each target $z$ let $r_z$ be the number of selected transfers into it. A target can exit only by paid deletion, so its cost during the second sort is at least
$$
                     \max(0,{\bf1}_{z\in B}+r_z-{\bf1}_{z\notin A}).
$$
This includes one required deletion when $z\in A\cap B$. Beyond the baseline $|A\cap B|-u$ for sources and targets together, we must therefore pay at least
$$
                      u-|\{z\notin A\cup B:r_z>0\}|.
$$
Retain one selected transfer to each target in the displayed set. Their sources are distinct by selection. They form a matching counted by $k(i,j)$. Altogether $i-d_i\ge i-k(i,j)$, proving the displacement assertion.

For completeness, charge an inversion of values $a>b$ at positions $u<v$ to the displacement of $a$ at position $v$ if $v\le a$, and to the displacement of $b$ at value $a$ if $v>a$. At each entry of the permutation these charges use distinct units of the distance from its position to its value. Thus the inversion count is at most the sum of those distances, which is $2\sum_i d_i$ by counting entries across each cut in both directions. This proves (1). $\square$

When coordinates coincide, place sources before targets within each tie on each axis, with arbitrary remaining tie breaking. A gap maps back to any point between the corresponding adjacent coordinates, possibly their common value. All common points so obtained belong to the original closed rectangles.
