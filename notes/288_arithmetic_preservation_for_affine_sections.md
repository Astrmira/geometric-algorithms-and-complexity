# 288　截面传递可以保留有理坐标的位数

2026-12-17 · [English proof](#english) · [平面单坐标定理](287_ordered_strips_and_planar_weak_nets_with_one_rational_coordinate.md) · [维数传递](279_planar_transfer_for_weak_nets_in_every_dimension.md) · [凸截面放大](278_a_sharp_threshold_for_convex_sections_of_transversals.md#threshold)

<a id="main"></a>

## 1　留一个坐标完全自由

用 $F_d(R,B)$ 表示下列最坏情形的弱 $1/R$ 网大小。在某一组仿射坐标中，前 $d-1$ 个坐标都是有理数，分子和正分母各至多用 $B$ 位，最后一个坐标是任意实数。允许标号重合。查询为任意凸集。

**定理。** 在固定维数 $d\ge3$ 下，令 $a=d-2$，存在只依赖 $d$ 的常数 $C$，使 $R\ge2,\ B\ge1$ 时有
$$
           F_d(R,B)\le C R^a\log(2R)\, F_2(CR,CB).                 \tag{1}
$$
于是对 $B=R^{o(1)}$，
$$
          \boxed{F_d(R,B)\le R^{d-2+(1+\sqrt{17})/4+o(1)}} .       \tag{2}
$$
这允许在每条竖线上放任意多个高度任意的点。三维指数约为 $2.28078$。两个结论也适用于有限支撑的概率权重。若允许受限坐标为少量实参数的有界次有理函数，见[笔记 302](302_weak_nets_over_finitely_many_real_parameters.md#main)。所有坐标都受控时，[体积比上界](283_volume_ratios_and_weak_nets_in_fixed_dimension.md#main)更强。

在[第 279 篇](279_planar_transfer_for_weak_nets_in_every_dimension.md)中，投影点及中心点可作充分小的一般位置扰动。这里所需位数不能依赖总点数或纵向间距，因此要在原坐标上处理退化。关键是允许截点使用少于 $a+1$ 个位置，并从密集的元组表中找出许多张成**同一个空间**的元组。

<a id="span"></a>

## 2　同一张成空间内有正密度

把前 $a$ 个坐标的投影记为 $\pi$。固定 $v\in\mathbb R^a$，设一张 $n$ 项标号表中有至少 $\delta n^t$ 个有序 $t$ 元组，它们的投影仿射无关且 $v$ 位于投影单形的相对内部。允许 $1\le t\le a+1$。则有一个过 $v$ 的 $(t-1)$ 维仿射空间 $W$，至少
$$
                        (\delta/(2t))^t n^t
$$
个上述元组的投影都张成 $W$。

**证明。** 当某一位置固定其余 $t-1$ 项后剩余选择数为正且小于 $\delta n/(2t)$时，将这些元组删去。每次删掉的是整条当前纤维，每个位置只有 $n^{t-1}$ 条纤维，每条至多删一次，合计损失至多 $\delta n^t/2$。从一个剩余元组出发，按位置从前向后各替换一次，允许选回原项，每步至少有 $\delta n/(2t)$ 个选择。每次其余 $t-1$ 个投影和 $v$ 已张成整个 $W$，因为被换位置的重心系数严格为正。故空间不变，且选择序列由末元组唯一决定。$t=1$ 时空间就是 $\{v\}$。$\square$

<a id="centers"></a>

## 3　有理中心和所有可能的秩

当前输入表记为 $P$，$|P|=n$，$k=\lceil n/R\rceil$。使用[第 279 篇 §2](279_planar_transfer_for_weak_nets_in_every_dimension.md#menu)的单形分割及对块代表权重的取整。取充分大的固定块数参数 $b$，记
$$
        L=4(a+1)c_{\rm sp} b^{1-1/a},\qquad h=b/(4L).
$$
分割可直接用于有重数的投影。若使用互异点版本，可先在投影空间作趋于零的扰动，沿子列固定各块的标号名单。每块固定一个代表标号，回到原表取该标号的原坐标。对原表任一闭半空间，把边界稍向外移，使原有成员及非成员在充分小的扰动中均不变。于是每个半空间上用块代表代替原点的质量误差估计原样传回。这里只有块名单进入后续构造，不保留扰动坐标。

除去某个至多 $4n/b$ 项的块内已有至少 $k/L$ 项的情形，对每个 $k$ 元子表 $S$，某个预选中心 $v$ 在 $\pi(S)$ 上具有至少 $1/(2(a+1))$ 的闭半空间深度。所有中心均可用 $O_d(B)$ 位的有理坐标。确实，按第 279 篇选取全部有界分母权重向量，对每个向量取所有权重大于 $a/(a+1)$ 的代表子集的凸包交中的一点。该交非空。对每个凸包各用一组非负且和为一的重心变量写出共同点，所得有界线性系统规模只依赖 $d$。取顶点并用 Cramer 法则即可。无需把中心移出低维空间。

从 $S$ 有放回抽取常数个标号，以正的常数概率，投影凸包含 $v$。这与第 279 篇一样，用闭半空间强网和严格分离即可。取一份正支撑最小的表示，支撑投影仿射无关，故只有 $t\le a+1$ 项。对样本中的常数个位置子集取并界，某个 $t$ 有至少 $\delta_d k^t$ 个来自 $S^t$ 的第 2 节元组。于是可固定 $W$，保留至少 $c_d k^t$ 个元组，它们全在
$$
                 E=\pi^{-1}(W),\quad \dim E=t+1 .
$$
所有这些元组与平面 $H=\pi^{-1}(v)$ 在 $E$ 中横截。

<a id="anchors"></a>

## 4　无需枚举所有空间

令 $D=\operatorname{conv}(S)\cap H$。对 $E$ 内的标号表 $S\cap E$ 使用[第 278 篇定理 1](278_a_sharp_threshold_for_convex_sections_of_transversals.md#threshold)，截面维数为二，位置数为 $t$。好元组密度有正常数下界，且 $|S\cap E|\ge c'_d k$。得到 $t-1$ 个锚位置上的有界复杂度半代数集 $U$ 和剩余位置上的标号集合 $V$。$U$ 含至少 $c''_d k^{t-1}$ 个输入锚元组，$|V|\ge c''_d k$，$U\times V$ 上每个元组都横截且截点在 $D$ 中。将 $U$ 写成环境空间中的集合时，加入属于 $E$ 的线性等式即可。复杂度界不依赖未知的 $W$。

对每个预选中心、$t$ 和锚位置，预作如下两层网。

* 在 $P^{t-1}$ 上作质量门槛 $c''_d/R^{t-1}$ 的有界复杂度半代数强网，取 $O_d(R^{t-1}\log(2R))$ 个锚元组。$t=1$ 时只用空元组。
* 对每个选中的锚元组，逐个加入一个输入标号。若所得 $t$ 个投影仿射无关且 $v$ 在其单形相对内部，就记录唯一的重心组合所给的平面点。表长至多 $n$。平面坐标取后两个输入坐标方向。重心系数由至多 $a+1$ 阶的满列秩系统解出，取一个非奇异子式即可，故第一个平面坐标只有 $O_d(B)$ 位。第二个坐标不受限。在这张表上作参数 $C_dR$ 的平面弱网。

第二步只测试唯一的重心表示，无须知道 $W$。在选中某个属于 $U$ 的锚元组后，$V$ 的标号全部给出 $D$ 中的记录，故相应平面网刺中原凸包。$t=1$ 对应选取投影本来就等于中心的标号。

## 5　递归

小表或 $k$ 有界时取全部输入只花 $O_d(R)$。其他情形合计常数个中心和位置选择，费用至多
$$
           C'_d R^a\log(2R)\,F_2(C'_d R,C'_d B)
$$
再加至多 $b$ 个参数 $R/h$ 的递归项，$R<h$ 时省去。这里不用对有理坐标作分离拷贝。只要 $R/h\ge1$，
$$
             F_2(C'_d R/h,C'_d B)
                 \le F_2(C'_d R,C'_d B)/\lfloor h\rfloor .
$$
把 $\lfloor h\rfloor$ 份同一有限实例沿完全自由的纵坐标移到两两分离的高度带中，要求命中每一份内的重凸包即可。取 $b$ 足够大使 $h\ge2$ 且 $b h^{-a}/\lfloor h\rfloor\le1/2$，递归求和得 (1)。由[第 287 篇](287_ordered_strips_and_planar_weak_nets_with_one_rational_coordinate.md#main)得到 (2)。有限支撑权重按总变差小于 $1/(2R)$ 的有理权重逼近，再按分母复制标号，参数放大到 $2R$ 即可。$\square$

<a id="english"></a>

## Arithmetic preservation for affine sections

Let $F_d(R,B)$ be the worst minimum weak $1/R$-net size over finite lists admitting an affine frame in which the first $d-1$ coordinates are rational with numerator and denominator bit lengths at most $B$. The last coordinate may be any real number. For fixed $d\ge3$ put $a=d-2$. For a dimensional constant $C$ we have
$$
          F_d(R,B)\le C R^a\log(2R)\,F_2(CR,CB)
$$
for $R\ge2,\ B\ge1$. Consequently $B=R^{o(1)}$ gives $F_d(R,B)\le R^{d-2+(1+\sqrt{17})/4+o(1)}$ by the [one-coordinate planar theorem](287_ordered_strips_and_planar_weak_nets_with_one_rational_coordinate.md#english).

**Keeping a common span.** Project onto the first $a$ coordinates by $\pi$. Suppose at least $\delta n^t$ ordered tuples of an $n$-label list have affinely independent projections whose simplex contains a fixed $v$ in its relative interior, with $1\le t\le a+1$. At least $(\delta/(2t))^t n^t$ such tuples span the same projected $(t-1)$-flat $W$. Indeed, delete each nonempty coordinate fiber with fewer than $\delta n/(2t)$ remaining tuples until none exists. At most half the guaranteed count is lost since each of the $tn^{t-1}$ fibers empties at most once. Starting from a remaining tuple, replace each entry once in order, allowing the old entry. At each step the other projections together with $v$ already span $W$ by strict positivity of the barycentric coefficient of the replaced entry. Each step has at least $\delta n/(2t)$ choices, and the final tuple determines them. For $t=1$, $W=\{v\}$.

**Rational centers without perturbing the answer.** For an input $P$ of size $n$ put $k=\lceil n/R\rceil$. Use the partition and rounded block weights of [Note 279, Section 2](279_planar_transfer_for_weak_nets_in_every_dimension.md#menu) with a sufficiently large fixed parameter $b$. Put $L=4(a+1)c_{\rm sp}b^{1-1/a}$ and $h=b/(4L)$. For repeated projected labels one may perturb them to distinct points tending to the originals and pass to a subsequence with fixed block memberships and representatives. For each original closed halfspace, shift the boundary slightly outwards to preserve every membership and nonmembership under sufficiently small perturbations. Thus the mass error bound holds for the original representatives too. Only the label lists are retained.

Unless a block of size at most $4n/b$ contains at least $k/L$ labels of a given $k$-label set $S$, one of a fixed number of centers $v$ has closed halfspace depth at least $1/(2(a+1))$ in $\pi(S)$. For each rounded weight vector, intersect the hulls of all representative subsets of weight greater than $a/(a+1)$. The intersection is nonempty by Helly's theorem. Use barycentric variables for each hull and take a vertex of the resulting bounded feasible polytope. Its size depends only on $d$, so Cramer's rule gives a center with $O_d(B)$ bits. Leave this center in its original position, including all degeneracies.

A constant sample from $S$ with replacement contains $v$ in its projected hull with positive constant probability by the closed halfspace net argument of Note 279. A minimum positive support is affinely independent. Taking a union bound over the constantly many subsets of sample positions gives some $t\le a+1$ with at least $\delta_d k^t$ tuples as above. By the common span argument, at least $c_d k^t$ of them have the same projected span $W$. In $E=\pi^{-1}(W)$, of dimension $t+1$, these tuples are transverse to the plane $H=\pi^{-1}(v)$.

**Anchors without listing the spans.** Apply [Note 278, Theorem 1](278_a_sharp_threshold_for_convex_sections_of_transversals.md#threshold) in $E$ to the table $S\cap E$ and the section $\operatorname{conv}(S)\cap H$. This table has size $\Omega_d(k)$ and the good tuples have constant density. The theorem gives a bounded-complexity semialgebraic set $U$ on $t-1$ positions containing $\Omega_d(k^{t-1})$ anchor tuples, and a set $V$ of $\Omega_d(k)$ labels on the last position, with every tuple of $U\times V$ transverse and mapped into the section. The embedding into the ambient space adds only linear equations for membership in $E$.

For each center, $t$ and ordered choice of anchor positions, take a strong net on $P^{t-1}$ for such semialgebraic sets at an appropriately small constant times $R^{1-t}$. This gives $O_d(R^{t-1}\log(2R))$ anchors, using only the empty anchor for $t=1$. For each selected anchor complete it with each input label. Whenever the projected tuple is affinely independent and its simplex contains $v$ in its relative interior, record the unique barycentric combination on $H$. This test is independent of $W$. Solving by a nonsingular minor of the full-column-rank system gives barycentric coefficients of $O_d(B)$ bits. In the last two coordinates the first coordinate of the recorded point therefore has $O_d(B)$ bits and the other is unrestricted. Take a planar weak net of parameter $C_dR$ on each list of at most $n$ records. For a selected anchor in $U$, every completion from $V$ yields a point in the required section, so a planar net hits the hull.

**Summation.** Small $n$ or bounded $k$ costs $O_d(R)$. The nonrecursive cost is at most $C'_dR^a\log(2R)F_2(C'_dR,C'_dB)$, with at most $b$ recursive calls at $R/h$ when $R\ge h$. Vertical translation into disjoint height bands preserves the rational coordinate. Taking $\lfloor h\rfloor$ copies thus gives
$$
       F_2(C'_dR/h,C'_dB)\le F_2(C'_dR,C'_dB)/\lfloor h\rfloor .
$$
Choose $b$ large enough that $h\ge2$ and $bh^{-a}/\lfloor h\rfloor\le1/2$. The geometric sum proves the bound. For finite probability weights approximate in total variation within $1/(2R)$ by rational weights, duplicate the labels and use parameter $2R$. $\square$
