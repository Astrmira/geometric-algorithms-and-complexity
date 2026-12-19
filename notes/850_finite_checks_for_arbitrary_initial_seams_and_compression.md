# 850　整侧压缩、原端前缀和任意预切集的有限复算

2026-12-19 · [English proof](#english) · [压缩](845_starting_at_arbitrary_red_seams_and_compressing_full_row_contacts.md#main) · [预切](846_only_the_exposed_ends_of_blue_contacts_require_future_insertions.md#main) · [前缀](847_a_cutting_bound_by_the_first_separator_seen_from_each_unaligned_end.md#main) · [连续化](848_a_fractional_packing_of_blue_prefixes_with_an_entropy_objective.md#main) · [孔排](849_dilated_staggered_holes_can_force_a_large_prefix_charge.md#main) · [程序](../experiments/verify_compressed_rows_and_prefix_charges.py)

<a id="check"></a>

## 1　命令与范围

在仓库根目录运行

```text
python -B -X utf8 experiments/verify_red_insertions_and_variable_extensions.py
python -B -X utf8 experiments/verify_compressed_rows_and_prefix_charges.py
```

第一条命令用 844 的普通次序。第二条在宽一至四的 780 个阵列上枚举全部 $F\subseteq R$ 及每条下一步可用的红接触。对 849 的 $4\le q\le9$、$1\le d\le4$，另按种子 850 取打乱后的次序，预选其中前 $\lfloor |C|/3\rfloor$ 条，$C$ 为全部红接触集。

* 合计 9,108 个预切集，64,516 个状态，108,874 次后续插入。134,775 次红拆等于插入数加 25,901 个开部纪录。
* 55,387 段整侧压缩，含 19,520 段两端均为预切横穿的蓝段。16,975 段余段各能指给一份不重复的未对齐原端，内部红线数等于原表中第一道入选红线以前的项数。判定对齐时要看**两条行是否都在这一接触端点停下**。即使两行外端相同，接触也可能早已断开。
* 按 844 对压缩后的操作复查插入前后的整块、见证、分界释放及 22,266 个延长区间。初态蓝配对恰为永久压缩的部分。终态所有仍断开的蓝单位都在原接触首尾。
* 对小阵列的原表，依红接触次序循环赋予 $1/2,1/3,1/4$ 的漏选概率。对所有预切集用相同分母求和，逐个核实 756 个非空前缀的空缺概率等于对应漏选概率之积。此处不使用浮点。
* 24 只放大阵列另查最短红接触、849 所用左侧前缀的精确长度，以及按条收列后长度超过二的蓝接触构成森林。

程序没有检验连续优化的极值、一般空间输入或几何冲突矩。

<a id="english"></a>

## English proof

The first command reproduces 844. The second enumerates all $F\subseteq R$ and all one-contact continuations on 780 arrays of widths one through four. For 849 with $4\le q\le9$ and $1\le d\le4$, shuffle the red contacts with seed 850 and preselect the first third rounded down.

There are 9,108 starting sets, 64,516 states and 108,874 further insertions. The 134,775 old split blocks equal the insertion count plus 25,901 internal records. Among 55,387 full matches, 19,520 have a preinserted crossing at each end. Each of 16,975 remaining pieces has a distinct unaligned original end with the required empty prefix length. Alignment requires both rows to stop at this specific contact endpoint. Equal row extents alone do not imply alignment.

The insertion checks of 844 include 22,266 extensions here. The initial pairing is exactly the permanent compressed set. All residual cuts at the end are among the original first and last units. On the small arrays the program cycles through omission probabilities $1/2,1/3,1/4$ in contact order. Summing over all initial sets with a common integer denominator verifies the product formula for all 756 nonempty prefixes. The 24 dilated arrays also check the minimum red length, exact left prefix lengths and the forest after contracting the strips and retaining blue contacts longer than two.

The tests do not verify continuous optimization, general spatial inputs or geometric conflict moments.
