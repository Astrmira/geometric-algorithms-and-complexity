# 1907　匹配的两端第一次分开时，每个位置能负担多少个不同坐标

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [秩的分段](438_rank_thresholds_and_shared_histories_on_long_rows.md#main) · [按出现位置求值](1819_a_vertical_polynomial_rank_bound_for_first_bending_on_flags.md#main) · [分块解码](1908_two_queries_to_vector_symbols_with_the_entire_suffix_known.md#main) · [有限核验](../experiments/handbook_20261223/first_differences_and_block_decoding.py) · [English proof](#english)

<a id="main"></a>

## 1　只比较一对读数

设 $\mathbb F$ 是任意域。有 $I>0$ 个带位置的端点，配成 $I/2$ 对。每个端点 $f$ 有一个向量 $z(f)\in\mathbb F^L$。一对的两个向量不同，把第一个不同坐标 $\ell$ 称为这一对的层。层后面各坐标完全自由。同一位置可以有任意多个端点，用任意多个不同向量。置
$$
 b_p=\max_\ell \#\{p\text{ 处属于第 }\ell\text{ 层的端点}\},
 \qquad R_p(D)=\operatorname{rank}\big(z(f)^\alpha\big)_{f\text{ 在 }p,\ |\alpha|\le D}.
$$

**定理。** 写 $h=\lceil\log_2(2I)\rceil$。有绝对常数 $C$ 使
$$
              \boxed{\quad I\le C h^4\sum_p b_p R_p(C h^4).\quad}       \tag{1}
$$
例如同层各对形成位置间的匹配时，$b_p\le1$。一个位置的所有向量若都落在某条仿射直线上，该位置的 $R_p(D)$ 至多为 $D+1$。向量的长度可以任意大。

[1819](1819_a_vertical_polynomial_rank_bound_for_first_bending_on_flags.md#main) 用到了长行上的斜率和二阶导数。这里只剩两个端点。关键是让两端共用一条关于读数的多项式，再用**一个额外的域元素**表示另一端在一整段中的取值。代入公式用幂级数系数，允许小特征和重根。

删掉从未作为层的坐标，保留其余坐标的次序，故可设 $L\le I/2$。这只会降低求值秩。任意扩域不改已有矩阵的秩，需要时可先加超越元使域无限。各次引入的独立变量也可一起加入最终的系数域。

<a id="interval"></a>

## 2　让两端共用一条方程

在端点上用均匀概率 $\mu$。取以层为叶子的平衡二叉树，叶深度加一至多 $H=1+\lceil\log_2 L\rceil\le h$。取
$$
       t=16hH,\qquad d_j=(j+1)t,\qquad \lambda_j=2^{j-1}
                         \quad(0\le j\le h).
$$
以 $r_i^d(S)$ 表示前 $i$ 个坐标、总次数至多 $d$ 的求值秩，允许 $i=0$。令 $T_i^j$ 为使
$$
                     r_i^{d_j}(S)-\lambda_j\mu(S)
$$
最小的最大集合，极小值记为 $p_i^j$。由秩的次模性，极小化集对并封闭。若 $i'<i$，对任意 $A,B$ 有
$$
 r_i^d(A)-r_i^d(A\cap B)\ \ge\
 r_{i'}^d(A\cup B)-r_{i'}^d(B).
$$
先忘掉新列，再用次模性。代入 $A=T_i^j,B=T_{i'}^j$，由极小性和最大性得 $A\subset B$，这里允许相等。每个 $T_i^j$ 还包含求值行在其行空间中的所有端点，否则添入会严格降价。特别是有相同前缀的两端同时属于或同时不属于该集合。

$T_i^0$ 为空，因为非空集的秩至少一。$T_i^h$ 是全集，因为 $\lambda_h\ge I$。故
$$
                    j_i(f)=\min\{j:f\in T_i^j\}
$$
随 $i$ 非降，取值在 $1,\ldots,h$。称 $j_i(f)>j_{i-1}(f)$ 为跳变。不要求各集合随 $j$ 嵌套。

对树区间 $A=[a,b]$ 和 $1\le j\le h$，写 $Y=z_{<a}$，$Z=\sum_{k=a}^b c_k z_k$，各 $c_k$ 为独立变量。取所有在 $T=T_b^j$ 上代入 $W=Z$ 后消失的方程
$$
 P_c(Y,W)=P_0(Y)+\sum_{k=1}^t W^k P_k(Y),\qquad
       \deg P_0\le d_j,\quad \deg P_k\le d_{j-1}\ (k>0) .              \tag{2}
$$
系数在 $\mathbb F(c)$ 内。把 $T\setminus T_{a-1}^{j-1}$ 中对所有这类方程都有 $P_c(Y(f),W)\equiv0$ 的端点组成 $B$。

如 [438 第 3 节](438_rank_thresholds_and_shared_histories_on_long_rows.md#fibres)，有
$$
 t\lambda_{j-1}\mu(B)
 \le t\, r_{a-1}^{d_{j-1}}(B)
 \le r_b^{d_j}(T)-r_{a-1}^{d_j}(T)
 \le p_b^j-p_{a-1}^j .                                                \tag{3}
$$
第一步把 $B$ 添到旧极小化集。第二步在 $T$ 上看 (2) 左边的全部求值列，暂不要求消失。由 $B$ 的定义，可从每列线性读出所有正次系数 $P_k|_B$。这些读数可以独立指定，旧列全在核中。末步把 $T$ 代入旧目标。逐深度对互不相交的区间求和，每个 $j$ 至多用掉 $\lambda_j$。故所有坏端点的并的质量至多 $2hH/t=1/8$。

删掉触及坏端点的整对，至少保留 $3I/4$ 个端点。每个区间及 $j$ 选一条 (2)，使它在该处全部未坏的 $T\setminus T_{a-1}^{j-1}$ 端点上均为非零的 $W$ 多项式。有限个真子空间不能盖住无限域上的向量空间。

<a id="read"></a>

## 3　用一个额外标量查出首个不同处

若一对在本层 $\ell$ 至少有一端跳变，把它记在跳变的那端。否则取包含 $\ell$ 且两端都无跳变的最大树区间 $A$。若有父区间，把这一对记在父区间有跳变的一端，否则任选一端。记收账端为 $f$，另一端为 $g$。固定 $f$ 的全部集合进出记录后，只有至多 $1+2hH$ 种可能的区间，因为每个非根区间的父亲含本端某次跳变。

两端在 $a-1$ 的前缀相同，故该时刻的 $j$ 相同，直到 $b$ 均不变。两端都在 $T_b^j\setminus T_{a-1}^{j-1}$，可用同一条 (2)，且 $Y(f)=Y(g)$。给 $f$ 附上
$$
                           w=\sum_{k=a}^b c_k z_k(g).
$$
对每个 $i\in A$，考察下式在 $U$ 的一至 $t$ 次系数
$$
      P_{c+U e_i}\big(Y(f),w+U z_i(f)\big).                          \tag{4}
$$
对有理函数在 $U=0$ 处作形式展开，分母常数项在 $\mathbb F(c)$ 内非零。每个系数关于 $z(f)$ 的次数至多 $d_j$，关于 $w$ 的次数至多 $t$。

当 $z_i(f)=z_i(g)$ 时，(4) 恒为零。若不同，在 $P_c(Y(g),W)$ 中提取 $(W-w)^r$，$1\le r\le t$ 是根的重数。换成 $c+Ue_i$ 后根随之变成 $w+Uz_i(g)$。故 (4) 的 $U^r$ 系数等于
$$
            (z_i(f)-z_i(g))^r
                 \left.\frac{P_c(Y(g),W)}{(W-w)^r}\right|_{W=w}\ne0 .
$$
取一至 $t$ 次系数的一般线性组合 $J_i$，即可对所考虑的全部端点保留每一个非零检验。无需知道各自的 $r$。

固定位置 $p$、一类相同记录的端点 $E$ 以及区间 $A$。每个收账层任选一端，按层排序。列取对应层号 $i$ 的 $J_i$，得到对角非零的三角矩阵，因为 $i<\ell$ 时 (4) 恒为零。若 $R_E(D)$ 是限于这一类的原求值秩，层数至多
$$
                           (t+1)R_E(d_h).                            \tag{5}
$$
这是按额外标量 $w$ 的次数分列得到的，允许每个端点单独给 $w$。

<a id="sum"></a>

## 4　相同位置的所有记录合在一起计费

记录由各 $j=1,\ldots,h$ 首次离开 $T_i^j$ 的时刻组成，初始就在外时记零，未离开时记 $L+1$。按记录字典升序分成各类 $E$。每一类有一个次数至多 $h d_h$ 的多项式，在本类处处非零、在后面各类全为零。确实，每个有限离开时刻 $i$ 取一条在 $T_i^j$ 消失、本类处处非零的次数至多 $d_j$ 的式子。上述闭包性以及无限域保证可以同时选取。取这些因子的积即可，后类在首个不同的记录处被消掉。

每类各取实现 $R_E(d_h)$ 的多项式基，乘以本类的分离式。按类逐次限制线性关系，得到
$$
                    \sum_E R_E(d_h)\le R_p((h+1)d_h).
$$
每一类另有至多 $h$ 个跳变层。把 (5) 乘以区间数，加上跳变层数，乘以 $b_p$ 后求和即可计入所有余对。由 $(1+2hH)(t+1)=O(h^4)$、$(h+1)d_h=O(h^4)$ 得 (1)。$\square$

---

<a id="english"></a>

# 1907　How many distinct first differences can a site support?

## 1　A pair of readouts

Over an arbitrary field $\mathbb F$, pair up $I>0$ ends. Each end $f$ belongs to a site and carries a vector $z(f)\in\mathbb F^L$. The two vectors of a pair differ. Its layer $\ell$ is their first differing coordinate. Later entries are unrestricted. A site may use arbitrarily many different readouts. Put
$$
 b_p=\max_\ell\#\{\text{ends at site }p\text{ in layer }\ell\},
 \qquad R_p(D)=\operatorname{rank}\big(z(f)^\alpha\big)_{f\text{ at }p,\ |\alpha|\le D}.
$$

**Theorem.** For $h=\lceil\log_2(2I)\rceil$ an absolute $C$ gives
$$
                       I\le C h^4\sum_p b_p R_p(C h^4).                \tag{1}
$$
For instance $b_p\le1$ for matchings on the sites within each layer. If the readouts at a site lie on an affine line then its rank is at most $D+1$, regardless of the length of the vectors.

The long rows in [1819](1819_a_vertical_polynomial_rank_bound_for_first_bending_on_flags.md#english) allowed slope and second derivative tests. Here just two ends will share an equation. One extra scalar represents all the data needed from the other end on a whole interval. A power series substitution handles multiple roots even in small characteristic.

Discard unused layer indices, which can only lower the evaluation ranks. Thus $L\le I/2$. Field extension preserves all given ranks. We may start with an infinite field by adjoining indeterminates, and work over one common extension for all further indeterminates.

## 2　Finding a common equation

Give the ends uniform probability $\mu$. Take a balanced binary tree on the ordered layers with at most $H=1+\lceil\log_2 L\rceil\le h$ levels, and set
$$
       t=16hH,\qquad d_j=(j+1)t,\qquad \lambda_j=2^{j-1}
                         \quad(0\le j\le h).
$$
Write $r_i^d(S)$ for evaluation rank on $S$ up to total degree $d$ using only the first $i$ coordinates, including $i=0$. Take the largest minimizer $T_i^j$ of
$$
                     r_i^{d_j}(S)-\lambda_j\mu(S)
$$
and denote the minimum by $p_i^j$. Rank submodularity gives closure of the minimizers under union. For $i'<i$ and any $A,B$,
$$
 r_i^d(A)-r_i^d(A\cap B)\ \ge\
 r_{i'}^d(A\cup B)-r_{i'}^d(B)
$$
by discarding columns and applying submodularity. Taking $A=T_i^j,B=T_{i'}^j$ gives $A\subseteq B$ by optimality and maximality. Also $T_i^j$ contains every end whose evaluation row is in its row span, since adding it would otherwise strictly reduce the objective. Ends with identical prefixes have the same membership.

$T_i^0$ is empty by the constant column and $T_i^h$ is full since $\lambda_h\ge I$. Thus $j_i(f)=\min\{j:f\in T_i^j\}$ is nondecreasing in $i$ with values in $1,\ldots,h$. Call a strict increase a jump. No nesting in $j$ is assumed.

For a tree interval $A=[a,b]$ and $1\le j\le h$, put $Y=z_{<a}$ and $Z=\sum_{k=a}^b c_k z_k$ for indeterminates $c_k$. Consider the equations
$$
 P_c(Y,W)=P_0(Y)+\sum_{k=1}^t W^k P_k(Y),\qquad
       \deg P_0\le d_j,\quad \deg P_k\le d_{j-1}\ (k>0)              \tag{2}
$$
over $\mathbb F(c)$ vanishing at $W=Z$ throughout $T=T_b^j$. Let $B$ consist of those ends of $T\setminus T_{a-1}^{j-1}$ at which all such equations vanish identically in $W$ after specializing $Y$.

As in [438, Section 3](438_rank_thresholds_and_shared_histories_on_long_rows.md#fibres),
$$
 t\lambda_{j-1}\mu(B)
 \le t\, r_{a-1}^{d_{j-1}}(B)
 \le r_b^{d_j}(T)-r_{a-1}^{d_j}(T)
 \le p_b^j-p_{a-1}^j .                                                \tag{3}
$$
First add $B$ to the old minimizer. For the middle inequality, evaluate all expressions (2) at $W=Z$ on $T$, dropping the vanishing requirement. From the evaluation one can recover the restrictions of all positive-power coefficients to $B$ linearly, by the definition of $B$. They vary independently and all old columns are in the kernel. Finally test $T$ in the old objective. Summing over disjoint intervals at each depth costs at most $\lambda_j$ for each $j$. The union of the bad sets has mass at most $2hH/t=1/8$.

Discard entire pairs touching that union, retaining at least $3I/4$ ends. For each interval and $j$ take a single equation (2) nonzero as a polynomial in $W$ at all good ends in $T\setminus T_{a-1}^{j-1}$. A finite union of proper subspaces cannot cover a vector space over an infinite field.

## 3　Reading the first difference with one extra scalar

If either end jumps at $\ell$, charge the pair to such an end. Otherwise take the largest tree interval $A$ containing $\ell$ on which neither end jumps. Charge to an end that jumps somewhere in its parent, or to either end if $A$ is the root. Write $f$ for the charged end and $g$ for its partner. For fixed membership history of $f$ there are at most $1+2hH$ possible intervals. Every parent used contains a jump of $f$.

The ends have equal prefixes through $a-1$. Their indices $j$ agree there and stay unchanged through $b$. Both belong to $T_b^j\setminus T_{a-1}^{j-1}$, so they share (2) and $Y(f)=Y(g)$. Attach to $f$ the scalar $w=\sum_{k=a}^b c_k z_k(g)$. For each $i\in A$ take the coefficients of $U^1,\ldots,U^t$ in
$$
                  P_{c+U e_i}\big(Y(f),w+U z_i(f)\big).              \tag{4}
$$
The denominators in the rational coefficients have nonzero constant terms in $\mathbb F(c)$ at $U=0$, so formal expansion is valid. Each coefficient has degree at most $d_j$ in $z(f)$ and at most $t$ in $w$.

Expression (4) vanishes identically if $z_i(f)=z_i(g)$. Otherwise factor $(W-w)^r$ from $P_c(Y(g),W)$ with the exact multiplicity $1\le r\le t$. Under the substitution the root becomes $w+U z_i(g)$. Hence the coefficient of $U^r$ in (4) is
$$
            (z_i(f)-z_i(g))^r
                  \left.\frac{P_c(Y(g),W)}{(W-w)^r}\right|_{W=w}\ne0 .
$$
A general linear combination $J_i$ of the indicated coefficients preserves every nonzero test on the finite set of ends, without having to group them by multiplicity.

Fix a site $p$, one history class $E$ there, and an interval $A$. Pick one end for each charged layer in this group and order them by layer. Evaluate the $J_i$ indexed by these layers. The matrix is triangular with nonzero diagonal, since (4) vanishes for $i<\ell$. Writing $R_E$ for the original evaluation rank restricted to this class, we obtain at most
$$
                              (t+1)R_E(d_h)                           \tag{5}
$$
layers by grouping the columns by powers of the extra scalar. This allows a different scalar at each end.

## 4　Adding histories at one site

Represent each history by the times of first exit from $T_i^j$, for $j=1,\ldots,h$, using zero for initial exclusion and $L+1$ for no exit. Order the classes lexicographically by these tuples. For each class there is a polynomial of degree at most $h d_h$ nonzero everywhere on that class and zero on all later ones. At each finite exit time $i$ take a polynomial of degree at most $d_j$ vanishing on $T_i^j$ and nowhere on the class, using the row-span property and the infinite field. The product works by the first differing exit time.

Multiply a polynomial basis for each $R_E(d_h)$ by its separating polynomial. Restricting any dependence successively to the classes shows
$$
                      \sum_E R_E(d_h)\le R_p((h+1)d_h).
$$
Each class has at most $h$ additional jump layers. Multiply (5) by the interval count, add the jump layers, and multiply by $b_p$ to count all surviving charges. Since $(1+2hH)(t+1)=O(h^4)$ and $(h+1)d_h=O(h^4)$, summing proves (1). $\square$
