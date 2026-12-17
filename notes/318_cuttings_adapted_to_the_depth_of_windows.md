# 318　按窗口深度停下的单形分割

2026-12-17 · [English proof](#english) · [柱面上的应用](319_lifting_cuttings_through_parallel_windows.md#main) · [指定交点的计费](#atoms) · [手册第 7 问](151_handbook47_cuttings_and_exact_subdivisions.md)

<a id="main"></a>

## 1　整体的高次矩和指定点的局部矩

固定维数 $k\ge1$ 和正整数 $c,h$。在有界闭 $k$ 维单形 $B$ 内给一批有标号的对象。每个对象 $i$ 给至多 $c$ 个超平面，另可给一个由其中一些平面界出的闭凸窗口 $W_i$，即相应闭半空间的交。没有窗口时令 $W_i=\varnothing$。只要求非空窗口在环境空间满维，可无界。每个标签有权 $\lambda_i\ge0$，写
$$
 R=1+\sum_i\lambda_i,\qquad D(x)=\sum_{i:x\in W_i}\lambda_i .
$$
对满维单形 $\Delta$，令 $A_\Delta$ 为有一个所给超平面或所给窗口遇到 $\operatorname{int}\Delta$ 的标签权和，同一标签只计一次。给定有限个位置和非负权 $(y_j,\mu_j)$，允许位置在所给平面上。

**定理 1。** 存在一份覆盖 $B$、开内部两两不交的闭单形分割，同时满足
$$
 \begin{split}
 \sum_\Delta(1+A_\Delta)^k &\le C R^k ,\\
 \sum_\Delta(1+A_\Delta)^h
             \sum_{j:y_j\in\operatorname{int}\Delta}\mu_j
      &\le C\sum_j\mu_j(1+D(y_j))^h .
 \end{split}                                                    \tag{1}
$$
常数仅依赖 $k,c,h$。第二行只给预先列出的加权总和。在一般位置的随机构造中，第二行还对每个固定点单独在期望下成立。对所有点逐一同时给确定性的常数比并非本定理的结论。

**为何有两行。** 若只要第一行，整块 $B$ 就够用。只要第二行，可以画出全部支撑平面的排列。合在一起时，大量互不包含指定点的窗口即使在其附近密集出现，也不能将那里的标价一律提高到 $R$。在应用中，每个指定点会代表一组真实相交的输入。

## 2　嵌套样本只用来决定在哪一层结束

先假定 $0<\lambda_i\le1$，给定平面连同外框处于简单位置，所有可能顶点上的固定线性目标值互异。取 $S$ 为不小于 $R$ 的最小二次幂，逐层使用
$$
                  s=S,S/2,\ldots,1 .
$$
每个标签独立取一次 $U_i$ 在 $[0,1]$ 中均匀分布。第 $s$ 层使用 $U_i\le\lambda_i/s$ 的全部标签，画出这些标签给出的**所有完整平面**。开排列格上入样窗口的覆盖数是常数。取 $b=k+2h+4$。在每只未结束的格内，若覆盖数至少为 $b$ 或 $s=1$，就以本格结束。否则随下一层细分。

平面只增不减，故一只全排列格在本层结束，当且仅当它满足本层的停止条件，并且在上一层 $2s$ 未达到覆盖数 $b$。最粗层免去后一个条件。此判据可在格内任意一点计算。只在结束后把该格三角化，边界不需要相合。在每个面上从线性目标最小的顶点向所有不含它的余维一面递归取锥。下文同时考察不作停止、将本层所有格都这样剖分的单层表。

<a id="local"></a>

## 3　单层表的两个计数单位

每只单形对应一串降维面，终点是原排列顶点 $x$。只把费用记在这个**末顶点**。每个 $x$ 在单层表里至多被记 $2^k k!$ 次。相邻格至多 $2^k$ 个，简单格内通过 $x$ 的旗至多 $k!$ 条。即使很多单形共用一个取锥顶点，也不把费用全记在那里。另一个计数单位是一个固定的点 $y$，只看开内部含它的单形，至多一只。

令 $Z_\Delta$ 为有平面进入 $\operatorname{int}\Delta$ 的标签权和。对末顶点 $x$，以 $I$ 表示定义它的不同输入标签，$|I|\le k$，条件于它们全部入样。对固定点 $y$ 不加条件，取 $I=\varnothing$。记 $\mathcal F$ 为单层表中相应的单形。对任意固定 $a\ge1$ 都有
$$
        \mathbb E\left[\sum_{\Delta\in\mathcal F}
                  (1+Z_\Delta/s)^a\ \middle|\ I\right]=O_{k,a}(1).
                                                                    \tag{2}
$$

**证明。** 保留 $I$，其余入样标签各独立减半。对大样本中的一只单形，保留它全部顶点的紧支撑，便能保留该单形及其面链。这只需至多 $k(k+1)$ 个标签。每个旧面在同一批等式下扩张，下一余维一面仍存在，因为该面原有足维的相对内部。取锥顶点仍是唯一最小点，因为在该面仿射包中，其保留的紧半空间已经确定原顶点锥，线性目标在锥的非零方向严格增加。旧取锥点仍不在下一面上。故单形被保留的条件概率至少为 $2^{-k(k+1)}$。

反过来固定小样本，逐标签独立补回。每个未入小样的标签补回概率为 $\lambda_i/(2s-\lambda_i)\ge\lambda_i/(2s)$。小样本单形要在大样本出现，其全部平面冲突标签必未补回。这些标签中无 $I$。故 $Z_\Delta/s\ge u$ 的共同单形期望数至多 $2^k k!\exp(-u/2)$。合并并积分即得 (2)。此处的保留完全在**单层表**做，未假定停止的格在减半后也停止。$\square$

## 4　取小样时的稀少和取大样时的稀少

在 §3 的两种情形取 $z=x$ 或 $y$，并记 $d=D(z)$。凡 $\Delta\in\mathcal F$ 都有
$$
                         A_\Delta\le d+Z_\Delta.                   \tag{3}
$$
若窗口不含 $z$ 却进入开内部，从 $z$ 连向窗口与开内部的公共内点，必有其支撑平面穿入开内部。

令 $E_s$ 表示 $\mathcal F$ 中至少一只单形在本层结束。条件仍同 (2)。包含 $z$ 而其边界不通过 $z$ 的窗口，在每只相关开格内都覆盖靠近 $z$ 的点。若入样则覆盖整个开格。通过 $z$ 的窗口边界至多 $k$ 个。扣除它们和 $I$，所余覆盖权至少 $d-2k$。若上一层存在，所余窗口在上一层入样数的均值至少 $(d-2k)/(2s)$。要在本层结束，该数必须小于 $b$。独立伯努利和 $X$ 满足 $\Pr(X<b)\le e^b\mathbb E e^{-X}\le \exp(b-(1-e^{-1})\mathbb E X)$。最粗层 $d/S\le1$。这给出指数尾。

若 $s>1$，本层结束又需要至少 $b$ 个入样窗口覆盖相应格，它们都含 $z$，因窗口闭而 $z$ 在格闭包内。扣除 $I$ 后还需至少 $b-k$ 个。对独立伯努利和用阶乘矩，得到
$$
 \Pr(E_s\mid I)\le g_s(d):=
 \begin{cases}
 C\min\{(d/s)^{b-k},e^{-\gamma d/s}\},&s>1,\\
 C e^{-\gamma d},&s=1,
 \end{cases}                                                      \tag{4}
$$
其中 $\gamma>0$。给定 $I$ 在本层入样不改变其余标签的时钟。粗细两层的事件不必独立。

由 (2)–(4) 及 Cauchy，对每个固定 $a\ge1$，
$$
 \mathbb E\left[\sum_{\substack{\Delta\in\mathcal F\\\text{本层结束}}}
 (1+A_\Delta)^a\ \middle|\ I\right]
                \le C_a s^a(1+d/s)^a\sqrt{g_s(d)}.                \tag{5}
$$
为此用 (2) 的 $2a$ 次矩和 $\#\mathcal F=O_k(1)$。不把深度事件与几何冲突视为独立。

<a id="atoms"></a>

## 5　对顶点求和与对指定点求和不同

对固定 $y$ 在 (5) 取 $a=h$。对 $s\le d$ 用指数衰减，对 $s>d$ 用 $(b-k)/2>h$ 的幂衰减，另计 $s=1$，得
$$
           \sum_s s^h(1+d/s)^h\sqrt{g_s(d)}=O((1+d)^h).
$$
故 (1) 第二行在期望下成立。指定点若落在分界上则没有开内部费用。

对排列顶点取 $a=k$。先看由 $k$ 个不同输入标签定义的顶点。其条件的概率为 $\prod_{i\in I}\lambda_i/s^k$，正好抵消 (5) 中的 $s^k$。在每个固定的候选顶点处，
$$
                   \sum_s(1+d/s)^k\sqrt{g_s(d)}=O(1) .
$$
这一步同时使用两端的衰减，避免每个候选顶点多收一次对数。对标签组和每标签至多 $c$ 种支撑选择求和，得 $O(R^k)$。

若定义顶点的不同输入标签数为 $\ell<k$，包括外框及一标签给出多个平面的情况，直接用 $(1+d/s)^k\sqrt{g_s(d)}=O(1)$。该类总和为
$$
            O\left(R^\ell\sum_s s^{k-\ell}\right)=O(R^k).
$$
固定维数下同一标签组只有常数种平面选择。这证明第一行的期望界。把两项分别按其上界归一化后相加，取不超过期望的一份实现即可。右端为零的项直接略去。

**极限。** 零权标签删去，大权分成相同对象的若干份，每份权至多一。给各份平面作趋于零的一般位置扰动，窗口用相同法向选择的半空间交来逼近。每个原窗口有严格内点，故充分小扰动后仍有内点。对有限个指定点，原来不含它的窗口最终仍不含它。先用同一外框且保持其面固定，在框内选取单元数固定、各顶点收敛的子列。舍去退化极限后仍覆盖外框，开内部仍不交。一个平面或窗口进入极限单元的开内部，此事实对每份充分小扰动仍成立，窗口可先取共同严格内点。因此 (1) 两个左端不会上升。证毕。$\square$

[有理数核验](../experiments/verify_disk_and_window_partitions.py)枚举八个标签的 256 份平面单层表，检查 40,003 次紧支撑保留、271,917 项两层单形及 19,683 项删样与反向补回的联合概率。为使小样本出现提前结束，停止判据的离散核验另取阈值二。一般矩界只用上面的证明。

<a id="english"></a>

# Stopping a simplicial partition according to window depth

Fix the dimension $k$, the maximum number $c$ of hyperplanes per label and a positive integer $h$. Work inside a bounded simplex $B$. A label of weight $\lambda_i$ supplies at most $c$ hyperplanes and optionally a full-dimensional closed convex window given by halfspaces on some of them. Write $R=1+\sum_i\lambda_i$ and let $D(x)$ be the weight of windows containing $x$. For each simplex $\Delta$ let $A_\Delta$ count the weight of labels with a hyperplane or a window meeting its interior, without duplication.

**Theorem.** Given any finite list of positions $y_j$ of nonnegative weights $\mu_j$, there is a simplicial partition satisfying both estimates (1). Its closed simplices cover $B$ with disjoint interiors. The constants depend only on $k,c,h$. In simple position the random construction gives the second estimate in expectation for each fixed point individually.

**Construction.** First assume $0<\lambda_i\le1$ and simple position including the frame. Use a generic linear objective. Let $S$ be the smallest power of two at least $R$. For $s=S,S/2,\ldots,1$ include label $i$ if $U_i\le\lambda_i/s$ using independent uniform priorities fixed once. Draw all complete hyperplanes of included labels. Stop a cell when at least $b=k+2h+4$ sampled windows cover its interior or when $s=1$. The sampled depth is constant on each open cell and nondecreasing on a chain of cells. Hence a cell is terminal at a given scale exactly when it meets this rule and its parent at $2s$, if any, had depth below $b$. Only now triangulate it by coning recursively from the minimum vertex on each face to all facets not containing that vertex.

**One scale.** For the analysis triangulate every cell at the scale regardless of stopping. Charge a simplex to the final vertex of its descending face flag. A fixed vertex receives at most $2^k k!$ simplices, by simplicity. Condition on inclusion of the set $I$ of at most $k$ input labels defining that vertex. Alternatively take a fixed location $y$ and count only simplices containing it in their open interiors, with $I$ empty. Let $\mathcal F$ denote the indicated list and let $Z_\Delta$ count weight of labels having a hyperplane entering the open simplex.

For either list the moment bound (2) holds. Keep $I$ and thin all other sampled labels by half independently. Keeping all tight supports at all simplex vertices requires at most $k(k+1)$ labels and preserves the flag. Each old face expands in the same affine span, retaining its dimension and incidences in the flag. The retained tight halfspaces at its old minimum determine its tangent cone, on which the objective strictly increases in nonzero directions. Thus the vertex remains the unique minimum. Conversely, conditional on the smaller sample restore omitted labels independently with probabilities $\lambda_i/(2s-\lambda_i)\ge\lambda_i/(2s)$. For a small-sample simplex to recur, none of its conflicting hyperplane labels can be restored. They are all outside $I$. The expected number of common list members with $Z_\Delta/s\ge u$ is at most $2^k k!e^{-u/2}$. Survival under thinning and integration give (2). No stop decision needs to survive thinning.

**Depth tails.** Write $z$ for the final vertex or the test point, and $d=D(z)$. Then $A_\Delta\le d+Z_\Delta$ by convexity and the halfspace descriptions. If a list member is terminal, fewer than $b$ windows selected at $2s$ can cover $z$ strictly, excluding $I$. Such windows would cover the entire corresponding parent interior. Discarding the labels of $I$ and those with a window boundary through $z$ leaves weight at least $d-2k$. For independent Bernoulli sums $X$, $\Pr(X<b)\le\exp(b-(1-e^{-1})\mathbb E X)$. This gives the exponential tail in (4), including the coarsest scale by $d/S\le1$. At $s>1$ termination also requires at least $b-k$ labels outside $I$ sampled at $s$ with windows containing $z$, by closedness. Their factorial moment gives the other tail in (4). Neither argument conditions on any other sampled labels. Apply Cauchy to the terminal event and (2) with exponent $2a$, using bounded list size. This proves (5).

**Summing.** At a fixed point use $a=h$ in (5). The exponential bound sums geometrically for $s\le d$, and $(b-k)/2>h$ gives convergence for $s>d$ and $s>1$. The last scale is harmless. This gives $O((1+d)^h)$ per point. At a candidate vertex use $a=k$. For $k$ distinct defining labels the factor $s^k$ cancels against the denominator of their joint probability. The remaining sum $\sum_s (1+d/s)^k\sqrt{g_s(d)}$ is uniformly bounded by the same two tails. Summing products of defining weights over all choices gives $O(R^k)$. With only $\ell<k$ distinct input labels, including vertices involving the frame, bound the remaining factor by a constant and sum $O(R^\ell\sum_s s^{k-\ell})=O(R^k)$. Normalize the two nonzero bounds and minimize their sum to get a single realization.

Remove zero weights and split large weights among identical copies of weight at most one. Perturb all input hyperplanes into simple position, keeping the frame and the choices of halfspaces. Full-dimensional windows retain strict interior points. Windows missing a prescribed point still miss it for sufficiently small perturbations. Take a convergent subsequence of the bounded number of simplices in the frame, discarding degenerate limits. Coverage and interior disjointness persist. Every open-interior witness, including one for a window by using a strict interior point, persists for all its copies. Both left sides of (1) are bounded by the corresponding lower limits. This proves the theorem. $\square$
