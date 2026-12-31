# 2360　支撑图有扩张时，平衡端点行只需沿对数多个层次比较权重

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1695](1695_a_local_numerical_rank_bound_from_two_dimensional_edge_coefficients.md) · [有限核验](../experiments/handbook_20261223/critical_rectangles_weights_and_vertical_prefixes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　权重的范围

给没有自环的连通图，记顶点 $p$ 的度为 $g_p$，总边数 $E$。设
$$
     2k\le g_-\le g_p\le g_+,\qquad
     |\partial A|\ge c\min(\operatorname{vol}A,
                            \operatorname{vol}A^c),                \tag{1}
$$
其中体积为度数和，$0<c\le1$。每处 $p$ 的各条边各给一个 $k$ 维实行 $a_{pe}$，范数至多 $B\ge2$，任意 $k$ 个组成的方阵逆范数至多 $B$。

**配权引理。** 可取边权 $e^{y_e}$，对
$$
       G_p=\sum_{e\ni p}e^{y_e}a_{pe}^{\top}a_{pe},\qquad
       Q_{pe}=e^{y_e/2}a_{pe}G_p^{-1/2},\qquad
       \lambda_{pe}=\|Q_{pe}\|^2
$$
有
$$
  \lambda_{pe}+\lambda_{qe}=c_e:= k/g_p+k/g_q\qquad(e=pq),          \tag{2}
$$
且
$$
       0\le y_e\le C c^{-1}(g_+/g_-)
                    \ln(2E)\ln(2EB/c).                            \tag{3}
$$
$C$ 为绝对常数。特别是 $k$ 可以增长。与 [1695](1695_a_local_numerical_rank_bound_from_two_dimensional_edge_coefficients.md#main) 的粗界相比，(3) 用一次换行以及图上的割边数控制权重跨度。

<a id="s2"></a>

## 2　先取极小值

在 $\sum_e y_e=0$ 上极小化
$$
       \sum_p \left(\ln\det G_p-\frac{k}{g_p}\sum_{e\ni p}y_e\right).
$$
由 Cauchy–Binet，每个括号至少是该处最大的 $k$ 项之和减去随机 $k$ 项之和的均值，再减 $2k\ln B$。前一差非负，且只要该处各项不全相同就严格为正。各差之和是连续正齐次函数，由连通性在给定超平面的单位球面上有正下界。故极小值存在。加同一常数不改变目标，取一阶导数得 (2)。把最小 $y$ 平移到零。

在每处的 $k$ 元子集 $S$ 上赋概率正比于
$$
                  e^{\sum_{e\in S} y_e}\det(a_{pe}:e\in S)^2 .
$$
对行列式展开求导可知边的入选概率恰为 $\lambda_{pe}$，故其和为 $k$。

<a id="s3"></a>

## 3　相隔一层时只作一次换行

令 $L=C_0\ln(2EB/c)$，$C_0$ 为充分大的绝对常数。给任意实门槛 $t$，记高边集 $F=\{e:y_e\ge t\}$，扩大的边集 $F'=\{e:y_e\ge t-L\}$。写 $k_p=|F\cap E(p)|$。若 $S$ 在 $F'$ 内少于 $\min(k_p,k)$ 条，则可用某条未选高边换掉某条已选的 $F'$ 外边。

一次换行的行列式之比在 $[B^{-2},B^2]$ 之内（取模）。向正、反两个方向用行乘旧方阵的逆即可。故坏集合的权重至多为换后权重的 $B^4 e^{-L}$ 倍。每个换后集合被记至多 $g_p^2$ 次。于是
$$
 \sum_{e\in F'\cap E(p)}\lambda_{pe}
                 \ \ge\ \min(k_p,k)-k g_p^2 B^4 e^{-L}.
$$
这里不需要按 $\binom{g_p}{k}$ 种基一起付费。由 $g_p\ge2k$，
$$
        \min(k_p,k)- k k_p/g_p
                         \ge (k/g_p)\min(k_p,g_p-k_p).
$$

<a id="s4"></a>

## 4　对所有端点求和

令 $M=\sum_p\min(k_p,g_p-k_p)$，把高边至少占一半的顶点放进 $A$。每条跨边至少给 $M$ 贡献一，因而 $M\ge|\partial A|$。而
$$
  |\operatorname{vol}A-2|F||\le M,\qquad
  |\operatorname{vol}A^c-2|F^c||\le M .
$$
故 $M\ge c\min(|F|,|F^c|)$。对非空非全的 $F$，取 $C_0$ 足够大，使第 3 节的总误差至多 $ck/(2g_+)$。用 (2) 得
$$
            \sum_{e\in F'\setminus F} c_e
                  \ge \frac{ck}{2g_+}\min(|F|,|F^c|).
$$
每项 $c_e\le2k/g_-$。从最大 $y$ 起，每轮下降 $L$，直到高边超过半数，每轮至少增长 $c g_-/(4g_+)$ 的比例。此后外面的边数每轮至少缩减同样比例。经过 $O(c^{-1}(g_+/g_-)\ln(2E))$ 轮高边已包含全部边。这就给出 (3)。

由任意 $k$ 行和全部行的界还得到
$$
            \|G_p^{-1/2}\|\le B,\qquad
            \|G_p^{1/2}\|\le\sqrt{g_+}\,B\exp(\max_e y_e/2).
$$
这些估计不需要图是正则的。
