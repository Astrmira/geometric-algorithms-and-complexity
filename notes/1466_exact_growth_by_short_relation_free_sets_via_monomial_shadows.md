# 1466　用单项式的上影精确计算无短关系集合的最小加法增长

2026-12-24 UTC · 手册第 2 问 · [独立端点](1465_choosing_independent_endpoints_of_pairs_with_separated_differences.md#main) · [Mermin–Peeva 定理 2.18](https://pi.math.cornell.edu/~mermin/papers/Hilbert_functions_and_lex_ideals.pdf#page=8) · [English proof](#english)

<a id="main"></a>

## 1　精确的有限式

设 $a_1,\ldots,a_k$ 为实数，$k\ge2$，不存在系数绝对值至多 $K$ 的非平凡整系数关系。记 $A$ 为这些数组成的集。任取正整数 $M,t$，满足 $Mt\le K$。在 $k$ 个变量中取次数 $D=M$ 的字典序最大的 $M$ 个单项式，记乘遍所有 $t$ 次单项式后不同乘积的个数为 $G_k(M,t)$。则
$$
                      \min_{|B|=M}|B+tA|=G_k(M,t).
$$
这里 $tA$ 表示允许重复的 $t$ 重和。只要求消去系数和为零的短关系也够用。最小值由同一个字典序段给出，每个单项式的指数向量与 $(a_1,\ldots,a_k)$ 点乘即可。

证明把集合 $B$ 中可能产生相等和式的两个元素连边。在每个连通分量选树，用边的整数向量沿树累加。任意非树边产生长度至多 $M$ 的圈，故短关系条件恰好足以保证提升后一切相等关系都保留。不同分量平移到同一齐次层并隔开，即可应用 Macaulay 定理。

若 $M\le\binom{k+h-1}{h}$，则有
$$
               \frac{|B+tA|}{|B|}\ge
                        \prod_{j=1}^{t}\frac{k+h+j-1}{h+j}.
$$
在门槛处可取等号。即使 $M>K$，仍可在相邻球层增长较小的位置切开图。若 $2rt\le K$，上式右端乘 $M^{-1/r}$ 仍成立。

## 2　方向集上的后果

由[原始平面点集的独立端点定理](1465_choosing_independent_endpoints_of_pairs_with_separated_differences.md#main)，若弱网大小沿一列输入达到 $R^{3/2-o(1)}$，在该定理允许的删点、例外点对、独立换参和失真下，仍有一个方向类的读数含有 $k=\lceil R^{1/2-\delta}\rceil$ 个无短关系的值。故对于任意固定 $C>0$，任意 $1\le|B|\le R^C$，方向类读数集 $A'$ 满足
$$
                   |B+A'|\ge \frac{k}{h+1}|B|,
                   \qquad h>C/(1/2-\delta)
$$
其中 $h$ 为任意满足条件的固定整数。这里只损失常数。固定 $t$ 时增长因子至少为常数乘 $k^t$，对正数取对数也得到乘积结论。精确性针对无短关系这一代数假设，未断言几何输入能达到等号。

<a id="english"></a>

# Exact growth by sets without short relations via monomial shadows

**Abstract.** We determine the minimum of $|B+tA|$ at fixed $|B|$ when the elements of $A$ have no short affine integer relation. The equality pattern lifts along a spanning forest to a homogeneous family of monomials. Macaulay's theorem then gives the exact answer. A local version uses a logarithmic relation length for a constant-factor bound. Applied to directions in the planar weak-net problem, it removes the logarithmic loss for addition by sets of polynomial size.

## 1. The finite minimum

Let $A=\{a_1,\ldots,a_k\}\subset\mathbb R$ with $k\ge2$. Suppose
$$
  c\in\mathbb Z^k,\quad \sum_i c_i=0,\quad \max_i |c_i|\le K,\quad
                  \sum_i c_i a_i=0 \quad\Longrightarrow\quad c=0.       \tag{1}
$$
For a positive integer $t$, write $tA$ for the $t$-fold sumset with repetitions. In $k$ variables ordered $x_1>\cdots>x_k$, take the lexicographically largest $M$ monomials of total degree $D\ge M$. Write $G_k(M,t)$ for the number of distinct products with all monomials of degree $t$. This count is independent of $D$. Indeed at least $M$ monomials have exponent at least $D-M+1$ on $x_1$, using just the first two variables. Raising $D$ adds a common power of $x_1$ to the first $M$ monomials.

**Theorem 1.** If $Mt\le K$, then
$$
                        \min_{B\subset\mathbb R,\ |B|=M}|B+tA|
                              = G_k(M,t).                            \tag{2}
$$
The same minimizing set works for all the allowed $t$.

*Proof.* Write $a=(a_1,\ldots,a_k)$ and
$$
                       E_t=\{u\in\mathbb Z_{\ge0}^k:\ \textstyle\sum u_i=t\}.
$$
Join distinct $b,b'\in B$ if $b+u\cdot a=b'+v\cdot a$ for some $u,v\in E_t$. Label the directed step from $b$ to $b'$ by $u-v$, using its negative for the reverse step. Choose a spanning tree in each component and a witnessing label on each tree edge. Sum labels along tree paths from its root to get integer vectors $w_b$ of coordinate sum zero, with
$$
                      w_b\cdot a=b-b_{\rm root}.
$$
For any equality of sums, $w_b+u-w_{b'}-v$ annihilates $a$. Cancelling the common tree path gives maximum norm at most $Mt$, since a tree path has length at most $M-1$. Its coordinate sum vanishes. By (1),
$$
               b+u\cdot a=b'+v\cdot a\quad\Longleftrightarrow\quad
                          w_b+u=w_{b'}+v
$$
within each component, including $b=b'$.

Translate the vectors in the different components by different sufficiently separated multiples of $e_1-e_2$, making their sums with $E_t$ disjoint across components. A common further translation makes all coordinates nonnegative with common total degree $D\ge M$. This gives $M$ distinct monomials whose products with all monomials of degree $t$ number exactly $|B+tA|$.

By [Macaulay's theorem in Mermin and Peeva, Theorem 2.18(1)](https://pi.math.cornell.edu/~mermin/papers/Hilbert_functions_and_lex_ideals.pdf#page=8), replacing a family of monomials of fixed degree by the lexicographically largest family of the same size minimizes the size of its one-step upper shadow. That shadow of a lexicographic segment is again a lexicographic segment by their Lemma 2.7. As the sizes are monotone in the segment length, iteration gives the lower bound in (2).

For equality take $D=M$ and evaluate the first $M$ exponent vectors by dot product with $a$. Their differences have maximum norm at most $M-1$ by the common power observation. Differences after adding $E_t$ have maximum norm at most $M-1+t\le Mt$. Thus (1) gives injectivity on both families. This proves (2). $\square$

## 2. A closed lower bound and a local version

Put $L_k(h)=\binom{k+h-1}{h}$ for $h\ge0$.

**Corollary 2.** If $M\le L_k(h)$ and $Mt\le K$, every $B$ of size $M$ satisfies
$$
             \frac{|B+tA|}{M}\ge \frac{L_k(h+t)}{L_k(h)}
                          =\prod_{j=1}^{t}\frac{k+h+j-1}{h+j}.      \tag{3}
$$
This is sharp at $M=L_k(h)$.

*Proof.* Take $D\ge\max(M,h)$ in the lexicographic segment. Its first $L_k(h)$ monomials share the factor $x_1^{D-h}$ and after cancellation constitute the full layer of degree $h$. On exponent vectors in that layer take a uniform random $u$, and add $e_i$ with probability $(u_i+1)/(k+h)$. The new vector is uniform on the next layer, since the incoming weights at every $v$ sum to $\sum_i v_i/(k+h)=(h+1)/(k+h)$. Iterating shows that the relative size of an upper shadow in its layer is at least the relative size of the initial family. Apply this to the first $M$ monomials after cancellation. The full layer gives equality. $\square$

**Theorem 3.** If $M\le L_k(h)$, $r$ is a positive integer and $2rt\le K$, then
$$
                   \frac{|B+tA|}{M}\ge
                         M^{-1/r}\frac{L_k(h+t)}{L_k(h)}.           \tag{4}
$$

*Proof.* In the graph from Theorem 1, start with any remaining vertex and take balls in the remaining induced graph. At some $0\le j<r$ the ball of radius $j+1$ has size at most $M^{1/r}$ times that of radius $j$, by multiplication of the successive ratios from radius zero. Keep the smaller ball and delete the larger one, repeating until no vertices remain. The kept balls have total size at least $M^{1-1/r}$, and distinct kept balls have disjoint sums with $tA$.

In a kept ball a shortest-path tree from its center has all paths from the root of length at most $r-1$. Hence the lift in Theorem 1 needs (1) only up to $(2r-1)t$. It gives the lower bound by the monomial shadow and then (3) for this ball with the original $h$. Summing proves (4). $\square$

In particular $r=\lceil\log_2(2M)\rceil$ loses a factor of at most two. Relation lengths much larger than $t\log(2M)$ give a factor tending to one.

## 3. Planar application

Use the hypotheses and conclusions on permissible choices at a center in [Theorem 3 on independent endpoints](1465_choosing_independent_endpoints_of_pairs_with_separated_differences.md#english). For $0<\delta<1/4$, even with the permitted exceptions and distortion there is one class of readings $A'$ containing
$$
                    k=\lceil R^{1/2-\delta}\rceil
$$
values satisfying (1) with $K=\lfloor 2^{R^{\delta/8}}\rfloor$. For each fixed $C>0$ choose any fixed integer $h>C/(1/2-\delta)$. Eventually $R^C\le L_k(h)$. Thus for every nonempty $B$ with $|B|\le R^C$ and each positive integer $t\le K/|B|$,
$$
            |B+tA'|\ge |B|\, L_k(h+t)/L_k(h).
$$
For $t=1$ this is at least $k|B|/(h+1)$, removing the logarithm in the earlier bound for this size range. For fixed $t$ the factor is $\Omega_{h,t}(k^t)$. Exponentiating gives the product version for the logarithmic readings there. The sharpness of (2) concerns the affine relation hypothesis alone. The geometric question of attaining these profiles is separate.
