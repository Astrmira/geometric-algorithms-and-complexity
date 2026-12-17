# 273　有理曲线格线模型的上界与三次方向计数

2026-12-17 · [English proof](#english) · [双二次坐标下界](272_two_quadratic_coordinates_for_planar_weak_nets.md) · [一个线性坐标的情形](266_limits_of_quadratic_grid_replacement.md)

后续[四指标下界](294_optimal_grid_growth_and_bits_for_four_indices.md#models)也达到了没有横向速度限制时的上界，最长边可以不超过最短边的平方。[298](298_sparse_boxes_and_rounding_a_linear_speed.md#main) 去掉了格盒各边长之比的限制。

<a id="main"></a>

## 1　适用范围

设 $G=\prod_{\nu=1}^h [M_\nu]_0$，其中 $[m]_0=\{0,\ldots,m-1\}$，$h\ge2$，$N=|G|$，$M=\max M_\nu$。取正偶数 $q\le\min M_\nu$，令 $R=2N/q$。选任意多列 $p+tv\in G$，$t=0,\ldots,q-1$，$v$ 为整向量。假设有一个固定坐标在所有方向中均取同一个非零整数 $b$。

设 $F=(X,Y)$ 在格盒邻域内为 $C^2$ 映射，在格点上单射。在各列所在的实线段上，两坐标为无极点的有理函数，分子、分母次数各至多 $d\ge1$。每列取任意半数标签的像凸包作为查询。下文 $\tau$ 只要求刺中这些查询。记
$$
 A_p(v)=dX(p)v,\qquad
 D_p(v)=\det\big(dF(p)v,d^2 F(p)[v,v]\big).
$$
在每个格点 $p$，将经过该点的各列的非零 $|A_p(v)|$ 分装在若干区间 $[\lambda,\lambda+(hM)\lambda]$ 中。记 $\kappa$ 是各点所需最少区间数的最大值，至少取一。允许换一组固定的可逆线性坐标后再应用结论，次数按换坐标后计算。

**定理 1。** 有绝对常数使
$$
 \tau=O\big(\min\{N,\,R\,d\,\kappa\, h^3\log(2hM)\}\big),
             \qquad \kappa=O(h).                                   \tag{1}
$$
当 $M\le(\min M_\nu)^C$ 且 $C$ 固定时，因而有
$$
 \tau=O_C\left(Rd\,\frac{(\log R)^4}{(\log\log R)^3}\right).
$$
若每处非零横向速度之比至多 $(hM)^C$，则 $\kappa=O_C(1)$，改进为
$$
              \tau=O_C\left(Rd\,\frac{(\log R)^3}{(\log\log R)^2}\right).       \tag{2}
$$
在例如 $C=2$、固定 $d\ge2$ 的后一模型中，(2) 关于 $R$ 的阶由[笔记 272](272_two_quadratic_coordinates_for_planar_weak_nets.md)达到。即使容许任意有界次数的有理变形，只要符合这些条件，继续提高映射次数也不能提升对数的幂。此处给出的是实际刺穿集。任意重凸集和任意格点映射均超出定理的范围。

## 2　方向值的宽尺度计数

**引理 2。** 记 $B=1+hM$。系数任意的 $h$ 元实齐次多项式 $P$，次数 $e\in\{1,3\}$，在 $\|v\|_\infty\le M$ 的整向量上，所有非零绝对值能用 $O(h^e)$ 个形如 $[\lambda,B\lambda]$ 的区间覆盖。

**证明。** 从小到大，每次由最小未覆盖值开一个区间。所取的 $l$ 个绝对值相邻比严格大于 $B$，故以 $0,\ldots,B-1$ 为数字的 $B^l$ 个加权和两两不同，比较最大的不同数位即可。将每个对应的单项式向量乘以 $P(v)$ 的符号，得到 $m=\binom{h+e-1}e$ 维整向量，坐标不超过 $M^e$ 的绝对值。上述各和在同一个线性泛函下两两不同，故
$$
                 B^l\le(2l B M^e+1)^m .
$$
若 $l\ge m$，令 $x=l/m$，则 $x\le O(1)+\log_B x$，从而 $l=O(m)$。证毕。

在固定 $p$，$A_p$ 是一次，$D_p$ 是三次。这与沿线有理函数的次数无关。一次情形即给出 $\kappa=O(h)$。每个分子区间配一个分母区间后，非零绝对比值变化至多 $B^2$ 倍，故 $D_p(v)/A_p(v)$ 最多占据 $O(\kappa h^3\log B)$ 个带符号二进尺度。

<a id="blocks"></a>

## 3　等长分块中只有线性多个例外

**引理 3。** 将一个实区间分成等长小段。对非零实多项式 $P$，除至多 $80\deg P$ 个小段外，$P$ 在每个闭小段上均不变号、无零点，且绝对值最大与最小之比小于二。

**证明。** 缩放为单位小段。设次数为 $m>0$，将各复根按重数列出，把位于上半平面的根反射到下半平面，得到 $\zeta_1,\ldots,\zeta_m$。在实轴上除根以外有
$$
 \frac{P'(x)}{P(x)}=\Re H(x),\qquad H(z)=\sum_{a=1}^m\frac1{z-\zeta_a}.
$$
先证
$$
             |\{x: |H(x)|\ge 1/4\}|\le16\pi m.                     \tag{3}
$$
取 $G(z)=4\mathrm i H(z)/(1+4\mathrm i H(z))$。上半平面内 $\Im H<0$，故 $G$ 在闭上半平面无极点，实根处是可去奇点。对实数 $x$ 写 $w=4\mathrm i H(x)$，则 $\Re w\ge0$，且
$$
 \Re G(x)=\frac{\Re w+|w|^2}{|1+w|^2}\ge0 .
$$
当 $|w|\ge1$ 时右式至少 $1/4$。由 $G(z)=4\mathrm i m/z+O(|z|^{-2})$ 在上半圆积分，得 $\int_{\mathbb R}\Re G(x)\,dx=4\pi m$。这就证明了 (3)。

对每个根删掉距其实部不足一的闭小段，每根至多删四段。剩余单位小段 $I$ 满足
$$
 \sum_I\sup_{x\in I}|H'(x)|
 \le\sum_a\sum_I\operatorname{dist}(I,\Re\zeta_a)^{-2}
 \le 2m\sum_{j\ge1}j^{-2}<4m.
$$
故至多另有 $16m$ 段导数上界超过 $1/4$。再除去整段都有 $|H|\ge1/4$ 的至多 $16\pi m$ 段。每个剩余段上 $|H|\le1/2$，所以 $\log|P|$ 的振幅至多 $1/2<\log 2$。常数多项式直接成立。证毕。

## 4　由格点处的导数实际构造刺点

取 $K=2^{16}d$，$\ell=q/K$。若 $\ell<2^{42}$，直接用全部样本即满足 (1)。否则设 $m_0=\lfloor\ell/2^{40}\rfloor$。在共同步长的坐标，选取格点使该坐标除以 $|b|$ 后的下取整为 $0\bmod m_0$，记这些点为 $U$。沿每列这个商每次改变一。由该坐标边长至少为 $1+(q-1)|b|$ 得
$$
                       |U|=O(N/m_0)=O(Rd).
$$
对每个 $p\in U$ 放入 $F(p)$。对每个非零带符号尺度 $\sigma[2^j,2^{j+1})$，只要它含有某个 $D_p(v)/A_p(v)$，再放入
$$
                   F(p)+(0,\sigma 2^{j-23}\ell^2).                 \tag{4}
$$
引理 2 给出 (1) 中的规模。

固定一列及其任意 $q/2$ 元子集。沿实参数写该曲线为 $(x(t),y(t))$，在 $[0,q-1]$ 上分 $K$ 个等长段，每段长度介于 $\ell/2$ 与 $\ell$。记 $A=x'$，$D=x'y''-y'x''$。$A$ 的分子和分母次数和至多 $4d$，$D$ 的至多 $12d$，后者可用两原分母三次方之积作分母。若 $A$ 恒零则仅看 $y'$。对所需非零函数的分子、分母用引理 3。坏段共至多 $1280d<K/32$，每段至多有 $\ell+1$ 个整数标签。故某个好段中至少有 $\ell/4$ 个所选标签。在该段找三个所选下标 $a<b'<c$，两段差均至少 $\ell/10$。取 $U$ 中下标距 $b'$ 不超过 $m_0$ 的格点 $p$，它在 $a,c$ 之间。

若横坐标恒定，则在好段上纵坐标单调，$F(p)$ 在端点连线上。若 $A$ 不恒零而 $D$ 恒零，则在好段上 $A$ 不变号且不为零，图像为直线，结论相同。余下情形在好段上 $|A|,|D|$ 分别至多变化四倍。设 $g$ 为以 $x$ 为变量的图像函数，$g''=D/A^3$。以 $p$ 的参数为零，在 $-u,v$ 两端取弦，$u,v\ge0$。弦在 $X(p)$ 处相对 $Y(p)$ 的位移记作 $E$。只要两端在本段且 $uv>0$，
$$
  \operatorname{sgn} E=\operatorname{sgn}(D_p(v_0)/A_p(v_0)),\qquad
  2^{-13}uv\,|D_p(v_0)/A_p(v_0)|\le |E|
       \le 2^{11}uv\,|D_p(v_0)/A_p(v_0)|,                          \tag{5}
$$
其中 $v_0$ 是该列的整方向。确实，弦插值余项是某个中间点的 $g''/2$ 乘两侧横距的绝对值之积。$|g''|$ 相对锚点的变化因子至多 $4^4$，横距各在锚点速率乘相应步数的 $1/4$ 至 $4$ 倍之间。若 $uv=0$ 则位移为零。

长弦用 $a,c$，故 $uv\ge(\ell/16)^2$。短弦用 $b'$ 与另一侧端点，故 $uv\le\ell^2/2^{40}$，重合时用单点。由 (5)，以 $\ell^2|D_p(v_0)/A_p(v_0)|$ 为单位，长弦高度至少 $2^{-21}$，短弦至多 $2^{-29}$。对应的 (4) 在同侧且高度介于 $2^{-24}$ 与 $2^{-23}$，因而在两个弦点的连线上。该子集的像凸包被刺中。

## 5　换元与紧性

当 $M\le(\min M_\nu)^C$ 时，$h\log M=O_C(\log R)$。若 $q<\log R$，用 $N=Rq/2$ 足够。否则 $h=O_C(\log R/\log\log R)$ 且 $\log(2hM)=O_C(\log M)$，代入 (1) 即得两条上界。

在[笔记 272 的例子](272_two_quadratic_coordinates_for_planar_weak_nets.md)中，各方向的第零分量均为一，$q$ 为最短边，最长边 $4h q\le q^2$（这里 $h$ 沿用该笔记的参数）。所有格点处横向速度在 $[1/2,2h]$ 中。为对每个充分大的实数 $R$ 都在单个格盒中达到紧阶，取 $R_h\le R<R_{h+1}$，把其余各边增至满足 $2M^{4h}\le R$ 的最大整数 $M$。于是 $M=O(hq)$，$R/(2M^{4h})<(1+1/M)^{4h}=O(1)$。在新盒上重新选小扰动，原线数下界与导数估计仍成立。此处用原有理映射即可，无须对像样本另作一般位置扰动。证毕。

<a id="english"></a>

## Weak nets for progressions mapped to rational curves

Let $G=\prod_{\nu=1}^h\{0,\ldots,M_\nu-1\}$ with $h\ge2$, $N=|G|$, $M=\max M_\nu$, $q\le\min M_\nu$ a positive even integer, and $R=2N/q$. Take any family of $q$-term integer progressions in $G$ whose directions have a common nonzero entry $b$ in one fixed coordinate. Suppose $F=(X,Y)$ is $C^2$ on a neighborhood of the box, injective on $G$, with both coordinates rational on each progression segment, of numerator and denominator degrees at most $d\ge1$ and without poles. The queries are the hulls of the images of arbitrary half-subsets of individual progressions. At each grid point put
$$
 A_p(v)=dX(p)v,\qquad D_p(v)=\det(dF(p)v,d^2F(p)[v,v]).
$$
Let $B=1+hM$. Let $\kappa\ge1$ be the least integer such that at each grid point $p$ the nonzero $|A_p(v)|$ on incident progressions are covered by $\kappa$ intervals $[\lambda,B\lambda]$.

**Theorem.** The queries admit a hitting set of size
$$
             O(\min\{N,Rd\,\kappa\,h^3\log B\}),\qquad \kappa=O(h).
$$
If $M\le(\min M_\nu)^C$ and the ratio of nonzero horizontal speeds at each point is at most $(hM)^C$, the bound is $O_C(Rd\log^3 R/(\log\log R)^2)$. This order in $R$ is attained already for $C=d=2$. Without the speed assumption, keeping the side-length condition, the bound is $O_C(Rd\log^4 R/(\log\log R)^3)$. These bounds concern the prescribed queries only.

**Counting scales.** For a real homogeneous form $P$ of degree $e=1$ or $3$ on integer vectors of sup norm at most $M$, the nonzero $|P(v)|$ fit in $O(h^e)$ intervals $[\lambda,B\lambda]$. Greedily take the smallest uncovered value each time. Successive selected values have ratio greater than $B$, so the sums with digits from $0$ to $B-1$ are distinct. The same is true of sums of the corresponding signed monomial vectors, of dimension $m=\binom{h+e-1}e$, using the sign of $P(v)$. If there are $l$ selected values, $B^l\le(2lBM^e+1)^m$, hence $l=O(m)$ by taking logarithms to base $B$ and using $m\le O(B^e)$. This applies to $A_p$ and $D_p$ regardless of $d$. Consequently $\kappa=O(h)$ and $D_p/A_p$ occupies $O(\kappa h^3\log B)$ nonzero signed dyadic scales at each $p$.

**A univariate observation.** Partition an interval into equal closed subintervals. For every nonzero real polynomial $P$ of degree $m$, on all but at most $80m$ pieces it has no zero and its absolute value varies by a factor less than two. To see this, rescale to unit lengths and reflect all upper half-plane roots into the lower half-plane. For the resulting roots $\zeta_a$ with multiplicity, write $H(z)=\sum_a(z-\zeta_a)^{-1}$. Then $\Re H(x)=P'(x)/P(x)$ on the real axis away from the zeros. The function $J=4\mathrm i H/(1+4\mathrm i H)$ has no poles in the closed upper half-plane after removing singularities. Its real part on the real axis is nonnegative and at least $1/4$ where $|H|\ge1/4$, since $\Re(4\mathrm i H)\ge0$. From $J(z)=4\mathrm i m/z+O(|z|^{-2})$ and integration around the upper semicircle, $\int_{\mathbb R}\Re J=4\pi m$. Hence the set where $|H|\ge1/4$ has length at most $16\pi m$.

Discard pieces within distance less than one of a root's real part, at most four per root. On the remaining pieces $I$, $\sum_I\sup_I |H'|\le2m\sum_{j\ge1}j^{-2}<4m$. Discard the at most $16m$ pieces with derivative supremum above $1/4$, and the at most $16\pi m$ pieces entirely in $|H|\ge1/4$. Then $|H|\le1/2$ throughout each remaining piece, so $\log|P|$ oscillates by at most $1/2<\log 2$.

**Hitting the queries.** Put $K=2^{16}d$ and $\ell=q/K$. For $\ell<2^{42}$ take all points. Otherwise use as anchors the points $p$ where the floor of the common coordinate divided by $|b|$ is zero modulo $\lfloor\ell/2^{40}\rfloor$. The floor changes by one in absolute value at each step. Its coordinate range has length at least $1+(q-1)|b|$, so there are $O(Rd)$ anchors. Include $F(p)$ at each anchor, and $F(p)+(0,\sigma2^{j-23}\ell^2)$ for each nonzero occupied scale $\sigma[2^j,2^{j+1})$ of $D_p/A_p$.

Fix a progression with direction $v$ and a half-subset of its labels. Divide $[0,q-1]$ into $K$ equal pieces. Along the curve $(x(t),y(t))$ let $A=x'$ and $D=x'y''-y'x''$. The total degrees of numerators and denominators are at most $4d$ for $A$ and $12d$ for $D$. If $A$ vanishes identically use $y'$ alone. Apply the observation to the numerator and denominator of each nonzero function in use. At most $1280d<K/32$ pieces are bad, each containing at most $\ell+1$ labels. A good piece has at least $\ell/4$ selected labels. Pick three in that piece spaced at least $\ell/10$ apart. An anchor lies within $\ell/2^{40}$ steps of the middle one. If $A$ or $D$ is identically zero, the image is monotone on a line on this piece, so the anchor image works.

Otherwise $|A|$ and $|D|$ vary by factors at most four. As a graph over the horizontal coordinate the curve has second derivative $D/A^3$. The vertical error of the chord across the anchor with step distances $u,w>0$ has the sign of $D_p(v)/A_p(v)$ and absolute value between $2^{-13}uw|D_p(v)/A_p(v)|$ and $2^{11}uw|D_p(v)/A_p(v)|$. Indeed the interpolation remainder is half the second derivative at an intermediate point times the product of the two horizontal distances. Each distance has distortion at most four from the anchor speed times its step distance, and the second derivative has distortion at most $4^4$. The long chord between the outer labels has $uw\ge\ell^2/256$, and the short chord from the middle label to the opposite outer one has $uw\le\ell^2/2^{40}$, using a singleton if needed. The offset chosen on the corresponding dyadic scale lies between the two chord heights. This proves the bound.

Finally $h\log M=O_C(\log R)$ under the side-length condition. For $q<\log R$ use the trivial bound $N=Rq/2$, otherwise $h=O_C(\log R/\log\log R)$ and $\log B=O_C(\log M)$. For sharpness with controlled speeds use [the two-quadratic construction](272_two_quadratic_coordinates_for_planar_weak_nets.md#english). In its notation the common step is one, the horizontal speeds are between $1/2$ and $2h$, and $4hq\le q^2$. For $R_h\le R<R_{h+1}$ enlarge the long sides to the largest $M$ satisfying $2M^{4h}\le R$. Then $M=O(hq)$ and $R/(2M^{4h})<(1+1/M)^{4h}=O(1)$. Rechoose the perturbations on the enlarged box. The same lower bound holds within a single grid.
