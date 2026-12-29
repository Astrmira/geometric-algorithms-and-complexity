# 1908　每个位置存放多个域元素的两次查询，允许已知全部后缀

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [首次分开的配对](1907_first_differences_of_pairs_and_local_polynomial_evaluation_ranks.md#main) · [几何中的两点切换](1909_the_cost_of_two_symbol_switches_with_pair_dependent_directions.md#main) · [有限核验](../experiments/handbook_20261223/first_differences_and_block_decoding.py) · [English proof](#english)

<a id="main"></a>

## 1　系数可以随每一对改变

考虑域 $\mathbb F$ 上 $k$ 个消息符号 $x_1,\ldots,x_k$。一张线性编码表有 $n$ 个位置，每个位置存至多 $d$ 个关于 $x$ 的线性形式。查询位置一次可看到其中全部形式的值。假定对每个 $i$ 都有至少 $\delta n$ 个两两不交的集合，每个有一或两个位置。给出其中任一集合的内容和 $x_{i+1},\ldots,x_k$ 后，可以对所有消息唯一确定 $x_i$。

**定理。** 令 $H=\log_2(2nk)$。有绝对常数 $C$，使
$$
            \boxed{\quad \delta k\le C H^4
                           \binom{d+\lceil C H^4\rceil}{d} .\quad}    \tag{1}
$$
特别地，固定 $d$ 时有 $k\le C_d\delta^{-1}(\log_2(2n))^{4d+4}$，与域大小无关。若 $k\ge n^\eta$，$\eta>0$ 固定，$\delta=k^{-o(1)}$，则
$$
                   d\ge (1/3-o(1))\frac{\log k}{\log\log k}.         \tag{2}
$$

标量线性局部解码的匹配表述见 [Dvir、Saraf、Wigderson 第 4.3 节](https://www.cs.princeton.edu/~zdvir/papers/DSW13.pdf#page=10)。分块的动机之一是[用多份导数作一次答复](https://arxiv.org/abs/1407.6692)。这里研究每个位置的线性空间维数，并允许只恢复模去全部后缀以后的坐标。

**证明。** 能唯一决定一个线性形式时，它在已知形式的线性张成中，否则可沿所有已知形式的公共核改变它。把后缀的贡献移到左侧，可从两位置的行空间分别选向量 $a,b$，使
$$
                 a-b=e_i+\sum_{j>i} c_j e_j .
$$
单位置时给每个位置配一份专用零位置。每层内的端点仍是匹配。全部端点数 $I$ 在 $2\delta nk$ 与 $2nk$ 之间。每位置选定一组基，每个向量是至多 $d$ 个系数的线性函数，故 $R_p(D)\le\binom{d+D}d$。用 [1907](1907_first_differences_of_pairs_and_local_polynomial_evaluation_ranks.md#main) 即得 (1)。各层各取一个差向量就有 $k$ 个线性无关向量，故 $k\le nd$，给出固定 $d$ 版本。

证明 (2) 时只需考虑 $d\le\log k$。此时 $H=O_\eta(\log k)$，用 $\binom{d+D}d\le(e(d+D)/d)^d$ 在 $d=\lfloor c\log k/\log\log k\rfloor$ 处估计，右边的对数至多 $(3c+o(1))\log k$。每个 $c<1/3$ 均不够。$\square$

<a id="adaptive"></a>

## 2　自适应的第二次查询

现在不预设匹配。允许对手任改至多 $s$ 个位置，$0\le s<n$。对每个 $i$，随机解码器知道真实后缀，至多查询两次，第二个位置可依赖第一次答案。假设在每条消息和每次允许的改动下，正确率有一个统一下界 $\pi$，有限域上 $\pi>1/|\mathbb F|$，无限域上 $\pi>0$。编码线性，解码器任意。

**推论。** 在 (1) 中可取 $\delta=(s+1)/(2n)$。

**证明。** 任去掉至多 $s$ 个位置 $D$。若剩余处任取至多两位置和已知后缀都不能确定 $x_i$，则对每个这样的集合 $A$（含空集）有一个消息方向 $v_A$，在这些位置上编码为零，后缀全零，第 $i$ 项为一。取域的有限子集 $B$，使 $1/|B|<\pi$。用独立均匀的 $\xi_A\in B$ 取消息
$$
                             X=\sum_A \xi_A v_A .
$$
把 $D$ 的内容全改为零。固定解码器的随机种子。对每个 $A$，固定 $\xi_A$ 之外的全部变量。若有一次运行中，查询到的未改位置集合恰为 $A$，则改变 $\xi_A$ 不会动到这次运行看到的任何信息，故整条运行及输出都相同。事件在这条纤维上或全或空，而 $X_i$ 在全纤维上有 $|B|$ 个不同值。故成功且查询集合为 $A$ 的概率至多为该事件概率的 $1/|B|$。对 $A$ 求和，再平均随机种子，矛盾。

所以任去 $s$ 个位置仍有一个可解的集合。贪心删去不交的可解集合，直到已删至少 $s+1$ 个位置，至少取了 $(s+1)/2$ 个集合。各 $i$ 独立进行即可。$\square$

## 3　按每次实际使用的自由度计费

若每个位置虽存很多符号，但各次选用的系数向量都由 $a$ 个参数的次数至多 $D_0$ 的有理式给出，分母在该位置共用且在使用处非零，则 (1) 的二项式可换为
$$
                         \binom{a+D_0\lceil C H^4\rceil}{a}.
$$
确实，对次数至多 $D$ 的多项式求值行，逐行乘分母的 $D$ 次方即可。只要求有一份采用这些读法的匹配证书。第 2 节的自适应论证单独不能保证出现指定的有理参数化。

---

<a id="english"></a>

# 1908　Two queries to blocks of field elements with the entire suffix known

## 1　Different coefficients on every pair

Encode $k$ symbols $x_1,\ldots,x_k$ over any field $\mathbb F$ at $n$ sites, each storing at most $d$ linear forms in the message. One query reads a whole site. For every $i$ suppose there are at least $\delta n$ disjoint sets of one or two sites each, any one of which together with $x_{i+1},\ldots,x_k$ determines $x_i$ on all messages.

**Theorem.** Put $H=\log_2(2nk)$. With an absolute constant $C$,
$$
             \delta k\le C H^4\binom{d+\lceil C H^4\rceil}{d}.         \tag{1}
$$
For fixed $d$ this gives $k\le C_d\delta^{-1}(\log_2(2n))^{4d+4}$ independently of the field size. For fixed $\eta>0$, if $k\ge n^\eta$ and $\delta=k^{-o(1)}$, then
$$
                   d\ge(1/3-o(1))\frac{\log k}{\log\log k}.           \tag{2}
$$

For the matching formulation of scalar linear local decoding see [Dvir, Saraf and Wigderson, Section 4.3](https://www.cs.princeton.edu/~zdvir/papers/DSW13.pdf#page=10). One motivation for blocks is [answering with several derivatives](https://arxiv.org/abs/1407.6692). Here we count the dimension at a site and allow recovery modulo the entire suffix.

**Proof.** A linear form determined by other linear forms lies in their span, by varying the message in their common kernel. Moving the suffix terms to the left, we can select vectors $a,b$ from the two row spaces with
$$
                     a-b=e_i+\sum_{j>i}c_j e_j .
$$
Handle singletons by adding a private zero site for each site. Each layer is still a matching. The number $I$ of ends lies between $2\delta nk$ and $2nk$. Using a basis at a site, its vectors are linear in at most $d$ coefficients. Thus $R_p(D)\le\binom{d+D}d$, and [1907](1907_first_differences_of_pairs_and_local_polynomial_evaluation_ranks.md#english) gives (1). One difference per layer gives $k$ independent vectors, so $k\le nd$. This proves the fixed $d$ assertion.

For (2) we need only consider $d\le\log k$. Now $H=O_\eta(\log k)$. Use $\binom{d+D}d\le(e(d+D)/d)^d$ at $d=\lfloor c\log k/\log\log k\rfloor$. The logarithm of the right side of (1) is at most $(3c+o(1))\log k$, insufficient for any $c<1/3$. $\square$

## 2　An adaptive second query

Drop the matching assumption. An adversary may change up to $s$ sites, $0\le s<n$. For each $i$ a randomized decoder knows the true suffix and makes at most two queries, choosing the second site adaptively. Suppose its success probability is uniformly at least $\pi$ on every message and allowed corruption, with $\pi>1/|\mathbb F|$ over finite fields and $\pi>0$ over infinite fields. The encoding is linear and the decoder is arbitrary.

**Corollary.** One may use $\delta=(s+1)/(2n)$ in (1).

**Proof.** Delete any set $D$ of at most $s$ sites. Suppose no set $A$ of at most two remaining sites together with the suffix determines $x_i$. For each such $A$, including the empty set, take a message direction $v_A$ encoding to zero on $A$, with zero suffix and $i$th coordinate one. Choose a finite subset $B$ of the field with $1/|B|<\pi$. Use independent uniform $\xi_A\in B$ and the message
$$
                             X=\sum_A \xi_A v_A .
$$
Overwrite all of $D$ by zeros. Fix the decoder coins. For each $A$ fix all variables except $\xi_A$. If any run queries exactly $A$ among the uncorrupted sites, varying $\xi_A$ preserves all its observations, hence the entire run and output. The event is full or empty on the fiber, while $X_i$ takes $|B|$ distinct values there. The probability of success together with this event is at most $1/|B|$ times the event probability. Sum over $A$ and average the coins for a contradiction.

Thus some determining set survives any $s$ deletions. Greedily delete disjoint determining sets until at least $s+1$ sites have been removed. At least $(s+1)/2$ sets have been chosen. Repeat independently for each $i$. $\square$

## 3　Charging for the coefficients actually used

Even for much larger storage, if the selected coefficient vectors at each site are rational functions of $a$ parameters of degrees at most $D_0$, with a common denominator at that site nonzero wherever used, the binomial coefficient in (1) can be replaced by
$$
                       \binom{a+D_0\lceil C H^4\rceil}{a}.
$$
Multiply each degree-at-most-$D$ evaluation row by the $D$th power of the denominator. One matching certificate with these readouts suffices. The adaptive argument alone does not ensure a prescribed rational parametrization.
