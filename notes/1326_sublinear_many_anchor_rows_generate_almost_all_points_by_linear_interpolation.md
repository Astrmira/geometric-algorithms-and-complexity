# 1326　抽取少于行长的若干整行，线性插值即可短路覆盖绝大多数点

2026-12-24 UTC · 手册第 2 问 · [临界图与扩张](1325_stable_critical_subgraphs_expansion_and_arithmetic_edge_rescaling.md#walk) · [已有一个锚的行](948_recovering_all_early_heights_from_subpower_many_real_sites.md#grow) · [矩阵 Bernstein 不等式](https://tropp.caltech.edu/books/Tro14-Introduction-Matrix-FnTML-rev.pdf#page=82) · [English proof](#english)

<a id="main"></a>

## 1　不平衡两侧的一种抽样

使用 1325 第 1 节所列两项条件、任意子表的绝对关联界和两行至多共一点。写
$$
      N=a^2m,\qquad J=am^2,\qquad a\le m,\qquad
                        \log(2m)\le a^{1/1000}.                    \tag{1}
$$
真实点数记为 $n=N a^{o(1)}$，行数 $j=J a^{o(1)}$。一条行有两项已知即可读取其余项。本篇只说这种插值规则，不把两点连线当成能自动知道整行坐标。

**定理 1。** 可以预先选至多 $s=\lceil a^{19/32}\rceil$ 条行，用每条上的两个种子读取各条整行，再加一个种子，即能读出至少 $(1-a^{-1/20})n$ 个点。每个读取式从附加种子沿长度至多 $a^{o(1)}\log(2m)$ 的路径逐步前进。每步只用上一个结果和某一条入选行已读出的一个点。因此单个表达式只用 $O(a^{o(1)}\log(2m))$ 次二输入运算，按出现次数重复计费也成立。清单在图上确定，不用具体插值系数。

关键是一次抽整行。它能给许多不同的行各提供一个已知点。为控制不同点处的影响，把同一次抽样在个别点提供的过多邻接先截去。

<a id="expect"></a>

## 2　单次抽样给出一个加权图

均匀随机选一行 $R$。对每条异于 $R$ 的行 $L$，若两行有共同指定点 $x$，则在 $L\setminus\{x\}$ 上放一张完全图，每边权一。每条边可由已知的 $x$ 进行一次插值，从任一端读取另一端。不同 $L$ 的边不重复。记所得图的拉普拉斯矩阵为 $A_R$，取约定
$$
                z^\top A_R z=\sum_{uv\ {\rm edge}}(z_u-z_v)^2 .
$$
若 $u,v$ 都在 $L$，其边出现概率为
$$
        \frac1j\sum_{x\in L\setminus\{u,v\}}(d_x-1)
                                      =m^{-1}a^{o(1)}              \tag{2}
$$
且上下界一致。因为每条 $R\ne L$ 最多与 $L$ 交一次。每点的原始同侧邻居数至多 $ma^{1+o(1)}$，故 $\|\mathbb E A_R\|\le a^{1+o(1)}$，范数为算子范数。

**谱隙下界。** 对任意实向量 $z$，
$$
       z^\top \mathbb E A_R z\ge
                        a^{1-o(1)}\sum_v (z_v-\overline z)^2 .       \tag{3}
$$
这里 $\overline z$ 为全部点的等权平均。把向量延伸到二部图，在每条行上赋其指定点的平均 $\overline z_L$。由 1325 第 2 节的能量界，
$$
 \sum_L\sum_{v\in L}(z_v-\overline z_L)^2
   \ge c \min_b\sum_v d_v(z_v-b)^2
   \ge m a^{-o(1)}\sum_v (z_v-\overline z)^2 .
$$
每行的两两差平方和等于该行偏差平方和乘行长。再用 (2) 和最小行长即得 (3)。

<a id="trim"></a>

## 3　截断单次抽样的影响

给每点 $v$ 记 $\Gamma(v)$ 为原图中与它同一行的其他点的并集，$|\Gamma(v)|\le ma^{1+o(1)}$。置 $X_R(v)=|R\cap\Gamma(v)|$。单次抽样在 $v$ 的度至多 $a^{1+o(1)} X_R(v)$，因为每个共同锚点与 $v$ 只指定一行。令
$$
                           t=a^{9/16}.
$$
对每个 $R$ 在其抽样图上去掉触及 $X_R(v)>t$ 的点的全部边，记所得拉普拉斯矩阵为 $B_R$。有
$$
               0\le B_R\le A_R,\qquad \|B_R\|\le a^{1+9/16+o(1)}
$$
（半正定序）。对每个固定 $v$，用 1303 的高次数界于点集 $\Gamma(v)$ 和所有行，
$$
        \mathbb E_R X_R(v){\bf1}_{X_R(v)>t}
           \le \frac{C}{j}\left(\frac{|\Gamma(v)|^2}{t^2}
                                    +|\Gamma(v)|\right)
           \le a^{-1/8+o(1)} .
$$
因此截断所删的**平均总边重**至多 $n a^{1-1/8+o(1)}$。这里不假设截断后的期望矩阵仍有整图的谱隙。删高次数点也可能使其他点失去许多边，后文按总损失处理。

<a id="concentrate"></a>

## 4　同时控制所有足够大的割

独立抽 $s$ 次，令 $B_*$ 为所有 $B_R$ 的样本均值。对一个中心化矩阵有
$$
  \left\|\mathbb E(B_R-\mathbb E B_R)^2\right\|
        \le \|\mathbb E B_R^2\|
        \le a^{1+9/16+o(1)}\|\mathbb E B_R\|
        \le a^{2+9/16+o(1)}.
$$
用 [Tropp 定理 6.1.1](https://tropp.caltech.edu/books/Tro14-Introduction-Matrix-FnTML-rev.pdf#page=82) 的期望界，有
$$
  \mathbb E\|B_*-\mathbb E B_R\|
   \le a^{1+o(1)}\left(\sqrt{a^{9/16}\log(2n)/s}
                                     +a^{9/16}\log(2n)/s\right)
   \le a^{1-1/100} .
$$
最后使用 $19/32-9/16=1/32$ 和 (1)。故有一次抽样满足该范数上界。最大加权度至多 $a^{1+o(1)}$。由 (3) 对指标向量求值，先扣除截断的总损失，再扣除算子范数误差乘集合大小。对
$$
                 \beta n\le |S|\le 3n/4,\qquad \beta=a^{-1/20},
$$
同时有割边重
$$
                        e_*(S,S^c)\ge b |S|,\qquad b=a^{1-o(1)}.   \tag{4}
$$
因为 $1/8>1/20$，总损失对这些集合都可忽略。

<a id="big"></a>

## 5　删去小割，保留一个直径有界的大分量

在当前剩余顶点中，若有非空集合大小至多当前顶点数的一半且到当前补集的边重小于 $(b/2)$ 乘本身大小，就把它删去。若总删数首次达到 $\beta n$，此时仍至多 $(1/2+\beta)n$。这些删集的并到最后余集的割重小于 $(b/2)$ 乘其大小，违反 (4)。因此至少 $(1-\beta)n$ 个顶点留下。

在剩余图中从任一点扩张，至过半以前，每步大小至少乘 $1+b/(2a^{1+o(1)})$，由割重及最大度即得。走 $a^{o(1)}\log(2m)$ 步能过半。任取两点的两份过半集合相交，故直径同阶。取一个剩余点作附加种子。按最短路前进，每边使用已知锚点和上一个结果。锚点本身只需从入选行的两个种子插值一次。展开后每步增加的操作数有绝对界，故得定理。$\square$

若 $\log(2m)=a^{o(1)}$，上述 $9/16,19/32$ 可换成任意固定的 $1/2<\rho<\theta<1$，相应减小 $\beta$ 的指数和范数亏损即可。代入第 3 节的截断损失比例为 $a^{1-2\rho+o(1)}$。

<a id="english"></a>

## English proof

Under the conditions of Section 1 of 1325, the incidence bound on every subtable and pair uniqueness, let $N=a^2m$, $J=am^2$, $m\ge a$ and $\log(2m)\le a^{1/1000}$. With $n$ actual points and $j$ actual rows, sample $s=\lceil a^{19/32}\rceil$ rows. For some choice, two seeds per selected row and one extra seed read at least $(1-a^{-1/20})n$ points by linear two-input row interpolation. Each output needs at most $a^{o(1)}\log(2m)$ operations even after unfolding.

For a uniform row $R$, on every other row $L$ meeting it at $x$ put a clique on $L\setminus\{x\}$. Each edge is a legal read once $x$ is known. Its probability is (2), counting each row meeting $L$ elsewhere exactly once. The expected Laplacian has norm at most $a^{1+o(1)}$ by expected degrees and satisfies (3). Indeed extend any point function to the row averages. The bipartite energy bound of 1325 gives the sum of within-row squared deviations at least $ma^{-o(1)}$ times the unweighted point variance sum. Multiplying each row sum by its size gives its clique energy. Now use (2).

Write $X_R(v)$ for the number of neighbors of $v$ in the original point adjacency graph that lie on $R$. Its sampled degree is at most $a^{1+o(1)}X_R(v)$. Drop all edges touching vertices with $X_R(v)>a^{9/16}$. By the rich-line estimate on each point neighborhood of size at most $ma^{1+o(1)}$, the tail first moment is at most $a^{-1/8+o(1)}$. The expected total lost weight is at most $na^{1-1/8+o(1)}$. The trimmed Laplacian $B_R$ has norm at most $a^{1+9/16+o(1)}$, expectation norm at most $a^{1+o(1)}$, and centered second moment norm at most $a^{2+9/16+o(1)}$ by the positive semidefinite square bound. The expectation form of Tropp's matrix Bernstein inequality gives a choice of samples whose average differs from the trimmed expectation by at most $a^{1-1/100}$ in operator norm. The exponent gap is $1/32$ before accounting for the logarithm and the square root.

For sets between $a^{-1/20}n$ and $3n/4$, (3) still gives (4) after subtracting the total trimming loss and the operator error times the set size. Maximum weighted degree is at most $a^{1+o(1)}$. Iteratively remove sets of at most half the current vertices with current boundary below half the rate in (4). At the first crossing of $a^{-1/20}n$ removed vertices, their union would have size at most $(1/2+a^{-1/20})n$ and violate (4). The remainder has diameter $a^{o(1)}\log(2m)$ by growth up to half and intersection of two such balls. Traverse shortest paths from one seed. Each step needs just the previous output and a sample-row anchor obtained in at most one operation, proving the unfolded bound. If $\log(2m)=a^{o(1)}$, any fixed exponents $1/2<\rho<\theta<1$ work for trimming and sampling, with adjusted power losses. $\square$
