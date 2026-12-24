# 1225　室顶点数与框壁顶点数的乘积也少一整幂

2026-12-24 UTC · [两种余维](1221_a_marked_vertex_pair_derivative_with_exact_dimension_exponent.md#pairs) · [多轮积分](1222_the_marked_second_moment_is_linear_in_the_proportion_of_available_labels.md#steps) · [原来对框壁的平方估计](1204_two_second_moments_for_interior_and_window_vertices_and_the_cost_of_very_large_cells.md#moment) · [English proof](#english)

<a id="main"></a>

## 1　一个固定标记集

在 1200 的模型中，对固定横截 $D$ 维仿射空间 $L$，记每个闭截格的顶点数为 $v$，其中至少紧一张**根窗**墙的个数为 $v_o$。可只指定根窗墙的某个子集，子集自始至终固定。各轮次的输入支撑均不计标记。$g$ 为根窗面数，$N$ 为输入标号数。零维测试避开全部根壁，记乘积为零。

**定理 1。** 同 1222 的记号，有
$$
 \boxed{\displaystyle
       \mathbb E\sum_C v(C)v_o(C)
       \le A^{j+1}(2+g)^D(1+Np_j)^{D-1}
                [1+\log(1+Np_j)]^{D-1}}\qquad(D\ge1).             \tag{1}
$$
常数 $A$ 只依赖环境维数。$C$ 只计开部遇到 $L$ 的第 $j$ 轮格在 $L$ 上的限制。上界没有对所有室是否都有大截面作假设。

<a id="proof"></a>

## 2　每个带标记的面偶至少省一个抽样标号

按 1221 用余维 $a=\lfloor D/2\rfloor,\ b=\lceil D/2\rceil$ 的有序面偶，第二面须含一个根壁紧等式。即第二面全部包含于该壁。$Y^o_L(z)$ 表示本轮概率为 $z$ 时这类面偶总数的期望。仍有
$$
       \tfrac14 v v_o\le c_a c_b^o\le 4^D v v_o.
$$
跨标号求和时，面偶的两张紧表中至少一位来自根壁，不能来自本轮插入。于是 1221 式 (2) 改为
$$
       z(Y^o_L)'(z)\le (D-1)Y^o_L(z)
                       +C_D z\sum_i V^{o,-}_{L,i}(z).            \tag{2}
$$
重复面偶在 $L\cap H_i$ 中保留原先的根壁标记，且新测试空间的横截性仍成立。初等地，$D=1$ 时只有接触根窗两端的至多两个区间能带标记，(1) 直接成立。

对 $D\ge2$ 逐维归纳。$Np_j\le1$ 的起点按 1200 式 (2) 对所有顶点平方作粗计，常数增长至多 $A^{j+1}$。若 $Np_j>1$，置 $u=\max(p_{j-1},1/N)$，$p_0=0$，$t=p_j$。在 $u=p_{j-1}$ 时用 1199 的同强度提前，第二点所紧的根壁在提前时不变。对每个低维项按 1200 第 2 节把 $i$ 从所有轮次去掉。记 $\Lambda(z)=1+\log(1+Nz)$。乘 $z^{-(D-1)}$ 后积分，低维部分至多
$$
 C_D A_{D-1}^{j+1}(2+g)^{D-1}(Nt)^{D-1}
            \int_u^t \Lambda(z)^{D-2}\,\frac{dz}{z}.
$$
起点项只乘 $(t/u)^{D-1}$。与 1222 一样先取低维常数，再使本维常数充分大即得 (1)。$\square$

<a id="tail"></a>

## 3　不再需要框壁占优

回到 1204 的一步，按该文次序吸收固定幂和对数。对每个 $e>0$ 有
$$
     \mathbb E\sum_{Q,C} v(C)v_o(C)\le s^{d-1+e}F .
$$
因此只要 $v_o>w$，即使其余全部顶点都在框内，也有
$$
     \frac1{s^{d-1}}\mathbb E\sum_{v_o>w}v(C)
                                         \le \frac{s^e}{w}F .     \tag{3}
$$
若按旗标填充，恢复开配额以后每一级局部量也满足 (3)，可先用 $e/2$ 再吸收常数。对比仅用顶点平方和和框壁顶点平方和做 Cauchy 不等式，(1) 还省了约半幂。

本式是对旧单形数 $F$ 的估计。不能直接把右端改为 $Y_1$，因为 (2) 的标记已经用于保留根壁，并未同时保留一位来自实际边界面的入样标号。

<a id="english"></a>

## English proof

In the mixed pair count of Note 1221 mark only fixed wall constraints from the root window. The second face has a defining constraint that can never be charged to a newly sampled label. Thus the differential exponent drops from $D$ to $D-1$. Duplicated pairs retain the wall in the lower-dimensional trace. Equal-rate promotion retains both tight lists, including the wall at the second vertex. Starting at dimension one, integrate with the new exponent from the preceding rate or $1/N$. This proves (1). The resulting tail (3) holds with no restriction on how many vertices lie off the root walls.
