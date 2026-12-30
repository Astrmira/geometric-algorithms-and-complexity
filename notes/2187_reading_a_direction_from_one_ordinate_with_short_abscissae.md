# 2187　横坐标有短表示时，在每点用纵坐标预报方向的代价

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1929](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md) · [2184](2184_scales_of_short_formulas_at_two_fixed_endpoints.md) · [2185](2185_extending_a_regular_projection_to_the_entire_axis.md) · [2186](2186_pairs_admitting_transfer_in_both_directions_from_the_history_bound.md) · [有限核验](../experiments/handbook_20261223/ordered_walks_tangent_exceptions_and_dual_curves.py)

<a id="main"></a>

<a id="s1"></a>

## 1　每次出现可以另选代数关系

采用 [2186 第一节](2186_pairs_admitting_transfer_in_both_directions_from_the_history_bound.md#s1) 的点和行。同行的横坐标互异，所有 $x_p$ 均能由 [2184](2184_scales_of_short_formulas_at_two_fixed_endpoints.md) 的同一张表用短式读出。写 $\ell_i(x)=s_ix+c_i$。任取一批出现 $E$，每行所选位置可先分成 $m^{o(1)}$ 组。要求在所选的每个 $(i,q)$ 处，从同一张表和单独一个输入 $y_q$，能用短式读出一个 $\sigma_{iq}$，满足
$$
      |\sigma_{iq}-s_i|\,W\le C H_i,\qquad
              C\ge1,\quad\log(2C)=m^{o(1)},                        \tag{1}
$$
$W$ 是本组横坐标的跨度。允许只给一个以 $\sigma_{iq}$ 为根的短多项式，代入共同表和 $y_q$ 后关于输出不恒零。

**定理。** 对任意 $1\le t\le m$ 的整数，
$$
                  |E|\le m^{o(1)}(N t+J_E m/t).                    \tag{2}
$$
例如在 [1929 第一节](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#main) 的 $5/4$ 假设下，取原有序表的 $h=5$，次数有界而任意共享实参数有 $m^{o(1)}$ 个即可。这样的出现至多有 $m^{11/2+o(1)}$ 次。若每个所用行都有 $m^{1-o(1)}$ 次，则行数至多 $m^{4+o(1)}$。本定理本身不要求最大横距和最小非零横距之比有界。

<a id="s2"></a>

## 2　切向量可能有一个不利的横距

简记 $\sigma=\sigma_{iq}$。由 [2184](2184_scales_of_short_formulas_at_two_fixed_endpoints.md#s2) 的消元，$(y_q,\sigma)$ 落在一条可以逐次指定的短曲线 $P(Y,S)=0$ 上。由 [2185](2185_extending_a_regular_projection_to_the_entire_axis.md) 先取向量 $(v_Y,v_S)\ne0$。对同组任何不同的 $p,q$，要用的投影是
$$
      \pi_d(Y,S)=Y-dS,\qquad d=x_q-x_p .
$$
当 $v_Y=0$ 时，$d\ne0$ 即够。当 $v_S=0$ 时也无须限制。其余只要避免
$$
              |d|\in[r_q/2,2r_q],\qquad r_q=|v_Y/v_S|,              \tag{3}
$$
就有 $|v_Y-dv_S|\ge |v_Y|/2$。

把所有实际非零横距按二进档列出，档数为 $m^{o(1)}$，见 [2184 第二节](2184_scales_of_short_formulas_at_two_fixed_endpoints.md#s2)。若本组没有横距命中 (3)，给 $q$ 一个通用类号。其余给 $q$ 记 $2^j\le r_q<2^{j+1}$ 的档号，至多用实际横距档数的常数倍。相同档号内按
$$
                  \left\lfloor 8x_q/2^j\right\rfloor\bmod 40
$$
再分组。组内两点的横距小于 $2^j/8$ 或大于 $4\cdot2^j$，故两个方向都避开 (3)。这一分组不需用短式给出，也不会把 $2^j$ 带到转移中。

<a id="s3"></a>

## 3　只传纵坐标

固定余组内 $p\to q$。给 $z_p=y_p$，用 [2185](2185_extending_a_regular_projection_to_the_entire_axis.md#s1) 对 $a(Y,S)=Y,\ L=2$ 得到全轴短式 $T_{pq}$，满足
$$
                T_{pq}(y_q-d\sigma)=y_q,\qquad
                \operatorname{Lip}(T_{pq})\le4 .
$$
对输入 $u$ 和终点的实际值取
$$
 D_{pq}(u,y_q)=|u-(y_q-d\sigma)|,\qquad
                     g_{iq}(x)=y_q+(x-x_q)\sigma .
$$
检验把 $\sigma$ 从终点值读出，若在别的终点输入上原式未给单值，可在那里改用零。检验对第一输入是 $1$-Lipschitz。由 (1) 和两点到 $\ell_i$ 的误差，
$$
       D_{pq}(y_p,y_q)\le(C+1/50)H_i,\qquad
       |T_{pq}(y_p)-y_q|\le4D_{pq}(y_p,y_q).
$$
应用 [2186](2186_pairs_admitting_transfer_in_both_directions_from_the_history_bound.md#s1) 即证。尤其不需要原读法 $Y\mapsto\sigma$ 连续或导数有界。
