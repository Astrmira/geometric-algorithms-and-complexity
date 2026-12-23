# 1008　只检查一束超平面，固定二次投影就能处理任意有限表

2026-12-23 UTC · [完整矩与一般投影](265_projecting_flat_queries_and_quadratic_moments.md#transfer) · [有限阶检验](1006_quantitative_projection_and_empty_intersections_for_all_subsets.md#projection) · [English proof](#english)

<a id="main"></a>

## 1　固定投影，只准在原空间做一次坐标变换

令 $t\ge 3$，$\mathrm{Sym}_t$ 为实对称矩阵空间，使用迹内积。记
$$
       m=\binom{t+1}2,\qquad d=\binom t2,\qquad
       \Pi:\mathrm{Sym}_t\longrightarrow\mathbb R^{d+1}
$$
为固定满射。核 $K$ 维数 $t-1$，取基 $D_1,\ldots,D_{t-1}$。对列向量 $n$ 定义
$$
     A(n)=[D_1n\ \cdots\ D_{t-1}n],\quad
     w(n)_i=(-1)^{i-1}\det A(n)_{\widehat i},\quad
     F(n)=n\odot w(n),
$$
其中 $a\odot b=(ab^\top+ba^\top)/2$，帽号表示删行。于是 $F(n)\in K^\perp$，各分量是 $t$ 次齐次多项式。

**条件 P。** 存在二维线性子空间 $U\subset\mathbb R^t$，满足
$$
                 \operatorname{span}\{w(n):n\in U\}=\mathbb R^t.       \tag{P}
$$
只须给出该平面上 $t$ 个法向量。换核基只乘公共非零因子。满足 (P) 时，一般的有序向量对也生成这样的 $U$，因为一个系数行列式不恒为零。

**定理。** 假设 (P)。给任意有限非零法向量表 $\mathcal N$。存在开稠密的 $g\in\mathrm{GL}_t(\mathbb R)$，使投影 $\Pi$ 在每个
$$
                L_{gn}=\{Z\in\mathrm{Sym}_t: Zgn=0\}
$$
上单射。固定任意 $y\in\mathbb R^{d+1}$。对每个 $y\in\Pi L_{gn}$ 的 $n$，取该空间内唯一的原像 $Z_n$。则
$$
      \boxed{\#\{Z_n\}\le 2^{\binom{2t-1}t-1}.}                    \tag{1}
$$
这是对整个线性像的结论，既不要求 $Z_n$ 半正定，也不要求每个 $n$ 都通过检验。所有 $y$ 共用同一张 $g$。常数只求与表长无关。

记下两个事实。只要 $w(n)\ne0$，$D\mapsto Dn$ 在 $K$ 上单射，像为 $w(n)^\perp$，因而 $\Pi|_{L_n}$ 单射。对任一 $\Pi Z=y$，有
$$
       y\in\Pi L_n\quad\Longleftrightarrow\quad
       w(n)^\top Z n=0 .                                            \tag{2}
$$
这是因为可用 $K$ 中唯一一项校掉 $Zn$ 当且仅当 $Zn\in w(n)^\perp$。

<a id="split"></a>

## 2　将有限表分成不怕丢掉一张超平面的子表

对非空子表 $E$ 记 $r(E)=\dim\operatorname{span}\{n^{\otimes t}:n\in E\}$。称 $E$ 稳定，若对 $W=\operatorname{span} E$ 中每张线性超平面 $H$ 都有
$$
                         r(E\setminus H)=r(E).
$$
遇到不满足条件的 $H$ 就按 $E\cap H$ 和 $E\setminus H$ 拆分。两边都非空，两边的秩都严格下降。对交侧可用定义 $H$ 的线性形式的 $t$ 次方见证。于是叶子数至多 $2^{r(E)-1}$，且 $r(E)\le\binom{2t-1}{t}$。

若 $E$ 稳定，任何次数 $0\le j\le t$ 的齐次多项式在 $E\setminus H$ 上为零，则在全 $E$ 上为零。乘上一枚在 $E$ 上处处非零的线性形式的 $t-j$ 次方即可。

<a id="limit"></a>

## 3　稳定子表可以同时读出若干整束的方程

固定一个稳定 $E$，取 $e,h_1,\ldots,h_{k-1}\in E$ 作 $W$ 的基，$k=\dim W$。若 $k=1$，结论直接成立。否则取 $H=\operatorname{span}(h_i)$，对每个 $n\in E\setminus H$ 按 $e$ 分量归一为 $e+v_n$，$v_n\in H$。对每个 $i$ 和 $0\le j\le t$ 有实权 $c_n$ 使
$$
     \sum_{n\in E\setminus H} c_n v_n^{\otimes l}
       =\begin{cases}0,&0\le l<j,\\ h_i^{\otimes j},& l=j.\end{cases}   \tag{3}
$$
零次张量取 1。事实上稳定性在 $j$ 次给出 $h_i^{\otimes j}$ 属于 $(e+v_n)^{\otimes j}$ 的线性张成。按 $e$ 的幂比较就得 (3)。

选可逆 $g_0$，使 $e'=g_0e$ 上 $w(e')\ne0$，每一对 $e',h_i'=g_0 h_i$ 都满足 (P)。每项都是非空的多项式非消失条件，故能同时实现。令 $g_\epsilon$ 在 $W$ 上把 $e$ 送往 $e'$，将 $H$ 上的 $v$ 送往 $\epsilon g_0v$，在补空间上沿用 $g_0$。写
$$
                      F(e'+zv)=\sum_{j=0}^t z^j F_j(v).
$$
每个 $F_j$ 关于 $v$ 为 $j$ 次齐次。由 (3)，
$$
 \epsilon^{-j}\sum_{n\in E\setminus H}c_n F(g_\epsilon(e+v_n))
                        \longrightarrow F_j(h_i').                 \tag{4}
$$
故一般 $g$ 下 $\operatorname{span} F(gE)$ 的维数至少是所有 $F_j(h_i')$ 的张成维数。确切地，从极限向量中取任意独立组，(4) 的对应组合在足够小的非零 $\epsilon$ 下仍独立，故一个原表子式不是零多项式。

<a id="one"></a>

## 4　整束的共同原像

所有 $F_j(h_i')$ 的共同零空间，按迹配对，恰为
$$
              K+L_{g_0W}, \qquad L_V=\{Z:ZV=0\}.                   \tag{5}
$$
右边显然在零空间中。反向，令 $Z$ 消掉全部系数。先由 $e'$ 处方程及 (2) 加上一项 $D\in K$ 得 $Z'e'=0$，其中 $Z'=Z+D$。所有束方程仍真。对每个 $i$ 有
$$
      0=w(e'+zh_i')^\top Z'(e'+zh_i')
        =z\,w(e'+zh_i')^\top Z'h_i' .
$$
由 (P)，实数 $z\ne0$ 的这些向量仍张成全空间，因此 $Z'h_i'=0$。这证明 (5)。

只要 $w(ge)\ne0$，和 $K+L_{gW}$ 是直和，其维数恒为 $t-1+\binom{t-k+1}2$。对任意这样的 $g$，它都包含于 $\operatorname{span}F(gE)$ 的零空间。由 (4) 和 (5)，对一般 $g$ 必恰相等。因此同一 $y$ 若对整个稳定子表有原像，任选一份提升 $Z$，所有约束使 $Z\in K+L_{gW}$，减去同一项核向量就得到全表的共同原像。

最后对原始有限表的所有稳定子表同时选取 $g$，并要求 $w(gn)\ne0$。固定 $y$ 后只拆分实际有原像的那一批。每叶只用一个原像，(1) 得证。$\square$

**可定量处。** 令 $J=|\mathcal N|$。所有非消失条件只涉及 $w$ 的分量和从 $F(g\mathcal N)$ 取至多 $m$ 个列向量的子式。虽有指数多个子表，非零多项式的总次数只需 $O_t((1+J)^m)$，故 $g$ 也可从此量级的整数格上选出。

<a id="inverse"></a>

## 5　原像个数的充要条件

只对本篇的线性原像问题，还能给出逆向。**存在与表长无关的统一上界，且每张表可同时做到各空间上的单射，当且仅当存在一张二维平面 $U$ 使**
$$
                    \dim\operatorname{span}_{n\in U} F(n)=t .        \tag{6}
$$
这里允许为每份表各自选择可逆变换，也允许按定理要求一般变换。条件 (P) 蕴含 (6)。

确实，若在 $U$ 上有一个 $w(e)\ne 0$，则 $K+L_U$ 为直和，余维
$m-(t-1)-\binom{t-1}2=t$。每个 $F(n)$ 都消掉它。故 (6) 精确等价于单束的 (5)。第 4 节用 (P) 证明的正是这件事。如果只有 (6)，在第 3 节为每对同时取满足 (6) 的一般像。对每一束用此单束结论，再在 $e'$ 处按 (2) 修正。因为 $D\mapsto De'$ 在 $K$ 上单射，各束用的是同一份修正。故整个证明保留。

反向，若 $w$ 恒零，连一张空间上的单射都做不到。否则假设 (6) 从未成立，在一张二维空间取任意多个两两不平行的法向。对任意将这些空间都投成单射的变换，记新束为 $U$。所有 $F(n)$ 的共同零空间严格大于 $K+L_U$。任选差集中的 $Z$，则 $\Pi Z$ 对每个指定法向都有原像。若其中两份原像相同，这个原像就杀掉整个 $U$，与 $Z\notin K+L_U$ 矛盾。故要多少份不同原像就能强迫多少份。逆向用到了任意线性像，未把这些原像限制为正半定凸组合。$\square$

<a id="english"></a>

## English proof

Let $\Pi$ be a fixed quotient of symmetric matrices with kernel of dimension $t-1$. Form the vector of signed maximal minors $w(n)$ of the columns $D_i n$ of its kernel basis, and put $F(n)=n\odot w(n)$. Suppose that the vectors $w(n)$ along one two-dimensional pencil span the whole space. At every normal with $w(n)\ne0$, membership of $y=\Pi Z$ in the projected space of matrices killing $n$ is exactly the equation $\langle F(n),Z\rangle=0$. There is a unique lift killing that normal.

On any finite set of normals split along a hyperplane whenever removing its members decreases the rank of the degree-$t$ Veronese vectors. The other side drops rank as well, by the $t$th power of the defining linear form. This gives at most the number of leaves in (1). On each final set, removal preserves all homogeneous spans of degrees up to $t$, by multiplication by a nonvanishing linear form.

Fix such a set with basis $e,h_1,\ldots,h_{k-1}$. Off the hyperplane spanned by the $h_i$, normalize the data to $e+v_n$. Express the $j$th power of each $h_i$ as a linear combination of the $j$th powers of these normalized vectors. Comparing components gives (3). Choose a change of variables $g_0$ so that every resulting pair $e',h_i'$ satisfies the pencil condition and $w(e')\ne0$. Contract the complementary coordinates toward $e'$ by a common factor $\epsilon$. The combinations (4) recover in the limit every coefficient of each polynomial $F(e'+zh_i')$. Their joint annihilator is (5). Indeed subtract a kernel matrix to kill $e'$, then divide the pencil equation by $z$. The spanning condition forces the corrected lift to kill every $h_i'$.

For generic $g$ the rank is at least the limiting rank. It cannot be greater since the kernel and all matrices killing the transformed span are in the annihilator, with constant dimension of their direct sum. Thus any compatible data in a final set admit one common lift. Choose $g$ simultaneously for all subsets before testing any $y$, and split only the normals compatible with the given $y$. This proves the uniform bound. Each rank witness uses a minor of bounded size, so for fixed $t$ polynomially many polynomial tests suffice.

The exact criterion for this linear lifting property is (6). The annihilator of a pencil always contains $K+L_U$ of codimension $t$ when the pencil has one regular normal. Equality suffices since the single correction at the common direction is unique and therefore the same in every pencil. If the rank is always smaller, take arbitrarily many pairwise nonproportional normals on one pencil. After any admissible transformation choose a matrix in the joint annihilator outside $K+L_U$. Its image has a lift on every chosen flat. Two equal lifts would kill both normals and hence the entire pencil, a contradiction. This converse allows arbitrary lifts and makes no positivity claim.
