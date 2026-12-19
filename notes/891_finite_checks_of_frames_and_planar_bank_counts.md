# 891　球面所切的围框和圆周配对给出的岸数

2026-12-19 · [English proof checks](#english) · [围框](882_packing_edge_hits_inside_frames_on_true_triangles.md#main) · [平面切开](885_counting_distinct_strips_at_each_bank_by_cutting_the_surface.md#main) · [程序](../experiments/verify_trapped_frames_and_planar_bank_cuts.py)

<a id="check"></a>

## 1　真面上的框

在仓库根目录运行

~~~text
python -B -X utf8 experiments/verify_trapped_frames_and_planar_bank_cuts.py
~~~

在同一投影三角形上取 $z=0,1+y,1-y$，底面上的两岸是 $y=\pm1$。观察边在 $z=-3$，竖平面为 $x=\pm1,\ldots,\pm t$，$1\le t\le8$。另有原边穿过原点。用不同球心与半径平方检验近点及整段。在线段上比较二次式的两个端值和区间内极值，按整数交叉乘，不用浮点数。

| 围框去向 | 数量 |
|---|---:|
| 一侧没有好门 | 3,284 |
| 沿岸遇到离开点 | 5,276 |
| 原点和整个框都在同一开室内 | 2,608 |
| 原点不在框所在的室内，闭圆盘严格受困 | 32 |
| 总数 | 11,200 |

另计 958 道门两端都是近点，门内仍遇球面。这说明 879 式 (2) 中对端点分配改变的处理不能单凭两端各自可达而省去。

## 2　圆周上的非交叉弧

对一至五条弧，枚举所有非交叉完美匹配，并沿线性写出的圆周次序将接点分成非空连续岸，舍去连接同岸的弧。用各弧的两侧给边界开间隔编码，得到切开后的各片。核对岸数之和及两岸盘所用的原端点。相邻同岸对之间的空袋各可单独放一孔，按放孔与否计算不同组数及逐岸超额。

共 3,563 份切开表，5,457 份放孔结果，17 份达到 885 式 (1) 的组数上界。本程序只对这种放孔方式作穷举。没有检验多项式分割定理或任意拓扑类型。

<a id="english"></a>

## English checks

The script uses the three height functions $0,1+y,1-y$ on a common triangle. The banks on the first face lie at $y=\pm1$. Observing planes are $x=\pm1,\ldots,\pm t$ for $1\le t\le8$ with observers at height $-3$ and an additional edge hitting the origin. Integer comparisons of quadratic extrema on closed segments test spherical partitions. Of 11,200 frames, 3,284 lack a good gate on one side, 5,276 leave along a bank, 2,608 contain the hit in their own open region and 32 trap a whole complementary disk. Another count records 958 gates with near endpoints but a sphere intersection between them.

On a disk the script enumerates noncrossing matchings of one through five arcs and consecutive nonempty bank assignments with distinct banks per arc. The sides of the arcs identify the pieces after cutting. Each gap between consecutive connectors of the same bank pair can receive a hole. There are 3,563 cut tables, 5,457 hole choices, and 17 cases attaining 885 (1). These tests cover this hole model and the indicated spherical cuts, without testing general polynomial partitioning.
