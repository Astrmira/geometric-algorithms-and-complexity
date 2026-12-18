# 577　用多项式容量把红色间隔的排序费用化成指定重数的选择数

2026-12-18 · [English proof](#english) · [前缀纪录](575_inserting_red_intervals_and_charging_only_blue_prefix_records.md#record) · [截断矩](576_a_summable_tail_and_the_fragmentation_of_repeated_true_pairs.md#main) · [Gurvits 推论 2.5](https://arxiv.org/pdf/0711.3496#page=8)

<a id="main"></a>

## 1　每张表先指定一个位置

给 $q$ 张非空有序表 $W$，每张表内符号互异，不同表可以完全相同，表的身份保留。对每张表任意指定一个位置 $h_W$，该位置的符号为 $b_W$，从此位置起到表尾的符号集记作 $S_W$，含 $b_W$。令 $c_e=\#\{W:b_W=e\}$。从每个 $S_W$ 中各取一个符号，要求每个符号 $e$ 恰被取 $c_e$ 次。这样的选择数为
$$
            Z=[z^c]\prod_W\left(\sum_{e\in S_W}z_e\right)\ge1 .
$$
计数只分选择的符号，不给同一符号的多次使用编号。若只用一张表的一个固定长度前缀来限制 $h_W$，尾部仍须全部列入 $S_W$。

**定理 1。** 存在一个全体符号共用的排列 $\pi$，使
$$
              \sum_W R_\pi(W)\le \sum_W h_W+q+\ln Z .             \tag{1}
$$
故在 575 的两端有
$$
                    \tau_0=O(N+\sum_W h_W+\ln Z).                \tag{2}
$$
特别地，总位置预算 $O(N)$ 时，只要某一套指定方式有 $Z\le\exp(O(N))$，就有精确端的线性费用。没有要求各表实际交点数的乘积也这么小。

<a id="race"></a>

## 2　非均匀次序

对每个符号给正数 $w_e$，以此为速率各自独立取指数随机变量，按从小到大排序。在一张表中记 $s_j$ 为前 $j$ 项权之和。第 $j$ 项成为纪录的概率为 $w_{e_j}/s_j$，由同时比较前 $j$ 个时钟即得。对前 $h_W-1$ 项直接收费，对余表只比较余表内的纪录。记余表前缀权为 $t_j$，从头重新编号。有
$$
           \sum_{j\ge2}\frac{t_j-t_{j-1}}{t_j}
              \le\sum_{j\ge2}\ln(t_j/t_{j-1}).
$$
所以期望纪录数至多 $h_W+\ln(\sum_{e\in S_W}w_e/w_{b_W})$。对所有表用同一批权，给总期望的权相关部分取下确界，得到 $\ln C$，其中
$$
             C=\inf_{w>0}
                  \frac{\prod_W(\sum_{e\in S_W}w_e)}
                       {\prod_e w_e^{c_e}}.
$$
最优排列的费用不超过每一个期望，故下确界无需取到。$c_e=0$ 的符号在分子中可以一齐令权趋于零。每个因子仍至少含指定项。

<a id="capacity"></a>

## 3　从连续量回到整数选择

有
$$
                          Z\le C\le e^q Z .                     \tag{3}
$$
左边来自系数非负。设 $q\ge1$，只保留 $c_e>0$ 的符号。把每个 $z_e$ 换成 $c_e$ 个新变量的算术平均，得到 $q$ 变量 $q$ 次齐次多项式 $P$。它是非负系数非零线性式之积，所有自变量实部严格为正时不为零。其通常容量恰为 $C$，因为给定各组平均数时，全体新变量乘积在各组内部相等时最大。全体新变量各取一次的系数为
$$
                         Z\prod_e c_e!/c_e^{c_e}.
$$
确实只有原来的 $z^c$ 项能贡献。由 [Gurvits 式 (14)](https://arxiv.org/pdf/0711.3496#page=8)，该系数至少为 $(q!/q^q)C$。用 $q!/q^q\ge e^{-q}$ 及每个组因子至多一，即得 (3)。空表族取 $Z=C=1$。代入第 2 节即证 (1)，再用 575 证明 (2)。$\square$

将每个允许选择画成一条 $b_W\to e$ 的弧，弧带表号。合法选择在每个符号处入度等于出度。每条被用的非自环弧都在有向圈上。故可先把每张表限制到其指定符号所在的强连通分支，不改变 $Z$。若各表只剩指定项，(1) 的对数项为零。

<a id="inverse"></a>

## 4　超线性反例需要哪一种整数交换

假设沿一般位置序列 $\tau_0/N\to\infty$。以下任选固定整数 $D,K,T\ge1$、固定 $\delta>0$，以及**任意**满足 $\sum_W h_W=O(N)$ 的指定。先把 $f\notin B_D$ 或长度不超过 $2K$ 的有向表全部去掉。只对余表计算 $c_e,S_W,Z$。被去掉的表对任意排列只付 $O_{D,K}(N)$，由 576 第 1 节证明中的名单外界和总表数即知。由 (1)–(2)，仍有 $\ln Z/N\to\infty$。

**推论 2。** 可在上述选择中固定一部分表的取值，在其他表中删去一部分候选，保留 $\exp(\omega(N))$ 种有同一剩余重数向量的选择。允许变化的部分同时满足以下条件。

1. 每张表都来自 [576 式 (3)](576_a_summable_tail_and_the_fragmentation_of_repeated_true_pairs.md#gaps) 的 $\mathcal B\cap B_D$。每种可选红间隔在这张表上离两端都超过前后各 $K$ 项的范围，又在某张原保留表的指定位置出现。
2. 以可变表和仍被使用的红间隔为两部，边只保留在某个剩余选择中真正用到的关联。两部最小度都超过 $T$。任一红间隔因此接触超过 $T/2$ 对不同的真实标签。
3. 在任意两个保留选择之间，改变的表可以分解为按红间隔首尾相接的交换圈，一张改变的表给一条从旧值指向新值的弧。

**证明。** 对 $f\notin\mathcal B$ 的所有表，哪怕逐表独立选取，选择数的对数也至多为 $\sum_{I}2\ln d_I=O_\delta(N)$，这里仅数非空间隔，用 576 第 2 节的凹性估计。固定取值最常见的一组。其余表分别记录所选项是否落在首尾各 $K$ 项，若是则记录具体项。每表至多 $2K+1$ 种记录，再固定最常见的一组。总损失至多 $\exp(O_{\delta,K}(N))$ 倍。被固定的表可以从需求中逐项扣去。未固定的表仍使用原来的候选后缀，除去首尾的禁项。

反复删除低度点。若一张表至多有 $T$ 个真正可用项，固定出现最多的一个，删表并扣需求。若某符号只在至多 $T$ 张表中真正可用，固定使用它的整组表，至多有 $2^T$ 种可能，然后删掉它和这些表。每次只在当前剩余的选择中取最多的一类，顺便去掉再无用途的边。两部顶点总数 $O(N)$，损失总倍数至多 $\exp(O_T(N))$，因而不可能删空。

同一红间隔沿一个原竖直墙平面前进。同一对真三角形的交线至多横穿该平面一次，那个横穿只给两个方向的表，故一个红间隔在同一对下至多出现两次。最后，选择间的入出平衡来自剩余重数相同，逐圈取出即可。$\square$

固定其他表以后，剩余重数未必等于可变表原有的指定次数。这里保住的是一个共同的重数向量。大量合法交换是精确端失败的必要条件，未推出任何四面体数下界。

<a id="english"></a>

## English proof

Let $q$ nonempty lists be given, with distinct symbols within each list. Identical lists retain their identities. In every $W$ choose any position $h_W$ with symbol $b_W$. Write $S_W$ for the suffix starting there, including $b_W$, and $c_e$ for the number of times $e$ was designated. Put
$$
              Z=[z^c]\prod_W\left(\sum_{e\in S_W}z_e\right).
$$
This counts assignments choosing one symbol per suffix with prescribed multiplicities, without labelling occurrences of the same symbol. The designated assignment gives $Z\ge1$.

**Theorem.** Some common priority order satisfies
$$
                   \sum_W R_\pi(W)\le\sum_W h_W+q+\ln Z.
$$
Thus in Note 575 the exact spatial cost is $O(N+\sum_W h_W+\ln Z)$. A linear position budget and at most exponentially many assignments in $N$ suffice.

**Proof.** Use independent exponential clocks of rates $w_e>0$. A prefix ends in a record with probability equal to its last rate divided by its total rate. Pay for the first $h_W-1$ positions directly, then bound further records by those within the suffix. With suffix prefix sums $t_j$, the first suffix item costs one and each later one costs $(t_j-t_{j-1})/t_j\le\ln(t_j/t_{j-1})$ in expectation. Telescoping and summing gives the bound with $C$ in place of $Z$ and without $q$, where
$$
                 C=\inf_{w>0}
                          \frac{\prod_W(\sum_{e\in S_W}w_e)}
                               {\prod_e w_e^{c_e}}.
$$
The minimum over orders is bounded by each expectation, so no attainment of this infimum is needed. Symbols of zero demand can be sent to zero in the numerator.

Nonnegative coefficients imply $Z\le C$. For $q\ge1$ replace every remaining variable by the arithmetic mean of $c_e$ new variables. This gives a homogeneous product of $q$ nonzero linear forms in $q$ variables with nonnegative coefficients, nonvanishing when all real parts are positive. Its ordinary capacity equals $C$ by maximizing the product at fixed group means. Its squarefree full coefficient is $Z\prod_e c_e!/c_e^{c_e}$ since only the original monomial of degree vector $c$ contributes. By [Gurvits, Corollary 2.5](https://arxiv.org/pdf/0711.3496#page=8) this coefficient is at least $(q!/q^q)C$. Hence $C\le e^q Z$. The empty case has $C=Z=1$. Apply Note 575. $\square$

The directed arcs $b_W\to e$ labelled by the choosing list have balanced in- and out-degrees in each feasible assignment. Thus all used arcs belong to directed cycles. Restricting each suffix to the strongly connected component of its designated symbol leaves $Z$ unchanged.

**Inverse consequence.** Suppose $\tau_0/N\to\infty$ along generic inputs. Fix integers $D,K,T\ge1$, fixed $\delta>0$ and any designations of total position cost $O(N)$. Drop lists outside $B_D$ or of length at most $2K$ before computing demands. Their deterministic cost is $O_{D,K}(N)$ by the off-list bound in Note 576 and the number of lists. Necessarily $\ln Z/N\to\infty$ on the retained family.

One can fix some assignments and restrict choices on the rest while preserving $\exp(\omega(N))$ assignments of identical remaining multiplicities. The variable lists lie on $\mathcal B\cap B_D$ of Note 576. Every available choice avoids the first and last $K$ positions and is designated somewhere in the original retained family. The bipartite graph of variable lists and remaining symbols, keeping only edges used by some surviving assignment, has minimum degree greater than $T$ on both sides. Each such red interval meets more than $T/2$ distinct true pairs.

Indeed, the log of the product of list lengths outside $\mathcal B$ is $O_\delta(N)$ by the same concavity bound as in Note 576. Freeze the most frequent joint assignment there. Next record an exact position when it lies in the first or last $K$ items and a single flag otherwise. There are at most $(2K+1)^q$ patterns. Keep the most frequent, subtracting fixed choices from the demands. For any list of degree at most $T$, fix its most frequent choice and remove it. For any symbol of degree at most $T$, freeze the exact set of lists using it, at most $2^T$ possibilities, then remove that symbol and those lists. Always use a most frequent pattern and remove unused edges. There are $O(N)$ vertices initially, so the total loss is at most exponential in $N$ and a nonempty core survives. A red interval lies on a single vertical wall plane. A true pair crosses that plane at most once, contributing at most two orientations. This gives the distinct-pair count.

Differences of surviving assignments decompose into directed cycles of changes from old to new symbols because the remaining histograms agree. These histograms need not coincide with the original designations restricted to variable lists. This necessary condition for failure is not a lower bound for tetrahedral subdivisions.
