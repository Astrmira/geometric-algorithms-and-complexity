# 1849　随机保留独立求值列，用行列式同时计算小球和近线的代价

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [共同标架](1848_from_large_heights_to_close_pairs_and_control_of_auxiliary_curves.md#main) · [有限核验](../experiments/handbook_20261223/veronese_and_hessian_costs.py) · [English proof](#english)

<a id="main"></a>

## 1　次数随表长增长

在 [1848 式 (2)](1848_from_large_heights_to_close_pairs_and_control_of_auxiliary_curves.md#main) 的标架中，取同侧不同标号，$h\le2H$，给次概率质量 $\pi$。用 $d_v$ 记变换后的距离。近线条件指变换后单位点线代表的配对模至多 $e^{-t}$。线侧使用时就是线接近一个给定的线束。设整数 $k\to\infty$，任意非零 $k$ 次齐次式的零集所含质量都为 $o(1)$。置
$$
             g_k(a)=\min(a^{3/2},k a^2),\qquad
             e(U)=1-\frac{\sum_{x\in U}\pi_x^2}{\pi(U)^2}.
$$
只取正质量组。积分域为各有限处 $t>0$，各无穷处 $t\ge T_k=C_0\log(2k)$，$C_0$ 足够大。

**定理。** 可预先丢掉总质量 $o(1)$ 的标号。对每个 $0<a\le1$，在各 $v,t$ 处将余项中的若干标号分为不交组 $U$，每组质量在 $[a,2a]$ 内，允许随 $v,t$ 改变分组。

1. 每组都在一个半径 $e^{-t}$ 的球中时，
$$
       \sum_v w_v\int\sum_U g_k(\pi(U))\,e(U)\,dt\le C H .          \tag{1}
$$
2. 每组都满足一条近线条件，且 $a\ge C_1/k$ 时，
$$
       \sum_v w_v\int\sum_U \pi(U)^2\,dt\le C H .                   \tag{2}
$$
常数绝对，丢弃的集合与 $a$、分组无关。可在各处对分组先取最大值。表有限，某一分组在各深度的可行集合为区间，故可测。

这是 [Tidor 网站所载结构稿，第 14、15 节](https://hexagonmath.org/2612.06239v1) 中行列式思路的一种变形。这里样本数与 $k^2$ 同阶，无须整个样本同时独立，分组也无需逐层嵌套。以下给出证明。

## 2　只要求某两个指定样本都能保留

取 $N=\lfloor k^2/10\rfloor$ 个独立样本，次概率的缺额用空项补足。令 $V_j(x)$ 为 $x$ 在所有 $j$ 次单项式上的求值列。对其余 $N-1$ 个样本，$V_{k-1}$ 的跨度总是真子空间，因维数为 $\binom{k+1}2$。所以落入此跨度的标号总质量在每次取样下均至多 $\epsilon=o(1)$，用一个非零线性泛函并乘一线性式即可。丢掉这种事件的概率大于 $\sqrt\epsilon$ 的标号，所失质量至多 $\sqrt\epsilon$。样本仍按原律取。

从样本中保留未丢弃、非空且其 $V_k$ 不在其余样本全部非空 $V_k$ 跨度中的项。保留列线性无关。给定一个样本为任意未丢弃标号，它被保留的概率至少 $1-\sqrt\epsilon$。给定两个指定位置为任意两个不同的未丢弃标号，二者同时保留的概率至少 $1-2\sqrt\epsilon$。确实对其余 $N-2$ 项的 $k-1$ 次跨度用并集界。用在这些项上消失而在第一个指定标号上非零的 $k-1$ 次式，乘一条过第二个而不过第一个的线，即可分离。再交换二者。

## 3　所有层共用一批奇异值

固定一次取样，设保留 $r$ 项。各处在当地标架用单位列形成 $k$ 次求值矩阵。无穷处把单项式再乘相应多项式系数 $\binom{k}{i,j,l}$ 的平方根，即取单位列的对称张量幂，旋转不改变奇异值。有限处用原单项式，整可逆换基仍为整可逆。记 $s_{v,i}$ 为这 $r$ 个奇异值，有限处取初等因子绝对值。写 $N_v(u)=\#\{i:s_{v,i}\le e^{-u}\}$。有
$$
            \sum_v w_v\int_0^\infty N_v(u)\,du\le C k N H.          \tag{3}
$$
证明如下。先在共同标架用 $K$ 代表作列，未归一的外积高度非负。矩阵换图对外积造成的下界损失至多为 $kr$ 倍的逆矩阵对数范数，无穷处再加 $O(kr)$。这是因为 $k$ 次对称幂的算子范数为原范数的 $k$ 次幂，普通单项式和正交基之间的换基范数至多 $3^{k/2}$。有限处直接展开单项式。将各列归一的对数费用为 $k\sum_x\log\|M_v x\|_v$。逆矩阵范数中的行列式因子恰好与各列的因子抵消。由 1848 式 (2) 及 $h(x)\le2H$，得到
$\sum_v w_v\sum_i\log s_{v,i}\ge-CkrH$。有限处 $s_{v,i}\le1$，无穷处至多 $\sqrt N$，故去掉对数正部也得 (3)。空样本直接略过。

若各组的保留列可分别用秩至多 $r_U$ 的矩阵逼近，逐项误差至多 $e^{-u}$，则有限处有
$$
                       N_v(u)\ge\sum_U(n_U-r_U)_+ ,                 \tag{4}
$$
其中 $n_U$ 为各组保留列数。不用的列保持不动。整体秩亏至少为右端，因为各组列不交。用初等因子或限制到近似矩阵的核即得。无穷处把 $u$ 减去 $C\log(2k)$ 即可，维数的平方根损失由此吸收。

## 4　两种局部降秩

对小球，把球心移到第一坐标轴。凡后两坐标的总次数至少 $j$ 的单项式，有限处模至多 $e^{-tj}$。无穷处在对称张量幂中，后两坐标合计占 $l$ 次的块范数至多 $\binom{k}{l}^{1/2}e^{-tl}$。故只保留 $l<j$ 的 $j(j+1)/2$ 行，按 (4) 可在 $u=c t j$ 处计数。若用近线条件，将末坐标变小，同样只保留末坐标次数小于 $j$ 的行，数目至多 $(k+1)j$。取 $T_k$ 的常数足够大即可在无穷处共用同一 $c>0$。

设 $z=Na$。若 $z$ 超过一个固定大常数，则
$$
                     \mathbb E(n_U-z/4)_+\ge z/2
$$
由第 2 节逐项保留率得到。在小球情形取 $j\asymp\sqrt z$ 使行数至多 $z/4$，在近线情形取 $j\asymp z/k$ 使行数至多 $z/4$，后者用 $a\ge C_1/k$。这里 $j$ 对整个质量档和所有深度相同。对 (4) 求期望并按 $u=ctj$ 换元，用 (3)，每组可以计入
$$
               c\,\frac{jz}{kN}\ \asymp\
                     \begin{cases}
                        a^{3/2}&\text{小球},\\
                        a^2&\text{近线}.
                     \end{cases}
$$

小球的余下情形 $z=O(1)$ 用 $j=1$。在一组中恰取两个不同标号且均保留的概率至少为
$$
           c N^2\left(\pi(U)^2-\sum_{x\in U}\pi_x^2\right).
$$
确实，给定两个位置和这两个值，其余位置全不进该组的概率为 $(1-\pi(U))^{N-2}$，有绝对正下界。减去 $2\sqrt\epsilon$ 后仍有正下界。不同位置对的事件不交，故可求和。该事件使 (4) 至少增加一。除以 $kN$ 后得到 $c k\pi(U)^2 e(U)$。这就证明了 (1)、(2)。$\square$

若将每个质量档 $[2^{-j-1},2^{-j}]$ 的最大值除以 $(j+1)^2$ 再求和，(1)、(2) 仍各有 $O(H)$ 的总界。下面要保留这个按质量而非按 $m$ 计算的损失。

---

<a id="english"></a>

# Independent sampled evaluation columns charge balls and neighborhoods of lines

## 1. Growing degree

In the frames of [Note 1848, (2)](1848_from_large_heights_to_close_pairs_and_control_of_auxiliary_curves.md#english) take distinct labels on one side with $h\le2H$ and give them subprobability masses $\pi$. Use transformed distances $d_v$. A line condition requires the absolute pairing of transformed unit representatives with a given line to be at most $e^{-t}$. On the dual side this means proximity to a pencil. Let $k\to\infty$ be integers such that every nonzero form of degree $k$ vanishes on mass $o(1)$ uniformly. Write
$$
             g_k(a)=\min(a^{3/2},k a^2),\qquad
             e(U)=1-\frac{\sum_{x\in U}\pi_x^2}{\pi(U)^2}
$$
for positive-mass groups. Integrate over $t>0$ at finite places and $t\ge T_k=C_0\log(2k)$ at infinity, for sufficiently large $C_0$.

**Theorem.** Discard in advance labels of mass $o(1)$. For $0<a\le1$ take at each $v,t$ disjoint groups $U$ of the remaining labels, each of mass in $[a,2a]$. Groups may vary with $v,t$.

1. If each group is in a ball of radius $e^{-t}$, then
$$
       \sum_v w_v\int\sum_U g_k(\pi(U))\,e(U)\,dt\le C H .          \tag{1}
$$
2. If each group satisfies a line condition and $a\ge C_1/k$, then
$$
       \sum_v w_v\int\sum_U \pi(U)^2\,dt\le C H .                   \tag{2}
$$
Constants are absolute and the discarded set is independent of $a$ and the groups. We can first maximize over the choices at each place and depth. Measurability follows from finiteness of the table and feasibility of a given choice on an interval of depths.

This is a variant of the determinant argument in [the structural manuscript hosted by Tidor, Sections 14–15](https://hexagonmath.org/2612.06239v1). Here the sample size has order $k^2$, the full sample need not be independent and the groups need not be nested across depths.

## 2. Retaining two prescribed samples

Draw $N=\lfloor k^2/10\rfloor$ independent samples, filling in any missing probability with a null symbol. Let $V_j(x)$ be the column of monomials of degree $j$ at $x$. For any $N-1$ draws the span of the nonnull $V_{k-1}$ columns is proper, since the dimension is $\binom{k+1}2$. Thus the total mass of labels with column in the span is uniformly at most $\epsilon=o(1)$, by one nonzero linear functional and multiplication by a linear form. Discard labels for which membership has probability greater than $\sqrt\epsilon$, losing at most $\sqrt\epsilon$ mass. Still draw from the original law.

Retain each nondiscarded nonnull draw whose $V_k$ column lies outside the span of the other nonnull $V_k$ columns. Retained columns are independent. Given any one nondiscarded label at a specified position, its retention probability is at least $1-\sqrt\epsilon$. Given any two distinct nondiscarded labels at specified positions, both survive with probability at least $1-2\sqrt\epsilon$. Indeed apply the union bound to the degree $k-1$ span of the other $N-2$ draws. Multiply a form vanishing on them and nonzero at the first prescribed label by a line through the second but missing the first. This separates the first label, and one can interchange them.

## 3. The same singular values at every depth

Fix a sample with $r$ retained draws. Form the degree $k$ evaluation matrix on their local unit representatives. At infinity multiply each monomial by the square root of the multinomial coefficient $\binom{k}{i,j,l}$, giving the symmetric tensor power, invariant in singular values under unitary changes. At finite places keep ordinary monomials, so integral invertible changes stay integral invertible. Write $s_{v,i}$ for the $r$ singular values, using absolute values of elementary divisors at finite places. Let $N_v(u)=\#\{i:s_{v,i}\le e^{-u}\}$. Then
$$
            \sum_v w_v\int_0^\infty N_v(u)\,du\le C k N H.          \tag{3}
$$
Indeed start with representatives over $K$ in the common frame. The unnormalized wedge has nonnegative height. Changing frames loses in the lower bound at most $kr$ times the log inverse matrix norm, with an extra $O(kr)$ at infinity. The symmetric power has norm the $k$-th power of the original norm and the changes between the ordinary monomials and the orthonormal basis cost at most $3^{k/2}$. At finite places expand the monomials directly. Normalizing columns costs $k\sum_x\log\|M_v x\|_v$. The determinant term in the inverse norm cancels with those of the columns. By Note 1848, (2), and $h(x)\le2H$ we obtain $\sum_v w_v\sum_i\log s_{v,i}\ge-CkrH$. Singular values are at most one at finite places and at most $\sqrt N$ at infinity. Removing positive logarithms proves (3). Omit an empty sample.

Suppose the retained columns in each group can be approximated by a matrix of rank at most $r_U$ with entry errors at most $e^{-u}$. Then at finite places
$$
                       N_v(u)\ge\sum_U(n_U-r_U)_+ ,                 \tag{4}
$$
where $n_U$ is the retained count. Leave unused columns unchanged. The rank deficiency is at least the right side since the groups of columns are disjoint. Apply elementary divisors, or restrict to the kernel of the approximation. At infinity decrease $u$ by $C\log(2k)$ to absorb the loss from matrix dimensions.

## 4. Two local rank reductions

For a ball move the center to the first axis. Monomials of total degree at least $j$ in the last two coordinates have absolute value at most $e^{-tj}$ at finite places. At infinity the block of degree $l$ in those coordinates has norm at most $\binom{k}{l}^{1/2}e^{-tl}$. Keeping only the $j(j+1)/2$ rows with $l<j$ thus gives (4) at $u=ctj$. For a line condition make the last coordinate small and keep the rows with exponent below $j$ in that coordinate, at most $(k+1)j$ rows. Take the constant in $T_k$ large enough for the same $c>0$ at infinity.

Put $z=Na$. For $z$ larger than a fixed constant,
$$
                     \mathbb E(n_U-z/4)_+\ge z/2
$$
by the individual retention estimate. For balls choose $j\asymp\sqrt z$ with row count at most $z/4$. For lines take $j\asymp z/k$ with row count at most $z/4$, using $a\ge C_1/k$. This is the same $j$ throughout the mass interval and at all depths. Take expectations in (4) and change variables by $u=ctj$. Comparing with (3) lets us charge per group
$$
               c\,\frac{jz}{kN}\ \asymp\
                     \begin{cases}
                        a^{3/2}&\text{for balls},\\
                        a^2&\text{for lines}.
                     \end{cases}
$$

For balls with $z=O(1)$ take $j=1$. The probability that exactly two draws hit a group and they are distinct and both retained is at least
$$
           c N^2\left(\pi(U)^2-\sum_{x\in U}\pi_x^2\right).
$$
Indeed fix the positions and the two values. The probability of no further hits is $(1-\pi(U))^{N-2}$, bounded below by an absolute constant. Subtracting $2\sqrt\epsilon$ still leaves a positive lower bound. Different position pairs give disjoint events. Each such event adds at least one to (4). Dividing by $kN$ gives a charge of $c k\pi(U)^2 e(U)$. This proves (1) and (2). $\square$

One can sum the maxima for the mass intervals $[2^{-j-1},2^{-j}]$ after division by $(j+1)^2$, retaining $O(H)$ in each assertion. We will need this loss expressed through the masses themselves.
