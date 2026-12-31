# 2283　小行族的重复点只需线性计数，较大行族由同一个式子控制

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2282](2282_packing_small_batches_at_the_exact_input_exponent.md) · [2278](2278_redundant_flags_in_any_small_collection_of_rows.md) · [有限核验](../experiments/handbook_20261223/packed_inputs_rational_heights_and_torus_returns.py)

<a id="main"></a>

<a id="s1"></a>

## 1　对任意规模的诱导子图

用 [2252](2252_batch_activation_of_early_rows_requires_cubically_many_batches.md#s1) 的 $G$。可删去 $o(1)$ 比例的行，保留其余行的所有原点，使任意 $J\ge1$ 条余行组成的集合 $\mathcal S$ 都满足
$$
 \boxed{\qquad \sum_p (d_{\mathcal S}(p)-1)_+
     \le m^{o(1)} J\left(1+\sqrt{J/m}\right) .\qquad}             \tag{1}
$$
特别地，任意点集 $U$ 与 $\mathcal S$ 的旗数满足
$$
                    e(U,\mathcal S)
          \le |U|+m^{o(1)} J\left(1+\sqrt{J/m}\right).
$$
首项系数为一。对 $J\le m^{1+o(1)}$，可用 [2278](2278_redundant_flags_in_any_small_collection_of_rows.md#s1) 的一次遮蔽，且所余交行数上界降到 $m^{o(1)}$。即 $\mathcal S$ 中能找到一条行，使它与其他行的所有相交中，除一个点上的相交外只剩亚幂次。这是行数少时的结论，不要求不同行族使用同一个遮点。

<a id="s2"></a>

## 2　留下任意两点以外的换行

先用 [2282 式 (2)](2282_packing_small_batches_at_the_exact_input_exponent.md#s3) 代替 [2278 第 2 节](2278_redundant_flags_in_any_small_collection_of_rows.md#s2) 的行数估计。具体地，对每个固定有理数 $0\le u<1$，从 $m^u$ 条种子出发，固定轮内能生成的余行至多 $m^{u+o(1)}$。种子和中间步骤仍允许用全部 $G$。同一份余图可以通过对角选择满足全部固定预算，且所丢的旗数是原旗数的 $o(1)$。

对任一非空子族 $\mathcal T$，总有一条行遮住至多两点后，经其余点可换到的其他 $\mathcal T$ 行数至多
$$
                          m^{o(1)}(1+\sqrt{|\mathcal T|/m}).       \tag{2}
$$
若不然，取违例子列令 $|\mathcal T|=m^{z+o(1)}$，每行遮住任意两点后仍能换到至少 $m^a$ 条行，$a>\max(0,(z-1)/2)$ 固定。按 [2278 第 2 节](2278_redundant_flags_in_any_small_collection_of_rows.md#s2) 逐边抽树。因固定个种子在固定轮内只能生成 $m^{o(1)}$ 条余行，故对任意固定 $\epsilon>0$，用 $m^{z-2a+\epsilon}$ 条种子就能生成整份 $\mathcal T$。但
$$
                  \max(0,z-2a)<\min(z,1)
$$
因为 $z\ge a>0$。在两者之间取固定有理数 $u$ 并取足够小的 $\epsilon$，与上面的新行数估计矛盾。这就证明 (2)。反复按 (2) 取出一条行，每次额外只需加回两个遮点，相加得 (1)。

<a id="s3"></a>

## 3　$J\le m^{1+o(1)}$ 时只遮一点

若 $J=m^{z+o(1)}$ 且 $0<z\le1$，任取 $0<a<z$。由 (1)，度至少 $m^a$ 的重点共至多 $m^{z-a+o(1)}$ 个。为各重点选一条经过它的种子行，由新的行数估计，过两个不同重点的余行总共少于 $m^{z-a/2}$ 条。非重点上的无序相交行对至多
$$
                  m^a\sum_p (d_{\mathcal S}(p)-1)_+
                         \le Jm^{a+o(1)} .
$$
故有一条行至多含一个重点，同时在非重点上的相交数至多 $m^{a+o(1)}$。令 $a$ 任意小即可。$z=0$ 时直接用行数上界。

这里及第 2 节，若把各处的 $m^{o(1)}$ 换成给定的 $m^\eta$，只须少一固定幂的行删除。对 (2) 若有与阈值差固定幂的违例，则 $z$ 与 $a$ 区间可以按足够细的固定网格取，$u$ 只需有限多个，随后按 [2278 第 2 节](2278_redundant_flags_in_any_small_collection_of_rows.md#s2) 的固定容差论证处理。一次遮蔽的证明也只需取 $a$ 为目标余量的固定小倍数，$z$ 比这一倍数还小时直接按行数计。
