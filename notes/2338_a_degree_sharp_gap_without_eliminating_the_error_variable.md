# 2338　不消去误差变量，正下确界的次数代价只取参数个数次方

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2314](2314_a_gap_for_parametric_linear_feasibility_with_unbounded_parameters.md) · [2318](2318_growing_shared_parameter_lists_for_two_coordinate_predictions.md) · [有限核验](../experiments/handbook_20261223/contact_elimination_limiting_bases_and_tuple_profiles.py)

<a id="main"></a>

<a id="s1"></a>

## 1　一个有正确次数幂的界

给 $r\ge0$ 个无界实变量 $x$ 和 $t\in[0,1]$。任给有限批整多项式的符号条件，允许任意布尔运算，关于 $x$ 的总次数至多 $D\ge1$，关于 $t$ 的次数任意，各整多项式的系数一范数至多 $e^H$，$H\ge1$。若所得集合非空，其上 $t$ 的下确界 $t_*$ 为正，则有绝对常数 $C$ 使
$$
                   \boxed{\quad
          \ln(1/t_*)\le (CD)^r\,C(H+1+r\ln(2D)).
                             \quad}                               \tag{1}
$$
也允许只取某个完整符号条件的一支连通分支。次数代价不按 $t$ 的次数增加，不计式子数。$H$ 计的是一范数的对数。若只给单个系数的对数上界，应把单项式数的对数算入。

[2314](2314_a_gap_for_parametric_linear_feasibility_with_unbounded_parameters.md#s1) 在最后改写所有变量的单项式。这里把 $t$ 作为参数保留。在固定 $t$ 的截面上找一个只有 $x$ 要满足驻点条件的接触，再用一次齐次矩阵消元。还要避免对可能很多的活跃罚项按条数求和。

<a id="s2"></a>

## 2　从正下确界到一次接触

对有限个符号条件分别处理，只须取一份下确界为 $t_*$ 的。把等式列成两个弱不等式。照 [2314 第 3 节](2314_a_gap_for_parametric_linear_feasibility_with_unbounded_parameters.md#s3)，每个严格不等式 $g>0$ 暂换成 $g\ge\delta$，给各参数加 $1\pm\delta x_i\ge0$，$\delta>0$。设新表为 $p_i(x,t,\delta)\ge0$。所得紧集在小 $\delta$ 时非空，最小值 $t_\delta$ 趋于 $t_*$。保留 $0\le t\le1$。

给每一条一份 $1<\omega_i<2$，要求这些实数在 $\mathbb Q(t_*)$ 上代数独立。取 $n=2D+2$。对固定小 $\delta$ 和小正数 $\epsilon$，记
$$
        \Phi(x,t)=\sum_i\omega_i\min(0,p_i)^2+
                                  \epsilon^2\sum_{a=1}^r x_a^n .
$$
在 $0\le t\le1$ 及 $\Phi\le\epsilon$ 中最小化 $t$。当 $\epsilon$ 足够小时原紧集中一个最优点满足这个条件。参数由截断盒的负部罚项一致控制，极限点都在原紧集内。故最小值 $t_{\delta,\epsilon}$ 趋于 $t_\delta>0$。

在最优点有 $\Phi=\epsilon$。否则可以固定 $x$ 略降 $t$。而且在这个 $t$ 上不能有更小的 $\Phi$，故关于 $x$ 的各偏导都为零。若只取一个连通分支，像 [2318 第 2 节](2318_growing_shared_parameter_lists_for_two_coordinate_predictions.md#s2) 那样在 $(x,t)$ 中取隔开所需紧分支并的紧邻域。可在条带 $0\le t\le1$ 内取相对邻域。其相对边界的负部平方和有正下界，取小 $\epsilon$ 后最优点在相对内部，以上两条局部条件仍成立。

先对每个 $\delta$ 取 $\epsilon\downarrow0$ 的子列，再取 $\delta\downarrow0$ 的子列，使严格负的集合 $I$ 全部相同。记
$$
                    G=\sum_{i\in I}\omega_i p_i^2 .
$$
接触点处所需方程为
$$
   n\epsilon^2 x_a^{n-1}+\partial_aG=0\quad(1\le a\le r),\qquad
             nG-\sum_a x_a\partial_aG-n\epsilon=0 .                \tag{2}
$$
最后一条由取值方程减去梯度的 Euler 组合得到。平方负部在零处可微。

<a id="s3"></a>

## 3　消元只用 $x$ 这一组

加 $x_0$ 齐次化。前 $r$ 条取次数 $n-1$，末条取 $n-2=2D$。把它们乘遍补到
$$
             k=r(n-2)+(n-3)+1=(r+1)(n-2)
$$
次的单项式。行按 $r+1$ 个变量次数 $k$ 的单项式编号，数目为
$$
              N=\binom{k+r}{r}\le(CD)^r ,
$$
$r=0$ 时 $N=1$。每一行的单项式或被 $x_0^{n-2}$ 整除，或被某个 $x_a^{n-1}$ 整除。否则其总次数至多 $(n-3)+r(n-2)=k-1$。任选一种整除，取对应方程乘上商，给这一行配一列。

由 (2) 看 $\epsilon$ 的最高次，选出的 $N$ 列各自只有所配行有这个最高次项，其系数为 $n$ 或 $-n$。所以行列式 $A(\epsilon,\delta,\omega,t)$ 是非零整多项式。在接触点按 $(1,x)$ 求值给出非零湮灭行，故行列式为零。提去 $\epsilon$ 公共幂再置零，随后对 $\delta$ 同样操作，所得非零多项式 $A_0(\omega,t)$ 在所选 $\omega,t_*$ 处为零。提取操作合法，因为内层每次有固定的 $\delta$，外层再取同一个多项式的极限。

<a id="s4"></a>

## 4　给每条罚项单独一个权重

每个矩阵元素关于整列 $\omega$ 至多一次。固定元素中的常数项或某一权重的系数，作为其余变量上的多项式，一范数至多 $\exp(C(H+1+\ln(2D)))$。按 (2) 的次数算，Euler 算子对单项式只乘总次数。对行列式中一个**固定的权重单项式**，选定排列后，各因子分配权重有至多 $(N+1)^N$ 种，因为给定单项式只含至多 $N$ 个不同权重。不存在 $\# I$ 的代价。因此取出任何一个权重系数，对数一范数至多
$$
                    CN(H+1+\ln(2D)+\ln(2N)).
$$
对 $r=0$ 可直接用一元整式的非零根界，或在 (2) 末行除去整个 $n$ 因子。由 $\omega$ 在 $\mathbb Q(t_*)$ 上的代数独立性，$A_0$ 的每个权重系数在 $t_*$ 处都为零。选一个非零的系数多项式，去掉 $t$ 的公共幂，按常数项模至少一得 (1)。

<a id="s5"></a>

## 5　幂次不能再减

令 $r\ge1$，取整数 $h\ge1$，列
$$
      2^h x_1=1,\quad x_{i+1}=x_i^D\ (1\le i<r),\qquad t=x_r^D .
$$
系数对数一范数为 $O(h+1)$，正下确界正是 $2^{-hD^r}$。故固定 $r$ 时 (1) 中 $D$ 的幂次已经不能减小。这里的例子只说消元，未要求对应实际的几何关联表。
