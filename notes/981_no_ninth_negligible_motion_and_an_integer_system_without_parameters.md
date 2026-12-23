# 981　临界表没有第九个可忽略运动，消元后不再需要实参数

2026-12-23 · [正则方基](967_a_regular_incidence_basis_with_subpower_many_free_seed_coordinates.md#main) · [运动](971_eight_tangent_directions_under_an_absolutely_continuous_flag_limit.md#normalize) · [无参数消元](975_eliminating_the_extra_real_parameter_in_all_diffuse_limits.md#limit) · [无原子观察图](980_a_diffuse_affine_chart_for_critical_finite_incidence_tables.md#main) · [English proof](#english)

<a id="main"></a>

## 1　早期表的结论

使用 975 第 1 节的早期表，已在比较密度时完成一次选取。此处没有关于任何极限分布的附加假设。用 $\mathcal J$ 记全部保留早期关联在点、线两侧的联合微分，$A=(2n/\omega)^{1+\log\log(4n)}$。

**定理 1。** 若平面弱网不存在任何固定幂次的 $O(R^{3/2-\xi})$ 改进，则在 975 所给表上
$$
           \sigma_8(\mathcal J)=A^{-\omega(1)},\qquad
           \sigma_9(\mathcal J)\ge A^{-O(1)} .                     \tag{1}
$$
从小到大计入核的重数，第一式也允许为零。固定 759 的四个标架点后，无需再指定第五点的任一分量。给定任意固定 $\epsilon>0$，有 $s_0\le m^\epsilon$ 个共同种子点，消元后留下
$$
             r=2s_0-8,\qquad
             P_j(z_1,\ldots,z_r)=0\quad (1\le j\le r),             \tag{2}
$$
其中 $P_j$ 是整系数多项式，次数、系数绝对值及每式实际用到的变量数有只依赖 $\epsilon$ 的上界。所取根正则，其雅可比逆有幂界。每个归一化位置由这些根经同样有界复杂度的整系数有理式给出。已选的 $2n-8$ 条不同关联精确成立，全部其余早期关联残差至多 $A^{O_\epsilon(1)}\tau$。在这个精确方基解上，晚期三点行列式的符号、个数及尺度分离保留 967 第 4 节的结论。

**证明。** 若第九项无此下界，就取沿其可忽略的一条子列。975 的临界表满足 976 的条件。由 980，进一步子列有正比例关联、两侧有界的可用换图和无原子极限，且极限有三维密度。每一步用的仿射齐次矩阵、逆及坐标归一化因子均有双向所需幂界。可先对偶，最后再对偶回来。这些穿插只在选出的关联上用于取极限，在全表传播时使用原图。按 975 第 2 节及 971，得到第九项的幂次下界，矛盾。

前八项也可直接由 759 的标架估计得到。八维射影变化空间在四点上的求值有幂界逆，每个变化在近似关联上给出原关联残差乘幂界因子。取单位系数的射影变化，输出范数至少 $A^{-O(1)}$，故全部八个方向的比值可忽略。由极小极大原理得 (1)。

975 定理 1 的其余证明只需上述八维界。在四点固定空间取首次生成方程，再在种子坐标上取最大子式，按 967 清分母及解正则方阵，得 (2)。由 975 第 3 节，所取根的每个分量及各恢复坐标均为实代数数。$\square$

<a id="remaining"></a>

## 2　原题仍然缺的量

这里只在**标架归一化后**作代数性断言。原坐标不因射影刚性自动成为代数数。另一限制是所选方基严格小于全部早期关联集，未入基的关联只有误差界。

方程数 $r$ 仍能随输入增长。仅把次数均有上界的正则方阵交给逐式消元，所得根的代数次数可以随 $r$ 指数增长。例子是从 $2z_1-1=0$ 开始令 $z_{j+1}^2= z_j$，取正根。最后一个数的倒数是 $2^{1/2^{r-1}}$，由 Eisenstein 判别取素数二，次数为 $2^{r-1}$。雅可比逆在无穷范数下甚至有一致界，因为逐次除以 $2z_{j+1}\ge\sqrt2$。反向递推 $z_{j+1}=z_j^2$ 又能用良好条件生成极小非零数。因此不能从 (2) 直接套用 952 的低次数逼近排除。仍需使用方基外的大量关联或更强的结构。此处没有得到平面弱网幂次改进，也没有给出手册第 2 问的紧阶。

<a id="english"></a>

## English proof

In the early table selected in 975, the first eight singular values of the joint incidence differential are negligible, and the ninth has a reciprocal power lower bound. Otherwise pass to a subsequence on which the ninth is negligible. Theorem 980 supplies an admissible chart on a positive fraction of the flags with a diffuse limit on both sides. The limit has a density by 974. Apply the argument of 975 and 971 in that chart, returning to the original chart for propagation. This gives the contradiction. The eight projective motions are controlled directly by the frame of 759 and the negligible original residuals.

Now apply the generation and elimination of 967 with only the four frame points fixed. This gives (2), an integer system with no real parameters, a regular algebraic root and the same power control on the inverse and on reconstruction errors. The $2n-8$ basis incidences hold exactly, while the other early incidences retain the residual estimate. The late determinant conclusions are unchanged. The number of variables may still grow. Iterating square roots from $1/2$ yields exponential algebraic degree with bounded inverse Jacobian, and repeated squaring gives tiny nonzero values. This result does not settle the weak-net exponent.
