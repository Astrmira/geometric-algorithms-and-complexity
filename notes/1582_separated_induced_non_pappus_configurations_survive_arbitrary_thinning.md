# 1582　任意删选后仍有大量非帕普斯构型，非边能离开取整带达平方根尺度

2026-12-25 UTC · 手册第 2 问 · [实关联图](1577_induced_real_incidence_graphs_after_arbitrary_edge_deletion_and_false_positives.md#main) · [近似实现的装填下界](1579_a_packing_bound_for_induced_copies_from_all_near_incidence_configurations.md#main) · [English proof](#english)

<a id="main"></a>
## 1　超出实关联图

平面帕普斯构型有九点九线。两条底线各有三点 $A,B,C$ 和 $a,b,c$，另有
$$
       X=Ab\cap Ba,\qquad Y=Ac\cap Ca,\qquad Z=Bc\cap Cb.
$$
把最后一条线 $YZ$ 与 $X$ 的关联从图中删掉，其余关联和非关联保持不变，所得二分图记作 $F$。帕普斯定理排除了它的精确实点线诱导实现。

**定理。** 取 $s=1$。固定 $\delta>0$，有正常数 $c,\epsilon$，使充分大的 $M$ 上，对任意 $1\le L\le\sqrt M$，即使逐条删选至只剩 $\delta M^3$ 条真关联，再任意添加不超过 $\epsilon L M^3$ 条假关联，仍有至少
$$
                        c M^{10}\big(1+\log(M/L^2)\big)
$$
个带标号的 $F$ 的诱导副本。其边均为真关联，每条非边的竖直取整误差绝对值至少为 $cL$。

因此逐条删选后强制出现的图样严格超过了精确实点线关联图。这里让两个本应相交的条件接近平行。沿一条线移动距离 $v$，在另一条线上只产生 $O(tv)$ 的误差，其中 $t$ 是两条底线上各自一对点的距离尺度。取 $tv\asymp M^{-1}$，非边仍可分离到 $\min(t,v)$。在所有可行尺度上相加得到对数项。

<a id="english"></a>
# Separated induced non-Pappus configurations after arbitrary thinning

**Abstract.** The non-Pappus graph cannot be an induced incidence graph of distinct real points and lines. It is nevertheless forced in every positive-density thinning of the rounded line table, with nonedges as far as the square root of the grid size from the incidence band. We count the copies obtained by varying a projective frame and two complementary small parameters.

## 1. A graph forbidden for exact incidences

On nine labeled points take the eight triples
$$
       ABC,\quad abc,\quad AbX,\quad BaX,\quad AcY,\quad CaY,
                  \quad BcZ,\quad CbZ
$$
and the pair $YZ$. These nine sets are the exact neighborhoods of the line vertices of $F$. An induced realization by distinct real points and lines is impossible by [Pappus's theorem, for example Oxley, Theorem 6.1.11](https://www.math.ens.psl.eu/~benoist/refs/Oxley.pdf#page=179). The last line would contain $X$ as well.

Use integer rows $(a',b')\in[M]_0^2$ and columns $(x,y)\in[M]_0\times[2M]_0$. Put $e=y-b'-\lfloor a'x/M\rfloor$.

**Theorem 1.** Fix $0<\delta\le1$. There are $c,\epsilon>0$ such that, for sufficiently large $M$ and all $1\le L\le\sqrt M$, the following holds. Retain at least $\delta M^3$ arbitrary edges with $e=0$ and add at most $\epsilon L M^3$ arbitrary edges with $e\ne0$. The resulting graph contains at least
$$
                        c M^{10}\big(1+\log(M/L^2)\big)              \tag{1}
$$
labeled induced copies of $F$ whose edges have $e=0$ and whose nonedges have $|e|\ge c L$.

## 2. Almost parallel lines

Start with
$$
   A=(0,0),\quad B=(0,t),\quad C=(0,1),\qquad
   a=(1,0),\quad b=(1,wt),\quad c=(1,1)
$$
where $w$ varies in a fixed small closed interval about $2$ of positive length. Use the six connecting lines given by their endpoint pairs. Define
$$
 \begin{aligned}
 X_0&=(1/(1+w),wt/(1+w)),&
 X&=X_0+(v,wtv),\\
 Y&=(1/2,1/2),&
 Z&=\left({1-t\over 2-(1+w)t},{1-wt^2\over 2-(1+w)t}\right).
 \end{aligned}                                                     \tag{2}
$$
Use the last line through $Y$ of slope
$$
                          m={1+w-2wt\over w-1}.
$$
It contains $X_0$ and $Z$. Here $t,v$ vary independently in $(0,c_0]$ for a sufficiently small absolute $c_0$. Every prescribed edge is exact apart from $X$ on $Ba$, whose vertical residual is $(1+w)tv$. On the last line the residual at $X$ is $(wt-m)v$.

All nonedges have distance at least $c_1\min(t,v)$ from incidence, using unit normals. Here are the checks at the limiting coincidences. On the base lines the other points stay a fixed distance away. On $Ab,Ba$ the unintended base points at the corresponding ends miss by $t$ or $wt$. On $Ac,Ca,Bc,Cb$ the unintended nearby base points again miss by $t$ or $wt$. At $Y$ the residuals on $Bc,Cb$ have magnitudes $t/2,wt/2$. At $Z$ the residuals on $Ac,Ca$ have magnitudes $t(1-Z_x),wtZ_x$. On the last line the only vanishing nonedge residual is the one at $X$ already computed. All other nonedge separations follow from the nonzero limits at $t=v=0$. Distinct points are at least $c_1 t$ apart, since $|Z_x-1/2|\asymp t$. The pairs of lines that merge are $Ab,Ba$, $Ac,Bc$ and $Ca,Cb$. Each has coefficient separation of order $t$ in slope and intercept coordinates.

## 3. Varying the frame

Apply the shear $(x,y)\mapsto(x+y/4,y)$, making every line nonvertical, and then a projective transformation in a sufficiently small closed neighborhood of the identity. In this compact region all normalized point coordinates and line slopes and intercepts are bounded. Point and line distances change by factors bounded above and below, as do absolute incidence residuals. For the latter assertion, the homogeneous pairing is unchanged before normalizing the point and line, and all normalizing denominators are bounded away from zero. The vertical lines before the shear use the horizontal residual.

Use as eight parameters the two coordinates of each image of $A,a,C,c$. They range independently over a fixed small box since four ordered points in general position give a projective frame. The transforming matrix and its inverse, in fixed local charts, depend smoothly on these eight coordinates. For instance take three homogeneous representatives as a basis and rescale its columns using the coordinates of the fourth. All coordinates used for rescaling are nonzero.

The full map from these eight parameters and $w,t,v$ to the labeled list of points and lines is uniformly bi-Lipschitz. For the inverse, undo the projective map and shear using the frame. Recover $t$ from $B$, and recover $w$ from the last slope by
$$
                           w={m+1\over m-1+2t}.
$$
Finally $v=X_x-1/(1+w)$. No division by a small separation is needed. These formulas and (2) have bounded derivatives on the chosen compact sets.

## 4. Packing the parameters

Take $u$ running through $L/M$ times successive powers of four up to $1/L$. For each $u$ allow
$$
                    u\le t\le 2u,\qquad
                    {1\over Mu}\le v\le {2\over Mu}.                \tag{3}
$$
First take $L$ above a sufficiently large fixed constant $L_0$. This ensures $t,v\le c_0$. We have $tv\le4/M$ and $\min(t,v)\ge L/M$. After the bounded coordinate changes all edge errors are at most $K/M$ for fixed $K$, every nonedge residual has magnitude at least $c_2 L/M$, and same-side separations are at least $c_2 L/M$. We may take $0<c_2\le1$.

The union of these disjoint parameter boxes has eleven-dimensional volume of order $(1+\log(M/L^2))/M$. By the uniform inverse Lipschitz bound, packing it at a sufficiently large constant times $1/M$ gives at least a constant times the quantity in (1) in distinct lists separated by $1/M$. Use [Note 1579, Theorem 1](1579_a_packing_bound_for_induced_copies_from_all_near_incidence_configurations.md#english) with separation parameter $c_2 L$ and increase $L_0$ if necessary. This proves (1) for $L\ge L_0$. When $L<L_0$, use the result at $L_0$. Its allowed error budget and nonedge separation are stronger, and its count is comparable for large $M$. $\square$

The construction supplies a lower bound over one family of degenerations. It does not assert a global upper bound on the number of copies or on their possible separation.
