# 2270　固定一份辅助数据后，单个纵坐标通常找不到很多短仿射伙伴

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2269](2269_identifying_groups_recoverable_from_one_point.md) · [有限核验](../experiments/handbook_20261223/random_early_points_pinned_inputs_and_reversible_groups.py)

<a id="main"></a>

<a id="s1"></a>

## 1　允许参数中心在点集外

固定 [2268](2268_whole_rows_given_a_fixed_common_table.md#s1) 的 $\theta,W$。取次数上限 $d$，位数和误差指数上限 $H=m^{o(1)}$。对任意实数 $z$，令 $S(z)$ 包含所有满足
$$
       \left|y_p-a_p z-\sum_j b_{pj}W_j\right|\le e^H\tau ,
       \qquad e^{-H}\le |a_p|\le e^H                                \tag{1}
$$
的 $G$ 点。各系数用 $\theta$ 的有界次、系数位数至多 $H$ 的有理函数表示，每次 (1) 共用一个非零分母。给定任意固定 $\epsilon>0$，存在 $\sigma>0$，删掉至多 $m^{5-\sigma}$ 个点后，**同时对所有实数 $z$** 有
$$
                            |S(z)\cap V|\le m^\epsilon,              \tag{2}
$$
其中 $V$ 为所留点集。$W$ 和 $\theta$ 在删点前固定，$z$ 和各个预测公式都可以事后选取。

**证明。** 从 $S(z)$ 中的任一点 $p$ 可以反解 $z$，误差至多 $e^{2H}\tau$。代入另一点的表达式，纵坐标误差至多 $2e^{3H}\tau$，乘原纵坐标的系数绝对值至多 $e^{2H}$。用两点的分子分母一次清除即可得到 [2269 式 (1)](2269_identifying_groups_recoverable_from_one_point.md#s1)，$W$ 仍然只线性出现。不断选 $z$ 取出超过 $m^\epsilon$ 个未删点，总共至多 $m^{5-\epsilon+o(1)}$ 次。用 [2269](2269_identifying_groups_recoverable_from_one_point.md#s1) 取 $\delta=\epsilon/2$ 即得。$\epsilon\ge1$ 时也可用较小的 $\epsilon$。

若取一列缓慢下降的 $\epsilon$，只要求删掉 $o(|G_{\rm pt}|)$ 个点，则 (2) 的上界为 $m^{o(1)}$。这里 $G_{\rm pt}$ 表示 $G$ 的原点侧。

<a id="s2"></a>

## 2　点差本身

给 $\theta$ 添入横坐标的公共参数，并给 $W$ 添入常数一及固定实数 $b_1,\ldots,b_l$，使总数仍在预算之内。特别可取 $l=m^{1-\gamma}$ 后把预算指数稍减。则在同一余集内，对于给定 $z$，
$$
         y_p=z+\sum_{j=1}^l b_j R_{pj}(\theta)+O(e^H\tau)
$$
只能成立 $m^{o(1)}$ 次，允许对每一点更换短有理函数，仍要求同一次使用共同分母。比如给定至多 $m^{1-\gamma}$ 条任意参考直线，实数 $z$ 可在看完余集后任取。每个点可另选一条参考线 $\ell$，则
$$
                    |y_p-\ell(x_p)-z|\le e^H\tau
$$
在余集至多有 $m^{o(1)}$ 个解。这里数的是**所有参考线合计**命中的点，不须乘上线数。预先把全部斜率和截距作为 $W$ 即可。

对比 [2263](2263_predicting_early_points_in_many_batches.md#s1)，当附加未知量可以取零系数时，不能从一个点反推这个未知量。此处上界用到了 (1) 的双边大小控制和删点前已经固定的 $W$。
