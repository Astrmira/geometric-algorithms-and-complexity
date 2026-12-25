# 1557　在各标号自己的射影直线上传交比，得到复旗标的三次分离界

2026-12-25 UTC · 手册第 2 问 · [复射影比较与极限无原子](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english) · [三次矩分组](1556_small_centered_cubic_moments_on_large_classes_in_a_bounded_L3_subspace.md#main) · [English proof](#english)

<a id="main"></a>
## 1　行列式测量一组画法的分离

把复射影点和线的 Hermite 法向都写成秩一正交投影 $X,Y$。在点标号、线标号上各有一份概率，通过边概率耦合。比较同一张图的一族画法，各标号等权平均所得的矩阵记为 $H,K$。在下文的极限条件下，给定固定的两两分离距离，足够大的画法族满足
$$
                  \mathbb E\det H+\mathbb E\det K\ge c>0 .
$$
关键恒等式为
$$
             \mathbb E_{\rm 画法}\operatorname{tr}(X-H)^3=6\det H .
$$
这里每个标号可有自己的 $H$。不需要限制每个标号上可能出现的方向个数。

## 2　为什么不会有无限多份两两分离的共线画法

若平均行列式趋于零，先选出越来越多份固定画法，使每组三份的行列式平方积分都趋于零。再取极限。这一步保留原图的矩形不等式，不能给两侧额外附上一个共同的随机画法编号。

极限中，一对不同画法在点侧几乎处处不同。若同一处给出相同的点而对应的两条线不同，由线侧就能确定这个点。矩形不等式不允许两侧在正质量边上完全共享一个无原子的值。故点侧相等和线侧相等是同一个事件，这个事件又只能有零或一的概率。

所有画法在每个点标号处占据一条射影直线，在线侧也如此。沿一条关联边，正交关系把两条局部直线反射影地对应起来。若限制的配对退化，至多两份画法能满足关系。以固定的前三份画法作局部标架，其他每份给出的交比在边两端互为共轭，因而是全局常数。常数序列在复射影直线上有收敛子列，代回每个局部标架就与分离矛盾。

<a id="english"></a>
# A cubic separation test for complex flags using cross-ratios on local lines

**Abstract.** We consider many complex point-line drawings on the same probability space of labels. A rectangle inequality excludes the sharing of a diffuse value on a positive mass of edges. If many mutually separated drawings were supported on a projective line at each label, their local cross-ratios would therefore be global constants. Compactness of the projective line rules this out. As a consequence a sufficiently large separated family has positive centered cubic moment, uniformly in the number of labels.

## 1. Assumptions and conclusion

Take a sequence of joint laws $\lambda_m$ of two labels, with marginals $\mu_m,\nu_m$. On the first and second labels respectively each drawing $s$ gives a complex direction in dimension three and a Hermitian normal direction, represented by rank-one orthogonal projections $X_s,Y_s$. A flag means that these directions are orthogonal. The following assumptions allow errors tending to zero.

1. For all rectangles of label events,
$$
               \lambda_m(A,B)
                       \le(\mu_m(A)\nu_m(B))^{2/3}+o(1)             \tag{1}
$$
uniformly in the events.
2. For each choice of one drawing at each index, every subsequential weak limit of its two direction marginals is diffuse on both sides. Also $\mathbb E_{\lambda_m}\operatorname{tr}(X_sY_s)=o(1)$ uniformly.
3. Within the family the squared distances for distinct drawings obey
$$
           \mathbb E_{\mu_m}(1-\operatorname{tr}(X_sX_t))+
           \mathbb E_{\nu_m}(1-\operatorname{tr}(Y_sY_t))
                                                  \ge \delta^2>0 . \tag{2}
$$

These properties hold on separated families in the setting of [Note 1550](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english) after balancing. They are unchanged in the limit if the laws are changed by total variation $o(1)$.

**Theorem 1.** Under these assumptions there exist $J,c>0$ such that for all sufficiently large indices and every finite subfamily of at least $J$ drawings, putting $H=\mathbb E_s X_s$ and $K=\mathbb E_s Y_s$ for uniform $s$ in the subfamily gives
$$
                 \mathbb E_{\mu_m}\det H+\mathbb E_{\nu_m}\det K
                                                        \ge c.     \tag{3}
$$
Here the averaging of matrices over drawings is done separately at each label.

For any distribution of rank-one orthogonal projections $X$ in dimension three with $H=\mathbb E X$, cyclicity of trace, $X^2=X$ and $\operatorname{tr}H=1$ give
$$
             \mathbb E\operatorname{tr}(X-H)^3
                 =1-3\operatorname{tr}H^2+2\operatorname{tr}H^3
                 =6\det H.                                         \tag{4}
$$
The last identity follows by expanding in the three eigenvalues. For independent copies with unit representatives $u_1,u_2,u_3$ we also have
$$
                \mathbb E|\det(u_1,u_2,u_3)|^2=6\det H .           \tag{5}
$$
Indeed multiply the two determinant expansions and take expectations column by column. Either side is independent of the phases of the representatives.

## 2. A countable limiting family

Suppose (3) fails, passing to indices with subfamily sizes tending to infinity and the left side tending to zero. One can choose lists of distinct drawings of lengths tending to infinity on which the **sum** over all triples of the two integrated squared determinants tends to zero. For a length $l$ sample without replacement. By (5) the expected sum is at most a constant times $l^3$ times the left side of (3), since repeated choices in (5) contribute zero. Let $l$ grow sufficiently slowly and fix one such list at each index.

Take a joint weak limit of the sequences of directions on both sides, padding lists at the end if necessary. The countable product of the projective planes is compact metrizable. The choice of each list before taking the joint law is important. Sharing an extra random drawing index between the two labels could destroy (1). The limiting law satisfies
$$
                              \lambda(A,B)\le(\mu(A)\nu(B))^{2/3}  \tag{6}
$$
for all events in the respective records. To see this, first use marginal continuity sets and then approximate any marginal event in measure by such sets. The two records determine the corresponding events in (1).

Write $U_s,V_s$ for the point and normal directions in the limit. Each marginal for a fixed index is diffuse. All indexed pairs are flags almost surely, and (2) still holds for every pair of distinct indices. Every triple of point directions is linearly dependent almost surely, and the same holds for normals, by continuity of the squared determinant. All these properties hold simultaneously since only countably many indices are involved.

## 3. When two directions can agree

If the first record gives a diffuse random variable $Z$ and the second gives any variable $W$ in the same compact metric space, then $\Pr(Z=W)=0$. Partition into sets of $Z$-probability at most $b$. If their probabilities for $Z,W$ are $p_l,q_l$, (6) gives
$$
        \Pr(Z=W)\le\sum_l (p_l q_l)^{2/3}
                   \le b^{1/3}\sum_l p_l^{1/3}q_l^{2/3}
                   \le b^{1/3}.
$$
Let $b$ decrease to zero. Also, a value shared almost surely between the two sides is constant, since an event of its law of probability $a$ would give $a\le a^{4/3}$.

For two indices $s\ne t$ consider the event that $U_s=U_t$ but $V_s\ne V_t$. On this event $U_s$ is the unique direction orthogonal to both $V_s,V_t$, which is determined by the second record. Extend this measurable rule arbitrarily at coincidences. The preceding argument gives probability zero. The reverse implication holds by interchanging the two sides. Thus the two equality events agree almost surely. Their probability is zero or one by (6), and one is excluded by (2). All directions at a point record are therefore distinct almost surely, as are all directions at a normal record.

## 4. Cross-ratios

For almost every first record the directions $U_s$ lie in a two-dimensional complex linear subspace $P$ determined by the first two of them. Likewise $V_s$ lie in a plane $Q$ in the vector space on the second side. Along an edge the Hermitian pairing restricted to $Q\times P$ cannot have rank zero since $P^\perp$ is one-dimensional. In rank one it factors into two forms, so every orthogonal pair has to use one of two fixed directions, one on either side. With distinct directions on both sides this covers at most two indices. The rank is therefore two.

Consequently taking a direction in $P$ to its unique orthogonal direction in $Q$ is an invertible conjugate-projective map between the two projective lines. In bases it takes a column $z$ to the direction of a quarter turn of the conjugate of an invertible linear image of $z$. It sends every $U_s$ to $V_s$.

Use the unique projective coordinate on each local line taking the first three directions to $0,1,\infty$, in this order. These charts are measurable, for example by determinant ratios. In these charts the map is conjugation. For each index $s$ the point coordinate and the conjugate of the normal coordinate agree almost surely. Thus both are determined by one constant $c_s\in\mathbb{CP}^1$, by (6).

Choose a subsequence of these constants converging on the compact projective line. By continuity of the inverse chart at every fixed record, the point directions along this subsequence converge almost surely, and so do the normals. Bounded convergence makes the distances between successive drawings tend to zero, contradicting (2). This proves Theorem 1. $\square$
