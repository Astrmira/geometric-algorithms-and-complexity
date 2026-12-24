# 1465　从相隔的大量差值中每对选一个端点，及方向值的加法增长

2026-12-24 UTC · 手册第 2 问 · [整系数读数](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#main) · [方向差的乘积见证](1464_many_scales_of_secant_differences_after_independent_changes_of_direction_parameters.md#main) · [English proof](#english)

<a id="main"></a>

## 1　一个不依赖几何的结论

有 $n$ 对实数 $(a_i,b_i)$，允许重合位置有不同标号。正差值 $g_i=|a_i-b_i|$ 满足 $g_{i+1}\ge 2^W g_i$，$W>0$。任给整数 $K\ge1$，可选 $k$ 对，每对只取一端，使所取数字之间没有系数绝对值至多 $K$ 的非平凡整系数线性关系，且
$$
             k\ \ge\ n-\frac{n\log_2(6\sqrt2\, nK^2)}{W}.
$$
若 $W\gg\log(2nK)$ 且二者之比趋于无穷，就能选到 $n-o(n)$ 对。证明先把所有短关系张成的实空间商掉，再从差向量张成的空间读出维数。整数子式控制商空间中的体积损失，最后用多线性展开一次性确定所取的端点。

## 2　平面方向的后果

若一般平面弱网出现 $R^{3/2-o(1)}$ 量级的输入，固定 $0<\delta<1/4$，取[原点子集](1464_many_scales_of_secant_differences_after_independent_changes_of_direction_parameters.md#main)。在任意子集中，除至多 $R^{3/2-\sigma}$ 个中心外，即使每个中心删去 $R^{1-\delta}$ 个端点和 $R^{3/2-\delta}$ 个端点对，剩余方向值也必须有下列性质。允许按中心独立换参数，甚至逐端点选用至多 $R^\sigma$ 个函数中的一个。

* 可在一个函数的取值中选出至少 $R^{1/2-\delta}$ 个数，没有系数绝对值至多 $2^{R^{\delta/8}}$ 的非平凡整数关系。
* 只要实数集 $A$ 包含这些方向值，对任意非空有限实数集 $B$ 都有
$$
             |A+B|\log_2(2|B|)\ \gtrsim\ R^{1/2-\delta}|B| .
$$
* 对正数值取对数后可作乘法版本。这里的加数集 $B$ 可逐中心任选，并不要求 $B=A$。

下文还允许把每个方向值换成任意实数，只要大部分所用差值的乘法误差不超过 $2^{R^{\delta/8}}$。禁止点对只从要求近似的点对中扣除。

<a id="english"></a>

# Choosing independent endpoints of pairs with separated differences

**Abstract.** From pairs of numbers with widely separated differences we choose one endpoint from each of almost all pairs, avoiding every nonzero integer relation up to a prescribed coefficient size. The loss is controlled by a single volume estimate on a quotient space. We apply this to growth under addition by any finite set in pencils of secants, allowing different charts and large distortion at different sites.

## 1. The endpoint theorem

All logarithms in this section are binary. A list of real numbers is $K$-independent if no nonzero integer linear relation on it has every coefficient of magnitude at most $K$.

**Theorem 1.** Let $(a_i,b_i)$, $1\le i\le n$, be pairs of real numbers with
$$
        g_i=|a_i-b_i|>0,\qquad g_{i+1}\ge 2^W g_i,\qquad W>0 .
$$
For each integer $K\ge1$, one can choose $k$ indices and one endpoint per chosen index, forming a $K$-independent list, where
$$
                       k\ge n-\frac{n\log(6\sqrt2\,nK^2)}{W}.        \tag{1}
$$
There is no restriction on repetitions in the original list of $2n$ positions.

*Proof.* Write $Y=(a_1,b_1,\ldots,a_n,b_n)^\top$. Let $V$ be the real span in $\mathbb R^{2n}$ of all integer rows of maximum norm at most $K$ annihilating $Y$. Take a basis of $r$ such rows. Then $Y\perp V$ and each basis row has Euclidean norm at most $\sqrt{2n}K$.

Read $D_i=e_{2i-1}-e_{2i}$ in the given order. Starting with $V$, append $D_i$ whenever it increases the span. Write $i_1,\ldots,i_k$ for the appended indices, $V_j$ for the span after $j$ additions, $V_0=V$, and $d_j$ for the distance of $D_{i_j}$ to $V_{j-1}$. These positive distances are at most $\sqrt2$. The volume of all the independent rows is at least one by an integer minor. Thus
$$
                       \prod_{j=1}^k d_j\ge(\sqrt{2n}K)^{-r}.         \tag{2}
$$

We adapt the [projection argument for integer readings](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english). Put
$$
          M_j=\sqrt2\|\operatorname{proj}_{V_j}Y\|_2,\qquad
          M_0=0,\qquad c_j=\max(g_{i_j},M_{j-1}).
$$
Each $g_i$ from index $i_j$ to just before the next addition is at most $M_j$. Since the $g_i$ are increasing, the intervals $[c_j,M_j]$ still cover them all. Indeed if $g_{i_j}<M_{j-1}$, the part up to $M_{j-1}$ is already covered by earlier intervals, as the previous addition began at a no larger value. The first row is necessarily appended because $g_1>0$.

The new unit direction has scalar product with $Y$ of magnitude at most $(g_{i_j}+M_{j-1})/d_j$, by subtracting the old projection of $D_{i_j}$. Hence
$$
          M_j\le M_{j-1}+\sqrt2(g_{i_j}+M_{j-1})/d_j
                  \le (3\sqrt2/d_j)c_j.
$$
On the logarithmic axis an interval of length $w$ covers at most $1+w/W$ readings. Summing and using (2),
$$
        (n-k)W\le\sum_{j=1}^k\log(M_j/c_j)
             \le k\log(3\sqrt2)+r\log(\sqrt{2n}K)
             \le n\log(6\sqrt2\,nK^2).
$$

The $k$ appended differences are independent modulo $V$. Expand their nonzero exterior product in the quotient by multilinearity. Some term obtained by choosing one basis vector from each difference is nonzero. The corresponding coordinate vectors are independent modulo $V$. A short integer relation among the selected numbers would belong to $V$ and contradict that independence. This proves (1). $\square$

**Corollary 2.** If a finite set $A\subset\mathbb R$ contains a $1$-independent list of length $k$, then for every finite nonempty $B\subset\mathbb R$,
$$
                     \frac{|A+B|}{|B|}\ge
                     \frac{k}{2\lceil\log(2|B|)\rceil}.             \tag{3}
$$

*Proof.* Put $h=\lceil\log(2|B|)\rceil$. For $k<h$ the result is immediate for nonempty $A$, and for $k=0$ it is vacuous. Otherwise $|hA|\ge\binom{k}{h}\ge(k/h)^h$ by distinct subset sums. The [minimal growth argument of Petridis](https://arxiv.org/abs/1101.3507) gives $|hA|\le(|B+A|/|B|)^h |B|$. Indeed minimize $|X+A|/|X|=c$ over nonempty $X\subseteq B$. Adding translates $X+y$ one at a time to $X+Y$, if $X'$ denotes the part of $X$ already covered after translation, the increase of $|X+A+Y|$ is at most $|X+A|-|X'+A|\le c(|X|-|X'|)$. Iterate $|X+A+Y|\le c|X+Y|$ and use $|B|^{1/h}\le2$. $\square$

## 2. Large growth in a pencil

Use the sequence, original horizontal coordinate and sets $X$ of the [secant difference theorem](1464_many_scales_of_secant_differences_after_independent_changes_of_direction_parameters.md#english). Thus $R\to\infty$, the inputs require weak $1/R$-nets of size at least $R^{3/2-o(1)}$, and $X$ consists of $R^{3/2+o(1)}$ distinct original sites. Write $s_{pu}$ for the slope through $p,u$ whenever defined.

**Theorem 3.** Fix $0<\delta<1/4$. For some $\sigma>0$, eventually on every $S\subseteq X$ the following is true outside at most $R^{3/2-\sigma}$ centers $p\in S$. At a center, independently:

* Exclude at most $R^{1-\delta}$ endpoints from $S\setminus\{p\}$. Partition the remaining endpoints into at most $R^\sigma$ classes.
* Use a separate function $F$ in each class of complexity at most $R^\sigma$ in the [derivative theorem](1463_almost_constant_derivatives_on_dense_subgraphs_of_real_incidence_tables.md#english). Let $v_u=F(s_{pu})$ where defined, omitting parameters removed in the definition of complexity.
* Associate arbitrary real numbers $z_u$ to these defined values. For all but at most $R^{3/2-\delta}$ unordered pairs from individual classes in total, with $v_u\ne v_w$, assume
$$
       D^{-1}|v_u-v_w|\le |z_u-z_w|\le D|v_u-v_w|,
                          \qquad D=2^{R^{\delta/8}}.                \tag{4}
$$
Only within-class differences are constrained.

In a single class, the $z_u$ include a $\lfloor D\rfloor$-independent list of length at least $R^{1/2-\delta}$. Therefore every finite set $A$ containing that class of numbers satisfies
$$
                     |A+B|\log_2(2|B|)\ge
                         \tfrac14 R^{1/2-\delta}|B|                 \tag{5}
$$
for every finite nonempty $B\subset\mathbb R$. In particular one may use $z_u=v_u$ with no exceptional pairs.

*Proof.* Apply the one-color assertion of the secant difference theorem with parameter $3\delta/10$ and take its corresponding $\sigma$. We get at least $R^{1/2-3\delta/10}$ pairs of groups, each product having size at least $R^{1-3\delta/5}$. The products are disjoint, so the exceptional pairs can erase at most $R^{1/2-2\delta/5}$ products. Keep $n=\lceil R^{1/2-\delta/2}\rceil$ surviving products in order, choosing one nonexceptional pair per product. All endpoints have the same class and use the same function.

The positive differences of the $v$ values in this order have successive ratios at least $2^{R^{3\delta/20}}$. Thus by (4), for the differences of the corresponding $z$ values we can use
$$
                   W=R^{3\delta/20}-2R^{\delta/8}
$$
in Theorem 1. Since $\log_2(nD)=o(W)$, we obtain $n-o(n)\ge R^{1/2-\delta}$ independent endpoints. Now (5) follows from (3). $\square$

**Multiplication.** In a class of positive numbers $z_u$ satisfying (4) on their logarithms, the conclusion about independence is multiplicative, and (5) holds with $A B$ replacing $A+B$ for positive sets. For example take $z_u=|G(s_{pu})|$ away from zeros and poles of a nonconstant rational function $G$ of degree $d$. The function $\log|G|$ has derivative $G'/G$, so after $O(d+1)$ cuts its complexity is $O(d+1)$. Apply Theorem 3 to the logarithms with no distortion and then exponentiate.

This is a necessary condition on the data in [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21). It does not assume that any individual secant has a short description.
