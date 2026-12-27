# 1844　用正谱中的二次读数绕过逆幂投影精度，只须检验一段特征值

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [条件矩](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#negative) · [复极限分类](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#main) · [误差门槛](1841_a_conditional_three_eighths_exponent_for_all_complex_drawings.md#main) · [方差](1842_quadratic_variance_at_sharp_pairing_and_a_finite_spectral_window.md#main) · [混合展开](1843_mixed_quadratic_and_cubic_expansions_for_a_fourth_order_tensor.md#main) · [有限核验](../experiments/handbook_20261223/quadratic_variance_and_mixed_slots.py) · [English proof](#english)

<a id="main"></a>

## 1　只用图来定义检验

取 [1834 第 2 节](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#space) 的临界图、原边缘与去常数后的自伴块算子 $\mathcal A$。$L=\log m$，对数损失 $F_0=o(L)$。取 $\delta\to0,\ F_0/L=o(\delta)$，$E$ 是标量负谱窗，特征值至多 $-1/2+\delta$。取固定
$$
    1/4<\theta<1/3,\qquad \nu=\log_2(1/\theta),\qquad
                  D=\max\{\lceil L^2\rceil,\dim E\}.
$$
以 $H$ 为同一算子特征值至少 $\theta$ 的**正**谱空间，$\Pi$ 为其正交投影。两侧内积仍用边缘平均，逐点相乘也分两侧。定义
$$
        C:E\otimes E\longrightarrow H,\quad C(u\otimes v)=\Pi(uv),
              \qquad \lambda_j=\text{正算子 }CC^*\text{ 的特征值}.     \tag{1}
$$
在实数域上计重数。注意 $\lambda_j$ 是奇异值的平方。由 [1634](1634_a_logarithmic_quantile_correction_for_the_singular_value_count.md#main) 的分位数估计，
$$
                D=L^{2+o(1)},\qquad \dim H\le D^{\nu+o(1)} .
$$
在固定阈值 $\theta<1/3$ 处也可使用该证明。其递推仅用 $1/\theta$ 是固定常数，固定阶矩界同理。下文会给出 $\sum_j\lambda_j^2=O(D^2)$。

**定理。** 对任一固定 $0<\sigma<2-\nu$，若
$$
       \boxed{\quad
        \sum_{D^{(2-\nu-\sigma)/2}\le\lambda_j\le D^{(1+\sigma)/2}}
                        \lambda_j^2\ \le\ D^{2-\sigma+o(1)},\quad}  \tag{2}
$$
则 [1635](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#main) 的精确复射影画法数、每份画法标架归一后的坐标域次数，以及同篇所需的近似画法比较代表数均至多
$$
            \exp\big(D^{\,1/2-\sigma/6+o(1)}\big)
                         =\exp\big(L^{\,1-\sigma/3+o(1)}\big).      \tag{3}
$$
只计实画法时阈值可放宽到 $\theta<3/8$，仍需 $\theta>1/4$，并取 $\sigma\le1/2$。

这里假定的是图上的 (2)。**画法到公共谱空间只需已有的 $o(1)$ 精度。** 证明不把近似画法改成精确关联表。我们另外构造一批在公共标量空间上严格满足三次方程的向量。

一个无条件的逆向结论是，若沿某列图有至少 $m^c$ 份分离复画法，$c>0$ 固定，则可过子列，存在 $1\le\kappa\le\nu$，有
$$
               D^{\kappa+o(1)}\ \text{个}\quad
                      \lambda_j=D^{1-\kappa/2+o(1)} .              \tag{4}
$$
对于其中的每个单位特征向量 $b_j\in H$ 和 $E$ 的任一标准正交基 $(e_i)$，
$$
         \sum_{i,l}|\operatorname{av} b_j e_i e_l|^2=\lambda_j .
$$
[1842 式 (13)](1842_quadratic_variance_at_sharp_pairing_and_a_finite_spectral_window.md#main) 给出精确尖锐律下的常数界，但有限图上还含窗口误差乘以维数，不能直接排除 (4)。

<a id="flags"></a>

## 2　一次与二次谐波之间的严格间隔

令 $\mathcal W$ 为一份画法对应的实或复均匀极限旗标的标量一次谐波空间，即
$$
                    (\operatorname{tr} A X,\operatorname{tr} A Y),
$$
其中 $X,Y$ 是点、法向投影，$A$ 是相应底域上的无迹自伴矩阵。维数为五或八。实型预先选酉坐标使其为标准实型。将其他有界矩读数同时带入联合极限。

这里说明如何把极限中的特征值用于有限投影。设一列两端读数的固定高阶矩有界，其在每个联合极限中都满足 $\mathcal A_\infty h=\lambda h$。这里 $\mathcal A_\infty$ 取对侧给定完整本侧记录的条件平均，读数中心化。则在有限表上 $\|(\mathcal A-\lambda)h\|_2=o(1)$。否则把这个差也作为本侧记录带入。它的高阶矩由条件 Jensen 和去常数操作控制，二次配对时删边质量趋零。与差本身配对，极限为零，与二阶范数有下界矛盾。常数项由去常数操作单独消去。因此与 $\theta$ 有固定间隔的特征值可决定 $\Pi$ 的极限作用。

对一次谐波 $f\in\mathcal W$，$f^2$ 分解成常数、一次和二次谐波，分别对应去常数后特征值 $0,-1/2$ 及
$$
                   3/8\quad\text{或}\quad 1/3 .
$$
这由 [1835 式 (1)](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#negative) 及自伴性得出。给定完整本侧记录后的底旗标条件律与只给定本侧底方向后相同。故 $\Pi(f^2)$ 在极限中正好取二次部分。其平方范数在 $\mathcal W$ 的单位球面上有正下界。否则某个非零无迹自伴矩阵的方向二次型的平方在单位方向上仍是二次型。把矩阵对角化，限制在两个不同特征值的实坐标圆上，用两种符号消去交叉项，便要求非常值一次函数的平方在 $[0,1]$ 上是一次函数，矛盾。

若 $h$ 是垂直于 $\mathcal W$ 的负配对，则由 [1835 第 2 节](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#negative) 得
$$
     \mathbb E[h\mid\text{底旗标}]=0,\quad
     \mathbb E[h^2\mid\text{底旗标}]\text{ 在两端均为同一常数},
               \qquad \mathcal A_\infty(fh)=\tfrac14 fh .            \tag{5}
$$
最后一式先给定底旗标及完整本侧记录，余项 $h$ 在条件律上是负配对，对端条件均值乘 $-1/2$。再对对端底方向积分，$f$ 也乘 $-1/2$。故这类乘积落在阈值之下，正是只取 $\theta>1/4$ 的原因。

<a id="maximum"></a>

## 3　只取一个标量极大点

对每份有限画法，取投影分量在 $E$ 上的投影，由它们的 Gram 矩阵选择有效一次空间 $W\subset E$。具体做法是保留向量合成映射中奇异值超过一个固定小正数的左奇异子空间。阈值取在两种均匀模型的最小正奇异值以下。由 [1834 式 (3)](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#space) 和 [1837](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#main)，过任何收敛子列后其维数稳定为五或八，极限为 $\mathcal W$。一切单位向量结论可用同时带上有限多个向量的子列论证。由 [1841 第 2 节](1841_a_conditional_three_eighths_exponent_for_all_complex_drawings.md#discard)，至多分两张子表，每张中不同 $W$ 的单位向量间内积绝对值一致为 $o(1)$。

考虑公共四次式
$$
                    \Phi(w)=\tfrac14\|\Pi(w^2)\|^2,\quad w\in E ,
$$
以 $T$ 表示 $4\Phi$ 的对称四线性极化，$M$ 按 [1843](1843_mixed_quadratic_and_cubic_expansions_for_a_fourth_order_tensor.md#main) 定义。对任一单位 $f\in W$ 和单位 $h\in E\ominus W$，有
$$
 \begin{aligned}
       4\Phi(f)&\ge c_0>0,\\
       \partial_h\Phi(f)&=\langle\Pi(f^2),fh\rangle=o(1),\\
       \partial_h^2\Phi(f)&=2\|\Pi(fh)\|^2+
                                  \langle\Pi(f^2),h^2\rangle=o(1).
 \end{aligned}                                                       \tag{6}
$$
最后两式由 (5) 及第 2 节的投影论证。所有误差一致，否则带上违规方向取极限。$E$ 中单位向量的固定高阶矩一致有界。这里是环境二阶导数，限制在单位球面上还要减去 $4\Phi(f)$。

以下还允许先把 $E$ 限到某个子空间 $E'$，只要 $\operatorname{dist}(W,E')=o(1)$，距离指 $W$ 单位球到该空间的最大距离。用 $W$ 在 $E'$ 上的正交投影 $W'$。维数保持，(6) 对 $W'$ 及 $E'\ominus W'$ 仍成立。四线性型的算子范数由四阶矩一致控制。对每个单位 $f\in W'$，球面图
$$
                  h\mapsto\sqrt{1-\|h\|^2}\,f+h,\qquad
                               h\in E'\ominus W'
$$
上 $\Phi$ 在零处的 Hessian 至多 $-c_0 I/2$，在一个固定小球中至多 $-c_0 I/4$。在全部这样的闭球上取整体最大值。沿同一 $f$ 与中心比较，由 (6) 得极大点 $x$ 有 $\|h\|=o(1)$，所以在相应球面区域的内部。于是
$$
                  M'(x,x,x)=\gamma_x x,\qquad
                   \gamma_x=4\Phi(x)\ge c_0/2,                     \tag{7}
$$
$M'$ 是限制到 $E'$ 的型给出的映射。每个固定 $f$ 的切片给出余维至多七的球面切空间，在其上球面二阶导数有一致负上界。用图的微分与逆的统一界及极值处的驻点性即可。故 (7) 的导数满足 1843 的下界，例外维数至多七。这里不用区分一次空间内部的临界轨道，也不用每个方向有唯一代表。
<a id="split"></a>

## 4　只把中小分量留在四线性型中

先证任一正交子投影 $\Pi_0\preceq\Pi$ 给出的四线性型
$$
                       \langle\Pi_0(uv),\Pi_0(wz)\rangle
$$
满足 [1843 式 (1)](1843_mixed_quadratic_and_cubic_expansions_for_a_fourth_order_tensor.md#main)。把两侧标号按平均概率作一个空间。记 $C_{AB}$ 为 $(u,v)\mapsto\Pi_0((A^{1/2}u)(B^{1/2}v))$ 的张量算子。正算子 $C_{AB}C_{AB}^*$ 是核 $K_A K_B$ 在 $\Pi_0$ 上的压缩，其中
$$
                    K_A(s,t)=\sum_i a_i e_i(s)e_i(t)
$$
取 $A$ 的特征基和特征值。因 $E$ 的四阶矩界，先在 $t$ 积分再用三角不等式，$\|K_A\|_4\le C\|A\|_{\rm HS}$。故压缩的 Hilbert–Schmidt 范数至多 $C^2\|A\|_{\rm HS}\|B\|_{\rm HS}$。把两个压缩作迹配对即得加权界。平均三种配对仍保留这一界。对原算子取恒等权即给出 $\sum_j\lambda_j^2=O(D^2)$。

把 $\lambda_j>D^{(1+\sigma)/2}$ 的特征空间记为 $H_b$，相应映射记为 $C_b$。特征值小于 (2) 下端的平方和，按 $\dim H$ 至多 $D^{2-\sigma+o(1)}$。因此
$$
 \begin{aligned}
       \dim H_b&=O(D^{1-\sigma}),\\
       \|C_b\|_{\rm HS}^2=\sum_{j\in b}\lambda_j
                       &=O(D^{3/2-\sigma/2}),\\
       \|T_s\|_{\rm HS}^2&\le\sum_{j\notin b}\lambda_j^2
                         \le D^{2-\sigma+o(1)}.                     \tag{8}
 \end{aligned}
$$
这里 $T_s$ 是其余分量给出的对称四线性型。另把 $C_b$ 看成三线性型，第三个输入在 $H_b$。它有三位置的加权界，因为它是三个线性读数的乘积积分，$H$ 也有统一固定阶矩界。

固定 $0<\sigma'<\sigma$，记 $a=1/2-\sigma'/6$。取 $P$ 为 $u\mapsto T_s(u,\cdot,\cdot,\cdot)$ 的 Gram 算子特征值超过 $D^{3a}$ 的投影。由 (8)，其秩为 $O(D^{1/2-\sigma'/2})$。可以在每张子表中丢掉至多 $\exp(D^{1/2-\sigma'/2+o(1)})$ 项，让余下每个 $W$ 在 $P E$ 上的投影范数为 $o(1)$。确实，若投影范数大于固定 $\eta$，逐项选一个见证单位向量。把 $P E$ 的单位球用半径 $\eta/4$ 的球覆盖，每球内的见证与同一单位方向内积至少 $\eta/2$。两两内积一致趋零，使每球占用 $O_\eta(1)$，见 [1562 第 2 节](1562_removing_the_large_components_of_the_fourth_moment_operator.md#english)。令 $\eta$ 足够慢地趋零即可。

取 $E'=E\ominus P E$。按第 3 节对**完整的** $\Phi$ 在这个空间重新取极大点。这给出单项固定后的 $T_s$ 的平方费用 $O(D^{3a})$。大特征值部分仍在 (7) 内，下一步将它精确地改写。

<a id="lift"></a>

## 5　把最大分量作为未知量

下文所有输入都先限在 $E'$，暂略去限制记号。令 $B(u,v)=C_b(u\otimes v)$，用 $B_u^*$ 表示 $v\mapsto B(u,v)$ 的伴随。写 $M_s$ 为 $T_s$ 对应的向量值三线性映射。给定 (7) 的单位向量 $x$，另置
$$
                y=B(x,x),\quad \gamma=\gamma_x .
$$
它们有固定范数界。将 $(x,y,\gamma,1)$ 归一为一个单位向量，在扩充空间使用以下公共齐次三次方程，以 $(u,v,c,s)$ 表示各变量，
$$
 \begin{aligned}
          M_s(u,u,u)+sB_u^*v-sc u &=0,\\
                        s B(u,u)-s^2v &=0.                          \tag{9}
 \end{aligned}
$$
确实 $B_x^*B(x,x)$ 恰好是大分量的梯度贡献。扩充后的表仍有固定射影分离，因为 $x$ 与同张子表其他第一分量几乎正交，且归一因子有固定上下界。

在 $s=1$ 处先取微分 $dc=ds=0$ 并把 $du$ 限在第 3 节的负二阶导数子空间，$dv$ 任意。若第二个微分输出为 $e$，则 $dv=2B(x,du)-e$。代回第一项给出
$$
                 (3M'(x,x,\cdot)-\gamma I)\,du-B_x^* e .
$$
$B$ 双线性范数有界。因此两输出的范数和一致控制 $(du,dv)$ 的范数。这个输入子空间余维有常数界，归一后导数只乘有界且离零的标量，限制到整个扩充向量的垂直空间仍只需常数个例外方向。

(9) 极化后与输出测试配对的四线性型满足加权界。对含 $B$ 的项，给三位置加权界添一个有界标量读数即可。含 $s c u,s^2 v$ 的项只用恒等矩阵与标量读数。按 (8) 及对 $E'$ 的选取，完整系数与固定一个单位输入后的系数平方和分别至多
$$
                    O(D^{2-\sigma'}),\qquad O(D^{3a}).
$$
特别是固定标量位置后，剩下的 $B$ 全部系数也只花 $O(D^{3a})$。这正是把大特征值单列的作用。

于是可从 [1843 式 (5)](1843_mixed_quadratic_and_cubic_expansions_for_a_fourth_order_tensor.md#local) 直接开始。该式以后的证明只用公共齐次三次方程、上述系数界、固定射影分离及导数下界。空间维数至多 $O(D)$，各处用此上界即可。得到 (3) 中用 $\sigma'$ 的版本，丢弃量更小，令 $\sigma'$ 趋近 $\sigma$。域次数按不同嵌入给出不同精确画法，见 [1839](1839_one_short_list_of_cross_ratios_generates_each_coordinate_field.md#main)。

若有 $m^c$ 份，则对任何固定的充分小 $\sigma>0$，(2) 的和最终必大于 $D^{2-\sigma}$，否则沿反例子列已经可用 (3)。让 $\sigma$ 充分慢地趋零，按二进区间分组，只用 $O(\log D)$ 组。至少有一组平方和 $D^{2-o(1)}$。取子列使组中 $\log_D\lambda_j$ 趋于某个 $b\in[(2-\nu)/2,1/2]$。由总和上界，该组有 $D^{2-2b+o(1)}$ 个特征值，令 $\kappa=2-2b$ 即得 (4)。$\square$

<a id="signal"></a>

## 6　仍须在这段里读到每份画法

还有一个不需要 (2) 的结论。固定 $\sigma$ 如上，令 $P_m$ 是 (2) 中间段在 $H$ 上的谱投影。取任一子投影 $Q\preceq P_m$，允许依赖整张表，但对表项共用。仅假定
$$
                  \operatorname{tr}(Q(CC^*)^2)\le D^{2-\sigma+o(1)}.
                                                                    \tag{10}
$$
则有固定的 $\eta>0$，使除至多 (3) 那么多项外，每一项都满足
$$
           \max_{f\in W,\ \|f\|=1}\|(P_m-Q)\Pi(f^2)\|\ge\eta .       \tag{11}
$$
特别可取 $Q=0$。若取 $Q$ 为某个候选公共子空间，只要它按 (10) 计算的迹足够小，就不能用它逼近所有这些二次读数。

证明时将 $\Pi$ 换成 $\Pi'=\Pi-(P_m-Q)\Pi$。保留最大分量，仍按第 5 节处理。$Q$ 不必与 $CC^*$ 可交换，因为 $\|Q CC^* Q\|_{\rm HS}^2\le\operatorname{tr}(Q(CC^*)^2)$。因此 (8) 仍成立，先作第 4 节的输入压缩。只看违反 (11) 的项。在 (6) 中第一行至多损失 $\eta^2+o(1)$，第二、三行的误差至多 $O(\eta)+o(1)$，由四阶矩界和正交投影的收缩性得到。对 $W'$ 仍成立。于是球面图上固定小半径内的负二阶导数上界仍在，最大点距中心至多 $O(\eta)+o(1)$。先取 $\eta$ 小到保证最大值在内部，并使不同项的最大点仍固定分离。余下论证只要求固定分离，故完全相同。$\square$

本判据需要排除的是一段平方和的饱和。对 (1) 的每个固定读数作极限分类，不能单独完成这一步。即使得到子幂画法数，近似表的代数精确化与非零行列式的高度界也仍须另证。

---
<a id="english"></a>

# Quadratic readings in the positive spectrum reduce the drawing count to a band of eigenvalues without inverse power accuracy

## 1　A test defined on the graph

Use the critical graph, original marginals and centered self-adjoint block operator $\mathcal A$ of [Note 1834, Section 2](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#english). Write $L=\log m$ and $F_0=o(L)$ for the logarithmic loss. Take $\delta\to0,\ F_0/L=o(\delta)$ and let $E$ be the scalar negative spectral space at eigenvalues at most $-1/2+\delta$. Fix
$$
              1/4<\theta<1/3,\qquad \nu=\log_2(1/\theta),\qquad
                           D=\max\{\lceil L^2\rceil,\dim E\}.
$$
Let $H$ be the **positive** spectral space of the same operator at eigenvalues at least $\theta$, with orthogonal projection $\Pi$. Average the two marginal inner products and multiply fields separately on each side. Define
$$
        C:E\otimes E\longrightarrow H,\quad C(u\otimes v)=\Pi(uv),
             \qquad \lambda_j=\text{eigenvalues of } CC^*.          \tag{1}
$$
Count multiplicities over the reals. The $\lambda_j$ are squared singular values. The quantile bound of [Note 1634](1634_a_logarithmic_quantile_correction_for_the_singular_value_count.md#english) gives
$$
            D=L^{2+o(1)},\qquad \dim H\le D^{\nu+o(1)}.
$$
The proof extends to each fixed $\theta$ in our interval. Its recursion uses only a constant bound on $1/\theta$, as does the fixed moment bound. We will show $\sum_j\lambda_j^2=O(D^2)$.

**Theorem.** For any fixed $0<\sigma<2-\nu$, suppose
$$
       \boxed{\quad
        \sum_{D^{(2-\nu-\sigma)/2}\le\lambda_j\le D^{(1+\sigma)/2}}
                     \lambda_j^2\ \le\ D^{2-\sigma+o(1)}.\quad}     \tag{2}
$$
Then the number of exact complex projective drawings, the degree of each frame-normalized coordinate field and the number of comparison representatives needed for approximate drawings in [Note 1635](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#english) are all at most
$$
             \exp\big(D^{\,1/2-\sigma/6+o(1)}\big)
                            =\exp\big(L^{\,1-\sigma/3+o(1)}\big).   \tag{3}
$$
For real drawings alone take $1/4<\theta<3/8$ and also impose $\sigma\le1/2$.

The hypothesis (2) concerns the graph. **The known $o(1)$ projection error suffices for the drawings.** We obtain exact solutions of auxiliary cubic equations in a common scalar space. We do not turn approximate incidences into exact ones.

Unconditionally, if some sequence has at least $m^c$ separated complex drawings for fixed $c>0$, then along a subsequence there exists $1\le\kappa\le\nu$ with
$$
          D^{\kappa+o(1)}\ \text{eigenvalues}\quad
                         \lambda_j=D^{1-\kappa/2+o(1)} .            \tag{4}
$$
For each corresponding unit eigenvector $b_j\in H$ and any orthonormal basis $(e_i)$ of $E$ we have
$$
                \sum_{i,l}|\operatorname{av} b_j e_i e_l|^2=\lambda_j .
$$
The constant bound of [Note 1842, (13)](1842_quadratic_variance_at_sharp_pairing_and_a_finite_spectral_window.md#english) in exact sharp laws still has a dimension-dependent error on the finite graphs and does not exclude (4).

## 2　The strict gap separating second harmonics from mixed products

In the real or complex uniform flag limit of a drawing let $\mathcal W$ be its scalar space of first harmonics,
$$
                (\operatorname{tr} A X,\operatorname{tr} A Y)
$$
with point and normal projections $X,Y$ and traceless self-adjoint $A$ over the appropriate field. Its dimension is five or eight. For real type choose unitary coordinates identifying the standard real form. Carry other records with bounded moments along to joint limits.

We specify the passage from limit eigenvalues to finite projections. Suppose a sequence of centered pairs $h$ with uniformly bounded fixed high moments satisfies $\mathcal A_\infty h=\lambda h$ in every joint limit, where $\mathcal A_\infty$ averages the opposite side given the full record on the current side. Then $\|(\mathcal A-\lambda)h\|_2=o(1)$ on the finite tables. Otherwise include this difference in the records. Its high moments are bounded by conditional Jensen and centering. Removed edges have vanishing effect on the second order pairings. Testing against the difference itself gives limit zero, a contradiction to a positive lower bound on its second norm. Constant terms are killed by centering. Thus eigenvalues separated from $\theta$ by a fixed gap determine the limiting action of $\Pi$.

For $f\in\mathcal W$ the square $f^2$ splits into its constant part and the first and second harmonics, corresponding after centering the operator to $0,-1/2$ and
$$
                            3/8\quad\text{or}\quad1/3
$$
by [Note 1835, (1)](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#english) and self-adjointness. Given the complete record on one side, the opposite base direction has the same law as given just the base direction on that side. Thus $\Pi(f^2)$ selects precisely the degree-two harmonic component in the limit. Its squared norm has a positive lower bound on the unit sphere of $\mathcal W$. Otherwise the square of a nonzero traceless direction form agrees on unit vectors with another quadratic form. Diagonalize the matrix and restrict to the real coordinate circle of two distinct eigenvalues. Testing both signs removes the cross term, forcing the square of a nonconstant affine function on $[0,1]$ to be affine.

For a negative pair $h$ perpendicular to $\mathcal W$, [Note 1835, Section 2](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#english) gives
$$
 \mathbb E[h\mid\text{base flags}]=0,\quad
 \mathbb E[h^2\mid\text{base flags}]\text{ is the same constant on both sides},
             \qquad \mathcal A_\infty(fh)=\tfrac14 fh .              \tag{5}
$$
For the last identity first condition on the base flags and the full current record. The residual $h$ has negative pairing in the conditional law and introduces the factor $-1/2$. Then average the opposite base direction to get another factor $-1/2$ for $f$. Thus these products fall below the threshold. This is the use of $\theta>1/4$.

## 3　One scalar maximum

For each finite drawing project the entries of its centered projections onto $E$ and select the effective first space $W\subset E$ by their Gram matrix. More precisely keep the left singular space of the synthesis map at singular values above a small fixed threshold below the smallest positive singular values of both uniform models. By [Note 1834, (3)](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#english) and [Note 1837](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#english) the dimension stabilizes at five or eight on any convergent subsequence and the limit is $\mathcal W$. Uniform statements about unit vectors follow by carrying finitely many chosen vectors into a joint limit. By [Note 1841, Section 2](1841_a_conditional_three_eighths_exponent_for_all_complex_drawings.md#english) at most two sublists suffice for the inner products between unit vectors of distinct spaces $W$ to be uniformly $o(1)$ within each sublist.

Use the common quartic
$$
                         \Phi(w)=\tfrac14\|\Pi(w^2)\|^2,\quad w\in E ,
$$
with $T$ the symmetric polarization of $4\Phi$ and $M$ as in [Note 1843](1843_mixed_quadratic_and_cubic_expansions_for_a_fourth_order_tensor.md#english). For unit $f\in W$ and unit $h\in E\ominus W$ we have
$$
 \begin{aligned}
       4\Phi(f)&\ge c_0>0,\\
       \partial_h\Phi(f)&=\langle\Pi(f^2),fh\rangle=o(1),\\
       \partial_h^2\Phi(f)&=2\|\Pi(fh)\|^2+
                                  \langle\Pi(f^2),h^2\rangle=o(1).
 \end{aligned}                                                       \tag{6}
$$
The last two lines follow from (5) and the projection argument of Section 2. The errors are uniform by taking any violating directions into a limit. All fixed high moments of unit vectors of $E$ are uniformly bounded. The second derivative in (6) is ambient. On the unit sphere one subtracts $4\Phi(f)$.

Allow a preliminary restriction to a subspace $E'$ with $\operatorname{dist}(W,E')=o(1)$, meaning the maximum distance of the unit ball of $W$ to $E'$. Replace $W$ by its projection $W'$ to $E'$. Its dimension is unchanged and (6) persists for $W'$ and $E'\ominus W'$. The operator norm of the four-linear form is uniformly bounded by fourth moments. For every unit $f\in W'$ use the spherical chart
$$
               h\mapsto\sqrt{1-\|h\|^2}\,f+h,\qquad h\in E'\ominus W'.
$$
The Hessian of $\Phi$ at zero is at most $-c_0 I/2$, and at most $-c_0 I/4$ in a small fixed ball. Maximize over the union of these closed balls in the sphere. Comparison with the center for the same $f$ gives $\|h\|=o(1)$ by (6), placing the maximum $x$ in the interior of this region. Consequently
$$
                M'(x,x,x)=\gamma_x x,\qquad
                     \gamma_x=4\Phi(x)\ge c_0/2,                    \tag{7}
$$
where $M'$ is obtained by restriction to $E'$. The slice at fixed $f$ gives a subspace of codimension at most seven in the spherical tangent space, with uniform negative upper bound on the spherical second derivative. This uses the uniform bounds on the chart differential and its inverse and stationarity at the maximum. Thus the derivative hypothesis of Note 1843 holds with at most seven exceptions. There is no need to distinguish critical orbits within the first space or to have uniqueness in every direction.

## 4　Leaving only the smaller components in the four-linear form

For every orthogonal subprojection $\Pi_0\preceq\Pi$ the form
$$
                     \langle\Pi_0(uv),\Pi_0(wz)\rangle
$$
satisfies [Note 1843, (1)](1843_mixed_quadratic_and_cubic_expansions_for_a_fourth_order_tensor.md#english). Use the union of the two label spaces with their average probability. Let $C_{AB}$ denote the tensor operator for $(u,v)\mapsto\Pi_0((A^{1/2}u)(B^{1/2}v))$. The positive operator $C_{AB}C_{AB}^*$ is the compression by $\Pi_0$ of the kernel $K_A K_B$, with
$$
                   K_A(s,t)=\sum_i a_i e_i(s)e_i(t)
$$
using an eigenbasis of $A$. Integrating first in $t$ and using the triangle inequality with the fourth moment bound on $E$ gives $\|K_A\|_4\le C\|A\|_{\rm HS}$. Thus the Hilbert–Schmidt norm of the compression is at most $C^2\|A\|_{\rm HS}\|B\|_{\rm HS}$. Pair two compressions by trace to get the weighted bound. Averaging the three pairings preserves this bound. Taking identity weights for the original operator gives $\sum_j\lambda_j^2=O(D^2)$.

Let $H_b$ be the eigenspace at $\lambda_j>D^{(1+\sigma)/2}$ and $C_b$ the corresponding output of $C$. Eigenvalues below the lower threshold of (2) have squared sum at most $D^{2-\sigma+o(1)}$ by the dimension of $H$. Thus
$$
 \begin{aligned}
       \dim H_b&=O(D^{1-\sigma}),\\
       \|C_b\|_{\rm HS}^2=\sum_{j\in b}\lambda_j
                       &=O(D^{3/2-\sigma/2}),\\
       \|T_s\|_{\rm HS}^2&\le\sum_{j\notin b}\lambda_j^2
                         \le D^{2-\sigma+o(1)}.                     \tag{8}
 \end{aligned}
$$
Here $T_s$ is the symmetric four-linear form from the remaining components. Regard $C_b$ also as a trilinear form with third input in $H_b$. It satisfies the three-slot weighted estimate as an integral of a product of three linear readings, since $H$ has bounded fixed moments too.

Fix $0<\sigma'<\sigma$ and write $a=1/2-\sigma'/6$. Let $P$ project on eigenvalues above $D^{3a}$ of the Gram operator of $u\mapsto T_s(u,\cdot,\cdot,\cdot)$. By (8) this costs rank $O(D^{1/2-\sigma'/2})$. In each sublist discard at most $\exp(D^{1/2-\sigma'/2+o(1)})$ entries to ensure every remaining $W$ has projection norm $o(1)$ on $P E$. Indeed for projection norm above a fixed $\eta$ take a unit witness per entry. Cover the unit ball of $P E$ by balls of radius $\eta/4$. The witnesses for each ball have inner products at least $\eta/2$ with one unit direction. Uniformly vanishing pairwise inner products give occupancy $O_\eta(1)$ as in [Note 1562, Section 2](1562_removing_the_large_components_of_the_fourth_moment_operator.md#english). Let $\eta$ tend to zero sufficiently slowly.

Take $E'=E\ominus P E$. Apply Section 3 to maximize the **full** $\Phi$ afresh on this space. Fixing one unit argument of the restricted $T_s$ now costs $O(D^{3a})$ in squared norm. The large eigenvalue terms are still present in (7).

## 5　Making the largest components separate unknowns

Restrict all inputs to $E'$ and omit the restriction notation. Put $B(u,v)=C_b(u\otimes v)$ and let $B_u^*$ be the adjoint of $v\mapsto B(u,v)$. Let $M_s$ be the vector-valued trilinear map associated with $T_s$. For each unit vector $x$ in (7) put
$$
                         y=B(x,x),\quad\gamma=\gamma_x .
$$
Both are bounded. Normalize $(x,y,\gamma,1)$ to a unit vector and in the enlarged space use the common homogeneous cubic equations with variables $(u,v,c,s)$
$$
 \begin{aligned}
          M_s(u,u,u)+sB_u^*v-sc u &=0,\\
                        s B(u,u)-s^2v &=0.                          \tag{9}
 \end{aligned}
$$
Indeed $B_x^*B(x,x)$ is the gradient contribution of the large components. The list still has fixed projective separation since the first blocks in a sublist are nearly orthogonal and normalization factors are bounded above and away from zero.

At $s=1$ first impose $dc=ds=0$ and restrict $du$ to the negative second derivative space of Section 3, with arbitrary $dv$. If the second differential output is $e$, then $dv=2B(x,du)-e$. The first differential output becomes
$$
                 (3M'(x,x,\cdot)-\gamma I)\,du-B_x^*e .
$$
The bilinear norm of $B$ is bounded. Thus the output norms control the input norm uniformly on a subspace of bounded codimension. Normalization multiplies the derivative by a scalar bounded above and away from zero. Restriction to the orthogonal complement of the whole augmented vector still permits only boundedly many exceptions.

Polarize (9) and pair with an output test. The resulting four-linear form has the weighted bound. For terms with $B$ append a bounded scalar reading to its three-slot inequality. The $s c u,s^2v$ terms use only an identity matrix and scalar readings. By (8) and the choice of $E'$ the complete coefficients and those after one fixed unit input have squared sums at most
$$
                     O(D^{2-\sigma'}),\qquad O(D^{3a})
$$
respectively. In particular fixing a scalar slot leaves the whole $B$ at squared cost $O(D^{3a})$. This is the benefit of separating the large eigenvalues.

Start directly at [Note 1843, (5)](1843_mixed_quadratic_and_cubic_expansions_for_a_fourth_order_tensor.md#english). From that line on the argument uses only common homogeneous cubic equations, the stated coefficient bounds, fixed projective separation and the derivative bound. The dimension is $O(D)$ and one may use that upper bound throughout. This gives (3) with $\sigma'$ in place of $\sigma$. The discarded list is smaller. Let $\sigma'$ approach $\sigma$. The field bound uses distinct drawings for distinct embeddings as in [Note 1839](1839_one_short_list_of_cross_ratios_generates_each_coordinate_field.md#english).

Finally, given at least $m^c$ drawings, for every sufficiently small fixed $\sigma>0$ the sum in (2) must eventually exceed $D^{2-\sigma}$ or (3) would hold on a subsequence. Let $\sigma$ tend to zero sufficiently slowly. Among the $O(\log D)$ dyadic bins in this range one has squared sum $D^{2-o(1)}$. Pass to a subsequence on which $\log_D\lambda_j$ in this bin tends to $b\in[(2-\nu)/2,1/2]$. By the total bound the bin has $D^{2-2b+o(1)}$ entries. Take $\kappa=2-2b$ for (4). $\square$

## 6　The band must also see the individual drawings

There is a conclusion without (2). Fix $\sigma$ as above and let $P_m$ be the spectral projection in $H$ for the middle band in (2). Take any subprojection $Q\preceq P_m$ common to all entries, allowed to depend on the entire list. Assume only
$$
                    \operatorname{tr}(Q(CC^*)^2)\le D^{2-\sigma+o(1)} .
                                                                    \tag{10}
$$
There exists a fixed $\eta>0$ such that, except for at most the count in (3), every entry satisfies
$$
           \max_{f\in W,\ \|f\|=1}\|(P_m-Q)\Pi(f^2)\|\ge\eta .       \tag{11}
$$
In particular one may take $Q=0$. A common subspace of sufficiently small trace cost in (10) cannot approximate all these quadratic readings.

Replace $\Pi$ by $\Pi'=\Pi-(P_m-Q)\Pi$. Keep the largest components and use Section 5 on them. The projection $Q$ need not commute with $CC^*$ since $\|Q CC^* Q\|_{\rm HS}^2\le\operatorname{tr}(Q(CC^*)^2)$. Thus (8) remains true. Perform the input compression of Section 4. Consider only entries violating (11). The first line of (6) loses at most $\eta^2+o(1)$ and the errors in the last two lines are at most $O(\eta)+o(1)$ by fourth moments and contractivity of projections. This persists for $W'$. The negative second derivative bound on the spherical charts still holds on a fixed small ball and the maxima are within $O(\eta)+o(1)$ of their centers. Choose $\eta$ small enough to put the maxima in the interior and preserve fixed separation. Only fixed separation is needed in the rest of the proof. $\square$

The remaining test concerns saturation of a squared sum in an intermediate band. Classification of fixed readings alone does not bound this sum. Even a subpower count would leave the separate problems of algebraic exactification of approximate tables and height bounds for nonzero determinants.
