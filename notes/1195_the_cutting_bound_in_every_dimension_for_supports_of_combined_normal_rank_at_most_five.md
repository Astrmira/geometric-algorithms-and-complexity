# 1195　任意环境维数中只要求支撑法向量合计秩至多五

2026-12-24 UTC · [原像](1180_filling_by_pulling_back_three_dimensional_partitions_in_several_normal_spaces.md#projection) · [只平移原片](1181_translations_preserve_the_normal_spaces_through_sampling_and_the_change_of_test_input.md#main) · [期望归纳](1188_pointwise_expected_section_visits_suffice_in_the_weighted_cutting_induction.md#main) · [小凸包测试](1194_weighted_hits_by_polytopes_with_few_generators_in_an_arbitrary_five_dimensional_section.md#main) · [English proof](#english)

<a id="main"></a>

## 1　结论

**定理 1。** 固定 $d\ge6$。给定 $n$ 张闭 $(d-1)$ 维单形，若支撑超平面的法向量合在一起的秩至多五，则手册第 7 问有
$$
                    O_d\bigl(r^{d-1}+m(r/n)^d\bigr)
$$
的切割，配额为 $n/r$，适用于 $1\le r\le n$。这里没有再将方向分组。原片在支撑内的其余边界不必降维。一般平移后没有真实 $d$ 元交，故在这个输入类中实际可用 $O_d(r^5)$。即使原输入有重合或大量真实交也成立。

**全局秩条件有直接证明。** 固定一份到五维的投影，用完整支撑的五维超平面切割定理（151 第 3 节所引手册定理 47.5.1），在像空间用 $O(r^5)$ 只单形。每只拉回后与紧大单形相交，用常数只单形重分即可。支撑计数控制原片计数，框外另补常数个无界单形。

**下文的局部推广。** 在 1156–1159 的整个归纳中，若每个大室的**新面**法向量各自合计秩至多五，则局部填充已经满足 1188，得到原题的界，允许 $m>0$。各室可用不同的投影，不限制旧面和框外支撑。这个局部条件须在实际用于归纳的各次相对一般位置输入上成立。它没有假定存在统一的全局投影。

<a id="pull"></a>

## 2　对分布作原像

使用 1181 的平移一般位置，或普通的一般位置。只须在 1157 的每只简单室 $P$ 检查 1188，仍以 $g,h,v$ 表示旧面数、全部面数和顶点数。令 $H=C_d s\log(s)b^{d+3}$ 为全部面数的上界，$g\le C_d b^{d+3}$，$b=s^\beta$。取 1173 第 4 节提供的 $\kappa>0$，对 $v\le s^{1+\kappa}$ 直接用该节。以下考察更大的室。

取满秩线性映射 $\pi:\mathbb R^d\to\mathbb R^5$，其行空间包含当前室新面的法向量，秩不足五时任意补齐。把室内各张新面的半空间作为 $\pi x$ 的约束，再加一个严格包住 $\pi(P)$ 的一般位置大单形，得有界满维五维多胞体 $B$。新支撑间的非空交均横截，并且投影前后非空性和余维不变，所以 $B$ 简单。它至多有 $H+6$ 张面，至多有 $C H^2$ 个顶点。

把 1194 的单形逐只拉回，再用全部旧约束裁剪。每一满维块用至多 $g+6$ 道半空间定义，可用 $C_d(2+g)^{C_d}$ 只单形填充。块的开部互不相交，闭包盖住整个 $P$，因为新约束已全部包含在五维体中，$P^\circ$ 的像为开集。若最后一只开单形遇到一个测试对象，它的像必进入对应的五维开单形。

<a id="cost"></a>

## 3　检验各维到访

取 1194 的 $\theta$，并固定 $\eta<\min(\theta/8,\kappa/8)$ 为正。总数和三维以上的穿越逐份至多
$$
                  C(2+g)^C H^{2+\eta}.
$$
任一直线投影为点或直线，故穿越至多 $C(2+g)^C H^{1-\delta}$。若二维 $L$ 为所需截面，则 $P\cap L$ 是至多 $\binom g2$ 个顶点的多边形，投影是同样多生成点以内的凸包。即使 $\pi(L)$ 在 $B$ 内会遇到许多新支撑，仍可直接用 1194 得到期望上界
$$
                   C(2+g)^C H^{2-\theta/2}.
$$
这里必须测试投影多边形本身，把整张投影平面当作未切截面可能不成立。

使 $\beta$ 足够小，三类穿越各有固定正幂余量，总数也至多 $s^{2+\kappa/2}\le v^{2-\kappa/2}$。因此符合 1188。此处按真实的 $m$ 取值归纳，得到局部推广。$\square$

<a id="english"></a>

## English proof

A single global row space of dimension at most five gives $O_d(r^5)$ directly by lifting an ordinary five-dimensional hyperplane cutting. For the local criterion the row space of the new facets may vary between large chambers. Use Note 1173 up to $s^{1+\kappa}$ vertices. In larger chambers factor the new inequalities through a linear map onto five-space and truncate beyond the image of the chamber. The resulting five-polytope is simple. Pull a filling back and clip it by the old inequalities, paying a polynomial in $2+g$.

Lines map to lines or points. A required two-flat intersects the chamber in a polygon with at most $\binom g2$ vertices. Use Note 1194 on its projected hull, since the whole image flat need not avoid new facets. Higher tests use total size. With small enough exponents these bounds fit Note 1188. The local criterion retains the genuine intersection term.
