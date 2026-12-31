# 2418　两端的插值次数一起增长，极小奇异值至多有两个次数平方的乘积

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1832](1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md) · [2358](2358_numerical_nullity_for_fixed_size_endpoint_systems.md) · [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md) · [2417](2417_weighted_seed_cost_for_growing_thresholds_on_secant_graphs.md) · [有限核验](../experiments/handbook_20261223/two_thresholds_contact_jets_and_implicit_derivatives.py)

<a id="main"></a>

<a id="s1"></a>

## 1　先容许每个顶点使用不同的系数

取 [2417](2417_weighted_seed_cost_for_growing_thresholds_on_secant_graphs.md#s1) 的双向割线图，每个左顶点有 $k$ 个未知分量，每个右顶点有 $l$ 个。每面旗 $f=p i$ 给出一条实方程
$$
                     (Dz)_f=a_{pf}z_p-b_{if}z_i .
$$
端点行的范数至多为 $B\ge2$，左端任取 $k$ 条、右端任取 $l$ 条所成方阵的逆范数至多为 $B$。设 $\ln B\le m^{\beta+o(1)}$，$0\le\beta<\rho$。则含精确核在内的右奇异值满足
$$
    \#\{\sigma_j(D)\le e^{-m^\rho}\}
      \le m^{o(1)}(kl)^2
                    \min\!\left(\frac{N}{uv^2},\frac{M}{u^2v}\right). \tag{1}
$$
$u,v$ 是两侧的最小度下界，$N,M$ 是顶点数，仍要求 $u/k,v/l$ 至少是固定正幂。相比 [2358](2358_numerical_nullity_for_fixed_size_endpoint_systems.md)，这里使用了双向割线表示，允许两端的维数分别增长。

取 [2417](2417_weighted_seed_cost_for_growing_thresholds_on_secant_graphs.md) 的清单，只保留种子分量，记坐标投影为 $P$。按生成顺序解每个顶点上的一组方阵，得到线性映射 $U$，$PU=I$。有
$$
       \|U\|\le (mB)^{m^{o(1)}},\qquad
       \|z-UPz\|\le (mB)^{m^{o(1)}}\|Dz\| .                       \tag{2}
$$
每轮取所有当前块的最大误差，一次更新只多乘 $m^{O(1)}B^2$ 并加入 $B\|Dz\|$。轮数是亚幂，换回欧氏范数只多乘多项式。故 $P$ 在所计右奇异子空间上单射，这也证明了 (1)。

<a id="s2"></a>

## 2　点线旗上的两个次数

取 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 的点线图，旗上 $\tau\le\exp(-m^{1-o(1)})$。点、行、旗数分别为 $m^{3+o(1)},m^{3+o(1)},m^{4+o(1)}$，各度为 $m^{1+o(1)}$。坐标模至多 $m^C$，同行横距和同点斜率差至少 $m^{-C}$。这些假设本身给出双向割线表示。每行的割线斜率距 $s_i$ 至多 $2m^C\tau$，共点处这些区间不交。把行画在 $(s,b)$ 平面上，邻接同一点的割线斜率距 $-x_p$ 也至多 $2m^C\tau$，同理可用。

每点给一个 $e$ 次以下多项式 $A_p(S)$，每行给一个 $d$ 次以下多项式 $D_i(X)$，未知量是所有系数。记 $J_{d,e}$ 的输出为
$$
                          A_p(s_i)-D_i(x_p) .
$$
固定 $\delta>0$，$d,e\ge0$，$d+e\le m^{1-\delta}$。在 $\ln(1/\tau)\ge m^{1-o(1)}$ 的范围对任意固定 $1-\delta<\rho<1$ 有
$$
 \boxed{\quad
 \frac{(d+1)(e+1)(d+e+2)}2\ \le\
   \#\{\sigma_j(J_{d,e})\le e^{-m^\rho}\}
       \ \le\ m^{o(1)}(d+1)^2(e+1)^2 .
        \quad}                                                     \tag{3}
$$
右端用 (1)，因为一元插值的逆范数至多 $m^{O_C(1+d+e)}$。只要较小的次数为亚幂，左右给出同一主幂。两边次数都固定时，带扩张的图上有 [1832](1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md) 的精确数目。只增长一侧、另一侧为零时用 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md) 可取等。

<a id="s3"></a>

## 3　用三步插值检验全局读数的独立性

在关系 $B=Y-SX$ 上，取两组变量 $(X,Y),(S,B)$ 总次数分别不超过 $d,e$ 的多项式，按下列单项式取代表：
$$
    X^uY^v S^i \quad (u+v\le d,\ i\le e),\qquad
    X^uY^v S^i B^j\quad (u+v=d,\ 1\le j,\ i+j\le e).
$$
指数均非负。代入 $B=Y-SX$ 后，后组的 $(X,Y)$ 齐次次数为 $d+j$，每组提掉 $(Y-SX)^j$ 后显然独立。其他单项式只要 $j>0,u+v<d$ 就展开一个 $B$，故该表张成，项数正是 (3) 左端。记其张成为 $\mathcal H_{d,e}$。

令 $T=1+d+e$。对 $H\in\mathcal H_{d,e}$，记代表系数最大模为 $L$。则
$$
             L\le m^{O_C(T)}
                 \max_{p\sim i}|H(x_p,y_p,s_i,y_p-s_i x_p)| .      \tag{4}
$$
事实上，先在每个点对 $S$ 作一元插值。把 $B$ 代掉后，$S$ 的次数至多 $e$，得到各个 $S$ 系数在点集上的值。每个系数在 $(X,Y)$ 上的总次数至多 $d+e$，对它用 [2369 式 (1)](2369_complex_polydiscs_from_separated_stars.md#s1)，在一个中心的邻行和各行上的点再插值两次。至此已控制代入后的全部系数。对 $(X,Y)$ 齐次次数 $d+j$ 的部分，要再除去 $(Y-SX)^j$。可先提出 $Y^j$，再用
$$
        (1-SX/Y)^{-j}=\sum_{n\ge0}\binom{j+n-1}{n}(SX/Y)^n
$$
截到 $X$ 次数 $d$，足以读出全部商系数，损失至多 $\exp(O(T))$。这证明 (4)。

用同一 $H$ 生成两端多项式，分别代入
$$
           (x_p,y_p,S,y_p-Sx_p),\qquad (X,s_iX+b_i,s_i,b_i).
$$
在旗上两值之差至多 $\tau m^{O_C(T)}L$。由 (4) 及求值范数界，所得系数列长度至少 $m^{-O_C(T)}L$。在这整个子空间上用奇异值极小极大原理得 (3) 左端。这个证明还表明，给出的空间在实际旗上单射，即使没有精确关联也是如此。
