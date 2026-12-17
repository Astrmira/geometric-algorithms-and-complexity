# 354　行长可变时的密度选择与块内集中

2026-12-17 · [English proof](#english) · [平移重数](353_counting_all_earlier_translations_in_planar_weak_nets.md#main) · [三位置恢复](356_recovery_with_many_block_choices_at_each_position.md#main)

<a id="main"></a>

## 1　在行长下限处仍可比较

设 $0<a<1$，$p=1+a$，$L=\log(2R)$。$n_0$ 个标号上有 $M>0$ 行，每行 $K$ 个不同标号，$K\ge L^{20}(n_0/K)^a$。可选取若干行，限制到 $N$ 个标号，并在每个所选行内各留 $m$ 项。写 $J$ 为所选行数，$r=N/m$，$D=J/r$。

**引理 1。** 在 $m\ge L^{20}r^a$ 下，使
$$
                   J r^{-p}m                                        \tag{1}
$$
最大。令 $T=K/m$。则
$$
        \frac{D}{T}\ge r^a M(n_0/K)^{-p}.                            \tag{2}
$$
对当前标号集的非空子集 $W$，置 $w=|W|/N$。若 $0<\lambda\le1$ 且 $\lambda\ge w^{a/p}$，则
$$
       \#\{i: |S_i\cap W|\ge\lambda m\}
                       \le J w^p \lambda^{-(p+1)} .                  \tag{3}
$$
这里 $S_i$ 是已选已剪的行。不论 $\lambda$ 大小，(3) 的右侧换成 $J w^p\lambda^{-p^2/a}$ 都成立。

**证明。** 原表可选，故 (1) 与原表比较给出 (2)。若至少一行达到门槛，取全部这样的行，再剪到 $m'=\lceil\lambda m\rceil$。记 $z=m'/m$，则 $r'=wr/z$。由
$$
               z^{1+a}\ge w^a
$$
得 $m'\ge L^{20}(r')^a$。与 (1) 比较即得 (3)。若 $\lambda<w^{a/p}$，则 $w^p\lambda^{-p^2/a}>1$。又 $p^2/a>p+1$，故最后的断言成立。$\square$

(2) 中 $T$ 是把先前平移的重复门槛提高的基本倍数。若只能使用一次平移，就无法这样改变行长。

<a id="blocks"></a>

## 2　把一行中集中于少数块的项删去

令 $r\to\infty$。每个标号现在可以有至多三份带不同位置的副本，各行中每一标号至多使用一个位置。把这些带位置标号的某个子集分成两两不交的块。设每个块的大小至多 $N r^{-v}$，$0<v\le1$ 固定。在计算行和块相交时必须连位置一起匹配。行中不带位置的项不计入相交。

**引理 2。** 固定 $0<\rho<a/p$。若一行与一个块相交超过 $m r^{-\rho v}$ 项，就把这次相交的全部项在该行标记。总标记次数至多
$$
                        O_a(Jm r^{-(a-p\rho)v}).                    \tag{4}
$$
因此除 $O_a(Jr^{-(a-p\rho)v/2})$ 行外，每行至多有 $m r^{-(a-p\rho)v/2}$ 个标记。结论对任何子族及各行删项后仍成立，右侧保持原来的 $J,m$。

**证明。** 记块 $B$ 忘掉位置后的标号集为 $W_B$，$w_B=|W_B|/N$。有 $\sum_B w_B\le3$ 和 $w_B\le r^{-v}$。令 $z_{iB}$ 为匹配项数除以 $m$，则 $z_{iB}\le |S_i\cap W_B|/m$。取 $\lambda=r^{-\rho v}$，有 $\lambda\ge w_B^{a/p}$。对 $z_{iB}>\lambda$ 分成 $(2^j\lambda,2^{j+1}\lambda]$，由 (3) 得
$$
 \sum_{i:z_{iB}>\lambda}z_{iB}
   \le 2J w_B^p\sum_{j\ge0}(2^j\lambda)^{-p}
   =O_a(J w_B^p\lambda^{-p}).
$$
求和用 $\sum_B w_B^p\le 3r^{-av}$ 即得 (4)。$\square$

若某个位置有 $m r^{-o(1)}$ 项落在这些块里，就可以先删标记，再均匀选一项。给定行和位置，任何指定块被选中的概率至多 $r^{-\rho v+o(1)}$。同一行、同一位置用于不同的证明树结点时，可作独立选择。这里的随机选择只用来构造证明上的分布。最后实际支付的仍是整块的种子。

<a id="english"></a>

## English proof

Write $p=1+a$, $L=\log(2R)$. On the $n_0$ labels of the original table of $M$ rows of size $K$, select rows, restrict to $N$ labels and trim each selected row to $m$ entries. Write $J$ for the number of selected rows, $r=N/m$, $D=J/r$ and $T=K/m$. Maximize $Jr^{-p}m$ subject to $m\ge L^{20}r^a$. The original table is feasible by hypothesis, giving (2).

For a nonempty label set $W$ of relative size $w$, consider all rows meeting it in at least $\lambda m$ entries. If $\lambda\ge w^{a/p}$, restricting those rows to $W$ and trimming to $m'=\lceil\lambda m\rceil$ is feasible whenever the family is nonempty. Indeed, with $z=m'/m$ the new ratio is $wr/z$ and $z^{1+a}\ge w^a$. Maximality gives (3). For $\lambda<w^{a/p}$ we have $w^p\lambda^{-p^2/a}>1$. Since $p^2/a>p+1$, the bound with exponent $p^2/a$ thus holds for all $\lambda$.

Now give each label up to three copies distinguished by position, using at most one copy per label in each row. Take disjoint blocks of such copies of size at most $N r^{-v}$ for fixed $0<v\le1$. Only matches in both label and position count. Forgetting positions gives the ordinary support $W_B$ of each block, with $w_B=|W_B|/N\le r^{-v}$ and $\sum_B w_B\le3$. If $z_{iB}$ is the fraction of the original row length $m$ matched in this block, then $z_{iB}\le |S_i\cap W_B|/m$ even after discarding entries.

Fix $0<\rho<a/p$ and take $\lambda=r^{-\rho v}$. Mark all entries of each intersection with $z_{iB}>\lambda$. Since $\lambda\ge w_B^{a/p}$, summing (3) on the intervals $(2^j\lambda,2^{j+1}\lambda]$ gives $\sum_{i:z_{iB}>\lambda}z_{iB}=O_a(Jw_B^p\lambda^{-p})$. The total number of marked entries is at most $O_a(Jm r^{-(a-p\rho)v})$ by $\sum_B w_B^p\le3r^{-av}$. Except for $O_a(Jr^{-(a-p\rho)v/2})$ rows, each row loses at most $m r^{-(a-p\rho)v/2}$ entries when the marks are discarded. In a position with $m r^{-o(1)}$ entries in the blocks we can now choose a remaining entry uniformly. The probability of any prescribed block is at most $r^{-\rho v+o(1)}$. Independent choices at the leaves will be used only to distribute weight over proofs. The cost of selecting a block still includes all its seeds. $\square$
