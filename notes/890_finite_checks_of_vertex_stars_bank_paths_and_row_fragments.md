# 890　三重交、两次抽样、路径和分段接触的有限核对

2026-12-19 · [English proof checks](#english) · [直接横穿](879_localizing_filled_direct_walls_after_two_colour_sampling.md#main) · [腔室](880_bounded_chamber_distance_from_the_original_edges_in_partition_leaves.md#step) · [顶点周围](881_a_vertex_star_and_the_number_of_distinct_plates_on_an_escape_path.md#star) · [去圈](887_breaking_the_remaining_cycles_with_a_truncated_cost_near_linear_in_group_size.md#main) · [实际接触](888_mapping_direct_contacts_of_the_actual_columns_to_true_banks.md#paths) · [程序](../experiments/verify_vertex_stars_and_bank_paths.py)

<a id="check"></a>

## 1　空间部分

在仓库根目录运行

~~~text
python -B -X utf8 experiments/verify_vertex_stars_and_bank_paths.py
~~~

用八张平面 $i^3+x i^2+y i+z=0$，$0\le i<8$。每个三重交由整系数三次式的三个根直接得到。在每个至少三张的子表枚举局部扇区给出的符号，加以去重。由全表向下投影独立复算，并和一般位置的腔室数比较。两个非空开符号域只差一位就隔面相邻。对每只可能的标记腔室用广度优先搜索求距离，再同忽略三张定义面后所差的符号数比较。以三个备选目标做 881 中先取存在再抽薄的整数比较，首轮概率 $1/2$，第二轮概率 $1/(2+h)$，$0\le h\le3$。另对 879 比较四种概率下两定义面同时入样的因子。

| 项目 | 数量 |
|---|---:|
| 标记至三重交的距离 | 65,856 |
| 相邻层共用顶点 | 143,264 |
| 先取存在量词的二次抽样 | 20,832 |
| 两张定义面同时保留 | 256 |

## 2　接触部分

环形表取二至十六个结点，每个结点的两岸分开读。随机种子 887。每条观察路线留两处断口，以免一条路线重遇同一个交段。每岸分组，分别用全代表和部分代表测试。对每个余圈从要去掉的最小组走到终止入射，核对适用 887 唯一性计数的路。再遍历三行五列的所有占据表，用孔、人工断口、横侧分隔及缺少的蓝配对区分同组内的多份接触。

| 项目 | 数量 |
|---|---:|
| 删组后的路径分解 | 34,268 |
| 识别的圈 | 1,500 |
| 逐条验证的不同终止入射 | 3,701 |
| 不同阈值的截断费用 | 101,232 |
| 行列占据表 | 32,768 |
| 分给删组的直接横穿 | 145 |
| 保留接触仍成圈，且同侧有折返 | 6 |

空间部分用整平面与点目标，不模拟任意弯曲叶室。后半只核对计数逻辑，不要求所有占据表都能由原三角形实现。

<a id="english"></a>

## English checks

Run the linked Python script from the repository root. It uses eight planes $i^3+x i^2+y i+z=0$ for $0\le i<8$. For every subfamily of size at least three it reconstructs chambers from incident signs and by projection of the full arrangement. Breadth-first search checks 65,856 distances to triple points and 143,264 adjacencies with shared vertices. Three possible targets give 20,832 integer comparisons for the existential thinning in 881 at rates $1/2$ and $1/(2+h)$ for $0\le h\le3$. There are 256 further checks of the direct two-label factor.

Ring tables with two through sixteen vertices use seed 887 and two breaks per observer. Together with all 32,768 occupancy tables on three rows and five columns, the script checks 34,268 path decompositions, 1,500 cycles, 3,701 distinct terminal incidences, 101,232 threshold costs and 145 crossings assigned to discarded groups. Six retained row subgraphs have cycles, all with the required reversal on the same side. The spatial checks use full planes and point targets. The row tables check the combinatorial deductions without asserting geometric realizability.
