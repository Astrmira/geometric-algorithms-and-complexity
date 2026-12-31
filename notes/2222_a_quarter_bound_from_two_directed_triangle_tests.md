# 2222　一条中间边上同时限制起点和终点，两个三角形检验给四分之一

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2176](2176_eight_reals_at_each_end_miss_a_third_of_stationary_three_step_walks.md) · [有限核验](../experiments/handbook_20261223/terminal_forks_two_triangles_and_weighted_quarter_bound.py)

<a id="main"></a>

<a id="s1"></a>

## 1　只讨论条件抽样

给有限二部图中间边 $(i,q)$ 一份概率 $\pi$。给定 $i$ 时 $q$ 的条件律记为 $\mu_i$，给定 $q$ 时 $i$ 的条件律记为 $\nu_q$。先抽 $(i,q)$，再独立按 $\mu_i,\nu_q$ 抽 $p,j$。给成功指示函数 $F(p,i,q,j)\in\{0,1\}$，记
$$
                              P=\mathbb E F.
$$
对相反方向的三步路使用同一个成功事件，即 $F^*(j,q,i,p)=F(p,i,q,j)$。

给定 $i$ 后独立抽三份角 $(p_a,j_a)$，每份先按 $\mu_i$ 抽 $p_a$，再按 $\nu_{p_a}$ 抽 $j_a$。记正向成功三角形概率为
$$
 T=\mathbb E\,[F(p_1,i,p_2,j_2)F(p_1,i,p_3,j_3)F(p_2,i,p_3,j_3)] ,
$$
其中还按 $\pi$ 的边缘抽了 $i$。交换两侧并用 $F^*$ 得 $T^*$。

**定理。** 对任意 $0<\lambda,\delta\le1$，
$$
                   P\le\frac14+2\lambda+\delta+
                           \frac{T+T^*}{\lambda\delta^2}.            \tag{1}
$$
所以 $P\le1/4+O((T+T^*)^{1/4})$。两个方向的成功事件可以完全相同。不能把两个单向界直接相乘。

<a id="s2"></a>

## 2　一个方向上的倒数权

在中心 $i$ 上，从 $p$ 向 $q$ 连一条有向边的条件为
$$
        R_i(p,q)={\bf1}_{\{\mathbb E_{j\sim\nu_q} F(p,i,q,j)\ge\lambda\}}=1 .
$$
取加权出度 $d_i(p)=\sum_q\mu_i(q)R_i(p,q)$，令 $w_i(p)=1-d_i(p)+\delta$。在反向用 $R_q^*(j,i),d_q^*(j),w_q^*(j)$。只保留
$$
                 G=F R_i(p,q) R_q^*(j,i).
$$
显然 $P-\mathbb E G\le2\lambda$。

固定 $(i,q,j)$，记能给出 $F=1$ 的起点集为 $A$，令 $\alpha=\mu_i(A)$，写
$$
               e_A=\sum_{p,p'\in A}\mu_i(p)\mu_i(p')R_i(p,p').
$$
由三角形的定义，$\mathbb E e_A\le T/\lambda$。这一步只需给内部的一条有向边补一个末行，另外两条路本来就共用 $j$。对每个 $p\in A$，有
$$
        w_i(p)\ge\alpha+\delta-\sum_{p'\in A}\mu_i(p')R_i(p,p').
$$
由于两个分母 $w_i(p),\alpha+\delta$ 均至少为 $\delta$，取倒数后求和得
$$
              \sum_{p\in A}\frac{\mu_i(p)}{w_i(p)}
                           \le 1+e_A/\delta^2 .                     \tag{2}
$$
若 $T=0$，几乎每个这样的 $A$ 都是有向图中的独立集。此时 (2) 就是集合内的每个点都至少错过 $\alpha$ 的目标。

<a id="s3"></a>

## 3　把两个方向交叉使用

用 (2) 消去 $p$，保留反向的有向边，得到
$$
 \begin{aligned}
 \mathbb E\left[G\frac{w_q^*(j)}{w_i(p)}\right]
 &\le \mathbb E\big[R_q^*(j,i) w_q^*(j)\big]+
                                     \frac{2T}{\lambda\delta^2}\\
 &=\mathbb E\big[d_q^*(j)(1-d_q^*(j)+\delta)\big]+
                                     \frac{2T}{\lambda\delta^2}\\
 &\le \tfrac14+\delta+\frac{2T}{\lambda\delta^2}.
 \end{aligned}                                                       \tag{3}
$$
第二行只用固定 $q$ 后 $j,i$ 条件独立且同分布。另一方向给倒数比的同一估计。两式取平均，利用 $(x+x^{-1})/2\ge1$，再加回删去的 $2\lambda$，即得 (1)。若 $T+T^*=0$，让两参数趋零即可。$\square$

证明还给出可直接检验的余量。将 (1) 左端再加
$$
 \tfrac12\mathbb E[(d_i(p)-1/2)^2+(d_q^*(j)-1/2)^2]
     +\tfrac12\mathbb E\left[G\frac{(w_i(p)-w_q^*(j))^2}{w_i(p)w_q^*(j)}\right]
$$
仍然成立。特别是两类三角形均少而接近四分之一时，两头相应的出度必须同时接近一半。

<a id="s4"></a>

## 4　条件抽样中的等号

取两侧大小相同的完全二部图，边均匀，两侧分别均分为两种颜色。规定 $p,q$ 异色且 $i,j$ 异色才成功。两个三角形都要求同一侧三个位置两两异色，所以 $T=T^*=0$。给定中间边后，成功概率恰为四分之一。此例只证明 (1) 的常数在抽象概率问题中最佳。
