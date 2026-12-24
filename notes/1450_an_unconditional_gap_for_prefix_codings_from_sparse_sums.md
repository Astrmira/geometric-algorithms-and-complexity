# 1450　任意稀疏的多表选取也不能达到把所有步号当成独立参数的增益

2026-12-24 UTC · 手册第 2 问 · [多表前缀估计](1449_sharp_prefix_costs_for_sums_of_several_markers.md) · [条件熵](1448_decomposing_a_translation_table_by_conditional_entropy.md) · [English proof](#english)

<a id="main"></a>

## 1　不限制密度

保留 [1449 第一节](1449_sharp_prefix_costs_for_sums_of_several_markers.md#main) 的起点、负前缀、正向单射、表长与端点容量假设。允许每层至多 $r$ 张表，固定 $r\ge2$。完全去掉对允许元组密度的假设。令 $\eta=\log_2 3-2/3$。

**定理。** 存在只依赖 $r$ 的 $\delta_r>0$，使
$$
 M\le C_r A K^{1/3} B^{2/3}
 \min\left\{1,\left(\frac{\log(2D_0)}{\log(2A)}\right)^{
                       \eta/\log_2(r+1-\delta_r)}\right\}.
$$
只按最多 $(D_0A_{i-1})^r$ 个步号计算，会得到较小的损失指数 $\eta/\log_2(r+1)$。这里得到严格改进，不要求各层等长，也不要求允许的元组覆盖给定比例。

两表时，这个结论仍弱于一表的指数 $\eta$。它没有排除稀疏选取对现有平面下界的改进。下面还刻画了接近逐层单步估计时，允许表内必须反复出现的条件相关性。

<a id="proof"></a>

## 2　证明与余下情形

每层令 $P=D_0A_{i-1}$。若 $N_i\le P^{r-\delta}$，直接使用这个较小的增长率。否则每个删一坐标的投影至多有 $P^{r-1}$ 项，故 $D>P^{1-\delta}$，而 $J\le (r-1)\delta\log_2 P$。由 [1448](1448_decomposing_a_translation_table_by_conditional_entropy.md#main)，只要 $\delta$ 充分小，就能以固定负幂的删除量把该层范数降至 $\sigma^{3/2}$ 以下。将小层分组合并，可使这一损失足以抵销增长率的差距。具体参数次序见下文。

当允许表很稀疏时，若在删去少量反向输出后范数仍比 $\sigma^r$ 大一个正常数，则直到深度 $\lfloor(\log_2 D)/2\rfloor-1$ 的每一层，按单个坐标的二元问题切分后，仍有正比例质量存在坐标与其余部分的条件相关。这个必要条件可以排除包含许多彼此分开的稠密小块、但每个小块内部已经近于独立的一类表。下文明确限定可使用的块数或平均补全数。

<a id="english"></a>

# A strict bound for prefix encodings with arbitrarily sparse choices

**Abstract.** In a prefix encoding, a step may be any allowed sum of one entry from each of at most $r$ lists. There is no density requirement. We obtain a strictly stronger bound than counting all step labels as independent shifts and give a necessary condition on their distribution for a large transfer norm.

## 1. A uniform improvement

Use the [prefix model](1449_sharp_prefix_costs_for_sums_of_several_markers.md#english) with starting and intermediate capacities at most $K$, terminal capacity at most $B\le K$, and injective positive output. More explicitly, a record with start $z$ and shifts $x_i$ must have $z-\sum_{h\le i}x_h$ in the prescribed set at every stage $i$ including zero. The values $z+\sum_i x_i$ are distinct. At stage $i$ let $N_i$ be the number of allowed index tuples for a sum of one entry from each of at most $r$ lists. Every list has length at most $D_0 A_{i-1}$ where $D_0\ge2$ and $A_i=\prod_{h\le i}N_h$. Put $A=A_k$ for $k$ stages, $\sigma=2^{2/3}/3$ and $\eta=-\log_2\sigma$.

**Theorem 1.** For fixed $r\ge2$ there exists $0<\delta_r<1/2$ such that the number of records satisfies
$$
 M\le C_r A K^{1/3} B^{2/3}
 \min\left\{1,\left(\frac{\log(2D_0)}{\log(2A)}\right)^{
                         \eta/\log_2(r+1-\delta_r)}\right\}.          \tag{1}
$$

**Proof.** Use binary logarithms. End block $j$ when its product of tuple counts first reaches $T_j=2^{\lceil Cj^2\rceil}$ for a large constant $C$ depending only on $r$. As in [the composition argument](1449_sharp_prefix_costs_for_sums_of_several_markers.md#english), test only the ends of completed blocks and fix the remaining suffix, intersecting its starting set with the corresponding translate of the terminal set. Write $a_{j-1}$ for the product through preceding completed blocks, $a_0=1$. In a complete block the product $P_0$ before the last stage $i$ is less than $T_j$. Write $P=D_0 a_{j-1}P_0$.

Choose $\delta>0$ small enough that $(r+1-\delta)^{3/2}\ge r+1$. We will decrease $\delta$ again before fixing $C$.

If $N_i\le P^{r-\delta}$ or $P<T_j$, regard the block as one list of at least $T_j$ labels. The [single-step transfer bound](1214_weighted_endpoint_tables_and_the_sharp_cubic_prefix_norm.md#norm) gives a factor $\sigma(1+O(T_j^{-1/7}))$ after deleting at most $2T_j^{-3/7}$ times the product of the block label count and the starting capacity in distinct reverse outputs. Also
$$
    \log a_j\le (r+1-\delta)\log a_{j-1}
                           +O_r(\log D_0+\log T_j).
$$
For $P<T_j$ this uses only $N_i\le P^r$.

In the other case $N_i>P^{r-\delta}$, $P\ge T_j$. All $r$ lists are necessary. Attach the preceding block choices **within this block** to the first list, multiplying its length by $P_0$ and adding their shifts. The first average number of completions after forgetting one coordinate increases by $P_0$ and all other such averages stay unchanged. Thus their minimum $D$ exceeds $P^{1-\delta}$ since each original projection dropping one coordinate has size at most $P^{r-1}$. The density is unchanged and exceeds $P^{-\delta}$. By [the conditional entropy estimate](1448_decomposing_a_translation_table_by_conditional_entropy.md#english), the norm after deletion is at most
$$
   \sigma^r+C_r'\left(P^{-(1-\delta)/20}
          +\left(\frac{(r-1)\delta}{1-\delta}\right)^{1/3}\right).
$$
Take $\delta=\delta_r$ sufficiently small and then $C$ sufficiently large to make this at most $\sigma^{3/2}$. The deleted fraction relative to the block count times the starting capacity is at most $2rT_j^{-3(1-\delta)/20}$. In this case
$$
        \log a_j\le (r+1)\log a_{j-1}
                                +O_r(\log D_0+\log T_j).
$$

Assign $l_j=1$ in the first case and $l_j=3/2$ in the second. The composition argument applies with factors $\sigma^{l_j}$, since the relative norm errors are summable and the cube roots of the deletion fractions decay faster than any geometric progression. With $L=\sum_j l_j$ we get
$$
   M\le C_r A K^{1/3}B^{2/3}\sigma^L,\qquad
   \log(2A)\le C_r(r+1-\delta_r)^L\log(2D_0).
$$
For the second inequality divide the two recurrences by $(r+1-\delta_r)^{\sum_{h\le j} l_h}$ and sum. The unfinished suffix contributes $O_r((j+1)^2)$ to the logarithm after $j$ blocks. Direct counting gives $M\le AB$. This proves (1). $\square$

## 2. A necessary condition within a single step

Let a single step have $r$ coordinates, $N$ allowed tuples and minimum average number of completions $D$. For a partition of the tuples into nonempty cells $C$ let $p_C$ be their masses under the uniform distribution. Write $D_C$ for the corresponding parameter in a cell. Let $\alpha_C$ be the largest absolute covariance of a single-coordinate event and an event on the remaining coordinates under that conditional law. This is the event discrepancy in the preceding entropy proof.

For **any** such partition one can discard a set of reverse outputs of size at most
$$
             2rNK\sum_C p_C D_C^{-3/10}
$$
and obtain a transfer norm bounded by
$$
          \sigma^r+C_r''\sum_C p_C(D_C^{-1/10}+\alpha_C^{2/3}).       \tag{2}
$$
Indeed apply the [product estimate](1447_products_of_translation_steps_with_unrestricted_intermediate_states.md#english) with the [event comparison](1448_decomposing_a_translation_table_by_conditional_entropy.md#english) on each cell and take the union of the deletions. The transfer is dominated entrywise by the weighted sum of the cell transfers. No requirement on the shape of a cell is needed.

In particular assume for fixed $\epsilon>0$ that every deletion of at most $2rNKD^{-3/20}$ reverse outputs leaves norm at least $\sigma^r+\epsilon$. For $D$ sufficiently large depending only on $r,\epsilon$, **every** partition into at most $\sqrt D$ cells must leave mass bounded below in terms of $r,\epsilon$ on cells with $\alpha_C$ bounded below in terms of $r,\epsilon$. In fact $D_C\ge p_CD$ gives $\sum p_C D_C^{-b}\le D^{-b/2}$ for $0<b<1$. Equation (2) then forces $\sum p_C\alpha_C^{2/3}\ge\epsilon/(2C_r'')$. Since $0\le\alpha_C\le1$, the conclusion follows. In particular the correlations must persist at every depth of any succession of binary questions of depth at most $\lfloor(\log_2 D)/2\rfloor$.

The first form (2) also allows arbitrarily many disjoint product blocks if their minimum average numbers of completions tend to infinity uniformly. The remaining case includes sparse sets of tuples with sustained dependence inside their large cells. The theorem does not show that a two-list step has the same prefix bound as a single list, nor does it settle the order of planar weak nets.
