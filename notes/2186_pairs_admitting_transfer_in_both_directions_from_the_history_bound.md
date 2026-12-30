# 2186　从历史条件中配出两个方向都可以走的边

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md) · [1910](1910_local_evaluation_ranks_from_real_chord_heights_with_two_shifted_grids.md) · [2183](2183_counting_increasing_walks_from_their_last_error.md) · [2184](2184_scales_of_short_formulas_at_two_fixed_endpoints.md) · [有限核验](../experiments/handbook_20261223/ordered_walks_tangent_exceptions_and_dual_curves.py)

<a id="main"></a>

<a id="s1"></a>

## 1　先给逐点的转移

取固定 $h\ge3$。在 $N\le m^{h+o(1)}$ 个平面标号 $P_p=(x_p,y_p)$ 上给有限个非空行，行数 $J\le m^{O(1)}$，高度 $0<H_1\le\cdots\le H_J$。每行有仿射函数 $\ell_i$，满足 $|y_p-\ell_i(x_p)|\le H_i/100$。同时要求 [1818 第 4 项](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md) 的历史条件。对每行 $i$、仿射函数 $g$、$a>0$ 和正整数 $t$，
$$
 \#\{p\in i: |y_p-g(x_p)|\le a/16,\
           \#\{j<i:p\in j,\ H_j\ge a\}\ge t\}
                    \le A(m/t+1),\qquad A=m^{o(1)} .                \tag{1}
$$
行内无重复。选一批出现 $E$，使用 $J_E$ 条不同的行。每行把已选位置分成至多 $m^{o(1)}$ 组。各点有自己的固定维实状态 $z_p$。用同一份 [2184](2184_scales_of_short_formulas_at_two_fixed_endpoints.md) 的共同表，每行每组内每对不同点的**两个方向**均有短式转移和检验。取 $C\ge1$，$\log(2C)=m^{o(1)}$。要求这些式子全域有定义，转移与检验对第一输入的 Lipschitz 常数均至多 $C$，用真值时有
$$
 \begin{split}
   \|T_{pq}(z_p)-z_q\|&\le C H_i,\\
   |y_p-g_{iq}(x_p)|\ \le\ D_{pq}(z_p,z_q)&\le C H_i .             \tag{2}
 \end{split}
$$
$g_{iq}$ 是**对这一组所有来源共用的**仿射函数。它只用于证明，可以随目标和本行改变，不要求由短式给出。状态用最大范数。

**定理。** 对 $1\le t\le m$ 的整数一致有
$$
             |E|\le m^{o(1)}(N t+ J_E m/t).                        \tag{3}
$$
当 $J_E\le m^{h+o(1)}$ 时总数至多 $m^{h+1/2+o(1)}$。若每条所用行都保留 $m^{1-o(1)}$ 次出现，则 $J_E\le m^{h-1+o(1)}$。后一结论也可在 (3) 里先令 $t=m^\delta$ 再让任意固定的 $\delta>0$ 下降到零得到。

<a id="s2"></a>

## 2　每个目标只能禁止少数来源

按 [1910 第二节](1910_local_evaluation_ranks_from_real_chord_heights_with_two_shifted_grids.md#bound) 在每点只数 $E$ 内的出现，略去最前 $t$ 次。此后若第 $i$ 行某点此前倒数第 $t$ 次出现的行号为 $j$，按 $w\le i-j<2w$ 分档，$w$ 为二的幂。固定一档，按原行号分成块 $bw+1,\ldots,(b+1)w$，末块截断。此档每点每块至多出现 $t$ 次。记
$$
             a_b=H_{\max(1,(b-2)w+1)},\qquad
             c_b=H_{\min(J,(b+1)w)}.
$$
每个在此档此块的保留点已有至少 $t$ 次高度不低于 $a_b$ 的先前出现。

令 $M=A(m/t+1)$，可先使 $A\ge1$。在本行本组本档，反复取两方向检验都大于 $a_b/16$ 的不交对。结束时若余下 $s$ 个点，则
$$
                            \binom s2\le s M .
$$
因为任意余对至少有一个方向的检验太小，固定目标由 (1)、(2) 至多有 $M$ 个这样的来源。不要求限制同一来源禁止的目标总数。故每次至多留下 $2M+1$ 个点。合计未配到的出现至多 $Nt+J_E(m/t)m^{o(1)}$。

<a id="s3"></a>

## 3　留出层间空档

只对有超过 $2M+1$ 个点的组档做第 2 节的配对，其余直接作为未配到的出现。由 (1) 对 $\ell_i$ 的应用，有点的残差超过 $a_b/16$，所以 $c_b/a_b>100/16$。

块号按模三分开，同类相继非空块有 $a_{b'}\ge c_b$。再在每类按有配对的块的顺序，每隔 $2+\lceil\log_2(256 C^2)\rceil$ 块取一份。总类数仍为 $m^{o(1)}$。在一份内取区间 $[a_b/16,Cc_b]$ 即满足 [2183 第一节](2183_counting_increasing_walks_from_their_last_error.md#s1) 的间隔。每个点在每层的度数至多 $t$，故由 [2183 式 (3)](2183_counting_increasing_walks_from_their_last_error.md#s1) 和 [2184 第二节](2184_scales_of_short_formulas_at_two_fixed_endpoints.md#s2)，对任意固定 $k$，配对总数至多
$$
                         Nt N^{1/k}m^{o(1)} .
$$
合并各档并令 $k$ 取任意大的固定整数，得到 (3)。
