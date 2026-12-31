# 2309　匹配计数只扣抽样确实遇到的坏方向

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2308](2308_the_derivative_from_lower_endpoints_to_higher_row_differences.md) · [2164](2164_a_matching_count_across_disjoint_absolute_precision_intervals.md) · [有限核验](../experiments/handbook_20261223/triangular_translations_first_order_rank_and_sampled_loss.py)

<a id="main"></a>

<a id="s1"></a>

## 1　高一次的差列到低一次的端点

在 [2308](2308_the_derivative_from_lower_endpoints_to_higher_row_differences.md#s3) 中令 $I_i$ 为各个匹配，边集后缀为 $E_i$。全表有 $N\ge2$ 个站点，匹配 $I_i$ 的端点集为 $M_i$，$m_i=|M_i|$。令 $u_j$ 采用 [2307](2307_triangular_translation_of_endpoint_differences.md#s1) 的定义。每个站点的第 $j$ 级所有版本张成维数至多为 $b_j$。固定正整数 $d$，令 $q=N^{1/d}$，$t_j=q^j/N$。

写 $\mathcal V_{i,j}$ 为整份第 $j$ 级空间模掉 $D_j(E_i)$ 行空间的商。对 $v\in M_i$，用 $u_{v,j}$ 表示本次匹配中端点的版本。给 $j\ge1$ 记
$$
 \mathcal B_{i,j}=
  \left\{\sum_{e\in I_i} c_e x_e\,\bar u_{j-1}(e):
       \sum_{e\in E_i} c_e D_j(e)=0\right\}\subseteq\mathcal V_{i,j-1}.
$$
此处 $x$ 为本次的平移向量，$D_j(e)$ 为边差行，低次两端的公共像为 $\bar u_{j-1}(e)$。由 [2308](2308_the_derivative_from_lower_endpoints_to_higher_row_differences.md#s1) 的映射取转置，$\dim\mathcal B_{i,j}=g_{i,j}$。在 $\mathcal V_{i+1,j}$ 中，本次匹配两端之差可线性送到
$$
                  x_e\,\bar u_{j-1}(e)\bmod\mathcal B_{i,j}.
$$
事实上，若这些差有一份关系，可补上后缀 $E_{i+1}$ 的行差使原空间中的和为零。由定义，低次像的同一组合恰落在 $\mathcal B_{i,j}$。这给出差的张成空间上的线性映射。

对 $p=t_{j-1}$ 按概率 $p$ 独立抽取本次各端点，记为 $S_p$。定义
$$
             C_{i,j}=\mathbb E\dim\big(
                   \langle u_{v,j-1}\bmod\operatorname{row}D_{j-1}(E_i):
                        v\in S_p\rangle\cap\mathcal B_{i,j}\big).
$$
有 $0\le C_{i,j}\le\min(p m_i,g_{i,j})$。计数只须付该交的维数。

<a id="s2"></a>

## 2　计数式

同时对所有后缀和匹配用上述记号，则
$$
 (1-e^{-1})\sum_i m_i
     \ \le\ \sum_{j=1}^d 2^{j-1}
            \left((q+2)N b_j+\sum_i C_{i,j}/t_{j-1}\right).       \tag{1}
$$
以下沿用 [2164](2164_a_matching_count_across_disjoint_absolute_precision_intervals.md#s2) 的两份抽样，但所有对象都按有理或实向量空间的秩计。

固定 $i$，用 $R_j(S)$ 表示本次所选版本在 $\mathcal V_{i,j}$ 中的秩，$R'_j(S)$ 表示在 $\mathcal V_{i+1,j}$ 中的秩。令
$$
         a_j=t_j^{-1}\mathbb E R_j(S_{t_j}),\qquad
         h_{i,j}=t_j^{-1}\mathbb E(R'_j-R_j)(S_{t_j}).
$$
零次的每个端点在商中非零，因为全一函数消去所有有向差。故 $a_0\ge(1-e^{-1})m_i$。

固定 $j$，令 $p=t_{j-1},t=t_j$。收集在 $S_p$ 中有端点被抽中的所有边差，记为 $D$。第 1 节的映射给出
$$
                   p a_{j-1}\le C_{i,j}
                           +\mathbb E\operatorname{rank}_{\mathcal V_{i+1,j}} D.
$$
在 $\mathcal V_{i+1,j}$ 中另取独立的 $S_t$ 作背景。$D$ 的张成与背景之交维数至多为 $R'_j(S_t)-R_j(S_t)$，因为将 $D$ 投到 $\mathcal V_{i,j}$ 后为零。加到背景上以后的新维数至多为对应两端逐个增加的秩之和。每条边入选概率至多 $2p$，故该项期望至多为
$$
           2p(1-t)\phi'(t)\ \le\ 2p(1-t)\phi(t)/t,
               \qquad \phi(t)=\mathbb E R'_j(S_t).
$$
这里秩为次模函数，故 $\phi$ 凹。求导逐个对选中与未选中的秩差求和即可，已经在背景内的端点贡献零。于是
$$
           a_{j-1}\le C_{i,j}/p+(q+2)h_{i,j}+2(1-t)a_j.             \tag{2}
$$
$t_d=1$，末项消失。

固定 $j$，改为从全体站点以同一概率 $t_j$ 抽样，同一站点给出全部版本。商映射的核与更大张成空间之交只会增大，所以这份全表的秩差支配本次匹配的秩差。对 $i$ 求和时用同一份样本，望远镜相消得 $\sum_i h_{i,j}\le N b_j$。迭代 (2) 即为 (1)。

<a id="s3"></a>

## 3　坏方向可集中在哪些抽样比例

若所有 $C_{i,j}=0$ 且 $b_j=m^{o(1)}$，$N=m^{O(1)}$，对每个固定 $d$ 都能使用，则 $\sum_i m_i\le N m^{o(1)}$。先取 $d$ 足够大，再让 $m$ 增长即可。

若各次匹配至少有 $N m^{-\delta}$ 个端点，且 [2307](2307_triangular_translation_of_endpoint_differences.md#s3) 给出 $\Delta_i\le N m^{-\rho+o(1)}$，则对任意固定 $\epsilon>0$，在 $p=t_{j-1}\ge m^{-\rho+\delta+\epsilon}$ 时，
$$
                    C_{i,j}/p\le m_i\,m^{-\epsilon+o(1)} .
$$
因而对于固定 $d$，这些较大的抽样比例合计只产生低阶项。剩下的是极小的抽样比例。以 $j=1$ 为例，若一个连通分量覆盖了全部 $M_i$，而 $\mathcal B_{i,1}$ 包含该分量的常数方向，则 $C_{i,1}=1-(1-1/N)^{m_i}$。虽然只用一维，除以 $t_0$ 后已有 $m_i$ 的量级。这正是仅靠小相对秩误差还未解决的部分。
