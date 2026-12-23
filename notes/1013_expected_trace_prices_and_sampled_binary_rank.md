# 1013　预先给一族预测，只收随机限制后的平均迹数

2026-12-23 UTC · [逐个预测](998_one_price_per_prediction_instead_of_one_price_per_pair.md#main) · [短闭行](1012_endpoint_prices_with_logarithmic_short_loop_rank.md#proof) · [English proof](#english)

<a id="main"></a>

## 1　不再依赖未抽样的总坐标数

沿用 998 条件于小资料 $\mathcal S$ 的模型，或使用其独立加权版本。写 $q_i=\Pr(i\in R\mid\mathcal S)$，假定各标签的数据相互独立，$0\le\mu_i\le K$ 且 $\mathbb E[\mu_i\mid\mathcal S]\le K q_i$，$K\ge1$ 固定。给定 VC 维至多 $v_0$ 的二值类 $\mathcal F$。每个名字 $a$ 给一个预定的非空子族 $\mathcal F_a\subseteq\mathcal F$，可有重叠。另取一份独立样本 $W$，逐位概率 $q_i$。定义
$$
        s_a=\mathbb E_W\,\#(\mathcal F_a|_W) ,
        \qquad
        \mathcal F_a|_W=\{f|_W:f\in\mathcal F_a\}.
$$
这里 $s_a$ 取不同限制向量的平均个数，至少为一。

**定理 1。** 存在每名一个价格 $U_a\ge1$，$\mathbb E[e^{c U_a}\mid\mathcal S]\le C$，使任意两个名字、任意 $f\in\mathcal F_a,g\in\mathcal F_b$ 同时满足
$$
   \boxed{\displaystyle
    d_\mu(f,g)\le C\big(d_R(f,g)+U_a+U_b+\log(s_a s_b)\big).}      \tag{1}
$$
常数只依赖 $v_0,K$。子族的总数、原始候选数和 $1/\min q_i$ 都不在上界中。即使两端各自根据大资料另选一项也可以。

<a id="ghost"></a>

## 2　同一份独立样本兼作代表表和误差检验

以下期望均已给定小资料。令 $\nu_i=\mu_i+{\bf1}_{i\in R}$。对任意一族坐标集 $\mathcal D$，写
$$
        M(W)=\max_{D\in\mathcal D,\ D\cap W=\varnothing}\nu(D),
$$
空最大值为零。给定大资料，先按 $\nu_i/(K+1)$ 逐位独立抽取，平均后每位概率至多 $q_i$。再在各自失败时独立补足到 $q_i$，得与 $W$ 独立同分布的 $Z$。已给定大资料和 $W$ 时，命中 $Z$ 的条件概率至少 $\nu_i/(K+1)$。取达到最大值的集合，按 Jensen 得
$$
      \mathbb E e^{c M(W)/(K+1)}
     \le\mathbb E\exp\left(c\max_{D\cap W=\varnothing}|D\cap Z|\right).
$$
条件于 $J=W\cup Z$，其中每位不进 $W$ 的概率为 $(1-q_i)/(2-q_i)\le1/2$，而且逐位独立。故在 $0<c\le\log 2$ 时，右侧至多
$$
                    1+\mathbb E\,\#(\mathcal D|_{W\cup Z}).
$$
确实，每个非空迹 $D'$ 贡献至多 $e^{c|D'|}2^{-|D'|}$，相同迹只算一次。对
$\mathcal D=\{\operatorname{supp}(f\oplus f'):f,f'\in\mathcal F_a\}$
用这个不等式。若 $L(W)=\#(\mathcal F_a|_W)$，则 $\#(\mathcal D|_{W\cup Z})\le L(W)^2 L(Z)^2$。此处不能把二次矩换成均值的平方。为只用一阶量，直接在上述**条件**指数矩后取平方根，用条件 Jensen，得到
$$
       \mathbb E e^{c M(W)/(2K+2)}
          \le 1+\mathbb E[L(W)L(Z)]=1+s_a^2.                       \tag{2}
$$
最后一步先用 $\#(\mathcal D|_J)^{1/2}\le\#(\mathcal F_a|_J)$，再拆开两次独立限制。

<a id="represent"></a>

## 3　不必识别实际选项

按 $W$ 上每个不同限制选一个预先排序最前的代表。给定 $W$，这些函数与大资料独立，可以用 998 的同一套单项价格 $D_*$。代表价格的最大值 $B_a(W)$ 满足 $\mathbb E e^{B_a(W)}\le C s_a$。每个函数和自身代表在两种距离之和上相差至多 §2 的 $M_a(W)$。在两端分别换到代表，应用 998，再换回，得
$$
 d_\mu(f,g)\le C\left(d_R(f,g)+
             \sum_{j\in\{a,b\}}(B_j(W)+M_j(W))\right)
$$
（重名时按两次计）。这对每个 $W$ 都成立。先对 $W$ 平均，以 $Y_a=\mathbb E_W[B_a(W)+M_a(W)]$ 记所得价格。由 (2)、Jensen 及 Cauchy–Schwarz，取足够小的 $c_0>0$ 得
$\mathbb E e^{c_0Y_a}\le C s_a^2$。用
$U_a=1+(Y_a-2c_0^{-1}\log s_a)_+$ 即得 (1)。$\square$

<a id="rank"></a>

## 4　秩也只需计算随机留下的坐标

若 $\mathcal F_a$ 在二元线性空间 $B_a$ 的某个平移中，写
$$
                r_a=\mathbb E_W\dim(B_a|_W).
$$
对任一固定 $W$，在 $B_a|_W$ 选主列。其上迹数就是在整个 $W$ 上的迹数。按 VC 增长界，
$$
                       s_a\le C_{v_0}(1+r_a)^{v_0}.               \tag{3}
$$
为核对平均，按固定次序露出坐标，$X_i$ 表示第 $i$ 位使已选列的秩增加一，$L=\sum_i X_i$。对任意整数 $j\ge1$ 有 $\mathbb E\binom Lj\le(\mathbb E L)^j$。按首个所选增量展开，$i$ 以后给出的增量之和不超过只看后段的秩，后者与 $X_i$ 独立且被全秩支配。归纳并用 $\sum_i\mathbb E X_i=\mathbb E L$ 即得。故每个固定阶原点矩都受同阶的 $1+\mathbb E L$ 控制。

应用于 1012 的闭行空间。对给定覆盖和每个名字，把所在各块的表合并，用 (3) 后平均迹数至多 $C m_v(1+\bar h_v)^{v_0}$，其中 $\bar h_v$ 是将**原短闭行空间**只限制到 $W$ 后的平均秩。只取根路时上界为 $m_v$。分别用 (1)，再用 1012 第 3 节的覆盖平均，就可以把 1012 式 (1) 的 $h_v$ 全部换成 $\bar h_v$。这是在固定原有允许路以后限制列，不随 $W$ 重选图或改变允许路的范围。

<a id="english"></a>

## English proof

In the conditional independent model of Note 998, a name supplies a subclass of a common fixed-VC class. Let $s_a$ be its expected number of traces on an independent sample $W$ taken with the conditional real probabilities. Estimate (1) holds uniformly with an exponentially integrable excess per name.

Put $\nu_i=\mu_i+{\bf1}_{i\in R}$. For any set family take the maximum $\nu$-weight of a set missed by $W$. Independently of $W$, conditional on the data, sample each label at rate $\nu_i/(K+1)$, then top up the marginal rates on failures to $q_i$, obtaining $Z$. Jensen on the maximizing set bounds the exponential moment after division by $K+1$ by that of the maximum $Z$-count on a missed set. Given $J=W\cup Z$, each position independently misses $W$ with probability at most one half. At exponent $\log 2$ the conditional moment is at most one plus the number of traces on $J$. At half that exponent use the square root of this bound. For differences within a subclass the square root of its difference trace count is at most the subclass trace count on $J$, bounded by the product of its counts on $W$ and $Z$. This proves (2).

Choose a representative per restriction to $W$. Conditional on $W$, the maximum of the prices of Note 998 on the representatives has exponential moment at most a constant times their count. Replacing each function by its representative costs at most the missed-difference maximum in the sum of both metrics. Apply Note 998, average the resulting deterministic inequality over $W$, and use Jensen and Cauchy–Schwarz. Subtracting a constant multiple of $\log s_a$ gives (1).

For a subclass contained in an affine binary space, pivot coordinates of the restricted space distinguish the traces. The VC growth bound gives a polynomial in the restricted rank. Its fixed moments are bounded by the corresponding powers of one plus its mean. Indeed, expand the binomial moments of the sum of greedy rank increments by the first chosen increment. All later increments together are bounded by the rank of the suffix alone, independent of that increment. Induction gives $\mathbb E\binom Lj\le(\mathbb E L)^j$ for the rank $L$. This proves (3) and allows the expected restricted rank in Note 1012.
