# 1216　等两端都按最短跨度布置后再统一删重

2026-12-24 UTC · [按最后差异层计数](934_integer_positions_with_span_proportional_to_the_number_of_records.md#main) · [单层删除](1210_compressing_a_binary_marker_without_losing_the_common_shift.md#main) · [English proof](#english)

<a id="main"></a>

## 1　同一引理处理两种标记

有 $s$ 个数字。第 $i$ 层给定 $n_i\ge 8$、一族非空子集 $\mathcal E_i\subseteq 2^{[n_i]}$，从中选 $E$ 与 $r\in E$。令
$$
 y_i=\sum_{E\in\mathcal E_i}|E|\ge256,\qquad
 v_i=n_i^2,\qquad P_i=\prod_{a\le i} y_a v_a,\quad P_0=1.
$$
每层还带一枚 $0\le\zeta_i<v_i$ 的整数。取
$$
 c_i=256\min(i,s+1-i)^2,\qquad
 p_i=c_i P_{i-1} y_i,\qquad q_i=p_i v_i=c_i P_i,\quad q_0=1.       \tag{1}
$$
$p_i/q_{i-1}\ge y_i/4\ge64$，$i=1$ 也满足。首尾 $c_i$ 均为 256，正反两个方向相邻比均至多四。

**引理。** 可在各层取整数 $w_{i,r}\in[p_i/2,p_i)$，并保留至少 $P_s/2$ 条不同记录，使
$$
 x_i=w_{i,r_i},\qquad
 z_i=\left[\sum_{r\in E_i} w_{i,r}\right]_{p_i}+p_i\zeta_i,\qquad
 F=\sum_{i=1}^s (x_i+z_i)
$$
在保留记录上单射。这里 $[\,\cdot\,]_p$ 为最小非负剩余。$F$ 位于 $[0,3 q_s)$，故模 $16q_s$ 仍单射。七个非 $z$ 槽均取 $\sum x_i$，两高度码相同。

**证明。** 独立均匀选取各 $w$。固定一条记录，另一条与它最后不同的层为 $i$。如果该层只有 $\zeta_i$ 不同，差至少 $p_i$，此前全部差的绝对值至多 $2\sum_{a<i}q_a<p_i/4$。否则，固定另一条的早期数字及第 $i$ 层的 $E,r$。模 $p_i$ 的差式在第 $i$ 层含一个系数为 $\pm1$ 或 $\pm2$ 的变量，因为系数向量 $\mathbf1_E+\mathbf e_r$ 唯一恢复二者。给定其余变量，此同余概率至多 $4/p_i$。一旦揭示，完整等式至多给一个对方的 $\zeta_i$。因此该记录出现在任何碰撞中的概率至多
$$
    \sum_{i=1}^s 4P_{i-1}y_i/p_i=\sum_i4/c_i
               \le (8/256)\sum_{j\ge1}j^{-2}<1/2 .
$$
取一个好的实现，把参与碰撞的记录全部删去一次。每层 $x_i+z_i<2q_i$，故得到所说跨度。$\square$

<a id="stock"></a>

## 2　跨度、库存和真实平移

对任一前缀允许减去
$$
                     U=\sum_{i\le j}(x_i+p_i u_i),
                   \qquad 0\le u_i<n_i .                           \tag{2}
$$
这个前缀平移在 $[p_j/2,2q_j)$ 内。不同前缀严格分离；同一记录和同一前缀下，不同向量在最后差异位的差至少 $p_i$，不被此前之和抵消。全长平移在七个非 $z$ 槽留下的数恰为 $-\sum p_i u_i$，只依赖于辅助向量。这些尾数两两不同。

令 $\mathcal D_i=\{E\setminus\{r\}:E\in\mathcal E_i,\ r\in E\}$。原位 $z_i$ 库存至多 $|\mathcal E_i| v_i$，移后
$$
 z_i-x_i-p_i u_i
   =\left[\sum_{r\in E_i\setminus\{r_i\}}w_{i,r}\right]_{p_i}
                         +p_i(\zeta_i-u_i-\epsilon_i)
$$
只多一次借位 $\epsilon_i\in\{0,1\}$，故至多 $|\mathcal D_i|(v_i+n_i)$。若 $\mathcal E_i$ 为全部非空子集，两种状态的并至多 $2^{n_i}(v_i+n_i)$。

对任一 $j$，前 $j$ 位的原值、移后值及平移绝对值均有界于 $3q_j$。还有
$$
      \log_2(q_i/q_{i-1})=O(n_i),\qquad
            q_s=256P_s=\Theta(\#\text{保留记录}).                  \tag{3}
$$
前式对第一位同样成立。这里需要 (1) 两端均小。若从第一端开始就留 $s^2$ 倍余量，后面按尺度求和时会多出随层数增长的首项；若只在尾端放大，最后跨度会影响坐标精度和低位的宽段费用。

<a id="english"></a>

## English proof

Use moduli $p_i=c_iP_{i-1}y_i$ with $c_i=256\min(i,s+1-i)^2$. For a fixed record classify partners by the last differing layer. A change only in its final private digit dominates all earlier contributions. Otherwise a coefficient in the difference modulo $p_i$ is $\pm1$ or $\pm2$, so coincidence has probability at most $4/p_i$. After the weights are exposed there is at most one possible final private digit. Summing $4/c_i$ and deleting once retains at least half the records. The final span is $O(P_s)$.

The ratios between successive $c_i$ are bounded in both directions. Thus previous digits do not destroy the separation of prefix shifts. After subtracting the marked weight, the residual subset sum requires at most one borrow. The first and last inflation factors are both constant, which preserves the short-width price and the final integer span simultaneously.
