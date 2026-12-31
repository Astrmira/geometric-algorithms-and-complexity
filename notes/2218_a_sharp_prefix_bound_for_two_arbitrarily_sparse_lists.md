# 2218　两张表任意稀疏选取，前缀损失的紧指数仍与一张表相同

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1449](1449_sharp_prefix_costs_for_sums_of_several_markers.md) · [1450](1450_an_unconditional_gap_for_prefix_codings_from_sparse_sums.md) · [2217](2217_charging_deleted_coordinates_with_only_two_endpoint_tests.md) · [有限核验](../experiments/handbook_20261223/sparse_marker_copies_overlap_and_three_slot_prefixes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　无需规定中间位置表

在 [1449](1449_sharp_prefix_costs_for_sums_of_several_markers.md)、[1450](1450_an_unconditional_gap_for_prefix_codings_from_sparse_sums.md) 的平移问题中，取交换群、常数 $D_0\ge2$、固定正整数 $s$。第 $i$ 步从至多 $s$ 张表各取一项，允许的元组集合任意，非空，大小 $N_i$。写
$$
         A_0=1,\quad A_i=\prod_{j\le i}N_j,\quad A=A_k .
$$
各张表长至多 $D_0 A_{i-1}$。元组的平移为表项之和，不同元组可给同一平移。每条记录有起点 $W$ 和各步所选元组，平移总和为 $U$。起点、终点 $B=W-U$ 分别至多有 $K,B_*$ 种，要求 $F=W+U$ 在记录上单射。**中间任何时刻均无位置限制。**

取 $0<r<1$，记
$$
 \mathcal E=-r\ln r-(1-r)\ln(1-r),\qquad
 l=\lceil s/2\rceil,\qquad \eta_s'=\mathcal E/\ln(l+1).
$$

**定理。** 记录数满足
$$
 \boxed{\displaystyle
 |\mathcal R|\le C_{s,r} A K^r B_*^{1-r}
          \min\left\{1,\left(\frac{\ln(2D_0)}{\ln(2A)}\right)^{\eta_s'}\right\}.}       \tag{1}
$$
可把 $|\mathcal R|/(K^r B_*^{1-r})$ 换成 [2217 第三节](2217_charging_deleted_coordinates_with_only_two_endpoint_tests.md#s3) 的任意端点概率加权和。若 $s=1,2$，指数相同且最佳。在原来的 $r=1/3$ 情形，它恰为
$$
                     \eta_1'=\eta_2'=\log_2 3-2/3 .
$$
这解决了 [1450](1450_an_unconditional_gap_for_prefix_codings_from_sparse_sums.md) 保留的两表稀疏选取问题。只解决该平移模型，未限制任意平面弱网构造。

<a id="s2"></a>

## 2　把许多短步合为一块

从第一步开始，依次组成第 $h$ 个整块。在块内首次达到元组数乘积的自然对数至少 $t_h=h^{10}$ 时结束。末尾不满的部分不收费。记 $d=\ln(2D_0 A_{\rm old})$，其中 $A_{\rm old}$ 是进入该块以前的步号总数。块内最后一步以前的总对数 $z<t_h$，故最后一步的每张表长度至多 $e^{d+t_h}$。设整块步号数为 $e^x$，则
$$
             t_h\le x\le t_h+s(d+t_h).                              \tag{2}
$$
最后一步补足 $s$ 张表（可用单项零表），平分成两组，各不超过 $l$ 张。把块内较早的选择一并写进第一组，保留所有原来的元组限制。两组分别作为两个坐标，各自取值数至多 $e^Y$，其中
$$
                         Y=l(d+t_h)+t_h.
$$
特别 $s=1$ 时第二组只有一个值。

* 若 $x\ge Y+(1+x)^{3/4}$，删掉任一坐标都满足 [2217 式 (1)](2217_charging_deleted_coordinates_with_only_two_endpoint_tests.md#s1)，记 $b_h=2$。
* 其余情形把整块并成一个坐标，记 $b_h=1$。因 $x\ge1$，有 $x\ge (1+x)^{3/4}/2$，仍满足该式，统一可取 $c=1/2$。

若有 $m$ 个整块，写 $L=\sum_{h\le m} b_h$。由 [2217 式 (5)](2217_charging_deleted_coordinates_with_only_two_endpoint_tests.md#s3)，
$$
             |\mathcal R|\lesssim_{s,r} A K^r B_*^{1-r} e^{-L\mathcal E}.       \tag{3}
$$
不满的尾块可整个并成一个不收费层。至此只用到原记录最终的外推码。

<a id="s3"></a>

## 3　逐块比较对数增长

记 $d'=d+x$。若 $b_h=1$，由分支条件及 (2) 有
$$
                d'\le(l+1)d+C_s(t_h+d^{3/4}).
$$
若 $b_h=2$，由 (2) 有 $d'\le(s+1)d+(s+1)t_h$。设
$$
          \theta_s=(s+1)/(l+1)^2<1,\qquad
          B_h=\#\{j\le h:b_j=2\},\quad L_h=\sum_{j\le h} b_j .
$$
两种情形统一为
$$
 d'\le (l+1)^{b_h}\theta_s^{{\bf1}_{b_h=2}}
                         (1+C_s d^{-1/4})d+C_s t_h .                \tag{4}
$$
因 $d\ge\ln4+\sum_{j<h}t_j$，全部 $1+C_s d^{-1/4}$ 的乘积有常数上界。除以 $(l+1)^{L_h}\theta_s^{B_h}$ 后，最后一项之和也有常数上界，因为分母逐步至少乘二。尾块再加不足 $(m+1)^{10}$，同样可吸收。因此
$$
             \ln(2A)\le C_s (l+1)^L\theta_s^{B_m}\ln(2D_0).
$$
代入 (3) 得到 (1)，且幂次项还可多乘 $\theta_s^{\eta_s' B_m}$。单用端点权的 Hölder 界就给出最小值中的一。$\square$

**两表频繁越过单表容量时。** $s=2$ 时 $\theta_s=3/4$。若所有充分大的整块都有 $b_h=2$，且例外块数有界，则可将 (1) 中的指数换成 $2\mathcal E/\ln3$。特别是每步有 $N_i\ge (D_0 A_{i-1})^{1+\delta}$、$\delta>0$ 固定时，$d$ 至少按固定倍率增大，最终 $x-Y\ge\delta d-O_\delta(t_h)$，故满足这个条件。两表长度都大本身不足以保证此事，允许集可能只是一条对角线。

<a id="s4"></a>

## 4　达到指数

固定 $D_0=2$。先每步只用一张长度 $m_i=2A_{i-1}$ 的表，允许全部选择。每步有一块私有二进词，长度 $m_i$，起始重量 $h_i=\max(1,\lfloor r m_i\rfloor)$。标签选择其中一个一，平移为相应单位向量。终点将该一擦去，外推码中唯一的二恢复选择及起始词。各块独立。该块对 $|\mathcal R|/(A K^r B_*^{1-r})$ 的因子恰为
$$
                 (h_i/m_i)^r ((m_i-h_i+1)/m_i)^{1-r}
                               =e^{-\mathcal E}+O_r(1/m_i).
$$
有 $\ln(2A_i)=2\ln(2A_{i-1})$，故总比值与 $(\ln(2A))^{-\mathcal E/\ln2}$ 同阶。若要两张同样长的表，可让第二表取相同编号、表项全零。也可在第一表给每项加不同的私有量，在第二表对应项减去该量，仍只允许对角线。两张表都可无重复项。

最后，每步用两张长度 $2A_{i-1}$ 的表，取全直积和两个独立词块，就有 $\ln(2A_i)=3\ln(2A_{i-1})$，每步付两份费用，达到上节的 $2\mathcal E/\ln3$。对 $s\ge3$，(1) 仅给统一上界，未断言指数最佳。
