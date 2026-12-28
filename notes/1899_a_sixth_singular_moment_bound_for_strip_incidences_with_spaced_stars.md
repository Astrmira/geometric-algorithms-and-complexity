# 1899　有星上间距的窄带关联矩阵，六次奇异值矩只损失三次对数

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [线副本](1890_counting_separated_drawings_by_transverse_line_classes_and_cell_collisions.md#operator) · [早段间距](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#main) · [三步传播](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#main) · [有限核验](../experiments/handbook_20261223/angular_blocks_and_six_step_walks.py) · [English proof](#english)

<a id="main"></a>

## 1　六步闭游走

取 $\mathbb F=\mathbb R$ 或 $\mathbb C$，$e=\dim_{\mathbb R}\mathbb F$。有限简单二部图的点和行有坐标 $(x,y),(s,b)\in\mathbb F^2$，坐标模至多固定常数。设 $m\ge2,\ u=m^{-1/e}$，指定旗集为 $E$。

* 在旗上 $|y-sx-b|\le u$。每行的 $x$、每点的 $s$ 在任意半径 $u$ 的球内各至多有 $g$ 个。
* 两个不同的点标号至多有 $D$ 条共同邻行，$D\ge1$。

令 $T$ 以行为第一下标、点为第二下标，在 $E$ 外为零，旗上条目为任意模至多 $1/m$ 的复数。

**定理。** 设 $g\ge1$。常数只依赖坐标上界，则
$$
          \boxed{\quad\sum_j \sigma_j(T)^6
             \le C g^4 D\,\frac{|E|}{m^4}\log^3(2m).\quad}            \tag{1}
$$
取所有旗上条目为 $1/m$，从点出发的六步闭游走总数因而至多 $C g^4D |E|m^2\log^3(2m)$，计重且允许回退。当两侧各有 $m^{3+o(1)}$ 个标号、$|E|=m^{4+o(1)}$、$g,D=m^{o(1)}$ 时，此数为 $m^{6+o(1)}$。下界可用三步路总数与起终点数作二次均值，先按平均度的四分之一剥低度即可。

间距超过 $u$ 且带误差小于 $u^2/10$ 时，$g=O(1)$，$D=1$。确实，若两点共用两行，则两点横距乘两行斜率差的模小于 $4u^2/10$。取 [1726](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#main) 的早段即可用此情形。

**适用范围。** 在实点线图中，单六圈对应三个顶点与三条边均指定的三角形。关于不设间距的三角形计数，参见 [Klavík 等的反例](https://doi.org/10.1016/j.jcta.2010.11.002) 和 [球面单位距离问题中的讨论](https://oro.open.ac.uk/90978/8/90978final.pdf#page=10)。式 (1) 使用两个方向上的局部间距，且对闭游走计数，不给出一般排列的相同上界。

<a id="split"></a>

## 2　斜率差决定分段长度

对每个 $1/m\le\lambda\le1$，记 $L=\log(2/\lambda)$。将证明
$$
 \begin{split}
       TT^*&=U+V,\\
       \|U\|_{\rm op}&\le C g^2\lambda L,\qquad
       \|V\|_{\rm HS}^2\le C gD\,\frac{|E|}{m^4}\frac{L}{\lambda}.
 \end{split}                                                        \tag{2}
$$
这里 Hilbert–Schmidt 范数的平方为条目模平方之和。

在 $\mathbb R^e$ 中对斜率作二进分格，取一个包含全部斜率的根格，到边长 $\delta_0$ 满足 $\lambda\le\delta_0^e<2^e\lambda$ 的末层为止。相邻指相同或闭包相交，边界点只分给一个格。每对行放在其斜率格首次不相邻的那层，未分配的对放在末层近邻项。每层分配的是完整的有序格对 $(I,J)$，两个父格相邻，每格只配 $O(1)$ 个格。以下也用 $I,J$ 指其中的行集。

末层近邻项中，每格的子矩阵 $T_I$ 每点至多 $Cg m\lambda$ 面旗，每行至多 $Cgm$ 面旗，故 $\|T_I\|_{\rm op}\le Cg\sqrt\lambda$。格对块 $T_I T_J^*$ 的范数至多 $Cg^2\lambda$，每块行列只遇常数块，故整项可放入 $U$。

其余任一层写 $\delta$ 为格边长，$\theta=\delta^e$。跨格斜率差至少 $\delta$。取
$$
                     R=\frac{\theta}{m\lambda},\qquad r=R^{1/e}.
                                                                    \tag{3}
$$
因 $\lambda\le\theta=O(1)$，有 $u\le r=O(1)$。在点坐标空间作边长 $r$ 的立方分格 $C$。将行 $i$ 拆为副本 $(C,i)$，只保留有旗的副本。几何上有三条界。

1. 每行至多有 $O(1/R)$ 个副本。因为沿该行每个横坐标格只遇常数个纵坐标格。
2. 每个副本至多有 $CgmR$ 面旗。用半径 $u$ 的球覆盖横坐标格即可。
3. 跨格两行共同出现的点格至多 $O(1/\theta)$ 个。若同格出现，由带误差及坐标有界，在格内任一横坐标处，两仿射函数相差 $O(r)$。故该横坐标离两函数相等的唯一解至多 $O(r/\delta)$。其中横坐标格数为 $O((1+1/\delta)^e)$，再用第一条的纵向界。

<a id="compression"></a>

## 3　只把同一点格的矩阵块合回去

对斜率格 $I$，令 $K_I$ 的行是 $(C,i)$，列是点。每面旗在其唯一副本取原条目除以 $\sqrt R$。令 $A_I$ 把同行各副本以系数 $\sqrt R$ 求和，于是 $T_I=A_I K_I,\ \|A_I\|_{\rm op}=O(1)$。

设 $E_I$ 为格 $I$ 的旗。矩阵 $K_I^*K_I$ 的对角项模至多 $Cg\theta/(mR)=Cg\lambda$，因为给定点的邻行中最多 $Cgm\theta$ 条在本斜率格。非对角部分 $F_I$ 满足
$$
                      \|F_I\|_{\rm HS}^2
                       \le C Dg\, |E_I|/(m^3 R).                   \tag{4}
$$
确实每个相异点对条目至多有 $D$ 个乘积。乘积总数至多 $|E_I|\cdot CgmR$，每个模至多 $1/(m^2 R)$。逐项用 Cauchy 即得。

将奇异值降序排列，不足补零。有
$$
 \begin{aligned}
  \sigma_j(K_I)^2&\le Cg\lambda+\sigma_j(F_I),\\
  \sigma_{2j-1}(K_I K_J^*)&\le\sigma_j(K_I)\sigma_j(K_J)
    \le Cg\lambda+\tfrac12(\sigma_j(F_I)+\sigma_j(F_J)).
 \end{aligned}
$$
第二行的乘积界来自对两个因子各取秩 $j-1$ 的首段，两余项的乘积与原乘积相差秩至多 $2j-2$。将 $K_I K_J^*$ 的奇异值截断在 $Cg\lambda$，所得小项算子范数至多此值，余项 $W$ 满足
$$
                \|W\|_{\rm HS}^2\le C Dg (|E_I|+|E_J|)/(m^3R).
$$

关键是 $K_I K_J^*$ 按点格 $C$ 分块对角，因为每个点只在一个格内。可在各对角块内取奇异值分解，再对所有奇异值用同一门槛。这样小项和 $W$ 都只在相同点格之间有条目。合回 $T_I T_J^*$ 时小项的算子范数仍至多 $Cg\lambda$。对余项按每对行求和，由第 2 节第三条和 Cauchy，
$$
 \|A_I W A_J^*\|_{\rm HS}^2\le
       C\frac{R^2}{\theta}\|W\|_{\rm HS}^2
       \le C Dg\,\frac{|E_I|+|E_J|}{m^4\lambda}.                  \tag{5}
$$
式 (3) 在这里正好消掉 $\theta$。逐层把小项按块稀疏性相加，再对各层用三角不等式。所有余项在原行对上支撑互不相交，每层每个格只计常数次，故平方和直接相加。共 $O(L)$ 层，得到 (2)。

## 4　从门槛到六次矩

写 $z_j=\sigma_j(T)^2$，$B_\lambda=C_1 g^2\lambda L$，$C_1$ 取充分大。由 (2)，
$$
          \#\{j:z_j\ge B_\lambda\}
                 \le C gD\,\frac{|E|}{m^4}\frac{L}{\lambda B_\lambda^2}.
$$
取 $\lambda=1,1/2,1/4,\ldots$ 到 $[1/m,2/m)$ 为止。自 $1/2$ 起门槛递减，相邻门槛比至多二，首项已超过 $\|T\|_{\rm op}^2$。每个 $[B_\lambda,2B_\lambda]$ 对 $\sum_j z_j^3$ 的贡献至多 $Cg^3D |E|m^{-4}L^2$。末门槛以下用 $\sum_j z_j\le |E|/m^2$，代价至多 $Cg^4 |E|m^{-4}\log^2(2m)$。各层相加即得 (1)。$\square$

---

<a id="english"></a>

# 1899. A sixth singular moment bound with three logarithms for strip incidences with spaced stars

[Line copies](1890_counting_separated_drawings_by_transverse_line_classes_and_cell_collisions.md#english) · [Early spacings](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#english) · [Three steps](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#english) · [中文](#main)

## 1. Six-step closed walks

Take $\mathbb F=\mathbb R$ or $\mathbb C$, with $e=\dim_{\mathbb R}\mathbb F$. In a finite simple bipartite graph give points and rows coordinates $(x,y),(s,b)\in\mathbb F^2$ of bounded modulus. Put $m\ge2,\ u=m^{-1/e}$ and let $E$ be the designated flags.

* On flags $|y-sx-b|\le u$. On each row at most $g$ abscissae lie in any ball of radius $u$, and the same holds for slopes at each point.
* Any two distinct point labels have at most $D$ common rows, $D\ge1$.

Let $T$ have rows indexed by row labels and columns by points, zero off $E$, with arbitrary complex entries of modulus at most $1/m$ on flags.

**Theorem.** For $g\ge1$, with constants depending only on the coordinate bound,
$$
          \boxed{\quad\sum_j \sigma_j(T)^6
             \le C g^4 D\,\frac{|E|}{m^4}\log^3(2m).\quad}            \tag{1}
$$
Taking all flag entries equal to $1/m$, the number of closed walks of length six starting on the point side is at most $C g^4D |E|m^2\log^3(2m)$, counting multiplicity and backtracking. When both sides have $m^{3+o(1)}$ labels, $|E|=m^{4+o(1)}$ and $g,D=m^{o(1)}$, the count is $m^{6+o(1)}$. For the lower bound peel below a quarter of the average degrees and use Cauchy on the three-step walk counts by endpoints.

For gaps greater than $u$ and strip error less than $u^2/10$, we have $g=O(1)$ and $D=1$. Indeed two points on two common rows would have the product of abscissa and slope gaps less than $4u^2/10$. The early table of [Note 1726](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#english) has these properties.

**Scope.** Simple six-cycles in a real incidence graph correspond to triangles with all vertices and sides designated. For the triangle question without spacing conditions see [the counterexample of Klavík et al.](https://doi.org/10.1016/j.jcta.2010.11.002) and [the discussion for spherical unit distances](https://oro.open.ac.uk/90978/8/90978final.pdf#page=10). The closed-walk bound (1) uses local spacing in both directions and gives no such bound for arbitrary arrangements.

## 2. Segment length from slope separation

For $1/m\le\lambda\le1$ put $L=\log(2/\lambda)$. We show that
$$
 \begin{split}
       TT^*&=U+V,\\
       \|U\|_{\rm op}&\le C g^2\lambda L,\qquad
       \|V\|_{\rm HS}^2\le C gD\,\frac{|E|}{m^4}\frac{L}{\lambda}.
 \end{split}                                                        \tag{2}
$$
The squared Hilbert–Schmidt norm sums squared entry moduli.

Subdivide a root cube containing all slopes dyadically in $\mathbb R^e$ down to side length $\delta_0$ satisfying $\lambda\le\delta_0^e<2^e\lambda$. Cubes are neighbors when equal or touching in closure, with boundary points assigned uniquely. Assign each row pair to the first level where their slope cubes are nonneighbors. The remaining pairs form the terminal near part. Each level thus uses whole ordered cube pairs $(I,J)$ with neighboring parents, with only $O(1)$ partners per cube. Also use $I,J$ for the corresponding sets of rows.

For terminal neighbors each submatrix $T_I$ has at most $Cgm\lambda$ flags at a point and $Cgm$ on a row. Thus $\|T_I\|_{\rm op}\le Cg\sqrt\lambda$. Each block $T_I T_J^*$ has norm at most $Cg^2\lambda$. Bounded block degree on both sides puts the whole near part in $U$.

At any other level write $\delta$ for the side length and $\theta=\delta^e$. The cross-pair slope gap is at least $\delta$. Take
$$
                     R=\frac{\theta}{m\lambda},\qquad r=R^{1/e}.
                                                                    \tag{3}
$$
Since $\lambda\le\theta=O(1)$, $u\le r=O(1)$. Grid point space by cubes $C$ of side $r$. Split each row $i$ into copies $(C,i)$ with at least one flag. Three geometric bounds suffice.

1. Each row has $O(1/R)$ copies. For each abscissa cube along it there are boundedly many ordinate cubes.
2. Each copy has at most $CgmR$ flags by covering the abscissa cube with radius $u$ balls.
3. Two rows across the pair have copies in at most $O(1/\theta)$ common point cubes. In such a cube the two affine functions differ by $O(r)$ at any abscissa there, by the residual and coordinate bounds. Such an abscissa is within $O(r/\delta)$ of their unique equality point. This covers $O((1+1/\delta)^e)$ abscissa cubes, each with the ordinate bound above.

## 3. Compressing only blocks from the same point cube

For slope cube $I$ let $K_I$ have rows $(C,i)$ for $i\in I$ and columns the points. Put each flag entry in its unique copy divided by $\sqrt R$. Let $A_I$ sum the copies of each row with coefficient $\sqrt R$. Then $T_I=A_I K_I$ and $\|A_I\|_{\rm op}=O(1)$.

Write $E_I$ for the flags in $I$. The diagonal entries of $K_I^*K_I$ have modulus at most $Cg\theta/(mR)=Cg\lambda$, since at most $Cgm\theta$ rows through a point lie in this slope cube. The off-diagonal part $F_I$ satisfies
$$
                      \|F_I\|_{\rm HS}^2
                       \le C Dg\, |E_I|/(m^3 R).                   \tag{4}
$$
Each off-diagonal entry sums at most $D$ products, with at most $|E_I|\cdot CgmR$ products in all and modulus at most $1/(m^2R)$ per product. Apply Cauchy entrywise.

Order singular values decreasingly, padding with zeros. Then
$$
 \begin{aligned}
  \sigma_j(K_I)^2&\le Cg\lambda+\sigma_j(F_I),\\
  \sigma_{2j-1}(K_I K_J^*)&\le\sigma_j(K_I)\sigma_j(K_J)
    \le Cg\lambda+\tfrac12(\sigma_j(F_I)+\sigma_j(F_J)).
 \end{aligned}
$$
For the product inequality remove the first $j-1$ singular terms of each factor. The product of the remainders differs from the original product by rank at most $2j-2$. Clipping the singular values of $K_I K_J^*$ at $Cg\lambda$ gives a part of operator norm at most that threshold and a remainder $W$ with
$$
                \|W\|_{\rm HS}^2\le C Dg (|E_I|+|E_J|)/(m^3R).
$$

Crucially $K_I K_J^*$ is block diagonal by point cube $C$ since each point belongs to only one cube. Take singular decompositions within its diagonal blocks with the same clipping threshold for all blocks. Both parts now have entries only between copies from the same cube. On compression to $T_I T_J^*$ the small part still has operator norm at most $Cg\lambda$. For the remainder sum separately for each pair of rows. By geometric bound 3 and Cauchy,
$$
 \|A_I W A_J^*\|_{\rm HS}^2\le
       C\frac{R^2}{\theta}\|W\|_{\rm HS}^2
       \le C Dg\,\frac{|E_I|+|E_J|}{m^4\lambda}.                  \tag{5}
$$
The choice (3) cancels $\theta$. Add the small terms by bounded block degree within each level and the triangle inequality across levels. All remainders have disjoint supports on original row pairs and each cube is counted boundedly many times per level. Thus squared norms add. There are $O(L)$ levels, proving (2).

## 4. From thresholds to the sixth moment

Write $z_j=\sigma_j(T)^2$ and $B_\lambda=C_1 g^2\lambda L$ with sufficiently large $C_1$. By (2),
$$
          \#\{j:z_j\ge B_\lambda\}
                 \le C gD\,\frac{|E|}{m^4}\frac{L}{\lambda B_\lambda^2}.
$$
Use $\lambda=1,1/2,1/4,\ldots$ down to $[1/m,2/m)$. Starting at $1/2$ the thresholds decrease with consecutive ratios at most two, and the first exceeds $\|T\|_{\rm op}^2$. Each interval $[B_\lambda,2B_\lambda]$ contributes at most $Cg^3D |E|m^{-4}L^2$ to $\sum_j z_j^3$. Below the last threshold use $\sum_j z_j\le |E|/m^2$, at cost at most $Cg^4 |E|m^{-4}\log^2(2m)$. Summing levels gives (1). $\square$
