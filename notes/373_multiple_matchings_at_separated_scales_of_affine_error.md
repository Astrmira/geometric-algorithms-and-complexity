# 373　多个互相分离的仿射误差区间上的三元匹配

2026-12-17 · [English proof](#english) · [重数估计](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#main) · [高度恢复](372_affine_height_recovery_on_arbitrary_planar_inputs.md#main)

<a id="main"></a>

## 1　既数误差区间，又数每个区间中的独立见证

给定横坐标表 $X$ 和高度表 $Y$。横坐标满足 $x_u<x_z<x_v$ 的三个标号，记
$$
   e_{uzv}(Y)=\left|Y_z-\frac{x_v-x_z}{x_v-x_u}Y_u
                            -\frac{x_z-x_u}{x_v-x_u}Y_v\right|.
$$
取若干有限正闭区间 $[A_b,B_b]$，按顺序有 $A_{b+1}\ge 2B_b$。每区间选一批标号互不相交的三元组，要求相应误差均在此区间内。不同区间可复用标号。记匹配大小之和的最大值为 $\mathcal M_X(Y)$。一次误差计入至多一个区间。

考虑 $N=rm$ 个标号上的 $J$ 行，每行 $m$ 项，行内横坐标互异。$R\to\infty$，$L=\log(2R)$，$J\le R^{O(1)}$，$m\ge L^{20}$。设 $T\ge1$，令
$$
                    D=J/r,\qquad D/T\ge R^{c_0}
$$
对某个固定 $c_0>0$。行按 $0<H_1\le\cdots\le H_J$ 排列。第 $i$ 行在某仿射函数的竖直半宽 $H_i/100$ 内。对每个仿射函数 $g$、$w\ge0$ 及正整数 $t$ 要求
$$
 \#\{u\in S_i: |y_u-g(x_u)|\le w,\quad
       \#\{j<i:u\in S_j,\ H_j\ge16w\}\ge t\}
                  \le C(TmL^2/t+L).                               \tag{1}
$$

固定标号集 $U$。设有至少 $\gamma J$ 行满足 $|S_i\cap U|\ge\beta m$ 且 $H_i\ge\tau$，其中 $\gamma,\beta>0$ 固定，$\tau\ge0$。只选这些行。给 $U$ 中每项一个估计 $\widehat y_u$，$|\widehat y_u-y_u|\le C_*\tau$，$C_*$ 固定。

**定理 1。** 在 $U$ 上可取同一批误差区间与三元匹配，对真实高度及上述**一切**估计同时有效。总匹配大小至少为
$$
            \boxed{\Omega\!\left(\frac{N D}{T L^7}\right).}         \tag{2}
$$
每个使用的区间都有 $\Omega((m/L^2)^3)$ 个不同的合格三元组，这些额外三元组不要求无交。因此区间数 $g$ 满足
$$
                \Omega(D/(T L^7))\le g\le O(r^3 L^6).             \tag{3}
$$
常数可依赖 $C,\beta,\gamma,C_*,c_0$ 及 $J$ 的多项式上界。本定理没有横坐标条件，亦不要求先做高度恢复。

<a id="time"></a>

## 2　取第 $t$ 次先前使用的时间差

取 $t=\lceil T L^6\rceil$。一律按原行号计时，只在所选的行里数每个 $u\in U$ 的使用次数。每个标号略过最初 $t$ 次，合计至多 $Nt=o(Jm)$ 次。对剩余出现 $(i,u)$，记此前倒数第 $t$ 次所在行号为 $j(i,u)$。按
$$
                       w\le i-j(i,u)<2w
$$
分档，$w$ 为二的非负整数次幂。每行每档若剩余项数少于 $m/L^2$ 就删除该行此档。档数 $O(L)$，共再删 $O(Jm/L)$ 次。于是可固定一个 $w$ 使该档保有 $\Omega(Jm/L)$ 次出现。写 $V_i$ 为各行在此档的剩余标号集，非空时 $|V_i|\ge m/L^2$。

将原行号分为块 $bw+1,\ldots,(b+1)w$，最后一块可短。每块中每个标号至多在 $t$ 个 $V_i$ 中出现。否则第 $t+1$ 次的倒数第 $t$ 次先前使用也在本块，时间差小于 $w$。另一方面，$V_i$ 中每项都有至少 $t$ 次先前使用位于第 $b-2$ 块至当前行之前，负块号忽略。

按 $b$ 模三取出现次数最多的一类，只留其中非空块。记每块的
$$
     h_b=\max(\tau,H_{\max(1,(b-2)w+1)}),\qquad
     H_b^+=H_{\min(J,(b+1)w)} .
$$
则每项的这 $t$ 次使用均有高度至少 $h_b$。后一保留块的 $h$ 至少为前一保留块的 $H^+$。

<a id="triples"></a>

## 3　同一块中的误差和匹配

对块 $b$ 中每个非空 $V_i$，任一竖直半宽 $h_b/16$ 的仿射带按 (1) 至多含
$$
                 C(m/L^4+L)=o(m/L^2)
$$
个 $V_i$ 中的标号。从 $V_i$ 横序最前、最后各四分之一分别取一个端点 $u,v$，在中间一半取 $z$。对每对端点，除 $o(|V_i|)$ 个中间项外，用过两端的直线作带中心得到
$$
                   h_b/16< e_{uzv}(y)\le H_i/50\le H_b^+/50 .     \tag{4}
$$
上界来自所在行的窄带及内插的非负系数。这给出 $\Omega(|V_i|^3)$ 个合格三元组。特别地 $H_b^+>(50/16)h_b$。

删除 $h_b\le64 C_*\tau$ 的保留块。因 $h_b\ge\tau$ 且相邻保留块的下端增长因子大于 $50/16$，只需删 $O_{C_*}(1)$ 块。当 $\tau=0$ 时不必删。每块损失至多 $Nt$ 次出现，合计 $o(Jm/L)$。误差由估计引起的变动至多 $2C_*\tau$，故 (4) 的真实和估计值均在
$$
                         [h_b/32,H_b^+/40]                          \tag{5}
$$
内。取剩余块按顺序奇偶中出现次数较多的一份。相邻入选块之间至少跳过一份非空块，故下一下端与上一上端之比大于 $(50/16)(40/32)>2$。

在每个入选块内，取所有 (4) 中三元组的一个极大匹配。其端点集 $W_b$ 碰到每个合格三元组。某行 $V_i$ 的每个标号只能碰到 $O(|V_i|^2)$ 个该行三元组，所以 $|W_b\cap V_i|=\Omega(|V_i|)$。按块中每标号至多出现 $t$ 次，
$$
                    |W_b|\ge \Omega\!\left(
                          \frac1t\sum_{i\text{ 在块内}}|V_i|\right).
$$
匹配大小是 $|W_b|/3$。对块求和得 $\Omega(Jm/(tL))$，即 (2)。每个匹配至多 $N/3$，给出 (3) 下界。不同区间有不交的三元组清单，每份至少 $\Omega((m/L^2)^3)$ 项，总数至多 $N^3$，得到上界。$\square$

这里选取时间差的一档有两种作用。上端保证同一批点的三点偏差不会太小，下端使局部使用次数至多为 $t$。若只取等行数的连续块，则第二项控制会丢失。

<a id="english"></a>

## English proof

For a table of abscissae $X$ and heights $Y$ let $e_{uzv}(Y)$ be the absolute deviation at $x_z$ from linear interpolation between $u,v$, where $x_u<x_z<x_v$. Take finite positive closed intervals $[A_b,B_b]$ with $A_{b+1}\ge2B_b$. In each interval choose a matching of triples with error in that interval, meaning that their label sets are pairwise disjoint there. Reuse between intervals is allowed. Write $\mathcal M_X(Y)$ for the maximum sum of matching sizes.

Consider $J\le R^{O(1)}$ rows of size $m\ge L^{20}$ on $N=rm$ labels, where $L=\log(2R)$. Abscissae are distinct within rows. Let $T\ge1$, $D=J/r$, $D/T\ge R^{c_0}$ for fixed $c_0>0$. Each row lies in a vertical affine band of half-width $H_i/100$, with nondecreasing positive $H_i$. Assume (1) for all affine $g$, $w\ge0$ and positive integers $t$. On at least $\gamma J$ rows let $|S_i\cap U|\ge\beta m$ and $H_i\ge\tau$, where $\gamma,\beta>0$ are fixed, $U$ is a fixed label set and $\tau\ge0$. Estimates on $U$ may differ from true heights by at most $C_*\tau$ for fixed $C_*$.

**Theorem 1.** There are common intervals and matchings on $U$ valid for the true heights and simultaneously for all these estimates, of total size $\Omega(ND/(TL^7))$. Each interval admits $\Omega((m/L^2)^3)$ distinct qualifying triples, allowing overlaps on this additional list. Thus the number $g$ of intervals satisfies
$$
                       \Omega(D/(TL^7))\le g\le O(r^3L^6).
$$
Constants can depend on $C,\beta,\gamma,C_*,c_0$ and the polynomial bound on $J$.

**Time gaps.** Put $t=\lceil TL^6\rceil$. Count uses of labels in $U$ only in the selected rows, keeping the original row numbers as times. Omit the first $t$ uses of each label, at most $Nt=o(Jm)$ occurrences. For each remaining $(i,u)$ let $j(i,u)$ be the time of the $t$-th previous use. Group by $w\le i-j(i,u)<2w$ for dyadic integers $w\ge1$. Discard groups within a row of size less than $m/L^2$. There are $O(L)$ choices of $w$, costing $O(Jm/L)$ further occurrences in all. Fix a common $w$ retaining $\Omega(Jm/L)$ occurrences. Call its sets $V_i$.

Divide times into blocks $bw+1,\ldots,(b+1)w$, truncating the last. A label belongs to at most $t$ sets $V_i$ in a block, since otherwise the gap for its $(t+1)$-st use there would be less than $w$. Conversely, each occurrence in $V_i$ has at least $t$ earlier uses from block $b-2$ through time $i-1$, ignoring negative blocks.

Retain the residue class of $b$ modulo three with most occurrences and omit empty blocks. Set
$$
       h_b=\max(\tau,H_{\max(1,(b-2)w+1)}),\qquad
       H_b^+=H_{\min(J,(b+1)w)}.
$$
These $t$ prior uses all have height at least $h_b$. The next retained block has $h$ at least the preceding $H^+$.

**Matching within a block.** By (1) any affine band of vertical half-width $h_b/16$ contains at most $C(m/L^4+L)=o(m/L^2)$ labels of a nonempty $V_i$. Select endpoints $u,v$ from the first and last quarters of $V_i$ by horizontal rank and $z$ from the middle half. For each endpoint pair center the band on the line through the endpoints. Except for $o(|V_i|)$ middle labels,
$$
                     h_b/16<e_{uzv}(y)\le H_i/50\le H_b^+/50 .
$$
The upper bound uses the row band and nonnegative interpolation weights. Thus there are $\Omega(|V_i|^3)$ qualifying triples and $H_b^+>(50/16)h_b$.

Discard blocks with $h_b\le64C_*\tau$. The geometric growth and $h_b\ge\tau$ cost at most $O_{C_*}(1)$ blocks, none if $\tau=0$. Each costs at most $Nt$ occurrences, hence the loss is $o(Jm/L)$. Changing the heights changes any error by at most $2C_*\tau$. Consequently the true and all estimated errors above lie in $[h_b/32,H_b^+/40]$. Take the heavier of the alternating subsequences of remaining blocks. Between consecutive chosen blocks one nonempty block is skipped, so the next lower endpoint divided by the preceding upper endpoint exceeds $(50/16)(40/32)>2$.

In each chosen block take a maximal matching of the qualifying triples. Its vertex set $W_b$ meets every such triple. A label in $V_i$ can meet only $O(|V_i|^2)$ of the triples counted in that row, so $|W_b\cap V_i|=\Omega(|V_i|)$. Each label occurs at most $t$ times in this block. Therefore $|W_b|\ge\Omega(t^{-1}\sum_i|V_i|)$ within the block. The matching size is $|W_b|/3$. Summing gives $\Omega(Jm/(tL))$ as required. Each matching has size at most $N/3$. The extra lists of qualifying triples from distinct intervals are disjoint and have at most $N^3$ triples between them. These two facts give the bounds on $g$. $\square$

The upper limit on each time gap prevents the errors from being too small, while its lower limit caps uses of a label within a block.
