# 1412　密度可以下降、关联带误差时的临界权重

2026-12-24 UTC · 手册第 2 问 · [早期表](1347_projective_projections_and_additive_energy_in_near_incidence_tables.md#english) · [割线区间界](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md) · [极限分类](1411_simultaneous_real_flag_coordinates_are_identical_or_jointly_independent.md#main) · [English proof](#english)

<a id="main"></a>

## 1　从同一张图选权重

下面使用 [Tidor 链接的结构证明稿](https://hexagonmath.org/2612.06239v1) 第 1 节的截断优化法。本文允许密度为负的次幂小量，用一个随输入变化的截断，另证有误差时平衡坐标的条件数界。[Solymosi 与 Tidor](https://arxiv.org/pdf/2612.39750#page=2) 标出了该证明稿的核验状态。下文给出所用步骤的推导。

沿 $m\to\infty$，设二部图的两侧各有 $m^{3+o(1)}$ 个顶点、至多 $m^{1+o(1)}$ 的最大度、共 $m^{4+o(1)}$ 条边。任意 $u,v$ 个顶点之间的边数满足
$$
                    e(u,v)\le m^{o(1)}((uv)^{2/3}+u+v).               \tag{1}
$$
各处 $o(1)$ 对同一张图中的选择一致。1347 第 3 节的着色与割线区间界给出早期表上的 (1)。

**引理 1。** 只用图即可在边上选一个概率律 $\lambda$，边缘为 $\mu,\nu$，每条边质量至多 $m^{-4+o(1)}$，每个顶点质量至多 $m^{-3+o(1)}$。对所有 $0\le f,g\le1$ 一致有
$$
              \mathbb E_\lambda f g
                 \le\|f\|_{3/2,\mu}\|g\|_{3/2,\nu}+o(1).             \tag{2}
$$
任一端点的资料都是其所在一侧的函数。两端取任意固定紧度量空间中的资料，任何联合弱极限对全部有界非负函数有无误差的 (2)。

**证明。** 两侧大小分别记为 $N,J$。令 $M_b$ 为 $m^{-4}\sum_{pi\in E}a_p c_i$ 的最大值，其中 $a,c\in[0,b]$，在各自均匀顶点测度下 $3/2$ 范数至多一。$M_1=m^{o(1)}$，指数可正可负。对 $1\le b\le m^{1/8}$ 一致有 $M_b\le m^{o(1)}$。确实用 $[0,1]$ 和二进档，两档上端 $u,v$ 对应标号数至多 $O(N/u^{3/2}),O(J/v^{3/2})$。代入 (1)，每对档的混合项至多 $m^{4+o(1)}$，线性项至多 $m^{3+1/4+o(1)}$，只有对数平方对档。

可取整数 $j=j(m)\to\infty$ 和截断 $1\le b=m^{o(1)}$，使
$$
                     M_{jb}\le(1+1/j) M_b .
$$
固定 $j\ge 8$ 时在 $1,j,j^2,\ldots,\le m^{1/j}$ 上若每步都超过此比值，总倍数至少为 $m^{c_j}$，矛盾。让 $j$ 充分慢地增大。

取达到 $M_b$ 的一对，给边质量 $a_p c_i/(m^4 M_b)$。先以 $\mu_0(p)=a_p^{3/2}/N,\ \nu_0(i)=c_i^{3/2}/J$ 作参考。将 $a,c$ 分别乘 $f,g$ 再除以相应参考范数与 $1/j$ 中的较大者，得到 $jb$ 下可用的权重。因此 (2) 在参考测度下有误差 $O(1/j)$。取常数函数，两参考总质量都在 $[1-O(1/j),1]$ 中。取 $g=1$，$f=(1+t1_A)/(1+t)$，对 $t=j^{-1/2}$ 展开得 $\mu(A)\le\mu_0(A)+O(j^{-1/2})$。再取补集及交换两侧，参考律与真实边缘的总变差均趋零。由截断和最大度得到所称原子上界。连续函数极限再作有界 $L^1$ 逼近，给出最后断言。$\square$

<a id="chart"></a>

## 2　近似关联在一张共同坐标图内平衡

给点与行赋坐标 $(x_p,y_p)$、$(s_i,q_i)$。设 $n=N+J$，$0<\omega\le1$，$B=2n/\omega$。四个坐标的绝对值均至多 $B$。边上
$$
                     |y_p-s_ix_p-q_i|\le\tau,\qquad \tau=B^{-\omega(1)} .
$$
这里指数记号表示比 $B$ 的任何固定负幂还小，包括误差为零。每行中任一长 $\omega$ 的区间至多含 $g=m^{o(1)}$ 个指定横坐标，每束中同样限制斜率。取 $P_p=[x_p:y_p:1]$，$Y_i=[-s_i:1:-q_i]$，距离用单位代表之间夹角正弦。

**引理 2。** 取任意满足引理 1 质量上界的边律。可用行列式一的共同射影换图，使新点单位代表 $X_p$ 满足
$$
              \mathbb E_\mu X_p X_p^\top=I/3 .
$$
矩阵和逆矩阵范数均为 $B^{O(1)}$，新单位代表的关联误差至多 $B^{O(1)}\tau$。另有绝对常数 $C$ 使新图中任意半径 $B^{-C}$ 的点球或线球所带的对应边缘质量至多 $m^{-1+o(1)}$，同样适用于任意固定射影直线的这种厚度的邻域。若只看同一行中的点或同一束中的线，球内至多有 $g$ 个指定邻居。

**证明。** 先在原图固定一单位法向 $h$。取 $\delta=B^{-20}$。至多有 $gJ$ 条指定边落在满足 $|h^\top P_p|\le\delta$ 的点上且所在行在此带内至多有 $g$ 个点，式中 $P_p$ 用单位代表。其余在用行都可取带内两个横距至少 $\omega$ 的点，未归一化时这两点的叉积模至少 $\omega$，各向量模至多 $3B$。故单位代表的夹角正弦至少 $\omega/(9B^2)$。$h$ 和行法向都在这两个单位点上给出至多 $\delta+\tau$ 的绝对内积，所以在射影距离内相差 $O(B^2(\delta+\tau)/\omega)$，用两点张成平面内的投影即得。

任两条这种行的斜率差小于 $\omega$，因为在第二分量为一的图内从单位方向读回斜率的损失为 $O(B^2)$。所以每个点在这些行上至多还有 $g$ 次指定出现。总边数至多 $g(J+N)$，故带内点质量至多 $m^{-1+o(1)}$。转置交换 $x,s$ 及相应的符号与截距给出线侧界。球包含于一条过球心的射影直线的同厚邻域。原图的足够小球内，每行或每束的计数直接由坐标读回得到。

在行列式一的实阵上极小化
$$
                            \mathbb E_\mu\log |A P_p|
$$
其中 $P_p$ 仍是单位向量。若最大奇异值为 $L\ge1$，最小奇异值至少 $L^{-2}$。最大右奇异向量对应的带外，模至少为 $L\delta$。故目标函数至少为
$$
                (1-3m^{-1+o(1)})\log L+\log\delta .
$$
由此有极小值，且极小点 $L\le\delta^{-2}$，因为单位阵的值是零。用左乘无迹对称矩阵的指数作一阶变分，得到所需点二阶矩。线法向用 $A^{-\top}$。两端归一化损失均为 $B^{O(1)}$，证明误差界。两种射影映射及其逆在夹角正弦下的 Lipschitz 常数至多为固定次条件数，线带也可用逆换图直接估计。增大固定 $C$ 即可传回所有小球与带的断言。$\square$

上述极小化只用有限表上的坐标界。幂次损失乘 $\tau$ 在 1347 的早晚尺度之间仍然可忽略。

<a id="english"></a>

## English proof

Suppose both sides have $m^{3+o(1)}$ vertices, maximum degree $m^{1+o(1)}$ or less and $m^{4+o(1)}$ flags satisfying (1) on subrectangles. One can weight the flags with probability at most $m^{-4+o(1)}$ each so that (2) holds with actual marginals, uniformly over all tests bounded between zero and one. This adapts the truncated optimization in Section 1 of the proof hosted by Tidor to subpower density loss.

Maximize the sum of products of two nonnegative vertex weights divided by $m^4$ with each weight bounded by $b$ and of uniform $L^{3/2}$ norm at most one. The value at one is $m^{o(1)}$. Through $b=m^{1/8}$ the upper bound is $m^{o(1)}$ by dyadic grouping and (1). For each fixed large integer $j$ some two consecutive powers of $j$ up to $m^{1/j}$ give a ratio at most $1+1/j$, since otherwise the growth has a fixed positive exponent. Let $j$ grow slowly. Use the maximizing products at the lower cutoff as flag weights after normalization. Testing at the higher cutoff gives (2) first with the reference weights proportional to the original vertex weights raised to $3/2$, divided by side sizes. Testing constants and then a constant plus $j^{-1/2}$ times an indicator shows convergence in total variation to the actual marginals. The edge and vertex bounds follow immediately.

For the approximate chart of Section 2, a projective strip of width $B^{-20}$ contains points carrying at most $g(N+J)$ incidences. Each row contributing more than $g$ has two abscissae separated by $\omega$. Its normal is therefore within $O(B^2(B^{-20}+\tau)/\omega)$ of the strip normal. All such rows have slopes within one window, contributing at most $g$ times at each point. The dual proof is identical.

Minimize the weighted mean log norm of the images of unit point vectors over determinant-one matrices. With top singular value $L$ the norm is at least $L^{-2}$ everywhere and at least $LB^{-20}$ outside one strip of marginal mass $m^{-1+o(1)}$. Hence the minimum exists with $L\le B^{40}$. Variation on the left by exponentials of symmetric traceless matrices gives point isotropy. Inverse transpose on lines and normalization preserve the errors up to fixed powers of $B$. The same holds for small neighborhoods by applying the inverse maps. This proves the conditioned balancing statement.
