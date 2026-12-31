# 2200　先用敏感记录粗读一片叶，再把它从不敏感的记录中消掉

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2194](2194_reading_from_a_subpower_table_above_the_least_late_height.md) · [2195](2195_excluding_algebraic_surfaces_in_the_three_free_flag_coordinates.md) · [2196](2196_projecting_a_regular_solution_by_the_variation_of_its_parameters.md) · [2199](2199_a_common_order_cut_for_transferring_precision_between_targets.md) · [有限核验](../experiments/handbook_20261223/an_order_cut_and_two_records_with_the_same_terminal_line.py)

<a id="main"></a>

<a id="s1"></a>

## 1　记录与预算

早图和短式用 [2194](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s1)，固定 $0\le\rho,\theta<1$、$0<\kappa<1/3$，置
$$
              r=h\exp(m^\theta),\qquad \tau/h\le e^{-m^{1-o(1)}} .
$$
固定一棵有根树，向早图作保边映射。根的像在哪一侧预先指定。实际点和行分别写成
$$
               (t,u)=(x,y),\qquad (t,u)=(s,-b).
$$
根可取两个坐标或不取，非根顶点各取第一坐标。选一片非根叶，其第一坐标记为 $z$，其余已取坐标按固定次序排成 $V$。允许不同顶点落到同一标号。

有两种参数约定。若取了根的两个坐标，给一张全图通用的表。若没取根坐标，每个实际根标号各有一张自己的表，可以另用根的真实坐标。表中至多 $m^{1/3-\kappa}$ 组，每组都满足 [2194 式 (1)](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s1)。允许每份映射选一组，用其中所有实数作参数，短整式也可逐次重选。还可另给一组所有表共用的实数。

若树有 $e$ 条边，共有 $m^{3+e+o(1)}$ 份映射。以下称达到这个主幂的记录为满幂。若每份记录的 $(V,z)$ 离各自一条代参后非零短方程的实零集至多 $r$，称记录成功。

**删叶引理。** 若成功记录达到满幂，则删叶后的树也有满幂成功记录，可将 $\theta$ 换为任意稍大的固定 $\theta'<1$。所需新增参数只是一组**全图共用**的实数，仍符合 [2194 式 (1)](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s1)。$V$ 为空时不存在满幂成功记录。

<a id="s2"></a>

## 2　两端的敏感度

在每处所选零点按 [2195 第二节](2195_excluding_algebraic_surfaces_in_the_three_free_flag_coordinates.md#s2) 降低重数，记所得短式为 $Q$，在该处定义
$$
                    \lambda=|Q_z|/\|\nabla Q\|_2 .
$$
每条成功记录只指定一份见证。给定叶的父亲 $p$ 的实际像，删叶树从这个位置出发有至多 $m^{e-1+o(1)}$ 种前缀。每份前缀和一面末旗唯一决定原记录。

若 $\lambda\ge1/2$ 的记录达到满幂，用 [2196](2196_projecting_a_regular_solution_by_the_variation_of_its_parameters.md) 保留 $z$，其余坐标可在真实 $V$ 的 $r$ 邻域内移动。只须 $K=2$。得到代参后非零的一元式，其指定实根读出 $z$，误差至多 $m^{O(1)}r$。逐个 $p$ 选择带来最多这样末旗的一份前缀，共有 $m^{4-o(1)}$ 面不同末旗。每个 $p$ 采用此前缀的表，各组附上此前缀的真实坐标。用 [2194 第三节](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s3) 得矛盾。若 $V$ 为空，这已排尽全部记录。

设 $d=\dim V>0$。在 $\lambda<1/2$ 时，总有 $V$ 的某个分量在单位法向中的模至少 $1/(2\sqrt d)$。取 $\theta<\theta_1<\theta'$，记 $r_1=h\exp(m^{\theta_1})$。若 $\lambda\le r_1$，在 [2196](2196_projecting_a_regular_solution_by_the_variation_of_its_parameters.md) 中把 $z$ 看成离零至多 $4$ 的可动量，保留 $V$，取 $K=2\sqrt d\,r_1$。于是实际 $V$ 到一条短方程的距离至多
$$
                              r+m^{O(1)}r_1 .
$$
常数 $2\sqrt d$ 可向上取整，下同。若这些记录达到满幂，删叶即证，因为每个前缀至多延伸 $m^{1+o(1)}$ 次。

<a id="s3"></a>

## 3　中间所有量级只切一次

余下可设 $r_1<\lambda<1/2$ 的记录仍有满幂。按叶的实际标号 $j$ 分组，每组规模至多 $m^{e+o(1)}$，只保留组内至少有 $m^{e-o(1)}$ 份记录的标号，可以仍留满幂。对每个 $j$ 以本组 $\lambda$ 的中位数 $\lambda_j$ 为界，分出至少一半的高端记录和至少一半的低端记录，允许平局重用。

只看高端。逐个父亲 $p$ 仍固定带来最多高端末旗的一份前缀，得 $m^{4-o(1)}$ 面末旗。把这些目标 $j$ 按 $\lambda_j$ 非增排列，用 [2199 第一节](2199_a_common_order_cut_for_transferring_precision_between_targets.md#s1) 切一次。设切口前最后一个值为 $b$，则
$$
 \begin{array}{ll}
      \text{切口前选定的高端记录}&\lambda\ge b,\\
      \text{切口后对应标号的全部低端记录}&\lambda\le b .
 \end{array}                                                       \tag{1}
$$
$b$ 作为单个实数加入公共参数。所有 $\lambda_j$ 都无须写入表。

在切口前，用 [2196](2196_projecting_a_regular_solution_by_the_variation_of_its_parameters.md) 保留 $z$，其余坐标在 $V$ 附近移动，取 $K=1/b$。和第 2 节一样，每个中心的组中只附上固定前缀。可读出的精度为 $m^{O(1)}r/b$，仍比任意固定负幂小，因为 $b>r_1$。用 [2199 第二节](2199_a_common_order_cut_for_transferring_precision_between_targets.md#s2)，得到切口后 $m^{3-o(1)}$ 个不同目标，各有一个读数
$$
                      |\widehat z_j-t_j|\le m^{C}r/b .              \tag{2}
$$
这里 $C$ 为固定整数，已将 $\tau$ 吸收。各读数只从合并后的**同一份**短表读出。固定个组的并仍满足原预算，这一点只用 [2194 第二节](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s2) 的乘积估计。

<a id="s4"></a>

## 4　用回每个标号的另一半记录

每个已读目标另有至少 $m^{e-o(1)}$ 份低端记录。全部取回，不要求沿用第 3 节选出的前缀。对每份用 [2196](2196_projecting_a_regular_solution_by_the_variation_of_its_parameters.md) 保留 $V$，将可动的 $z$ 限在以该读数 $\widehat z_j$ 为中心、半径 $2m^C r/b$ 的区间内。见证处满足这个要求。由 (1)，所需变化率上界为 $2\sqrt d\,b$。所以实际 $V$ 到某条非零短方程的距离至多
$$
          r+D^{O(1)}(2\sqrt d\, b)\,(2m^C r/b)
                         \le h\exp(m^{\theta'}).
$$
消去短式给出的中心值时按 [2196 第二节](2196_projecting_a_regular_solution_by_the_variation_of_its_parameters.md#s2) 作边界判断。保留的方程仍可用本份低端记录原来的那一组，只多用全局合并表及 $r,b,m$ 等固定个数。

上述低端记录总数仍为 $m^{3+e-o(1)}$，除去每前缀至多 $m^{1+o(1)}$ 次延伸，得到所需结论。关键是前后两次分别付 $1/b$ 和 $b$。即使所有记录的敏感度互异且相邻之比没有下界，也不用选出一个占满幂的数值档。
