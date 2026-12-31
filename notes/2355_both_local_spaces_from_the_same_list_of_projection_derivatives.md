# 2355　每端只有少数方向时，用同一组投影导数近似表示两端

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2352](2352_recovering_a_finite_cloud_by_differentiating_a_projection.md) · [2353](2353_differentials_between_two_error_thresholds.md) · [2354](2354_integrating_residual_differentials_on_a_cell.md) · [有限核验](../experiments/handbook_20261223/projected_roots_exterior_products_and_weighted_peeling.py)

<a id="main"></a>

<a id="s1"></a>

## 1　两端先分别计算

给一列各有至多 $m^C$ 面旗的二部图，每面旗 $e$ 带 $w_e\in\mathbb R^M$，坐标模至多 $m^C$。$M,d,C$ 固定。对任一端点 $p$，有 $M\times d$ 矩阵 $P_p$ 和关联参数 $t_{pe}\in\mathbb R^d$，各项模至多 $m^C$，满足
$$
                 \|w_e-P_p t_{pe}\|_\infty\le e^{-m^\rho}.          \tag{1}
$$
两端可以用不同的矩阵和参数。取
$$
                 0<\lambda<\mu<\gamma_0<\gamma_1<\gamma_2<\rho,
        \qquad 0<\alpha<\min(\mu,\gamma_0-\mu).
$$
令 $S=\lfloor m^\alpha\rfloor$。假定这一批旗共用 [2352](2352_recovering_a_finite_cloud_by_differentiating_a_projection.md#s1) 的同一种 $R$ 和 $U$，即 $u_e=Uw_e\in\mathbb R^r$，且
$$
                       \|w_e-R(u_e)\|_\infty\le e^{-m^\mu/2}.
$$
使用该篇的次数、系数及分母界。取这批旗上的 [2353](2353_differentials_between_two_error_thresholds.md#s1) 超滤子。

**结论。** 有共同有理矩阵 $J(u)$，$M$ 行，
$$
                      D=\binom{r+d}{d}
$$
列，次数 $O(S)$。其分子分母的对数一范数及实际分母倒数的正对数至多 $m^{\gamma_2+o(1)}$。在超滤子的一个成员上，每端每旗可取 $D\times d$ 矩阵 $a_{pe}$，各项模至多一。写
$$
                          A_{pe}=J(u_e)a_{pe} .
$$
可将每个端点的这些旗分成至多 $O(1)S^{c_d}$ 片，满足

* 同片的 $A_{pe}$ 两两相差至多 $e^{-m^\xi}$；
* 每项 $A_{pe}$ 的模至多二，且有系数模至多 $2m^C+2$ 的列 $c_{pe}$ 使 $\|w_e-A_{pe}c_{pe}\|_\infty\le e^{-m^\xi}$。

这里某个固定 $\xi>\lambda$ 即可，矩阵距离用逐项最大值。$c_d$ 与 $r,M$ 无关。下面 $[\,\,]$ 表示取 [2353](2353_differentials_between_two_error_thresholds.md#s1) 的剩余类。

<a id="s2"></a>

## 2　按当前端点给系数

先选一侧，取 $z=t_{pe}$，给 [2353](2353_differentials_between_two_error_thresholds.md#s1) 的系数使用端点索引 $p$。只用一个变量组，次数预算 $S$，精度参数 $(\lambda,\gamma_0)$。写 $w^*=P_p t$。实际输入改动至多 (1) 的量，故 $R(Uw^*)$ 的分母仍有原下界的一半，所有这些式子都在预算内。于是
$$
                              [w^*]=[R(Uw^*)].
$$
取 $\Omega^\vee$ 的一组基作为导子。在 $F^M$ 内，由 $[w^*]$ 和各个导子词作用所得的向量组成的张成维数至多 $d$。确实 $P_p$ 是常数矩阵，各项导数仍在其列空间中。按词长依次加入，一旦相邻两次张成相同，就因乘积法则而稳定。因此取长度至多 $d$ 的词已足够。

从这些列中取基再按一组行坐标归一。这里可以使归一化矩阵 $A$ 有模至多一的实际代表。先取所选基列的适中代表，在实际表上取绝对值最大的满列阶子式。超滤子固定一种行号。因至少一个基子式的值不可忽略，所取行子式的逆在允许预算内。右乘该方阵之逆后各项模至多一。维数为零也允许。补零到 $d$ 列。因原列空间在各导子下封闭，且所选行归一成单位阵，按 [2347](2347_differentiating_on_a_finite_table_with_two_fixed_endpoints.md#s4) 的计算，每个导子作用在 $[A]$ 上都为零。因此 $d[A]=0$，这里的 $d$ 表示微分。

由 [2354](2354_integrating_residual_differentials_on_a_cell.md#s1) 取 $W=A$，不附加任何 $P$ 项，原参数直接取 $t$。每个端点只须 $O(1)S^{c_d}$ 片即可让归一矩阵在片内的变化可忽略。同时 $[w^*]$ 在其列空间内，乘法系数可以直接取 $w^*$ 在所选行上的值，余项补零。

<a id="s3"></a>

## 3　把按端点选的基表示在同一个表中

令 $J_0(u)$ 的列为
$$
                    \partial^\nu R(u),\qquad |\nu|\le d .
$$
断言有允许表达式排成的 $D\times d$ 矩阵 $a^*$，使 $J_0(Uw^*)a^*$ 是 $[A]$ 的一个代表。各乘积项未必适中。

为证，沿每个用于取基的词从里到外，用 [2353](2353_differentials_between_two_error_thresholds.md#s4) 在列 $R(Uw^*)$ 上依次取实际代表。每步只处理当前 $M$ 个函数，任一坐标的实际表达式在下一步按整体求导。第 $j$ 步结束时，整列是 $|\nu|\le j$ 的各 $\partial^\nu R(Uw^*)$ 的线性组合，系数为允许表达式。起初显然，每次按上一步选出的方向向量求导，对原系数求导，或经 $Uw^*$ 按链式法则多求一次偏导。选基后再乘第 2 节的归一矩阵，也只需允许表达式。于是断言成立。这一步对真实有理式求导，未在 $F$ 里逐项拆开很大的乘积。

$a^*$ 各项模至多 $\exp(m^{\gamma_0+o(1)})$。将 $J_0(Uw^*)$ 换成 $J_0(u_e)$，误差乘上这些系数后仍可忽略。因为 (1) 的 $\rho>\gamma_0$，而涉及的全部固定阶导数只需 $\exp(m^{\gamma_0+o(1)})$ 的上界。取
$$
            J(u)=\exp(m^{\gamma_1})J_0(u),\qquad
                        a_{pe}=\exp(-m^{\gamma_1}) a^* .
$$
故 $a_{pe}$ 各项模至多一，$J$ 满足所述预算。$A_{pe}$ 与先前的 $A$ 相差可忽略量，$A_{pe}$ 的实际数值允许逐旗变化。

在另一侧另作一次相同构造，仍使用同一超滤子。原 $U,R$ 以及最后的 $J$ 完全相同。把两端有限多个估计限制到共同成员，统一选一个略小的 $\xi>\lambda$，即得所需结果。
