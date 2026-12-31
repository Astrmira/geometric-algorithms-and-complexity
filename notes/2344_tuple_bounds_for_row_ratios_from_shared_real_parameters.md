# 2344　共同实参数表上的同行比例，五个位置起总能省完整一次幂

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2337](2337_five_powers_for_nearby_ratios_in_a_common_number_field.md) · [2342](2342_row_prediction_profiles_with_shared_real_parameters.md) · [2343](2343_a_ratio_incidence_bound_using_pairwise_linear_programs.md) · [有限核验](../experiments/handbook_20261223/contact_elimination_limiting_bases_and_tuple_profiles.py)

<a id="main"></a>

<a id="s1"></a>

## 1　预报后三个及更多位置

在固定临界早图上沿用 [2342](2342_row_prediction_profiles_with_shared_real_parameters.md#s1) 的两种方向、参数个数 $r$、次数和位长、精度及
$$
                         \mu=(\delta-\rho)/(2r+1).
$$
同一行上的位置第一坐标记为 $x_p$。对每个有序互异 $l$ 元组，前两个标号记作 $u,v$。要求每个其余的 $p$ 都可在公共实参数表上选一份有理式 $w$，使
$$
                      |x_p-x_u-w(x_v-x_u)|\le e^{-B}.              \tag{1}
$$
各式可以独立选择，分母在实参数处非零即可。记全图命中的元组数为 $T_l$，按所在行计。则
$$
      T_3\le m^{\,11/2-\mu/2+o(1)},\qquad
      T_4\le m^{\,\max(6,25/4-3\mu/4)+o(1)},\qquad
      T_l\le m^{\,l+2+o(1)}\quad(l\ge5\ \text{固定}).               \tag{2}
$$
原来的同行 $l$ 元组数为 $m^{l+3+o(1)}$。当 $r=0,\delta=1,\rho=0$ 时，三项都省一次幂。[2337](2337_five_powers_for_nearby_ratios_in_a_common_number_field.md#s1) 还允许一个共同的低次数数域。

也可在以下任一条件中取 $\mu=0$，允许增长的表，每次使用整表。

* $D=m^{o(1)}$、$H\le m^{\rho+o(1)}$，$0\le\rho<\delta\le1$，$(r+1)\ln(2D)=o(\ln m)$，$\min(B,L)\ge m^{\delta-o(1)}$。
* 采用 [2194 第 1 节](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s1) 的表长条件、$D,H$ 和误差 $h\exp(m^\theta)$，$\theta<1$。这里 $h$ 为后段最小高度。第二种条件的次数要求放在原来的有理式上，最后一步只作固定次运算。

<a id="s2"></a>

## 2　增长的表只需初始行数界

先核对 (1) 以外的逐行原点和单位预报，对上述增长表可用 [2342 式 (1)](2342_row_prediction_profiles_with_shared_real_parameters.md#s1) 的 $\mu=0$ 情形。若 $j+4b>6$ 且 $j+b>3$，取位置度主幂 $u=j+b-a$，$a\le3$，如该篇第 2 节。则
$$
                       2u+2b>j,\qquad u+2b>2 ,
$$
因为 $j+3b>6-b\ge5$。故由 [2319](2319_row_activation_in_sparse_hereditary_incidence_graphs.md#s1) 可用固定多条种子，经固定轮数激活保度数子图内行数主幂任意接近 $j'$ 的一批行，$j'\ge2u+b$。每行有 $m^{b+o(1)}$ 个位置，位置度上界 $m^{u+o(1)}$，所以取得至少 $m^{u+2b-\epsilon}$ 个位置，其中 $\epsilon>0$ 任意固定。

给每条种子行两个位置的真实坐标。按 [2340 第 2 节](2340_returning_from_limiting_row_ratios_to_real_parameters.md#s2) 直接用真实参数的行内比例插值，得到这些位置的两项读数。只需固定次有理式运算，误差至多乘 $m^{O(1)}$ 再加 $m^{O(1)}\tau$。在第一种条件中，用 [2318](2318_growing_shared_parameter_lists_for_two_coordinate_predictions.md#s1) 得矛盾。在第二种条件中，用 [2194](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s2) 并将 $\theta$ 略放大，仍小于一。对第二种条件做固定次的有理式换基准，次数只乘固定常数。这里不把 $D$ 放到 $\ln m$ 的幂后再用 [2194](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s1)。

<a id="s3"></a>

## 3　预留许多相邻预算

要用 [2343](2343_a_ratio_incidence_bound_using_pairwise_linear_programs.md#s1) 的宽预算，须让放宽的次数仍满足第 1 节的条件。先在该篇核对一个可调的界。在其第 2 节取任意充分慢地趋于无穷的 $U\le\ln(2m)$ 代替 $\ln(2m)$ 限制种子数与树叶数，级别 $i$ 可取到 $2^i\le U$。于是极点只需求 $O(U)$ 阶小式。可用的宽次数和位长上限成为
$$
                    D U^{C_0},\qquad (1+H+\ln(2m))U^{C_0}.          \tag{3}
$$
这里 $C_0$ 为充分大的绝对常数。因为有理式的次数在乘法下相加，二叉读取的每个算术节点、整行清分母、取一次主元小式和最后求比，合在一起至多使用 $U^{O(1)}$ 份原式。给点对设的二进间距下界只增加 $O(\ln m)$ 位，不增加次数。精度放宽到 $B/3$。

取 $M,U$ 两个充分慢地趋于无穷的整数，从原预算开始按 (3) 放宽 $M$ 次。可取 $M=U$。对任何固定 $M,U$，终值预算仍适用第 1 节的假设，故可作对角选择使终值仍适用。对第二种增长的表须同时处理关于各固定 $q$ 的条件
$$
              \binom{r+\lceil (D U^{C_0 M})^q\rceil}{r}=m^{o(1)} ,
$$
这是可行的，因为固定 $M,U,q$ 时只须放大原来的次数幂。第一种精度及固定表长情形用 $B/3^M$，保持 $\min(B/3^M,L)\ge m^{\delta-o(1)}$。

若用后段高度精度，固定 $\theta<\theta'<1$，在两者间均匀分成 $M$ 步，误差依次为 $h\exp(m^{\theta_j})$。每步再均分为六小步。在 [2343](2343_a_ratio_incidence_bound_using_pairwise_linear_programs.md) 中用第一、第二小步作种子读数和线性规划误差，第三小步代替式 (4) 的误差，第五小步给外点分离，随机投影保住第四小步，宽预算使用第六小步。可令 $M=o(\ln m/\ln\ln m)$，因此相邻小步的倍率都超过任意固定多项式，甚至足以吸收 $m^{O(\ln U)}$ 的误差。所有误差仍小于任意负幂。故同一证明适用，不需要把 $h$ 取根。

<a id="s4"></a>

## 4　按一对端点有多少延伸计数

若原结论失败，固定 $l$ 沿反例子列工作。总元组数至多 $m^{l+3+o(1)}$。取第 3 节中的相邻两套预算，使 $\log_m T_l$ 的增量至多 $(l+4)/M=o(1)$。两套下沿子列的计数均为 $m^{t+o(1)}$，且 $t$ 严格超过 (2) 的相应门槛。

把窄预算下每个同行端点对的可用延伸个数按二进分档。若承载总数主幂的一档的延伸数为 $m^{o(1)}$，则 $t\le5$，足够。故可取承载总量的一档，延伸数主幂为 $b>0$，每对贡献 $m^{(l-2)b+o(1)}$ 个有序元组。再按宽预算的延伸数分档，保留窄预算下总数主幂不变的一档。因为宽预算总数仍为 $m^{t+o(1)}$，这些端点对的宽延伸数也只有 $m^{b+o(1)}$ 个。

再按每行所得端点对的数目分档，有 $m^{j+o(1)}$ 条行各有 $m^{c+o(1)}$ 个这样的有序端点对，
$$
                              t=j+c+(l-2)b .
$$
每对及其全部窄延伸组成 [2343](2343_a_ratio_incidence_bound_using_pairwise_linear_programs.md#s1) 的一条记录。取每行任意一份记录，给出该行的原点和单位，故由 [2342](2342_row_prediction_profiles_with_shared_real_parameters.md#s1) 或第 2 节有 $j\le\min(3,\max(3-b,6-\mu-4b))$。

按 [2337 第 3 节](2337_five_powers_for_nearby_ratios_in_a_common_number_field.md#s3) 贪心取相互至多共一点的记录，每行至少取到 $m^{c-2b-o(1)}$ 份，换基准所需的固定次四则运算已包含在 (3) 中。若 $c-b>1$，这些记录的总位置次数超过母行长度的主幂。由 [2343](2343_a_ratio_incidence_bound_using_pairwise_linear_programs.md#s1) 的可调版本，有 $c+b\le2$。因此
$$
           t\le \max\big(j+1+(l-1)b,\quad j+2+(l-3)b\big).
$$
第二项用 $j\le3,b\le1$ 即得至多 $l+2$。第一项按 $b=0,(3-\mu)/4,1-\mu/3,1$ 四个端点计算。特别是 $l=4$ 时，$b=1$ 仍给 $6$，而 $(3-\mu)/4$ 给 $25/4-3\mu/4$，两者取大。合并即得 (2)，矛盾。

任意长度实参数表可用于 [2343](2343_a_ratio_incidence_bound_using_pairwise_linear_programs.md) 单独的关联界。这里要用母行的命中分布，仍受第 1 节的表长及精度限制。
