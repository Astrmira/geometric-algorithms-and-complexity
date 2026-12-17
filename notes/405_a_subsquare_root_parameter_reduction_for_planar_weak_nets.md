# 405　突破平面弱网的二分之三指数，只需研究参数少于平方根的匹配

2026-12-17 · [English proof](#english) · [原匹配问题](379_reduction_to_linear_matchings_and_separated_directions.md#main) · [固定坐标](403_one_recovered_point_per_label_preserving_many_error_scales.md#main) · [对数的加法结构](404_additive_structure_of_logs_of_bounded_rational_expressions.md#main)

<a id="main"></a>

## 1　一般输入的必要条件

记 $f_2(R)$ 为平面凸集弱 $1/R$ 网的最坏最小大小，$n$ 仍表示匹配问题中的标号数。固定
$$
           \frac{23}{48}<\theta<\frac12,\qquad
        \ell\ge3,\qquad 0<\delta<1/10,\qquad A\ge1 ,
$$
其中 $\ell,A$ 为整数。在 [379 的问题](379_reduction_to_linear_matchings_and_separated_directions.md#main) 上再作如下限制。整张表只用 $n^\theta$ 个以内的任意实参数，每个坐标是其中至多 $D$ 个参数的整系数有理函数，分子分母总次数、系数绝对值均至多 $D$，实际分母非零。$D$ 是与 $n$ 无关的整数。记新极值为 $Q_D(n)$。所有元组仍须共同使用同一份点坐标、同一批区间和同一组横向窗口。

**定理 1。** 若不存在 $\epsilon>0$ 使 $f_2(R)=O(R^{3/2-\epsilon})$，则对上述任一组固定参数，存在固定 $D$ 和趋向无穷的一列 $n$ 使
$$
                           Q_D(n)\ge n^{3/2-o(1)}.                 \tag{1}
$$
特别地，若对某组固定 $\theta,\ell,\delta,A$ 和每个固定 $D$ 均可证 $Q_D(n)=O_D(n^{3/2-\epsilon_D})$，其中 $\epsilon_D>0$ 允许依赖 $D$，则一般平面弱网有固定幂次改进。这里没有得到 $Q_D$ 的所需上界。

<a id="scale"></a>

## 2　核对趋向临界指数时的参数

对充分大的整数 $q$ 依次取
$$
                   a=1/2-1/q,\qquad \eta=1/(4q).
$$
由假设，对每个固定 $q$ 都能取任意大的 $R$ 使 $f_2(R)>R^{1+a+2\eta}$。用 [378](378_many_long_rows_with_separated_directions_on_arbitrary_inputs.md#main) 的定理 1 和推论 2，方向分离中的指数选 $A+3$。取 $L=\log(2R)$。以下每次先固定 $q$，再充分增大 $R$。把抽标号后的行长、行数、标号数上界改记为 $m,J,N_0$。有
$$
  m=\lfloor r^a/L^{A+15}\rfloor,\qquad
  N_0\le r^{1+a}L^{O(1)},\qquad
  J\ge R^{\eta/2-o(1)}r^{1+a},\qquad J\ge N_0 ,
                                                                  \tag{2}
$$
其中 $R^{\eta/8}\le r\le R^{1+o(1)}$。多项式对数中的次数可只依赖 $A$，因为 378 的抽样只引入其式 (2) 的 $m/m_*$ 比和固定次对数。其余固定常数均可通过增大 $R$ 吸收。

抽样时还可以保留 403 的窗口条件。具体地，378 第 2 节在抽标号前每行例外点对数至多为当前行长平方乘 $L^{-20}$，因为原界用 $\exp(-\sqrt L)$，剪短只损失固定次对数。独立抽标号后，每行被抽中的例外对数的期望至多 $4m^2/L^{20}$。由期望和 Markov 不等式，可同时满足 378 推论 2 的抽样事件，并只损失 $o(J)$ 行，使每行保留的例外对数至多 $m^2/L^7$。剪到 $m$ 项不增加例外对数。式 (2) 保持，必要时扩大 $o(1)$。

由 [380 式 (2)](380_crossings_and_partitions_for_separated_affine_rows.md#main)，
$$
           J\le O(N_0^2/m^3)\le r^{2-a}L^{O(1)} .
$$
比较下界，对固定 $q$ 和充分大 $R$ 有 $R^{\eta/3}\le r^{1-2a}$，故 $r\ge R^{1/24}$。这样即使 $q$ 增大，$\log m$ 与 $L$ 仍相差至多固定倍。令 $q\to\infty$，每个 $q$ 只选一个充分大的 $R$，可使所有固定 $q$ 的低阶幂次余量小于 $1/q^2$。于是
$$
                       m=r^{1/2+o(1)},\qquad J=m^{3+o(1)} .
$$
用未使用的标号补到 $N=J$。此时 400 的 (1)–(3) 全部满足，公共横距表由 371 给出，长度为 $m^{o(1)}$。横坐标已在单位区间，方向分离倍数为 $F=\exp(L^{A+3})$。高重数带界即 [403 式 (1)](403_one_recovered_point_per_label_preserving_many_error_scales.md#main)，其中 $T_0$ 只为 $\log m$ 的固定次幂。上述选择没有对任意实输入施加算术假设。

<a id="reduction"></a>

## 3　得到受限匹配

取 $0<\sigma<\min(1/24,2\theta-23/24)$。用 403 推论 2 得 $n=m^{2+o(1)}$ 个以内的标号、$m^{3+o(1)}$ 份元组。这里 $n$ 取该推论抽样时的样本大小，未使用的标号可省去。原行交至多一项，行内各抽出元组不交。每个元组的恢复坐标满足所有三点条件和斜率上界，共用标号时分离倍数至少 $F/100\ge\exp((\log(2n))^A)$。用公共横距表选一组固定窗口，已计入 403 的数量界。

由 402，两坐标同时只需
$$
                       2m^{23/24+\sigma}\le n^\theta
$$
个实参数，且每个坐标的有理式复杂度为常数。设 $D$ 足够大覆盖这些常数，得到 (1)。$\square$

<a id="inverse"></a>

## 4　对原始点集的一条充分条件

给一族随 $R$ 变化的有限平面点集，可逐输入选择仿射坐标。收集横坐标互异且不共线的三点的竖直内插误差，令 $\mathcal L$ 为其所有二进对数。对有限实数集 $U$，令 $d_2(U)$ 为最大子集大小，要求不同下标子集的和两两相差至少二，含空集。

**推论 2。** 若对某个固定 $0\le\lambda<1/23$，每个输入的每个两两相距至少一的子集 $U\subseteq\mathcal L$ 都有
$$
                     |U|\le R^{o(1)}(1+d_2(U))^{1+\lambda},        \tag{3}
$$
低阶项在该族中统一，则该族的平面弱网大小为 $O(R^{3/2-\epsilon})$，其中某个 $\epsilon>0$ 与输入无关。

**证明。** 否则对该族执行第 2 节。由 403 定理 1，每个非空误差区间选一个合格三元组，取其**真实**误差的对数，得到两两相距至少一的 $U$，$|U|\ge m^{1-o(1)}$。横坐标归一化和可能的纵坐标反射保持真实误差，故 $U\subseteq\mathcal L$。[404 第 2 节](404_additive_structure_of_logs_of_bounded_rational_expressions.md#use) 给出 $d_2(U)=O_\sigma(m^{23/24+\sigma})$。取 $\sigma>0$ 充分小，使 $(23/24+\sigma)(1+\lambda)<1$。又 $R^{o(1)}=m^{o(1)}$，与 (3) 矛盾。$\square$

(3) 是几何数据的附加条件。在任意输入上，仅从有界有理式数量推断误差档数的做法会碰到 404 的乘积例子。

<a id="english"></a>

## English proof

Fix $23/48<\theta<1/2$, integer $\ell\ge3$, $0<\delta<1/10$ and integer $A\ge1$. In the extremal problem of [379](379_reduction_to_linear_matchings_and_separated_directions.md#main), additionally require that the entire coordinate table use at most $n^\theta$ arbitrary real parameters. Each coordinate is an integer-coefficient rational function of at most $D$ of these parameters, of degree and coefficient magnitudes at most $D$, with nonzero denominator. Write $Q_D(n)$ for this maximum.

**Theorem.** If no fixed power improvement $f_2(R)=O(R^{3/2-\epsilon})$ holds, then for some fixed $D$ and arbitrarily large $n$ we have (1). Thus a power saving in this restricted matching count for every fixed $D$, even one depending on $D$, would improve the general planar exponent.

For each sufficiently large fixed integer $q$ put $a=1/2-1/q$ and $\eta=1/(4q)$. The assumption allows arbitrarily large $R$ with $f_2(R)>R^{1+a+2\eta}$. Use [378](378_many_long_rows_with_separated_directions_on_arbitrary_inputs.md#main) with separation exponent $A+3$. With $L=\log(2R)$ the sampled length $m$, row count $J$ and label bound $N_0$ obey (2). The powers of $L$ can be chosen in terms of $A$ alone from the trimming and sampling formulas in 378. Before label sampling the uncovered pair fraction per row is at most $L^{-20}$ by the original exponential saving and the polylogarithmic trim. Its expected sampled count is at most $4m^2/L^{20}$. By Markov's inequality we can also meet the sampling conditions in 378 while losing only $o(J)$ rows to ensure at most $m^2/L^7$ exceptions per row.

By 380 we have $J=O(N_0^2/m^3)\le r^{2-a}L^{O(1)}$. Comparison gives $R^{\eta/3}\le r^{1-2a}$ for fixed $q$ and sufficiently large $R$, hence $r\ge R^{1/24}$. Now choose one sufficiently large $R$ for each increasing $q$, making all vanishing exponent errors for that $q$ smaller than $1/q^2$. Thus $\log m$ and $L$ are uniformly comparable, $m=r^{1/2+o(1)}$ and $J=m^{3+o(1)}$. Pad with unused labels to $N=J$. The common centers supplied by 371 give the $m^{o(1)}$ horizontal bands and the window condition. The remaining hypotheses of 400 and 403 follow from 378, with $F=\exp(L^{A+3})$ and polylogarithmic repetition parameter.

Use [403, Corollary 2](403_one_recovered_point_per_label_preserving_many_error_scales.md#match) with $0<\sigma<\min(1/24,2\theta-23/24)$. Its sample size $n=m^{2+o(1)}$ supports $m^{3+o(1)}$ tuples satisfying the common window, all-triple and slope requirements. The separation factor is at least $F/100\ge\exp((\log(2n))^A)$. The coordinates use at most $2m^{23/24+\sigma}\le n^\theta$ real parameters by 402, with bounded rational complexity. Choosing $D$ to cover these bounds proves (1). $\square$

**Corollary for the original data.** In chosen affine coordinates take all binary logarithms of positive vertical interpolation errors on triples with distinct abscissae. For a subset $U$ let $d_2(U)$ be the maximum number of its elements with all subset sums mutually separated by at least two, including the empty sum. If (3) holds uniformly for every subset with mutual distances at least one, for a fixed $0\le\lambda<1/23$, a fixed power improvement holds on this input family. Otherwise perform the extraction above. From each occupied interval of 403 choose a good triple and take its true log error. Horizontal normalization and vertical reflection preserve these errors. The resulting set $U$ is unit-separated and has size at least $m^{1-o(1)}$, while [404](404_additive_structure_of_logs_of_bounded_rational_expressions.md#use) gives $d_2(U)=O_\sigma(m^{23/24+\sigma})$. Choose $\sigma>0$ with $(23/24+\sigma)(1+\lambda)<1$. Since $R^{o(1)}=m^{o(1)}$, this contradicts (3). $\square$

Condition (3) is an extra hypothesis. The general restricted matching bound remains open.
