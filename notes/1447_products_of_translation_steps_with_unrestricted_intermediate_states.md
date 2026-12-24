# 1447　平移量拆成若干项，中间不设位置表仍有逐项损失

2026-12-24 UTC · 手册第 2 问 · [单项反向输出](1039_a_half_norm_after_discarding_few_reverse_outputs.md) · [端点权重](1214_weighted_endpoint_tables_and_the_sharp_cubic_prefix_norm.md) · [English proof](#english)

<a id="main"></a>

## 1　为什么要看拆开的平移

在[平面下界的时刻表](1235_a_single_position_clock_with_summable_windows_and_no_short_initial_table.md)中，一层从许多平移量中选一个。若改用两个短表各选一项再求和，能用较短的表产生更多步号。只在整步起点和终点限制位置，未必能在两次相加之间套用旧估计。下面把这一限制去掉。结论针对平移编码，不能反向推出一般凸集弱网的上界。

在交换群中给有限表 $U,V$。取非空有限步号集 $\mathcal A\subseteq I_1\times\cdots\times I_r$，令 $N=|\mathcal A|$，从中均匀选取 $a$，各坐标的边缘分布为 $p_j$。平移量为 $x(a)=\sum_j x_j(a_j)$。任意挑选一批边 $u\to v=u-x(a)$，两端分别在 $U,V$ 中，每个 $(u,a)$ 至多选一次。反向输出为 $u+x(a)$。记
$$
 D=\min_j\frac{N}{|\pi_{-j}\mathcal A|},\qquad
 \sigma=(4/27)^{1/3}.
$$
这里 $\pi_{-j}$ 删去第 $j$ 项。对 $j<r$，令 $\lambda_j$ 为 $a_j$ 与后缀 $a_{>j}$ 的最大相关系数，即绝对协方差除以两个标准差的上确界，取遍各自的非常值实函数。没有可用函数时置零。

**定理。** 存在至多 $2rNK D^{-3/10}$ 个反向输出，其中 $K=|U|$。删去输出在其中的所有边，记剩下的归一化转移为 $Tf(v)=N^{-1}\sum_{u\to v} f(u)$，则
$$
 \|T\|_{3\to3}\le
 [\sigma(1+D^{-1/10})]^r+(r-1)D^{-1/10}
                   +4\sum_{j<r}\lambda_j^{2/3}.                    \tag{1}
$$
不要求边缘分布均匀，不对未完成整步时的状态数作任何假设。固定 $r$，当 $D\to\infty$ 且所有 $\lambda_j\to0$ 时，主项 $\sigma^r$ 最优。完整直积的 $D$ 就是最短表长，相关系数全为零。

<a id="proof"></a>

## 2　证明提要

按各边缘分布独立选取坐标，只从 $U$ 出发。每步后保留到达概率质量至少 $\theta=D^{-3/20}$ 的中间状态，初始每个位置放一个单位。每张保留表大小至多 $K/\theta$。首次退出第 $j$ 张表的转移矩阵列和至多一，行和至多 $\theta$，故三次范数至多 $\theta^{2/3}$。

对各小步分别处理反向输出。若某输出上全部标号的边缘权之和大于 $\tau=D^{-11/20}$，删去它。一个小步反向输出连同其余 $r-1$ 个步号就确定整步反向输出，故代价至多 $NK/(\theta\tau D)$。余边中两端度数的边缘权之和超过 $1+\delta$ 的边，总边缘权至多 $K\tau/(\theta\delta)$，这里 $\delta=D^{-1/10}$。这是把[两头共有步号的计数](1039_a_half_norm_after_discarding_few_reverse_outputs.md)改成带权版本。固定小步边和其余步号能恢复原起点，故第二批至多删去 $NK\tau/(\theta\delta)$ 个整步输出。两项均等于 $NKD^{-3/10}$。最后每步范数至多 $\sigma(1+\delta)$。

上述积估计使用独立分布。对任意固定的逐步准入条件，逐次使当前坐标与后缀独立。给定当前步的终点，前缀和后缀各自唯一反推起点和终点，故这次替换的二次范数误差至多 $\lambda_j$。无穷范数误差至多二，截断输入后按阈值积分得三次范数误差至多 $4\lambda_j^{2/3}$。在同一套准入条件下同时计入退出的路径，无需反复收取相关误差。下文给出细节及达到主项的整数例子。

<a id="english"></a>

# Products of translation steps without intermediate state bounds

**Abstract.** A step is a sum of $r$ shifts. Only its start and end are required to lie in prescribed finite sets. After removing a small set of reverse outputs, the normalized transfer on $\ell^3$ has norm at most $(4/27)^{r/3}+o(1)$ for independent choices from growing lists. We prove a quantitative version for correlated choices, with no regularity assumption on their marginals. The constant is sharp. The issue is whether combining short lists into a single step can avoid paying separately for the lists in a coding construction of planar weak-net lower bounds.

## 1. The transfer

Work in an abelian group. Let $U,V$ be finite sets and $K=|U|$. Choose a nonempty finite set $\mathcal A\subseteq I_1\times\cdots\times I_r$ of $N$ tuples. For maps $x_j$ to the group write
$$
                 x(a)=\sum_{j=1}^r x_j(a_j).
$$
Select any edges $(u,a,v)$ with $u\in U$, $a\in\mathcal A$, $v=u-x(a)\in V$, at most once per $(u,a)$. The **reverse output** is $u+x(a)$. Distinct labels are counted separately even if the shifts agree.

For uniform $a\in\mathcal A$ let $p_j$ be the law of $a_j$. Put
$$
 D=\min_{1\le j\le r}\frac{N}{|\pi_{-j}\mathcal A|},\qquad
 \sigma=(4/27)^{1/3},
$$
where $\pi_{-j}$ deletes coordinate $j$. For $j<r$ let $\lambda_j$ be the least number such that
$$
 |\operatorname{Cov}(f(a_j),g(a_{>j}))|
      \le\lambda_j\sqrt{\operatorname{Var}(f(a_j))\operatorname{Var}(g(a_{>j}))}
$$
for all real functions on the indicated finite supports. This uses the marginal on the whole suffix, without conditioning on earlier coordinates.

**Theorem 1.** There is a set of at most $2rNK D^{-3/10}$ reverse outputs such that on deleting every edge with one of those outputs, the remaining transfer
$$
                         Tf(v)=\frac1N\sum_{(u,a,v)} f(u)
$$
satisfies, in counting measure,
$$
 \|T\|_{3\to3}\le
 [\sigma(1+D^{-1/10})]^r+(r-1)D^{-1/10}
                         +4\sum_{j<r}\lambda_j^{2/3}.              \tag{1}
$$
For fixed $r$, the leading term $\sigma^r$ when $D$ tends to infinity and all the correlations tend to zero is sharp. In a full product $D$ is the smallest list size and all the correlations vanish.

There is no bound on the number of states between the shifts. For a rectangular product, applying the [one-step bound](1214_weighted_endpoint_tables_and_the_sharp_cubic_prefix_norm.md#norm) directly to the $N$ tuples gives only $\sigma+o(1)$. Applying it to the coordinates separately would ordinarily require controls on the intervening tables.

## 2. Two operator estimates

A nonnegative matrix with column sums at most one and row sums at most $\theta$ has norm at most $\theta^{2/3}$ on $\ell^3$. Indeed, bound the cube of the absolute row sum applied to $f$ by $\theta^2$ times the same row applied to $|f|^3$, then sum.

Consider paths $w_0=u$, $w_j=w_{j-1}-x_j(a_j)$. At each step allow any fixed test of $(w_{j-1},a_j,w_j)$, and require all the tests and the two endpoint constraints. For each tuple the resulting map on allowed starts is a partial translation. For a law $\mu$ on tuples denote the average of these maps, acting by forward transfer, by $T_\mu$.

**Lemma 2.** For the uniform law $\mu$ on $\mathcal A$ and $\nu=\prod_j p_j$,
$$
                 \|T_\mu-T_\nu\|_{3\to3}
                              \le4\sum_{j<r}\lambda_j^{2/3}.
$$

**Proof.** Make the first $j-1$ coordinates independent with their original marginals and independent of the remaining suffix, which keeps its joint law. Next separate coordinate $j$ from the rest. For a bilinear test against $f$ on the starts and $g$ on the ends, group paths by the state $w$ just after step $j$. Define $F_w(a_j)$ by transferring $f$ through the independent prefix and step $j$ to $w$, with $a_j$ fixed. Define $G_w(a_{>j})$ as $g$ evaluated at the endpoint from $w$ for that suffix, using zero on failure. The change in the bilinear test is
$$
                     \sum_w\operatorname{Cov}(F_w,G_w).
$$
For any fixed prefix and step the partial translation has norm at most one on $\ell^2$. Jensen's inequality for the average over the prefix gives $\sum_w\mathbb E |F_w|^2\le\|f\|_2^2$. Similarly $\sum_w\mathbb E |G_w|^2\le\|g\|_2^2$. Cauchy–Schwarz gives norm at most $\lambda_j$ on $\ell^2$ for this difference operator $L$. It also has norm at most two on $\ell^\infty$ since both laws average partial translations.

For $t>0$ the part of the input with $|f|\le t/4$ contributes at most $t/2$ pointwise. Thus
$$
 |\{v:|Lf(v)|>t\}|\le 4\lambda_j^2t^{-2}
                           \sum_{|f(u)|>t/4}|f(u)|^2 .
$$
Integrating against $3t^2\,dt$ gives $\|Lf\|_3^3\le48\lambda_j^2\|f\|_3^3$. Sum over $j$ to finish. $\square$

## 3. A single shift with a nonuniform distribution

For one list with probabilities $p(i)$, consider any selected edges from a finite set $P$ to a finite set $Q$, with $v=u-x_i$. Give each edge weight $p(i)$, and write $d$ for weighted degree on either side. For $\tau,\delta>0$, discard first the reverse outputs $u+x_i$ of total edge weight greater than $\tau$. There are at most $|P|/\tau$ of them. Recompute the degrees. Among the remaining edges those with $d(u)+d(v)>1+\delta$ have total weight at most $|P|\tau/\delta$.

Indeed, let $B(u),C(v)$ be the sets of incident labels on the two sides. For a middle edge $(u,i,v)$ and $b\in B(u)\cap C(v)$, put $u'=v+x_b$. Then
$$
                            u+x_b=u'+x_i.
$$
For fixed $u',i$ the left edge $(u,b,u-x_b)$ has a specified reverse output, so the sum of its possible weights $p(b)$ is at most $\tau$. That left edge determines the middle edge once $i$ is fixed. Summing with weights $p(i)$ bounds the total weighted intersections by $|P|\tau$. Each edge whose degree sum exceeds $1+\delta$ contributes more than $\delta$ times its weight. This is the weighted form of the [common-label count](1039_a_half_norm_after_discarding_few_reverse_outputs.md#shared).

After removing these edges too, the one-step transfer $S$ has norm at most $\sigma(1+\delta)$ on $\ell^3$. In fact
$$
 \sum_v |Sf(v)|^3\le
  \sum_u |f(u)|^3\sum_{(u,i,v)}p(i)d(v)^2
  \le (4/27)(1+\delta)^3\sum_u |f(u)|^3,
$$
using $xy^2\le4(x+y)^3/27$ on the two degrees of each surviving edge. Positions on the two sides are treated separately.

## 4. Choosing the intermediate tables and counting full outputs

Set
$$
       \theta=D^{-3/20},\qquad \tau=D^{-11/20},
               \qquad \delta=D^{-1/10}.
$$
Start with unit mass at each $u\in U$ and transfer using the independent laws $p_j$. After each step $j<r$ keep only states with current mass at least $\theta$, deleting the other mass before continuing. The resulting sets $W_j$ have size at most $K/\theta$. Set $W_0=U$, $W_r=V$. At a first exit from these sets before the last step the transfer to the exit states has column sums at most one and row sums less than $\theta$. The remainder of an independent path is a contraction. The total independent transfer through all such exits therefore has norm at most $(r-1)\theta^{2/3}$.

For step $j$ use Section 3 on all possible edges between $W_{j-1}$ and $W_j$. For an edge with initial state $w$, knowledge of its local reverse output and the other labels gives the full reverse output by
$$
            u+x(a)=w+x_j(a_j)+2\sum_{i<j}x_i(a_i)+\sum_{i>j}x_i(a_i).
$$
The first deletion therefore forbids at most
$$
       \frac K{\theta\tau}|\pi_{-j}\mathcal A|
                     \le \frac{NK}{\theta\tau D}
$$
full outputs. For the second deletion, a local edge with label $a_j$ can occur in at most $Np_j(a_j)$ full choices of the other labels. Given a local edge and a full tuple the starting state is unique. Thus this deletion forbids at most $NK\tau/(\theta\delta)$ full outputs. Each displayed bound is $NKD^{-3/10}$. Delete the union of these full output sets from the original edges.

For clarity, now use one set of local tests on **all** states. Forbid exactly the local edges deleted inside $W_{j-1}\times W_j$, allowing all other edges. The surviving original transfer is entrywise dominated by the transfer for these tests under $\mu$. Lemma 2 applies once. Under $\nu$, paths staying in the tables cost at most $[\sigma(1+\delta)]^r$ by the product of the restricted transfers. Paths leaving them cost at most $(r-1)\theta^{2/3}$, even though they may reenter. This proves (1).

## 5. Sharpness

Use $r$ separate blocks of $m$ ternary digits with entries zero or one. A label in block $j$ chooses one of the $m$ powers of three there. Use all $m^r$ tuples. In every block the starting words have weight $b+1$ and the final words weight $b$, where $b=\lfloor(m-2)/3\rfloor$. Take all edges that subtract a chosen one in every block. The reverse output has one digit two per block and determines the entire edge uniquely. With $K=|U|$ the count divided by $N K^{1/3}|V|^{2/3}$ is
$$
       \left(\frac{((b+1)(m-b)^2)^{1/3}}{m}\right)^r
                         \longrightarrow \sigma^r.
$$
This ratio is a lower bound on the operator norm by testing the two constant vectors. For fixed $r$, deleting $o(NK)$ reverse outputs changes the ratio by $o(1)$ because $|V|/K$ stays bounded away from zero. $\square$

The estimate concerns a translation model in a lower-bound construction. It does not bound the weak-net function from above.
