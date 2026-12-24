# 1414　近极值实点线表的分布、分离和统一误差界

2026-12-24 UTC · 手册第 2 问 · [图与坐标假设](1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md#main) · [误差稳定性](1413_constant_stability_for_flag_errors_and_comparison_with_exact_labels.md#main) · [多个坐标](1411_simultaneous_real_flag_coordinates_are_identical_or_jointly_independent.md#main) · [English proof](#english)

<a id="main"></a>

## 1　结论

采用 1412 的图及其引理 1 中同一份边权。取满足该篇第 2 节条件的任意固定多份实坐标，由引理 2 各自平衡。$B$、误差 $\tau$ 允许因坐标而异。用 $\sigma$ 表示实射影平面旋转均匀概率，$\lambda_0$ 表示点为 $\sigma$、再在过点的线束中取均匀方向的关联律。

**定理。** 每份平衡后的点线关联律都弱收敛于 $\lambda_0$。对第 $i,j$ 份令
$$
        d_{ij}=\min_{U\in O(3)}
        D\big((x_i,y_i),(U x_j,U y_j)\big)
$$
用所有顶点的边缘概率，$D$ 是 1413 中两侧射影距离的合并均方根。则有以下三条。

1. 每对 $d_{ij}^2$ 到 $\{0,4/3\}$ 的距离趋零。充分迟时以 $d_{ij}<1/2$ 分组确为等价关系。各组选一份代表，其联合边律与相应份数的 $\lambda_0$ 乘积律之差弱趋零。
2. 可同时保留两端各 $1-o(1)$ 的质量。组内从任一份到另一份有一个共同射影变换，点按矩阵、线按其逆转置。它将每个保留标签的距离误差控制在
$$
              C m^3(\epsilon_i+\epsilon_j),                         \tag{1}
$$
其中 $\epsilon_i$ 是第 $i$ 份平衡后的单位代表在边上的最大内积绝对值，至多为 $B_i^{O(1)}\tau_i$。变换矩阵与某个正交阵相差 $o(1)$。精确输入给出精确对应。
3. 对任一份额外的误差为零的对照表，只要在任一基准的上述保留表上 $D=o(1)$，即可用射影变换达到 (1)，其中对照表误差取零。无须对照表满足窗口条件、标号单射或平衡。

第 3 条的量词是对**已经选定的保留表**上的比较。以下证明也允许在删点开始前指定额外的 $o(1)$ 质量例外集。结论适用于 [早期表](1347_projective_projections_and_additive_energy_in_near_incidence_tables.md#english)。由 1412 选出的概率权重在不同实现间相同，不要求在原图上均匀。

<a id="atoms"></a>

## 2　极限不可能有原子

本节沿用 [Tidor 所链接证明第 2.5 节](https://hexagonmath.org/2612.06239v1) 的原子分割，最后用误差与小球质量处理近似表。沿任一子列取平衡表的弱极限。它满足 1413 的 (3)、(4)，还满足常数一的 $3/2$ 范数不等式。若 $x_0$ 是点原子，则过它的线束有正质量。去掉其中的线原子，把余下部分分成质量至多 $b$ 的可测集 $C_i$。令 $A_i$ 为不同于 $x_0$、与它的连线属于 $C_i$ 的所有点。由互不相交性和 Hölder，
$$
     \sum_i\Pr(x\in A_i,y\in C_i)
       \le \sum_i(\mu(A_i)\nu(C_i))^{2/3}
       \le (\sum_i\mu(A_i))^{2/3}(\sum_i\nu(C_i)^2)^{1/3}\le b^{1/3}.
$$
令 $b\downarrow0$，若余下线束测度为正，则在它上面条件点几乎必为 $x_0$。这与条件点二阶矩 $(I-Y)/2$ 的秩二矛盾。对偶同理。两端原子集因而有相同质量 $a$，相交事件质量也是 $a$。由 $a\le a^{4/3}$，只可能两端都无原子或两端都纯原子。

若两端都纯原子，各取有限原子列，使被遗漏质量趋零。每次在同一侧取互不相交、边界零测的小球覆盖所取原子，使任意不关联的两中心对应的两个球中绝对内积有正下界。按固定球族先令表足够大，全部指定边的误差已小于此下界，各球并集的质量也已逼近极限。用对角线选择使球半径趋零、球数每侧至多 $m^{1/4}$、两侧未覆盖质量均趋零。将标签换成所在球中心，就得到了精确对照。

在 1413 的删点前先去掉未覆盖处。保留表的 $D=o(1)$，由该篇 (2) 的精确对照情形，射影比较距离下确界至多 $C\epsilon$。但是无论作什么射影变换，对照点至多有 $m^{1/4}$ 个不同的像。由 1412 引理 2，基准点落在这些像的半径 $B^{-C_0}$ 的球中总质量至多 $m^{-3/4+o(1)}$，故比较距离至少为 $B^{-C_0}/2$。与 $\epsilon=B^{-\omega(1)}$ 矛盾。至此排除原子，全程未假设原坐标单射。

<a id="orbits"></a>

## 3　非退化和分组

[1409 定理 1](1409_the_sharp_flag_inequality_identifies_the_whole_real_incidence_law.md#main) 现在给出每一份平衡极限为 $\lambda_0$。对任何无迹矩阵 $A=S+K$，其中 $S$ 对称、$K$ 反对称，
$$
  \int\|(I-xx^\top)Ax\|^2\,d\sigma(x)
              =\tfrac15\|S\|_{\rm F}^2+\tfrac13\|K\|_{\rm F}^2 .    \tag{2}
$$
因为 $\int\|Ax\|^2=\|A\|_{\rm F}^2/3$，而 $\int(x^\top A x)^2=2\|S\|_{\rm F}^2/15$，后者由 $\int x_1^4=1/5,\int x_1^2x_2^2=1/15$ 得出。收敛在单位矩阵球上一致，去掉任意 $o(1)$ 质量不影响它。加上线侧可在 1413 取 $c=1/2$。

对联合极限用 1411，任一对要么正交等同，要么独立。对独立的两个均匀方向，一切固定正交变换后的射影距离平方均值为 $2/3$，两端合为 $4/3$。极小值因紧性和被积函数的一致连续性而收敛。此即二值结论。对任意子列再取收敛子列，分组最终恰为极限中的等同关系。这也证明第 1 条的联合断言。

先去掉质量小于 $m^{-6}$ 的顶点及各份坐标条件二阶矩误差大的顶点，再共同执行一次 1413 的删点。对同组的一对先正交对齐，此时 $D=o(1)$。由上面的非退化及 1413 的有界修正，可达合并均方根误差 $C(\epsilon_i+\epsilon_j)$。按保留的最小顶点质量即有 (1)。对额外的精确对照同样适用。$\square$

以上结论只控制任意**固定**份数的联合极限和近距离的误差。要从中得到一般平面弱网的主幂改进，还须将这些结论与后期条带的重用限制联立。

<a id="english"></a>

## English proof

Take the graph weights and any fixed number of real coordinate systems satisfying the window and error assumptions of Note 1412. Balance each one by its second lemma. Each weighted flag distribution tends weakly to the rotationally invariant real flag probability. Squared root mean square distances minimized over common orthogonal alignment tend to the set $\{0,4/3\}$. Distances below one half define classes eventually. Representatives from distinct classes converge jointly to independent uniform flags. Within each class a common projectivity matching any two charts gives the pointwise error (1) after trimming only vanishing marginal mass on both sides. Here the errors are maxima of absolute inner products of unit representatives after balancing. This comparison also holds for any exact labels already close in mean square on the retained table.

Use the atomic partition from Section 2.5 of the proof hosted by Tidor. Any limit satisfies the sharp inequality and both conditional identities of Note 1413. For a point atom remove all line atoms from its pencil. Partition the remaining pencil into sets of mass at most $b$. All other points on this pencil are partitioned according to their joins to the atom. Their contribution on the remaining pencil is at most $b^{1/3}$ by the indicator bound and Hölder. Hence the remaining pencil has zero mass, since a deterministic conditional point would contradict rank two. Dualizing, the two atom sets have equal mass $a$ and joint mass $a$. Then $a\le a^{4/3}$.

In the purely atomic case take successively longer finite lists and disjoint shrinking continuity neighborhoods whose products for nonincident centers have absolute inner product bounded away from zero at each fixed stage. Pass through the stages slowly enough to miss vanishing mass and to keep at most $m^{1/4}$ centers on each side. The errors are then small enough that replacing labels by centers gives exact incidences. Start the pruning of Note 1413 with the omitted vertices removed. The exact comparison there gives projective distance infimum at most a constant times the balanced error. Yet in any projective position the union of balls of radius $B^{-C_0}$ at the image point centers carries at most $m^{-3/4+o(1)}$ of the original point mass by Note 1412. This contradicts the error hypothesis and rules out atoms.

Note 1409 now identifies the balanced limit. The fourth moments of a uniform direction give (2). Including both sides and using compactness on the matrix unit sphere gives the lower bound $c=1/2$ of Note 1413 even after deleting vanishing mass. Apply Note 1411 to a joint subsequential limit. Orthogonal identification gives distance zero, independence gives squared distance $4/3$ under any orthogonal transformation. The minimum is continuous under weak convergence by compactness. Passing to further subsequences proves the class and joint assertions. Prune once for all the finitely many coordinates, also omitting all vertex masses below $m^{-6}$. Align equivalent charts orthogonally and apply the bounded correction of Note 1413. Dividing the resulting root mean square estimate by the square root of the minimum retained mass gives (1). The argument for an extra exact comparison uses only the reference for pruning and conditioning.
