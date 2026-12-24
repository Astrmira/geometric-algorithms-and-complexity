# 1437　平面弱网临界表的仿射与射影整数坐标下限

2026-12-24 UTC · 手册第 2 问 · [对数区间总长](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english) · [固定顶点](1436_many_separated_triangle_areas_at_a_single_prescribed_vertex_outside_a_small_set.md#english) · [表的来源](1347_projective_projections_and_additive_energy_in_near_incidence_tables.md#main) · [English proof](#english)

<a id="main"></a>

## 1　允许任意实矩阵和逐点缩放

沿用 1436 的条件。在任意子集 $S$ 上，若移动不超过 $\rho$ 后的各点都能由同一个实矩阵作用在 $q$ 维整数向量上给出，且各向量的坐标绝对值均不超过 $H\ge1$，则
$$
\begin{array}{ll}
 \text{仿射像} & |S|\le m^{2+o(1)}q^2\log(2qH),\\
 \text{射影像} & |S|\le m^{2+o(1)}q^3\log(2qH).
\end{array}
$$
第一行允许任意共同平移。第二行逐点除以自己的非零末坐标，对分母大小、符号、矩阵条件数均无要求。若对 $m^{3+o(1)}$ 个点使用多项式大小的整数，则仿射像需要 $q\ge m^{1/2-o(1)}$，射影像需要 $q\ge m^{1/3-o(1)}$。这里的幂次约束针对**表示的维数**，不是弱网本身的新上下界。

固定三角形的一个顶点后，未除分母的面积只需另外两点的二次乘积读数。分母则只需按 1435 的秩增长分为至多 $q$ 批。在每批上，批宽只对面积读数的每个区间增加一次。对各批求和仅用区间总长，故最终的对数因子只有一次。

<a id="english"></a>

## English proof

Assume the hypotheses of Note 1436 and allow its perturbations throughout. Let $q\ge1$ and $H\ge1$. Write $\widetilde p$ for a perturbed point. For each label $p$ in a subset $S$ choose $z_p\in\mathbb Z^q$ with $\|z_p\|_\infty\le H$. All logarithms are binary.

**Theorem.** If $\widetilde p=b+Tz_p$ for one real affine map, then
$$
                   |S|\le m^{2+o(1)} q^2\log(2qH).                  \tag{1}
$$
If instead
$$
                  (\widetilde p,1)=Tz_p/d_p,\qquad d_p\ne0
$$
for one real $3$ by $q$ matrix $T$, then
$$
                   |S|\le m^{2+o(1)} q^3\log(2qH).                  \tag{2}
$$
The bounds are uniform in the map, even for very ill-conditioned matrices. The $o(1)$ comes from the original table.

**Proof.** First fix an anchor $p$. In (1) the affine determinant on $p,u,v$ is
$$
             \det\big(T(z_u-z_p),T(z_v-z_p)\big).
$$
This is an integer linear combination of $q^2$ fixed numbers with coefficients of magnitude at most $4H^2$. By Note 1435, Lemma 1, the logarithms of its nonzero absolute values lie in $O(q^2)$ intervals of total length $O(q^2\log(2qH))$. Thus the doubling length through this anchor is at most $O(q^2\log(2qH))$. The hereditary bound in Note 1436 proves (1).

In (2), write $t_i$ for column $i$ of $T$ and $P=(\widetilde p,1)$. The determinant becomes
$$
 \frac{\det(P,Tz_u,Tz_v)}{d_ud_v}
       =\frac{\sum_{i,j}(z_u)_i(z_v)_j\det(P,t_i,t_j)}{d_ud_v}.      \tag{3}
$$
For a fixed $p$, the numerator still has a logarithmic cover by $O(q^2)$ intervals of total length $O(q^2\log(2qH))$. The denominator readings $d_u$ individually are evaluations of the last row of $T$ on integer vectors. By the same lemma, $\log|d_u|$ lies in one of at most $q$ intervals $I_j$ of lengths $w_j$ with
$$
                          \sum_j w_j\le q\log(3H\sqrt q).
$$
Partition $S$ by assigning a single containing interval to each label. In class $j$, subtract the interval $I_j+I_j$ from every numerator interval. This adds $2w_j$ to each length. Thus for triples in this class through any of its anchors the doubling length is at most $O(q^2(\log(2qH)+w_j))$. Use Note 1436 within the class and sum over classes to obtain (2). $\square$

**Two different dimensions.** The argument gives a useful variant. Suppose the denominator logarithms admit a cover by $k$ intervals of total length $V$, and, for each fixed anchor $p$, the logarithms of the absolute nonzero numerators in (3) admit a cover by $l$ intervals of total length $W$. It is enough to have
$$
   \log|\det((\widetilde p,1),(\widetilde u,1),(\widetilde v,1))|
           +\log|d_u|+\log|d_v|
$$
in this latter cover for the nondegenerate triples on the later rows. The anchor may choose its cover separately. If $k,l\ge1$, then
$$
                    |S|\le m^{2+o(1)}(k(l+W)+lV).                  \tag{4}
$$
Indeed the class bound is $m^{2+o(1)}(1+l+W+2lw_j)$. This also permits additive errors in the logarithms by enlarging each interval by the required amount.

**Example.** Suppose the three homogeneous coordinates before division are integer combinations of a common list of $q$ numbers with coefficient bound $H$. If every product of two list entries is an integer combination of another list of $r$ numbers with coefficient bound $K\ge1$, then
$$
                      |S|\le m^{2+o(1)}qr\log(2qrHK).
$$
To see this, expand the numerator in (3) along its fixed first column $P$. Each product of two other coordinates is an integer combination of the $r$ numbers with coefficients bounded by $q^2 H^2K$. Incorporate the three entries of $P$ into three copies of that list. The resulting $3r$ readings have coefficient bound $2q^2H^2K$, and (4) applies. In particular powers $1,\theta,\ldots,\theta^{q-1}$ of an arbitrary real number allow $r=2q-1$, $K=1$. No algebraicity, height, or separation hypothesis on $\theta$ is needed.
