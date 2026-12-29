# 2077　任意实数时刻表下的方向压缩，只须检查两个样本的和

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [配对交换](2076_subpower_integer_representations_from_sum_preserving_exchanges.md#main) · [此前的次线性界](1983_sublinear_integer_dimension_for_rich_directions_with_arbitrary_time_sets.md#main) · [曲率表](1823_piercing_by_a_short_list_of_second_derivative_scales_at_each_site.md#main) · [有限核验](../experiments/handbook_20261223/sum_preserving_exchanges_and_direction_compression.py) · [English proof](#english)

<a id="main"></a>

## 1　不必给出时刻表的条件

令 $P$ 是任意实向量空间中的 $N\ge2$ 个互异点。方向为一维实线性子空间。对方向 $V$ 定义
$$
  p(V)=\frac1{N^2}\#\{(x,y)\in P^2:
     \exists\,0\ne u\in V,\ x+u\in P,\ y-u\in P\}.
$$
按有序输入对计数，不计同一对的可选位移数。给定 $0<\eta\le1$，记 $h=\log_2 N$。

**定理 1。** 有一份共同的向量表 $B$ 使
$$
      |B|\ll (1+h)^3\eta^{-1}\,2^{2\sqrt{h/\eta}},\qquad
      p(V)\ge\eta\ \Longrightarrow\
               \left(V\setminus\{0\}\right)\cap[B]_\pm\ne\varnothing .    \tag{1}
$$
$[B]_\pm$ 只用 $-1,0,1$ 作系数。每项都是一个点差或两个点差之差。

**证明。** 对每个方向各自按 $(x+y,x+V)$ 给 $P^2$ 分组。在每组上选一个遍历全组的循环置换。它保持均匀分布，保持总和，恰在大小至少二的组内给第一项一个属于 $V$ 的非零位移。非空目标至多 $\binom N2$ 个。对均匀的 $X$ 和 $D_V=V\setminus\{0\}$ 用 [2076](2076_subpower_integer_representations_from_sum_preserving_exchanges.md#main)。$\square$

<a id="holes"></a>

## 2　任取缺项

对每个给定方向 $V_i=\mathbb R v_i$，能从 $P$ 中取一族互不交的块，合计至少 $\delta N$ 个点。每块形如
$$
         \{p_B+t v_i:t\in T_B\},\qquad
     T_B\subseteq C_i\subset\mathbb R,\qquad |T_B|\ge q\ge2,
                \qquad |C_i|\le A q,
$$
其中 $0<\delta\le1,\ A\ge1$。起点以及缺哪些项按块任选。不同方向可用完全不同的数，允许使用同一直线上的几个不交块。

**推论。** (1) 可取
$$
                     \eta=\frac{\delta^2}{4A^2}.                       \tag{2}
$$
因此固定 $A,\delta$ 和任意 $a$，当 $N\le q^a$ 时，列数为 $q^{o(1)}$。不需要 [1981](1981_discarding_irregular_real_summands_by_subwords_and_common_times.md#main) 的短和分解假设。

事实上记 $c_{tu}$ 为同时含时刻 $t,u$ 的块数。若两个样本各在一块，分别使用 $t,u$，这两块都含这两个时刻，则可以对换。样本所属的块及各自时刻唯一，故
$$
     N^2p(V_i)\ \ge\ \sum_{t\ne u}c_{tu}^2
            \ \ge\ \frac{(\sum_B |T_B|(|T_B|-1))^2}
                          {|C_i|(|C_i|-1)}
            \ \ge\ \frac{\delta^2 N^2(q-1)^2}{A^2q^2}.
$$
这也直接证明了 (2)。每块若对同一时刻表采用反向顺序，可以先把 $-C_i$ 合入，至多使 $A$ 加倍。

<a id="net"></a>

## 3　一般凸集问题中的一类构造

在 $P$ 上给任意平面像。考虑一族凸集，每个成员包含至少 $k$ 个标号的像，其源点在同一条实直线上，该线的方向 $V$ 满足 $p(V)\ge\eta$。这些像沿源直线的仿射参数由一条 $C^2$ 半代数参数曲线给出，描述复杂度至多固定的 $D$。不同查询可选不同曲线。在每个标号 $p$ 处，存在一份共用的线性映射 $L_p$ 和齐次二次映射 $Q_p$，曲线以源速度 $v$ 经过该标号时，平面速度和加速度为 $L_p v,Q_p(v)$。不要求不同点共用两映射。

**定理 2。** 记 $R=N/k\ge2$。上述凸集有实际横截集，大小至多
$$
             \boxed{\quad R\,\exp\left(O_D\left(
                             \sqrt{\frac{\ln(2R)}{\eta}}\right)\right).\quad}   \tag{3}
$$
因此固定 $\eta>0$，甚至只要 $\eta\ln R\to\infty$，这些见证就不能给出任何固定的超线性幂次。$q$ 与 $k$ 无须相等，作见证的行不必是第 2 节计数用的块。

**证明。** 若 $N\le 2R^2$，把 (1) 的表作为矩阵 $U$ 的 $s$ 个列。任一所用方向有非零代表 $Uw$，其中 $w\in\{-1,0,1\}^s$。在图像 $y=g(x)$ 横向速度非零处，
$$
       g''(x_p)=\frac{\det(L_p Uw,Q_p(Uw))}{((L_p Uw)_x)^3}.
$$
换参倍率完全消掉。分子和分母开立方后的底数分别是 $O(s^3)$ 项和 $s$ 项的有界整数向量与实系数的内积。由 [1824 第 3 节](1824_projective_tangents_of_bounded_height_on_curves_in_arbitrary_dimension.md#main) 的分段计数，非零绝对值的二进档合计至多 $O((s+1)^4\log(2s+2))$。对每个标号预列这些档。

若 $N>2R^2$，则 $k^2>2N$。计全部含至少 $k$ 个源点的实直线，设条数为 $m$，总关联为 $I$。两条不同线至多共一点，故 $I^2\le N(I+m^2)$，而 $m\le I/k$，从而 $I\le2N$。逐标号只为经过它的这些方向列档，平均表长至多二。

按半代数单调分段，每个见证可分成 $O_D(1)$ 段，每段为共线、孤立标号或横向速度与图像二阶导数均不消失的图像。选标号最多的一段，门槛只损失固定因子。用 [1823 式 (3)](1823_piercing_by_a_short_list_of_second_derivative_scales_at_each_site.md#main) 在两个情形分别求网，代入 (1) 得 (3)。$\square$

这里未证明任意长直线族都允许这样的交换。若每一条线都单独使用方向和时刻，$p(V)$ 可以很小。平面任意凸集也未必有第 3 节的曲线见证。

---

<a id="english"></a>

# Compressing directions with arbitrary real time sets by checking sums of two samples

## 1　A condition without time tables

Let $P$ consist of $N\ge2$ distinct points in an arbitrary real vector space. A direction is a one-dimensional real linear subspace. Put
$$
  p(V)=\frac1{N^2}\#\{(x,y)\in P^2:
     \exists\,0\ne u\in V,\ x+u\in P,\ y-u\in P\}.
$$
Count ordered input pairs, each once regardless of the number of displacements. Fix $0<\eta\le1$ and put $h=\log_2 N$.

**Theorem 1.** There is a common list of vectors $B$ with
$$
      |B|\ll (1+h)^3\eta^{-1}\,2^{2\sqrt{h/\eta}},\qquad
      p(V)\ge\eta\ \Longrightarrow\
               \left(V\setminus\{0\}\right)\cap[B]_\pm\ne\varnothing .    \tag{1}
$$
The coefficients in $[B]_\pm$ are in $\{-1,0,1\}$. Each entry is a point difference or a difference of two point differences.

**Proof.** For each direction partition $P^2$ by $(x+y,x+V)$. Take a cyclic permutation on each class. It preserves uniform measure and the total, and moves the first coordinate by a nonzero element of $V$ precisely on nonsingleton classes. There are at most $\binom N2$ relevant directions. Apply [2076](2076_subpower_integer_representations_from_sum_preserving_exchanges.md#english) to uniform $X$ and $D_V=V\setminus\{0\}$. $\square$

## 2　Arbitrary omissions

Suppose each specified direction $V_i=\mathbb R v_i$ admits disjoint blocks in $P$ covering at least $\delta N$ points, of the form
$$
         \{p_B+t v_i:t\in T_B\},\qquad
     T_B\subseteq C_i\subset\mathbb R,\qquad |T_B|\ge q\ge2,
                \qquad |C_i|\le A q,
$$
with $0<\delta\le1,\ A\ge1$. Origins and omissions may vary by block. Different directions have unrelated time tables. Several disjoint blocks may lie on the same line.

**Corollary.** In (1) one can take
$$
                      \eta=\frac{\delta^2}{4A^2}.                      \tag{2}
$$
For fixed $A,\delta$ and $a$, the number of columns is $q^{o(1)}$ if $N\le q^a$. This removes the short sum decomposition assumption of [1981](1981_discarding_irregular_real_summands_by_subwords_and_common_times.md#english) in this range.

Indeed let $c_{tu}$ count the blocks containing both times $t,u$. If the two sample points have times $t,u$ and both blocks admit both times, exchange the times. Membership and time are unique within the disjoint family, so
$$
     N^2p(V_i)\ \ge\ \sum_{t\ne u}c_{tu}^2
            \ \ge\ \frac{(\sum_B |T_B|(|T_B|-1))^2}
                          {|C_i|(|C_i|-1)}
            \ \ge\ \frac{\delta^2 N^2(q-1)^2}{A^2q^2}.
$$
This gives (2). A choice between two orientations per block can be accommodated by including $-C_i$ in the table, at most doubling $A$.

## 3　A class of constructions for planar weak nets

Assign arbitrary planar images to $P$. Consider convex sets each containing images of at least $k$ labels on a common source line whose direction $V$ satisfies $p(V)\ge\eta$. Along an affine parameter of the source line the images are given by a $C^2$ semialgebraic parametrized curve of fixed description complexity at most $D$. The curve may depend on the query. At every label $p$ there are a common linear map $L_p$ and a homogeneous quadratic map $Q_p$ giving the planar velocity and acceleration as $L_p v,Q_p(v)$ at source velocity $v$. These maps may vary with the label.

**Theorem 2.** Set $R=N/k\ge2$. The convex sets above admit an actual transversal of size at most
$$
             \boxed{\quad R\,\exp\left(O_D\left(
                             \sqrt{\frac{\ln(2R)}{\eta}}\right)\right).\quad}   \tag{3}
$$
Hence no fixed superlinear power can arise with fixed $\eta>0$, or even with $\eta\ln R\to\infty$. The parameters $q,k$ may differ. The witness rows need not be the blocks used for counting in Section 2.

**Proof.** For $N\le2R^2$, make the list in (1) the $s$ columns of a matrix $U$. Every direction has a nonzero representative $Uw$, where $w\in\{-1,0,1\}^s$. On a graph $y=g(x)$ at nonzero horizontal velocity,
$$
       g''(x_p)=\frac{\det(L_p Uw,Q_p(Uw))}{((L_p Uw)_x)^3}.
$$
The parameter scale cancels. The numerator and the base in the denominator are real linear forms in bounded integers of lengths $O(s^3)$ and $s$, respectively. By the interval count of [1824, Section 3](1824_projective_tangents_of_bounded_height_on_curves_in_arbitrary_dimension.md#english), at each label there are at most $O((s+1)^4\log(2s+2))$ dyadic bins for the nonzero absolute values. Preselect these bins at each label.

If $N>2R^2$, then $k^2>2N$. Count all real lines containing at least $k$ source points. For $m$ lines with $I$ incidences, two distinct lines share at most one point, so $I^2\le N(I+m^2)$. As $m\le I/k$, we have $I\le2N$. Listing only these directions at each incident label gives average list length at most two.

By semialgebraic monotonicity each witness splits into $O_D(1)$ pieces, each collinear, a singleton, or a graph with nonvanishing horizontal velocity and second derivative. Keep the piece of largest occupancy, changing the threshold by a constant factor. Apply [1823, (3)](1823_piercing_by_a_short_list_of_second_derivative_scales_at_each_site.md#english) in the two cases and substitute (1) to get (3). $\square$

The exchange hypothesis has not been derived for arbitrary rich line families. For lines using private directions and times, $p(V)$ can be small. General convex sets need not have the curve witnesses of Section 3.
