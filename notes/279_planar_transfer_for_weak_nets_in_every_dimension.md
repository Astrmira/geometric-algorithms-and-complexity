# 279　从任意维数直接传到平面的一条弱网不等式

2026-12-17 · [English proof](#english) · [凸截面定理](278_a_sharp_threshold_for_convex_sections_of_transversals.md) · [三维直接证明](277_slicing_spatial_weak_nets_by_a_plane.md) · [手册第 2 问](https://arxiv.org/pdf/1702.03676#page=21)

<a id="main"></a>

## 1　结论

记 $f_d(R)$ 为 $\mathbb R^d$ 中有限非空点集对全部凸集所需的最坏弱 $1/R$ 网大小。网点允许在输入之外。

**定理。** 每个固定 $d\ge3$ 存在 $C_d\ge1$，使 $R\ge1$ 时
$$
           \boxed{ f_d(R)\le C_d R^{d-2}\log(2R)\,f_2(C_dR) .}       \tag{1}
$$
事实上，平面上只需在原标号逐个投影所得的表上作网。所有其余 $d-2$ 个位置一起抽一次强网，故维数增加不再增加对数因子的个数。

代入[平面上界](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md)得 $O_d(R^{d-1/2}\log^3(2R))$。三维有[单独的短证明](277_slicing_spatial_weak_nets_by_a_plane.md)。四维及以上，[Rubin 的现有一般上界](https://arxiv.org/pdf/2104.12654#page=1)在幂次上更小。(1) 在这些维数上的用途是传递新的平面估计。比如若 $f_2(R)=O(R^{1+\theta}\log^A(2R))$，则 $f_d(R)=O_d(R^{d-1+\theta}\log^{A+1}(2R))$，隐常数也依赖平面的估计。

写 $a=d-2$，$t=a+1$。考虑 $n$ 个输入点 $P$，$k=\lceil n/R\rceil$。只需处理 $k$ 元标号子集 $S$ 的凸包。可假设固定满秩线性投影 $\pi:\mathbb R^d\to\mathbb R^a$ 下的点一般位置。确实，有限批指定子集凸包的空交性质在充分小的扰动下保持，由紧性即得。对扰动后的网中每个点，把它刺中的这些凸包换回一处原公共点。这也说明有重数的表可使用同样的 $f_d$。

<a id="menu"></a>

## 2　只须预选常数个平面

下面构造至多 $b$ 个输入子表及常数个仿射平面，只依赖 $P,d$ 与足够大的固定整数 $b$。把 $c_{\rm sp}\ge1$ 取为 $a$ 维[单形分割定理](https://arxiv.org/pdf/2104.12654#page=11)的常数，令
$$
        L=4(a+1)c_{\rm sp} b^{1-1/a},\qquad h=b/(4L).
$$
假定 $n\ge b$，$k\ge4a(a+1)$。对每个 $S$ 至少有一项成立。

* 某个大小至多 $4n/b$ 的输入子表含至少 $k/L$ 个 $S$ 标号。
* 对某个预选平面 $H=\pi^{-1}(v)$，从 $S$ 有放回抽取 $t$ 个标号的元组以至少 $\delta_a>0$ 的概率横截 $H$。这里横截指这些点的投影仿射无关且 $v$ 在它们的单形内部。

**证明。** 把 $\pi(P)$ 分为至多 $b$ 个非空块，块大小至多 $2\lceil n/b\rceil$，各自包含在一个单形的相对内部，任一超平面严格跨过至多 $c_{\rm sp} b^{1-1/a}$ 个单形。$a=1$ 时直接按序分块，用两两分离的区间。块的原标号便是输入子表。每块任取一个投影代表。

假定第一项不成立。把 $\pi(S)$ 的均匀概率集中到各块代表上，权重等于各块中 $S$ 的比例。任一闭半空间的质量变化至多为 $1/(4(a+1))$。确实，成员资格改变要求这个块的单形有点落在超平面两侧，即使某点落在超平面上也由相对内部得到这一点。再把权重化为分母 $8b(a+1)$ 的概率向量，先向下取整，再给相应个数的分量各补一个单位。全部分量的绝对误差之和至多为 $1/(8(a+1))$，以下放宽为 $1/(4(a+1))$。

预先列举**全部**这种有界分母的概率向量。每个取一个加权中心点 $v_0$，使含 $v_0$ 的闭半空间质量均至少为 $1/(a+1)$。存在性由 Helly 定理得到。取质量严格大于 $a/(a+1)$ 的全部代表子集的凸包，任意 $a+1$ 个有公共代表。公共交中每个点均满足要求，否则补开半空间中的代表凸包会排除它。

对上面得到的向量，关于 $\pi(S)$，每个含 $v_0$ 的闭半空间的质量至少为 $1/(2(a+1))$。可将每个 $v_0$ 预先微扰到 $v$，避开任意至多 $a$ 个投影点的仿射包，并为满足此深度要求的所有 $S$ 同时保留至少 $1/(4(a+1))$ 的深度。事实上，若存在任意小的失败扰动，因 $S$ 有限，可固定一个 $S$，取通过扰动中心的坏半空间并令单位法向量趋于极限。极限开侧至多含 $k/(4(a+1))$ 个点，极限边界至多含 $a$ 个点。更精确地，由整数性，开侧点数严格小于 $k/(4(a+1))$，故闭侧点数严格小于 $k/(2(a+1))$，矛盾。

按[有限 VC 维强网定理](https://arxiv.org/pdf/1702.03676)，从 $S$ 有放回抽取固定 $u=u(a)\ge t$ 个标号，以至少 $1/2$ 的概率命中投影中所有质量至少 $1/(4(a+1))$ 的闭半空间。因此 $v$ 落在样本投影凸包中，否则严格分离就给出漏掉的半空间。由 Carathéodory 定理和微扰条件，有 $t$ 个样本投影张成包含 $v$ 于内部的满维单形。对 $\binom ut$ 个位置集取并界，得到第二项，$\delta_a=1/(2\binom ut)$。所有平面都在选取 $S$ 之前确定。$\square$

<a id="one-net"></a>

## 3　把所有锚点位置当作一个元组

固定预选平面 $H$，取 $L_H(x)=\pi(x)-v$。对满足第二项的 $S$，令 $K=\operatorname{conv} S$、$D=K\cap H$。取 $P_i=S$，所有横截元组的截点都属于 $D$。对[第 278 篇定理 1](278_a_sharp_threshold_for_convex_sections_of_transversals.md#threshold)取 $p=2$，$t=a+1$。于是可选 $a$ 个位置 $I$，余下一个位置 $j$，以及有界复杂度半代数集 $U$ 和 $V\subseteq S$，满足
$$
     |U\cap S^a|\ge c k^a,\qquad |V|\ge ck,\qquad
                  x\in U,\ y\in V\ \Longrightarrow\
        (x,y)\text{ 横截且 } z(x,y)\in D .                         \tag{2}
$$
这里按 $I,j$ 恢复位置顺序，$c>0$ 和复杂度界只依赖 $d$。最后一项不要求 $x\in S^a$。

具体的网如下，**全部在 $P$ 上预先作出**。

1. 对每个位置选择 $I$，在有序标号表 $P^a$ 上对上述复杂度以内的全部半代数集作强 $c/R^a$ 网。提升到固定次数的单项式后是有界个数的半空间符号，故 VC 维有界，费用为 $O_d(R^a\log(2R))$ 个锚元组。
2. 对每个选中的 $x$，从 $P$ 的每个标号 $y$ 至多得到一个截点。保留所有横截元组的 $z(x,y)$，在这张长度至多 $n$ 的平面表上作参数 $R/c$ 的弱网。空表跳过。

由 (2)，有一个选中的 $x\in U$。此时 $D$ 至少含平面表的 $ck\ge cn/R$ 个标号，故该平面弱网刺中 $K$。即使选中的 $x$ 的分量全都不在 $K$ 中，这一论证仍然有效。这里的平面表长度是 $n$ 量级的上界，避免了把最后几个位置联合投影后用更小的相对质量作网。

<a id="recurrence"></a>

## 4　递归

取 $b$ 足够大，使 $h\ge 2$ 且
$$
                b h^{-a}/\lfloor h\rfloor\le 1/2 ,
$$
因为 $h=b^{1/a}/(16(a+1)c_{\rm sp})$。若 $n<b$ 或 $k<4a(a+1)$，取全部标号只需 $O_d(R)$ 点。其余情形中，第一项的局部比例至少为 $h/R$，所以当 $R<h$ 时它不可能发生。由第 2、3 节，
$$
 f_d(R)\le b f_d(R/h)+C'_d R^a\log(2R)\,f_2(R/c),
$$
其中 $R<h$ 时省去递归项。对整数 $m\ge1$，$u\ge1$，把平面实例分开复制 $m$ 次，并只要求命中单个副本内部的重凸包，得到 $f_2(mu)\ge m f_2(u)$。以 $R^a\log(2R)f_2(R/c)$ 归一化，取 $m=\lfloor h\rfloor$ 并用单调性，递归系数至多 $1/2$。求和即得 (1)。$\square$

[第 278 篇的反例](278_a_sharp_threshold_for_convex_sections_of_transversals.md#sharp)表明，甚至当每个元组都横截时，也未必能把最后一个位置一起纳入同一有界复杂度区域。它未证明 (1) 的 $R$ 次幂或对数项最优。

<a id="english"></a>

## A planar transfer inequality for weak nets in every dimension

Let $f_d(R)$ denote the worst-case minimum size of a weak $1/R$-net for all convex sets on a nonempty finite point set in $\mathbb R^d$.

**Theorem.** For each fixed $d\ge3$ and all $R\ge1$,
$$
          f_d(R)\le C_d R^{d-2}\log(2R)\, f_2(C_dR).
$$
The [planar bound](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md#english) gives $O_d(R^{d-1/2}\log^3(2R))$. See also the [short spatial proof](277_slicing_spatial_weak_nets_by_a_plane.md#english). In dimensions at least four [Rubin's general bound](https://arxiv.org/pdf/2104.12654#page=1) has a smaller exponent. The utility of the inequality there is that it transfers any new planar bound, losing just one logarithmic factor in addition to $R^{d-2}$.

Write $a=d-2$, $t=a+1$, $n=|P|$ and $k=\lceil n/R\rceil$. It suffices to pierce hulls of $k$-element sublists $S$. Assume general position under a fixed surjective linear projection $\pi:\mathbb R^d\to\mathbb R^a$. By compactness a sufficiently small perturbation preserves every empty intersection of the finitely many designated hulls. Each piercing point can then be moved to a common point of the original hulls it served. This also justifies using the same $f_d$ on lists with multiplicities.

### A constant list of planes

Choose a sufficiently large constant integer $b$. With $c_{\rm sp}\ge1$ from the [simplicial partition theorem](https://arxiv.org/pdf/2104.12654#page=11) in dimension $a$, put
$$
 L=4(a+1)c_{\rm sp} b^{1-1/a},\qquad h=b/(4L).
$$
Suppose $n\ge b$ and $k\ge4a(a+1)$. We preselect at most $b$ blocks of at most $4n/b$ labels each and a constant number of planes $H=\pi^{-1}(v)$ so that for every $S$ at least one of the following holds.

* One block contains at least $k/L$ labels of $S$.
* For some selected plane, $t$ independent uniform labels of $S$ form a transverse tuple with probability at least $\delta_a>0$. This means their images span a full-dimensional simplex with $v$ in its interior.

Partition $\pi(P)$ into at most $b$ nonempty blocks of size at most $2\lceil n/b\rceil$ in the relative interiors of simplices, with any hyperplane crossing at most $c_{\rm sp}b^{1-1/a}$ simplices. For $a=1$ use successive blocks in disjoint intervals. Choose one representative from each block.

If the first alternative fails, move the uniform mass of $\pi(S)$ in each block to its representative. The mass of any closed halfspace changes by at most $1/(4(a+1))$. A change of membership forces the boundary to cross the simplex, even when one label is on the boundary, by relative interior. Round to a probability vector of denominator $8b(a+1)$ by flooring and adding one unit to the required number of distinct components. The sum of absolute errors is at most $1/(8(a+1))$, which we relax to $1/(4(a+1))$.

Enumerate **all** such bounded-denominator vectors in advance and take a weighted centerpoint $v_0$ for each. Every closed halfspace containing it has mass at least $1/(a+1)$. Indeed the hulls of sets of representatives of mass strictly greater than $a/(a+1)$ have common intersection by Helly's theorem, since any $a+1$ share a representative. Any point of the intersection works by considering the complementary open halfspace.

For the rounded vector above, $v_0$ has depth at least $1/(2(a+1))$ on $\pi(S)$. Perturb each center slightly to a point $v$ off all affine spans of at most $a$ projected labels, preserving depth at least $1/(4(a+1))$ simultaneously for every $S$ with this original depth guarantee. Otherwise fix a failing $S$ along a sequence of arbitrarily small perturbations by finiteness, take bad closed halfspaces through the perturbed centers and pass to a limit of unit normals. The limiting open side contains strictly fewer than $k/(4(a+1))$ projected labels of $S$, since all those labels eventually lie on the chosen sides. The boundary contains at most $a$ more by general position, contradicting the original depth.

By the [VC net theorem](https://arxiv.org/pdf/1702.03676), a sample of $u=u(a)\ge t$ independent labels of $S$ hits all closed halfspaces of projected mass at least $1/(4(a+1))$ with probability at least $1/2$. Its projected hull then contains $v$ by strict separation. Carathéodory's theorem and the perturbation of $v$ yield $t$ sample positions spanning a simplex with $v$ in its interior. A union bound gives the second alternative with $\delta_a=1/(2\binom ut)$. All planes precede the choice of $S$.

### A single net for all anchor positions

Fix one of the planes and use $L_H(x)=\pi(x)-v$. Suppose the second alternative holds for $S$, and let $K=\operatorname{conv} S$ and $D=K\cap H$. In the product of $t$ copies of $S$, every transverse tuple has its section point in $D$. Apply [Theorem 1 of Note 278](278_a_sharp_threshold_for_convex_sections_of_transversals.md#english) with $p=2$. We obtain $a$ positions $I$, a remaining position $j$, a bounded-complexity semialgebraic set $U$ and $V\subseteq S$ such that
$$
  |U\cap S^a|\ge ck^a,\quad |V|\ge ck,\quad
  x\in U,\ y\in V\ \Longrightarrow\
        (x,y)\text{ is transverse and } z(x,y)\in D .
$$
Restore positions in their original order. The complexity bound and $c>0$ depend only on $d$. The last property does not require $x\in S^a$.

For each choice of $I$, take on the full ordered product $P^a$ a strong $c/R^a$-net for all semialgebraic sets of this complexity. The VC dimension is bounded by lifting to monomials and using a bounded number of halfspace signs. This costs $O_d(R^a\log(2R))$ anchor tuples. For each selected $x$, form the planar list of all $z(x,y)$ with $y\in P$ and the tuple transverse. Take a planar weak net at parameter $R/c$ on this list, skipping empty lists. All choices depend only on the input and parameters.

Some selected $x$ belongs to $U$. Its planar list has length at most $n$ and at least $ck\ge cn/R$ labels in $D$. Hence the planar net hits $K$, even if every component of the selected anchor lies outside $K$.

### Summing

Choose $b$ large enough that $h\ge2$ and $b h^{-a}/\lfloor h\rfloor\le1/2$, possible because $h=b^{1/a}/(16(a+1)c_{\rm sp})$. If $n<b$ or $k<4a(a+1)$, taking all labels costs $O_d(R)$. Otherwise in the first alternative the local fraction is at least $h/R$, impossible when $R<h$. We obtain
$$
    f_d(R)\le b f_d(R/h)+C'_d R^a\log(2R)\,f_2(R/c)
$$
with the recursive term omitted for $R<h$. For integers $m\ge1$ and $u\ge1$, placing $m$ copies of any planar instance in separated disks and considering heavy hulls in individual copies gives $f_2(mu)\ge m f_2(u)$. Normalize by $R^a\log(2R) f_2(R/c)$ and use this inequality with $m=\lfloor h\rfloor$ and monotonicity. The recursive coefficient is at most $1/2$, proving the theorem. $\square$

The [sharp example](278_a_sharp_threshold_for_convex_sections_of_transversals.md#sharp) prevents absorbing the last position into a single bounded-complexity region in general. It leaves open the optimal powers of $R$ and of the logarithm in the transfer inequality.
