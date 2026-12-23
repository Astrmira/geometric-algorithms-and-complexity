# 963　平面弱网的分离匹配归约可用任意固定正参数指数

2026-12-23 · [旧参数门槛](420_the_sixth_power_matching_reduction_and_log_rank_below_cubic.md#main) · [全体标号共同恢复](962_joint_recovery_of_every_site_from_an_arbitrarily_small_power.md#real) · [原问题](405_a_subsquare_root_parameter_reduction_for_planar_weak_nets.md#main) · [English proof](#english)

<a id="main"></a>

## 1　结论与量词

记 $f_2(R)$ 为平面点集对全部凸集的弱 $1/R$ 网的最坏最小大小。固定整数 $\ell\ge3,\ A\ge1$ 和实数 $0<\delta<1/10,\ 0<\theta<1/2$。按 405 定义 $Q_D(n)$。这里重述计数对象，以便核对条件。

* 一共至多 $n$ 个标号，每个平面坐标分量都是公共实参数表中至多 $D$ 个参数的有理函数。参数表大小至多 $n^\theta$，整系数分子、分母的总次数、系数绝对值至多 $D$，实际分母非零。
* 共用 $\ell$ 扇横向窗口，中心 $z_1<\cdots<z_\ell$，半宽为中心到最近其他中心的距离乘 $\delta$。共用依次至少隔两倍的正闭区间 $[A_b,B_b]$。每个区间选若干元组，每元组从每个窗口取一个标号。同区间的元组标号互不重叠。
* 同一元组内每三个横向有序点的竖直内插误差绝对值都属于本区间。元组横向跨度为 $w'$ 时，全部割线斜率距同一数至多 $200 B_b/w'$。
* 跨越全部区间，每两元组至多共用一个标号。若共用一个，其闭割线斜率包的距离至少为两包最大长度的 $\exp((\log(2n))^A)$ 倍。

$Q_D(n)$ 是各区间所选元组总数的最大值。

**定理 1。** 假如不存在 $\eta>0$ 使 $f_2(R)=O(R^{3/2-\eta})$，则对上述任意固定参数，都存在一个固定整数 $D$，使沿一列 $n\to\infty$ 有
$$
                           Q_D(n)\ge n^{3/2-o(1)} .                 \tag{1}
$$
还可以要求每个三点组的中间点在弦上方。每个固定 $0<\lambda<1$ 都允许用至少 $n^{3/2-\lambda}$ 套标号不交的真实种子实现相同的元组、区间和窗口，所恢复三点弓高与真实值之比都距一至多 $2^{-n^{1/2-o(1)}}$。

固定 $\lambda$ 后，$D$ 可以依赖 $\ell,\delta,A,\theta,\lambda$。若让套数指数趋于 $3/2$，此处不再保证 $D$ 固定。标号不交指抽样母表中的标号，不能据此断言原点的数值不同。

<a id="rows"></a>

## 2　对晚期长行同时保留横距和弓高

在 [405 §2](405_a_subsquare_root_parameter_reduction_for_planar_weak_nets.md#scale) 中用原方向分离倍数 $\exp((\log(2R))^{A+3})$，也采用 [421](421_strictly_concave_rows_and_rank_separated_chords.md#main) 的共同反射。取 954 推论 2 的 $G,\omega$，$N=|G_{\rm points}|=m^{3+o(1)}$。由 [962](962_joint_recovery_of_every_site_from_an_arbitrarily_small_power.md#real)，同一套至多 $m^\epsilon$ 个真实点给全部 $N$ 个标号恢复两坐标，$0<\epsilon<\min(\theta,\lambda)$ 固定。用 954 的归一化坐标，$x\in[0,1]$。

在 $F$ 段采用 [751 §2](751_a_single_positive_singular_direction_carries_all_late_errors.md#late) 的行号分档和按块取模三，在它第 (3) 式选择三组前停下。行数 $m^{3+o(1)}$，每行指定项数 $m^{1+o(1)}$，同一块 $b$ 每标号只用 $m^{o(1)}$ 次。所用的 $h_b,H_b^+$ 满足 $h_b\ge\min_F H_i$，下一块的 $h$ 至少是前块的 $H^+$。每行按横序取 $\ell$ 组，每组项数与组间略去的项数均至少为指定项数的 $1/(4\ell)$。这使每个组间秩差都大于 751 中的 $m/K^{90}$，且大于 954 短区间的容量。由 421 引理 3 和 953 对晚期指定项的横向分散，每组各取一项时，各对横距至少为 $\omega$，所有三点的真实弓高 $e$ 满足
$$
                     h_b/32< e\le H_b^+/50 .                       \tag{2}
$$
751 最初按 $K^{16}$ 隔项的步骤可以省去，因为这里只用跨组三点。组间有很多略去项，所用秩在隔项前计算。

令 $\zeta$ 为 962 式 (5) 的误差界。对相距至少 $\omega$ 的晚期两点，直接相减后作除法，割线斜率误差为 $O(N\zeta/\omega^2)$，弓高误差也有这个界。由 954 式 (2) 即使再乘 $N/\omega$ 的任意固定幂，$\zeta$ 仍为 $o(\min_W H_i)$。再用 $\min_F H_i/\max_W H_i\ge2^{m^{1-o(1)}}$，恢复后三点仍有正弓高且相对误差至多 $2^{-m^{1-o(1)}}$。行 $i$ 的恢复割线斜率距变换后原带方向至多 $11 H_i$。这是变换后的 378 式 (3)，不使用早期端点弦去控制晚期带方向。

取 $[A_b,B_b]=[h_b/40,H_b^+/8]$。由 (2)，每个非空块有 $H_b^+>(50/32)h_b$。将这些块按顺序以八为模分组，保留行数最多的一类。因 $(50/32)^7>10$，区间按要求分离。恢复横向跨度 $w'\le2$，故 $11H_i\le 200B_b/w'$。共标号行的方向间距用 378 式 (3) 减去至多 $22\max(H_i,H_j)$，每个斜率包宽度也至多 $22H_i$。下文 $n=m^{2+o(1)}$，且 $\log m=\Theta(\log R)$，所以分离倍数合格。

<a id="windows"></a>

## 3　公共窗口要在剪短后重选

若剪短留下的比例低至 $m^{-o(1)}$，母表中原来按负对数幂估计的坏对比例可能不够。这里用 [370 命题 1](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#main) 保留下来的**逐中心**性质。对每行每个中心点，去掉 $m^{o(1)}$ 个例外后，全部有符号横距只占 $m^{o(1)}$ 个二进档。共同横向正仿射变换至多把每档变成两档。

取 $H=m^{o(1)}\to\infty$ 支配这些数、固定常数、$N/m^3$、$m^3$ 除以剩余行数、$m$ 除以最小组长和 [749 式 (1)](749_several_ordered_row_sets_sharing_a_dense_set_of_labels.md#main) 的因子。依横序每 $\lceil m^3/H^{100}\rceil$ 个标号一块，取各块首项的横坐标形成集合 $Z$。去掉某块含本行至少 $m/H^{10}$ 项的行。一个标号块大小为 $a m^3$，如此去掉的行数为 $b m^3$ 时，749 给
$$
             b/H^{10}\le H(ab)^{3/5},\qquad
             b\le H^{55/2}a^{3/2}.
$$
对各块求和，用 $\max a\le2H^{-100}$ 和 $\sum a\le H$，总损失 $o(m^3/H)$。749 用于该批关联时也可直接由 397 和两侧最大度 $m^{1+o(1)}$ 得到。晚期行若更早做过 749 的最大度修剪，只在修剪后的指定项上计数。

对剩余每行每个中心，把每个有符号二进档等分成 $\lceil 100/\delta\rceil$ 个小档。含不足 $m/H^{10}$ 项的小档全部略去，再略去原逐中心例外，合计 $o(m/H)$ 项。每个剩余小档均含 $Z$ 中的横坐标，因为与此区间对应的全部标号在横序上连续，若无块首则只落入一个块中。于是从各组独立均匀取一项，以 $1-o(1)$ 的概率，每个有序点对 $u,v$ 均有 $z\in Z$ 满足
$$
                      |x_v-z|\le(\delta/100)|x_v-x_u|.             \tag{3}
$$
对每项用最近另一项给出的近似。$\zeta=o(\omega)$，故各恢复点也都落在以这些 $z$ 为中心的指定窗口中，中心有序不重。所有恢复方案可以使用同一批中心。

<a id="sample"></a>

## 4　抽样和参数数目

最小组长为 $d=m^{1+o(1)}$。从全部 $N$ 个标号均匀不放回抽取
$$
                       n=\lceil 10\ell N/d\rceil=m^{2+o(1)} .
$$
每一行的各组同时被命中的概率至少为 $1-\ell e^{-10\ell}$。在这个事件下，各组选一个均匀入样标号，由分组内独立置换对称性，其联合分布正好是组上独立均匀分布。由 (3) 可固定一份抽样和每行至多一个元组，共有 $m^{3+o(1)}$ 个合格元组。$|Z|^\ell=m^{o(1)}$，取使用最多的窗口组。每区间内贪心取标号不交的元组，每取一个最多去掉 $\ell m^{o(1)}$ 个。跨行不重对，(1) 的全部组合要求成立。

每套至多 $2m^\epsilon\le n^\theta$ 个实参数。取种子真实坐标作参数，无需把窗口或选择行的判定数据作为额外参数。由 962 固定深度给出 $D$。定理 1 已得，且有 $\lfloor m^{3-\epsilon}\rfloor\ge n^{3/2-\lambda}$ 套。若让 $\epsilon$ 沿对角序列趋零，则能取 $n^{3/2-o(1)}$ 套，次数上界也可随之变化。$\square$

**限制。** 这里将固定 $\theta$ 从 420 的 $1/6$ 以上放宽到任意正数。还不知道对某个这样的 $\theta$ 能否对每个固定 $D$ 证明幂次节省。式 (1) 是逼近旧弱网上界的必要条件，未改善一般平面弱网的上界。

<a id="english"></a>

## English proof

Suppose planar weak nets have no power saving below exponent $3/2$. The separated matching problem of Note 405 then has size at least $n^{3/2-o(1)}$ for some fixed complexity $D$ at **every** fixed positive parameter exponent $\theta$. Choose $\epsilon<\min(\theta,\lambda)$ in Note 962. Use the final segment of Note 954, the time classes of Note 751 and $\ell$ rank-separated groups per row. All cross-group triples have positive bow height in (2). All pairs have horizontal gap at least $\omega$, so perturbation of slopes and heights costs $O(N\zeta/\omega^2)$. This is exponentially small relative to the late heights. Taking every eighth nonempty block gives separated intervals and enough room for the slope bound.

Rebuild the window net on the shortened rows. Each center sees a subpower number of signed distance bins apart from a subpower number of exceptions. The incidence estimate excludes rows concentrated in a block of $m^3/H^{100}$ consecutive labels. Subdivide the bins. Except for a vanishing fraction of partners, the occupied subinterval contains a block representative, giving (3). This works simultaneously for every recovery.

Sample $\lceil10\ell N/d\rceil$ labels with $d$ the least group size. Conditional on all groups being hit on a row, one uniform sample per group is distributed as independent uniform choices in those groups. Keep one good tuple per successful row, take the most frequent window list and extract a matching in each interval. The loss is subpower. All coordinates are bounded-complexity rational functions of at most $2m^\epsilon\le n^\theta$ real parameters. One may prescribe any fixed loss $\lambda>0$ in the exponent $3/2$ for the number of disjoint seed sets, with complexity depending on $\lambda$. Sending that loss to zero by diagonalization alone does not keep $D$ fixed.
