# 950　固定深度的分批恢复，每个输出只需两批原始数据

2026-12-23 · [单锚增长](948_recovering_all_early_heights_from_subpower_many_real_sites.md#grow) · [晚期行列式](951_a_common_horizontal_scale_for_many_late_determinants.md#main) · [核验](../experiments/handbook_20261223/anchored_growth.py) · [English proof](#english)

<a id="main"></a>

## 1　为什么还要分批

948 固定深度版把种子数降到任意固定正幂。若直接按一棵读取树的全部叶子分类，深度会随这个幂变小而增加，叶子数乘上种子指数可能仍然很大。以下把绝大多数输出分到各自独立的批次，再作**一轮**跨批读取。每一批内部可用的种子数都是 $m^{o(1)}$，末轮一次只调用两批。

设标号集 $U$ 和行集 $V$ 各至多 $hm^3$ 项，最大度至多 $hm$，$h=m^{o(1)}\to\infty$，可取 $h\ge\log(2m)$。不同行至多共有一个标号，任意 $a$ 个标号和 $b$ 行之间关联数至多
$$
                 h\big((ab)^{2/3}+a+b\big).                         \tag{1}
$$
假设每行至少 $m/h$ 项，至多 $m^3/h^{A+2}$ 个标号度小于 $m/h$，其中 $A\ge1$ 为固定常数。给定横坐标 $x\in[0,1]^U$，任意一行中跨度严格小于 $w$ 的部分至多占该行的 $\rho=o(1)$，$0<w\le1$。读取规则为 948 式 (2)，两个输入的位置横距至少 $w$。

**定理 1。** 对每个固定 $0<\delta<1$，可选至多 $m^\delta$ 个互不依赖的批次。每批至多使用 $h^{O_A(1)}$ 个真实种子，批内读取不需其他批的任何值。批内读取完成后再同时读一轮，未恢复的标号数小于 $m^3/h^A$。总深度至多 $D_\delta=2+\ell(\ell+1)$，其中 $\ell\ge4$ 可取满足 $8\cdot2^{-\ell}<\delta/3$ 的任意固定整数。

尤其，对任意一组由已恢复位置构成的有序三元组，所有读取树的**叶标号有序表**合计至多有
$$
                              m^{6\delta+o(1)}                       \tag{2}
$$
种。这里可一并记录有序二叉树形及种子所在批号，未记录内部系数或内部行号。叶表长度仅依赖 $\delta$。

## 2　若一轮仍有大量遗漏

设 $K$ 是既有各批直接恢复的标号并集。暂作一轮跨批读取，若还剩至少 $m^3/h^A$ 个未知标号，则它们至少有 $m^4/(2h^{A+1})$ 次关联。记邻行为 $Y$。每条这样的行中，属于 $K$ 的部分少于或等于 $\rho$ 比例，否则该行含一对可读的输入。

在 $Y$ 与 $U\setminus K$ 之间，反复删当前度小于 $m/h^{A+5}$ 的标号和当前度小于原度一半的行。前项总损失至多 $m^4/h^{A+4}$，后项至多是 $Y$ 的原关联数的一半。故还剩至少原关联数的三分之一。取 $H=h^{A+10}$，所得 $G$ 两侧大小在 $[m^3/H,Hm^3]$，度在 $[m/H,Hm]$。每条幸存行仍含原行至少一半的标号。到此为止未采用刚才试读的输出。

<a id="batch"></a>

## 3　一批有多大

在 $G$ 内照 948 §4 选 $\lceil H^{16}\rceil$ 条行，取各行两端作种子，得到 $a_0\ge m^2H^{13}$ 条已知一个位置的行。每次只保留距各自已知位置至少 $w$ 的关联，剪至行度至少 $m/(8H)$、标号度至少 $t=a/(16H^2m^2)$。此处 $a$ 是本轮已有一个已知位置的行数，始终不减。所有估计均使用 (1)，只要求 $H$ 是趋于无穷的次幂小量。

再买一个真实标号。令 $P=m^2t$。按 948 式 (6)，已知标号数 $u$ 经一次传播后至少为 $H^{-10}\min(P,\sqrt{Pu})$。固定只走 $\ell$ 步，写 $q=2^{-\ell}$，得
$$
         u_\ell\ge H^{-20}P^{1-q}
                      \ge H^{-24} a m^{-3q},                       \tag{3}
$$
因为 $P\le m^3$。这仍多于 $m$，故在整个 $G$ 中再用 948 式 (3) 扩张到这些标号的所有邻行，得到
$$
                a'\ge H^{-18}m^{3/2-3q/2}\sqrt a .                 \tag{4}
$$
将 (4) 用 $\ell$ 次，得 $a_\ell\ge H^{-36}m^{3-4q}$。再走一次 (3)，本批独立读出的标号数至少为
$$
                   H^{-60}m^{3-7q}\ge m^{3-\delta/2}.
$$
每批至多 $2\lceil H^{16}\rceil+\ell+1$ 个种子，深度至多 $1+\ell(\ell+1)$。全部标号均在旧的 $K$ 外。并入 $K$ 再试一轮，故最多 $hm^{\delta/2}\le m^\delta$ 批后即可用最后一轮达到要求。

每个最终输出至多调用两批，每组三个输出至多调用六批。指定这些批后，全部叶子取自至多 $6h^{O_A(1)}$ 个位置，叶数有固定上界，故哪怕按顺序记录每个叶标号也只损失 $m^{o(1)}$。这给出 (2)。$\square$

**使用范围。** 批内和最后一轮均允许外推，给定真实横坐标才能计算系数。一份给定的叶表可以对应许多不同的内点和相差很大的真实系数。下一步必须控制这些系数所产生的值。

<a id="english"></a>

## English proof

Assume (1), the stated size and degree bounds with at most $m^3/h^{A+2}$ deficient sites, and horizontal spread on every row. For fixed $\delta>0$ one can recover all but $m^3/h^A$ sites by independent batches with $h^{O_A(1)}$ seeds each, followed by one simultaneous interpolation. There are at most $m^\delta$ batches and the depth depends only on $\delta$.

If the trial interpolation leaves too many sites, their neighboring rows are almost entirely outside the directly recovered set. Removing low-degree sites and rows with less than half their original degree gives the graph $G$ of Section 2. Inside it perform the construction of Note 948 with $H=h^{A+10}$. Stop each propagation after the fixed number $\ell$ of steps. Its estimate (6) yields (3). Expanding to all rows with a known site gives (4). After $\ell$ repetitions and one final propagation we recover at least $H^{-60}m^{3-7q}$ new sites without using earlier batches. Disjointness bounds the number of batches. Only the successful final round connects them. Each triple therefore calls at most six batches. Inside them, listing a bounded number of leaves costs a subpower factor, proving (2) independently of the size of the depth constant.
