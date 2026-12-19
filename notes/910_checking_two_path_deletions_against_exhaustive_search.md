# 910　从整路枚举到极小删边集的独立核对

2026-12-19 · [English checks](#english) · [边界入射](903_at_most_two_internal_witnesses_on_each_side_of_a_minimal_lens.md#count) · [对偶](904_a_six_factor_packing_bound_for_deleting_arcs_to_unique_directed_paths.md#main) · [私有面](909_bottleneck_lenses_with_distinct_private_faces_control_the_red_budget.md#main) · [程序](../experiments/verify_monotone_lens_deletions.py)

<a id="check"></a>

## 1　不靠同一个算法产生参照答案

```text
python -B -X utf8 experiments/verify_monotone_lens_deletions.py
```

在至多五条竖条上，每条边只跨一条竖条。下端次序与上端次序须相容，允许平行弧在竖条内部微分离。输入包括成束平行边、908 的六点例分段后的表、下面的双入射例，以及固定种子生成的有序边表。

* 先从每点出发列出各条有向路。对同起讫的每对路直接核查内部无公共顶点。每只盘用其经过的全部开竖条内的基本间隙为坐标。盘的包含、开部相交由这些坐标逐项检验。
* 再用 904 的双弧状态，从左、右各扫一次。状态代价改用其中的基本间隙数。真包含严格增加总间隙数，这足以执行 904 的筛选。在每一份不同的余图上与全路结果比较。
* 逐个加入盘的击中条件，每步保留全部按包含极小的击中集。在这些集合上按 901 选见证，验 902 的指定点条件和 903 的两项计数。另对每图的三份非负有理边价运行 904 的升价、逆序恢复，用全部极小击中集取真实最优，比较每条边的总量及总费用。
* 对同一批边价执行 909 的最低价删除。直接检查每盘减去族中所有真子盘后仍有间隙，以最大权生成森林独立计算 $B_*$，路径总权取净流出总和。

| 核对项 | 数量 |
|---|---:|
| 输入图 | 1,932 |
| 全路枚举的透镜 | 6,012 |
| 余图双路状态与全路结果一致 | 16,107 |
| 有内点相交且互不包含的盘对 | 2,674 |
| 按包含极小的击中集 | 30,747 |
| 外侧入射 | 40,157 |
| 同一只极小透镜同侧有两份内侧入射 | 2 |
| 边价实例 | 5,796 |
| 零步长 | 1,637 |
| 904 所得费用严格超过最优删边费 | 227 |
| 909 选出的私有面见证 | 11,644 |
| $H_0<B_*$ | 88 |

全部有理比较通过。904 允许给出近似解。909 用另一种目标，不能将两份删边集混作同一结果。

<a id="sharp"></a>

## 2　同侧两份内侧入射可以达到

给出未分段的六点图。取
$$
       p=(0,0),\ s=(1,0),\ u=(2,2),\ t=(3,0),\quad
                    q=(4,0),\ z=(4,2).
$$
只画下列各边
$$
                         pu,\quad pq,\quad su,\quad st,\quad
                           ut,\quad uz,\quad tq,\quad tz .
$$
只有 $pq$ 经 $(2,-2)$ 折行，其他边都是直线。删 $su,ut$ 后有向路唯一。分别单独恢复两边，得到 $(suz,stz)$ 和 $(putq,pq)$，可将它们选作各自按包含极小的见证。对 $ut$ 另有 $(uz,utz)$，在 $ut$ 的另一侧，与所选见证互不包含。所选两只都包含极小透镜 $(sut,st)$，两道切口同在其上路。分段后只需在每道原切口各选一段。这个例子给出 903 每侧的等号，不保证所有侧同时取等。

<a id="english"></a>

## English checks

Run the command in §1. Use ordered arc lists on up to five vertical slabs, including parallel arcs, the subdivided example of 908 and the example in §2. The exhaustive reference lists all paths and tests interior vertex disjointness of pairs with common ends. The basic open gaps in the slabs encode lens inclusion and interior overlap. Compare all residual minimal lenses with the two-path algorithm of 904, using the number of gaps as a strictly increasing additive size under strict inclusion.

An independent enumeration keeps all inclusion-minimal hitting sets after each constraint. Test the witness bounds and take exact minima for three rational price vectors per graph. Verify all dual loads and the reverse-deletion cost. Independently run 909, check that every lens retains a gap after accounting for its proper sublenses, and compare with maximum-weight spanning forests using net positive divergence as path mass. The table records 1,932 graphs, 30,747 minimal hitting sets and 5,796 cost instances. The cost returned by 904 exceeded the exact optimum in 227 instances and met the proved bound throughout.

In §2 only $pq$ bends, through $(2,-2)$. Removing $su,ut$ leaves unique directed paths. Restoring one at a time allows the inclusion-minimal witnesses $(suz,stz)$ and $(putq,pq)$ respectively. The alternative $(uz,utz)$ for $ut$ is on the other side of that edge. Both chosen witnesses contain the minimal lens $(sut,st)$ and the two cuts are on its upper path. This attains the single-side bound of 903. The finite checks do not establish the general inequalities.
