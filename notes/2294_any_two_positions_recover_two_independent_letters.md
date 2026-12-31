# 2294　每条抽中的行独立给两个字母，行上任意两点都能读回

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2293](2293_simultaneous_anchor_relations_on_random_rows.md) · [2266](2266_systematic_and_zero_positions_in_one_modular_table.md) · [有限核验](../experiments/handbook_20261223/one_row_constraint_two_paths_and_two_symbols.py)

<a id="main"></a>

<a id="s1"></a>

## 1　整行上的不同位置给不同方向

用 [2293](2293_simultaneous_anchor_relations_on_random_rows.md#s2) 的记号，对每条行上每个位置写
$$
    |\lambda_{i,p} y_p-u_{i,p}y_{A_i}-v_{i,p}y_{B_i}|
        \le e^M\tau,\qquad
    (u_{i,p},v_{i,p})=\lambda_{i,p}(1-r_p,r_p),\qquad
    1\le\lambda_{i,p}<2.
$$
两个预选锚点上直接取单位行，伸缩为一。把所有 $u,v,\lambda$ 写成同一份公共实数表 $\rho$ 上的短整数行，含常数一。可令表长 $b$、位数参数 $M$ 均为 $m^{o(1)}$，每根整数行的一范数及每个 $|u|,|v|$ 均至多 $e^M$。对于任何同行不同两点 $p,q$，增大 $M$ 后都有
$$
         |u_{i,p}v_{i,q}-v_{i,p}u_{i,q}|
              =\lambda_{i,p}\lambda_{i,q}|r_q-r_p|\ge e^{-M}.      \tag{1}
$$
对每个原点 $p$ 给一张表，存 $y_p$ 及一切 $\rho_j y_p$，同样的数据共用一份。用 $Y$ 表示这些存数的合表，可加任意多项式个其他实数。于是 $\lambda_{i,p}y_p$ 有一份只用本点的短整数读法。若原横坐标为亚幂位有理数，可先在每个位置清掉该位置的插值分母，用 $1\le\lambda_{i,p}\le e^M$ 的整数，点表只须存 $y_p$。

**结论。** 固定 $0<\gamma,\eta<1$。先指定至多 $m^{1-\gamma}$ 个表项要求为零，再按 [2293](2293_simultaneous_anchor_relations_on_random_rows.md#s1) 抽 $k\le m^{1-\gamma}$ 条余行。可在抽样前选定一个素数 $P$，$\ln P=m^{o(1)}$ 且 $M+\ln m=o(\ln P)$，并给每个位置一对模 $P$ 系数 $(U_{i,p},V_{i,p})$。每条行上任意两对构成可逆矩阵，两锚点上为单位阵。

以至少 $1-k^2m^{-3+\eta+o(1)}$ 的概率，可以独立给每条被抽行两个模 $P$ 的字母，共 $2k$ 个，用同一张整数矩阵按 [2266](2266_systematic_and_zero_positions_in_one_modular_table.md#s1) 的模 $P^3$ 方案编码，预给零表项照办。每个抽中行的位置 $p$ 可只读本点，得到该行两个字母分别乘 $U_{i,p},V_{i,p}$ 的和。因此行上任何两个不同的点都能读回两个字母，均可在抽样和编码后指定。两锚点的原纵坐标槽直接存对应字母乘 $P^2$。若连删行也必须在指定零表项以前完成，失败上界换用 [2293 式 (2)](2293_simultaneous_anchor_relations_on_random_rows.md#s1)。

<a id="s2"></a>

## 2　选择一个同时保留所有二阶行列式的有限域取值

给 $H=m^{o(1)}$，$M+\ln m=o(H)$。取 $J=100(b+1)H$。令 $L$ 为下列行的有理张成
$$
       n\in\mathbb Z^b,\qquad \|n\|_\infty\le e^{10H},
                               \qquad |n\cdot\rho|\le e^{-J}.
$$
取其中一组基作矩阵 $B$，取一份满行秩小式 $\Delta\ne0$。无行时取 $\Delta=1$。在相应主元列上解方程，把 $\rho$ 改为 $\rho'$ 使 $B\rho'=0$。逆矩阵的分子用余子式估计，分母至少一，故
$$
                        \|\rho'-\rho\|_\infty\le e^{-J/2}.
$$
每个 $u,v$ 的值只改动 $e^{M-J/2}$ 以内。由 (1)，所有二阶行列式作为 $\ker B$ 上的二次多项式都不恒为零，常数一对应的坐标函数也不恒为零。这里不要求 $\rho$ 本身有界。

用自由变量参数化 $\ker B$ 并整体乘 $\Delta$，得到整系数参数矩阵，位数 $O(bH)$。对每个二次式及上述坐标函数选一个非零整数系数。按 [2260 第 2 节](2260_simultaneous_prime_alphabet_without_a_known_prefix.md#s2)，可取 $e^{H/10}\le P\le e^{H/5}$ 的素数，使这些系数及 $\Delta$ 模 $P$ 都非零。所有需避免的数只有 $m^{O(1)}$ 个。每个非零二次式在均匀参数上的零点比例至多 $2/P$，由按末变量次数归纳的一元根数界即可。故在公共核内可选 $w$ 同时避免全部零点，把常数一对应坐标再归一为一。用各个 $u,v$ 的整数行作用在 $w$ 上得 $U,V$。由主元小式模 $P$ 可逆，$L$ 中每个整向量模 $P$ 都消去 $w$。

<a id="s3"></a>

## 3　同时写入全部位置

令抽样满足 [2293](2293_simultaneous_anchor_relations_on_random_rows.md#s1)，公共输入取预给的零表项。取受检系数位数上限至少 $10H$ 加上求和所需的余量，误差和小系数阈值指数取 $J$。对任给的字母 $(x_i,z_i)$，在 [2259](2259_prescribing_separated_phases_with_one_real_parameter.md#s1) 的同步引理中取以下频率和目标
$$
     u_{i,p}y_{A_i}+v_{i,p}y_{B_i}
             \longmapsto (U_{i,p}x_i+V_{i,p}z_i)/P ,
                \qquad \text{零表项}\longmapsto 0 .
$$
取 $T=e^{-8H}/\tau$，宽度为零时用 [2265](2265_prescribed_phases_at_points_with_pinned_inputs.md#s1) 的约定。每个受检近零组合在每条抽中行的两锚点处分别给一根整数行，范数不超过 $e^{10H}$，实际作用在 $\rho$ 上的绝对值小于 $e^{-J}$。两根行都在 $L$ 内，所以相应目标之和是整数。由同步引理得一个 $t$，相位误差小于 $e^{-H}$，且 $|t|\tau\le e^{-3H}$。

逐个用单位字母向量，舍入 $P^3 tY$ 并模 $P^3$ 组成 $X$。写 $e_{i,1},e_{i,2}$ 为对应标准基行。对满足 $\|A\|_1\le e^M$ 且 $|A Y-\lambda_{i,p} y_p|\le e^M\tau$ 的任意整数读法，逐列都有
$$
   AX=P^3 C+P^2(U_{i,p}e_{i,1}+V_{i,p}e_{i,2})+E,\qquad
                        \|E\|_\infty\le 3e^M+3 .
$$
这里模 $P$ 系数用整数代表，$C$ 为整数行。误差直接由舍入及两次近似给出，至多 $e^M/2+P^3(e^{-H}+2e^{M-3H})$。乘入各字母在 $[0,P)$ 的代表后，总误差小于 $P^2/2$，所以按最近的 $P^2$ 倍数读出，再模 $P$ 即可。

所得模 $P$ 的两点可逆性在读出后成立。存数仍在模 $P^3$ 的环里。这里既未给出整表上的域线性编码，也不要求不同位置的伸缩相同。
