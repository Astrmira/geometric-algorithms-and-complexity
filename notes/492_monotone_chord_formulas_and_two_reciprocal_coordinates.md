# 492　两组倒数坐标的调和平均，精确恢复弦高

2026-12-18 · [English proof](#english) · [秩区间](488_chord_records_from_rank_intervals_for_a_common_convex_bend.md#rank) · [近似式](489_product_estimates_for_chord_gaps_by_one_or_two_rank_trees.md#main) · [齐次二次分类](493_planar_homogeneous_quadratics_on_arbitrary_collinear_subsets.md#main)

<a id="main"></a>

## 1　分别单调的精确公式

仍给 $n$ 个标号、像点 $Z_u$ 和指定的 $k$ 元查询，记 $R=n/k,\ L=\log(2R)$。给固定 $b$ 个全表实值函数 $A_1,\ldots,A_b$。在标号 $u$ 处预定一条经过 $Z_u$ 的直线，方向向量为 $e_u\ne0$，以及一个对 $2b$ 项非负输入分别不减的非负函数 $f_u$，要求 $f_u(0,\ldots,0)=0$。允许预定常数份这样的选择。

假设每个查询可选出至少 $\theta k$ 项的有序子表 $T$，其中 $0<\theta\le1$ 固定。在 $T$ 上各函数沿同一参数严格单调，可分别反向，相同参数有相同的函数值和像点。对于 $i\le u\le j$，以
$$
 d_l^- = |A_l(i)-A_l(u)|,\qquad d_l^+=|A_l(j)-A_l(u)|
$$
为输入，要求
$$
              Z_u+\sigma_u f_u((d_l^-,d_l^+)_{l=1}^b)e_u
                             \ \in\ [Z_i,Z_j].                     \tag{1}
$$
在当前查询内，每项 $u$ 可选不同的预定公式和符号 $\sigma_u=\pm1$，但同一个 $u$ 对所有包围它的端点都用同一选择。$i=u$ 或 $u=j$ 也要满足 (1)。

**引理 1。** 这些凸包有大小至多 $O_{b,\theta}(RL^{b+2})$ 的横截集，常数也可依赖备选公式数。

**证明。** 每个函数用两种正负排序的 [488 秩树](488_chord_records_from_rank_intervals_for_a_common_convex_bend.md#ties)，末层容量取至多 $\theta k/(10b)$，小 $k$ 直接取全表。对每个 $u$ 及每套符号和路径节点，用它到每个节点最小、最大键的距离依次代替 $d_l^-,d_l^+$，把 (1) 的点按两种符号和各预定公式放入记录。总数 $O(nL^b)$。

在一份查询的 $T$ 中按各键全跨度作规范分解。删去两端叶子的残余后，沿公共次序至多有 $O_b(L)$ 个完整共同段，合计至少 $\theta k/2$ 项。取最大一段 $G$。在这一段中，每项使用的各节点距离均在以 $G$ 两端计算的距离与以 $T$ 两端计算的距离之间。分别单调给出同一条过 $Z_u$ 的直线上的夹逼，故该记录在两条端点弦上相应两点之间。所有这样的记录都在 $G,T$ 的四个端点像的凸包中。这个凸包是查询子集。对记录表作四点凸包强网，门槛为 $c k/L$，得证。$\square$

<a id="squares"></a>

## 2　逐坐标平方无需小参数

取 $F(x,y)=(x^2,y^2)$，查询为原平面任意共线 $k$ 元子集的像凸包。则横截数为
$$
                              \boxed{O(RL^4)} .                    \tag{2}
$$
按四个开象限和两条轴分开。某一部分至少有 $k/6$ 项。轴的像用线段处理，象限反射到 $x,y>0$。在像平面使用射影变换
$$
        (X,Y)\longmapsto (Y/X,1/X),\qquad X>0 .
$$
它和逆变换均在相应开半平面内保持线段和凸包。只需保留落在实际查询内的刺点，故总可反变换。

在不经过原点的输入直线上，以 $t=y/x$ 为参数，有
$$
      A=1/x=at+b,\qquad B=1/y=a+b/t,\qquad
                          Z=(t^2,(at+b)^2).
$$
这里 $a,b$ 为直线的两个系数，因直线可写成 $ay+bx=1$。若 $ab=0$ 或原线经过原点，像共线，直接用线段网。其余情形 $A,B$ 严格单调。

<a id="formula"></a>

## 3　分母通过对换端点消去

取 $t_i<t_u<t_j$。在横坐标 $t_u^2$ 处，外弦比 $Z_u$ 高出的有符号距离为
$$
            E=-2ab\frac{(t_u-t_i)(t_j-t_u)}{t_i+t_j}.              \tag{3}
$$
这是因为纵坐标的非仿射部分为 $2ab t$，按横坐标 $t^2$ 作内插后 $t$ 的偏差为 $-(t_u-t_i)(t_j-t_u)/(t_i+t_j)$。令
$$
     P=|A_u-A_i|\,|B_j-B_u|,\qquad
     Q=|B_u-B_i|\,|A_j-A_u|.
$$
代入 $A,B$，有
$$
 P=\frac{|ab|(t_u-t_i)(t_j-t_u)}{t_u t_j},\qquad
 Q=\frac{|ab|(t_u-t_i)(t_j-t_u)}{t_i t_u},
 \qquad \boxed{|E|=2t_u\,\frac{P Q}{P+Q}} .                       \tag{4}
$$
分母为零时规定值为零。最后一式对四个距离分别不减，$t_u$ 是当前标号已知量，符号沿同一行固定。现在可用引理 1 的两份秩树。在间距比任意大时，内外两弦的位移之比可以任意接近一，(4) 仍是精确夹逼。$\square$

<a id="english"></a>

## English proof

Let $R=n/k$, $L=\log(2R)$ for $n$ labels with image points $Z_u$ and prescribed $k$-subsets. Fix $b$ scalar keys $A_l$ on the labels. At each label allow a bounded number of predetermined nonzero directions $e_u$ and nonnegative functions $f_u$ of $2b$ nonnegative arguments, coordinatewise nondecreasing and zero at the origin. Suppose every query has a subtable $T$ of size at least $\theta k$ for fixed $\theta>0$, ordered by a parameter in which all keys are strictly monotone with either orientation. Ties have identical keys and images. At each $u$ there is a choice of formula, direction and sign for this query such that, for every $i\le u\le j$ in $T$, including equality,
$$
      Z_u+\sigma_u f_u\big((|A_l(i)-A_l(u)|,|A_l(j)-A_l(u)|)_l\big)e_u
                    \in[Z_i,Z_j].
$$
Then the hulls have a transversal of size $O(RL^{b+2})$ with constants depending on $b,\theta$ and the number of choices.

Use the two signed rank trees per key from [488](488_chord_records_from_rank_intervals_for_a_common_convex_bend.md#english) with leaf capacity at most $\theta k/(10b)$, taking all images for small $k$. At each label for every choice of signs and path nodes substitute the distances to the minimum and maximum keys of the respective nodes. Record the resulting points for all formulas and both displacement signs, $O(nL^b)$ records in total. In a query decompose the key spans of $T$ and drop partial leaves. At least $\theta k/2$ entries remain in $O_b(L)$ common runs. In a largest run $G$ each substituted distance lies between the corresponding distances for the endpoints of $G$ and of $T$. Monotonicity places each selected record between two chord points on the same line through $Z_u$. All belong to the hull of the four extreme images of $G,T$ inside the query. A four-point hull net at threshold $ck/L$ proves the assertion.

**Coordinate squares.** For $F(x,y)=(x^2,y^2)$ and all originally collinear $k$-subsets the bound is $O(RL^4)$. Split into the four open quadrants and the two axes, one of which contains at least $k/6$ labels. Axis images are collinear. Reflect the quadrant to $x,y>0$ and apply the projective chart $(X,Y)\mapsto(Y/X,1/X)$ to the image. It and its inverse preserve convex hulls on the two positive charts. Only piercing points in actual queries need to be retained.

A source line not through the origin has equation $ay+bx=1$. With $t=y/x$ we have $A=1/x=at+b$, $B=1/y=a+b/t$ and $Z=(t^2,(at+b)^2)$. Lines through the origin or with $ab=0$ give collinear images. Otherwise both keys are strictly monotone. For $t_i<t_u<t_j$ the vertical displacement to the chord is
$$
 E=-2ab\frac{(t_u-t_i)(t_j-t_u)}{t_i+t_j}
$$
by interpolating the cross term $2abt$ as a function of $t^2$. Put $P=|A_u-A_i||B_j-B_u|$ and $Q=|B_u-B_i||A_j-A_u|$. Their common numerator is $|ab|(t_u-t_i)(t_j-t_u)$ with denominators $t_ut_j$ and $t_it_u$ respectively. Thus
$$
                     |E|=2t_u\,\frac{PQ}{P+Q},
$$
taken as zero when the denominator vanishes. This is nondecreasing in all four distances and the sign along the line is fixed. Apply the lemma with two keys. Even for highly uneven spacings no multiplicative slack between inner and outer chords is required. $\square$
