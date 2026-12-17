# 298　任意长宽比的格盒与速度的整数近似

2026-12-17 · [English proof](#english) · [共同步幅](294_optimal_grid_growth_and_bits_for_four_indices.md#models) · [局部计数式](295_speed_levels_without_a_common_step.md#local) · [模素数锚点](297_modular_anchors_for_polynomially_many_steps.md#anchor)

<a id="main"></a>

## 1　结论

用 [295](295_speed_levels_without_a_common_step.md#main) 的映射与等差列查询。$N$ 个标号，偶数列长 $q\ge4$，$R=2N/q$。$C^2$ 映射在标号上单射，每条实列段上无极点的有理坐标的次数界为 $d$。可以只在格盒邻域定义映射。各步向量组成 $V$。这里不要求任何方向的覆盖率。

在一个整数坐标系中，所有标号都在同一个盒
$$
               \prod_{i=1}^h\{0,\ldots,M_i-1\},\qquad
                      \prod_i M_i\le N^{C_1}
 \tag{1}
$$
中，$C_1\ge1$ 固定。允许先选取仿射坐标。各边长间没有比较要求。置 $G_j(R)=(\log R)^j/(\log\log R)^{j-1}$。若每处各非零横向速度绝对值之比至多 $q^C$，取 $\beta=0$。一般取 $\beta=1$。

**定理 1。** 仅用 (1)，横截数至多
$$
              O_{C_1,C}\big(Rd\,G_{3+\beta}(R)\log\log R\big).
 \tag{2}
$$
下面列出可去掉 (2) 中最后一个 $\log\log R$ 的三类输入。常数可依赖新增的固定参数。

* 存在线性形式在每个 $v\in V$ 上取值一。
* 对固定 $C_0\ge1$ 有 $|V|\le q^{C_0}$。
* 各步分量绝对值至多 $q^{C_2}$，且存在一个实线性形式 $S$，满足
  $$
       0<q^{-C_2}|S(v)|\le |dX(p)v|
                   \le q^{C_2}|S(v)| \qquad(p\text{ 是该列的标号}).
  \tag{3}
  $$
  此处 $C_2\ge1$ 固定。这一项给出 $\beta=1$ 的改进。对 $\beta=0$，另要求全体 $|S(v)|$ 之比至多 $q^{C_2}$，允许增大 $C_2$。

因此固定 $d\ge2$、$C\ge1$ 时，上述三个模型各自对预算 $2N/q\le R$ 的最坏阶都是 $\Theta(RG_{3+\beta}(R))$，其中第三项在速度受限时采用所述全局条件。第一项包括 [273](273_rational_grid_curves_and_cubic_direction_counts.md#main) 的格盒去掉边长比限制后的情形。第三项容许有超过任意固定次幂 $q^{C_0}$ 种步向量。其线性形式只近似速度的绝对值，实际的 $X$ 可以沿列非线性变化。

<a id="digits"></a>

## 2　逐坐标拆数字

对于 $q\ge R$，采用 [275 第 5 节](275_progressions_sparse_supports_and_entropy.md#long) 的 $O(Rd)$。该节用的区间中心若在盒外，可以省去，因为证明中实际用到的区间连同中心都在相应列段上。若 $q\le dG_{3+\beta}(R)$，用全样本。余下 $q<R$、$N<R^2$，令
$$
            m=\lfloor q/(2^{56}d)\rfloor,\qquad
             \log q\ge\log m=\Omega(\log\log R).
$$

只有 $M_i\ge q$ 的坐标能有非零整数步长。对每个这样的坐标，把步长的绝对值用 $q$ 进制展开，再把符号赋给各位。这样每个步向量都能表示为
$$
             \sum_{i,j} c_{ij}\,q^j e_i,\qquad
                 |c_{ij}|<q,\quad c_{ij}\in\mathbb Z .
$$
共用的生成元个数
$$
              t=\sum_{M_i\ge q}\lceil\log_q M_i\rceil
                   \le2 C_1\log N/\log q.
 \tag{4}
$$
若无记录则结论直接成立。以下 $t\ge1$。由 [273 引理 2](273_rational_grid_curves_and_cubic_direction_counts.md)，在每个固定点，横向和纵向速度分别为上述数字的一次式，弯曲行列式 $D_p(v)=\det(dF(p)v,d^2F(p)[v,v])$ 为三次式。用端点比 $B=1+tq$ 的区间覆盖非零绝对值，分别只需 $O(t)$、$O(t)$ 和 $O(t^3)$ 个区间。$\log B=O_{C_1}(\log q)$。按 [295 引理 2](295_speed_levels_without_a_common_step.md#local) 计数给出 $O_{C_1,C}(Rd\,t^{3+\beta}\log^2 q)$，即 (2)。

若有一张 $O((N/m)L)$ 大小的共用锚点表，可命中每列每段连续 $m$ 项，就直接对每个锚点列出 $D_p(v)/dX(p)v$ 的带符号二进档。由上述宽区间计数，每点需 $O_C(t^{3+\beta}\log q)$ 个刺点，含锚点像本身。用 [273 第 4 节](273_rational_grid_curves_and_cubic_direction_counts.md#blocks) 的长短弦论证。只要
$$
                            L=O(\log q/\log m),
 \tag{5}
$$
总代价即为 $O(Rd\,G_{3+\beta}(R))$，因为 $(\log q)^{1+\beta}\log m=\Omega((\log\log R)^{2+\beta})$。

## 3　两种共用锚点

共同步幅下，选取线性形式下取整后模 $m$ 最少的一类即得 $L=1$。

当 $|V|\le q^{C_0}$ 时，可直接把盒内的标号按混合进制编号
$$
                      \phi(x)=\sum_i x_i\prod_{j<i}M_j.
$$
步增量为固定的非零整数，至多 $C_1\log_2 N+1$ 位。现在 [297 引理 2](297_modular_anchors_for_polynomially_many_steps.md#anchor) 中重叠率的唯一用途已经由这个编号满足。用该引理的素数选择部分，即得 (5)。

<a id="round"></a>

## 4　第三种情形只在每个宽区间内共用锚点

仅保留有非零步长的坐标，个数 $h'\le t$。在这些坐标上写 $S(v)=\sum_i s_i v_i$。由 (4) 和一次式估计，所有 $|S(v)|$ 用 $O(t)$ 个端点比 $B$ 的区间覆盖。速度受限且有全局速度比条件时改用一个端点比 $q^{C_2}$ 的区间。每个步向量只分给一个覆盖它的区间。

固定其中一个区间 $[\lambda,B'\lambda]$。对该区间构造**整系数**线性形式
$$
        L_\lambda(x)=\sum_i \operatorname{round}\left(
                      \frac{2h' q^{C_2}}{\lambda}\,s_i\right)x_i .
$$
系数本身可以极大。对这一组里每个 $v$，取整误差至多 $h'q^{C_2}/2$，故
$$
        1\le |L_\lambda(v)|\le (2B'+1)h'q^{C_2}\le q^{O_{C_1,C_2}(1)} .
 \tag{6}
$$
这一步用到了坐标步长界。没有用到标号本身的坐标位数。

由 [297 第 2 节](297_modular_anchors_for_polynomially_many_steps.md#anchor) 取 $m/16<p\le m$ 的素数。按 (6)，组内所有整数增量的 $p$ 进赋值都在 $0$ 到 $O_{C_1,C_2}(\log q/\log m)$ 之间。对每个这样的整数 $a$，在
$$
                        \lfloor L_\lambda(x)/p^a\rfloor\bmod p
$$
的剩余类中取标号数最少的一类，各至多 $N/p$ 个标号。增量的赋值恰为 $a$ 时，商的下取整沿列作整数等差变化，步长模 $p$ 非零。这对负增量也成立。每段连续 $m$ 个标签均被选中至少一次。这一组的锚点数至多 $O((N/m)\log q/\log m)$。

组内只列该组实际需要的偏移。由 (3)，分母绝对值的变化比至多 $q^{2C_2}B'$，分子用 $O(t^3)$ 个宽区间。因此每个锚点每组只需 $O_{C_1,C_2}(t^3\log q)$ 个刺点。共有 $O(t^\beta)$ 组，和 (5) 之后的总量相同。

**紧性。** [293](293_four_direction_indices_in_planar_weak_nets.md#map) 和 [272](272_two_quadratic_coordinates_for_planar_weak_nets.md) 用的都是完整格盒，满足前两项。取各构造中线性阶段的第一坐标作为 $S$，再令二次扰动充分小，真实速度绝对值与 $|S(v)|$ 之比介于 $1/2$ 与 $2$ 之间。步分量至多 $q$。在 272 中全体 $|S(v)|$ 的比也至多 $q$。如 [297 第 4 节](297_modular_anchors_for_polynomially_many_steps.md#upper) 选边长，即得两种紧阶。$\square$

<a id="english"></a>

## Sparse integer boxes and rounding an approximate horizontal speed

Use the progression queries and maps of [295](295_speed_levels_without_a_common_step.md#english), with $N$ labels, even length $q\ge4$, $R=2N/q$ and degree bound $d$. Suppose the labels lie in an integer box with side cardinalities $M_i$ satisfying $\prod_i M_i\le N^{C_1}$ for fixed $C_1\ge1$. A neighborhood of the box suffices for the map. There is no aspect ratio restriction or directional frequency assumption. Put $G_j(R)=(\log R)^j/(\log\log R)^{j-1}$. Use $\beta=0$ if the ratio of nonzero absolute horizontal speeds at each label is at most $q^C$ and $\beta=1$ in general.

**Theorem.** The transversal number is $O_{C_1,C}(Rd\,G_{3+\beta}(R)\log\log R)$. The last $\log\log R$ can be omitted in each of the following classes, with constants allowed to depend on the additional fixed parameters.

1. A linear functional takes the value one on all step vectors.
2. The set $V$ of step vectors satisfies $|V|\le q^{C_0}$, with $C_0\ge1$ fixed.
3. For some fixed $C_2\ge1$, all step entries are bounded in magnitude by $q^{C_2}$ and a real linear form $S$ satisfies
$$
          0<q^{-C_2}|S(v)|\le |dX(p)v|\le q^{C_2}|S(v)|
$$
at every label of each record of step $v$. For the improved bound with $\beta=0$ in this third class also assume that the global ratio of the $|S(v)|$ is at most $q^{C_2}$.

For fixed $d\ge2$ and $C\ge1$, in each of these three classes the worst case under the budget $2N/q\le R$ has order $RG_{3+\beta}(R)$, with the indicated extra condition for bounded speeds in the third class.

**Proof.** For $q\ge R$ use [275, Section 5](275_progressions_sparse_supports_and_entropy.md#long). Interval centers outside the box can be omitted since every center used to certify a hit lies on the real segment of the record. For $q\le dG_{3+\beta}(R)$ take the sample. Otherwise $q<R$, $N<R^2$ and $m=\lfloor q/(2^{56}d)\rfloor$ satisfies $\log m=\Omega(\log\log R)$.

Only coordinates with $M_i\ge q$ can have nonzero steps. Expand the absolute step in each such coordinate in base $q$, giving its sign to every digit. All steps are integer combinations of the generators $q^j e_i$ with coefficients of magnitude less than $q$. The number of generators is
$$
            t=\sum_{M_i\ge q}\lceil\log_q M_i\rceil
                     \le 2C_1\log N/\log q.
$$
We may assume $t\ge1$. With $B=1+tq$, the nonzero absolute values of the two speeds and the bending determinant $D_p(v)$ at each label are covered by $O(t), O(t), O(t^3)$ intervals of ratio $B$, respectively, by [273, Lemma 2](273_rational_grid_curves_and_cubic_direction_counts.md). Since $\log B=O_{C_1}(\log q)$, the local bound of [295](295_speed_levels_without_a_common_step.md#english) gives $O_{C_1,C}(Rd\,t^{3+\beta}\log^2 q)$ as claimed.

Whenever every run of $m$ terms can be hit by a common list of $O((N/m)\log q/\log m)$ anchors, the signed dyadic bins of $D_p(v)/dX(p)v$ plus the anchor image cost only $O_C(t^{3+\beta}\log q)$ per anchor. Apply [273, Section 4](273_rational_grid_curves_and_cubic_direction_counts.md#blocks). The total is $O(Rd\,G_{3+\beta}(R))$ since $(\log q)^{1+\beta}\log m=\Omega((\log\log R)^{2+\beta})$. In the first class take the least populated residue modulo $m$ of the floor of the common functional. In the second use mixed radix coordinates $\phi(x)=\sum_i x_i\prod_{j<i} M_j$. This is injective on the box and gives each step a constant nonzero integral increment of $O_{C_1}(\log N)$ bits. Thus the prime selection in [297](297_modular_anchors_for_polynomially_many_steps.md#english) applies directly.

For the third class, keep only the $h'\le t$ coordinates used by some step and write $S(v)=\sum_i s_i v_i$. Cover the $|S(v)|$ by $O(t)$ intervals of ratio $B$, or one interval of ratio $q^{C_2}$ under the global ratio condition. Assign each step to one covering interval. For an interval $[\lambda,B'\lambda]$ take the integer form
$$
           L_\lambda(x)=\sum_i\operatorname{round}
                    \left(\frac{2h'q^{C_2}}{\lambda}s_i\right)x_i.
$$
The coefficients may be arbitrarily large. On each assigned step the rounding error is at most $h'q^{C_2}/2$, hence
$$
             1\le|L_\lambda(v)|\le(2B'+1)h'q^{C_2}
                                         \le q^{O_{C_1,C_2}(1)}.
$$
Take a prime $m/16<p\le m$ as in [297](297_modular_anchors_for_polynomially_many_steps.md#anchor). All the $p$-adic orders of these increments lie between zero and $O_{C_1,C_2}(\log q/\log m)$. For each such integer $a$ take a smallest residue class of $\lfloor L_\lambda(x)/p^a\rfloor$ modulo $p$. A step of order $a$ advances the floor by a constant integer nonzero modulo $p$, also for negative increments. This hits each run of $m$ terms at a cost of $O((N/m)\log q/\log m)$ per interval. Within one interval the denominator ratio is at most $q^{2C_2}B'$. Thus the image and the offsets need only $O_{C_1,C_2}(t^3\log q)$ points per anchor per interval. The $O(t^\beta)$ intervals give the same total as above.

The full grids in [293](293_four_direction_indices_in_planar_weak_nets.md#english) and [272](272_two_quadratic_coordinates_for_planar_weak_nets.md) belong to the first two classes. For the third take $S$ to be the first coordinate at the linear stage and choose the quadratic perturbation small enough that the true absolute speeds are within a factor two of $|S(v)|$. Step entries are bounded by $q$ and in 272 the global ratio is at most $q$. Adjust the side lengths as in [297](297_modular_anchors_for_polynomially_many_steps.md#english). This proves sharpness. $\square$
