# 1920　只看路径末端来编码，猜中多少比例就要付多少比例的完整编号

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [大奇异值](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md#main) · [局部分类](1917_near_full_rank_for_predicting_arbitrary_local_classes_on_three_step_paths.md#main) · [有限核验](../experiments/handbook_20261223/thin_cells_terminal_projections_and_path_information.py) · [English proof](#english)

<a id="main"></a>

## 1　允许任意多条路径共同编码

取 [1917](1917_near_full_rank_for_predicting_arbitrary_local_classes_on_three_step_paths.md#main) 的图，$|P|,|J|\le m^{3+o(1)}$，$g,D=m^{o(1)}$。固定 $0<\epsilon\le1$，每个点自行划分邻行，每类至多 $m^{1-\epsilon}$ 条。任选一份大小 $m^{6-o(1)}$ 或更多的三步路径子集，均匀抽取其中一条 $p\to i\to q\to j$。从同一分布独立抽取 $k\ge1$ 次，$k$ 任意，可以随 $m$ 增长。记起点串为 $X$，末行串为 $Y$。

发送方只看 $Y$，按任意随机规则 $W(z\mid Y)$ 发一个离散消息 $Z$。接收方看全部 $X$ 及 $Z$，为每个位置猜至多 $K=m^{o(1)}$ 个类别，可使用私有随机性。成功指猜测中含有本位置的 $c_p(i)$。记猜中位置数为 $R$。以自然对数计信息量。

**定理。** 固定 $0<\delta<1$。存在 $c>0$，对充分大的 $m$ 和全部 $k$，
$$
 \boxed{\quad
 \Pr\left\{\log\frac{W(Z\mid Y)}{\Pr(Z)}
                     \le (3R-\delta k)\log m\right\}
          \le m^{-ck} .\quad}                                      \tag{1}
$$
这里 $\Pr(Z)$ 表示实际收到的消息的边缘概率。因而
$$
       I(Y;Z\mid X)\ \ge\
                   \big(3\mathbb E R-o(k)\big)\log m.               \tag{2}
$$
还有固定长度形式。若消息数至多 $m^{(3\rho-\delta)k}$，$0<\rho\le1$，则
$$
                           \Pr\{R\ge\rho k\}\le m^{-ck}.             \tag{3}
$$
(3) 仍可用双方共享的独立随机性。(1)、(2) 对此情形把共享随机性计入消息，或在给定它的条件下计算。

**主幂紧性。** 指定 $t$ 个位置，直接传它们的末行编号，至多用 $m^{(3+o(1))t}$ 种消息。设 $n_{pj}$ 是原图全部三步路重数，由 [1916](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md#main) 有 $\sum n_{pj}^2\le m^{6+o(1)}$。可取某个 $K=m^{o(1)}$ 使 $n_{pj}>K$ 的端点对共占所给子集 $o(1)$ 比例。低重数处列出所有可能的类，故 $\mathbb E R\ge (1-o(1))t$。另一方面 $H(Z)\le(3+o(1))t\log m$。因此固定目标平均命中比例所需信息的首项已定，允许选取次幂候选表。若子集本来每对至多一条，单猜即可达到。即使类别数只有 $m^{\epsilon+o(1)}$，仍须为每个成功比例付相应的末行编号信息。发送方事先知道起点时不作此断言。

<a id="tensor"></a>

## 2　一个高于平方的奇异值矩

记 $S$ 为 [1917](1917_near_full_rank_for_predicting_arbitrary_local_classes_on_three_step_paths.md#main) 中全图的矩阵，$v_j=\sigma_j(S)^2$。由该篇式 (2) 取前 $j$ 个方向，
$$
  v_j\le m^{o(1)}
    \big(m^{-1}j^{-2/3}+m^{-\epsilon/3}j^{-1}\big),
          \qquad 1\le j\le |J| .
$$
取 $\omega=\epsilon/12$。由 $2(1+\omega)/3<1$ 及 $\epsilon(1+\omega)/3>3\omega$，
$$
                    \sum_j v_j^{1+\omega}
                                \le m^{-3\omega+o(1)}.               \tag{4}
$$
首项求和的幂为 $-(1+\omega)+3-2(1+\omega)=-3\omega$。误差项只依赖单份图的参数。张量积的奇异值为各因子奇异值的乘积，故 $S^{\otimes t}$ 的相应矩至多 $m^{(-3\omega+o(1))t}$，对全部 $t\ge1$ 一致。

## 3　对指定位置全部猜中的概率

先只考虑 $t$ 个位置且要求全部命中。允许非负规则 $W$ 对每个 $y$ 的行和至多一，缺失质量算作失败。设
$$
                      \mathcal L=\sum_z\max_y W(z\mid y).
$$
若 $\mathcal L=0$ 结论直接成立。令 $b_z=\sum_y W(z\mid y)$，去掉零列，设 $M_{yz}=W(z\mid y)/\sqrt{b_z}$。有 $\|M\|_{\rm op}\le1$，因为逐列 Cauchy 后用行和上界。又
$$
                 \|M\|_{\rm HS}^2
                  =\sum_{y,z} W(z\mid y)^2/b_z\le\mathcal L .
$$
可先取有限个消息，再用单调极限处理可数情形。令 $A=S^{\otimes t}$。在 $A^*A$ 的特征基下取 $MM^*$ 的对角项，它们在 $[0,1]$ 中且总和至多 $\mathcal L$。用 Hölder 和 (4) 得
$$
        \|AM\|_{\rm HS}^2\le
             m^{(-3\omega+o(1))t/(1+\omega)}
                      \mathcal L^{\omega/(1+\omega)}.               \tag{5}
$$

固定接收方的随机数。构造矩阵 $B$，行是起点和类别组成的 $t$ 元组，列为消息。在每个起点串及消息处，对全部猜测组合填 $\sqrt{b_z}$，其他填零。则
$$
        \|B\|_{\rm HS}^2\le |P|^t K^t\sum_z b_z
                            \le (|P||J|K)^t\le m^{(6+o(1))t}.
$$
原路径子集有 $N=m^{6+o(1)}$ 条。用全图的非负计数作上界，成功概率至多
$$
    (m^3/N)^t\langle AM,B\rangle_{\rm HS}
        \le m^{o(t)}\left(\mathcal L/m^{3t}\right)^\kappa,\qquad
                     \kappa=\omega/(2(1+\omega)).                   \tag{6}
$$
此处 $o(t)$ 表示 $t$ 乘以随 $m$ 趋零的量。取接收方随机性的均值不改变界。

回到 $k$ 个位置。对任意指定的 $t$ 个位置，先固定其余 $k-t$ 条完整路径。发送方的剩余规则满足相同的 $\mathcal L$ 上界，接收方对所选位置可以利用已固定的全部起点。独立性保证 (6) 仍适用。若消息数受 (3) 的限制，则 $\mathcal L$ 至多为消息数。取 $t=\lceil \rho k\rceil$，对至多 $2^k$ 个子集求和即得 (3)。

<a id="information"></a>

## 4　从截去大概率项到互信息

对每个 $0\le t\le k$，把 $W(z\mid y)$ 中超过 $m^{3t-\delta k}\Pr(Z=z)$ 的项改为零。此规则的 $\mathcal L$ 至多为 $m^{3t-\delta k}$。在 (1) 中 $R=t$ 的事件上，实际使用的项保留。对每个指定的 $t$ 元子集应用 (6)，$t=0$ 时直接用行和至多 $\mathcal L$。对所有子集求和，得到 $2^k m^{-\kappa\delta k+o(k)}$，从而有 (1)。

记 (1) 左侧对数为 $V$。在原分布下 $\mathbb E e^{-V}\le1$，故负部均值至多一。利用 $0\le R\le k$，先固定 $\delta$ 再令其趋零，得到 $I(Y;Z)=\mathbb E V\ge(3\mathbb E R-o(k))\log m$。单份端点对分布的概率平方和至多 $\sum n_{pj}^2/N^2\le m^{-6+o(1)}$，故联合熵至少 $(6-o(1))\log m$。两端各自至多 $(3+o(1))\log m$，因此 $I(X;Y)=o(k\log m)$。由 $X,Y,Z$ 的马尔可夫性，
$$
          I(Y;Z\mid X)=I(Y;Z)-I(X;Z)\ge I(Y;Z)-I(X;Y).
$$
即得 (2)。$\square$

---

<a id="english"></a>

## The information cost for predicting a fraction of first steps from the terminal labels

Use [1917](1917_near_full_rank_for_predicting_arbitrary_local_classes_on_three_step_paths.md#english) with $|P|,|J|\le m^{3+o(1)}$, $g,D=m^{o(1)}$. Fix $0<\epsilon\le1$. Each point classifies its neighbors independently, with at most $m^{1-\epsilon}$ per class. Take an arbitrary subset of at least $m^{6-o(1)}$ three-step paths and sample a path $p\to i\to q\to j$ uniformly from it. Repeat independently $k\ge1$ times, allowing $k$ to grow arbitrarily with $m$. Write $X,Y$ for the start and terminal strings.

An encoder sees only $Y$ and sends a discrete message $Z$ by any randomized rule $W(z\mid Y)$. A decoder sees all of $X$ and $Z$ and guesses at most $K=m^{o(1)}$ classes per position, possibly using private randomness. Count by $R$ the positions with $c_p(i)$ on the list. Measure information in natural logarithms.

**Theorem.** For fixed $0<\delta<1$ and some $c>0$, for all sufficiently large $m$ and all $k$,
$$
 \Pr\left\{\log\frac{W(Z\mid Y)}{\Pr(Z)}
            \le (3R-\delta k)\log m\right\}\le m^{-ck},
 \qquad I(Y;Z\mid X)\ge(3\mathbb E R-o(k))\log m.
$$
The denominator denotes the marginal probability of the actual message. With at most $m^{(3\rho-\delta)k}$ messages, $0<\rho\le1$, one has $\Pr\{R\ge\rho k\}\le m^{-ck}$. The last assertion allows independent shared randomness. For the others include this randomness in the message or condition on it.

**Sharp leading exponent.** Send the exact terminal labels in $t$ specified positions using at most $m^{(3+o(1))t}$ messages. The full graph path multiplicities satisfy $\sum n_{pj}^2\le m^{6+o(1)}$ by [1916](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md#english). Choose $K=m^{o(1)}$ large enough that pairs with $n_{pj}>K$ account for an $o(1)$ fraction of the subset. Listing all possibilities at lower multiplicities gives $\mathbb E R\ge(1-o(1))t$, with $H(Z)\le(3+o(1))t\log m$. One guess suffices if the subset has at most one path per pair. The cost applies even with only $m^{\epsilon+o(1)}$ classes. It relies on the encoder having no start information.

**A moment above two.** For the full graph matrix $S$ of 1917, write $v_j=\sigma_j(S)^2$. Applying its projection bound to the first $j$ directions yields
$$
 v_j\le m^{o(1)}\big(m^{-1}j^{-2/3}+m^{-\epsilon/3}j^{-1}\big),
       \qquad 1\le j\le |J|.
$$
Put $\omega=\epsilon/12$. Since $2(1+\omega)/3<1$ and $\epsilon(1+\omega)/3>3\omega$, summing gives
$$
                  \sum_j v_j^{1+\omega}\le m^{-3\omega+o(1)} .
$$
The exponent from the first term is $-(1+\omega)+3-2(1+\omega)=-3\omega$. Tensor products multiply singular values, so the corresponding moment for $S^{\otimes t}$ is at most $m^{(-3\omega+o(1))t}$, uniformly in $t\ge1$.

**Success on specified coordinates.** First consider $t$ coordinates and require all hits. Allow nonnegative encoder rows with sums at most one, counting missing mass as failure. Put
$$
        \mathcal L=\sum_z\max_y W(z\mid y),\quad
        b_z=\sum_y W(z\mid y),\quad M_{yz}=W(z\mid y)/\sqrt{b_z},
$$
omitting zero columns. By Cauchy–Schwarz on each column followed by the row sum bound, $\|M\|_{\rm op}\le1$. Also $\|M\|_{\rm HS}^2\le\mathcal L$. One can take finite message subsets and pass to a monotone limit. For $A=S^{\otimes t}$, take the diagonal of $MM^*$ in the eigenbasis of $A^*A$. These entries lie in $[0,1]$ and sum to at most $\mathcal L$. Hölder gives
$$
          \|AM\|_{\rm HS}^2\le m^{(-3\omega+o(1))t/(1+\omega)}
                                  \mathcal L^{\omega/(1+\omega)}.
$$
Fix the decoder randomness. In a matrix $B$ with rows indexed by tuples of starts and classes and columns by messages, enter $\sqrt{b_z}$ at each combination of guesses for the given start string and message, zero elsewhere. Then $\|B\|_{\rm HS}^2\le (|P||J|K)^t\le m^{(6+o(1))t}$. Write $N=m^{6+o(1)}$ for the subset size. By nonnegative domination by the full path counts, success probability is at most
$$
  (m^3/N)^t\langle AM,B\rangle_{\rm HS}
             \le m^{o(t)}(\mathcal L/m^{3t})^\kappa ,
               \qquad \kappa=\omega/(2(1+\omega)).
$$
Here $o(t)$ is $t$ times a quantity tending to zero with $m$. Averaging over decoder randomness preserves this bound. For a specified set of $t$ coordinates among $k$, condition on all other paths. The remaining encoder has the same upper bound on $\mathcal L$ and the decoder may use the fixed starts. Independence gives the same estimate. Since $\mathcal L$ is at most the message count, take $t=\lceil\rho k\rceil$ and sum over at most $2^k$ subsets for the fixed-length claim.

**Information.** For $0\le t\le k$, zero each entry of $W$ above $m^{3t-\delta k}\Pr(Z=z)$. This gives $\mathcal L\le m^{3t-\delta k}$ and retains the sampled entry on the asserted lower-tail event when $R=t$. Apply the preceding bound to each specified subset, using the row sum bound $\mathcal L$ for $t=0$. The total is at most $2^k m^{-\kappa\delta k+o(k)}$.

Let $V$ be the log ratio in the theorem. Under the original law $\mathbb E e^{-V}\le1$, so its negative part has expectation at most one. Use $0\le R\le k$ and then let $\delta$ tend to zero to obtain $I(Y;Z)=\mathbb E V\ge(3\mathbb E R-o(k))\log m$. The sum of squared probabilities for one endpoint pair is at most $\sum n_{pj}^2/N^2\le m^{-6+o(1)}$. Hence its joint entropy is at least $(6-o(1))\log m$, with marginal entropies at most $(3+o(1))\log m$. Thus $I(X;Y)=o(k\log m)$. By the Markov property, $I(Y;Z\mid X)=I(Y;Z)-I(X;Z)\ge I(Y;Z)-I(X;Y)$, as required. $\square$
