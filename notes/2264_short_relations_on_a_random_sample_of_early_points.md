# 2264　随机抽取略少于一次幂的早段点，短近似关系中的每个实系数都须极小

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2263](2263_predicting_early_points_in_many_batches.md) · [有限核验](../experiments/handbook_20261223/random_early_points_pinned_inputs_and_reversible_groups.py)

<a id="main"></a>

<a id="s1"></a>

## 1　同时检验所有短关系

固定 $0<\gamma,\eta<1$，$k\le m^{1-\gamma}$，$H,J=m^{o(1)}$ 为正。给一个 $s=m^{o(1)}$ 维的任意实数表 $\rho$。在 [2252](2252_batch_activation_of_early_rows_requires_cubically_many_batches.md#s1) 的点侧先去掉至多 $m^{5-\sigma}$ 个点。记剩下的集合为 $V$，$\sigma>0$ 固定。从 $V$ 均匀无放回抽 $k$ 个点 $S$，则以至少
$$
                         1-k m^{-3+\eta+o(1)}
$$
的概率，下面的蕴涵对**所有**整数行 $u_p\in\mathbb Z^s$ 同时成立
$$
 \begin{gathered}
     \|u_p\|_\infty\le e^H,\qquad
     \left|\sum_{p\in S} (u_p\cdot\rho)y_p\right|\le \tau e^H
   \quad\Longrightarrow\quad
               |u_p\cdot\rho|<e^{-J}\quad(p\in S).                  \tag{1}
 \end{gathered}
$$
若 $\rho=(1)$，所有系数都为零。一般情形下不能要求每个整数行都是零。这里用的是实际代入公共表后的绝对值。

**证明。** 用 [2263](2263_predicting_early_points_in_many_batches.md#s1) 的第二结论，预取公共表 $\rho$，次数一，位数与误差指数上限取 $H+J+1$。给 $k$ 个位置排次序。若有违反 (1) 的关系，就选一个系数绝对值至少 $e^{-J}$ 的位置 $p$。该点满足
$$
      \left|y_p+\frac{\sum_{q\ne p}(u_q\cdot\rho)y_q}
                              {u_p\cdot\rho}\right|\le \tau e^{H+J}.
$$
固定其余 $k-1$ 个点，所有可能填入这个位置的违例点都能由同一批输入预测，共至多 $m^{2+\eta}$ 个。未暴露位置在至少 $m^{5+o(1)}$ 个点中均匀，最后对位置取并即可。证明没有对系数表大小作并集估计。

<a id="s2"></a>

## 2　容许另外给一批已知数

更一般地，可取固定的 $0<\gamma'<\gamma$，在选 $V$ 时给 [2263](2263_predicting_early_points_in_many_batches.md) 的预算用 $m^{1-\gamma'}$。另取 $l\le m^{1-\gamma}$ 个实数 $w_1,\ldots,w_l$，在 (1) 左边的和里加
$$
                      \sum_{j=1}^l(v_j\cdot\rho) w_j ,
                    \qquad \|v_j\|_\infty\le e^H,\quad v_j\in\mathbb Z^s .
$$
只须让 $w$ 在抽 $S$ 之前固定。所有被抽点的结论与失败概率都不变，因为给其余点的输入添上 $w$ 后仍在预算内。不要求 $v_j\cdot\rho$ 小。

同一证明还允许抽出的有序点组相关，只要在给定其他所有位置后，每个位置落在任一单点的条件概率至多 $m^{-5+o(1)}$。只控制各自的边际概率不够，同行三点便有短的插值关系。
