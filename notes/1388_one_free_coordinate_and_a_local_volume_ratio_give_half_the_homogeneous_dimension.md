# 1388　只约束一个余维一投影，按齐次维数的一半向上取整

2026-12-24 UTC · 手册第 2 问 · [系数引理](1387_adjacent_blocks_need_only_ratios_between_two_visible_row_growth_rates.md#main) · [正比例组](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) · [English proof](#english)

<a id="main"></a>

## 1　每个重子表自己选投影

记 $d\ge1,\ R\ge2,\ k=\lceil n/R\rceil,\ b=\lceil(d+1)/2\rceil$。列为 $v=(1,x)$，允许重复。对列秩为 $D$ 的点表 $T$，取齐次线性映射 $P$，在其张成空间上秩为 $p=D$ 或 $D-1$，取像空间中的一组基。记
$$
     \Delta(P,T)=
       \frac{\max |\det(Pv_1,\ldots,Pv_p)|}
            {\min_{>0} |\det(Pv_1,\ldots,Pv_p)|}.                    \tag{1}
$$
零行列式略去，空秩取一。该值与像空间的基无关。行列式用输入原有齐次列，映射后不另作逐列归一化。

**定理。** 假设每个 $k$ 项子表 $S$ 都有至少 $\eta k$ 项的子表 $T$，存在上述映射使 $\Delta(P,T)\le\Delta$。$T$ 与映射都允许看到 $S$ 后再选，无须同一方向。则有大小至多
$$
            C_{d,\eta}\,R^b \log(2R)\,(1+\log\Delta)^{b-1}           \tag{2}
$$
的凸集弱 $1/R$ 网。特别地，只要一个固定的仿射投影到 $d-1$ 维满仿射秩、非零单形体积比至多 $\Delta$，就满足条件。另一个坐标可取任意实数。

若把全表的一份秩亏至多一的固定映射限到子表，秩亏仍至多一。该子表像的一组基可用固定的额外像列补成全表像的一组基。于是每个非零小行列式乘上同一绝对常数，就是全表上相应补完的行列式绝对值。这也证明了固定投影的推论及其降秩版本。

<a id="groups"></a>

## 2　仅在常数样本上需要行列式有界

先处理 $k$ 充分大的情形。取一个很小的常数 $\alpha=\alpha_d>0$，取值次序在下文给出。若 $T$ 中某个齐次真超平面含至少 $\alpha$ 比例，就取其中全部标号，限制 $P$，重复。若像中某个真超平面含至少 $\alpha$ 比例也可如此，因为在原张成空间中逆像为真超平面。每步原秩下降，至多 $d$ 步。式 (1) 仍有效。若最后 $D=1$，只需一个标号组，整个组为同一个点。若 $D\ge2$，此时 $p\ge1$。

给定所需的固定分离倍率和组数，应用 1379 引理 4 的证明，先在像列再在原列作向量抽取。对 $p=1$，只需保留同号非零像列，反转符号使其为正。两份坐标均由行列式给出，像行记为 $u$，全维行记为 $f$。对像行每行用到的 $p-1$ 个锚点都来自样本，测量该行的列也来自样本。因此在抽取出的列上，$u$ 的每一行在全部组间的最大值与最小值之比至多 $\Delta$。

从样本放大时，除两份系统的正性及相邻比值区间外，对每个像行本身也附加该组的样本取值区间。它们仍是定数个仿射半空间的交。这里给出概率细节。若此类区域在 $l$ 项上的迹数至多 $C(l+1)^a$，选固定 $N$ 使两次向量抽取后至少有每组 $a+1$ 个样本。取大常数 $h$ 使
$$
                    C(N+h+1)^a(N/(N+h))^{a+1}<1/8 .
$$
在当前子表独立有放回抽取 $N$ 和 $h$ 项。若首份样本内有区域含至少 $a+1$ 项而实际质量不足 $1/(2h)$，第二份避开这一区域的条件概率至少为 $1/2$。在合并样本上随机指定首份的位置，存在这样的全落在首份的迹的概率由上式控制。因此放大失败概率小于 $1/4$。再取 $\alpha$ 小到使两份向量系统在首份样本上任一不满秩事件的概率小于 $1/4$。这可对所有至多 $D$ 或 $p$ 项的组合作并集界，每次末项落入此前真张成空间的概率不足 $\alpha$。$N,a,h$ 可先对有限种秩取最坏值，故无循环依赖。

由此得到每组至少 $c_{d,\eta}k$ 项，两份坐标均按组分离，且每个像行在**所有保留标号**上的变化比仍至多 $\Delta$。

<a id="cuts"></a>

## 3　外端缺行不必猜它的变化

按 1379 式 (8) 的证明，在足够长的一段上，$p$ 个像行分别以固定单位在百分之一相对误差内对准全维有序的 $p$ 行。对准的每一行在全部标号上的变化比至多 $2\Delta$。所有落在首末对准行之间的全维行也有同样的**跨组**变化界，因为对先后两列 $A,B$，$f_i(A)/f_i(B)$ 随 $i$ 递减。

至多一行未对准。若它在外端，令含它的块为两行块，这可通过在另一端安排可能需要的单项完成。于是每个块切口的两行都在对准行的首末之间。若 $D=2$ 则没有切口。按 1387 式 (4)，在固定的
$$
                  \{2^j: |j|\le\lceil\log_2(2\Delta)\rceil+1\}
$$
中逐个选相邻系数比总能成功。只使用原标号及系数，**不用**像、选取的基、见证标号或者 $S$。

具体地对每种 $b'\le b$ 及每份二次幂组合，在全表有序 $b'$ 元组上作 1387 式 (3) 的仿射平均。保留重数。对某个 $S$ 成功的每份元组都有一个组合把它送入同一个至多 $d+1$ 个参考标号的单形。这些元组有至少 $(c_{d,\eta}k)^{b'}$ 份。可以把所有组合的像并为一表，长度至多 $n^{b'}(C_d(1+\log\Delta))^{b'-1}$。直接用单形强网会额外引入 $\log(2+\log\Delta)$。若 $1+\log\Delta\le R^{d+1}$，这个量为 $O_d(\log(2R))$，故得 (2)。若更大且 $d\ge2$，(2) 已超过经典 $O_d(R^{d+1})$ 弱网界。$d=1$ 取一维分位点即可。$k$ 有界时取全表。$\square$

<a id="consequence"></a>

## 4　维数与输入高度

若 $d-1$ 个坐标在任一共同仿射系中有分子、分母位数至多 $B$ 的有理数，则 $\log\Delta=O_d(1+B)$。不要求不同标号使用同一个分母。以 $B=\log^{O(1)}(2R)$ 为例，三到九维的上界主幂依次为 $2,3,3,4,4,5,5$。只在奇维给出手册所列示例上界的主幂，仍附带对数损失。这个条件结果不能代替任意实点集的证明。

<a id="english"></a>

## English proof

Put $k=\lceil n/R\rceil$ and $b=\lceil(d+1)/2\rceil$. Suppose that in every $k$-sublist there is a sublist of at least $\eta k$ labels admitting a linear map of its homogeneous columns of rank loss at most one, with ratio of largest to smallest nonzero full image determinant at most $\Delta$. No renormalization follows the linear map. We prove (2). The map may vary with the sublist. A single fixed map on the whole input suffices since the rank loss does not increase on restriction, and any basis of a restricted image can be completed by fixed additional image columns. Determinant ratios on the restriction are then ratios of full determinants. In particular a rank $d-1$ affine projection with controlled nonzero simplex volume ratio leaves the last coordinate free.

Restrict to any proper homogeneous hyperplane carrying a fraction at least $\alpha_d$ of the current labels, and repeat with the same map. A concentration in a proper image hyperplane also gives such a restriction by pullback. In at most $d$ steps either a single point remains with positive constant mass or we have rank $D\ge2$, image rank $p\ge D-1$ and neither concentration.

Apply the proof of Lemma 4 in 1379 in the image and in full rank. In rank one retain the same nonzero sign and use a positive coordinate. The ordered coordinates in the image are determinants against $p-1$ fixed anchors from the sample. Thus on the extracted sequence each image coordinate varies by a factor at most $\Delta$. Include its closed range on each group among the constraints used to enlarge the groups, together with positivity and all adjacent ratio bounds. These regions are still intersections of a bounded number of affine halfspaces. For a trace bound $C(l+1)^a$, take $N$ sufficient for both extractions with $a+1$ samples per group. For sufficiently large fixed $h$ the probability of any such group of mass below $1/(2h)$ is bounded by $2C(N+h+1)^a(N/(N+h))^{a+1}<1/4$ by the two-sample argument in 1379. Choose $\alpha_d$ small after $N$ to make the probability of any dependence of at most $D$ original or $p$ image columns below $1/4$ by the union bound. All sample sizes are uniform over the finitely many ranks. This gives separated groups of size at least $c_{d,\eta}k$ with the claimed coordinate bounds.

By the alignment argument of 1379 the image rows follow $p$ distinct full rows in order to relative error at most one hundredth after constant scalings, on a long retained piece. For earlier and later columns $A,B$, the ratios $f_i(A)/f_i(B)$ decrease with $i$. Therefore every row between the first and last aligned rows has cross-group variation at most $2\Delta$. If one row is missing at an end, pair it with its neighbor, placing any singleton at the other end. Every block cut then uses two rows between the first and last aligned rows. With just two rows there is no cut.

By 1387 one of $O(1+\log\Delta)$ dyadic choices at each cut suffices for the relative coefficients. For each arity $b'\le b$ put all affine averages of ordered $b'$-tuples at all these choices into a single list with multiplicities. No choice of map or basis is needed. At least $(c_{d,\eta}k)^{b'}$ images are in the same simplex of at most $d+1$ references for the successful arity, even if the correct coefficients vary by tuple. A strong net for simplices on each such list gives (2) for $1+\log\Delta\le R^{d+1}$, since the length is at most $n^{b'}(C_d(1+\log\Delta))^{b'-1}$. For larger $\Delta$ and $d\ge2$ the classical $O_d(R^{d+1})$ weak-net bound suffices. For $d=1$ use quantiles. For bounded $k$ take the entire input. $\square$

If $d-1$ coordinates are rational with at most $B$ bits per numerator and denominator, then $\log\Delta=O_d(1+B)$ by clearing denominators in each minor, independently of the remaining coordinate. This conditional result does not resolve the unrestricted case.
