# 1336　每个大标号子集内都有许多按倍率分离的弓高

2026-12-24 UTC · 手册第 2 问 · [任意子集的七点](1333_a_hereditary_height_obstruction_and_exact_incidence_saving_near_the_early_points.md#small) · [历史带界](951_a_common_horizontal_scale_for_many_late_determinants.md#main) · [中段出现次数](975_eliminating_the_extra_real_parameter_in_all_diffuse_limits.md#critical) · [尺度与精度](1311_the_global_height_window_in_the_planar_weak_net_obstruction.md#growth) · [有限行列式](952_no_low_degree_algebraic_approximants_even_in_unrelated_fields.md#size) · [English proof](#english)

<a id="main"></a>

## 1　直接使用中段，按所选标号的出现数分块

假设一般平面凸集弱网没有固定的 $O(R^{3/2-\xi})$ 改进，取 1311 的序列及 1333 的 $W,\tau,H_-,H_+,B=2n/\omega,\rho=H_-B^{-10}$。一次标号的指定出现按 953、954 的子表计。后文三点弓高指中点纵坐标减两端在其横坐标处的内插值，按横坐标排定三点。

**定理 1。** 固定 $0<\lambda<1$。从早期标号中任取 $N\ge m^{3-\lambda}$ 个，每个点可在最大范数下独立移动至多 $\rho$。在这些标号上存在至少
$$
                                m^{1-\lambda-o(1)}                 \tag{1}
$$
个三元组，其原横坐标两两相隔至少 $\omega$，其扰动后的弓高绝对值均非零且按次序每次增长至少两倍。所有三元组可在扰动前选定，允许跨组重用点。

**证明。** 取任意充分小的 $\nu>0$，$\lambda+\nu<1$。$W$ 内指定出现总数至少 $Nm^{1-o(1)}$。只计所选标号，每行不足
$$
                            L=m^{1-\lambda-\nu/2}
$$
项时丢掉该行。至多丢掉 $m^{3+o(1)}L=o(Nm^{1-o(1)})$ 项，这里右端的小量指相对上述实际总数趋零。按原行次序作连续块，令 $t=\lceil m^{\lambda+\nu}\rceil$，每到本块出现总数首次至少 $2Nt$ 就结束该块，末块不足则弃。因一行至多 $m$ 项，每个整块有 $[2Nt,3Nt]$ 次出现。整块数至少 $m^{1-\lambda-\nu-o(1)}$。

对一块记 $h_0,h_1$ 为起末两行高度。在块内每标号略去前 $t$ 次出现，但这些出现仍算作历史。至少有一行留下原来所计项的一半。取这样的行，余项至少有 $L/2$ 个。按 951 第 1 节，每条半宽 $h_0/16$ 的竖直仿射带中至多有
$$
               O\left(T_0 m\log^2(2m)/t+\log(2m)\right)
                              \le m^{1-\lambda-\nu+o(1)}=o(L)
$$
个余项，因为每项已经有 $t$ 次高度不小于 $h_0$ 的先前使用，$T_0=m^{o(1)}$。同一行上长度 $\omega$ 的横区间只含 $m^{o(1)}$ 个指定项，由 953、954 的短区间选择。用横向两端的弦，排除它的半宽 $h_0/16$ 带和离两端不足 $\omega$ 的两段，仍可选中点。由该行自身的半宽 $H_i/100$ 仿射带，三点原弓高绝对值在
$$
                         (h_0/16,\ h_1/50] .                        \tag{2}
$$
因此 $h_1>(50/16)h_0$。下一整块的起始高度不低于本块末高，故下一弓高绝对值与前一弓高绝对值之比也大于 $50/16$。本处不必按余数再分组。

扰动后横序不变。内插比的变化至多 $C\rho/\omega$，纵坐标为 $O(n)$，因而弓高绝对误差至多 $O(n\rho/\omega)=o(H_-)$。由 (2) 各比值仍大于二。令 $\nu$ 沿任意小固定值取遍，得 (1) 的含义，即任意固定的额外正幂损失都足够。$\square$

<a id="dictionary"></a>

## 2　少量自由参数不能分别配上低次数、低高度的任意系数

取固定整数 $r\ge1$。称点坐标有一份 $r$ 阶表示，指每个分量可由以下实数经一个分子、分母各为总次数与系数绝对值之和均至多 $r$ 的整系数多项式之商给出：

* 从一个公共表中取至多 $r$ 个任意实数；
* 另取至多 $r$ 个实代数数，每个分别为次数至多 $d$、系数绝对值至多 $H\ge2$ 的非零整系数多项式的根。

第二类数可逐分量任意重选。只要求实际分母不为零。设公共表大小至多 $M\ge1$。

**推论 2。** 若上述扰动后 $N\ge m^{3-\lambda}$ 个点都有这种表示，则有只依赖 $r$ 的常数 $C_r$ 使
$$
             m^{1-\lambda-o(1)}
                         \le C_r M^{6r} d^{C_r}(1+\log H).          \tag{3}
$$
特别地，对固定 $0<\lambda<\gamma<1$，若 $\log H\le m^{1-\gamma}$，必有 $M$ 或 $d$ 至少为 $m$ 的固定正幂。

**证明。** 从定理 1 的每个三元组记录六个分量用到的公共表下标，缺项用占位符。记录数至多 $(1+M)^{6r}$。固定记录，弓高是该记录中固定实数的两个有界次数多项式值之商。各系数为至多 $6r$ 个代数数的整系数多项式，复杂度有只依赖 $r$ 的界。把固定实数的全部所需单项式排成同一列。对分子、分母分别按 952 引理 4 取 $Q=2$，故所有非零商的绝对值可由有界多个正区间覆盖，每个区间两端比的对数至多 $C_r d^{C_r}(1+\log H)$。由于所选弓高每次至少翻倍，逐记录求和得 (3)。$\square$

本推论不要求近似坐标本身是代数数。若每点都能从少数共享的局部标架及各自独立的代数参数读出，自由标架中任意实数全部计入公用表即可。

<a id="english"></a>

## English proof

In the planar obstruction of 1311 and 1333 take any $N\ge m^{3-\lambda}$ labels for fixed $0<\lambda<1$. Move them by at most $\rho=H_-B^{-10}$. At least $m^{1-\lambda-o(1)}$ triples chosen before motion have original pairwise abscissa gaps at least $\omega$ and nonzero absolute chord errors increasing by factors at least two after motion.

Take $0<\nu<1-\lambda$. There are at least $Nm^{1-o(1)}$ prescribed uses in $W$. Discard rows with fewer than $L=m^{1-\lambda-\nu/2}$ selected uses. The loss is negligible. For $t=\lceil m^{\lambda+\nu}\rceil$ form consecutive blocks of retained rows, stopping each at the first count at least $2Nt$. Each complete block has at most $3Nt$ uses and there are at least $m^{1-\lambda-\nu-o(1)}$ blocks. Within each block omit the first $t$ uses per label. Some row retains at least half its count. With first and last heights $h_0,h_1$, the history bound of 951 allows only $m^{1-\lambda-\nu+o(1)}=o(L)$ surviving entries in an affine band of half-width $h_0/16$. Take the chord of the two horizontal extremes and a third entry outside this band and at horizontal distance at least $\omega$ from either end, possible by 953 and 954. Its absolute chord error lies in (2). The next such value is larger by a factor exceeding $50/16$. The motion changes errors by $O(n\rho/\omega)=o(H_-)$. This proves the bound for every fixed $\nu$ and hence (1).

Suppose each coordinate after motion is a quotient of integer polynomials of degree and coefficient one-norm at most $r$, in at most $r$ entries from one list of $M$ arbitrary reals and at most $r$ unrelated real roots of integer polynomials of degrees at most $d$ and coefficient bound $H\ge2$. Record the $6r$ list indices for each triple, padding as needed. For a fixed record the chord error is a quotient of evaluations on a fixed finite vector of monomials in the listed reals. Coefficient entries are bounded-complexity integer polynomials in at most $6r$ roots that may vary by triple. Lemma 4 of 952 with base two covers the numerator and denominator magnitudes separately by boundedly many intervals of logarithmic length at most $C_r d^{C_r}(1+\log H)$. Take quotients and count the doubling values in each record. This gives (3). $\square$
