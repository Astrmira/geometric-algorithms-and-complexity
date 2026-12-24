# 1214　终点表较小时的前缀计数与三次范数

2026-12-24 UTC · [删反向输出](1039_a_half_norm_after_discarding_few_reverse_outputs.md#shared) · [首个例外重编码](1040_recoding_the_first_exception_and_the_sharp_prefix_loss.md#first) · [不规则分组](1041_grouping_irregular_prefix_steps_by_their_product.md#main) · [三分之一重量](1207_one_third_markers_and_even_shifts_on_the_three_private_axes.md#main) · [English proof](#english)

<a id="main"></a>

## 1　终点容量单独保留

在任意交换群中，第 $i$ 层有 $N_i$ 个带编号平移 $x_{i,r}$，记 $A_i=\prod_{j\le i}N_j$，$A=A_k$。一条记录 $(z,r_1,\ldots,r_k)$ 满足
$$
 v_i=z-\sum_{j\le i}x_{j,r_j}\in Z_i\quad(0\le i\le k).
$$
只保留使 $z+\sum_{j=1}^k x_{j,r_j}$ 在全体记录上单射的一批，记条数为 $M$。设 $|Z_i|\le K$，另有 $|Z_k|\le B\le K$，$K>0$。置
$$
 \sigma=2^{2/3}/3=2^{-\eta},\quad
 \delta_i=N_i^{-1/7},\quad P_s=\prod_{i\ge s}(1+\delta_i).
$$

**定理 1。** 有
$$
 M\le A K^{1/3} B^{2/3}\sigma^k P_1
 \left(\left(\frac{|Z_0|}{K}\right)^{1/3}
       +\frac{2^{1/3}}{\sigma}\sum_{j=1}^k(2/\sigma)^{j-1}\delta_j\right).
                                                                    \tag{1}
$$
若加上 $N_i\le cD A_{i-1}$，其中 $D,c\ge1$，则无论层数如何，
$$
 M\le C_c A K^{1/3} B^{2/3}
   \min\left(1,\left(\frac{\log(2+D)}{\log(2+A)}\right)^\eta\right).
                                                                    \tag{2}
$$
当 $B\ll K$，直接用 1040 并把两个端点都放大至 $K$ 会损失这里的 $B^{2/3}$。

<a id="norm"></a>

## 2　由度数和到三次范数

在一层 $n=N_i$ 上，对从 $u$ 到 $v=u-x_r$ 的边用 1039 §2。删去至多 $2nK/\sqrt{n\delta}$ 个反向输出 $u+x_r$ 及其全部边后，每条剩余边两端的度数满足 $d(u)+d(v)\le(1+\delta)n$。取 $Df(v)=n^{-1}\sum_{(u,r,v)}f(u)$，用 Hölder 不等式，
$$
 n^3\|Df\|_3^3\le\sum_u |f(u)|^3 \sum_{(u,r,v)}d(v)^2
 \le \frac4{27}((1+\delta)n)^3\|f\|_3^3 .
$$
最后一步用 $x y^2\le4(x+y)^3/27$。所以每层范数至多 $\sigma(1+\delta)$。取 $\delta=n^{-1/7}$，反向输出表相对于 $nK$ 的大小至多 $2\delta^3$。

这一常数渐近可达。取三进制零一词，起点表为重量 $w+1$，终点表为重量 $w$，平移为各三次幂，$w=\lfloor(n-2)/3\rfloor$。合法边两端度数为 $w+1,n-w$，反向输出唯一。把常向量代入给范数下界
$$
             \frac{((w+1)(n-w)^2)^{1/3}}{n}\to\sigma .
$$
独立坐标组的直积使每层都达到同一比值。所有反向总输出仍可由各组唯一的二解码，中间容量逐层下降。故允许选择 $B/K$ 时，在 $K^{1/3}B^{2/3}$ 的归一化下不能减小指数底数。

## 3　重编码时必须同步放大终点表

若 $B=0$ 结论直接成立。归纳从层 $s$ 开始的记录数，以
$$
   A'_s K^{1/3} B^{2/3}\sigma^{k-s+1},
               \qquad A'_s=\prod_{i=s}^k N_i
$$
归一化，证其至多 $P_s(|Z_{s-1}|/K)^{1/3}+E_s$，其中
$$
 E_{k+1}=0,\qquad
 E_s=\sigma^{-1}(2^{1/3}\delta_s P_{s+1}+2E_{s+1}).
$$
空层时起点就是终点，$|Z_k|\le |Z_k|^{1/3} B^{2/3}$。从未走例外边的路径由上一节的乘积范数给出第一项，终点取指示向量的 $\ell^{3/2}$ 范数。

第一次例外在 $j$ 时，固定此前步号，和为 $q$。设本步平移 $x$，把原起点 $z$ 换成 $y=z-q+x$，再保留后续步号。新输出差一个常数 $-2q$，仍然单射。后续每一状态变成原状态加 $2x$，故可用 $K'=N_j K$，**终点用 $B'=N_j B$**。这在 $j=k$ 也成立，因为只用实际出现的 $y=v_k+2x$。新起点容量至多 $2\delta_j^3 K'$。两端的容量幂相加是一，故新容量因子正好放大 $N_j$ 倍。固定前缀后应用归纳，再加总全部前缀，归一化后的例外贡献至多
$$
    \sum_{j=s}^k \sigma^{-(j-s+1)}
            (2^{1/3}\delta_jP_{j+1}+E_{j+1})=E_s .
$$
展开即得 (1)。

对 (2)，从左到右分组，每当当前组的步号数乘积首次达到 $2^{21j}$ 就结束第 $j$ 组。尾端不够成组则固定其全部步号，把最后一张表收紧到该尾段起点与终点表平移的交，仍有容量 $B$。对完整 $m$ 组用 (1)，每组 $\delta_j\le2^{-3j}$，积和括号均有绝对常数界。不足一组时直接固定全部步号并用 $B$ 计数。若已完成各组的总步号乘积为 $a_j$，则
$$
 a_j\le cD\,2^{42j} a_{j-1}^2,\qquad A\le a_m 2^{21(m+1)} .
$$
这是在最后一步之前本组乘积小于阈值，再用增长条件。展开得 $\log(2+A)\le C_c\,2^m\log(2+D)$，代回 $\sigma^m=2^{-\eta m}$ 即证。$\square$

<a id="english"></a>

## English proof

Keep a separate upper bound $B$ on the last table. After deleting the exceptional reverse outputs of 1039 the normalized adjacency operator has $\ell^3$ norm at most $\sigma(1+\delta)$ by $d(u)d(v)^2\le 4((1+\delta)n)^3/27$. Its product pairs the start indicator of norm $|Z_0|^{1/3}$ with the final indicator of dual norm $|Z_k|^{2/3}$. The two consecutive layers of the Boolean cube near weight $n/3$ attain the limiting norm and have distinct reverse outputs.

At the first exception fix the earlier indices and replace the current point by the reverse output. All later tables are enlarged by the union of their $N_j$ translates by twice the current shift. This multiplies $K$ and $B$ by $N_j$, hence their weighted product by $N_j$ as well. The normalized new start has cubic norm at most $2^{1/3}\delta_j$. This proves the recurrence in §3 and (1). Group consecutive layers until their product first reaches $2^{21j}$. For a fixed leftover suffix restrict the last grouped table by a translate of the actual endpoint. The group errors sum to a constant and the log of the total product is $O_c(2^m\log(2+D))$. This gives (2).
