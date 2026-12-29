# 1887　许多成对窄带不能同时接近装满，用另一条关联线投影

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [联合熵](1867_joint_entropy_at_polynomial_resolution_for_real_and_complex_embeddings.md#main) · [公共旗集](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#main) · [傅里叶估计](1888_frequency_bounds_for_smoothed_line_integrals_in_two_drawings.md#main) · [有限核验](../experiments/handbook_20261223/paired_strips_and_frequency_bands.py) · [English proof](#english)

<a id="main"></a>

## 1　记号与三个可用的分布条件

取 [1862](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#main) 和 [1867](1867_joint_entropy_at_polynomial_resolution_for_real_and_complex_embeddings.md#main) 中固定的旗集 $E_*$，**均匀**取一面旗 $(p,i)$，点、线边缘概率记作 $\mu,\nu$。去掉孤立标号。两侧各 $m^{3+o(1)}$ 个，度数均 $m^{1+o(1)}$。规模参数 $m$ 沿一列趋于无穷。点、线的每个标号质量均为 $m^{-3+o(1)}$。

考虑若干份同型画法，在 [1867](1867_joint_entropy_at_polynomial_resolution_for_real_and_complex_embeddings.md#main) 固定的点平衡标架下。底域取 $\mathbb F=\mathbb R$ 或 $\mathbb C$，$e$ 为其实维数。复型补入共轭后，要求所有不同份在 [1858 式 (1)](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#main) 的意义下对每个固定常数最终均不相容。实型只需原名单。每次只从名单中取一份或两份，允许随 $m$ 重选。所指定的点线关联在这些标架中有至多 $m^{-\omega(1)}$ 的误差，即比每个固定负幂都小。

两端的距离都用射影夹角正弦 $d$，线用单位 Hermite 法向表示。点到线的距离为单位代表的配对模。半径 $r$ 的普通格用极大分离网按序分配，直径至多 $2r$。下面三个条件足够。

* **大旗集上的熵。** 对任意 $m^{4-o(1)}$ 面旗的子集，仍在该子集均匀取旗。取一或两份画法，格半径 $m^{-a_h/e}$，$A=\sum_h a_h\le1$，各 $a_h\ge0$。点格元组的熵为 $(2A+o(1))\log m$，给定线标号后为 $(A+o(1))\log m$。交换两侧同样成立。这由 1867 得到，给定一端，旗标盒和另一端的普通格在星上相互只交有界多个。[1861](1861_volume_and_transport_of_anisotropic_real_flag_boxes.md#main) 的水平分量尺度为 $r$，由给定的端点和关联条件控制另一个端点的法向分量。每个半径乘 $m^{o(1)}$ 不改变结论，因覆盖数只多 $m^{o(1)}$ 倍。
* **一份画法内的质量上界。** 只在本篇注明的合格标号、合格旗上使用。任意半径 $t\in[m^{-1/e},1]$ 的球在一端合格标号上的原边缘质量至多 $m^{o(1)}t^{2e}$。给定另一端的任一标号，沿其原条件概率只数合格旗，球的条件质量至多 $m^{o(1)}t^e$。可把下端放宽 $m^{o(1)}$ 倍。
* **邻居。** 每个更高一层的合格标号至少有 $9/10$ 的邻居在前一层合格且所用旗合格。

后两项可以逐份安排，见第 2 节。它们在不同画法中允许去掉不同的例外。

<a id="masks"></a>

## 2　逐份选择保留标号

对每份画法先选第零层合格标号及合格旗，所去边缘质量和旗质量均为 $o(1)$。确实对一个固定精度 $a$，若单格上界放宽 $m^\epsilon$ 倍后仍有不趋于零的总质量超标，只取超标旗，格数至多 $m^{2a-\epsilon}$，违反熵结论。对星上的上界，在每个给定标号处分别取超标格，每星至多 $m^{a-\epsilon}$ 个，用条件熵即可。甚至总质量 $m^{-o(1)}$ 也会矛盾。用有限精度网再对角选取，使 $\epsilon\downarrow0$，网距趋零，取并后去掉的总质量仍为 $o(1)$。球用相邻的较粗网覆盖。所有误差可对画法一致，否则重选违规的画法序列。这里从未对全表的画法取并。

每层只保留前层中满足第 1 节第三项的标号。给定前层损失，按原边缘度量，下一层额外损失至多为对侧损失与不合格旗质量之和的十倍。故可取 $k_m\to\infty$ 充分慢，使第 $k_m$ 层在每份中仍保有 $1-o(1)$ 的质量。取任意两份的第 $j+1$ 层合格标号的交，每个标号仍有至少 $4/5$ 的邻居同时在两份的第 $j$ 层合格，且相应旗同时合格。

<a id="strips"></a>

## 3　成对带的个数

固定两份，写上标 $1,2$。设 $\rho$ 为原点边缘限制到某批两份均在第一层合格的点，亦可进一步减小权重。令
$$
                 0<a<1/2,\qquad R=m^a,\qquad r=m^{-a/e+o(1)} .
$$
在两个线平面的乘积中，用最大距离取一个 $r$ 分离集 $W$。设对每个 $w=(l_1,l_2)\in W$，
$$
      q_w=\rho\{p:d(p^h,l_h)\le r\,m^{o(1)}\ (h=1,2)\}
                                     \ge R^{-1}m^{-o(1)} .          \tag{1}
$$
这里和下文所有次幂因子在同一张表中一致。单份上界用 $O(r^{-e})$ 个球覆盖一条线，得到 $q_w\le R^{-1}m^{o(1)}$。

**定理。** 不能有 $|W|\ge R m^{-o(1)}$ 的序列。两侧对换后结论保持。特别地，对固定 $a$ 可以把带宽和分离尺度的指数误差以及 (1) 中的指数损失都放到某个充分小的正常数，仍有 $|W|\le m^{a-\kappa}$，其中 $\kappa>0$。最后的说法按给定序列理解，若不成立就可用对角选取回到 (1)。

### 3.1　每一坐标的重数

相距 $D$ 的两线的宽 $r m^{o(1)}$ 带的交，在一份的合格点上质量至多
$$
               m^{o(1)} R^{-1}\min(1,(r/D)^e).                     \tag{2}
$$
把点投到第一条线上，带交在该线沿交点的长度尺度为 $O(r/D)$，横向为 $O(r)$，这里容许原有的次幂因子。确切地说，第二个法向在第一条线上的投影长度为 $D$，归一化后在该射影直线上切出的零点就是交点。按半径 $r$ 的球覆盖即得 (2)，复直线的实维数为二。相同的覆盖数也给出射影平面中此带交的不变体积界。

任取第一坐标半径 $r$ 的球，落入其中的带对，其第一带都在一条稍加厚的带内。第二坐标任取一个 $r m^\eta$ 分离子族，$\eta>0$ 固定，大小 $s$。这些事件的质量和至少 $s R^{-1}m^{-o(1)}$，并的质量至多 $R^{-1}m^{o(1)}$，两两交的质量至多 $R^{-1}m^{-e\eta+o(1)}$。对重数作 Cauchy 得 $s\le m^{o(1)}$。用乘积分离性在第二坐标每只大球内再装至多 $O(m^{2e\eta})$ 个。令 $\eta$ 充分慢地趋零，第一坐标的 $r$ 球内至多有 $m^{o(1)}$ 项。对第二坐标也成立。于是对 $t\ge r$，
$$
             \#\{w\in W:l_h\in B_t\}\le m^{o(1)}(t/r)^{2e}
                          \qquad (h=1,2).                          \tag{3}
$$

### 3.2　用另一条线取交

写 $N=|W|$。对每个 $w$，计入 (1) 中的点及其同时合格的邻旗，只取两份中 $d(i^h,l_h)\ge m^{-o(1)}$ 的邻线 $i$。可以令这个截断趋零得适当快，使每个点仍有至少一半的邻旗可用。这里用星上的球上界和 $4/5$ 的邻居保证。保留的旗对每个 $w$ 都有至少 $R^{-1}m^{-o(1)}$ 的原概率。在这批旗上，点的两个坐标距
$$
                 F_i(w)=(i^1\cap l_1,\ i^2\cap l_2)
$$
分别至多 $r m^{o(1)}$。这是 (2) 的投影计算，包括比 $r$ 小任意固定幂的关联误差。给定 $i$，对每个 $w$ 的旗条件概率至多 $R^{-1}m^{o(1)}$，用任一份的星界即可。

将这些条件概率按 $w$ 相加得 $L_i$。故可限于一批原边缘质量至少 $m^{-o(1)}$ 的 $i$，每个都有 $L_i\ge(N/R)m^{-o(1)}$。还可限制到每个成对普通 $r$ 格内这批线的质量至多 $R^{-4}m^{o(1)}$。事实上在刚选的这批线上用全部邻旗，按第 1 节的大旗集熵条件，在其归一化概率下删掉超标格只损失 $o(1)$。这里用 $2a<1$。

固定 $w,w'$。对能同时取交的 $i$，若两个 $F_i$ 距离至多 $r m^{o(1)}$，则每份中的 $i^h$ 都经过 $l_h,l'_h$ 交点的 $O(r/d(l_h,l'_h))$ 邻域，容许次幂放大。某份中两条线相等时该份不加约束。这再用一次 (2) 的几何计算即可。按刚才的成对格上界，在所选线上的原概率至多
$$
                   m^{o(1)}\prod_{h=1}^2
                       \min(1,(r/d(l_h,l'_h))^e).                  \tag{4}
$$
固定 $w$ 对 $w'$ 求和，按两个坐标作 Cauchy。每个因子的平方和由 (3) 分壳至多 $m^{o(1)}$。因而仍可保留原质量 $m^{-o(1)}$ 的线，使每条线上的上述有序碰撞对至多 $N m^{o(1)}$。

### 3.3　碰撞和覆盖同时计费

在每条所选的 $i$ 上，将可取交的 $w$ 按 $F_i(w)$ 的成对普通格分组。组大小 $n_D$ 满足 $\sum_D n_D^2\le N m^{o(1)}$。用 $b_D$ 记点落在格 $D$ 的 $r m^{o(1)}$ 加厚内且旗同时合格的条件概率。则 $b_D\le R^{-1}m^{o(1)}$。用 $b_i$ 记所有非空组的这些事件的并概率。加厚格重叠至多 $m^{o(1)}$，故
$$
      (N/R)^2m^{-o(1)}\le L_i^2\le
           \Big(\sum_D n_D b_D\Big)^2
           \le \sum_D n_D^2\,\sum_D b_D^2
           \le (N/R)b_i\,m^{o(1)} .
$$
若 $N\ge R m^{-o(1)}$，则 $N\le R m^{o(1)}$，且每条所选线均有 $b_i\ge m^{-o(1)}$。取所覆盖的这些旗，得到 $m^{4-o(1)}$ 面旗。给定线，点的两个普通格至多有 $R m^{o(1)}$ 种，条件熵至多 $(a+o(1))\log m$。第 1 节要求它为 $(2a+o(1))\log m$，矛盾。$\square$

这里需要同一对画法在给定标号之后的熵。只用两边缘的联合熵，最后一步尚不能排除 $N$ 与 $R$ 同幂。

---

<a id="english"></a>
# Projecting paired strips onto another incident line

## 1. Three distribution properties

Take the fixed flag set $E_*$ of [Notes 1862](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#english) and [1867](1867_joint_entropy_at_polynomial_resolution_for_real_and_complex_embeddings.md#english). Use a **uniform** random flag $(p,i)$ there, with point and line marginals $\mu,\nu$. Discard isolated labels. Each side has $m^{3+o(1)}$ labels of degrees $m^{1+o(1)}$ and marginal masses $m^{-3+o(1)}$, along a sequence $m\to\infty$.

Consider drawings of the same type in the fixed point-balanced frames of Note 1867. The field $\mathbb F$ is real or complex, of real dimension $e$. In the complex case temporarily include the conjugates. Require distinct entries in this augmented list to be incompatible in [Note 1858, (1)](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#english) eventually for every fixed constant. Only the original list is used in the real case. We select one or two drawings at a time and can reselect along the sequence. Prescribed incidences have error $m^{-\omega(1)}$ in these frames, smaller than every fixed inverse power.

On either side use projective sine distance $d$, representing a line by its unit Hermitian normal. Point-to-line distance is the modulus of the pairing of unit representatives. Ordinary cells at radius $r$ come from assignment in order to balls about a maximal separated net, with diameter at most $2r$. We use the following properties.

* **Entropy on large flag sets.** Take a uniform flag on any subset of $m^{4-o(1)}$ flags. For one or two drawings use radii $m^{-a_h/e}$ with $a_h\ge0$ and $A=\sum_h a_h\le1$. The point cell tuple has entropy $(2A+o(1))\log m$, and conditional entropy $(A+o(1))\log m$ given the line label. The dual statement holds. This follows from Note 1867. On a star the flag boxes and ordinary cells on the opposite side have bounded overlap in both directions, by the horizontal radius $r$ in [Note 1861](1861_volume_and_transport_of_anisotropic_real_flag_boxes.md#english) and the control of the normal component by incidence with the given endpoint. Changing radii by $m^{o(1)}$ factors has no effect by covering.
* **Individual upper bounds.** Use these only on the good labels and flags specified below. A ball of radius $m^{-1/e}\le t\le1$ on either side has original marginal mass on good labels at most $m^{o(1)}t^{2e}$. Given any opposite label, the original conditional probability in such a ball restricted to good flags is at most $m^{o(1)}t^e$. The lower endpoint can vary by a subpower factor.
* **Neighbors.** Every label good at the next level has at least $9/10$ of its neighbors good at the preceding level and joined by a good flag.

The last two properties can be arranged separately for each drawing. The exceptions need not coincide.

## 2. Choosing the good sets

For each drawing first choose the level zero labels and the good flags, losing $o(1)$ marginal and flag mass. Indeed, for a fixed precision $a$, if the cells exceeding the claimed bound by a factor $m^\epsilon$ still carried nonvanishing mass, restrict to the offending flags. Their cells number at most $m^{2a-\epsilon}$, contrary to the entropy statement. On stars take the offending cells separately at each given label. There are at most $m^{a-\epsilon}$ per star, and conditional entropy applies. Even total mass $m^{-o(1)}$ would give a contradiction. Use finite grids of precisions and diagonalize, letting $\epsilon$ and the grid mesh go to zero slowly enough for total loss $o(1)$. Cover balls at the adjacent coarser scale. The errors are uniform over the drawings by reselection along subsequences. No union over the drawings is needed.

At each step keep only the labels of the preceding level satisfying the neighbor requirement. In the original marginals the additional loss is bounded by ten times the sum of the opposite loss and the mass of bad flags. We can thus take $k_m\to\infty$ slowly enough for mass $1-o(1)$ to remain in every drawing at level $k_m$. At the intersection of the level $j+1$ good sets of any two drawings, each label has at least $4/5$ of its neighbors good in both at level $j$, joined by flags good in both.

## 3. Counting pairs of strips

Fix two drawings with superscripts $1,2$. Let $\rho$ be the original point marginal restricted to points good at least at level one in both drawings, possibly further decreased. Fix
$$
                 0<a<1/2,\qquad R=m^a,\qquad r=m^{-a/e+o(1)} .
$$
Take an $r$-separated set $W$ in the maximum metric on the product of the two line planes. Suppose every $w=(l_1,l_2)\in W$ has
$$
      q_w=\rho\{p:d(p^h,l_h)\le r\,m^{o(1)}\ (h=1,2)\}
                                     \ge R^{-1}m^{-o(1)} .          \tag{1}
$$
All subpower factors are uniform within the table. Covering a line by $O(r^{-e})$ balls and using one marginal gives $q_w\le R^{-1}m^{o(1)}$.

**Theorem.** No sequence as above can have $|W|\ge R m^{-o(1)}$. The dual statement holds. In particular for fixed $a$ the exponent errors in the strip width and separation and the loss in (1) can be allowed up to a sufficiently small positive constant with $|W|\le m^{a-\kappa}$ for some $\kappa>0$. This last assertion is along the given sequence, by a diagonal choice if it fails.

### 3.1. Multiplicity of a single coordinate

For two lines at distance $D$, their strips of width $r m^{o(1)}$ have intersection of mass on individually good points at most
$$
               m^{o(1)} R^{-1}\min(1,(r/D)^e).                     \tag{2}
$$
On projecting to the first line the longitudinal scale is $O(r/D)$ about the intersection and the transverse scale is $O(r)$, up to the original factors. Indeed the projection of the second normal onto the first plane has length $D$. Once normalized it cuts out the intersection on this projective line. Covering by radius $r$ balls proves (2), using real dimension two on a complex line. The same covering gives the corresponding invariant volume bound.

When the first coordinates lie in one $r$-ball, their strips lie in a single slightly enlarged strip. Take a subfamily of size $s$ separated by $r m^\eta$ in the second coordinate, for fixed $\eta>0$. Their masses sum to at least $s R^{-1}m^{-o(1)}$, their union has mass at most $R^{-1}m^{o(1)}$, and pairwise intersections have mass at most $R^{-1}m^{-e\eta+o(1)}$ by (2). Cauchy on the multiplicity gives $s\le m^{o(1)}$. By product separation, each larger ball in the second coordinate accounts for at most $O(m^{2e\eta})$ entries. Letting $\eta$ decrease slowly gives multiplicity $m^{o(1)}$ in each first-coordinate $r$-ball. The second coordinate is identical. Covering gives for $t\ge r$
$$
             \#\{w\in W:l_h\in B_t\}\le m^{o(1)}(t/r)^{2e}
                          \qquad (h=1,2).                          \tag{3}
$$

### 3.2. Intersecting another line

Write $N=|W|$. For each $w$ count the points in (1) and their incident flags good in both drawings, keeping only lines $i$ with $d(i^h,l_h)\ge m^{-o(1)}$ for both $h$. The cutoff can tend to zero fast enough to keep at least half the neighbors of every point, by the star bound and the $4/5$ guarantee. These flags have original probability at least $R^{-1}m^{-o(1)}$ for every $w$. Both point coordinates are within $r m^{o(1)}$ of the respective entries of
$$
                 F_i(w)=(i^1\cap l_1,\ i^2\cap l_2)
$$
by the projection calculation in (2), absorbing the incidence error. Given $i$, each $w$ accounts for conditional mass at most $R^{-1}m^{o(1)}$ by either star bound.

Sum these conditional masses over $w$ to get $L_i$. We can restrict to lines of original mass at least $m^{-o(1)}$ with $L_i\ge(N/R)m^{-o(1)}$ each. We can also arrange that the mass of these lines in every paired ordinary $r$-cell is at most $R^{-4}m^{o(1)}$. Indeed, use all incident flags of the selected lines. By the entropy statement in Section 1 we lose only $o(1)$ of their normalized probability by removing overloaded cells. Here $2a<1$.

Fix $w,w'$. On lines where both intersections are used, if the two images are within $r m^{o(1)}$, then each $i^h$ passes within $O(r/d(l_h,l'_h))$ of the intersection of $l_h,l'_h$, allowing subpower enlargement. A repeated line imposes no constraint in its coordinate. This is again the geometry of (2). Counting paired cells, the original probability on the selected lines is at most
$$
                   m^{o(1)}\prod_{h=1}^2
                       \min(1,(r/d(l_h,l'_h))^e).                  \tag{4}
$$
For fixed $w$ sum over $w'$ by Cauchy in the two coordinates. The sum of squares of each factor is $m^{o(1)}$ by (3) on dyadic shells. We may thus keep lines of original mass $m^{-o(1)}$ each having at most $N m^{o(1)}$ ordered collisions as above.

### 3.3. Charging collisions and coverage together

At each selected $i$, group the eligible $w$ by the paired ordinary cell of $F_i(w)$. The group sizes $n_D$ satisfy $\sum_D n_D^2\le N m^{o(1)}$. Let $b_D$ be the conditional probability of points in the $r m^{o(1)}$ enlargement of $D$ on flags good in both drawings. Thus $b_D\le R^{-1}m^{o(1)}$. Write $b_i$ for the union probability over nonempty groups. The enlarged cells have overlap at most $m^{o(1)}$, so
$$
      (N/R)^2m^{-o(1)}\le L_i^2\le
           \Big(\sum_D n_D b_D\Big)^2
           \le \sum_D n_D^2\,\sum_D b_D^2
           \le (N/R)b_i\,m^{o(1)} .
$$
If $N\ge R m^{-o(1)}$ then $N\le R m^{o(1)}$ and $b_i\ge m^{-o(1)}$ on every selected line. The covered flags number $m^{4-o(1)}$. Given the line, the paired point cells have at most $R m^{o(1)}$ possibilities, with conditional entropy at most $(a+o(1))\log m$. Section 1 requires $(2a+o(1))\log m$, a contradiction. $\square$

The last step uses entropy after conditioning on a label. Joint entropy of the two point coordinates alone would still allow $N$ to have the same exponent as $R$.
