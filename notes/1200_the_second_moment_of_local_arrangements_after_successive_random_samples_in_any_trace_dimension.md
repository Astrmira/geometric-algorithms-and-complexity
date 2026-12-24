# 1200　多轮局部支撑排列在任意截面上的顶点平方和

2026-12-24 UTC · [面偶微分式](1198_a_deletion_inequality_for_the_second_moment_of_window_cell_complexity.md#main) · [两点同时提前](1199_moving_two_vertices_of_one_trace_cell_back_one_round_at_equal_sampling_rates.md#main) · [分轮模型](170_window_zones_and_successive_sampling.md#rounds) · [单轮参照，Aronov–Sharir 定理 2.1](https://cse.engineering.nyu.edu/tr/tr-cis-2000-08.pdf#page=7) · [English proof](#english)

<a id="main"></a>

## 1　不补齐未进本格的平面

在有 $g$ 张面的紧简单满维凸窗 $B\subset\mathbb R^d$ 内，给 $N$ 个标号，每个有一个超平面 $H_i$ 和位于其中的实际集合 $T_i$。支撑与窗壁一般。固定 $D$ 维仿射平面 $L$，各非空限制简单且横截，包括 $L=\mathbb R^d$。在第 $j$ 轮，每个标号按概率 $p_j$ 独立入样，轮间独立。入样结果跨同轮各格共用。在每只现有开格中，只把**实际集合进入这只开格**的入样标号延长为整平面，作完整排列。名单按开格逐只确定。被切开的原格不再作为一只格计算。设
$$
     0<p_1\le\cdots\le p_J\le1,\qquad
     M_D(j,L)=\mathbb E\sum_{C^\circ\cap L\ne\varnothing}v(C\cap L)^2,
$$
其中 $C$ 为第 $j$ 轮后的闭格。

**定理 1。** 存在只依赖 $d$ 的 $A>1$，使
$$
  \boxed{ M_D(j,L)
       \le A^{j+1}(2+g)^D(1+Np_j)^D
                       [1+\log(1+Np_j)]^{\lfloor D/2\rfloor}. } \tag{1}
$$
在固定轮数、固定窗壁数下，总量的幂次与整套超平面作一次完整排列相同。这里只比较幂次，不主张对数次数相同。各格不必共形。特别地，若同一超平面在部分格中没有使用，无须把它补回其余各格。

<a id="trace"></a>

## 2　把微分式的第二项降一维

对 $D$ 归纳；同一 $D$ 内对 $j$ 归纳。零维时只有一个点，任意一轮至多一格。以下把最后一轮概率改为 $z$，其余输入和前面各轮不变。给定旧划分，在 $L$ 上套用 1198，记对旧划分再平均后的面偶量为 $Y(z)$。把第 $i$ 张支撑切出的低一维项限于那些 $T_i$ 在这一轮确能启动的旧格。

这一项至多等于在**从开始就排除 $i$** 的实验中，在 $L\cap H_i$ 上的对应顶点平方和。理由如下。若 $T_i$ 进入旧格，则它进入历代各个祖先，过去从未被抽中，否则以后该格的开部不可能再遇到 $H_i$。去掉 $i$ 而保持其余标号的全部抽取，沿该路径所得各格都不变。条件化在过去没有抽中 $i$ 上只需乘以一个至多一的概率，最后还可以去掉 $T_i$ 进入旧格的要求。其余标号是否使用，仍由它们实际进入**环境开格**决定。这个模型正是归纳中在固定低维截面上的实验。空截面无费用。

<a id="start"></a>

## 3　起点不随上轮的格数变坏

令 $a=\lfloor D/2\rfloor$，$G=2+g$。若 $N=0$，直接用 1183 式 (1)。若 $Np_j\le1$，所有轮次抽中的标号总次数 $Z$ 是均值至多 $j$ 的独立伯努利和。给定这些支撑，截格的每个顶点用 $D$ 道墙确定，邻接次数至多 $2^D$。单格顶点数又至多 $C_D(g+Z)^a$。所以
$$
               M_D(j,L)\le C_D\mathbb E (g+Z)^{D+a}
                            \le C'_D G^{D+a}(1+j)^{D+a}.
$$
这个粗界对 $g$ 多算了 $a$ 次幂。为得到 (1)，注意 $L$ 内的截格数也至多为 $C_D(1+Z)^D$，因为在原窗内把这些平面全部补齐只会增加格数。单格平方至多 $C_D(g+Z)^{2a}$。因此有较合适的界
$$
               M_D(j,L)\le C_D G^D(1+j)^{2D}.                   \tag{2}
$$
这里固定阶矩由展开为互异标号的阶乘矩得到。即使各格启用的标签不同也成立。

当 $Np_j>1$，置 $p_0=0$，取
$$
                  u=\max(p_{j-1},1/N),\qquad t=p_j .
$$
若 $u=1/N$，在起点用 (2)。否则用 1199 把概率 $u$ 的最后一步退回同强度的上一轮。于是
$$
          Y(u)\le C_D M_D(j-1,L) \quad\text{当 }u>1/N.           \tag{3}
$$
上轮旧窗及其更早历史可先固定。式 (3) 没有按 $p_j/p_{j-1}$ 付两套紧墙的费用。

<a id="integral"></a>

## 4　按维数积分

用 1198 式 (2) 以及第 2 节。设低一维在 (1) 中的常数为 $A_{D-1}$，写 $b=\lfloor(D-1)/2\rfloor$。在 $[u,t]$ 内有 $Nz\ge1$，所以
$$
 \begin{aligned}
 M_D(j,L)\ \le\ &4(t/u)^{2a}Y(u)\\
 &+C_D A_{D-1}^{j+1}G^{D-1} N^D
   \int_u^t (t/z)^{2a}z^{D-1}
                         [1+\log(1+Nz)]^b\,dz .                 \tag{4}
 \end{aligned}
$$
奇数维 $D=2a+1$ 时，积分不超过 $t^D[1+\log(1+Nt)]^a$。偶数维 $D=2a$ 时，使用 $\log(t/u)\le\log(Nt)$ 以及 $b=a-1$，仍得同一界。

首项在 (3) 的情形，由 $2a\le D$、$Nu\ge1$ 和同维上轮归纳，至多
$$
       C'_D A_D^j G^D (1+Nt)^D[1+\log(1+Nt)]^a .
$$
用 (2) 起步时，首项相同，只把 $C'_D A_D^j$ 换成 $C_D(1+j)^{2D}$。依次取 $A_D$ 足够大，以吸收这两类首项及低维项的常数，最后取各维最大值，得到 (1)。$\square$

<a id="tail"></a>

## 5　复杂格子的总量

记 $R=1+Np_J$。对任意 $w\ge1$ 有
$$
  \mathbb E\sum_{v(C)>w}v(C)
    \le \frac{A^{J+1}(2+g)^d R^d[1+\log R]^{\lfloor d/2\rfloor}}w.
                                                                    \tag{5}
$$
特别地，固定 $J,g$ 时，超过 $R^{1+\kappa}$ 个顶点的格子总计至多 $O_{d,J,g}(R^{d-1-\kappa}\log^{\lfloor d/2\rfloor}(2R))$ 个顶点，按期望计。这些格子按旗标切成单形的总成本也有同一界。该尾界没有同时给出穿过这些单形的截面访问次数。

<a id="english"></a>

## English proof

In a bounded simple window sample the labels independently at each of $j$ increasing rates. Use each sampled support only in open cells meeting its actual set. For any fixed transverse $D$-flat, sum the squares of the vertex counts of the induced cells. We prove (1).

Induct on dimension and then on the number of rounds. Vary the last sampling rate $z$. In the differential inequality of Note 1198 the term of the restricted arrangement on support $i$ is bounded by the same procedure with $i$ excluded from the outset. Indeed, if its actual set enters the current cell, it entered every ancestor and was never sampled. Removing it leaves this path unchanged. The lower-dimensional induction therefore applies, still activating supports in the ambient cells.

Start at the larger of $1/N$ and the preceding rate. In the first case the elementary cell count and the individual vertex bound give (2). In the second case the two-vertex comparison of Note 1199 costs a constant factor. Integration in (4) loses one logarithm only at an even dimension. The factor from the preceding rate has exponent at most $D$, so constants grow at most exponentially in the number of rounds. This proves (1). Dividing by the threshold gives (5).
