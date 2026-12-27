# 1757　按生成大小重抽样，不平衡线性超图只用常数个插值起点

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [按单点抽锚](1343_fixed_length_interpolation_from_random_single_anchors_in_unbalanced_tables.md#main) · [代数三元组应用](1759_a_power_saving_for_algebraically_dependent_triples_in_each_unbalanced_block.md#main) · [有限核验](../experiments/handbook_20261223/size_biased_pair_interpolation.py) · [English proof](#english)

<a id="main"></a>

**插值规则。** 每行上预先指定若干有序三元组 $(u,v;x)$，三点不同。已知 $u,v$ 就可在下一轮读出 $x$。这里必须另有插值数据。一般的点线两邻居规则从两点只能生成行，不能直接给出行上其余点的坐标。

固定整数 $r\ge10$，
$$
           d=2^r+8r-4,\quad D=d+2,\quad g=D-2^r=8r-2 .
$$
在 $t\to\infty$ 的一列线性超图中，任意两点至多同在一行。所有点数、行数及度数满足下表，误差对顶点一致。

| 点数 | 行数 | 每点的度 | 每行的度 |
|---|---|---|---|
| $t^{D+o(1)}$ | $t^{2d+1+o(1)}$ | $t^{d+o(1)}$ | $t^{1+o(1)}$ |

设每点 $x$ 至少有 $t^{D-o(1)}$ 个指定有序输入对，记输入对集为 $L_x$。允许某个输入对能读出很多点。

**定理。** 存在随机选取至多 $2^{r+1}$ 个起点的方案，使每个指定点在 $r+1$ 次并行插值后被读出的概率至少为 $t^{-g-o(1)}$。每条依赖树展开后至多有 $2^{r+1}$ 个叶子。因而有一次能读出 $t^{2^r-o(1)}$ 个点。取 $m=t^d$ 时，用于 [1343](1343_fixed_length_interpolation_from_random_single_anchors_in_unbalanced_tables.md#main) 的不平衡表，行长的幂是 $1/d$。这里改为常数个起点，同时给每个点的概率下界。结论不要求一次覆盖全图。

具体地对 $0\le i\le r$ 写
$$
           k=2^i,\qquad b=2i+1,\qquad p=t^{k-D}.
$$
用至多 $2^{i+1}$ 个起点、$i+1$ 轮，随机报告已读点的一个子集 $A$，满足
$$
 \begin{aligned}
 |A|&\le t^{k+o(1)}\quad\text{对每个样本},\\
 \Pr(x\in A)&=p\,t^{o(1)},\\
 \Pr(x,y\in A)&\le p^2t^{b+o(1)}\qquad(x\ne y).                  \tag{1}
 \end{aligned}
$$
第一行使最后一行中的额外指数每次只增加二。

## 1　控制大样本

若随机报告集 $Z$ 满足 $\mathbb E|Z|\le K$，$K$ 为正整数，则可改抽同样预算的起点并只报告 $Z$ 的子集 $Z'$，有
$$
 |Z'|\le K,\qquad
 \tfrac12\Pr(x\in Z)\le\Pr'(x\in Z')\le\Pr(x\in Z),\qquad
 \Pr'(x,y\in Z')\le\Pr(x,y\in Z) .                                 \tag{2}
$$
确实，按 $w=\max(1,|Z|/K)$ 乘各样本概率，再除以 $\mathbb Ew\in[1,2]$。若 $|Z|>K$，均匀抽 $K$ 元子集。单点的条件保留率正好为 $1/w$，两点的条件保留率至多为 $1/w$。直接舍掉大样本可能丢掉某个点的全部概率。

## 2　单个目标的重复生成

开始时，在全表所有同行有序异点对中均匀抽一对作为两个起点，只报告它们能直接读出的点。这些输入对共 $t^{2d+3+o(1)}$ 个。由 $|L_x|=t^{D+o(1)}$，单点概率为 $t^{-d-1+o(1)}$。同时读出两个指定异点，输入对必须在它们唯一可能共用的行上，概率至多 $t^{-2d-1+o(1)}$。每份报告至多有一行的长度，故 (1) 在 $i=0$ 成立。

从 $i<r$ 进到下一层。独立抽两份，报告集为 $A,B$，将起点合并。记
$$
 Z=\{x:\exists (u,v)\in L_x,\ u\in A,\ v\in B\},\qquad
                 p'=t^D p^2=t^{2k-D}.
$$
两份各自的生成可以并行进行。对同一 $x$，每个第一或第二输入至多出现在 $t^{1+o(1)}$ 对中，因为过它和 $x$ 的行唯一。下略去各项的 $t^{o(1)}$ 因子。

成功输入对数的期望为 $p'$，两个不同成功输入对的有序对数期望至多
$$
                 C\big(t^{D+1} p^3t^b+t^{2D}p^4t^{2b}\big).
$$
第一项是同一份中共享一个输入，第二项是每份各用两个不同输入。交叉相等不影响独立性。除以 $p'$ 后两指数为 $1+k-D+b$ 和 $2k-D+2b$，都严格为负，因为 $2k\le2^r$ 且 $2b\le4r-2<g$。恢复误差后仍可忽略重复，故 $\Pr(x\in Z)=p't^{o(1)}$。

## 3　两点同时出现

取 $x\ne y$。各选一对成功输入。若两份的输入都共享，则两个目标必须在同一行上，贡献至多 $t^2p^2$。只共享一份时至多 $2t^{D+1}p^3t^b$。这两项除以 $(p')^2$ 后，指数为 $2-2k$ 与 $1+b-k$，分别至多为零和 $b$。

两份内都不共享时，用 $u,u'$ 表示第一份输入，$v,v'$ 表示第二份。对每个 $u,u'$，至多有 $t^{2+o(1)}$ 个 $v,v'$ 可选。由独立性和 (1)，贡献至多
$$
 \begin{aligned}
 &\sum_{u\ne u'}\Pr(u,u'\in A)
       \sum_{\substack{v\ne v'\\(u,v)\in L_x,\ (u',v')\in L_y}}\Pr(v,v'\in B)\\
 &\hspace{12mm}\le \mathbb E|A|^2\ t^{2+b+o(1)}p^2
            \le t^{2k+2+b+o(1)}p^2=(p')^2 t^{b+2+o(1)} .
 \end{aligned}                                                     \tag{3}
$$
只对第二份用逐对上界。由单点估计 $\mathbb E|Z|=t^{2k+o(1)}$，取其上整作 $K$ 用 (2)。所得报告满足下一层 (1)，且所用起点至多加倍。固定共 $r$ 层，所有次幂余量都可同时保留。$\square$

<a id="english"></a>

# 1757　Size-biased sampling for pair interpolation in an unbalanced linear hypergraph

[Chinese proof](#main) · [Application to algebraic triples](1759_a_power_saving_for_algebraically_dependent_triples_in_each_unbalanced_block.md#english)

**Interpolation rule.** Each row designates ordered triples $(u,v;x)$ of distinct points. From known $u,v$ one may read $x$ in the next round. This requires additional interpolation data. Under ordinary point-line generation two known points only give their row, without giving the other coordinates on the row.

Fix $r\ge10$ and let $d=2^r+8r-4,\ D=d+2,\ g=D-2^r$. As $t\to\infty$, suppose there are $t^{D+o(1)}$ points and $t^{2d+1+o(1)}$ rows. Degrees are $t^{d+o(1)}$ at points and $t^{1+o(1)}$ at rows, uniformly. Two points share at most one row. Each target $x$ has a set $L_x$ of at least $t^{D-o(1)}$ ordered input pairs.

**Theorem.** One can randomly select at most $2^{r+1}$ initial points so that each specified target is read within $r+1$ parallel interpolation rounds with probability at least $t^{-g-o(1)}$. Each expanded tree uses at most $2^{r+1}$ leaves. In particular some sample reads $t^{2^r-o(1)}$ points. For $m=t^d$ this applies at row length exponent $1/d$ in [1343](1343_fixed_length_interpolation_from_random_single_anchors_in_unbalanced_tables.md#english). It gives a bounded number of starting points and a probability bound for each target, without asserting simultaneous coverage.

For $0\le i\le r$ set $k=2^i,\ b=2i+1,\ p=t^{k-D}$. Using at most $2^{i+1}$ starting points and $i+1$ rounds we report a random subset $A$ of the points read, satisfying (1) above. Its size is bounded by $t^{k+o(1)}$ on every outcome, each marginal is $p\,t^{o(1)}$ and every distinct pair has probability at most $p^2t^{b+o(1)}$.

For the truncation (2), if $\mathbb E|Z|\le K$ with $K$ a positive integer, multiply each outcome probability by $w=\max(1,|Z|/K)$ and normalize by $\mathbb Ew\in[1,2]$. For $|Z|>K$ report a uniform $K$-subset. Each point is retained conditionally with probability $1/w$ and each pair with probability at most $1/w$. This changes no starting budget, loses at most a factor two in individual probabilities and does not increase pair probabilities.

Initially choose a uniform ordered pair of distinct points on a common row and report just the targets directly read from it. There are $t^{2d+3+o(1)}$ input pairs. Each target probability is $t^{-d-1+o(1)}$. Two targets must be on the unique possible common row of the pair, giving an upper bound $t^{-2d-1+o(1)}$ on their joint probability. The size is at most the row length. This proves (1) for $i=0$.

Take independent copies $A,B$ at level $i<r$, pool the starting sets and run the two procedures in parallel. Report provisionally all $x$ with a pair in $L_x\cap(A\times B)$ and put $p'=t^D p^2=t^{2k-D}$. Each input in a fixed position occurs at most $t^{1+o(1)}$ times for a given target, by uniqueness of the row through that input and the target. Suppress $t^{o(1)}$ factors temporarily.

For one target the expected count of successes is $p'$. The expected number of ordered pairs of distinct successes is bounded by a constant times $t^{D+1+b}p^3+t^{2D+2b}p^4$, separating one shared coordinate from two different coordinates. Equalities across copies do not change independence. Relative to $p'$ the exponents $1+k-D+b$ and $2k-D+2b$ are strictly negative since $2k\le2^r$ and $2b\le4r-2<g$. Thus the marginal is $p't^{o(1)}$.

For distinct targets, identical input pairs must lie on the unique possible common row, contributing at most $t^2p^2$. Sharing just one coordinate gives at most $2t^{D+1+b}p^3$. Relative to $(p')^2$ the exponents are $2-2k\le0$ and $1+b-k\le b$. With no shared coordinate, for each $u\ne u'$ in the first copy there are at most $t^{2+o(1)}$ choices for $v,v'$ in the second copy. Apply the individual pair bound only to the second copy and sum the first-copy probabilities using $\mathbb E|A|^2\le t^{2k+o(1)}$. This gives $(p')^2t^{b+2+o(1)}$ as in (3). The provisional set $Z$ has expectation $t^{2k+o(1)}$ in size. Apply (2) with $K=\lceil\mathbb E|Z|\rceil$ to prove (1) at the next level. The number of levels is fixed. $\square$
