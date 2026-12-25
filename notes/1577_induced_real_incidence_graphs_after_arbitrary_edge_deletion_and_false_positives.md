# 1577　逐条删掉真关联、另加假关联后，所有固定实点与超平面关联图仍能出现

2026-12-25 UTC · 手册第 2 问 · [实旗的密度引理](1576_polynomial_recurrence_of_real_point_hyperplane_flags_in_finite_sets.md#main) · [矩形限制](1573_sign_rank_stabilizes_on_every_subtable_with_many_incidences.md#main) · [English proof](#english)

<a id="main"></a>
## 1　直接删边

行 $(a,b)$ 与列 $(x,y)$ 的合法范围分别为 $[M]_0^s\times[M]_0$ 与 $[M]_0^s\times[(s+1)M]_0$。真关联是 $y=b+\lfloor a\cdot x/M\rfloor$。

**定理。** 固定 $s\ge1$、$\delta>0$ 和任一有限的 $\mathbb R^{s+1}$ 中点与超平面的关联图 $F$。存在 $\epsilon,\rho>0$，使充分大的 $M$ 上任一满足下述条件的图都含有 $F$ 的保侧诱导副本。

* 真关联任意保留至少 $\delta M^{2s+1}$ 条。
* 真关联以外任意添加至多 $\epsilon M^{2s+2}$ 条。

副本中的边都是真关联，非边的取整误差绝对值都至少为 $\rho M$。若 $F$ 两侧各有至少两个不同元素，则可以得到 $\Omega(M^{2s+3})$ 个不同的带标号副本。常数可以依赖 $F,\delta,s$。对齐次下界，更一般的计数见英文证明末节。

## 2　两个尺度的分工

先用[有限密度引理](1576_polynomial_recurrence_of_real_point_hyperplane_flags_in_finite_sets.md#main)让整批关联带上同一个进位数。把所有目标列的高度都加上这个数，就能同时校正每条真关联。非零的竖向残差只受有界取整误差影响，可以保持在与 $M$ 同阶的距离上。

还有一个自由缩放量。固定一个假关联，它至多挡住长度为 $O(1/M)$ 的缩放参数区间，再加上锚点被唯一确定的限制，整个资料表可以容许小常数比例的假关联。这一步保证了诱导副本。

这里强制出现的是**精确共面**的图样。[任意删行删列](1572_reciprocal_scales_and_finite_patterns_in_arbitrary_subtables_of_rounded_hyperplanes.md#main)时能强制出现一般的有限带图样，容许保留的比例也可以随 $M$ 下降。两条结论的假设和所保留的图样不同。

<a id="english"></a>
# Induced real incidence graphs in thinned rounded hyperplanes

**Abstract.** Keep an arbitrary positive fraction of the incidences of the rounded hyperplane table and add an arbitrary sufficiently small fraction of the whole table as false positives. The resulting graph contains each prescribed finite point-hyperplane incidence graph in the same real dimension as an induced subgraph. All edges of the copy are genuine and its nonedges have residuals of order the grid size. The argument combines recurrence of incident flags, a common integer correction, and an independent real dilation.

## 1. Statement

Use the integer rows $(a,b)\in[M]_0^s\times[M]_0$ and columns $(x,y)\in[M]_0^s\times[(s+1)M]_0$ for fixed $s\ge1$. Write
$$
    e(a,b,x,y)=y-b-\lfloor a\cdot x/M\rfloor,\quad T=M^{2s+1}.
$$
There are exactly $T$ genuine edges, those with $e=0$.

**Theorem 1.** Fix $0<\delta\le1$ and the incidence graph $F$ of a finite set of distinct points and a finite set of distinct affine hyperplanes in $\mathbb R^{s+1}$. For some $\epsilon,\rho>0$ depending only on the fixed data the following holds for all sufficiently large $M$. Let $G$ keep any $\delta T$ or more genuine edges and add at most $\epsilon MT$ other edges. Then $G$ contains a side-preserving induced copy of $F$. Each edge in the copy is genuine, and every nonedge has $|e|\ge\rho M$.

When $F$ has at least two vertices on each side, the number of distinct labeled copies with these properties is $\Omega(M^{2s+3})$. No rationality assumption on $F$ is needed.

## 2. Flags and the choice of scales

By a choice of coordinates take all hyperplanes nonvertical. Add auxiliary vertices if necessary so every vertex is incident to another. Restrict the final copy back to the prescribed vertices. Use the flag set of this enlarged configuration in [Note 1576, Lemma 1](1576_polynomial_recurrence_of_real_point_hyperplane_flags_in_finite_sets.md#english). We specify the density for the lemma below. Let $W$ be its finite set, and preselect one copy for each successful subset. Thus all transformed row and column lists come from a fixed finite collection. Write $(A,B)$ for their row coordinates and $(X,Y)$ for their column coordinates, so $Y=B+A\cdot X$ on a flag.

Take $P$ in a small closed box of matrices about $\lambda I_s$ with nonempty interior, all invertible, and
$$
        h\in[\lambda^2,2\lambda^2],\qquad Q=h P^{-\mathsf T}.
$$
The box may be taken to be $\lambda$ times a fixed sufficiently small box about $I_s$. Choose $\lambda>0$ so small that for all flags of $W$ and all parameter choices
$$
               |P A|_\infty,\ |Q X|_\infty,\ |hB|,\ |hY|\le1.
$$
Although this scale depends on $W$, the following counting and rounding constants do not.

Put $C=3s+5$. The anchors $a_0,x_0\in\mathbb Z^s$, $b_0\in\mathbb Z$ range independently in $[-CM,CM]$ in every coordinate. For the separate endpoints set
$$
 \begin{aligned}
 a&=a_0+\lfloor MP A\rfloor,&
 x&=x_0+\lfloor MQ X\rfloor,\\
 b&=b_0+\lfloor Mh B-(a-a_0)\cdot x_0/M\rfloor,&
 y^*&=b_0+\lfloor Mh Y+a_0\cdot x/M\rfloor .
 \end{aligned}                                                     \tag{1}
$$
Vector floors are coordinatewise. On every pair of endpoints,
$$
        \left|e(a,b,x,y^*)-Mh(Y-B-A\cdot X)\right|\le C.            \tag{2}
$$
In fact before the three scalar floor errors, the cross term is $-(a-a_0)\cdot(x-x_0)/M$. Since $P^{\mathsf T}Q=hI_s$, the two vector floors change the dot product divided by $M$ by at most $2s+s/M$.

## 3. A single correction for all flags

Choose the anchors uniformly. At a flag of $W$ retain it when the computed $a,b,x$ are in range and their genuine edge belongs to $G$. Color each retained flag by
$$
                    k=b+\lfloor a\cdot x/M\rfloor-y^*.
$$
There are at most $2C+1$ possible colors by (2). The test of retention does not involve any provisional height constraint on $y^*$.

For each fixed flag and $P,h$, every retained genuine edge has exactly one inverse anchor. Indeed its $a,x$ determine $a_0,x_0$ and then $b$ determines $b_0$ by (1). These anchors are in range, since $|a_0|_\infty,|x_0|_\infty\le2M$ and $|b_0|\le(2s+3)M$. Thus the expected retained fraction of $W$ is at least
$$
                     p=\delta/(2C+1)^{2s+1}.
$$
With probability at least $p/2$, at least a fraction $p/2$ is retained. Use the flag lemma with density $p/(2(2C+1))$, which depends only on $s,\delta$. On this event choose the largest color class and use its preselected copy. All decisions can use fixed orders to resolve ties.

For every column of the copy put $y=y^*+k$ with this common $k$. On all its incident pairs the height is now exactly the retained genuine height. Every vertex has a flag, so all indices are legal. Within each transformed list the endpoint maps are injective for large $M$. For rows, different $A$ yield different $a$ by uniform invertibility on a compact parameter box and finiteness of the lists. Equal $A$ with different $B$ yield different $b$. The column argument is the same. The common correction preserves distinctness.

For each nonincident pair of the chosen template, $\Delta=Y-B-A\cdot X$ is nonzero by (1) of Note 1576. There are only finitely many such residuals. By (2),
$$
                             |e-Mh\Delta|\le 2C.                    \tag{3}
$$
This gives the claimed lower bound $\rho M$ for every nonedge, before considering false positives.

## 4. Avoiding all false positives at once

Choose $h$ uniformly in its interval, independently of the anchors. Fix a specific false positive, one template, and one of its nonincident pairs. Its fixed integer value $e$ confines $h$ by (3) to an interval of length at most $4C/(M|\Delta|)$. At each $h$ and $P$, the three given indices $a,b,x$ determine at most one anchor. Thus the probability of using the specified false positive at this pair is at most $C_F/(MT)$, with constants allowed to depend on $s,\delta$ and the finite construction. This is an unconditional bound, even though the choice of template uses the anchors.

Sum over the fixed number of templates and their nonincident pairs, and then over the at most $\epsilon MT$ false positives. By choosing $\epsilon$ small the loss is at most $p/4$. The success probability is at least $p/4$ for every $P$. This proves the existence assertion.

## 5. Counting distinct copies

For the count we may first make a generic real projective change of coordinates. For each pair of distinct original hyperplanes their projective intersection has codimension two. Choose the hyperplane at infinity to contain none of these intersections and none of the given points. Choose a vertical direction parallel to none of the hyperplanes or point differences. All slopes are now distinct and so are all horizontal point projections. Formula (1) of Note 1576 preserves these distinctions.

Suppose the differences of the original row slopes span a space of dimension $q\ge1$ and at least two original points are present. Choose $P$ uniformly in its box as well. For a fixed labeled image of the original vertices and a fixed template, the differences of the row indices determine $P$ on $q$ fixed independent vectors to within $O(1/M)$, by (1). This has probability $O(M^{-sq})$ by linear change of coordinates in matrix space. For any such $P$, one nonzero horizontal column difference determines $h$ to within $O(1/M)$ since $Q=hP^{-\mathsf T}$. Finally $a,b,x$ from one row and one column determine the anchors, at cost $O(T^{-1})$ in probability. All these bounds are uniform over the finitely many templates.

Consequently each labeled image has probability at most $O(1/(T M^{sq+1}))$. Constant success probability gives at least $\Omega(M^{2s+2+sq})$ distinct images. This implies the stated bound and also gives $\Omega(M^{2s+2+s^2})$ when the slope differences span all $s$ coordinates. $\square$
