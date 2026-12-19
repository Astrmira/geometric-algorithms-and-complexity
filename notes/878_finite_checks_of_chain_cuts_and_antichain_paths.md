# 878　从原格恢复障碍投影、链切口和反链路径

2026-12-19 · [English proof](#english) · [组开缝](874_finite_checks_for_group_distances_and_the_order_of_restoration.md#check) · [反链下界](875_ordered_obstacles_and_the_path_cost_of_opening_a_rectangle.md#lower) · [排列判据](876_covering_holes_by_chains_after_whole_group_trimming.md#main) · [极值](877_unbounded_width_for_every_fixed_number_of_trimmed_groups.md#main) · [程序](../experiments/verify_obstacle_width_and_straight_path_bounds.py)

<a id="check"></a>

## 1　复算范围

在仓库根目录运行

```text
python -B -X utf8 experiments/verify_obstacle_width_and_straight_path_bounds.py
```

对 $2\le q\le7$、$1\le S\le q$ 枚举所有排列。从 876 的投影计算可达关系，先经全体块传递，再限制到内部块。用增广路得到最大匹配，分别给出链覆盖及反链，并逐对检验反链确实不可比、两套证书同大。每对 $(q,S)$ 比较 877 式 (1) 的最大值。对 $q=2^t$、$3\le t\le8$，取 $1\le S\le q/8$ 核对倒序例的 $4S w_S(p)\ge q$。

对 $q\le6$ 的全部情形和 $q=7$、$S\le2$ 的全部情形，再用 874 从单位格计算实际选线。另加种子 878 的 320 组随机阵列，条宽和层高各一至四，完整底带和顶带高二、三，$8\le q\le28$。还包括 873 第 3 节中 $3\le h\le17$ 的四链例。

* 由所在组、原来源墙和高度把实际开缝分给孔块。比较每个孔块遇到的全体墙与公式投影，检查每面墙上的严格上下次序。
* 把覆盖链的相继项用可达路径接起来。从实际障碍在墙上所占的极值确定竖接线，在段图上逐条核对所遇红子接触全被覆盖。用最长路检查每条链至多付一次、合计至多付宽度次。实际删除这些边后重算各分支的环秩。删单行段后重验上界。
* 从两个下闭集分别取每一条中的实际段，核对所得两条路径的所有边。用并图环秩复验反链下界。这项在删除单行段**以前**检查。

| 对象 | 数量 |
|---|---:|
| 小排列与阈值 | 40,318 |
| 逐孔数逐阈值的最大宽度 | 27 |
| 倒序例的尺度 | 63 |
| 由原格检查上下界 | 15,453 |
| 其中有单行段 | 314 |
| 逐链最长路 | 17,127 |
| 其中使用其他块接力的链 | 1,519 |
| 四链例 | 15 |

这些有限计算只涉及矩形阵列。没有枚举一般曲面，也没有把任意图路径当成空间的真实相交段。

<a id="english"></a>

## English proof and checks

Run the command above. For $2\le q\le7$ and $1\le S\le q$ the script tests all 40,318 permutation and threshold pairs. It forms reachability on all blocks before restricting to interior ones, extracts a chain cover and an antichain from a matching, checks their certificates and compares all 27 maxima with 877. It also tests 63 bit-reversal thresholds up to $q=256$.

For all cases at $q\le6$, and at $q=7$ for $S\le2$, the program additionally reconstructs cuts from the original cells using 874. It adds 320 random arrays with independent widths and heights, seed 878, and 15 four-chain examples. It checks projections and vertical order on the walls, expands the chains, selects whole red subcontacts on their vertical links and checks the feedback forest and longest paths before and after singleton deletion. It builds the two downset paths before deletion and checks the cycle rank of their union. These tests cover 15,453 arrays, including 314 with singleton pieces. Of 17,127 chains, 1,519 use intermediate blocks. These finite tests do not represent abstract paths as spatial intersections.
