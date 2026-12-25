# 1549　同时保留临界常数和全尺度超压缩的边权，及多对数谱计数

2026-12-25 UTC · 手册第 2 问 · [有界测试的截断法](1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md#main) · [实关联律](1419_real_incidence_laws_and_polynomial_tests_on_near_extremal_tables.md#english) · [English proof](#english)

<a id="main"></a>
## 1　用同一份边权做两种测试

设二部图两侧各有 $m^{3+o(1)}$ 个顶点，共 $m^{4+o(1)}$ 条边，最大度至多 $m^{1+o(1)}$。任取 $u,v$ 个顶点，要求两者之间边数不超过
$$
               m^{o(1)}\big((uv)^{2/3}+u+v\big).                     \tag{1}
$$
所有损失对选集一致。这些正是 [临界权重引理](1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md#main) 的输入。以下各边缘上的范数都用概率测度，零质量处不计。所有对数为自然对数。

**定理 1。** 固定 $5/3<r<2$，令 $p=3/2$。只按图可以选边概率 $\lambda$，边缘 $\mu,\nu$，单边至多 $m^{-4+o(1)}$，单点至多 $m^{-3+o(1)}$。同一份概率满足
$$
 \begin{aligned}
   \mathbb E_\lambda fg&\le\|f\|_{p,\mu}\|g\|_{p,\nu}+o(1)
                    &&(0\le f,g\le1),\\
   |\mathbb E_\lambda fg|&\le\|f\|_{r,\mu}\|g\|_{r,\nu}
                    &&(\text{任意 }f,g).
 \end{aligned}                                                       \tag{2}
$$
第一条误差对测试一致。第二条没有误差，允许测试集中到任意小的顶点集。

**定理 2。** 用这份概率作条件期望 $Tg=\mathbb E[g\mid\text{左端}]$，视为右侧 $L^2$ 到左侧 $L^2$ 的算子。固定 $0<\theta<1$，则
$$
 \#\{i:\sigma_i(T)\ge\theta\}
       =O_{r,\theta}\big((\log m)^{2\log(1/\theta)/\log(1/(r-1))}\big).
                                                                        \tag{3}
$$
非常数部分的最大奇异值至多 $1/2+o(1)$。因此对任何固定 $\kappa>2\log 2/\log(3/2)$，可选 $r$ 略大于 $5/3$、$\theta$ 略小于 $1/2$，使得式 (3) 右边为 $O((\log m)^\kappa)$。

## 2　取权

在两侧均匀测度下，把邻接矩阵除以 $m$ 得算子 $S$。它和反向算子从 $L^{5/3}$ 到 $L^{5/2}$ 的范数至多 $m^{o(1)}$。确实，顶点比例 $x\le y$ 时，边数除以 $m^4$ 至多
$$
 m^{o(1)}\big((xy)^{2/3}+\min(x,y/m)\big)\le m^{o(1)}(xy)^{3/5}.
$$
最后用 $\min(x,y/m)\le x^{2/5}(y/m)^{3/5}$ 及非空时 $x\ge m^{-3-o(1)}$。对两个单位范数的非负测试，分别把不超过一的值提到一，其余按两倍分档。最大值至多 $m^{O(1)}$，每档的上端乘档比例的 $3/5$ 次方为 $O(1)$，求和即得。行和亦至多 $m^{o(1)}$。对幂次用 Jensen 不等式可知任意 $t\ge5/3$ 都有
$$
                       \|Sf\|_{3t/2}\le m^{o(1)}\|f\|_t .            \tag{4}
$$

对 $b\ge1$ 令 $\Phi_b(u)=u^p+b^{p-r}u^r$，最大化 $m^{-4}\sum_{ij\in E}a_i c_j$，要求权重非负且两侧 $\mathbb E\Phi_b\le1$，这里仍用均匀概率。记最大值 $M_b$。用固定小常数测试得 $M_b\ge m^{-o(1)}$。极大处两条限制均取等。把边权正比于 $a_i c_j$，则左边缘对均匀概率的密度为
$$
        \frac{p a^p+r b^{p-r}a^r}{p+(r-p)A},\qquad A=\mathbb E b^{p-r}a^r .
                                                                        \tag{5}
$$
这是固定另一端求一阶条件再乘 $a$，零权点也满足。右端同理。因此
$a^{r-1}\le m^{o(1)} b^{r-p} Sc$。从 $\|a\|_r,\|c\|_r\le b^{1-p/r}$ 起，用 (4) 同时提升两端，指数每次乘 $3(r-1)/2>1$。具体地，$L^t$ 范数的 $b$ 指数从 $d_0=1-p/r$ 开始，满足 $d_{j+1}=(d_j+r-p)/(r-1)$，因此只迭代固定步数。先选步数使顶点数的 $1/t$ 次方至多 $m^{1/32}$，再选 $\delta_r>0$ 使 $b\le m^{\delta_r}$ 时最高权重至多 $m^{1/8}$。这时由 (1) 对 $L^p$ 单位球作同样分档，混合项每档对为 $m^{o(1)}$，线性项至多 $m^{-1+1/4+o(1)}$。所以在这一整段有 $M_b=m^{o(1)}$。

在相邻的二倍尺度中选 $b=m^{o(1)}$ 使 $M_{2b}/M_b=1+o(1)$，这是对每个固定 $0<\delta<\delta_r$ 在 $[1,m^\delta]$ 上作望远镜求和再对角选取。对于这个 $b$，前述提升可做任意固定次数，每次只付次幂因子，故两侧上确界均为 $m^{o(1)}$。这给出所称的质量上界。把 $b$ 换成 $2b$ 时，原左权重的约束值变成 $1-(1-2^{p-r})A$，故可把左权重乘该数的 $-1/r$ 次方。于是 $A=o(1)$，右端相应量也趋零。

## 3　从极值到算子

记 $\|h\|_{\Phi_b}$ 为使 $\mathbb E\Phi_b(|h|/t)\le1$ 的最小尺度 $t$，约定零函数范数为零。极值性给
$|\mathbb E_\lambda fg|\le\|af\|_{\Phi_b}\|cg\|_{\Phi_b}$。在 $\|f\|_{r,\mu}=1$ 时，用
$|f|^p\le 1-p/r+(p/r)|f|^r$
代入，再用 (5) 恰得 $\mathbb E\Phi_b(a|f|)\le1$。对有界测试，(5) 及 $A=o(1)$ 给 $\|af\|_{\Phi_b}\le\|f\|_{p,\mu}+o(1)$，可先把分母下限固定为正数再趋零。右端一样，得 (2)。

令 $h=1/(r-1)$。由对偶和 Jensen，条件期望及其反向从 $L^t$ 到 $L^{ht}$ 都是压缩，$t\ge r$。取 $l=\lceil\log\log n/\log h\rceil$，$n$ 为较大一侧的顶点数。从任意一端起交替 $l$ 次，算子 $W$ 从 $L^2$ 到 $L^{2h^l}$ 范数至多一。在输出顶点 $v$ 上，质量记为 $w_v>0$，相应求值泛函的平方范数至多 $w_v^{-1/h^l}$。故
$$
          \sum_i\sigma_i(T)^{2l}=\|W\|_{\rm HS}^2
                      \le\sum_v w_v^{1-1/h^l}\le n^{1/h^l}\le e .
$$
即得 (3)，无需最小质量。若中心化单位奇异函数对的奇异值至少 $1/2$，其 $L^{2h}$ 范数至多二。截断到固定高度后用 (2) 第一条对常数一附近作二阶变分，再去掉截断，得上界 $1/2+o(1)$。详细次序见英文证明。

<a id="english"></a>
# Sharp bounded tests and exact hypercontractivity on the same incidence graph

**Abstract.** For bipartite graphs at the planar incidence scale with subpower density losses, we choose one edge law giving the sharp limiting exponent $3/2$ on bounded tests and a norm-one inequality for arbitrary tests at every prescribed exponent between $5/3$ and $2$. Its conditional expectation has only polylogarithmically many singular values above any fixed positive threshold. The common law makes spectral estimates available for all drawings of a single graph.

## 1. Two exponents

Both sides have $m^{3+o(1)}$ vertices, there are $m^{4+o(1)}$ edges, the maximum degree is at most $m^{1+o(1)}$, and uniformly on rectangles of sizes $u,v$ the number of edges is at most
$$
                   m^{o(1)}((uv)^{2/3}+u+v).
$$
These are the graph hypotheses of [the truncated weighting lemma](1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md#main). Use natural logarithms.

**Theorem 1.** Fix $p=3/2$ and $5/3<r<2$. One can choose an edge probability $\lambda$ with marginals $\mu,\nu$ using only the graph, with every edge of mass at most $m^{-4+o(1)}$ and every vertex of mass at most $m^{-3+o(1)}$, such that
$$
 \begin{aligned}
  \mathbb E_\lambda fg &\le\|f\|_{p,\mu}\|g\|_{p,\nu}+o(1)
                                       &&(0\le f,g\le1),\\
  |\mathbb E_\lambda fg| &\le\|f\|_{r,\mu}\|g\|_{r,\nu} &&(f,g\text{ arbitrary}).
 \end{aligned}                                                       \tag{1}
$$
The error is uniform over the indicated tests. All norms use probabilities.

*Proof.* Divide the adjacency matrix by $m$ in either orientation, writing $S$ for the resulting operator. With uniform measures on the two vertex classes,
$$
                \|Sf\|_{3t/2}\le m^{o(1)}\|f\|_t,\qquad t\ge5/3.     \tag{2}
$$
In fact, for side fractions $x\le y$, the edge count divided by $m^4$ is bounded by
$$
 m^{o(1)}\big((xy)^{2/3}+\min(x,y/m)\big)\le m^{o(1)}(xy)^{3/5}.
$$
Combine the degree and rectangle estimates, then use $\min(x,y/m)\le x^{2/5}(y/m)^{3/5}$ and $x\ge m^{-3-o(1)}$ for a nonempty set. For nonnegative tests of uniform $L^{5/3}$ norm one, raise values below one to one and group the rest by dyadic magnitude. The largest value is at most polynomial in $m$, and on each level its upper endpoint times the level probability to power $3/5$ is bounded. Summation gives (2) for $t=5/3$ by duality, since the side sizes divided by $m^3$ are subpower factors. The row sum bound and Jensen applied with power $3t/5$ give the rest.

For $b\ge1$ put $\Phi_b(z)=z^p+b^{p-r}z^r$ for $z\ge0$. Let $M_b$ be the maximum of
$$
        m^{-4}\sum_{ij\in E} a_i c_j,
       \qquad a,c\ge0,\qquad
        \mathbb E\Phi_b(a),\ \mathbb E\Phi_b(c)\le1
$$
under uniform vertex measures. Constant tests give $M_b\ge m^{-o(1)}$. Both constraints are tight. Give each edge mass proportional to $a_i c_j$ at a maximizer. The marginal density with respect to the uniform probability on the first side is
$$
           \frac{p a^p+r b^{p-r}a^r}{p+(r-p)A},
              \qquad A=\mathbb E b^{p-r}a^r .                         \tag{3}
$$
Indeed, optimize the linear form on this side, multiply the multiplier identity by $a$ and sum. One may use the differentiable even extension of the gauge because the linear coefficients are nonnegative. The second side has the same formula with $c$.

In particular $a^{r-1}\le m^{o(1)}b^{r-p}Sc$ and likewise in reverse. Start with $\|a\|_r,\|c\|_r\le b^{1-p/r}$. By (2) the controlled exponent on both sides increases by a factor $3(r-1)/2>1$ per step. After $j$ steps the norm bound is $m^{o(1)}b^{d_j}$ for fixed $j$, with $d_0=1-p/r$ and $d_{j+1}=(d_j+r-p)/(r-1)$. Choose a fixed number of steps so that the side sizes to the reciprocal of the resulting exponent are at most $m^{1/32}$. Then choose $\delta_r>0$ small enough that for $1\le b\le m^{\delta_r}$ both maxima are at most $m^{1/8}$. In that range, dyadically summing the original rectangle estimate on the $L^p$ unit balls with this cutoff gives $M_b\le m^{o(1)}$. The mixed term costs a subpower factor per level pair and the linear terms at most $m^{-1+1/4+o(1)}$ each.

There is a choice $b=m^{o(1)}$ with $M_{2b}/M_b=1+o(1)$. Telescope on dyadic scales through $m^\delta$ for each fixed $0<\delta<\delta_r$, then take a diagonal sequence. Now any fixed number of steps above costs a subpower factor. Consequently both maxima are $m^{o(1)}$, giving the mass bounds. At $2b$ the first constraint on the original maximizer becomes $1-(1-2^{p-r})A$. Scaling $a$ by this quantity to power $-1/r$ is feasible. Hence $A=o(1)$, and likewise on the other side.

Write $\|u\|_{\Phi_b}$ for the least positive scale $s$ with $\mathbb E\Phi_b(|u|/s)\le1$, using zero for the zero function. Maximality gives
$$
          |\mathbb E_\lambda fg|\le\|af\|_{\Phi_b}\|cg\|_{\Phi_b}.
$$
If $\|f\|_{r,\mu}=1$, then $|f|^p\le 1-p/r+(p/r)|f|^r$. Substitution and (3) give
$$
 \mathbb E\Phi_b(a|f|)\le
 (1-p/r)(1-A)+\frac{p+(r-p)A}{r}=1.
$$
For $0\le f\le1$, (3) gives $\mathbb E a^p f^p=\mathbb E_\mu f^p+o(1)$. At scale $\|f\|_{p,\mu}+\epsilon$ the $r$ term is at most $A\epsilon^{-r}$, and the $p$ term is at most $(1+\epsilon)^{-p}+o_\epsilon(1)$. Let $\epsilon$ decrease after taking the limit. The same estimates on the second side prove (1). $\square$

## 2. The spectrum

Let $Tg=\mathbb E[g\mid\text{first endpoint}]$ from $L^2(\nu)$ to $L^2(\mu)$, omitting zero masses.

**Theorem 2.** For fixed $0<\theta<1$,
$$
 \#\{i:\sigma_i(T)\ge\theta\}
          =O_{r,\theta}\big((\log m)^{2\log(1/\theta)/\log(1/(r-1))}\big).
$$
On centered functions the operator norm is at most $1/2+o(1)$.

*Proof.* Put $h=1/(r-1)$. By duality in (1) and Jensen with power $t/r$, both $T,T^*$ are contractions from $L^t$ to $L^{ht}$ for $t\ge r$. Let $n$ be the larger side size and $l=\lceil\log\log n/\log h\rceil$. The alternating product $W$ of length $l$ starting on either side contracts $L^2$ into $L^{2h^l}$. For output mass $w_v>0$, evaluation at $v$ after applying $W$ has squared norm at most $w_v^{-1/h^l}$. Therefore
$$
       \sum_i\sigma_i(T)^{2l}=\|W\|_{\rm HS}^2
                  \le\sum_v w_v^{1-1/h^l}\le n^{1/h^l}\le e .
$$
This proves the count without a lower bound on any mass.

For the remaining claim take a real centered unit singular pair with singular value at least $1/2$. Both $L^{2h}$ norms are at most two. Truncate at fixed height $K$ and recenter, obtaining $F,G$. Apply the first part of (1) to $1+tF,1+tG$ for small $t$, rescaling by a common constant so both tests lie in the unit interval. Expand the norms to second order. Taking the upper limit in $m$ first and then sending $t$ to zero gives
$$
 \limsup_m\big(\mathbb E_\lambda FG
             -(\mathbb E_\mu F^2+\mathbb E_\nu G^2)/4\big)\le0 .
$$
The $L^{2h}$ bounds allow $K\to\infty$ uniformly in squared norm. This proves the assertion. $\square$

In particular one may prescribe any $\kappa>2\log 2/\log(3/2)$, then take $r$ just above $5/3$ and $\theta$ just below $1/2$ to bound the count by $O((\log m)^\kappa)$.
