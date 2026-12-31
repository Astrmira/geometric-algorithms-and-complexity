# 2282　先把小批合并，典型点数的主幂恰为一加输入指数

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2263](2263_predicting_early_points_in_many_batches.md) · [2281](2281_height_dependent_remainder_and_the_cost_of_one_missing_leaf.md) · [有限核验](../experiments/handbook_20261223/packed_inputs_rational_heights_and_torus_returns.py)

<a id="main"></a>

<a id="s1"></a>

## 1　先算所有私有输入的总长度

本篇直接用 [2263](2263_predicting_early_points_in_many_batches.md#s1)。[2281](2281_height_dependent_remainder_and_the_cost_of_one_missing_leaf.md#s4) 所算的正损失来自指定叶位的递推。下面把各批的预算先合起来用，得到原预测问题的精确指数。

公共实参数 $\theta$、预测公式、精度和图 $G$ 如 [2263](2263_predicting_early_points_in_many_batches.md#s1)。给一份预先固定的公共线性输入表 $W$，长度至多 $m^{1-\gamma}$，$0<\gamma<1$ 固定。第 $i$ 批另给任意 $s_i$ 个私有实数，其可预测点是用 $W$ 与该份私有表合起来满足 [2263 式 (1)](2263_predicting_early_points_in_many_batches.md#s1) 的点。记 $l_i=\max(1,s_i)$。预测公式允许随批、随点变化。

**总预算定理。** 若每个 $s_i\le m^{1-\gamma}$，且对固定 $\beta>0$ 有
$$
                            \sum_i l_i\le m^{4-\beta},
$$
则所有批能预测的点的并至多有 $m^{5-\sigma}$ 个，$\sigma>0$ 固定。$W$ 以及各批的私有输入值均可任取，仍要求公共参数和公式预算统一。

**证明。** 取固定 $0<\epsilon<\min(\beta,\gamma,1)/3$。依次合并各批，若添下一批会使 $\sum l_i$ 超过 $m^{1-\epsilon}$ 就另开一份。除最后一份外，每份的总长度都大于 $m^{1-\epsilon}-m^{1-\gamma}\ge m^{1-\epsilon}/2$。所以至多得到
$$
                    1+2m^{3-\beta+\epsilon}
$$
份。每份只要把所有私有输入拼接起来，再给 $W$ 一次。原来不用的项在分子前面填零，分母不改，位数和错误均不增加。每份总输入至多 $m^{1-\epsilon}+m^{1-\gamma}\le m^{1-\epsilon/2}$，份数又比三次少一固定幂。直接用 [2263](2263_predicting_early_points_in_many_batches.md#s1) 即得。$\square$

<a id="s2"></a>

## 2　同时对所有批生效的单价

任意固定 $\eta>0$，可删去至多 $m^{5-\sigma'}$ 个点，使余集中对每个 $0\le s\le m^{1-\gamma}$ 和任意一批 $s$ 个私有输入同时有
$$
                 \#\{\text{可预测余点}\}\le m^{1+\eta}\max(1,s).
                                                                    \tag{1}
$$
删点可依赖 $W$，不依赖随后所用的私有表和预测公式。只要某批仍违反 (1)，就取出它能预测的全部剩余点。每次取出的点数大于其私有长度 $l_i$ 的 $m^{1+\eta}$ 倍，所以总长度至多 $m^{4-\eta+o(1)}$。用第 1 节即可。这个论证不需要先选定输入指数，也不用对表长分档。

对固定 $0\le u<1$、$s=m^{u+o(1)}\ge1$，选择足够小的 $\gamma$，按 $\eta$ 对角趋零可使 (1) 变成 $m^{1+u+o(1)}$，只去掉 $o(1)$ 比例的点。若要求删去少一固定幂，则对每个固定容差使用 (1)。

反过来，取 $\lfloor m^u/2\rfloor$ 条长行，每行给两个纵坐标，就能用 $m^{u+o(1)}$ 个输入给出 $m^{1+u-o(1)}$ 个不同点，见 [2275 第 2 节](2275_near_linear_dependence_on_the_input_exponent.md#s2)。$u=0$ 时取一条行和两个输入。紧性的删除口径取固定容差下的少一幂删除。若要作对角选择，可让容差足够慢地趋零，使删掉的面旗比例也趋零。这里的紧性指允许真实同行两点插值的预测模型，不表示原弱网的 $5/4$ 已能达到。

<a id="s3"></a>

## 3　每一条整行只付常数个输入

给定 $0<\eta<\gamma/4$，在 (1) 中先用 $\eta/3$，再去掉损失半数以上点的行。后者仍只删去少一固定幂的行。对剩下的行，一批可预测的整行数至多
$$
                           m^\eta \max(1,s).                        \tag{2}
$$
更一般地，若每条行上能预测 $m^{1-o(1)}$ 个余点，也有 (2)。令 $l=\max(1,s)$，若这样的行数为 $J>m^\eta l$，在至多 $m^{1+\eta/3}l$ 个可预测点中剥到点度至少 $Jm^{-\eta/3-o(1)}/l$，行长至少 $m^{1-o(1)}$。点度下界是正幂。按 [2272 式 (1)](2272_row_capacity_and_two_kinds_of_terminal_labels.md#s1) 的四步路计数得
$$
               J\le m^{-2+2\eta/3+o(1)} l^2
                  \le m^{-2\gamma+2\eta/3+o(1)},
$$
不可能。计数时允许原图上全部点与行作预测的中间对象。
