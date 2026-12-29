# 2040　仿射伸缩下的面积与距离，以及四圈上的精确消元

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [交点恢复](2039_cramer_seed_reconstruction_cross_bin_codegree_narrow_cone_whitening_and_gap_grids.md#main) · [局部方向](2044_one_hop_hilbert_schmidt_planar_stiffness_multiscale_ring_whitening_and_tail_manifolds.md#main) · [有限核验](../experiments/handbook_20261223/cramer_seeds_lagrange_isolation_and_tail_manifold.py) · [English proof](#english)

<a id="main"></a>

## 1　同一变换在各个尺度上的代价

设 $F(p)=Ap+b$ 可逆，奇异值为 $\sigma_1\ge\sigma_2>0$。三个仿射点的齐次行列式乘以 $\det A$。单位法向为 $n$ 的直线 $L$ 有
$$
           \operatorname{dist}(Fp,FL)=
                 \operatorname{dist}(p,L)/\|A^{-\top}n\|.
$$
故若沿某个方向拉伸 $1\le\Lambda<2^{10E}$ 倍，面积的负二进对数全部减去 $\log_2\Lambda$，距离的负二进对数则各减去 $[0,\log_2\Lambda]$ 内一个数。后者的差可能改变，原先离档端点较近的值也可能越界。

这次伸缩不能同时展开任意多条窄带。例如在两条相交的直线上分别取许多互异点，均避开交点。变换后同一直线上的任意多点仍然共线。每条线上分别测试多个共线三元组，任一点处的所有这些方向都相同。全局最窄的含足够多点的带即使有正宽，也不能单凭这一点推出每个标号的邻行有角分离。

## 2　四圈与局部实现

对两侧点 $(x_i,y_i),(u_j,v_j)$，跨对上的直线为 $Y=a_{ij}X+b_{ij}$，记两个有符号竖差为 $r_{ij}=y_i-a_{ij}x_i-b_{ij}$ 与 $s_{ij}=v_j-a_{ij}u_j-b_{ij}$。令 $\partial Z=Z_{11}-Z_{12}+Z_{22}-Z_{21}$。则
$$
              \partial((u_j-x_i)a_{ij})=\partial(r-s).            \tag{1}
$$
两差相减后只需注意 $\partial(y_i-v_j)=0$。式 (1) 对任意四圈精确成立。若残差互异，还要估计右侧才可改作齐次关系。

反过来，只有首两列反复使用而其余位置全为私有点时，任意跨对可给两个预定有符号竖差。只要 $u_j\ne x_i$，取过 $(x_i,y_i-r_{ij}),(u_j,v_j-s_{ij})$ 的直线即可。每个后续位置在该直线上方按预定残差放点，逐个避开已用横坐标。若跨对有 $st$ 个，每个私有列要 $st$ 个标号。这个构造无后续列的高度数性质。

## 3　公共射影运动

在齐次坐标上施加 $I+\epsilon A$ 并在分母非零的仿射片内归一，精确共线三元组仍共线。取一阶导数可见，沿该公共速度只作线性位移时，新行列式为 $O(\epsilon^2)$，常数可依赖点与 $A$。这证明了这些速度落在核中。要说它们张满核仍须上界。

---

<a id="english"></a>

# Areas and distances under affine stretching and exact elimination on four-cycles

For $F(p)=Ap+b$ an area determinant is multiplied by $\det A$. The defining equation of a line acquires normal $A^{-\top}n$, giving the distance identity of §1. A stretch by $\Lambda$ thus shifts area depths uniformly but may change differences of distance depths by up to $\log_2\Lambda$. Parallel lines remain parallel and a global band statement gives no local angular estimate by itself.

With the signed vertical residuals of §2, subtract the two equations and apply the alternating four-cycle sum. The vertex terms cancel and give (1). The right hand side need not vanish. If all further slots are private, fit each pair of prescribed vertical errors by the line through the two lowered points. Extend it using fresh abscissae and the required residuals. This uses $st$ labels per private slot for $st$ pairs and gives no large degrees there.

A common projective transformation preserves exact collinearity on the affine chart. Differentiating the identity shows that its first order displacement alone gives a determinant of order $O(\epsilon^2)$. This proves inclusion in the kernel only.
