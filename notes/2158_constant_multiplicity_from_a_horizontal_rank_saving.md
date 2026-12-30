# 2158　两坐标都能动，只查首次弯曲以前的横坐标，长行的重数可降到常数

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1829](1829_detecting_bending_by_local_arcs_at_low_polynomial_evaluation_rank.md) · [1830](1830_horizontal_coefficients_must_span_almost_all_row_functions_before_first_bending.md) · [2157](2157_one_extra_coordinate_at_a_stopping_step.md) · [有限核验](../experiments/handbook_20261223/moving_prefix_charts_speed_and_first_order.py)

<a id="main"></a>

<a id="s1"></a>

## 1　两个阶数

在 $N\ge2$ 个标号给出实形式幂级数 $X(T),Y(T)$，系数写成 $X_j,Y_j$。每条行 $E$ 给整数 $0\le d_E<\ell_E$。行内 $X_j$ 在 $j<d_E$ 时为常数，$x=X_{d_E}$ 取互异值。给行上的实级数 $s_E,a_E$，要求
$$
   Y-s_EX-a_E=O(T^{\ell_E}),\qquad
        f_E=[T^{\ell_E}]\,(Y-s_EX-a_E).
$$
行长 $n_E$，任一条直线包含至多 $B_E<n_E$ 个 $(x,f_E)$。允许所有行权 $\omega_E\ge0$。记
$$
 \begin{split}
 I&=\sum_E\omega_E n_E,\qquad
 D_*=\sum_p\max_\ell\sum_{E\ni p,\ \ell_E=\ell}\omega_E,\\
 R_E(u)&=r_{(X_0,\ldots,X_{\ell_E-1})|E}(u),\qquad Z=\ln(2N).
 \end{split}
$$
这里 $r$ 为总次数至多 $u$ 的求值秩。没有 $X_{\ell_E}$，也不查斜率的秩。

取整数 $V\ge2$，$h=\lceil\ln(16N)/\ln V\rceil$，并置
$$
   M(n)=\left\lceil\exp(C_0\sqrt{\ln(2n)\ln\ln(4n)})\right\rceil,\qquad
   K_E=\lceil C V h^2 Z M(n_E)\rceil .
$$
常数 $C_0,C$ 足够大且绝对。令 $u$ 为所有行中 $d_E$ 的不同取值数。

**定理。** 有
$$
 I\ \le\ C_1 h^3\min(h,u)\,D_*+
 C_1\sum_E\omega_E B_E\,Vh Z\, M(n_E)^2 R_E(K_E).                  \tag{1}
$$
空表直接取零。特别地，若 $n_E\ge N^\gamma$，且存在固定 $\eta>0$ 使
$$
                 B_E R_E(\lfloor n_E^\eta\rfloor)\le n_E^{1-\eta}
                         \quad\text{对每一行},                     \tag{2}
$$
则 $I=O_{\gamma,\eta}(D_*)$。只需取 $V=\lceil N^{\gamma\eta/3}\rceil$，第二项为 $o(I)$。这将 [1830](1830_horizontal_coefficients_must_span_almost_all_row_functions_before_first_bending.md) 中 $d_E=0$ 时的三次对数在 (2) 下换成常数，也允许初始横向速度出现在不同阶。

<a id="s2"></a>

## 2　每个截止阶只需留一对新坐标

以下设 $I>0$。每行有三个标号使 $(x,f_E)$ 不共线。它们在原级数中的面积行列式恰从 $d_E+\ell_E$ 阶开始，因为先减行的仿射部分后，两列差分别从 $d_E,\ell_E$ 阶开始，首系数行列式非零。同一三元组的横向差首阶确定 $d_E$，故出现的不同 $\ell_E$ 至多 $\binom N3$ 个。

按原阶递增，每个出现的截止阶把 $(X_j,Y_j)$ 合成一步，其他阶只在这两个坐标有一个不在常数和已保留各列的线性张成中时保留这一步。到最大截止阶为止，额外步骤至多 $N$。被省去的坐标用固定仿射式从此前保留项还原。因此可用 [2157](2157_one_extra_coordinate_at_a_stopping_step.md)，其 $H=O(Z)$。取 $\mu(p)=\sum_{E\ni p}\omega_E/I,\ A=8,\ t=V,\ b=2$。删标号损失至多 $3I/8$。每点至多 $k\le 9h$ 个自由步。若一条行在本点的截止步自由，直接按 $kD_*$ 计入。以下只看余下的关联。

<a id="s3"></a>

## 3　先让弯曲可见，再单独辨认横向速度

对每条行在余项上用 [2157](2157_one_extra_coordinate_at_a_stopping_step.md#s1) 分组。此前所有 $Y_j$ 在该行上都是此前各 $X_j$ 和常数的线性组合，所以该引理右边的前缀求值秩不超过本行的 $R_E$。固定组，使用扩充表上的 $x,f_E$。这里 $x$ 由前缀读出，$X_\ell,Y_\ell$ 由同一隐函数方程的偏导相除给出，$\ell=\ell_E$。故 $x,f_E$ 的分子分母次数均至多 $s=4hV$。表内 $x$ 互异，扩充后仍然是不同点。

用 [1829 定理 1](1829_detecting_bending_by_local_arcs_at_low_polynomial_evaluation_rank.md#main)，在扩充表上取保留所有次数至多 $s$ 的消失式的复解析弧。先用 $(x,f_E)$，使
$$
                       x'f_E''-x''f_E'\ne0 .                        \tag{3}
$$
再对原组用 $(x,x^2)$，使 $2(x')^3\ne0$。这是两条可以不同的弧。第二次只用每条直线含至多两个像。第一次的复直线限制仍为 $B_E$，因为通过两个不同实点的复直线由实方程给出。

两次合计损失在本组至多 $(B_E+2)M(n_E)r_{M_G}(s M(n_E))$，其中 $M_G$ 为组的扩充表。用 [2157 式 (1)](2157_one_extra_coordinate_at_a_stopping_step.md#s1) 对组求和，得本行损失至多
$$
                 C_2 B_E V h Z\,M(n_E)^2 R_E(K_E).
$$
弧满足分段方程，也满足此前所有仿射恒等式，包括 $X_j$ 在 $j<d_E$ 为常数及 $Y-s_EX-a_E$ 的此前各系数为零。补出当前一对值后，按 [2157](2157_one_extra_coordinate_at_a_stopping_step.md#s1) 各非自由步都沿预定函数运动。

<a id="s4"></a>

## 4　首个非零系数的种数

在固定标号把全部自由步的至多 $r=2k$ 个标量取为自变量，依次代入各局部函数和略去步骤的仿射式。对一条弧把后来未用的自由标量保持原值。由链式法则，每个标量坐标的前两阶导数必形如
$$
                   L(v),\qquad L(w)+Q(v),
$$
$v,w$ 是自由标量的一、二阶导数，$L$ 线性，$Q$ 齐次二次。这些表达式固定在本标号上，与行无关。

第二条弧上 $X'$ 的首阶恰为 $d_E$，所以本标号至多见到 $r$ 种 $d_E$。确实，取有不同首阶的代表弧，将这些首阶的线性式在各代表上求值就给出对角非零的三角矩阵。第一条弧用
$$
                         \Delta=X'Y''-X''Y'.
$$
将 $Y$ 减去 $s_EX+a_E$ 后不改 $\Delta$。由 (3)，首阶恰为 $d_E+\ell_E$。这一步只用到本行的截止阶，任意补全更高阶均不影响。$\Delta$ 的各系数是 $v_iw_j-v_jw_i$ 与 $v_iv_jv_l$ 的线性组合，故同样的三角阵给出至多
$$
                       \binom r2+\binom{r+2}3
$$
种首阶。两类首阶取差，在本标号有至多 $\min(r,u)$ 乘上式这么多种 $\ell_E$。对标号求和，加回各项损失，得 (1)。证毕。

若只关注某个行族，可先取该行族及各行任意子集，再重算所有量。结论依赖共同的形式级数，不能直接应用于仅有实数误差区间的表。
