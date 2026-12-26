# 1648　同一终点的价格与坐标信息量相乘会损失一个对数

2026-12-26 UTC · 手册第 2 问 · [双向网格](1645_opposite_grids_and_the_product_of_depth_and_coordinate_cost.md#main) · [位逆序的分档构造](1475_sharp_moment_loss_for_a_certificate_at_an_unspecified_target.md#main) · [English proof](#english)

<a id="main"></a>
## 1　局部问题

两列有限平面概率取可比对 $p\le z$，边权至多为端点质量乘积，总重 $e$，闭矩形深度 $S$。令 $b_z>0$ 满足 $S(x,y_z)\le b_z$ 对一切 $x\le x_z$ 成立。横坐标边缘概率记为 $\nu_x$。一个自然的加强是把单端坐标熵和探针价格直接合并，使用
$$
         e^2\lesssim \sum_z\nu_z b_z
              \left(1+W/M+\log{1\over\nu_x\{x_z\}}\right).           \tag{1}
$$
这里横坐标支持数至多 $2^W$，价格比至多 $M$，且 $W\ge M^{60}$，对数以二为底。

**定理 1。** 对所有整数 $J\ge2$，取 $M=2^J$。有例子使 (1) 中左端与右侧求和之比至少为 $cJ$，其中 $c>0$ 绝对。因而在[网格估计](1645_opposite_grids_and_the_product_of_depth_and_coordinate_cost.md#main)的最后一步，只用单个部分里的上述数据，不能直接删去按深度增量分档的费用。

## 2　分隔位

取整数 $d\ge M^{60}$。把一个二进词从左到右分成 $J$ 段，第 $j$ 段长度 $d_j=2^j d$。总长 $D=\sum d_j$，令 $N=2^D$，$W=D$。每个词作一次起点，质量 $1/N$。横坐标正向读词，纵坐标逆向读词，且在纵坐标里每读完一段就另加一个分隔位，起点的分隔位全为零。用等长位串的字典序，亦可直接取整数。

每一档 $j$ 都把每个词再作一次终点，质量 $1/(JN)$。横坐标只读到第 $j$ 段末尾，其后补零。纵坐标从最末段逆读至读完第 $j$ 段，刚读完这一段的分隔位设为一，其他分隔位和未读部分全为零。终点列的横坐标支持数至多 $2^W$。

在第 $j$ 段选连续 $\ell_j=J+2-j$ 位。固定片段之外的位，连所有首尾位均为零的起点与首尾位均为一的本档终点，内部位任意。每条边取满乘积权。两坐标都严格增大。由标号的完整词和首末差异位置能恢复所选片段，故没有重边。

## 3　价格与信息量

写 $C=d\,2^{J+2}=d_j2^{\ell_j}$。每个固定片段有 $N/2^{\ell_j}$ 个外部设置，每个设置两侧各有 $2^{\ell_j-2}$ 个词。外部设置不同则横向前缀或纵向前缀不同，矩形不相交。两处截断均保留这些前缀。因此第 $j$ 档总权和深度上限为
$$
 \begin{aligned}
 e_j&={(d_j-\ell_j+1)2^{\ell_j}\over16JN}\ge {C\over32JN},\\
 D_j&\le {d_j4^{\ell_j}\over16JN^2}
                      ={C2^{\ell_j}\over16JN^2}.
 \end{aligned}
$$

对任何档号 $j$ 的终点，在它的纵坐标上横向任意探测，都看不见档号 $i<j$ 的边。因为第 $i$ 档的每条边，其纵坐标两端到第 $j$ 段后的分隔位为止共享一个前缀，且该分隔位为零。第 $j$ 档探针的同一分隔位为一。故可取
$$
                     b_j={C2^{\ell_j}\over8JN^2}
                            \ge\sum_{i\ge j} D_i .
$$
价格比小于 $M$，该测试也蕴含双探针条件。

第 $j$ 档的每个横坐标至少有质量 $2^{-\sum_{i\le j}d_i}/J$。又 $W/M<2d$，所以 (1) 的括号至多 $4d_j$。右侧求和至多
$$
               \sum_{j=1}^J {4d_j b_j\over J}
                    ={C^2\over2JN^2}.
$$
而 $e\ge C/(32N)$，给出比值至少 $J/512$。

该例只否定在同一终点上把价格与信息量直接相乘。它不反驳单端熵界、统一价格矩估计或网格定理。网格中不同部分的增量必须满足共同的链约束，这种跨部分的相容性是 (1) 没有用到的信息。

<a id="english"></a>
# A joint price and coordinate information bound fails

**Abstract.** Even when prices control the entire horizontal ray through each target, multiplying the price of that target by its coordinate information can lose a logarithmic factor. Marked separators in reversed binary words keep expensive layers invisible to cheaper probes.

Let two planar probabilities have comparable pairs $p\le z$ with product-bounded weights of total $e$. Let $S$ be the closed rectangle depth and suppose $S(x,y_z)\le b_z$ for $x\le x_z$. The target abscissae have marginal law $\nu_x$. Use binary logarithms.

**Theorem 1.** For any $J\ge2$ and $M=2^J$ there are examples with price ratio at most $M$ and at most $2^W$ target abscissae, $W\ge M^{60}$, satisfying
$$
          e^2\ge {J\over512}\sum_z\nu_z b_z
                    \left(1+W/M+\log{1\over\nu_x\{x_z\}}\right).
$$

Take an integer $d\ge M^{60}$. Use $J$ blocks of binary digits of lengths $d_j=2^j d$ in order, with $D=\sum d_j$, $W=D$ and $N=2^D$. Give each word source probability $1/N$. Read it forward for the abscissa and backwards for the ordinate, inserting a zero separator after each block in the latter reading. Compare fixed-length strings lexicographically.

In each class $j$ take one target per word of mass $1/(JN)$. For the abscissa read through block $j$ and pad with zeros. For the ordinate read backwards through block $j$, setting the separator immediately after reading that block to one. All other separators and the unread part are zero.

Within block $j$ take any consecutive segment of $\ell_j=J+2-j$ bits. Fix all other digits and join all sources with zeros at both ends of the segment to all targets of class $j$ with ones at both ends. Interior digits are free. Use full product weights. Both coordinates strictly increase. The first and last differences of the full label words recover the segment.

Put $C=d\,2^{J+2}=d_j2^{\ell_j}$. For each segment there are $N/2^{\ell_j}$ outside settings with $2^{\ell_j-2}$ available words per side. Distinct settings have disjoint rectangle spans in at least one coordinate since they differ in the forward or reverse prefix outside the segment. Both truncations preserve the relevant prefixes. Thus the weight and maximum depth of class $j$ satisfy
$$
 e_j={(d_j-\ell_j+1)2^{\ell_j}\over16JN}\ge {C\over32JN},
       \qquad D_j\le {d_j4^{\ell_j}\over16JN^2}
                    ={C2^{\ell_j}\over16JN^2}.
$$

At the ordinate of a class $j$ target no edge of class $i<j$ is visible. Both ordinate endpoints of such an edge share a prefix through the separator after block $j$, with that bit zero. The probe has a one there. Hence we can take $b_j=C2^{\ell_j}/(8JN^2)\ge\sum_{i\ge j}D_i$. The ratio is less than $M$. The horizontal test also implies the two-probe test.

Every abscissa of class $j$ has probability at least $2^{-\sum_{i\le j}d_i}/J$. Since $W/M<2d$, the parenthesis in the theorem is at most $4d_j$. The sum is at most $\sum_j 4d_j b_j/J=C^2/(2JN^2)$ and $e\ge C/(32N)$. This proves the claim. $\square$

This concerns a single local estimate. It leaves open the uniform price bound and does not contradict the [grid estimate](1645_opposite_grids_and_the_product_of_depth_and_coordinate_cost.md#english). In the grid the increments across distinct pieces obey joint chain constraints.
