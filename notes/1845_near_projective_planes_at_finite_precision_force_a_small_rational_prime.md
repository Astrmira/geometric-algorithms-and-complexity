# 1845　接近有限射影平面的点线表迫使一个小整数在当地接近零

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [有限核验](../experiments/handbook_20261223/local_incidence_and_frame_lifts.py) · [English proof](#english)

<a id="main"></a>

## 1　同时控制素数和精度

沿一列 $n\to\infty$，底域是 $\mathbb R,\mathbb C$ 或 $\mathbb Q_p$ 的赋值扩域，$|p|=1/p$。在齐次坐标中将一列的最大模归一为一。两点距离取外积的最大模，线用对偶定义，关联误差取点线配对的模。设 $t>0$，仅在无穷处要求 $t\to\infty$。

**定理。** 各有至多 $n^{2+o(1)}$ 个点和线，同侧任意两项距离至少 $\exp(-o(t))$。有至少 $n^{3-o(1)}$ 面不同的旗，误差一致至多 $\exp(-t+o(t))$。则充分往后只能在有限处，且
$$
                p\le n^{1+o(1)},\qquad \log p\ge (1-o(1))t.          \tag{1}
$$
在 $\mathbb Q_p$ 中把 $\mathbb F_p$ 上的射影平面逐坐标用整数提升，$n=p,t=\log p$ 同时达到两个量级。

证明沿用 [Bourgain、Katz 与 Tao](https://arxiv.org/abs/math/0301343) 把关联转成和积问题的思路。这里需要在不同精度之间作差商。最后只迭代一次平移，迭代长度可以随 $n$ 增大。

称模至多 $e^{o(t)}$ 的量为有界量，模和逆的模均有此界时称为单位量，只在本篇按此约定。写 $x\simeq y$ 表示误差至多 $e^{-t+o(t)}$。所有估计按当次所用的有限表一致。固定次加、乘有界量及除以单位量都保持此精度。有限处不把常数因子放进误差，因 $t$ 可以趋零。以下称有界量的集合 $S$ 为小集，如果可用至多 $n^{1+o(1)}$ 个中心按 $\simeq$ 覆盖。相互之差都是单位量的一组数称为分离的。

## 2　一条富线上的许多中心

两点不可能同有两条指定邻线。事实上，以两点作前两列，补一个坐标列可使行列式为单位量，故每条共同邻线都在 $\simeq$ 精度下由这两点决定。这与线间分离矛盾。对偶同理。因此两侧度数的平方和均至多 $n^{4+o(1)}$。截去大于 $n^{1+o(1)}$ 的度数，再迭代剥去小于 $n^{1-o(1)}$ 的度数，仍余 $n^{3-o(1)}$ 面旗。两次阈值的次幂余量均取得比输入的次幂误差大得足够多。

取一条余线 $l$，其邻点集为 $S$。每个 $z\in S$ 通过其余邻线连到 $n^{2+o(1)}$ 个相异点。可以只保留与 $l$ 配对为单位量的终点。确实，若配对模小于 $e^{-\epsilon t}$，其中 $\epsilon\downarrow0$ 充分慢，则和 $z$ 一起确定的邻线离 $l$ 至多 $e^{-(\epsilon-o(\epsilon))t}$，违背分离。对各中心都用此选择。

对每个终点统计连到它的中心数。总和 $n^{3+o(1)}$，故有序三元组互异中心的共同终点数之和至少 $n^{5-o(1)}$。固定其中两个 $z_1,z_2$ 后，可使 $n^{1+o(1)}$ 个第三中心各有 $n^{2+o(1)}$ 个共同终点。

以 $z_1,z_2$ 及一个共同终点为标架三列，行列式为单位量。将第一、二轴作为无穷远方向。于是 $l$ 在 $\simeq$ 精度下为无穷远线。所有共同终点可写为 $(a,b,1)$，坐标有界。经过第一中心的各条使用线给出 $b\simeq b_j$，经过第二中心的给出 $a\simeq a_i$。这里 $A=\{a_i\},B=\{b_j\}$ 都是分离集，各大小 $n^{1+o(1)}$。例如第一中心的线第一系数为误差项，因还经过有界终点，第二系数是单位量，可取为一。线的分离给出截距的分离。不同的共同终点给出不同网格对。

每个第三中心在 $\simeq$ 精度下为 $(1,-u,0)$。这些 $u$ 为相互分离的单位量，由它们和两轴的分离性即得。过该中心的所用线给出 $b+ua\simeq c$。故对 $n^{1+o(1)}$ 个 $u$，有
$$
         G_u\subset A\times B,\quad |G_u|=n^{2+o(1)},\quad
                  \{ua+b:(a,b)\in G_u\}\ \text{是小集}.             \tag{2}
$$

## 3　从稠密图到同一个集合

先为每个 $u$ 取 $A_u,B_u$，各有 $n^{1+o(1)}$ 项，使整个 $uA_u+B_u$ 为小集。以下是三步路证明。设两侧不超过 $N=n^{1+o(1)}$，先剥到最小度 $\delta N$，$\delta=n^{-o(1)}$，可设 $\delta\le1/10$。左侧两项共邻少于 $\delta^8 N$ 时称坏对。随机取右点的邻域 $U$，坏有序对数期望至多 $\delta^7 N^2$。取不超过此数的 $U$。令 $A_u$ 为在 $U$ 中至多有 $\delta^2|U|$ 个坏伙伴的 $U$ 中成员，令 $B_u$ 为在 $U$ 中有至少 $\delta |U|/2$ 个邻居的右点。两个集合都有所需大小。每对 $a,b$ 之间有至少 $n^{3-o(1)}$ 条三步游走 $a,b',a',b$。沿路三个和按正负正相加得到 $ua+b$。固定端点，每组三个和的覆盖中心至多对应一次游走，由首尾两和及分离性即得。总共至多 $n^{3+o(1)}$ 个中心三元组。取和集里按覆盖误差的数倍分离的极大子集，有限处直接用原半径，其不同成员不能共用中心三元组，故和集为小集。

这里列出所用的加法规则。

* 若 $X-Y,Y-Z$ 为小集，且 $Y$ 含 $n^{1+o(1)}$ 个分离项，则 $X-Z$ 为小集。
* 若分离的 $X$ 有 $n^{1+o(1)}$ 项且 $X-X$ 为小集，固定多个 $\pm X$ 之和都为小集。
* 若 $X$ 如上且 $X+Z$ 是小集，则 $Z$ 在 $\simeq$ 精度下被 $n^{o(1)}$ 个 $X-X$ 的平移覆盖。

三条都可在加法群内证明。取不小于已用覆盖半径的共同半径 $e^{-t+o(t)}$。有限处模掉该闭球，无穷处按该网格舍入每个实分量，固定次加减每个网格只多出有界个格点。第一条来自
$|X-Z||Y|\le |X-Y||Y-Z|$，对每个差固定一个表示，插入任一 $y$。第三条取极大不交平移族。第二条用 [Petridis 的极小增长证明](https://arxiv.org/abs/1101.3507)。在舍入后的 $X$ 中选非空 $D$ 使 $K=|D-X|/|D|$ 最小。则 $K=n^{o(1)}$，且 $|D-X+C|\le K|D+C|$。确实，依次加入 $D+c$，若与先前并集重合部分为 $D'+c$，左侧增加至多 $|D-X|-|D'-X|\le K|D\setminus D'|$。反复使用，再用第一条经 $D$ 作差，得第二条。对 $\simeq$ 的结论只需把结果拉回原域。

在 $A\times B$ 中对矩形 $A_u\times B_u$ 的覆盖次数求平方和，得到某个 $u_0$ 与 $n^{1+o(1)}$ 个 $u$ 在两侧的交集各有 $n^{1+o(1)}$ 项。由第一条，各 $A_u-A_u,B_u-B_u$ 为小集。对上述 $u$，先通过交集得 $A_0-A_u,B_0-B_u$ 小，再通过 $uA_u,-B_u$ 得 $u A_0+B_0$ 小，其中下标零代表 $u_0$。经 $-B_0$ 再作一次差，除以 $u_0$，得到分离集 $X=A_0$ 和分离的单位量集 $U$，二者大小均为 $n^{1+o(1)}$，且
$$
                   X-X,\quad X-uX\quad (u\in U)\ \text{均小}.       \tag{3}
$$

## 4　差商的平移

称有界量 $v$ 可用，若 $X-vX$ 为小集。零、一及 (3) 的 $u$ 都可用。可用量任作固定次加减乘，及对其中的单位量取逆，仍可用。逆由缩放给出。其余情形用第三条将 $vX$ 盖入 $X-X$ 的少数平移，再用第二条。乘积 $vwX$ 先把 $wX$ 这样覆盖，再对 $vX$ 作同样覆盖。

对每个 $u\in U$，覆盖 $uX$ 时有 $n^{2-o(1)}$ 个有序对落入同一平移。固定两个不同的 $x_1,x_2\in X$，使这件事对 $n^{1+o(1)}$ 个 $u$ 发生，记这批量为 $V$。于是
$$
                 (x_1-x_2)V\ \subset_{\simeq}\ 2X-2X .
$$
对每个可用量 $v$，$V+vV$ 是小集，只须乘上同一单位量并使用以上覆盖。常长运算中的估计对所有输入一致。

取 $R=(V-V)/(V-V)$，分母非零。对任一可用量 $v$，将 $V+vV$ 按覆盖中心分组，至少有 $n^{3-o(1)}$ 个四元组满足
$$
                  a+vb\simeq c+vd,\qquad b\ne d .
$$
确实平方和给出此数，而 $b=d$ 只给 $n^{2+o(1)}$ 项。因此 $v$ 在 $\simeq$ 精度下有同样多的差商表示。特别对 $R,R+1,R-R$ 一致成立。这三组的项都只用固定次运算。

每个 $R-R$ 的元素要么 $\simeq0$，要么为单位量。于是按差的模至多 $e^{-t/2}$ 等同 $R$ 中的项，确实是等价关系，同类误差一致至多 $e^{-t+o(t)}$。不同类的差商表示四元组不交，共至多 $n^{1+o(1)}$ 类。每一类选一个代表，按 $R+1$ 的结论，把代表加一后送到一个相差至多 $e^{-t+o(t)}$ 的代表。沿此有限映射取一个循环，长度 $1\le j\le n^{1+o(1)}$。无穷处累加误差会有 $j\le j e^{-t+o(t)}$，不可能。有限处则有 $|j|\le e^{-t+o(t)}$。令 $a$ 是 $j$ 的 $p$ 进赋值，则 $a\log p\ge t-o(t)$。若 $a\ge2$，在循环上走 $p^{a-1}<j$ 步，两个不同代表之差的模至多为
$$
                 \max\{p^{-(a-1)},e^{-t+o(t)}\}\le e^{-t/2+o(t)} .
$$
这与不同类之差为单位量矛盾。故 $a=1$，(1) 得证。$\square$

---

<a id="english"></a>

# A near projective plane forces a small rational prime to be locally small

## 1. Statement

Let $n\to\infty$. Work over $\mathbb R,\mathbb C$ or a valued extension of $\mathbb Q_p$, normalized by $|p|=1/p$. Normalize homogeneous columns to maximum absolute value one. Measure separation by the maximum absolute value of the exterior coordinates, and incidence error by the absolute value of the pairing. Let $t>0$, with $t\to\infty$ required only at archimedean places.

**Theorem.** Suppose there are at most $n^{2+o(1)}$ points and as many lines, separated within each class by at least $\exp(-o(t))$. Suppose at least $n^{3-o(1)}$ distinct flags have errors at most $\exp(-t+o(t))$. Eventually the place is nonarchimedean and
$$
                  p\le n^{1+o(1)},\qquad \log p\ge (1-o(1))t .       \tag{1}
$$
The coordinatewise integer lifts of the projective plane over $\mathbb F_p$ into $\mathbb Q_p$ attain both orders with $n=p,t=\log p$.

We use the incidence to sum-product strategy of [Bourgain, Katz and Tao](https://arxiv.org/abs/math/0301343), keeping track of the precision of quotients of differences. Only the last translation argument iterates an operation an unbounded number of times.

Call a scalar bounded if its absolute value is at most $e^{o(t)}$ and call it a unit if its reciprocal is bounded as well. These conventions are local to this proof. Write $x\simeq y$ for errors at most $e^{-t+o(t)}$, uniformly over the current lists. A bounded number of additions, multiplications by bounded elements and divisions by units preserves this accuracy. At finite places use the strong triangle inequality throughout since $t$ may tend to zero. A set of bounded scalars is small if it can be covered to this accuracy by $n^{1+o(1)}$ or fewer centers. A set is separated if all differences of distinct members are units.

## 2. Many centers on a rich line

Two points have at most one specified common line. Complete their columns by a coordinate vector to a matrix of unit determinant in the sense above. In these coordinates every common line is determined to accuracy $\simeq$, which suffices by separation. The dual argument is identical. Thus each sum of squared degrees is at most $n^{4+o(1)}$. Truncate high degrees and iteratively peel small degrees to retain $n^{3+o(1)}$ flags with all degrees $n^{1+o(1)}$. Use upper and lower exponent slacks tending to zero sufficiently slowly compared to the input errors.

Fix a remaining line $l$ and write $S$ for its specified points. Each $z\in S$ reaches $n^{2+o(1)}$ distinct points via its other lines. We can require their pairings with $l$ to be units. Indeed, for $\epsilon\downarrow0$ sufficiently slowly, a pairing smaller than $e^{-\epsilon t}$ would put the joining line with $z$ within $e^{-(\epsilon-o(\epsilon))t}$ of $l$, contradicting separation. Here one uses the same completion by a coordinate vector.

The numbers of centers reaching each endpoint sum to $n^{3+o(1)}$. Hence ordered triples of distinct centers have at least $n^{5-o(1)}$ common endpoints in total. Fix two centers $z_1,z_2$ so that $n^{1+o(1)}$ third centers each have $n^{2+o(1)}$ common endpoints with them. Take $z_1,z_2$ and one common endpoint as basis columns. Their determinant is a unit.

In these coordinates $l$ is the line at infinity to accuracy $\simeq$. Common endpoints have bounded coordinates $(a,b,1)$. The lines used through the first center give $b\simeq b_j$, and those through the second give $a\simeq a_i$. For example the first coefficient of a line at the first center is negligible, and the second is a unit because the line meets a bounded endpoint. Normalizing the second coefficient to one shows that the intercepts are separated. Thus $A=\{a_i\},B=\{b_j\}$ are separated sets of size $n^{1+o(1)}$. Distinct endpoints give distinct grid pairs.

Each third center has coordinates $(1,-u,0)$ to the same accuracy. Separation from the two axes and from each other makes the $u$ separated units. Its other lines give $b+ua\simeq c$. For $n^{1+o(1)}$ such $u$ we have
$$
        G_u\subset A\times B,\quad |G_u|=n^{2+o(1)},\qquad
                 \{ua+b:(a,b)\in G_u\}\ \text{small}.               \tag{2}
$$

## 3. A common set

For each $u$ choose $A_u,B_u$ of sizes $n^{1+o(1)}$ such that the full sum $uA_u+B_u$ is small. Here are details. Bound the side sizes by $N=n^{1+o(1)}$ and peel to minimum degree $\delta N$ with $\delta=n^{-o(1)}$, $\delta\le1/10$. Call a left pair bad when it has fewer than $\delta^8N$ common neighbors. The neighborhood of a uniform right vertex contains in expectation at most $\delta^7N^2$ bad ordered pairs. Choose such a neighborhood $U$ with at most this number. Take $A_u$ to consist of members of $U$ having at most $\delta^2|U|$ bad partners there and $B_u$ to consist of right vertices with at least $\delta |U|/2$ neighbors there. Both have the required size. Each pair $a,b$ admits at least $n^{3-o(1)}$ walks $a,b',a',b$. The three sums along a walk give $ua+b$ with alternating signs. With the endpoints fixed, their three covering centers determine the walk by separation of $a',b'$. There are at most $n^{3+o(1)}$ triples of centers. In a maximal subset of the sumset separated by more than a fixed multiple of the covering radius, no two members can use the same triple. At finite places use just the radius itself. This proves smallness.

We record the additive rules in use.

* If $X-Y,Y-Z$ are small and $Y$ contains $n^{1+o(1)}$ separated elements, then $X-Z$ is small.
* If $X$ is separated of size $n^{1+o(1)}$ and $X-X$ is small, every sum of a bounded number of copies of $\pm X$ is small.
* For such $X$, if $X+Z$ is small, then $Z$ is covered to accuracy $\simeq$ by $n^{o(1)}$ translates of $X-X$.

Take a common radius $e^{-t+o(t)}$ at least as large as those used in the hypotheses. At a finite place pass to the additive quotient by the closed ball, and at infinity round the real components on this mesh. Rounding costs boundedly many possibilities per cell under a fixed number of additions and subtractions. In the resulting groups the first assertion follows from $|X-Z||Y|\le |X-Y||Y-Z|$ by fixing a representation of each difference and inserting each $y$. The third uses a maximal disjoint family of translates. For the second use [Petridis's minimum-growth argument](https://arxiv.org/abs/1101.3507). In the rounded set $X$ choose a nonempty $D$ minimizing $K=|D-X|/|D|$. Then $K=n^{o(1)}$ and $|D-X+C|\le K|D+C|$. Indeed add translates $D+c$ one at a time. If $D'+c$ overlaps the previous union exactly, the increase on the left is at most $|D-X|-|D'-X|\le K|D\setminus D'|$. Iterate and apply the first assertion through $D$ to bound the signed sums. Lifting back gives the stated precision.

Sum the squares of the multiplicities of the rectangles $A_u\times B_u$ in $A\times B$. There is a $u_0$ such that $n^{1+o(1)}$ values of $u$ have intersections of size $n^{1+o(1)}$ on both sides with the rectangle at $u_0$. Write subscript zero for that rectangle. By the first rule $A_u-A_u,B_u-B_u$ are small. Through the intersections we get small $A_0-A_u,B_0-B_u$, then through $uA_u,-B_u$ small $uA_0+B_0$. Take a difference through $-B_0$ and divide by $u_0$. This gives separated sets $X=A_0$ and $U$ of sizes $n^{1+o(1)}$, with $U$ consisting of units, such that
$$
                   X-X,\quad X-uX\quad(u\in U)\ \text{are small}.   \tag{3}
$$

## 4. Translation on the ratio set

Call a bounded scalar $v$ admissible if $X-vX$ is small. Zero, one and the elements of $U$ are admissible. Admissibility persists under a bounded number of additions, subtractions, multiplications and inversions of units. The inverse follows by scaling. Otherwise cover $vX$ by few translates of $X-X$ up to the stated accuracy, then use the second rule. For a product first cover $wX$ and then cover $vX$ to treat $vwX$.

For each $u\in U$, at least $n^{2-o(1)}$ ordered pairs in $uX$ lie in a common translate in this cover. Fix distinct $x_1,x_2\in X$ for which this holds for a set $V$ of $n^{1+o(1)}$ multipliers. Then
$$
                       (x_1-x_2)V\ \subset_{\simeq}\ 2X-2X.
$$
For every admissible $v$, $V+vV$ is small by scaling by this unit and using the covers. All estimates for bounded expressions are uniform.

Let $R=(V-V)/(V-V)$ with nonzero denominators. For an admissible $v$, grouping the sums in $V+vV$ by covering centers gives by Cauchy at least $n^{3-o(1)}$ quadruples
$$
                  a+vb\simeq c+vd,\qquad b\ne d .
$$
The diagonal $b=d$ costs only $n^{2+o(1)}$. Thus $v$ has this many approximate ratio representations. This applies uniformly to $R,R+1,R-R$, all given by bounded expressions.

Each member of $R-R$ is therefore either $\simeq0$ or a unit. Group elements of $R$ when their distance is at most $e^{-t/2}$. This is an equivalence relation and within each class errors are at most $e^{-t+o(t)}$. Distinct classes have disjoint quadruple representations so there are at most $n^{1+o(1)}$ classes. Choose a representative of each. Send each representative to one differing from its translate by one by at most $e^{-t+o(t)}$, using the assertion for $R+1$. Take a cycle of length $1\le j\le n^{1+o(1)}$. At infinity adding the errors gives the contradiction $j\le j e^{-t+o(t)}$. At a finite place $|j|\le e^{-t+o(t)}$. The $p$-adic valuation $a$ of $j$ satisfies $a\log p\ge t-o(t)$. If $a\ge2$, move $p^{a-1}<j$ steps on the cycle. The difference of two distinct representatives has absolute value at most
$$
                 \max\{p^{-(a-1)},e^{-t+o(t)}\}\le e^{-t/2+o(t)},
$$
contrary to unit separation. Thus $a=1$, proving (1). $\square$
