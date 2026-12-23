# 953　给一行的多个秩门槛同时选距离，每个标号只用对数多个候选

2026-12-23 · [实表与高度历史](951_a_common_horizontal_scale_for_many_late_determinants.md#main) · [有序行段](749_several_ordered_row_sets_sharing_a_dense_set_of_labels.md#time) · [两侧的幂次分散](954_simultaneous_power_spread_in_rows_and_pencils.md#main) · [核验](../experiments/handbook_20261223/light_child.py) · [English proof](#english)

<a id="main"></a>

## 1　每个标号的候选表不依赖行

设 $N$ 个标号在 $[0,1]$ 上各有一个横坐标。不同标号可以同坐标。每行是在横坐标上互异的 $m$ 个标号。写 $t\ge1$ 为固定整数，预选
$$
         0<\alpha_1<\cdots<\alpha_t\le1,\qquad l_j=\lfloor m^{\alpha_j}\rfloor .
$$

**引理 1。** 每个标号可预备一份仅依赖全体横坐标、长度至多 $3\log_2(2N)$ 的正数表。每行可标记至少 $m/2$ 项，每个标记项 $u$ 分别从自己的表取 $t$ 个数 $r_j(i,u)$。对每个 $j$，原行有一个分成连续组的划分，每组大小在 $[l_j,2l_j)$，从而对任意 $s>0$ 都有以下两条。

* 本行满足 $r_j(i,u)\ge s$ 的标记项，在跨度严格小于 $s/8$ 的任何区间中至多有 $4l_j$ 项。
* 在同一组内，满足 $r_j(i,u)\le s$ 的标记项全在同一个长度不超过 $s$ 的区间中。

特别地，第一条从上方控制短区间中的项数，第二条允许在同一尺度上按组使用窄带估计。一个标号在不同行上选取的数可以暂时不同。

**证明。** 使用三套嵌套二进区间，在长度 $2^a$ 这一级的端点为 $2^a(\mathbb Z+(-1)^a j'/3)$，$j'=0,1,2$，半开区间左闭右开。从长度八开始，到不同横坐标已分离为止。在每个非空父区间中按全体标号的计数把两个子区间中较大的一个指定为重子，另一个为轻子，平局固定。沿一个标号所在的路径，每进入轻子一次，计数至少减半。在该标号的表中记下所有这类父区间的长度，合并三套表即可。

对每个 $j$，按横序每 $l_j$ 项取一组，末尾不足时并入前组。固定一组 $G$，其跨度为 $\Delta>0$。取 $3\Delta<2^a\le6\Delta$，三套端点的间距为 $2^a/3$，故至少一套内有长 $2^a$ 的区间容纳 $G$。从这个区间向下，在当前节点还含有至少 $|G|/(4t)$ 个 $G$ 中标号时，给落入其轻子的所有 $G$ 项指派该父区间长度，再沿重子继续。这里用的是全体标号的轻重方向。由于行内无相同横坐标，$l_j\to\infty$，停止时不足 $|G|/(4t)$ 项未得到指派。

对所有 $j$ 取指派成功的交集，一行至少有 $3m/4$ 项。任何有 $r_j\ge s$ 指派的组都满足 $\Delta\ge s/6$。各组横向连续且互不交叠，跨度小于 $s/8$ 的区间不可能遇到三个这样的组，否则完全包含中间一组。因此第一条成立。对每一组，所有作出指派的父区间沿同一条重子路径嵌套。长度至多 $s$ 的那些父区间全在其中最大的一个内，第二条实际只需一个区间。$\square$

<a id="thresholds"></a>

## 2　在不同行段使用同一个标号的同一个数

采用 [951 §1](951_a_common_horizontal_scale_for_many_late_determinants.md#main) 的表，参数 $N,J=m^{3+o(1)}$。取任意固定个数的有序行段，以下用五段
$$
                         E,\ B_1,\ W,\ B_2,\ F .
$$

**定理 2。** 这些段的位置可以选择，使存在共同标号集 $U$ 和非降的距离
$$
              0<w_1\le\cdots\le w_t\le1,\qquad Q_j=8/w_j ,
$$
满足以下结论。

1. $|U|=m^{3+o(1)}$，每个 $u\in U$ 在每段中各至少有 $m^{1-o(1)}$ 次指定出现。每行的指定项中，跨度小于 $w_j$ 的部分至多 $4l_j$ 项。这些结论对全部 $j$ 同时成立。
2. 有 $B_j^*=m^{\alpha_j-o(1)}$，使对所有 $j$
   $$
           \min_W H_i\ge Q_j^{10B_j^*}\max_E H_i,\qquad
           \min_F H_i\ge Q_j^{10B_j^*}\max_W H_i .                 \tag{1}
   $$
3. 还可预先要求同一组 $U$ 的指定项满足另一个尺度 $w_0>0$ 上的分散，任意跨度小于 $w_0$ 的区间所含指定项数至多 $m/h^{200}$，其中 $h=m^{o(1)}$ 可任取。这个附加尺度在取 $\alpha_t=1$ 时方便后续取公共的长弦。

**证明第一、二条。** 标记以后再用 749 引理 1 的最大度修剪，损失 $o(mJ)$ 次关联。每个标号只保留自己使用次数最多的一种 $(r_1,\ldots,r_t)$。因每个标号至多有 $(3\log_2(2N))^t$ 种，剩余关联仍是 $m^{4+o(1)}$ 次。749 引理 2 的证明只用这个总量、最大度和子集关联界，均保持。因此可选所需五段及 $m^{3+o(1)}$ 个共同高次数标号 $U_0$，每标号的向量现已固定。

分别按第 $j$ 个数从小到大排列 $U_0$，取第 $\lceil |U_0|/(3t)\rceil$ 项的值 $s_j$。令 $U$ 为在各个坐标上均不小于各自门槛的标号，故至少保留一半。令 $Z_j$ 为第 $j$ 坐标不大于 $s_j$ 的标号，也有 $m^{3+o(1)}$ 个。允许并列，$U$ 和 $Z_j$ 可以重叠。取
$$
                      w_j=\max_{a\le j}s_a/8.
$$
用取得最大值的 $a$ 套用引理 1 第一条，注意 $l_a\le l_j$，得结论 1。以下用全部 $Z_j$ 证明 (1)，无需它们进入 $U$。

在任一中间段 $B_1$ 或 $B_2$，指定的 $Z_j$ 出现共有 $I_j=m^{4+o(1)}$ 次。记
$$
              P_j=\max(2,1/(160s_j)).
$$
由于 $s_j\le 8$，有 $P_j\ge (64/s_j)^{1/15}\ge Q_j^{1/15}$。按高度以比 $P_j$ 分档。在每行的第 $j$ 种分组中，同一组的所有这些出现位于一个横向长度至多 $s_j$ 的区间内。用过其中一点的方向线或整行带，它们处在半宽 $H_i\min(10s_j,1/100)$ 的仿射带内，半宽的十六倍至多为本档下端。

对每个标号在本档内单计先前指定的 $Z_j$ 使用。取正整数
$$
      p_j=\left\lceil
            \frac{16 C T m\log^2(2m)\, Jm}{l_j I_j}
           \right\rceil
                 =m^{1-\alpha_j+o(1)} .
$$
每行每组内已有至少 $p_j$ 次这类先前使用的项至多 $C(Tm\log^2(2m)/p_j+\log(2m))$。该界按**所有档合计的组数** $Jm/l_j$ 相乘，总损失小于 $I_j/2$，因为 $l_j$ 为固定正幂。余下每个标号在每档只支付前 $p_j$ 次，故非空档数至少 $I_j/(2Np_j)=m^{\alpha_j-o(1)}$。从前一段的最大高度开始分档，最后一档以后才进入下一段，端点处允许相等，故过渡倍率至少为 $P_j$ 的非空档数减一的幂。对两个中间段取较小余量即可得 (1)。$\square$

## 3　附加的公共长弦

若某个 $\alpha_j<1$，直接取 $w_0=w_j$ 即可。一般地，在引理 1 另加一个固定指数 $1/2$，在以上选择中一并处理，最后不必保留这个指数的名称。对任意固定的 $h=m^{o(1)}\to\infty$，有 $4\lfloor\sqrt m\rfloor<m/h^{200}$。因此第一条还可总是同时要求一个 $w_0$ 和对应的 $m^{1/2-o(1)}$ 高度指数。$\square$

本篇把同一横距用于两个不同目标。短跨度部分最多 $m^{\alpha+o(1)}$ 项，同时跨段高度可相差 $(8/w)^{m^{\alpha-o(1)}}$。不承诺在同一把横距上既有任意小的 $\alpha$ 又有接近一的增长指数。各指数的结论在同一份表上同时成立。

<a id="english"></a>

## English proof

For each of three shifted nested dyadic grids, designate the less populated child of every interval as light, using the whole set of labels. A label enters a light child at most $\log_2 N$ times. Store the parent lengths at those steps. Divide a row into consecutive groups of sizes between $l_j$ and $2l_j$. Enclose a group in a grid interval of length at most six times its span. Follow the heavy path while at least a $1/(4t)$ fraction of the group remains, assigning the current length to every member exiting through a light child. At most that fraction is lost. Within any one group the assigning intervals are nested. Thus marked lengths at most $s$ in the group lie in one interval of length $s$, and any group containing a marked length at least $s$ has span at least $s/6$. A window shorter than $s/8$ can meet at most two such groups. Intersect the successful marks over the fixed list of exponents.

Keep the most frequent vector of stored lengths separately at each label. This costs at most a fixed power of a logarithm. Note 749 gives five ordered intervals and many labels frequent in every interval. At each coordinate take a lower quantile. The intersection of the upper parts supplies $U$, the individual lower parts supply $Z_j$. The running maximum of the thresholds divided by eight gives the claimed widths.

In each middle interval, the selected uses of $Z_j$ have total size $I_j=m^{4+o(1)}$. Within a height bin of ratio $P_j$ their appearances in each group lie in a single strip narrow enough for the history bound. Summing that bound over all groups costs less than half the occurrences. Each remaining site pays at most $p_j$ times per bin. Thus there are at least $m^{\alpha_j-o(1)}$ occupied bins and the gaps (1) follow. Adding exponent $1/2$ supplies the optional extra width.
