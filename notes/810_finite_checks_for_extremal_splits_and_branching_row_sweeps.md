# 810　极值分裂、内部红缝和树上行片的有限复算

2026-12-19 · [English checks](#english) · [计数段](803_peeling_two_nearby_extremes_or_separating_them_by_a_balanced_split.md#bins) · [内缝](805_one_fixed_lower_witness_pays_the_positive_exits_of_a_whole_chain.md#internal) · [区域](807_row_sweeps_from_red_contacts_in_a_column_tree.md#count) · [继承链](809_the_cutting_for_every_row_sweep_in_a_column_tree.md#schedule)

<a id="main"></a>
<a id="check"></a>

## 1　可复现的计数

运行[整数及有理数程序](../experiments/verify_extremal_splits_and_branching_row_sweeps.py)。只用 Python 标准库并保留断言。

~~~text
python -B -X utf8 experiments/verify_extremal_splits_and_branching_row_sweeps.py
~~~

| 检查 | 次数 |
|---|---:|
| 极值树 | 32,883 |
| 两极值分居两半，直接对分 | 65,779 |
| 两极值在同一半，取走内侧的一列 | 29,509 |
| 母子之间的两个蓝端都改变 | 12,980 |
| 退到前弦或长弦 | 1,218 和 2,721 |
| 从弦走到内缝的两片图 | 7,878 |
| 列接触树及其行片 | 1,000 和 7,329 |
| 极大行，其中分成三段的行 | 75,043 和 9,949 |
| 独立节点 | 7,834 |
| 下端和上端继承链 | 2,125 和 2,140 |
| 链的单项及二叉归并 | 5,519 和 1,254 |

## 2　核对的范围

* 在五种含公共行的整列区间上穷举长度一到六的序列，另加树中实际出现的列块。核对 803 的每档计数段重数、指定列位置及两端都变时的紧邻见证。
* 在两组折点上用 $U(x)=-x^2$ 给端高。在任意所用弦 $[a,b]_U$ 上加 $\min(x-a,b-x)/2$，作为内缝上的两片凹图。对穿越平面用有理数严格求根，核对 805 的回退、整侧弦下界和两次升到图高的操作。这里检验一维高度不等式。
* 固定种子 810，按两岸接触单位不重叠、两列接触恰为整区间之交生成树。核对行片从一面墙走到真实终止，余列在同一高度相接，各极大行只用至多三段。按原列和行区间登记所有终止行，逐项交给独立节点和继承链，检查 809 的接入与交出图所占区间及每个叶子的最大公共区间。程序没有重新切空间凸体。

这些算例没有假设每棵组合树都能由空间输入实现。798 的切口传播、799 的重叠数和删样后的条件概率仍依赖一般证明。807 的列片和单独根列也需要各自的切割。

<a id="english"></a>

## English checks

Run the linked standard-library Python program with assertions enabled using the command above.

* Enumerate all strings of lengths one through six over five full column intervals sharing a row. Also include actual blocks in the generated trees. Among 32,883 extremal trees the verifier checks 65,779 bisections and 29,509 removals, including 12,980 child transitions changing both endpoints. It verifies bin multiplicity of the accounting intervals and adjacency of the required witnesses.
* On two sets of breakpoints use $U(x)=-x^2$ at the endpoints. Add $\min(x-a,b-x)/2$ to the chord on $[a,b]$ to model the two pieces on an internal seam. Exact rational roots check 1,218 returns to the previous chord, 2,721 to the long chord and 7,878 passages from chords to graphs in 805. These are one-dimensional height tests.
* With seed 810 generate 1,000 trees using full intersections of intervals and disjoint unit contacts on each side. Check 7,329 row pieces and 75,043 maximal rows, including 9,949 using three segments. Account for all terminating rows by original columns and row intervals. Verify the transfers of 809 through 7,834 independent nodes, 2,125 lower and 2,140 upper inheritance chains, 5,519 chain leaves and 1,254 binary merges. Check maximal common intervals at the leaves. The program does not cut spatial polyhedra.

These checks need no realizability claim for arbitrary combinatorial trees. Cut propagation in 798, the overlap bound of 799 and conditional probabilities after thinning rely on their general proofs. The column pieces and isolated roots of 807 require separate cuttings.
