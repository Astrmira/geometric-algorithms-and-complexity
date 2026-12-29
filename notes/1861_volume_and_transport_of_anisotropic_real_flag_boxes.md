# 1861　实旗标的四次方体积及三种方向误差的传递

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [乘积标架](1860_each_real_frame_stretches_only_during_its_own_observations.md#main) · [联合熵](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#main) · [有限核验](../experiments/handbook_20261223/real_flag_frames_and_entropy.py) · [English proof](#english)

<a id="main"></a>

## 1　怎样量一个旗标盒

实旗标 $F=(p,l)$ 用相互垂直的三维单位列代表，分别忽略符号。前者是点，后者是行法向。两方向间的距离 $d$ 是夹角正弦。置
$$
  \Delta(F,F')=\max\big\{d(p,p'),d(l,l'),
                   |p^\top l'|^{1/2},|l^\top p'|^{1/2}\big\}.
                                                                    \tag{1}
$$
$\Delta\le r$ 称为半径 $r$ 的盒。误差项 $|p^\top l|\le B^{-\omega(1)}$ 时，保留点，将法向正交化并归一，再使用 (1)。以下 $r\ge m^{-C}$，$C$ 任意固定，$B\ge m$。

**引理 1。** 对每个 $0<r\le1$，有一个只依赖尺度的可测分割，格数至多 $C_0r^{-4}$，各格的 $\Delta$ 直径至多 $C_0r$。任一半径 $R\ge r$ 的盒至多交 $C_0(R/r)^4$ 格。固定点或固定法向的旗标只用 $O(1/r)$ 格。固定原始点或法向的近似旗标正交化后也有这一上界。

**证明。** $\Delta$ 满足带绝对常数的三角不等式。若通过中间旗标 $(p_0,l_0)$，选符号使两端代表分别靠近中间代表，展开
$$
       p^\top l'=p^\top l_0+p_0^\top l'
                                +(p-p_0)^\top(l'-l_0).
$$
前两项各按一次距离的平方控制，末项按两个距离之积控制。其余三项直接同理或用投影矩阵距离。

旋转不变概率下一个 $r$ 盒的质量是 $\Theta(r^4)$。以第一轴为中心点，第三轴为中心法向，点的第二、三分量分别有 $O(r),O(r^2)$ 的范围，给定点后法向在垂直圆上的长度至多 $O(r)$。反向取足够小的常数倍范围，法向取距第三轴在该圆平面上的归一投影至多 $c r$ 的圆弧。由正交关系，法向第一分量是 $O(c r^2+c^2r^2)$，故所得都在盒内。大半径由常数比较。

取极大 $r$ 分离网，按固定次序将旗标分给可达的网点。小常数倍半径的盒互不交，故体积比较给出格数和相交数。固定一点后法向只在一条射影圆上变化，沿圆取 $O(1/r)$ 个盒即可，反向相同。若原始法向固定，先改为保留法向、正交化点的规则，两种修正所得 $\Delta$ 距离至多为误差平方根的常数倍，故相交数只差常数因子。$\square$

**换图。** 对 $\mathcal A F=(Ap,A^{-*}l)$ 归一化，有
$$
                  \Delta(\mathcal A F,\mathcal A F')
                                 \le C\,\|A\|\|A^{-1}\|\Delta(F,F').
$$
同侧用作用在两单位列上的归一映射，交叉项用内积不变再除两长度即可。条件数 $m^{o(1)}$ 的换图改变定尺度编号至多带来 $m^{o(1)}$ 个候选，两方向均然。若先换图后正交化，或反过来，误差仍乘至多条件数的固定幂再取平方根。故在上述精度下，联合熵或给定额外资料后的条件熵都只改变 $o(\log m)$，允许固定多份坐标。给定任何一项编号，另一项的可能值个数给出条件熵上界，双向用链式法则即可。

<a id="distort"></a>

## 2　大伸缩下只需一倍的横向精度

设 $A$ 的奇异值依次为 $m^{b+o(1)},m^{o(1)},m^{-b+o(1)}$，$0\le b\le a\le1$。写 $(p',l')=\mathcal A(p,l)$。设 $u_3,u_1$ 是最小、最大奇异值的左奇异向量，要求
$$
          |u_3^\top p'|,\ |u_1^\top l'|\ge m^{-o(1)}.              \tag{2}
$$
那么对任一固定 $\xi>0$，有
$$
  \Delta(F,G)\le C m^{-a-\xi}
       \quad\Longrightarrow\quad
  d(p',p'_G)+d(l',l'_G)\le m^{-\xi+o(1)},                           \tag{3}
$$
其中 $(p'_G,l'_G)=\mathcal A G$。允许 $G$ 是本格预选的一个固定代表。没有要求代表本身满足 (2)。

**证明。** 写 $z$ 为同时垂直于 $p,l$ 的单位列，$v_1,v_3$ 为对应的右奇异向量。由 $l$ 是 $A^\top l'$ 的归一化，$p$ 是 $A^{-1}p'$ 的归一化，有
$$
              d(l,v_1),\ d(p,v_3)\le m^{-b+o(1)} .
$$
故 $|Az|,|A^{-*}z|\le m^{o(1)}$，而 $|Ap|,|A^{-*}l|\ge m^{-b-o(1)}$。令 $r=Cm^{-a-\xi}$。$G$ 的点可写成 $(1+O(r^2))p+O(r)z+O(r^2)l$，法向反过来。变换后相对误差至多
$$
                m^{o(1)}\big(m^b r+m^{2b}r^2\big).
$$
归一化得 (3)。$\square$

在 [1860](1860_each_real_frame_stretches_only_during_its_own_observations.md#main) 的任一检查点，点平衡后的两端都趋于实均匀。故相对于给定记录的后验，(2) 在质量 $1-o(1)$ 上成立，门槛可一致地足够慢趋零。理由是两端的任意固定小宽度的带有一致趋小的质量，再对宽度作对角选择。若输入是近似旗，所有标架变换都有 $B^{O(1)}$ 界，正交化造成的误差比任意固定负幂还小。于是 (3) 仍可用来预测两端的原始投影。由点平衡换到两侧共同平衡只有 $1+o(1)$ 的相对条件数，不改变结论。

---

<a id="english"></a>

# The fourth power in real flag volume and the transport of three directional errors

## 1. Measuring a flag box

Represent a real flag $F=(p,l)$ by two orthogonal unit columns in dimension three, ignoring both signs. They represent a point and a line normal. Write $d$ for the sine of the angle and put
$$
 \Delta(F,F')=\max\{d(p,p'),d(l,l'),|p^\top l'|^{1/2},|l^\top p'|^{1/2}\}.
                                                                    \tag{1}
$$
The condition $\Delta\le r$ defines a box of radius $r$. With residual $|p^\top l|\le B^{-\omega(1)}$, keep the point and orthogonalize and normalize the normal first. Our radii are at least $m^{-C}$ for arbitrary fixed $C$, with $B\ge m$.

**Lemma 1.** At each $0<r\le1$ there is a measurable partition depending only on the scale, with at most $C_0r^{-4}$ cells of $\Delta$-diameter at most $C_0r$. A box of radius $R\ge r$ meets at most $C_0(R/r)^4$ cells. Fixing either point or normal leaves only $O(1/r)$ possible cells. This also holds with an original endpoint fixed before correcting approximate flags.

**Proof.** There is a triangle inequality up to an absolute constant. Through an intermediate flag $(p_0,l_0)$ choose signs so that both pairs of representatives are close to the intermediate pair. Then
$$
          p^\top l'=p^\top l_0+p_0^\top l'+(p-p_0)^\top(l'-l_0).
$$
The first two terms cost squared distances, the third their product. Use the same argument in reverse and the projection distance for the other terms.

Rotation-invariant probability gives an $r$-box mass $\Theta(r^4)$. Take the first and third axes as the central point and normal. The second and third components of the point have ranges $O(r),O(r^2)$. Given the point, the available length on its perpendicular circle is $O(r)$. Conversely, take sufficiently small constant multiples of these component ranges and normals within arc length $cr$ of the normalized projection of the third axis on this plane. Orthogonality makes the first component of the normal $O(cr^2+c^2r^2)$, as required. Larger radii follow by constant comparison.

Take a maximal $r$-separated net. Assign each flag to its first available center in a fixed ordering. Boxes of a sufficiently small multiple of the radius are disjoint, so volume comparison gives both counts. With one endpoint fixed the other runs along a projective circle covered by $O(1/r)$ boxes. For approximate flags with the normal fixed, first correct the point instead. The two corrections differ in $\Delta$ by at most a constant times the square root of the residual, costing a bounded factor in the count. $\square$

**Coordinate changes.** Write $\mathcal A F=(Ap,A^{-*}l)$ with normalization understood. Then
$$
                  \Delta(\mathcal A F,\mathcal A F')
                                  \le C\|A\|\|A^{-1}\|\Delta(F,F').
$$
Use the normalized map for the same-side distances. For cross terms the inner product is unchanged before dividing by the two lengths. A change of condition number $m^{o(1)}$ gives at most $m^{o(1)}$ possibilities for either cell index given the other at the same scale. Interchanging correction and transport costs at most the square root of the residual times a fixed power of the condition number. Thus joint entropy and entropy conditional on any further data change by $o(\log m)$, also for any fixed number of coordinates. Apply the chain rule in both directions with the preceding conditional counts.

## 2. Only one power of transverse accuracy under large stretches

Suppose $A$ has singular values $m^{b+o(1)},m^{o(1)},m^{-b+o(1)}$ in that order, where $0\le b\le a\le1$. Write $(p',l')=\mathcal A(p,l)$ and let $u_3,u_1$ be the left singular directions for the smallest and largest singular values. Require
$$
                  |u_3^\top p'|,\ |u_1^\top l'|\ge m^{-o(1)}.         \tag{2}
$$
For every fixed $\xi>0$,
$$
  \Delta(F,G)\le C m^{-a-\xi}
       \quad\Longrightarrow\quad
  d(p',p'_G)+d(l',l'_G)\le m^{-\xi+o(1)},                           \tag{3}
$$
where $(p'_G,l'_G)=\mathcal A G$. A fixed representative of the cell works as $G$, with no requirement (2) on it.

**Proof.** Let $z$ be a unit column perpendicular to $p,l$ and $v_1,v_3$ the corresponding right singular directions. Recovering $l,p$ by normalizing $A^\top l',A^{-1}p'$ gives
$$
                        d(l,v_1),\ d(p,v_3)\le m^{-b+o(1)} .
$$
Consequently $|Az|,|A^{-*}z|\le m^{o(1)}$ whereas $|Ap|,|A^{-*}l|\ge m^{-b-o(1)}$. Put $r=Cm^{-a-\xi}$. The point of $G$ is $(1+O(r^2))p+O(r)z+O(r^2)l$, and the roles reverse for its normal. Relative errors after applying the matrices are at most
$$
                      m^{o(1)}(m^b r+m^{2b}r^2).
$$
Normalization gives (3). $\square$

At any checkpoint of [Note 1860](1860_each_real_frame_stretches_only_during_its_own_observations.md#english), both endpoints in a point-balanced frame converge to the real uniform law. Hence (2) holds on posterior mass $1-o(1)$, choosing a threshold going to zero sufficiently slowly and uniformly. Indeed all strips of any fixed small width have uniformly small limiting mass, and one can diagonalize in the width. For approximate flags all frame changes have $B^{O(1)}$ bounds, so correction costs less than any fixed inverse power of $m$. Thus (3) predicts both original projections. Switching from point balance to simultaneous balance costs a relative condition number $1+o(1)$.
