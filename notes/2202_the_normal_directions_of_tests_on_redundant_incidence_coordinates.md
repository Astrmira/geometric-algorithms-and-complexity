# 2202　把入边决定的第二坐标也拿来检验，新增法向只能沿着原来的关联

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2196](2196_projecting_a_regular_solution_by_the_variation_of_its_parameters.md) · [2201](2201_avoiding_short_hypersurfaces_on_all_free_coordinates_of_a_forest.md) · [有限核验](../experiments/handbook_20261223/forest_marginals_normals_and_taylor_coefficients_by_height.py)

<a id="main"></a>

<a id="s1"></a>

## 1　一份方程和原图的全部坐标

用 [2201](2201_avoiding_short_hypersurfaces_on_all_free_coordinates_of_a_forest.md#s1) 的固定森林、早图和参数组，所有根公开。现在输入 $W$ 放入**每个**顶点出现的 $(t,u)$ 两坐标。即使实际标号相同，不同出现仍占不同变量。每条入边 $a\to v$ 给出
$$
                         f_v(W)=u_a+u_v-t_a t_v .
$$
记 $\mathcal N(W)$ 为这些 $f_v$ 的梯度所张成的空间，$W$ 为真值时 $\max|f_v(W)|=O(\tau)$。取 $0\le\theta<1$ 和 $r=h\exp(m^\theta)$。给定公共尺度 $l\ge\tau$，$l/r\le m^{-10}$。

**定理。** 逐映射选符合 [2201](2201_avoiding_short_hypersurfaces_on_all_free_coordinates_of_a_forest.md) 预算的方程 $Q$。不能有满幂的映射各存在 $\|W'-W\|_\infty\le l$，同时满足
$$
 \begin{gathered}
     Q(W')=0,\qquad \nabla Q(W')\ne0,\\
     \operatorname{dist}_2\left(
              \nabla Q(W')/\|\nabla Q(W')\|_2,\ \mathcal N(W')\right)
                                      \ge l/r .                    \tag{1}
 \end{gathered}
$$
特别地，$l=\tau$ 时检验的角度可以小到 $(\tau/h)\exp(-m^\theta)$。法向空间在试验位置 $W'$ 计算。若把它换成真值 $W$，仍成立。

原关联式本身恒给出这些方向。定理没有把这种方程算作新的自由坐标关系。

<a id="s2"></a>

## 2　把每条边的实际误差当成自变量

令 $V$ 为 [2201](2201_avoiding_short_hypersurfaces_on_all_free_coordinates_of_a_forest.md) 的自由坐标，$Z=(f_v)$，则 $W=\Phi(V,Z)$ 是整系数多项式映射。沿树依次用 $u_v=t_at_v-u_a+Z_v$，总次数至多二。逆为取自由坐标及计算 $f_v$，两向一阶导数在所用有界盒上均有固定上界。特别地，入边梯度处处独立。

设 $A=\partial_V\Phi$，在 $W'$ 对应的 $(V',Z')$ 处求值。则 $A$ 的像为 $\mathcal N(W')^\perp$，最小奇异值至少一，因为自由坐标逐项保留。故在 (1) 下，$F=Q\circ\Phi$ 的一个自由偏导模至少为
$$
                   c (l/r)\|\nabla Q(W')\|_2 .
$$
各 $Z$ 偏导模至多 $C\|\nabla Q(W')\|_2$。现在 $\|V'-V\|_\infty\le l,\ \|Z'\|_\infty\le C' l$。用 [2196](2196_projecting_a_regular_solution_by_the_variation_of_its_parameters.md) 保留 $V'$，令 $Z_*=0$、$K=C''r/l$，得到关于自由坐标的非零短方程，实际 $V$ 离实零集至多
$$
                          l+D^{O(1)}K l\le m^{O(1)}r .
$$
把 $l,r$ 加入公共表，取稍大指数，用 [2201](2201_avoiding_short_hypersurfaces_on_all_free_coordinates_of_a_forest.md) 排除满幂。在真值处检验空间时，$A$ 的变化为 $O(l)$，比 $l/r$ 小，故同样证明适用。

<a id="s3"></a>

## 3　实际值很小也可直接测方向

若在真值有
$$
       |Q(W)|\le l\,\|\nabla Q(W)\|_2,\qquad \nabla Q(W)\ne0 ,
$$
再要求 (1) 中在 $W$ 计算的方向条件，则仍不能达到满幂。不必先寻找 $Q$ 的实零点。

按第 2 节，逐记录选一个自由分量 $t$。此时 $F=Q\circ\Phi$ 在真实自由坐标处与某个 $\|Z\|_\infty\le C l$ 满足
$$
       F_t\ne0,\qquad |F|\le C r |F_t|,\qquad
                      \|F_Z\|_\infty\le C (r/l)|F_t| .              \tag{2}
$$
仍把满足这些条件的点集投到自由坐标上。在固定其他自由坐标的一条 $t$ 轴上，按 [2196](2196_projecting_a_regular_solution_by_the_variation_of_its_parameters.md#s3) 选 $D^{O(1)}$ 段解析单调的 $Z(t)$，使 (2) 成立。可再切分使每段上或者 $\|Z'\|_1>l/(2Cr)$，或者反向弱不等式恒成立。前一类的总长度至多 $D^{O(1)}r$，用逐段总变差。

在后一类，记 $g(t)=F(t,Z(t))$，则
$$
                 |g'|\ge |F_t|/2>0,\qquad |g|\le 2Cr|g'| .
$$
按零点分开，$\ln|g|$ 单调且导数模至少 $1/(2Cr)$。以下说明这些段也至多长 $D^{O(1)}r$。由 [2196](2196_projecting_a_regular_solution_by_the_variation_of_its_parameters.md#s3) 的固定维分解，$g$ 的图落在一条次数 $d=D^{O(1)}$ 的非零实代数曲线上。这里只须有次数界，故可在代入常数后将所有边界多项式相乘。

取段内任一有限闭子段，把横坐标换成 $[0,1]$ 上的 $w$。写曲线方程为 $\sum a_j(w)g^j=0$。从 $[0,1]$ 去掉各非零系数的复根实部半径 $1/(20(d+1)^2)$ 的邻域，至多删掉一半，留下长至少 $c/(d+1)^2$ 的某个区间。该区间内每个非零 $|a_j|$ 的对数振幅为 $O(d\ln(2d))$，由一次因子逐个相乘即知。比较曲线方程中最大的两项，$\ln|g|$ 落在 $O((d+1)^2)$ 个长 $O(d\ln(2d))$ 的区间内。连续性给出 $(d+1)^{O(1)}$ 的振幅上界。与导数下界比较并换回原坐标，原闭子段只能长 $D^{O(1)}r$。

由此每条截面的总长度至多 $D^{O(1)}r$，如 [2196 第二节](2196_projecting_a_regular_solution_by_the_variation_of_its_parameters.md#s2) 走到边界，再用 [2201](2201_avoiding_short_hypersurfaces_on_all_free_coordinates_of_a_forest.md)。这个版本容许梯度长度逐次任意改变，也无需对二阶导数加界。
