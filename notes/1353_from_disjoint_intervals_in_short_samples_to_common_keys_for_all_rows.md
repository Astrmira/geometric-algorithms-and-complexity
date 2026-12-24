# 1353　只对短样本估计不交区间数，即可给全部行配公共键

2026-12-24 UTC · 手册第 2 问 · [同点装填](1350_the_shared_mass_in_a_shifted_tree_gives_the_sharp_exponent_for_horizontal_exclusion.md#main) · [线段与基线](1098_vertical_segments_at_unknown_heights_and_logarithmic_horizontal_concentration.md#lines) · [English proof](#english)

<a id="main"></a>

## 1　在每个标号上预取少量实数

有 $N$ 个标号。有限多行，每行指定 $K$ 个互异标号，$1\le K\le N$，在各指定标号 $v$ 上给出一个非空有界闭区间 $I_{iv}$。行数没有上限。任取正整数 $M$。对有重复的 $M$ 行样本 $S$，记 $\nu_v(S)$ 为样本在 $v$ 上的最大不交区间数。

**引理。** 若对所有这种样本均有
$$
                         \sum_v\nu_v(S)\le W,                       \tag{1}
$$
则可给各标号预取实数集 $Z_v$，满足
$$
 \begin{split}
          \sum_v |Z_v|&\le 4W,\\
          |\{v\text{ 属于行 }i:I_{iv}\cap Z_v=\varnothing\}|
                     &\le 2(2W+N)/M\quad\text{对每行 }i.            \tag{2}
 \end{split}
$$
特别地，若 $W\le MK/32,\ M\ge16N/K$，则每行至少四分之三的指定标号受理。键均可选自本标号的区间右端点。行长度至少 $K$ 时可先截取 $K$ 项。空行族无需证明。

<a id="blocks"></a>

## 2　从行分布到分块

给行任意概率分布 $\pi$，每个关联的权重为所在行的概率。固定标号 $v$，按右端点非降扫描。忽略已被本标号先前所选键刺中的区间，把其余区间的权重积入当前块。一旦达到 $1/M$，就在当前右端点取键，结束此块，开始下一块。即使该块中有未刺中的先前项，也不再把它们加入下一块。

每个闭合块的总权重至少 $1/M$，其中最终未刺中的权重小于 $1/M$，因为末项本身已被刺中。最后不足一块的权重小于 $1/M$。闭合块中各区间的右端点均不超过末键，任一更晚块的区间左端点都严格大于该键。因此不同闭合块中任选一个区间必两两不交。

令 $b_v$ 为闭合块数。独立按 $\pi$ 抽取 $M$ 行，每个闭合块至少以 $1-(1-1/M)^M\ge1-e^{-1}$ 的概率被抽到。因此
$$
               (1-e^{-1})\sum_v b_v
                  \le\mathbb E\sum_v\nu_v(S)\le W.
$$
所选键总数至多 $2W$，行平均未刺中的标号数至多 $(2W+N)/M$。这里保留了随闭合块数增长的误差。仅用最后一个不足块的质量会漏计各个闭合块的先前项。

<a id="round"></a>

## 3　换序和取整

在行与总数不超过 $2W$ 的键方案间玩有限零和博弈，损失为该行未刺中的标号数。方案只需使用本标号的右端点。由有限极小极大定理，存在一个随机方案，使每一行的未刺中数期望均至多 $(2W+N)/M$。

在每个 $v$ 上给右端点赋予被选概率，得到总质量 $m_v$，$\sum_v m_v\le 2W$。在累积质量首次达到 $j/2$ 的右端点取键，$1\le j\le\lfloor 2m_v\rfloor$，重复键只取一次。质量至少 $1/2$ 的闭区间必被命中。故每个最终未命中的关联在随机方案下被命中的概率小于 $1/2$，由每行的期望损失界得 (2)。$\square$

这个结论只用短样本的装填上界。它允许先在样本内部按照全部入样行重新调权、设置排除表，再由 (1) 过渡到全族。取键后需要单独证明键在几何中如何共用。

<a id="english"></a>

## English proof

Each of finitely many rows specifies $K$ distinct labels among $N$, with a nonempty bounded closed interval at each specified label. If for every sample of $M$ rows with repetition the sum over labels of the maximum disjoint family sizes at those labels is at most $W$, then at most $4W$ keys in total can be assigned to the labels so every row misses at most $2(2W+N)/M$ of its intervals. Keys can be chosen among the right endpoints at the corresponding label.

Give the rows an arbitrary probability distribution. At each label scan intervals by increasing right endpoint, skipping any interval already hit at that label. Accumulate weights given by the row probabilities, close a block as soon as its weight reaches $1/M$, select the current right endpoint and start a new block. Earlier unhit members of a closed block are left behind. Their weight is less than $1/M$ since the closing interval is hit. The final unfinished block has weight less than $1/M$. Each later block lies strictly to the right of the key closing any earlier block. Thus taking one interval from each of any collection of distinct closed blocks gives a disjoint family at that label.

In $M$ independent draws every closed block is seen with probability at least $1-e^{-1}$. By the hypothesis the total number of closed blocks over the labels is at most $2W$. This gives at most $2W$ keys and average loss at most $(2W+N)/M$. Finite minimax applied to rows against such key systems gives a distribution of systems with this expected loss on every row. Give each key its inclusion probability and at each label take the quantiles at all strictly positive multiples of $1/2$ up to its total mass. Every interval of mass at least $1/2$ is hit. Each remaining missed interval had probability greater than $1/2$ of being missed by the random system, proving both bounds. $\square$
