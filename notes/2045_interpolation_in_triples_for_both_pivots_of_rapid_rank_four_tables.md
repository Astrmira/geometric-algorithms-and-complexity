# 2045　六标号秩四急降表有二次下界，任意长度可按三列一组插值

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [五维判据](1590_a_subquadratic_packing_criterion_for_the_rapid_case_in_dimension_five.md#english) · [五标号](2035_quadratic_extremal_tables_at_five_labels_normal_circle_rotation_and_superpoint_quotients.md#main) · [双列分组](2038_paired_double_column_microclone_lower_bounds_anisotropic_whitening_and_web_rigidity.md#main) · [有限核验](../experiments/handbook_20261223/rank_four_triple_interpolation_and_color_covers.py) · [English proof](#english)

<a id="main"></a>

## 1　结论

按 [1590 第 1 节](1590_a_subquadratic_packing_criterion_for_the_rapid_case_in_dimension_five.md#english) 的**全部**条件，在 $M$ 个标号以内，令 $E=M^A$，$A\ge1$，每行长 $q\ge5$，枢轴 $j_*=2$ 或 $3$ 固定。记 $b=\lceil q/3\rceil$。对每个固定 $q$ 及充分大的 $M$，
$$
 P_{q,A}^{(j_*)}(M)\ \ge\
 \left\lfloor(M/q)^{1/(b-1)}\right\rfloor^{b}
                 =\Omega_q(M^{1+1/(b-1)}).                        \tag{1}
$$
特别地，**$q=6$ 时两种枢轴均至少有 $\lfloor M/6\rfloor^2$ 行**。$q=7,8,9$ 时均有 $\Omega(M^{3/2})$ 行。若要通过 1590 的原判据得到五维弱网上界的严格降幂，必须选 $q\ge7$。本文没有给 $q=6$ 的一般上界，也没有把表反向转成弱网下界。

## 2　先排水平，后造点

置 $m=\lfloor(M/q)^{1/(b-1)}\rfloor$。将位置 $1,\ldots,q$ 依次分成大小至多三的 $b$ 个非空块，$r(t)$ 表示 $t$ 所在块。每行由 $s=(s_1,\ldots,s_b)\in\{0,\ldots,m-1\}^b$ 指定。在位置 $t$，标号为
$$
                         (t,s_{\ne r(t)}).
$$
故总标号数是 $qm^{b-1}\le M$。在同一标号出现的两行只可能在被删去的那个分量上不同。这也是下文允许预存其余块贡献的原因。

取整数
$$
 B=10^4m\lceil E\rceil,\qquad h_t=B^{q+1-t}\ (1\le t\le q),
 \qquad h_{q+1}=0,\quad D=4h_1,\quad L=10(q+1)D .
$$
对行 $s$ 令
$$
 \ell_t(s)=L-h_t+\frac{s_{r(t)}h_t}{4m},\qquad R_t(s)=2^{-\ell_t(s)}. \tag{2}
$$
这些指数为整数。记 $T_t=\ell_{t+1}-\ell_t$，$S_t=\ell_q-\ell_{t+1}$，$S_q=0$。对 $t<q$ 有 $T_t\ge 3h_t/4-h_{t+1}>h_t/2$，$S_t\le h_{t+1}$，故急降条件成立。共享位置 $t$ 的同一标号时，水平间距至少 $h_t/(4m)$，若 $t<q$，步长间距至少 $h_t/(4m)-h_{t+1}/4$。后者大于 $10E(1+h_{t+1})$，前者在末位也大于 $10E$。因而步区间 (3) 不交。只要所有系数平移都在 $[-1,1]$，水平区间并 (4) 也不交。括号编号指 1590。

<a id="interpolate"></a>

## 3　三点插值和同一套坐标

写 $a_t=2^{-Dt}$，按下表为两种枢轴选三维列 $p_t$ 和归一化权。
$$
\begin{array}{c|c|c}
 j_* & p_t & (d_1,d_2,d_3,d_4)\text{ 在位置 }t\\ \hline
 2 &(a_t,1,t)^\top &(1/a_t,1,1,1)\\
 3 &(1,a_t,t a_t)^\top &(1/a_t,1/a_t,1,1).
\end{array}                                                       \tag{3}
$$
用 $t$ 递增的标号顺序，内部任取固定次序。任意三个不同位置的 $p_t$ 线性无关。事实上对 $i<j<k$，首种三阶行列式的主项是 $a_i(k-j)$，第二种是 $a_i a_j(j-i)$，余项绝对值和至多是主项模的 $2q\,2^{-D}$ 倍。

对每块 $r$ 和数字 $u$，选线性泛函 $H_{r,u}$，在此块的每个 $p_t$ 上取值 $2^{-L+h_t-u h_t/(4m)}$。若块短于三，补取其它位置至三项，在补点上取零。由上面的子式下界和 Cramer 法则，
$$
 \|H_{r,u}\|_\infty\le C_q\,2^{2Dq-L+h_1}.
$$
于是 $H_s=\sum_r H_{r,s_r}$ 的系数均小于 $1/4$（按绝对值）。在标号 $x=(t,s_{\ne r(t)})$ 存
$$
       y_x=\sum_{r\ne r(t)} H_{r,s_r}(p_t),\qquad
       w_x=(p_t,y_x)^\top .
$$
**每个标号的点只定义一次。** 按行取泛函 $(H_s,-1)$，就有 $(H_s,-1)w_x=R_t(s)$，因为恰剩被删分量的插值贡献。

全表统一施加行列式为一的变换
$$
     v_x=(p_t,\,y_x+p_{t,1}+p_{t,2}+p_{t,3})^\top,\qquad
     g_s=(H_s+(1,1,1),-1).
$$
这样 (1) 的线性读数精确，$C_s\subset[-1,1]$，并且前三坐标中至少有一个为一，对应项绝对值至少 $3/4$。故 $R_t<2^{-E/2}\max_a|g_{s,a}v_{x,a}|$，同时验证强相消条件 (5)。所有数据有理。

<a id="minors"></a>

## 4　逐个四元组核对

固定一行。对任意 $i<j<k<l$，将四列的末坐标用一次行变换化为 $-R_t$，其它三坐标为 $p_t$。在枢轴二情形，展开第一行及末行的选择，未归一的唯一主项模为
$$
                       a_i R_j(l-k).
$$
第一行仍取 $i$ 而末行不取 $j$ 时，残差比至多 $2^{-B/2}$。第一行改取更晚位置时损失至少 $2^{-D}$，残差最多补回 $2^{h_1}$。剩余二阶因子为两个序号之差，模在 $[1,q]$。

枢轴三时按中间两行取的两列展开，唯一主项模为
$$
                       a_i a_j(j-i) R_k .
$$
若仍取 $i,j$，另一个残差是 $R_l$。若改动这两列，$a$ 的乘积至少损失因子 $2^{-D}$，残差仍最多补回 $2^{h_1}$。两种展开的相对误差均为 $O_q(2^{-B/2}+2^{-D+h_1})$。乘 (3) 的相应权后，绝对值分别为 $R_j(l-k)(1+o(1))$ 和 $R_k(j-i)(1+o(1))$。负对数与规定水平相差至多 $1+\log_2 q<E/100$。全部四列测试 (2) 成立，由此也知列秩为四。共有 $m^b$ 个不同标号行，证毕。$\square$

---

<a id="english"></a>

# A quadratic lower bound for six labels and interpolation in groups of three

Impose **all** conditions of [1590, Section 1](1590_a_subquadratic_packing_criterion_for_the_rapid_case_in_dimension_five.md#english) with capacity $M$, $E=M^A$, $A\ge1$, either pivot, and fixed $q\ge5$. Set $b=\lceil q/3\rceil$ and $m=\lfloor(M/q)^{1/(b-1)}\rfloor$. We prove (1) for all sufficiently large $M$. In particular each pivot admits at least $\lfloor M/6\rfloor^2$ rows for $q=6$. A strictly subquadratic estimate in the original criterion requires $q\ge7$. This is a lower bound for the table problem only.

Partition the positions into $b$ consecutive nonempty blocks of size at most three. A row is a word $s$ of length $b$ on digits $0,\ldots,m-1$. At position $t$ use the label $(t,s_{\ne r(t)})$, where $r(t)$ is its block. The number of labels is $qm^{b-1}\le M$. Rows meeting at a label differ only in the deleted digit. Define $B,h_t,D,L$ and the integer levels and positive residuals by (2) above. Then $T_t>h_t/2$ and $S_t\le h_{t+1}$ for $t<q$, so the rapid inequalities hold. At a common label the level gap is at least $h_t/(4m)$ and the step gap at a nonfinal position is at least $h_t/(4m)-h_{t+1}/4>10E(1+h_{t+1})$. Even the final level gap exceeds $10E$. This separates the step intervals and the unions of shifted level intervals provided all shifts belong to $[-1,1]$.

Use (3) with $a_t=2^{-Dt}$ and sort by position with arbitrary fixed ties. On positions $i<j<k$ the leading triple determinant is $a_i(k-j)$ for pivot two and $a_i a_j(j-i)$ for pivot three. The sum of the magnitudes of the other terms is at most $2q\,2^{-D}$ times the leading magnitude. For every block $r$ and digit $u$ interpolate a linear form $H_{r,u}$ on its at most three columns $p_t$, prescribing $2^{-L+h_t-u h_t/(4m)}$. Pad a short block by other positions with zero values to make three. The triple bound and Cramer's rule give $\|H_{r,u}\|_\infty\le C_q2^{2Dq-L+h_1}$. The sum $H_s=\sum_r H_{r,s_r}$ thus has all coefficients below $1/4$ in modulus.

For the label at $t$ store the sum $y_x=\sum_{r\ne r(t)} H_{r,s_r}(p_t)$. This is well defined on the label. Evaluating $(H_s,-1)$ on $(p_t,y_x)$ leaves exactly $R_t(s)$. Make the same determinant-one change on all labels, adding the sum of the first three coordinates to the last. Use $g_s=(H_s+(1,1,1),-1)$ on the new columns. The residuals are unchanged, all coefficient shifts lie in $[-1,1]$, and one of the first three terms has modulus at least $3/4$ because one coordinate equals one. This proves the strong cancellation condition as well. The data are rational.

In any ordered quadruple $i<j<k<l$, subtract a common linear combination of the first three rows from the last to make its entries $-R_t$. For pivot two expand by the first and last rows. The unique leading magnitude is $a_i R_j(l-k)$. Keeping $i$ but replacing $j$ costs at least a factor $2^{-B/2}$ in the residual. Replacing $i$ costs a factor at most $2^{-D}$ in the first coordinate and gains at most $2^{h_1}$ in the residual. The remaining order differences are between one and $q$. For pivot three expand instead by the middle two rows. The leading magnitude is $a_i a_j(j-i)R_k$. Keeping $i,j$ leaves only $R_l$ as an alternative. Changing the pair costs at most $2^{-D}$ in their product and gains at most $2^{h_1}$ in the residual. Both relative errors are $O_q(2^{-B/2}+2^{-D+h_1})$. With the weights in (3) the negative logarithms differ from the required levels by at most $1+\log_2 q<E/100$. This verifies every determinant test and rank four. The $m^b$ rows are distinct, proving (1).
