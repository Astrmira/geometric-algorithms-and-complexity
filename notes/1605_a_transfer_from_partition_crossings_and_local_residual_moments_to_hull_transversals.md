# 1605　分块穿越、局部剩余矩与整表凸包的转换定理

2026-12-25 UTC · 手册第 2 问 · [临界矩](1602_a_strong_weighted_moment_bound_for_rich_flats_after_one_lower_flat_is_removed.md#main) · [完整块与混合块](1603_a_common_projection_and_a_bound_one_power_above_the_individual_support_dimension.md#main) · [仿射支撑](1604_sharp_power_for_arbitrary_semialgebraic_images_on_individually_prescribed_affine_flats.md#main) · [English proof](#english)

<a id="main"></a>
## 1　要同时用的两种维数

给标号一份固定物理像，给每个候选行一张不同的 $k$ 维仿射空间，在某个共同特征空间中由它选中标号。还可在选中的标号中指定一部分。要刺中任一行内任意质量至少 $1/R$ 的指定子集的像凸包。

下设 $k\ge e\ge2$。用以下三种上界，均允许一定的多对数损耗，分块数和穿越数只允许常数因子。

* 每个子表能分成 $O(v^{e+1})$ 块，块大小至多平均量级，每行只在 $O(v^e)$ 块上既有命中又有漏点。
* 单行自己的弱网主幂至多 $e$。
* 每行限制到行内一个真仿射子空间后，把所有这类测试**合在一起**，共同弱网主幂至多 $b\le e$。

则对任意 $0\le a\le1$，整表上界为 $R^p\exp(O(\sqrt{\log(2R)}))$，其中
$$
       p=\max\{e,\ b+(e+1-b)a,\ k-(k-1)a,\ (k+2-(k-e)a)/2\}.
$$
特别地，单用 $b=e$ 就有 $p=e+1-e/k$。若后三个数严格小于 $e$，可保留单行自己的对数损耗。

## 2　最关键的处理

按乘积尺度 $R^a$ 连续分块。若某块被多行完整包含，指定一行承接。它自己的测试可把分到自己的各块合起来算一次，其余整块测试都在两行交上。

对直到最后仍然混合的块，**在每个块内单独给每一行删去一个最重真子空间**。被删的部分共用低维弱网。每行把自己未删的部分跨块合并，在这一份新的实际质量上买单。第 1602 篇的剩余矩可用 Hölder 不等式跨块相加。至此行数可以任意大，不需要单独限制同一点属于多少行或同一对行相交多少次。

<a id="english"></a>
# A transfer from partition crossings and local residual moments to hull transversals

**Abstract.** We combine two unrelated descriptions of a set system. One controls how many parts have mixed membership, the other realizes rows by distinct affine flats. In each last mixed part we remove one heaviest proper subflat separately on every row. The remaining masses are added along rows before paying for individual nets. We give the resulting exponent, including the cost of capping large weights.

## 1. Assumptions and conclusion

Let $k\ge e\ge2$. Distinct labels $x$ have distinct features $z_x$ in some real affine space and arbitrary physical images $y_x$ in a fixed Euclidean space. For each row $i$ let $F_i$ be a $k$-flat in feature space, all distinct. Its full trace is $X_i=\{x:z_x\in F_i\}$, and its designated labels are an arbitrary $E_i\subseteq X_i$. Only finitely many labels and rows are used. Give the labels probability weights. Tests are the hulls of images of subsets of a single $E_i$ of mass at least $1/R$.

Assume the following uniform bounds, with constants independent of the particular list.

1. For any sublist, including copies of labels, and integer $v\ge2$, its $N$ labels can be divided into at most $C v^{e+1}$ parts of size at most $\lceil C N/v^{e+1}\rceil$. For each $X_i$ at most $Cv^e$ parts are mixed, meaning they have a label in and one outside $X_i$.
2. On any one $E_i$ the weak-net cost for image hulls at reciprocal threshold $t$ is at most $C t^e L(t)$, where $L\ge1$ is nondecreasing and bounded by a fixed power of $\log(2t)$ times a constant.
3. On all the rows simultaneously restrict each individual test to labels with features in any one proper affine subflat of its $F_i$. The cost for this whole family is $O(t^b\log^C(2t))$ for some $1\le b\le e$.

The two cost hypotheses apply to arbitrary normalized weights and subsets. A subprobability of mass $w$ at absolute threshold $1/R$ thus costs the corresponding bound at $t=Rw$ if $Rw\ge1$, and zero otherwise.

**Theorem 1.** For every fixed $0\le a\le1$, put
$$
  p=\max\left\{e,\ b+(e+1-b)a,\ k-(k-1)a,\
                          \frac{k+2-(k-e)a}{2}\right\}.             \tag{1}
$$
One transversal has size $R^p\exp(O(\sqrt{\log(2R)}))$. If all three entries after $e$ are strictly below $e$, one may use $O(R^e L(4R))$ points. In particular with $b=e$ one may always take $p=e+1-e/k$.

## 2. The tree and the first full parts

By rational approximation it suffices to prove the result for rational weights at parameter $2R$, since only finitely many subsets have to retain their masses to within a factor of two. Until the last step write $R$ for the parameter in the rational case. Pay for images of labels of mass above $\omega=R^{-p}$, at cost at most $R^p$. Remove those labels without renormalizing. Make equally weighted copies, with common denominator $n$ as large as needed. A feature's **total** remaining weight over its copies is at most $\omega$.

Take depth $h=\lceil\sqrt{\log(2R)}\rceil$ and branching parameter $v=\max(2,\lceil R^{a/h}\rceil)$. Write $r=v^h$. The tree has one partition from assumption 1 at each nonterminal node. Write $B$ for a sufficiently large fixed constant. At level $j$ there are at most $B^j v^{(e+1)j}$ parts and their masses are at most $B^j v^{-(e+1)j}$. In fact $n$ can be chosen at least $v^{(e+1)h}$ and the rounding error of $1/n$ absorbed in $B$ at every step.

For each row follow its full trace. Stop on a part as soon as it is wholly contained in that trace or wholly outside it. Remaining paths end at mixed leaves. Call the first wholly contained parts the full parts for that row. At level $j\ge1$ they number at most
$$
                            B^j v^{ej+1},                           \tag{2}
$$
since the parents were mixed. At level zero allow the root. The number of mixed leaves for any one row is at most $B^h r^e$.

For each part full for one or more rows, assign it to one such row. Take, for every row, the union of all parts assigned to it, keeping just its designated labels. Use equal-weight copies throughout. If their masses are $m_i$, then $\sum_i m_i\le h+1$ since a part is assigned at most once and each level has mass at most one. Apply assumption 2 at absolute threshold $1/(4R)$, at total cost
$$
      O\big(R^e(h+1)^e L(4R)\big).
$$
For the sharper assertion we will take $h$ fixed.

If a part is full for another row $i$ and assigned to $i'\ne i$, its labels on row $i$ lie on a proper subflat of $F_i$, since distinct flats of the same dimension meet properly. Suppose a test has mass at least $1/(4R)$ on parts full for its row but assigned elsewhere. At some level one such part holds test mass at least
$$
                    \frac{1}{4R(h+1) B^j v^{ej+1}} .                 \tag{3}
$$
The same bound works at the root. Apply assumption 3 within each part at this absolute threshold. Using the upper bounds on the mass and number of parts, and $b\le e$, the total over all levels is at most
$$
           B^{O(h)} \log^{O(1)}(2R)\,v^b R^b r^{e+1-b}.             \tag{4}
$$
This handles all such parts without paying once for every row containing them.

## 3. Removal in each mixed leaf

For each row $i$ and each of its mixed leaves $C$ choose a heaviest proper subflat of $F_i$ for the feature weights in $C$, including all copies there regardless of designation. Write $\sigma_{iC}$ for the remaining mass in $F_i$ in this leaf. Use zero for leaves not mixed for this row. If a test has at least $1/(4R)$ mass in the removed portions of its mixed leaves, one leaf contains at least $1/(4RB^h r^e)$ of that mass. By assumption 3, covering these portions in every leaf costs at most (4).

In all other cases not already hit, at least $1/(4R)$ of the test mass remains outside the removed subflats in the mixed leaves. Ignore row-leaf pairs with
$$
                    \sigma_{iC}< t_*=\frac1{8RB^h r^e}.
$$
This loses at most $1/(8R)$ on any row. Put $s_i$ equal to the sum of the remaining $\sigma_{iC}$ for that row. We will use only the designated labels outside the chosen subflats of those leaves, of total mass at most $s_i$.

For a leaf of mass $w_C>0$, combine copies at each feature. By [Note 1602, Theorem 1](1602_a_strong_weighted_moment_bound_for_rich_flats_after_one_lower_flat_is_removed.md#english) applied to the normalized measure on the leaf and its atom bound $\omega/w_C$,
$$
     \sum_{i:\sigma_{iC}\ge t_*}\sigma_{iC}^k
                      \ll_k w_C^k(1+\omega w_C/t_*^2).             \tag{5}
$$
Empty leaves or those with $w_C<t_*$ contribute nothing. Hölder's inequality along each row and the bound on mixed leaves give
$$
 \begin{aligned}
 \sum_i s_i^k
 &\le (B^h r^e)^{k-1}\sum_C
                    \sum_{i:\sigma_{iC}\ge t_*}\sigma_{iC}^k\\
 &\le B^{O(h)} r^{1-k}(1+\omega R^2 r^{e-1}).
 \end{aligned}                                                      \tag{6}
$$
Here $\sum_C w_C\le1$ and $\max_C w_C\le B^h r^{-e-1}$. In estimating (5), a normalized atom bound above one may first be replaced by one.

Now apply assumption 2 once per row on the union of its retained portions at absolute threshold $1/(8R)$. Since $k\ge e$, rows with $8Rs_i\ge1$ together cost at most
$$
      B^{O(h)}L(8R)\,R^k r^{1-k}
                              (1+\omega R^2 r^{e-1}).               \tag{7}
$$
The use of the union within a row precedes the application of the single-row estimate.

## 4. Balancing the powers

We have $R^a\le r\le 2^h R^a$. Both $v$ and $B^{O(h)}$ are at most $\exp(O(\sqrt{\log(2R)}))$. The power in (4) is $b+(e+1-b)a$. Those in (7) are $k-(k-1)a$ and $k+2-p-(k-e)a$. Condition (1) bounds both by $p$. This proves the first assertion, including the change of threshold in the initial approximation.

When all three entries in (1) after $e$ are strictly smaller, use a sufficiently large **fixed** depth $h$. The extra power $ab/h$ in (4) fits in the strict slack, and the fixed logarithmic factors there and in (7) do as well. The assigned-row cost is $O(R^e L(4R))$ for rational weights. To keep this last argument of $L$ after approximation, use approximation at parameter $4R/3$ and allocate a third of the threshold to the assigned portions, a quarter each to the other full portions and the removed portions, and the remaining sixth to the terminal residual. This only changes absolute constants in (3)–(7), and the assigned-row parameter is at most $4R$. The full union of parts assigned to one row has mass at most one even if its parts overlap. This gives the sharper assertion as stated.

Finally, for $b=e$ and $a=1-e/k$ the first two entries after $e$ agree at $e+a$. The cap condition reduces to $(e-2)(1-a)\ge0$. This proves the last assertion. $\square$
